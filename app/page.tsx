import type { Metadata } from "next";
import CuriousNav from "@/components/curious/CuriousNav";
import Particles from "@/components/curious/Particles";
import ScrollHighlight from "@/components/curious/ScrollHighlight";
import CurReveal from "@/components/curious/CurReveal";

export const metadata: Metadata = {
  title: "Satwik Relwani ・ Driven by Curiosity",
  description:
    "Product Manager, builder, and tinkerer turning curiosity into shipped products.",
};

const GITHUB = "https://github.com/devsatwik";
const LINKEDIN = "https://www.linkedin.com/in/satwik-relwani-4b4b36101/";
const EMAIL = "hello@satwik.dev";

export default function CuriousPage() {
  return (
    <div className="cur">
      <CuriousNav />
      <Hero />
      <WorkSection />
      <Process />
      <Experiments />
      <Contact />
    </div>
  );
}

/* ----------------------------- Hero ----------------------------- */
function Hero() {
  const chips = [
    "BUILDING AT WPMU DEV",
    "AI-ASSISTED PRODUCTS",
    "SHIPS CODE",
    "0 ⟶ 1  +  1 ⟶ N",
  ];
  return (
    <section
      id="cur-top"
      className="cur-red flex min-h-screen flex-col justify-center px-6 pb-16 pt-28 sm:px-10"
    >
      <Particles />

      {/* asterisk + descriptors top-right */}
      <div className="absolute right-6 top-24 z-10 hidden text-right sm:right-12 sm:block">
        <div className="cur-serif mb-2 text-6xl leading-none text-white/90">✳</div>
        <div className="cur-mono space-y-1 text-[0.7rem] uppercase tracking-[0.18em] text-white/75">
          <p>Product Manager</p>
          <p>Builder</p>
          <p>Systems Thinker</p>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <h1 className="cur-serif text-[clamp(3.5rem,12vw,9rem)] italic leading-[0.95] tracking-tight">
          <span className="block">Driven by</span>
          <span className="block">Curiosity</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
          <span className="text-white">Hi.</span> I am Satwik, a product manager,
          builder, and tinkerer turning curiosity into shipped products — AI tools,
          growth experiments, and the occasional Telegram bot with feelings.
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          {chips.map((c) => (
            <span
              key={c}
              className="cur-glass cur-mono rounded-xl px-4 py-3 text-[0.7rem] uppercase tracking-[0.15em] text-white/85"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/60">
        <span className="cur-float inline-block text-xl">⌄</span>
      </div>
    </section>
  );
}

/* --------------------------- Work --------------------------- */
type Work = {
  metric: string;
  org: string;
  title: string;
  blurb: string;
  href: string;
  orbs: string[];
  glyph: string;
};

const WORKS: Work[] = [
  {
    metric: "SELF-HOSTABLE ・ OPEN SOURCE",
    org: "Personal Project",
    title: "trustclaw, a personal AI agent",
    blurb:
      "What if your assistant actually remembered you? A self-hostable agent with vector memory and a toolkit of integrations, reachable from Telegram.",
    href: `${GITHUB}/trustclaw`,
    orbs: ["#ffd2c7", "#ff8a6e", "#b62e24"],
    glyph: "🧠",
  },
  {
    metric: "↓ APP INSTALLS ・ ↑ REACH",
    org: "Personal Project",
    title: "tryonai, virtual try-on",
    blurb:
      "Why make people download anything? AI jewellery try-on over WhatsApp — a customer sends a selfie and a product, and gets back themselves wearing it.",
    href: `${GITHUB}/tryonai`,
    orbs: ["#ff6f5e", "#ffd2c7", "#7c150e"],
    glyph: "💍",
  },
  {
    metric: "↑ CLARITY ・ ↑ ADOPTION",
    org: "WPMU DEV",
    title: "Defender & Hustle",
    blurb:
      "How do you make dense, intimidating settings make sense the first time? Product work on two WordPress plugins used across thousands of sites.",
    href: `${GITHUB}/defender-settings-v2`,
    orbs: ["#de3b2f", "#ffb4a0", "#5a1a16"],
    glyph: "⚙️",
  },
];

function WorkSection() {
  return (
    <section id="cur-work" className="bg-paper px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <ScrollHighlight
          as="h2"
          text="Let's get straight to it"
          italicWords={["straight"]}
          className="cur-serif text-[clamp(2.5rem,7vw,5rem)] leading-tight tracking-tight"
        />
        <ScrollHighlight
          text="Work that started as “wouldn't it be cool if…” and turned into something real — shipped under real constraints."
          accentWords={["real", "real."]}
          dim="rgba(0,0,0,0.2)"
          bright="#161413"
          className="mt-6 max-w-xl text-lg leading-relaxed sm:ml-auto sm:text-right"
        />

        <div className="mt-16 flex flex-col gap-10">
          {WORKS.map((w, i) => (
            <CurReveal key={i} delay={i * 80}>
              <a
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid items-stretch gap-0 overflow-hidden rounded-3xl border border-line bg-card transition-shadow duration-500 hover:shadow-xl hover:shadow-black/5 sm:grid-cols-2"
              >
                {/* illustration panel */}
                <div className="relative aspect-[5/4] overflow-hidden sm:aspect-auto">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg,#fbe7e3 0%,#f6cabf 100%)",
                    }}
                  />
                  {w.orbs.map((c, j) => (
                    <span
                      key={j}
                      className="cur-float absolute rounded-full blur-[2px]"
                      style={{
                        background: c,
                        width: 70 + j * 26,
                        height: 70 + j * 26,
                        left: `${18 + j * 24}%`,
                        top: `${22 + ((j * 31) % 45)}%`,
                        animationDelay: `${j * 0.8}s`,
                        opacity: 0.85,
                      }}
                    />
                  ))}
                  <span className="absolute bottom-5 right-6 text-5xl drop-shadow">
                    {w.glyph}
                  </span>
                </div>

                {/* text panel */}
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <span className="cur-mono mb-5 inline-block w-fit rounded-md bg-red-soft px-3 py-1.5 text-[0.7rem] uppercase tracking-wider text-red-deep">
                    {w.metric}
                  </span>
                  <p className="cur-mono mb-1 text-xs uppercase tracking-wider text-muted">
                    {w.org}
                  </p>
                  <h3 className="cur-serif text-3xl leading-tight tracking-tight sm:text-4xl">
                    {w.title}
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-muted">
                    {w.blurb}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink transition-transform group-hover:translate-x-1">
                    View project →
                  </span>
                </div>
              </a>
            </CurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Process --------------------------- */
const PILLARS = [
  {
    title: "Start with the problem, not the feature",
    body: "I slow down early to move faster later.",
  },
  {
    title: "Ship to learn",
    body: "The fastest way to be right is to put something real in front of people.",
  },
  {
    title: "Systems over one-offs",
    body: "I think in flows, states, and the long game — not single screens.",
  },
  {
    title: "Close to the build",
    body: "I'd rather prototype it than write a ten-page spec about it.",
  },
];

function Process() {
  return (
    <section
      id="cur-process"
      className="cur-red px-6 py-28 sm:px-10 sm:py-36"
    >
      <div className="relative z-10 mx-auto grid max-w-5xl items-center gap-10 sm:grid-cols-[0.8fr_1.2fr]">
        <div
          className="cur-float mx-auto h-56 w-56 rounded-full blur-[2px]"
          style={{
            background:
              "conic-gradient(from 120deg, #ffd2c7, #ff8a6e, #ffe9b0, #ffb4a0, #ffd2c7)",
            filter: "blur(6px) saturate(1.2)",
          }}
          aria-hidden
        />
        <ScrollHighlight
          as="h2"
          text="My process isn't a checklist. It's a way of thinking"
          italicWords={["process", "thinking"]}
          dim="rgba(255,255,255,0.3)"
          bright="#ffffff"
          className="cur-serif text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.05] tracking-tight"
        />
      </div>

      <div className="relative z-10 mx-auto mt-16 grid max-w-5xl gap-px overflow-hidden rounded-3xl border border-white/15 bg-white/10 sm:grid-cols-2">
        {PILLARS.map((p) => (
          <div
            key={p.title}
            className="bg-white/[0.06] p-8 backdrop-blur-sm transition-colors hover:bg-white/[0.12]"
          >
            <h3 className="cur-serif text-2xl leading-snug">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------- Experiments --------------------------- */
function Experiments() {
  return (
    <section className="bg-paper px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto grid max-w-5xl items-center gap-8 sm:grid-cols-2">
        <ScrollHighlight
          as="h2"
          text="I follow questions."
          italicWords={["questions."]}
          className="cur-serif text-[clamp(2.5rem,7vw,5rem)] leading-tight tracking-tight"
        />
        <ScrollHighlight
          text="Some stay questions. Some turn into experiments. This is where side projects, half-built ideas, and what-if explorations live."
          accentWords={["some", "turn", "into", "experiments."]}
          dim="rgba(0,0,0,0.2)"
          bright="#161413"
          className="max-w-md text-lg leading-relaxed"
        />
      </div>
    </section>
  );
}

/* --------------------------- Contact --------------------------- */
function Contact() {
  return (
    <section
      id="cur-contact"
      className="relative overflow-hidden px-6 pb-10 pt-24 sm:px-10"
      style={{ background: "var(--color-cred-tint)" }}
    >
      <div className="mx-auto grid max-w-5xl gap-12 sm:grid-cols-2">
        <div>
          <p className="max-w-xs text-2xl leading-snug text-ink/70">
            If something here sparked curiosity, let&rsquo;s talk.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-cred px-7 py-4 font-medium text-white shadow-lg shadow-red-900/10 transition-transform hover:scale-[1.03]"
          >
            Get talking →
          </a>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="cur-mono mb-4 text-xs uppercase tracking-wider text-muted">
              Contact
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="block text-ink/80 transition-colors hover:text-cred"
            >
              Email
            </a>
          </div>
          <div>
            <p className="cur-mono mb-4 text-xs uppercase tracking-wider text-muted">
              Social
            </p>
            <div className="space-y-2">
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-ink/80 transition-colors hover:text-cred"
              >
                GitHub
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-ink/80 transition-colors hover:text-cred"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* watermark */}
      <p
        className="cur-serif pointer-events-none mt-10 select-none text-center italic leading-none"
        style={{
          fontSize: "clamp(5rem,22vw,18rem)",
          color: "rgba(222,59,47,0.16)",
        }}
      >
        Curious?
      </p>
    </section>
  );
}
