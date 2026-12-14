import Link from "next/link";
import { HeroSpiral } from "@/components/hero-spiral";
import { JourneyCard } from "@/components/journey-card";
import { SproutsBackground } from "@/components/ui/sprouts-background";
import { Display, Hero } from "@/components/ui/typography";
import {
  ScrollRevealHeading,
  ScrollRevealSection,
} from "@/components/ui/motion-primitives";
export default function Home() {
  return (
    <main id="main-content" className="landing-page">
      <SproutsBackground
        spacing={28}
        opacity={0.10}
        color="var(--foreground)"
      />
      <section
        id="landing-hero"
        className="shell hero"
        aria-labelledby="hero-title"
      >
        <div>
          <Hero id="hero-title">
            <span className="hero-destination hero-reveal">
              Your destination.
            </span>
            <Display as="span" className="hero-promise hero-reveal">
              Your day, imagined.
            </Display>
          </Hero>
          <div className="hero-copy">
            <p className="intro hero-support hero-reveal">
              Explore wedding spaces from afar, then bring your celebration into
              view.
            </p>
            <div className="actions hero-support hero-reveal">
              <Link className="button" href="/venues">
                Explore venues ↗
              </Link>
            </div>
          </div>
        </div>
        <HeroSpiral />
      </section>
      <ScrollRevealSection
        id="how-it-works"
        className="shell section how-it-works"
        labelledBy="how-it-works-title"
      >
        <div className="journey-heading">
          <div>
            <ScrollRevealHeading id="how-it-works-title">
              From a place to a plan.
            </ScrollRevealHeading>
          </div>
          <p>
            Find your setting. Step inside. Bring your celebration into view,
            one detail at a time.
          </p>
        </div>
        <ol className="journey-steps">
          {[
            [
              "01",
              "Browse",
              "Find a setting that feels like you in our sample venue collection.",
              "Available",
            ],
            [
              "02",
              "Explore",
              "Step inside a 3D space and see it from a new perspective.",
              "Explore in 3D",
            ],
            [
              "03",
              "Arrange",
              "Make room for your celebration with tables, flowers, and finishing touches.",
              "Try the 3D editor",
            ],
            [
              "04",
              "Save",
              "Keep your arrangement in this browser, or export a JSON file to bring it back later.",
              "Browser save + JSON",
            ],
          ].map(([number, title, copy, status]) => (
            <li key={number}>
              <JourneyCard>
                <h3>{title}</h3>
                <p>{copy}</p>
                <span className="badge">{status}</span>
              </JourneyCard>
            </li>
          ))}
        </ol>
      </ScrollRevealSection>
    </main>
  );
}
