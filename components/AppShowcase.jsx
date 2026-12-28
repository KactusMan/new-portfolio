"use client";

import { SiteCard } from "./WebsiteShowcase";

const APPS = [
  {
    number: "05",
    name: "Explain My Screen",
    type: "Next.js · TypeScript · Playwright · axe-core",
    detail:
      "Paste a link and it opens the page on a laptop and a phone, pins every problem on the real screenshot, then shows a fixed version side by side. Audits run in headless Chromium on Vercel.",
    tags: ["Next.js", "TypeScript", "Playwright", "Accessibility"],
    url: "https://explain-my-screen-ten.vercel.app",
    img: "/projects/explain-my-screen.jpg",
    year: "2026",
    scope: "Built by a colleague, deployed by me",
    colors: {
      bg: "#2a0d06",
      accent: "#ff3d1f",
      accentLight: "#ff7a63",
      glow: "rgba(255,61,31,0.3)",
      chrome: "#2a120c",
    },
  },
  {
    number: "06",
    name: "Pip & Puzzle",
    type: "HTML · CSS · Vanilla JavaScript",
    detail:
      "Concept store for personalised children's puzzles. Add a name, choose the hero's look and watch the puzzle artwork redraw live, from product page through to a demo checkout. No framework.",
    tags: ["JavaScript", "SVG", "E-commerce UX", "Concept"],
    url: "https://pip-puzzle-delta.vercel.app",
    img: "/projects/pip-puzzle.jpg",
    year: "2026",
    scope: "Built by a colleague, deployed by me",
    colors: {
      bg: "#1f1a4f",
      accent: "#ff6b5b",
      accentLight: "#ffc53d",
      glow: "rgba(255,107,91,0.3)",
      chrome: "#2b2256",
    },
  },
];

export default function AppShowcase() {
  return (
    <section
      id="products"
      className="relative overflow-hidden border-b border-carbon bg-lavender px-4 sm:px-6 lg:px-8 py-16 text-onyx md:py-24"
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-[1.25fr_0.75fr] md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.24em] text-violet">
              {"// Beyond the CMS"}
            </p>
            <h2 className="font-display text-5xl sm:text-7xl md:text-9xl uppercase leading-[0.85] tracking-tight">
              Product
              <br />
              <span className="text-violet">builds.</span>
            </h2>
          </div>
          <p className="max-w-md font-body text-sm leading-relaxed text-onyx/70 md:justify-self-end md:text-base">
            Working apps and concepts you can try right now. Open one and put it through its paces.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {APPS.map((site, index) => (
            <div key={site.number} className={index % 2 === 1 ? "md:mt-12" : ""}>
              <SiteCard site={site} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
