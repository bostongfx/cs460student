"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { GripHorizontal } from "lucide-react";
import { GlassSurface } from "@/components/ui/glass-surface";
import { constrainNavbar, navbarViewport } from "@/lib/navbar-position";

type Position = { x: number; y: number };
export function MovableSceneNavbar({
  children,
  onMoveStart,
  panelOpen = false,
}: {
  children: ReactNode;
  panelOpen?: boolean;
  onMoveStart: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    pointer: number;
    x: number;
    y: number;
    origin: Position;
    previous: Position | null;
  } | null>(null);
  const [position, setPosition] = useState<Position | null>(null);
  const [dragging, setDragging] = useState(false);
  const constrain = (point: Position) => {
    const rect = root.current?.getBoundingClientRect();
    const viewport = navbarViewport(
      window.innerWidth,
      window.innerHeight,
      panelOpen
    );
    return constrainNavbar(
      point.x,
      point.y,
      rect?.width ?? 0,
      rect?.height ?? 0,
      viewport.width,
      viewport.height
    );
  };
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const resize = () => {
      const rect = node.getBoundingClientRect();
      const viewport = navbarViewport(
        window.innerWidth,
        window.innerHeight,
        panelOpen
      );
      setPosition((current) =>
        current
          ? constrainNavbar(
              current.x,
              current.y,
              rect.width,
              rect.height,
              viewport.width,
              viewport.height
            )
          : null
      );
    };
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    window.addEventListener("resize", resize);
    resize();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [panelOpen]);
  return (
    <div
      ref={root}
      className="movable-scene-navbar"
      data-dragging={dragging}
      style={
        position
          ? { left: position.x, top: position.y, transform: "none" }
          : undefined
      }
      onPointerDown={(event) => {
        if (event.button !== 0 || !(event.target instanceof Element)) return;
        const control = event.target.closest(
          "a,button,input,select,[role='menuitem']"
        );
        if (control && !control.hasAttribute("data-navbar-grip")) return;
        const rect = event.currentTarget.getBoundingClientRect();
        drag.current = {
          pointer: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          origin: { x: rect.left, y: rect.top },
          previous: position,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
        onMoveStart();
        event.preventDefault();
      }}
      onPointerMove={(event) => {
        const start = drag.current;
        if (!start || start.pointer !== event.pointerId) return;
        setPosition(
          constrain({
            x: start.origin.x + event.clientX - start.x,
            y: start.origin.y + event.clientY - start.y,
          })
        );
      }}
      onPointerUp={(event) => {
        if (drag.current?.pointer !== event.pointerId) return;
        drag.current = null;
        setDragging(false);
        if (event.currentTarget.hasPointerCapture(event.pointerId))
          event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onLostPointerCapture={() => {
        drag.current = null;
        setDragging(false);
      }}
      onPointerCancel={() => {
        if (drag.current) setPosition(drag.current.previous);
        drag.current = null;
        setDragging(false);
      }}
    >
      <GlassSurface
        borderRadius={28}
        distortionScale={-180}
        displace={0.5}
        backgroundOpacity={0.1}
      >
        <button
          type="button"
          className="navbar-drag-grip"
          data-navbar-grip=""
          aria-label="Move navigation bar. Use arrow keys to move; Home to return to top center."
          title="Drag to move · arrow keys to reposition · Home to reset"
          onDoubleClick={() => setPosition(null)}
          onKeyDown={(event) => {
            if (event.key === "Home") {
              event.preventDefault();
              setPosition(null);
              return;
            }
            const directions: Record<string, Position> = {
              ArrowLeft: { x: -1, y: 0 },
              ArrowRight: { x: 1, y: 0 },
              ArrowUp: { x: 0, y: -1 },
              ArrowDown: { x: 0, y: 1 },
            };
            const delta = directions[event.key];
            if (!delta) return;
            event.preventDefault();
            onMoveStart();
            const rect = root.current?.getBoundingClientRect();
            if (rect)
              setPosition(
                constrain({
                  x: rect.left + delta.x * (event.shiftKey ? 40 : 12),
                  y: rect.top + delta.y * (event.shiftKey ? 40 : 12),
                })
              );
          }}
        >
          <GripHorizontal size={20} aria-hidden="true" />
        </button>
        <header className="immersive-toolbar">{children}</header>
      </GlassSurface>
    </div>
  );
}
