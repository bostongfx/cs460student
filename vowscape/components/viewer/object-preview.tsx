"use client";
import Image from "next/image";
import { useState } from "react";
import type { DesignKind } from "@/lib/viewer/design-schema";
import { objectPreviewPath } from "@/lib/viewer/object-previews";
import { ObjectPreviewFallback } from "./object-preview-fallback";

type PreviewProps = { kind: DesignKind; female?: boolean };

function PreviewImage({
  kind,
  female = false,
  src,
}: PreviewProps & { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <ObjectPreviewFallback kind={kind} female={female} />;
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={640}
      height={416}
      className="object-preview object-preview-image"
      loading="lazy"
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}

/** Static renders of the editor's models; no 3D assets load in the panel. */
export function ObjectPreview({ kind, female = false }: PreviewProps) {
  const src = objectPreviewPath(kind, female);
  return <PreviewImage key={src} kind={kind} female={female} src={src} />;
}
