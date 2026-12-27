"use client";

import Link from "next/link";
import {
  IconFileTextBolt,
  IconShare,
  IconInbox,
  IconCode,
  IconInnerShadowTop,
} from "@tabler/icons-react";

import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { BentoCard, BentoGrid } from "~/components/ui/bento-grid";
import { Marquee } from "~/components/ui/marquee";
import { AnimatedThemeToggler } from "~/components/ui/animated-theme-toggler";
import { useUser } from "~/hooks/api/auth";

// ── Marquee content ──────────────────────────────────────────────────────────

const fieldTypes = [
  { type: "TEXT", emoji: "📝", desc: "Short text answer" },
  { type: "EMAIL", emoji: "📧", desc: "Email address" },
  { type: "NUMBER", emoji: "🔢", desc: "Numeric value" },
  { type: "YES / NO", emoji: "✅", desc: "Boolean choice" },
  { type: "PASSWORD", emoji: "🔒", desc: "Secure input" },
];

const mockSubmissions = [
  { name: "Alex M.", form: "Contact Form", time: "just now" },
  { name: "Sarah K.", form: "Job Application", time: "2m ago" },
  { name: "Raj P.", form: "Feedback Survey", time: "5m ago" },
  { name: "Emma L.", form: "Event RSVP", time: "8m ago" },
  { name: "James T.", form: "Bug Report", time: "12m ago" },
  { name: "Priya S.", form: "User Research", time: "15m ago" },
];

const apiRoutes = [
  { method: "POST", path: "/api/form/createForm" },
  { method: "POST", path: "/api/form/submitForm" },
  { method: "GET",  path: "/api/form/getFormSubmissions" },
  { method: "POST", path: "/api/auth/login" },
  { method: "POST", path: "/api/auth/signup" },
];

// ── Bento features ───────────────────────────────────────────────────────────

const features = [
  {
    Icon: IconFileTextBolt,
    name: "5 field types built-in",
    description:
      "Text, email, number, yes/no, and password — ready to add to any form instantly.",
    className: "col-span-3 lg:col-span-1",
    background: (
      <Marquee
        pauseOnHover
        className="absolute top-8 [mask-image:linear-gradient(to_top,transparent_30%,#000_100%)] [--duration:18s]"
      >
        {fieldTypes.map((f) => (
          <div
            key={f.type}
            className="mx-1.5 w-36 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 border-black bg-white p-3 shadow-[2px_2px_0px_black] transition-shadow hover:shadow-[3px_3px_0px_black]"
          >
            <div className="mb-1 text-xl">{f.emoji}</div>
            <div className="text-xs font-bold">{f.type}</div>
            <div className="text-xs text-muted-foreground">{f.desc}</div>
          </div>
        ))}
      </Marquee>
    ),
  },
  {
    Icon: IconInbox,
    name: "Responses come to you",
    description:
      "Every submission lands in your dashboard with dynamic columns per form.",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute top-4 right-4 w-80 space-y-2 [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)]">
        {mockSubmissions.map((s, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-lg border-2 border-black bg-white px-3 py-2 shadow-[2px_2px_0px_black] text-xs"
          >
            <div>
              <span className="font-bold">{s.name}</span>
              <span className="text-muted-foreground ml-1">submitted {s.form}</span>
            </div>
            <span className="text-muted-foreground whitespace-nowrap">{s.time}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    Icon: IconShare,
    name: "Share with one link",
    description:
      "Every form gets a public URL — no account needed to respond.",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute top-6 left-6 right-6 [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)]">
        <div className="rounded-xl border-2 border-black bg-secondary px-4 py-3 shadow-[3px_3px_0px_black] font-mono text-sm">
          <span className="text-muted-foreground select-none">rayforms.app/</span>
          <span className="font-bold text-primary">form/abc-123-def</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {["No login required", "Works on any device", "Instant delivery", "Stored securely"].map(
            (item) => (
              <div
                key={item}
                className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-white px-2.5 py-1.5 shadow-[2px_2px_0px_black] text-xs font-medium"
              >
                <span className="text-green-600">✓</span> {item}
              </div>
            ),
          )}
        </div>
      </div>
    ),
  },
  {
    Icon: IconCode,
    name: "OpenAPI docs included",
    description:
      "Every endpoint is documented and explorable via Scalar at /docs.",
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute top-6 left-4 right-4 space-y-2 [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)]">
        {apiRoutes.map((r) => (
          <div
            key={r.path}
            className="flex items-center gap-2 rounded-lg border-2 border-black bg-white px-2.5 py-2 shadow-[2px_2px_0px_black]"
          >
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] font-bold text-white ${
                r.method === "GET" ? "bg-green-600" : "bg-primary"
              }`}
            >
              {r.method}
            </span>
            <span className="font-mono text-[10px] truncate">{r.path}</span>
          </div>
        ))}
      </div>
    ),
  },
];

// ── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  const { user, isLoading } = useUser();
  const dashboardHref = !isLoading && user ? "/dashboard" : "/login";

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="border-b-2 border-black bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2 font-bold text-lg">
            <IconInnerShadowTop className="size-6 text-primary" />
            rayForms
          </div>
          <div className="flex items-center gap-2">
            <AnimatedThemeToggler />
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild size="sm">
              <Link href={dashboardHref}>Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
        <Badge variant="secondary" className="mb-6 border-2 border-black shadow-[2px_2px_0px_black] text-xs font-bold">
          MVP · Built to Learn · More coming soon
        </Badge>
        <h1 className="text-5xl font-black tracking-tight md:text-7xl leading-[1.1]">
          Build Forms{" "}
          <span className="text-primary">That Feel Alive</span>
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground">
          Create, share, and collect responses with rayForms — a full-stack form
          builder with a visual editor, shareable public links, and an
          OpenAPI-documented backend.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Button asChild size="lg" className="px-8">
            <Link href={dashboardHref}>Get Started →</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="https://github.com/rayhqE/rayForms" target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          </Button>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <BentoGrid>
          {features.map((feature, idx) => (
            <BentoCard key={idx} {...feature} />
          ))}
        </BentoGrid>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-black py-8 text-center text-sm text-muted-foreground">
        <p>
          Built by{" "}
          <a
            href="https://github.com/rayhqE"
            className="font-bold underline underline-offset-2"
            target="_blank"
            rel="noreferrer"
          >
            Rayyan
          </a>{" "}
          · Inspired by QuestForm ·{" "}
          <a
            href="https://github.com/rayhqE/rayForms"
            className="font-bold underline underline-offset-2"
            target="_blank"
            rel="noreferrer"
          >
            Open Source
          </a>
        </p>
      </footer>
    </div>
  );
}
