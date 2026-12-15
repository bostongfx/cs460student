"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { ClickSpark } from "@/components/ui/click-spark";
import {
  ArrowRight02Icon,
  type ArrowRight02IconHandle,
} from "@/components/ui/arrow-right-02";

export function CelebrationLink() {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const arrow = useRef<ArrowRight02IconHandle>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  return (
    <ClickSpark
      className="celebration-spark"
      count={10}
      style={{
        width: "max-content",
        height: "auto",
        margin: -40,
        background: "transparent",
      }}
    >
      <Link
        className="button"
        href="/venues"
        onMouseEnter={() => arrow.current?.startAnimation()}
        onFocus={() => arrow.current?.startAnimation()}
        onClick={(event) => {
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          event.preventDefault();
          if (!timer.current)
            timer.current = setTimeout(() => router.push("/venues"), 350);
        }}
      >
        Explore venues{" "}
        <ArrowRight02Icon ref={arrow} size={20} aria-hidden="true" />
      </Link>
    </ClickSpark>
  );
}
