"use client";

import type { ReactNode } from "react";

export function JourneyCard({ children }: { children: ReactNode }) {
  return (
    <div
      className="journey-card"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          "--glow-x",
          `${event.clientX - rect.left}px`
        );
        event.currentTarget.style.setProperty(
          "--glow-y",
          `${event.clientY - rect.top}px`
        );
      }}
    >
      {children}
    </div>
  );
}
