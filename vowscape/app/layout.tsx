import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Nav } from "@/components/layout/nav";
import { SkipToContent } from "@/components/layout/skip-to-content";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Vowscape | Imagine your day, anywhere",
    template: "%s | Vowscape",
  },
  description:
    "A destination wedding planning prototype for exploring spaces together, wherever you are.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* Browser extensions such as Grammarly add attributes before hydration.
          Suppress only this element's mismatch; descendants remain checked. */}
      <body suppressHydrationWarning>
        <SkipToContent />
        <Nav />
        {children}
      </body>
    </html>
  );
}
