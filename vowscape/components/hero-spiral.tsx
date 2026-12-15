"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import InfiniteSpiral from "@/components/InfiniteSpiral";
import { venues } from "@/lib/venues";
import { assetPath } from "@/lib/asset-path";
import "./hero-spiral.css";

const scene = (id: string) => {
  const venue = venues.find((entry) => entry.id === id)!;
  return { src: assetPath(venue.image!), alt: venue.name, fit: "cover" as const };
};
const object = (name: string, alt: string, tone: string) => ({
  src: assetPath(`/previews/${name}.webp`),
  alt,
  fit: "contain" as const,
  tone,
});
const images = [
  scene("capitoline-courtyard"),
  object("wedding-gazebo", "Draped wedding gazebo", "var(--pink)"),
  scene("lake-brienz"),
  object("flower-stand", "Floral pedestal arrangement", "var(--green)"),
  scene("henrykow"),
  object("dinner", "Wedding dinner table arrangement", "var(--pink)"),
  scene("tullynakill-church"),
  object("arch", "Ceremony arch", "var(--green)"),
  scene("church-ruin"),
  object("flowers", "Wedding flower arrangement", "var(--pink)"),
];
const motionQuery =
  "(min-width: 640px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)";
function subscribeMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function motionSnapshot() {
  return window.matchMedia(motionQuery).matches;
}
function serverSnapshot() {
  return false;
}

export function HeroSpiral() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(true);
  const canAnimate = useSyncExternalStore(
    subscribeMotion,
    motionSnapshot,
    serverSnapshot
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let inView = true;
    const update = () => setActive(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
      update();
    });
    observer.observe(root);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <figure
      ref={rootRef}
      className="hero-spiral"
      aria-label="A glimpse of Vowscape spaces and celebration details"
    >
      <div className="hero-spiral-visual" aria-hidden="true">
        {canAnimate && active ? (
          <InfiniteSpiral
            items={images}
            animationMode="auto"
            speed={0.22}
            radius={180}
            cardWidth={166}
            cardHeight={142}
            verticalSpacing={78}
            perspective={1100}
            cardRadius={16}
            centerScale={1.12}
            edgeBlur={2}
            cardsPerTurn={7}
            pauseOnHover
            direction="up"
            edgeFade={0.35}
            grayscale={0}
          />
        ) : (
          <div className="hero-spiral-still">
            {[images[0]!, images[1]!, images[2]!].map((item) => (
              <div
                key={item.src}
                className="hero-spiral-still-card"
                style={{ background: "tone" in item ? item.tone : undefined }}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 42vw, 240px"
                  style={{
                    objectFit: item.fit,
                    padding: item.fit === "contain" ? 16 : 0,
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </figure>
  );
}
