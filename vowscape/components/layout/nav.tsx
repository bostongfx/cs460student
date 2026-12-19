"use client";

import CardNav from "@/components/CardNav";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const NAV_ITEMS = [
  {
    label: "Explore venues",
    description: "Discover your setting.",
    bgColor: "var(--pink)",
    textColor: "var(--foreground)",
    links: [
      { label: "Browse venues", href: "/venues" },
      { label: "Open the 3D editor", href: "/editor" },
    ],
  },
  {
    label: "How it works",
    description: "From finding a space to making it yours.",
    bgColor: "var(--green)",
    textColor: "var(--foreground)",
    links: [{ label: "Follow the journey", href: "/#how-it-works" }],
  },
  {
    label: "For planners",
    description: "Bring the space to the couple.",
    bgColor: "var(--surface)",
    textColor: "var(--foreground)",
    links: [{ label: "Import a venue", href: "/planners/import" }],
  },
];

export function Nav(): ReactNode {
  const pathname = usePathname();

  if (pathname === "/editor") return null;

  return (
    <header className="site-card-nav">
      <CardNav
        key={pathname}
        logo={<span className="nav-wordmark">Vowscape</span>}
        logoAlt="Vowscape home"
        logoHref="/#landing-hero"
        items={NAV_ITEMS}
        cta={{
          label: "Explore venues",
          href: "/venues",
          current: pathname === "/venues",
        }}
        linkComponent={Link}
        ariaLabel="Primary"
        cardEffect="rise"
        openOn="click"
        surface="solid"
        stagger={0.12}
        bounce={0.2}
        menuLabel
        speed={1}
        cardHeight={190}
        intro={false}
      />
    </header>
  );
}
