"use client";

// React Bits GlassSurface's rectangular SVG lens, adapted for the scene UI.
// The native frosted-glass fallback avoids duplicating the WebGL scene renderer.
import {
  useEffect,
  useId,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

export function GlassSurface({
  children,
  borderRadius = 28,
  distortionScale = -180,
  displace = 0.5,
  backgroundOpacity = 0.1,
}: {
  children: ReactNode;
  borderRadius?: number;
  distortionScale?: number;
  displace?: number;
  backgroundOpacity?: number;
}) {
  const id = `scene-glass-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const root = useRef<HTMLDivElement>(null);
  const image = useRef<SVGFEImageElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const agent = navigator.userAgent;
    const compatible =
      /Chrome|Chromium|Edg\//.test(agent) &&
      CSS.supports("backdrop-filter", `url(#${id})`);
    element.dataset.refraction = String(compatible);
    const update = () => {
      const width = element.offsetWidth;
      const height = element.offsetHeight;
      if (!width || !height) return;
      const edge = Math.min(width, height) * 0.035;
      const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="r" x1="100%" y1="0%" x2="0%" y2="0%"><stop stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>
          <linearGradient id="b" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient>
          <filter id="soft"><feGaussianBlur stdDeviation="11"/></filter>
        </defs>
        <rect width="100%" height="100%" fill="black"/>
        <rect width="100%" height="100%" rx="${borderRadius}" fill="url(#r)"/>
        <rect width="100%" height="100%" rx="${borderRadius}" fill="url(#b)" style="mix-blend-mode:difference"/>
        <rect x="${edge}" y="${edge}" width="${width - edge * 2}" height="${height - edge * 2}" rx="${borderRadius}" fill="hsl(0 0% 50% / .93)" filter="url(#soft)"/>
      </svg>`;
      image.current?.setAttribute(
        "href",
        `data:image/svg+xml,${encodeURIComponent(svg)}`
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => observer.disconnect();
  }, [id, borderRadius]);
  const style = {
    borderRadius,
    "--scene-glass-filter": `url(#${id})`,
    "--scene-glass-opacity": backgroundOpacity,
  } as CSSProperties;
  return (
    <div ref={root} className="scene-glass-surface" style={style}>
      <svg className="scene-glass-filter" aria-hidden="true" focusable="false">
        <defs>
          <filter
            id={id}
            colorInterpolationFilters="sRGB"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
          >
            <feImage
              ref={image}
              width="100%"
              height="100%"
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={distortionScale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="red-shift"
            />
            <feColorMatrix
              in="red-shift"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="red"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={distortionScale + 10}
              xChannelSelector="R"
              yChannelSelector="G"
              result="green-shift"
            />
            <feColorMatrix
              in="green-shift"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="green"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={distortionScale + 20}
              xChannelSelector="R"
              yChannelSelector="G"
              result="blue-shift"
            />
            <feColorMatrix
              in="blue-shift"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="blue"
            />
            <feBlend in="red" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue" mode="screen" result="combined" />
            <feGaussianBlur in="combined" stdDeviation={displace} />
          </filter>
        </defs>
      </svg>
      <span className="scene-glass-sheen" aria-hidden="true" />
      <div className="scene-glass-content">{children}</div>
    </div>
  );
}
