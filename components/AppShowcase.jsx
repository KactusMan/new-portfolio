"use client";

import { SiteCard } from "./WebsiteShowcase";

const APPS = [
  {
    number: "01",
    name: "ImPsychOut website",
    type: "Next.js · React · GSAP · Framer Motion",
    detail:
      "Website for clinical psychologist Laraib Fatima Ahmed. It explains her therapy in plain, warm language and takes consultation requests by form and email. Hand-drawn details, two cats that chase your cursor, and a private admin area where she edits the words and photos herself.",
    tags: ["Next.js", "React", "GSAP", "Framer Motion", "Resend", "Custom CMS"],
    url: "https://www.impsychout.com",
    img: "/projects/impsychout-website.jpg",
    alt: "Services section of the ImPsychOut website",
    wide: true,
    year: "2026",
    scope: "Design + full-stack website",
    colors: {
      bg: "#3d1c2a",
      accent: "#f4a9bb",
      accentLight: "#f9cdd8",
      glow: "rgba(244,169,187,0.35)",
      chrome: "#3a1f2b",
    },
  },
  {
    number: "02",
    name: "ImPsychOut practice app",
    type: "Rust · Tauri · React · SQLCipher",
    detail:
      "The Windows app she runs her practice with: clients, sessions, notes, online forms and backups. Records stay on her computer in an encrypted database, and form answers are locked in the client's browser before they are sent. The people on this screen are invented.",
    tags: ["Rust", "Tauri", "React", "TypeScript", "Encrypted records", "Google Calendar"],
    windowTitle: "ImPsychOut for Windows",
    img: "/projects/impsychout-windows.jpg",
    alt: "Calendar in the ImPsychOut Windows app, with invented clients",
    wide: true,
    year: "2026",
    scope: "Windows desktop app",
    colors: {
      bg: "#1c2b57",
      accent: "#9dbcf0",
      accentLight: "#c3d7f8",
      glow: "rgba(157,188,240,0.35)",
      chrome: "#24376b",
    },
  },
  {
    number: "03",
    name: "Notchworthy",
    type: "Next.js · TypeScript · Supabase",
    detail:
      "Employee performance platform for goals, attendance, reviews and pay decisions, with separate views for employees, managers and HR. The live link opens the sign-in page, so ask me for a walkthrough.",
    tags: ["Next.js", "TypeScript", "Supabase", "Role-based access"],
    url: "https://notchworthy.vercel.app",
    img: "/projects/notchworthy.jpg",
    alt: "Notchworthy dashboard with sample employee data",
    year: "2026",
    scope: "Full-stack HR platform",
    colors: {
      bg: "#141c3f",
      accent: "#7f95ff",
      accentLight: "#aebcff",
      glow: "rgba(127,149,255,0.3)",
      chrome: "#1a2450",
    },
  },
  {
    number: "04",
    name: "Explain My Screen",
    type: "Next.js · TypeScript · Playwright · axe-core",
    detail:
      "Paste a link and it opens the page on a laptop and a phone, pins every problem on the real screenshot, then shows a fixed version side by side. Audits run in headless Chromium on Vercel.",
    tags: ["Next.js", "TypeScript", "Playwright", "Accessibility"],
    url: "https://explain-my-screen-ten.vercel.app",
    img: "/projects/explain-my-screen.jpg",
    year: "2026",
    scope: "Full-stack Next.js app",
    colors: {
      bg: "#2a0d06",
      accent: "#ff3d1f",
      accentLight: "#ff7a63",
      glow: "rgba(255,61,31,0.3)",
      chrome: "#2a120c",
    },
  },
  {
    number: "05",
    name: "MatFlow",
    type: "React · Express · MongoDB",
    detail:
      "Materials ordering for property renovation teams. Vendors request materials, the office approves, and a buying assistant turns WhatsApp lists into an Amazon cart. The live link opens the sign-in page, and the screen shows made-up data.",
    tags: ["React", "Express", "MongoDB", "AI assistant"],
    url: "https://property-material-listing.vercel.app",
    img: "/projects/matflow.jpg",
    alt: "MatFlow office overview with made-up data",
    year: "2026",
    scope: "Full-stack web app",
    colors: {
      bg: "#2a1408",
      accent: "#e8743b",
      accentLight: "#f3a47e",
      glow: "rgba(232,116,59,0.3)",
      chrome: "#2b1a10",
    },
  },
  {
    number: "06",
    name: "Headroom",
    type: "Rust · Tauri · Windows",
    detail:
      "Free Windows drive cleaner. It explains what is filling the drive in plain words, shows when you last used it, and removes only what you approve. Try it in the browser or download it.",
    tags: ["Rust", "Tauri", "Windows", "Free download"],
    url: "https://headroom-gilt.vercel.app",
    img: "/projects/headroom.jpg",
    alt: "Headroom overview page on sample data",
    year: "2026",
    scope: "Windows desktop app",
    colors: {
      bg: "#2b2200",
      accent: "#ffc800",
      accentLight: "#ffdb57",
      glow: "rgba(255,200,0,0.28)",
      chrome: "#2a2408",
    },
  },
  {
    number: "07",
    name: "Fingerpost",
    type: "Rust · Tauri · Windows",
    detail:
      "Free file explorer for Windows. See what is inside a folder and how big it is before you open it, find files as you type, and undo your changes. Try it in the browser or download it.",
    tags: ["Rust", "Tauri", "Windows", "Free download"],
    url: "https://fingerpost-psi.vercel.app",
    img: "/projects/fingerpost.jpg",
    alt: "Fingerpost homepage showing folders with their contents peeking out",
    year: "2026",
    scope: "Windows desktop app",
    colors: {
      bg: "#0c2620",
      accent: "#2bb58b",
      accentLight: "#6fd9b9",
      glow: "rgba(43,181,139,0.3)",
      chrome: "#12302a",
    },
  },
  {
    number: "08",
    name: "Pip & Puzzle",
    type: "HTML · CSS · Vanilla JavaScript",
    detail:
      "Concept store for personalised children's puzzles. Add a name, choose the hero's look and watch the puzzle artwork redraw live, from product page through to a demo checkout. No framework.",
    tags: ["JavaScript", "SVG", "E-commerce UX", "Concept"],
    url: "https://pip-puzzle-delta.vercel.app",
    img: "/projects/pip-puzzle.jpg",
    year: "2026",
    scope: "Concept storefront",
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
            Web apps, Windows tools and a concept store. Open one and put it through its paces.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {APPS.map((site, index) => (
            <div
              key={site.number}
              className={site.wide ? "md:col-span-2" : index % 2 === 1 ? "md:mt-12" : ""}
            >
              <SiteCard site={site} index={index} wide={site.wide} priority={index === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
