import type { DesignKind } from "@/lib/viewer/design-schema";

/** Lightweight fallback when a rendered thumbnail is unavailable. */
export function ObjectPreviewFallback({
  kind,
  female = false,
}: {
  kind: DesignKind;
  female?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 160 104"
      fill="none"
      aria-hidden="true"
      className="object-preview"
    >
      <ellipse
        cx="80"
        cy="89"
        rx="43"
        ry="6"
        fill="currentColor"
        opacity="0.08"
      />
      {kind === "dinner" ? (
        <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
          <path d="M36 49 99 34 128 49 65 66Z" fill="var(--surface)" />
          <path d="M43 53v27m76-27v23M66 66v20M98 38v32" />
          {[45, 70, 95].map((x) => (
            <path key={x} d={`M${x} 64v17m0-13 12 6v12m-12-18v-9l12 6v9`} />
          ))}
        </g>
      ) : kind === "white-couch" ? (
        <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
          <rect
            x="40"
            y="34"
            width="80"
            height="38"
            rx="10"
            fill="var(--surface)"
          />
          <path d="M44 60h72v22H44Z" fill="var(--surface)" />
          <rect
            x="34"
            y="53"
            width="14"
            height="29"
            rx="5"
            fill="var(--surface)"
          />
          <rect
            x="112"
            y="53"
            width="14"
            height="29"
            rx="5"
            fill="var(--surface)"
          />
          <path d="M80 38v22M48 71h64M45 82v6m70-6v6" />
        </g>
      ) : kind === "mirror" ? (
        <g stroke="currentColor" strokeWidth="3">
          <path d="M57 85V35a23 23 0 0 1 46 0v50Z" fill="var(--pink)" />
          <path d="M62 80V35a18 18 0 0 1 36 0v45Z" fill="var(--surface)" />
          <path d="m70 48 17-18m-12 34 15-16" opacity="0.4" />
        </g>
      ) : kind === "wedding-gazebo" ? (
        <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
          <path d="M30 44 80 15l50 29Z" fill="var(--surface)" />
          <path d="M36 44h88M42 45v41m76-41v41M62 45v35m36-35v35" />
          <path d="M34 87h92l-12-8H46Z" fill="var(--surface)" />
          <path d="M48 40 80 21l32 19" stroke="var(--green-ink)" />
          <circle cx="80" cy="17" r="5" fill="var(--pink)" />
        </g>
      ) : kind === "arch" ? (
        <g stroke="currentColor" strokeWidth="4">
          <path d="M46 87V48a34 34 0 0 1 68 0v39M40 87h14m52 0h14" />
          <path
            d="M50 45c-1-19 29-38 45-23"
            stroke="var(--green-ink)"
            strokeDasharray="3 7"
            strokeWidth="9"
          />
          <circle cx="53" cy="37" r="6" fill="var(--pink)" stroke="none" />
          <circle cx="66" cy="24" r="7" fill="var(--pink)" stroke="none" />
        </g>
      ) : kind === "guest" ? (
        <g
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="81" cy="25" r="9" fill="var(--surface)" />
          {female ? (
            <path d="m75 39-14 32h39L86 39Z" fill="var(--pink)" />
          ) : (
            <path d="M70 40h23l-3 25H73Z" fill="var(--green)" />
          )}
          <path
            d={
              female
                ? "m73 73-3 13m18-13 5 13M69 43 54 54m40-11 14-12"
                : "m76 65-9 21m19-21 9 21M69 43 54 54m40-11 14-12"
            }
          />
        </g>
      ) : (
        <g stroke="var(--green-ink)" strokeWidth="2" strokeLinecap="round">
          {kind === "flower-stand" ? (
            <>
              <path
                d="M64 54 60 87m36-33 4 33M64 57h32m-33 9h34"
                stroke="currentColor"
              />
              <path
                d="M65 44h30l-3 15H68Z"
                fill="var(--surface)"
                stroke="currentColor"
              />
            </>
          ) : (
            <path
              d={
                kind === "white-flower-vase"
                  ? "M70 53c5 15-15 18-9 31 5 7 33 7 38 0 6-13-14-16-9-31Z"
                  : "M66 54h28l-4 31c-5 4-15 4-20 0Z"
              }
              fill="var(--surface)"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          )}
          <path d="M80 54V27m-2 26L64 30m18 20 15-23" />
          <path
            d="M78 42c-16 0-15-10-15-10 11-2 16 4 15 10m4-4c15 0 17-10 17-10-12-1-16 5-17 10"
            fill="var(--green)"
          />
          {[
            [64, 26],
            [80, 21],
            [97, 24],
            [72, 36],
            [90, 37],
          ].map(([cx, cy], i) => (
            <g key={i} stroke="var(--pink-ink)" strokeWidth="1">
              <circle
                cx={cx}
                cy={cy}
                r={kind === "flowers" ? 9 : 7}
                fill={
                  kind === "white-flower-vase"
                    ? "var(--surface)"
                    : "var(--pink)"
                }
              />
              <circle cx={cx} cy={cy} r="2" fill="var(--pink-ink)" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
