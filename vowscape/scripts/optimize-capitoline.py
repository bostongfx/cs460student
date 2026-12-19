#!/usr/bin/env python3
"""Create a documented SPZ v3 copy without modifying the downloaded ZIP.
Usage: python3 scripts/optimize-capitoline.py '/path/Capitoline Museum Courtyard.zip'
Requires npm install; refuses to overwrite an existing optimized asset.
"""
import argparse
import gzip
import hashlib
import json
from pathlib import Path
import shutil
import struct
import subprocess
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]


def sha256(path):
    digest = hashlib.sha256()
    with path.open('rb') as stream:
        for block in iter(lambda: stream.read(8 * 1024 * 1024), b''):
            digest.update(block)
    return digest.hexdigest()


def inspect_spz(path):
    # Reading to EOF also verifies gzip integrity/CRC.
    with gzip.open(path, 'rb') as stream:
        header = stream.read(16)
        magic, version, count, bands, fractional_bits, flags, reserved = struct.unpack('<IIIBBBB', header)
        if magic != 0x5053474e or version != 3:
            raise ValueError('Expected SPZ v3 header')
        total = len(header)
        for block in iter(lambda: stream.read(8 * 1024 * 1024), b''):
            total += len(block)
    coefficients = ((bands + 1) ** 2 - 1) * 3
    expected = 16 + count * (9 + 1 + 3 + 3 + 4 + coefficients)
    if total != expected:
        raise ValueError(f'SPZ payload length mismatch: {total} != {expected}')
    return {'version': version, 'gaussians': count, 'shBands': bands,
            'fractionalBits': fractional_bits, 'flags': flags, 'decodedBytes': total}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path)
    parser.add_argument('--verify-existing', action='store_true', help='Validate and document an existing output instead of converting')
    args = parser.parse_args()
    archive = args.archive.resolve()
    output = ROOT / 'public/captures/capitoline-courtyard.spz'
    if output.exists() and not args.verify_existing:
        raise SystemExit(f'Refusing to overwrite {output}')
    output.parent.mkdir(parents=True, exist_ok=True)
    original_hash = sha256(archive)
    command = ['node', str(ROOT / 'node_modules/@playcanvas/splat-transform/bin/cli.mjs'),
               '--spz-version', '3']
    with tempfile.TemporaryDirectory(prefix='vowscape-capitoline-') as work:
        ply = Path(work) / 'scene.ply'
        with zipfile.ZipFile(archive) as source:
            license_text = source.read('license.txt').decode('utf-8')
            if 'creativecommons.org/licenses/by/4.0/' not in license_text:
                raise ValueError('Expected CC BY 4.0 license; review before conversion')
            with source.open('scene.ply') as src, ply.open('wb') as dst:
                shutil.copyfileobj(src, dst, 8 * 1024 * 1024)
        input_bytes, input_hash = ply.stat().st_size, sha256(ply)
        if not args.verify_existing:
            subprocess.run(command + [str(ply), str(output)], check=True, cwd=ROOT)
    decoded = inspect_spz(output)
    stats = json.loads(subprocess.check_output(command[:2] + [str(output), '--stats', 'json', 'null'], cwd=ROOT, text=True))
    values = stats['stats'][0]['data']
    if any(values['nanCount']) or any(values['infCount']):
        raise ValueError('Decoded capture contains nonfinite values')
    if stats['numGaussians'] != decoded['gaussians'] or stats['shBands'] != decoded['shBands']:
        raise ValueError('Decoder disagrees with SPZ header')
    if decoded['gaussians'] != 4998324 or decoded['shBands'] != 3:
        raise ValueError('Unexpected count or SH bands after conversion')
    if sha256(archive) != original_hash:
        raise ValueError('Original ZIP changed during conversion')
    (output.parent / 'capitoline-courtyard.LICENSE.txt').write_text(license_text)
    manifest = {
        'title': 'Capitoline Museum Courtyard', 'creator': 'David Fletcher (artfletch)',
        'sourceUrl': 'https://superspl.at/scene/5ab604fa',
        'license': 'CC BY 4.0', 'licenseUrl': 'https://creativecommons.org/licenses/by/4.0/',
        'sourceArchive': {'filename': archive.name, 'bytes': archive.stat().st_size, 'sha256': original_hash},
        'input': {'filename': 'scene.ply', 'bytes': input_bytes, 'sha256': input_hash},
        'output': {'path': 'public/captures/capitoline-courtyard.spz', 'bytes': output.stat().st_size,
                   'sha256': sha256(output), **decoded},
        'conversion': {'tool': '@playcanvas/splat-transform', 'version': '3.13.1',
                       'arguments': ['--spz-version', '3', 'scene.ply', 'capitoline-courtyard.spz'],
                       'changes': 'Quantized SPZ v3 compression. No cropping, decimation, transforms, or SH-band removal.',
                       'lossless': False},
        'validation': {'archiveUnchanged': True, 'gzipIntegrity': True,
                       'headerAndPayloadLength': True, 'decoderReadBack': True, 'nonfiniteValues': 0, 'browserRendering': 'not tested'},
    }
    (ROOT / 'docs/assets/capitoline-courtyard.json').write_text(json.dumps(manifest, indent=2) + '\n')
    print(json.dumps(manifest, indent=2))


if __name__ == '__main__':
    main()
