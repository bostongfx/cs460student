"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import {
  ArrowRight02Icon,
  type ArrowRight02IconHandle,
} from "@/components/ui/arrow-right-02";

export function AnimatedArrowLink({
  href,
  className,
  children,
  back = false,
  native = false,
}: {
  href: string;
  className: string;
  children: ReactNode;
  back?: boolean;
  native?: boolean;
}) {
  const arrow = useRef<ArrowRight02IconHandle>(null);
  const icon = (
    <ArrowRight02Icon
      ref={arrow}
      size={18}
      aria-hidden="true"
      className={back ? "animated-arrow-back" : undefined}
    />
  );

  const content = (
    <>
      {back && icon}
      {children}
      {!back && icon}
    </>
  );
  const animate = () => arrow.current?.startAnimation();
  if (native) {
    return (
      <a
        href={href}
        className={className}
        onMouseEnter={animate}
        onFocus={animate}
      >
        {content}
      </a>
    );
  }
  return (
    <Link
      href={href}
      className={className}
      onMouseEnter={animate}
      onFocus={animate}
    >
      {content}
    </Link>
  );
}
