import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import Testimonials from "@/components/Testimonials";
import {
  profile,
  whatIDo,
  projects,
  about,
  experience,
  education,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="mx-auto max-w-5xl px-6">
        <Hero />
      </main>
      <SkillsMarquee />
      <main className="mx-auto max-w-5xl px-6">
        <WhatIDo />
        <Work />
        <About />
        <Recommendations />
        <Experience />
      </main>
      <Footer />
    </>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="relative flex min-h-[92vh] flex-col justify-center py-24">
      <div className="rise mb-6 flex items-center gap-3" style={{ animationDelay: "0ms" }}>
        <span className="relative inline-flex h-10 w-10 overflow-hidden rounded-full bg-red-soft ring-1 ring-line">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/satwik.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
        </span>
        <p className="eyebrow">👋 Hey, I&rsquo;m {profile.firstName}</p>
      </div>

      <h1 className="font-serif text-[clamp(3.5rem,13vw,9rem)] font-light leading-[0.92] tracking-tight">
        <span className="rise block" style={{ animationDelay: "80ms" }}>
          {profile.role[0]}
        </span>
        <span
          className="rise block italic text-red"
          style={{ animationDelay: "180ms" }}
        >
          {profile.role[1]}
        </span>
      </h1>

      <p
        className="rise mt-8 max-w-xl text-lg leading-relaxed text-muted"
        style={{ animationDelay: "300ms" }}
      >
        {profile.tagline}. A Product Manager who codes — turning
        &ldquo;wouldn&rsquo;t it be cool if&hellip;&rdquo; into shipped.
      </p>

      <div
        className="rise mt-10 flex flex-wrap items-center gap-4"
        style={{ animationDelay: "420ms" }}
      >
        <a
          href="#work"
          className="rounded-full bg-red px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-red-deep"
        >
          See the work
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-sm font-medium text-ink"
        >
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-sm font-medium text-ink"
        >
          LinkedIn
        </a>
      </div>

      <div className="absolute bottom-8 left-0 flex items-center gap-2 text-muted">
        <span className="bob text-lg">↓</span>
        <span className="font-mono text-xs uppercase tracking-wider">Scroll</span>
      </div>
    </section>
  );
}

/* ---------------- Skills marquee ---------------- */
function SkillsMarquee() {
  const skills = [
    "Product Strategy",
    "0→1",
    "Product Discovery",
    "TypeScript",
    "AI Products",
    "WhatsApp Commerce",
    "Growth",
    "Prototyping",
    "WordPress",
    "Python",
  ];
  return (
    <div className="overflow-hidden border-y border-line bg-ink py-5 text-paper">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <span key={dup} aria-hidden={dup === 1} className="flex items-center">
            {skills.map((s) => (
              <span key={s} className="mx-6 flex items-center gap-6 text-lg font-medium">
                {s}
                <span className="text-red">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- What I Do ---------------- */
function WhatIDo() {
  return (
    <section className="py-20 sm:py-28">
      <Reveal as="p" className="eyebrow mb-10">
        {whatIDo.intro}
      </Reveal>
      <Reveal
        as="p"
        className="max-w-3xl font-serif text-2xl font-light leading-snug sm:text-3xl"
      >
        {whatIDo.statement}
      </Reveal>
      <div className="mt-14 grid gap-10 sm:grid-cols-3">
        {whatIDo.pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 120}>
            <h3 className="mb-2 text-base font-semibold">{p.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Work ---------------- */
const TILES = [
  "linear-gradient(135deg, #de3b2f 0%, #ff8a6e 100%)",
  "linear-gradient(135deg, #b62e24 0%, #de3b2f 100%)",
  "linear-gradient(135deg, #1f1a18 0%, #5a2a22 100%)",
  "linear-gradient(135deg, #ff6f5e 0%, #ffd2c7 100%)",
];

function Work() {
  return (
    <section id="work" className="border-t border-line py-20 sm:py-28">
      <Reveal className="mb-14 flex items-baseline justify-between">
        <h2 className="font-serif text-4xl font-light tracking-tight sm:text-5xl">
          Selected work
        </h2>
        <p className="eyebrow hidden sm:block">{projects.length} projects</p>
      </Reveal>

      <div className="flex flex-col gap-20 sm:gap-28">
        {projects.map((p, i) => {
          const reversed = i % 2 === 1;
          return (
            <Reveal
              key={p.num}
              className={`group grid items-center gap-8 sm:grid-cols-2 sm:gap-14 ${
                reversed ? "sm:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Visual tile */}
              <a
                href={p.links[0]?.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-2xl"
              >
                <div
                  className="relative aspect-[4/3] w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  style={{ background: TILES[p.accent] }}
                >
                  <div className="absolute left-5 top-5 flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  </div>
                  <span className="absolute left-6 top-14 max-w-[70%] font-mono text-xs uppercase leading-relaxed tracking-wider text-white/80">
                    {p.metric}
                  </span>
                  <span className="absolute bottom-4 right-6 font-serif text-[5.5rem] font-light leading-none text-white/85">
                    {p.num}
                  </span>
                </div>
              </a>

              {/* Text */}
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm text-red">{p.num}</span>
                  <span className="font-mono text-xs text-muted">/ {p.year}</span>
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-red-soft px-3 py-1 text-xs font-medium text-red-deep"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-serif text-2xl font-normal leading-tight tracking-tight sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted">
                  {p.description}
                </p>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
                  {p.stack}
                </p>
                <div className="mt-5 flex flex-wrap gap-5">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-sm font-medium text-ink"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-28">
      <div className="grid items-start gap-12 sm:grid-cols-[1fr_1.2fr] sm:gap-16">
        {/* Photo */}
        <Reveal variant="image" className="relative">
          <div className="absolute -left-3 -top-3 -z-10 h-full w-full rounded-2xl bg-red" />
          <div
            className="aspect-[4/5] w-full overflow-hidden rounded-2xl"
            style={{ background: "linear-gradient(135deg,#de3b2f,#ffd2c7)" }}
          >
            <Parallax speed={-0.06} className="h-[112%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/satwik.jpg"
                alt="Satwik Relwani"
                className="h-full w-full object-cover"
              />
            </Parallax>
          </div>
        </Reveal>

        {/* Text */}
        <div>
          <Reveal as="p" className="eyebrow mb-8">
            {about.heading}
          </Reveal>
          <div className="space-y-6">
            {about.paragraphs.map((para, i) => (
              <Reveal
                key={i}
                as="p"
                delay={i * 100}
                className={
                  i === 0
                    ? "font-serif text-2xl font-light leading-snug sm:text-3xl"
                    : "leading-relaxed text-muted"
                }
              >
                {para}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Recommendations (slider) ---------------- */
function Recommendations() {
  return (
    <section className="border-t border-line py-20 sm:py-28">
      <Reveal as="p" className="eyebrow mb-10">
        Kind words
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
    </section>
  );
}

/* ---------------- Experience ---------------- */
function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 sm:py-28">
      <div className="grid gap-12 sm:grid-cols-[1fr_2fr]">
        <div>
          <Reveal as="p" className="eyebrow mb-8">
            Experience
          </Reveal>
          <Reveal className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Education & certs
            </p>
            {education.map((e) => (
              <div key={e.school} className="text-sm">
                <p className="font-medium">{e.school}</p>
                <p className="text-muted">{e.detail}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <ol className="space-y-10">
          {experience.map((role, i) => (
            <Reveal as="li" key={i} delay={i * 90} className="relative border-l border-line pl-6">
              <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-red" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">{role.title}</h3>
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  {role.period}
                </span>
              </div>
              <p className="mb-3 text-sm font-medium text-red">{role.company}</p>
              <ul className="space-y-1.5">
                {role.points.map((pt, j) => (
                  <li key={j} className="text-sm leading-relaxed text-muted">
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  const words = ["build", "ship", "launch", "create"];
  return (
    <footer id="contact" className="mt-12 border-t border-line bg-ink text-paper">
      <div className="overflow-hidden py-10">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <span
              key={dup}
              aria-hidden={dup === 1}
              className="font-serif text-5xl font-light italic sm:text-7xl"
            >
              {words.map((w, i) => (
                <span key={i} className="mx-6">
                  let&rsquo;s {w} something good
                  <span className="text-red"> · </span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 pb-14">
        <div className="grid gap-8 border-t border-white/10 pt-12 sm:grid-cols-2">
          <div>
            <p className="font-serif text-3xl font-light leading-tight sm:text-4xl">
              Got a product worth building?
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="link-underline mt-4 inline-block text-lg text-paper"
            >
              {profile.email}
            </a>
          </div>
          <div className="flex flex-col gap-3 sm:items-end sm:text-right">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-paper/80 hover:text-paper"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-paper/80 hover:text-paper"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
        <p className="mt-12 font-mono text-xs uppercase tracking-wider text-paper/50">
          © 2026 {profile.name} — built with care, not a template.
        </p>
      </div>
    </footer>
  );
}
