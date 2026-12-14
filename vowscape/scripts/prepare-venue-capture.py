#!/usr/bin/env python3
"""Prepare a licensed, downloaded SuperSplat ZIP as a local SPZ v3 capture.

Example: python3 scripts/prepare-venue-capture.py '/path/scene.zip' --id henrykow
Original archives are read without modification. Existing outputs are never overwritten.
"""
import argparse
import gzip
import hashlib
import json
from pathlib import Path
import re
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
    with gzip.open(path, 'rb') as stream:
        header = stream.read(16)
        magic, version, count, bands, fractional_bits, flags, _ = struct.unpack('<IIIBBBB', header)
        if magic != 0x5053474e or version != 3:
            raise ValueError('Expected SPZ v3')
        total = len(header)
        for block in iter(lambda: stream.read(8 * 1024 * 1024), b''):
            total += len(block)
    expected = 16 + count * (20 + ((bands + 1) ** 2 - 1) * 3)
    if total != expected:
        raise ValueError('SPZ payload length mismatch')
    return {'version': version, 'gaussians': count, 'shBands': bands,
            'fractionalBits': fractional_bits, 'flags': flags, 'decodedBytes': total}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path)
    parser.add_argument('--id', required=True)
    parser.add_argument('--max-splats', type=int, default=2_000_000)
    args = parser.parse_args()
    if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', args.id) or args.max_splats < 1:
        parser.error('Expected a slug identifier and positive splat budget')
    archive = args.archive.resolve()
    output = ROOT / 'public/captures' / f'{args.id}.spz'
    if output.exists():
        raise SystemExit(f'Refusing to overwrite {output}')
    original_hash = sha256(archive)
    cli = ['node', str(ROOT / 'node_modules/@playcanvas/splat-transform/bin/cli.mjs')]
    with tempfile.TemporaryDirectory(prefix=f'vowscape-{args.id}-') as temporary:
        work = Path(temporary).resolve()
        with zipfile.ZipFile(archive) as source:
            for info in source.infolist():
                if not (work / info.filename).resolve().is_relative_to(work):
                    raise ValueError('Unsafe path in source archive')
            license_text = source.read('license.txt').decode('utf-8')
            if 'creativecommons.org/licenses/by/4.0/' in license_text:
                license_name = 'CC BY 4.0'
            elif 'creativecommons.org/licenses/by-nc-sa/4.0/' in license_text:
                license_name = 'CC BY-NC-SA 4.0'
            else:
                raise ValueError('Unrecognized source license; review before conversion')
            source.extractall(work)
        lod = json.loads((work / 'lod-meta.json').read_text())
        counts = lod['counts']
        level = next((i for i, count in enumerate(counts) if count <= args.max_splats), None)
        if level is None:
            raise ValueError(f'No source LOD fits the budget; the smallest has {min(counts):,} splats')
        candidate = work / f'{args.id}.spz'
        command = cli + ['--select-lod', str(level), '--spz-version', '3', str(work / 'lod-meta.json'), str(candidate)]
        print(f'{args.id}: reading source LOD {level} ({counts[level]:,} splats)', flush=True)
        log = work / 'conversion.log'
        with log.open('w') as stream:
            result = subprocess.run(command, stdout=stream, stderr=subprocess.STDOUT, cwd=ROOT)
        if result.returncode:
            raise RuntimeError(log.read_text()[-6000:])
        decoded = inspect_spz(candidate)
        if decoded['gaussians'] != counts[level]:
            raise ValueError('Output count does not match selected source LOD')
        stats = json.loads(subprocess.check_output(cli + [str(candidate), '--stats', 'json', 'null'], cwd=ROOT, text=True))
        values = stats['stats'][0]['data']
        if any(values['nanCount']) or any(values['infCount']):
            raise ValueError('Decoded capture contains nonfinite values')
        if sha256(archive) != original_hash:
            raise ValueError('Source archive changed during conversion')
        output.parent.mkdir(parents=True, exist_ok=True)
        candidate.replace(output)
    (output.parent / f'{args.id}.LICENSE.txt').write_text(license_text)
    def credit(field):
        match = re.search(rf'^{field}: (.+)$', license_text, re.MULTILINE)
        return match.group(1) if match else ''
    manifest = {
        'title': credit('Title'), 'creator': credit('Author'), 'sourceUrl': credit('Source'),
        'license': license_name, 'licenseUrl': credit('License URL'),
        'sourceArchive': {'filename': archive.name, 'bytes': archive.stat().st_size, 'sha256': original_hash},
        'sourceLodCounts': counts, 'selectedLod': level,
        'output': {'path': str(output.relative_to(ROOT)), 'bytes': output.stat().st_size, 'sha256': sha256(output), **decoded},
        'conversion': {'tool': '@playcanvas/splat-transform', 'version': '3.13.1',
                       'changes': f'Selected published source LOD {level}; quantized SPZ v3 compression. No cropping or coordinate transforms.',
                       'lossless': False},
        'validation': {'archiveUnchanged': True, 'gzipIntegrity': True,
                       'headerAndPayloadLength': True, 'decoderReadBack': True, 'nonfiniteValues': 0},
    }
    (ROOT / 'docs/assets' / f'{args.id}.json').write_text(json.dumps(manifest, indent=2) + '\n')
    print(f'{args.id}: {decoded["gaussians"]:,} splats, {output.stat().st_size / 1e6:.1f} MB; source archive unchanged', flush=True)


if __name__ == '__main__':
    main()
