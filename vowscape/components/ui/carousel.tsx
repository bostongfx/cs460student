"use client";

// Adapted from Cojeev's carousel registry: native scrolling without decorative dependencies.
import * as React from "react";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { nextCarouselIndex } from "@/lib/carousel-navigation";
import { cn } from "@/lib/utils";
export type CarouselPresentation = "shelf" | "story" | "index";
type CarouselState = {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  count: number;
  current: number;
  hasOverflow: boolean;
  canPrevious: boolean;
  canNext: boolean;
  update: () => void;
  scroll: (direction: number) => void;
  scrollTo: (index: number) => void;
  refresh: () => void;
  interrupt: () => void;
  settle: () => void;
  presentation: CarouselPresentation | undefined;
  direction: "ltr" | "rtl" | undefined;
};
function slidesIn(viewport: HTMLDivElement): HTMLElement[] {
  const row = Array.from(
    viewport.querySelectorAll<HTMLElement>("[data-carousel-items]")
  ).find((node) => node.closest('[data-slot="carousel-content"]') === viewport);
  return Array.from((row ?? viewport).children).filter(
    (node): node is HTMLElement => node instanceof HTMLElement
  );
}
function slidePosition(viewport: HTMLDivElement, slide: HTMLElement) {
  const view = viewport.getBoundingClientRect(),
    rect = slide.getBoundingClientRect(),
    css = getComputedStyle(viewport);
  const rtl = css.direction === "rtl",
    room = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  const padding =
    parseFloat(rtl ? css.scrollPaddingRight : css.scrollPaddingLeft) || 0;
  const left =
    viewport.scrollLeft +
    (rtl
      ? rect.right - view.right + viewport.clientLeft + padding
      : rect.left - view.left - viewport.clientLeft - padding);
  return rtl
    ? Math.max(-room, Math.min(0, left))
    : Math.max(0, Math.min(room, left));
}
const CarouselContext = React.createContext<CarouselState | null>(null);
export function useCarousel() {
  const state = React.useContext(CarouselContext);
  if (!state) throw new Error("Carousel parts must be inside Carousel");
  return state;
}

export type CarouselProps = React.ComponentProps<"div"> & {
  onIndexChange?: (index: number) => void;
  presentation?: CarouselPresentation;
};
export function Carousel({
  className,
  children,
  onIndexChange,
  presentation,
  ...props
}: CarouselProps) {
  const quiet = useReducedMotion();
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const currentRef = React.useRef(0),
    lastPosition = React.useRef(NaN);
  const intent = React.useRef<{ index: number; position: number } | null>(null);
  const indexCallback = React.useRef(onIndexChange);
  React.useEffect(() => {
    indexCallback.current = onIndexChange;
  }, [onIndexChange]);
  const [state, setState] = React.useState({
    count: 0,
    current: 0,
    hasOverflow: false,
    canPrevious: false,
    canNext: false,
  });
  const update = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const children = slidesIn(el),
      room = Math.max(0, el.scrollWidth - el.clientWidth);
    let current = currentRef.current;
    if (intent.current) {
      current = intent.current.index;
      if (Math.abs(el.scrollLeft - intent.current.position) < 2)
        intent.current = null;
    } else if (
      room > 1 &&
      (!Number.isFinite(lastPosition.current) ||
        Math.abs(lastPosition.current - el.scrollLeft) > 0.5)
    ) {
      let distance = Infinity;
      children.forEach((child, index) => {
        const next = Math.abs(slidePosition(el, child) - el.scrollLeft);
        if (next <= distance) {
          distance = next;
          current = index;
        }
      });
    }
    current = Math.max(0, Math.min(children.length - 1, current));
    currentRef.current = current;
    lastPosition.current = el.scrollLeft;
    setState((old) => {
      const next = {
        count: children.length,
        current,
        hasOverflow: room > 1,
        canPrevious:
          room > 1 && Math.abs(intent.current?.position ?? el.scrollLeft) > 1,
        canNext:
          room > 1 &&
          Math.abs(intent.current?.position ?? el.scrollLeft) < room - 1,
      };
      return Object.keys(next).every(
        (key) =>
          next[key as keyof typeof next] === old[key as keyof typeof next]
      )
        ? old
        : next;
    });
  }, []);
  const activeIndex = state.current;
  React.useEffect(() => {
    indexCallback.current?.(activeIndex);
  }, [activeIndex]);
  const seek = React.useCallback(
    (index: number, behavior: ScrollBehavior) => {
      if (!Number.isFinite(index)) return;
      const el = viewportRef.current;
      if (!el) return;
      const children = slidesIn(el),
        next = Math.max(0, Math.min(children.length - 1, Math.floor(index))),
        child = children[next];
      if (!child) {
        update();
        return;
      }
      const position = slidePosition(el, child);
      intent.current = { index: next, position };
      currentRef.current = next;
      el.scrollTo({ left: position, behavior });
      update();
    },
    [update]
  );
  const scrollTo = (index: number) => seek(index, quiet ? "instant" : "smooth");
  const scroll = (direction: number) => {
    const viewport = viewportRef.current;
    if (!viewport || !Number.isFinite(direction)) return;
    const positions = slidesIn(viewport).map((slide) =>
      Math.abs(slidePosition(viewport, slide))
    );
    const index = nextCarouselIndex(
      positions,
      Math.abs(intent.current?.position ?? viewport.scrollLeft),
      direction
    );
    if (index !== undefined) scrollTo(index);
  };
  const refresh = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const width = `${el.clientWidth}px`;
    if (el.style.getPropertyValue("--carousel-viewport-width") !== width)
      el.style.setProperty("--carousel-viewport-width", width);
    seek(currentRef.current, "instant");
  }, [seek]);
  const interrupt = () => {
    intent.current = null;
  };
  const settle = () => {
    if (intent.current) {
      intent.current = null;
      lastPosition.current = NaN;
      update();
    }
  };
  return (
    <CarouselContext.Provider
      value={{
        viewportRef,
        ...state,
        update,
        scroll,
        scrollTo,
        refresh,
        interrupt,
        settle,
        presentation,
        direction:
          props.dir === "rtl" ? "rtl" : props.dir === "ltr" ? "ltr" : undefined,
      }}
    >
      <div
        data-slot="carousel"
        data-part="root"
        data-carousel=""
        data-presentation={presentation}
        data-overflow={state.hasOverflow}
        data-motion={quiet ? "off" : undefined}
        role="region"
        aria-roledescription={state.hasOverflow ? "carousel" : undefined}
        className={cn("venue-carousel", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}
export type CarouselContentProps = React.ComponentProps<"div">;
export function CarouselContent({
  className,
  onScroll,
  onKeyDown,
  onPointerDown,
  onWheel,
  ...props
}: CarouselContentProps) {
  const carousel = useCarousel();
  const { viewportRef, refresh } = carousel;
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(refresh);
    const observe = () => {
      observer.disconnect();
      observer.observe(viewport);
      slidesIn(viewport).forEach((child) => observer.observe(child));
      refresh();
    };
    const mutations = new MutationObserver(observe);
    mutations.observe(viewport, { childList: true });
    observe();
    return () => {
      observer.disconnect();
      mutations.disconnect();
      if (timer.current) clearTimeout(timer.current);
    };
  }, [viewportRef, refresh]);
  return (
    <div
      {...props}
      ref={viewportRef}
      data-slot="carousel-content"
      className={cn("venue-carousel-track", className)}
      tabIndex={props.tabIndex ?? 0}
      onScroll={(event) => {
        carousel.update();
        onScroll?.(event);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(carousel.settle, 140);
      }}
      onPointerDown={(event) => {
        carousel.interrupt();
        onPointerDown?.(event);
      }}
      onWheel={(event) => {
        carousel.interrupt();
        onWheel?.(event);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          event.defaultPrevented ||
          event.target !== event.currentTarget ||
          !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
        )
          return;
        event.preventDefault();
        if (event.key === "Home") carousel.scrollTo(0);
        else if (event.key === "End") carousel.scrollTo(carousel.count - 1);
        else
          carousel.scroll(
            (event.key === "ArrowLeft" ? -1 : 1) *
              (getComputedStyle(event.currentTarget).direction === "rtl"
                ? -1
                : 1)
          );
      }}
    />
  );
}
export type CarouselItemProps = React.ComponentProps<"div">;
export function CarouselItem({ className, ...props }: CarouselItemProps) {
  return (
    <div
      data-slot="carousel-item"
      data-carousel-item=""
      data-part="item"
      role="group"
      aria-roledescription="slide"
      className={cn("venue-carousel-slide", className)}
      {...props}
    />
  );
}
export type CarouselNavigationProps = React.ComponentProps<"div">;
export function CarouselNavigation({
  className,
  ...props
}: CarouselNavigationProps) {
  return (
    <div
      data-slot="carousel-navigation"
      className={cn("venue-carousel-navigation", className)}
      {...props}
    />
  );
}
export type CarouselPreviousProps = React.ComponentProps<"button">;
export function CarouselPrevious({
  children,
  onClick,
  disabled,
  ...props
}: CarouselPreviousProps) {
  const carousel = useCarousel();
  return (
    <button
      type="button"
      data-slot="carousel-previous"
      data-part="trigger"
      aria-label="Previous slide"
      disabled={disabled || !carousel.canPrevious}
      data-stable-hit=""
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) carousel.scroll(-1);
      }}
      {...props}
    >
      {children ?? <ArrowLeft size={20} aria-hidden="true" />}
    </button>
  );
}
export type CarouselNextProps = React.ComponentProps<"button">;
export function CarouselNext({
  children,
  onClick,
  disabled,
  ...props
}: CarouselNextProps) {
  const carousel = useCarousel();
  return (
    <button
      type="button"
      data-slot="carousel-next"
      data-part="trigger"
      aria-label="Next slide"
      disabled={disabled || !carousel.canNext}
      data-stable-hit=""
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) carousel.scroll(1);
      }}
      {...props}
    >
      {children ?? <ArrowRight size={20} aria-hidden="true" />}
    </button>
  );
}
export type CarouselDotsProps = React.ComponentProps<"div">;
export function CarouselDots({
  ref,
  className,
  children,
  ...props
}: CarouselDotsProps) {
  const carousel = useCarousel();
  return (
    <div
      ref={ref}
      data-slot="carousel-dots"
      data-flow="off"
      className={cn("venue-carousel-dots", className)}
      role="group"
      aria-label="Tiles"
      {...props}
    >
      {children ??
        Array.from({ length: carousel.count }, (_, index) => (
          <CarouselDot key={index} index={index} />
        ))}
    </div>
  );
}
export type CarouselDotProps = React.ComponentProps<"button"> & {
  index: number;
};
export function CarouselDot({
  index,
  onClick,
  className,
  children,
  disabled,
  ...props
}: CarouselDotProps) {
  const carousel = useCarousel();
  return (
    <button
      data-slot="carousel-dot"
      data-part="indicator"
      type="button"
      data-stable-hit=""
      data-morph="none"
      disabled={
        disabled ||
        !Number.isInteger(index) ||
        index < 0 ||
        index >= carousel.count
      }
      aria-label={`Tile ${index + 1}`}
      aria-current={carousel.current === index ? "true" : undefined}
      className={cn("venue-carousel-dot", className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) carousel.scrollTo(index);
      }}
      {...props}
    >
      {children ?? (
        <span className="venue-carousel-dot-mark" aria-hidden="true" />
      )}
    </button>
  );
}
export function CarouselStatus() {
  const { current, count } = useCarousel();
  return (
    <p className="venue-carousel-status" role="status">
      Venue {current + 1} of {count}
    </p>
  );
}
