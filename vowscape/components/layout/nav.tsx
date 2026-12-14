"use client";

import { Moon, Sun } from "lucide-react";
import CardNav from "@/components/CardNav";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";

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
    links: [
      { label: "Meet Vowscape", href: "/planners" },
      { label: "Venue import preview", href: "/planners/import" },
    ],
  },
];

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function NavThemeToggle(): ReactNode {
  const mounted = useIsMounted();
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const next = isDark ? "light" : "dark";

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const supportsViewTransitions =
      typeof document !== "undefined" &&
      typeof document.startViewTransition === "function";

    if (!supportsViewTransitions || prefersReducedMotion) {
      setTheme(next);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    const root = document.documentElement;
    root.style.setProperty("--theme-cx", `${cx}px`);
    root.style.setProperty("--theme-cy", `${cy}px`);
    root.style.setProperty("--theme-r", `${radius}px`);
    root.dataset.themeAnim = "1";

    const transition = document.startViewTransition(() => {
      setTheme(next);
    });

    transition.finished.finally(() => {
      delete root.dataset.themeAnim;
    });
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Toggle theme"
      }
      aria-pressed={mounted ? isDark : undefined}
      className="focus-ring bg-background ring-foreground/8 relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full ring-1 transition-colors"
    >
      <span aria-hidden="true" className="relative h-4 w-4">
        <Sun
          className={`text-foreground absolute inset-0 h-4 w-4 transition-all duration-300 ${
            mounted && isDark
              ? "scale-100 rotate-0 opacity-100"
              : "scale-0 -rotate-90 opacity-0"
          }`}
        />
        <Moon
          className={`text-foreground absolute inset-0 h-4 w-4 transition-all duration-300 ${
            mounted && !isDark
              ? "scale-100 rotate-0 opacity-100"
              : "scale-0 rotate-90 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}

export function Nav(): ReactNode {
  const pathname = usePathname();

  if (pathname !== "/") {
    return (
      <header className="shell site-simple-header">
        <Link
          href="/#landing-hero"
          className="nav-wordmark"
          aria-label="Vowscape home"
        >
          Vowscape
        </Link>
        <NavThemeToggle />
      </header>
    );
  }

  return (
    <header className="site-card-nav">
      <CardNav
        key={pathname}
        logo={<span className="nav-wordmark">Vowscape</span>}
        logoAlt="Vowscape home"
        logoHref="/#landing-hero"
        items={NAV_ITEMS}
        cta={{ label: "Explore venues", href: "/venues" }}
        accessory={<NavThemeToggle />}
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
