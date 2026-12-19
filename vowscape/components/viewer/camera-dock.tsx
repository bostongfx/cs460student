"use client";

// Dock proximity magnification inspired by React Bits, adapted to the existing camera buttons.
import {
  createContext,
  useContext,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";
import {
  motion,
  useAnimate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

const DockContext = createContext<MotionValue<number> | null>(null);
export function CameraDock({ children }: { children: ReactNode }) {
  const pointerX = useMotionValue(Infinity);
  return (
    <DockContext.Provider value={pointerX}>
      <div
        className="camera-quick-toolbar camera-dock"
        role="toolbar"
        aria-label="Camera tools"
        aria-orientation="horizontal"
        onPointerMove={(event) => {
          // Touch retains stable tap targets and leaves room for the scene.
          if (
            event.pointerType === "mouse" &&
            window.matchMedia("(min-width: 600px)").matches
          )
            pointerX.set(event.clientX);
        }}
        onPointerLeave={() => pointerX.set(Infinity)}
        onPointerCancel={() => pointerX.set(Infinity)}
        onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
            return;
          const buttons = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>(
              "button:not(:disabled)"
            )
          );
          const index = buttons.indexOf(
            document.activeElement as HTMLButtonElement
          );
          if (index < 0) return;
          event.preventDefault();
          const next =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? buttons.length - 1
                : (index +
                    (event.key === "ArrowRight" ? 1 : -1) +
                    buttons.length) %
                  buttons.length;
          buttons[next]?.focus();
        }}
      >
        {children}
      </div>
    </DockContext.Provider>
  );
}

export function DockButton({
  children,
  onClick,
  ...props
}: ComponentProps<"button">) {
  const pointerX = useContext(DockContext);
  const tile = useRef<HTMLDivElement>(null);
  const [icon, animate] = useAnimate<HTMLSpanElement>();
  const reducedMotion = useReducedMotion();
  const focused = useMotionValue(false);
  const size = useTransform(() => {
    if (reducedMotion || props.disabled) return 44;
    // Subscribe before the ref exists so the first mouse movement magnifies tiles.
    const pointer = pointerX?.get() ?? Infinity;
    const rect = tile.current?.getBoundingClientRect();
    const distance = rect
      ? Math.abs(pointer - (rect.left + rect.width / 2))
      : Infinity;
    const proximity = Math.max(0, 1 - distance / 160);
    return 44 + 16 * Math.max(proximity, focused.get() ? 0.35 : 0);
  });
  const spring = useSpring(size, { stiffness: 320, damping: 28, mass: 0.3 });
  const iconScale = useTransform(spring, [44, 60], [1, 1.3]);
  const active =
    props["aria-expanded"] === true || props["aria-pressed"] === true;
  return (
    <motion.div
      ref={tile}
      className="camera-dock-item"
      style={{
        width: reducedMotion ? 44 : spring,
        height: reducedMotion ? 44 : spring,
      }}
      data-active={active}
    >
      <button
        {...props}
        onFocus={(event) => {
          focused.set(true);
          props.onFocus?.(event);
        }}
        onBlur={(event) => {
          focused.set(false);
          props.onBlur?.(event);
        }}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented && !reducedMotion && icon.current) {
            void animate(
              icon.current,
              { y: [0, -9, 0] },
              { duration: 0.36, ease: "easeOut" }
            );
          }
        }}
      >
        <motion.span
          style={{ scale: reducedMotion ? 1 : iconScale }}
          className="camera-dock-icon"
        >
          <span ref={icon}>{children}</span>
        </motion.span>
      </button>
    </motion.div>
  );
}
