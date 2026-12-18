import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Tilt, useParallax } from "@/components/Tilt";
import { Reveal } from "@/components/Reveal";
import { SkillsNetwork3D } from "@/components/SkillsNetwork3D";
import { NeuralNetworkBG } from "@/components/NeuralNetworkBG";
import { NeuralBrainVisual } from "@/components/NeuralBrainVisual";
import heroOrb from "@/assets/hero-orb.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karthikeyan Y — ML, DL & Generative AI" },
      {
        name: "description",
        content:
          "Karthikeyan Y builds machine learning, deep learning, NLP and generative AI systems with Python and SQL. Selected projects, skills and contact.",
      },
      { property: "og:title", content: "Karthikeyan Y — ML, DL & Generative AI" },
      {
        property: "og:description",
        content: "Selected ML, DL, NLP and generative AI projects by Karthikeyan Y.",
      },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const SKILL_GROUPS = [
  {
    code: "01",
    title: "Languages",
    items: ["Python", "SQL", "HTML", "CSS"],
  },
  {
    code: "02",
    title: "Libraries & Frameworks",
    items: [
      "Numpy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "NLTK",
      "Tensorflow",
      "Langchain",
      "Langchain Community",
      "Langgraph",
      "Groq API",
    ],
  },
  {
    code: "03",
    title: "Tools",
    items: [
      "VS Code",
      "Jupyter Notebook",
      "Google Colab",
      "Kaggle",
      "Antigravity IDE",
      "Langsmith",
      "Git",
      "Github",
    ],
  },
  {
    code: "04",
    title: "Concepts",
    items: [
      "NLP",
      "Machine Learning",
      "Deep Learning",
      "Transformer",
      "Generative AI",
      "Large Language Models (LLM)",
      "Prompt Engineering",
      "RAG (Retrieval-Augmented Generation)",
    ],
  },
];

const PROJECTS = [
  {
    id: "01",
    title: "Conversational RAG Multi-PDF Chatbot",
    stack: "Streamlit · RAG · LangChain",
    body: "Chat across multiple PDFs with conversation history and retrieval-augmented answers.",
    href: "https://conversationalragmulti-pdfchatbotwithhistory-jurugmqp6zas4xrub.streamlit.app/",
  },
  {
    id: "02",
    title: "Chat with SQL Database",
    stack: "Streamlit · SQL · LLM",
    body: "Natural-language questions over a SQL database — ask in plain English, get structured answers.",
    href: "https://chatwithsqldatabaseapp-9omhsggfbztk66rejqnfwh.streamlit.app/",
  },
  {
    id: "03",
    title: "URL To Content Generator",
    stack: "Streamlit · NLP · Summarization",
    body: "Paste a URL and generate a clear content summary from the page.",
    href: "https://url-to-contentsummarizerapp-eqzxmsfmg2zmgkwmtqkfry.streamlit.app/",
  },
  {
    id: "04",
    title: "Basic RAG Document Q&A Chatbot",
    stack: "Streamlit · RAG · Groq",
    body: "Document Q&A chatbot powered by RAG and fast Groq inference.",
    href: "https://rag-document-app-groq-hzg8sddfcjzt3vjgekxprq.streamlit.app/",
  },
  {
    id: "05",
    title: "Enhanced Q&A Chatbot",
    stack: "Streamlit · Groq · LLM",
    body: "Enhanced conversational Q&A chatbot with Groq for low-latency responses.",
    href: "https://enhanced-chatbot-using-groq-qbevm7w9ayzbuhnyjnrkpb.streamlit.app/",
  },
];

function Arrow() {
  return (
    <span className="inline-flex size-7 items-center justify-center rounded-md bg-accent text-accent-foreground shadow-sm">
      <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

function IconEmail({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function IconLinkedIn({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconGitHub({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`nav-glass fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5 lg:px-8 ${
        scrolled ? "nav-scrolled" : ""
      }`}
    >
      <a href="#top" className="flex shrink-0 items-center gap-2 text-ink-foreground mix-blend-difference sm:gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-ink-foreground text-[11px] font-bold tracking-tight text-ink shadow-sm sm:size-7">
          KY
        </span>
        <span className="hidden text-xs font-medium tracking-wide md:inline">Karthikeyan Y</span>
      </a>

      <nav className="flex max-w-[58vw] items-center gap-0.5 overflow-x-auto rounded-full bg-ink/80 p-1 shadow-lg shadow-black/20 backdrop-blur-xl scrollbar-none sm:max-w-none">
        {NAV.map((n) => (
          <a
            key={n.href}
            href={n.href}
            className="shrink-0 rounded-full px-2.5 py-2 text-[10px] font-medium tracking-wide text-ink-foreground/70 transition-all duration-300 hover:bg-ink-foreground hover:text-ink hover:shadow-sm sm:px-3.5 sm:py-1.5 sm:text-[11px]"
          >
            {n.label}
          </a>
        ))}
      </nav>

      <a
        href="#contact"
        className="btn-press flex shrink-0 items-center gap-1.5 rounded-xl bg-ink/85 p-1 pr-2.5 text-[10px] font-medium text-ink-foreground shadow-lg shadow-black/15 backdrop-blur-xl sm:gap-2 sm:pr-3.5 sm:text-[11px]"
      >
        <Arrow />
        <span className="sm:hidden">Contact</span>
        <span className="hidden sm:inline">Get in touch</span>
      </a>
    </header>
  );
}

function Index() {
  const parallax = useParallax();

  return (
    <main id="top" className="overflow-x-hidden">
      <Nav />

      <section
        ref={parallax.ref}
        onMouseMove={parallax.onMouseMove}
        onMouseLeave={parallax.onMouseLeave}
        className="scene-3d relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-ink [--mx:0] [--my:0]"
      >
        <img
          src={heroOrb}
          alt="Silhouette facing a glowing ring of light"
          width={1920}
          height={1088}
          className="animate-glow absolute inset-0 size-full object-cover transition-transform duration-500 ease-out will-change-transform"
          style={{
            transform:
              "scale(1.14) translate3d(calc(var(--mx) * -28px), calc(var(--my) * -22px), 0)",
          }}
        />
        <SkillsNetwork3D />
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-ink via-ink/30 to-ink/55" />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pt-20 text-center sm:px-6">
          <p className="eyebrow animate-rise mb-4 text-ink-foreground/50">Karthikeyan Y</p>
          <h1
            className="font-display animate-rise px-2 text-center text-[clamp(1.75rem,6vw,3.25rem)] font-semibold tracking-[-0.03em] text-ink-foreground/95 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
            style={{
              transform:
                "rotateX(calc(var(--my) * -2deg)) rotateY(calc(var(--mx) * 2.5deg)) translateZ(24px)",
            }}
          >
            AI Engineer
          </h1>
          <p className="animate-rise mt-4 max-w-md px-2 text-[13px] leading-relaxed text-ink-foreground/65 sm:mt-5 sm:max-w-lg sm:text-[15px]">
            I build models and AI systems that turn raw data into decisions — from classical ML to
            LLM-powered products.
          </p>
        </div>

        <div className="relative z-10 flex justify-center px-6 pb-10">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[9px] tracking-[0.25em] text-ink-foreground/35 uppercase">Scroll</span>
            <div className="h-6 w-px animate-pulse bg-gradient-to-b from-ink-foreground/40 to-transparent" />
          </div>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden bg-background">
        <NeuralNetworkBG tone="light" />
        <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:gap-12 sm:px-8 sm:py-20 md:px-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-14 lg:py-28">
          <div className="order-2 lg:order-1">
            <Reveal as="p" className="eyebrow">
              About
            </Reveal>
            <Reveal
              as="h2"
              variant="left"
              delay={60}
              className="font-display mt-4 text-[1.55rem] leading-[1.2] font-semibold tracking-tight sm:text-[2rem] lg:text-[2.35rem]"
            >
              Building <span className="text-muted-foreground">end-to-end GenAI</span> tools from models to
              production apps
            </Reveal>
            <Reveal
              as="p"
              variant="left"
              delay={120}
              className="mt-6 max-w-md text-[15px] leading-relaxed font-light tracking-tight text-foreground/80 sm:text-[1.05rem]"
            >
              I am an AI Engineer passionate about building and deploying end-to-end Generative AI, NLP,
              and Machine Learning applications. With a strong foundation in Python, SQL, and Deep Learning
              architectures like Transformers, I focus on turning complex data and Large Language Models
              into fast, practical web tools.
            </Reveal>
            <Reveal
              as="p"
              variant="left"
              delay={180}
              className="mt-4 max-w-md text-[14px] leading-relaxed text-muted-foreground"
            >
              From RAG chatbots to SQL-powered assistants, I ship interactive AI tools that are fast,
              reliable, and ready for real users.
            </Reveal>

            <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-4">
              {[
                { n: "ML · DL", l: "Models & pipelines" },
                { n: "NLP · RAG", l: "Language systems" },
                { n: "GenAI", l: "LLMs & agents" },
              ].map((s, i) => (
                <Reveal key={s.l} variant="scale" delay={220 + i * 70}>
                  <div className="section-card rounded-2xl border border-border/70 bg-card/75 px-2 py-3 text-center shadow-sm backdrop-blur-sm sm:px-4 sm:py-4">
                    <div className="text-xs font-medium tracking-tight text-foreground sm:text-base">
                      {s.n}
                    </div>
                    <div className="mt-1 text-[9px] tracking-wide text-muted-foreground uppercase sm:text-[10px]">
                      {s.l}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal variant="scale" delay={100} className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sky-400/15 via-transparent to-amber-400/10 blur-2xl" />
              <NeuralBrainVisual />
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="skills"
        className="relative overflow-hidden border-t border-border bg-secondary px-4 py-16 sm:px-8 sm:py-20 md:px-10 lg:px-14 lg:py-24"
      >
        <NeuralNetworkBG tone="light" />
        <div className="relative z-10">
          <Reveal as="p" className="eyebrow">
            Skills
          </Reveal>
          <Reveal
            as="h2"
            variant="blur"
            delay={80}
            className="font-display mt-4 max-w-lg text-xl font-semibold tracking-tight sm:text-2xl md:text-[1.85rem]"
          >
            Languages, libraries, tools & concepts I work with
          </Reveal>

          <div className="scene-3d mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4">
            {SKILL_GROUPS.map((g, i) => (
              <Reveal key={g.code} variant="scale" delay={i * 80} className="h-full">
                <Tilt
                  as="article"
                  max={7}
                  lift={14}
                  className="section-card group flex h-full flex-col rounded-2xl border border-border/70 bg-card/80 p-5 hover:bg-card sm:p-6"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[10px] tracking-wider text-muted-foreground">S/{g.code}</span>
                    <span className="text-[10px] tracking-[0.18em] text-muted-foreground/70 uppercase">
                      {g.title}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-base font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-lg">
                    {g.title}
                  </h3>
                  <div className="layer-lift mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                    {g.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border/80 bg-background/70 px-2.5 py-1 text-[10px] tracking-tight text-foreground/85 shadow-sm transition-colors group-hover:border-accent/30 group-hover:text-foreground sm:px-3 sm:text-[11px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="relative overflow-hidden bg-ink px-4 py-16 sm:px-8 sm:py-22 md:px-10 lg:px-14 lg:py-28">
        <NeuralNetworkBG tone="dark" />
        <div className="relative z-10">
          <Reveal as="p" className="eyebrow text-ink-foreground/45">
            Selected work
          </Reveal>
          <Reveal
            as="h2"
            variant="blur"
            delay={100}
            className="font-display mt-4 max-w-2xl text-xl leading-snug font-semibold tracking-tight text-ink-foreground sm:mt-5 sm:text-[1.85rem] md:text-[2.15rem]"
          >
            Generative AI Project
          </Reveal>

          <div className="scene-3d mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <Reveal
                key={p.id}
                variant="scale"
                delay={i * 70}
                className={`h-full ${i === 0 ? "sm:col-span-2 xl:col-span-2" : ""}`}
              >
                <Tilt
                  as="a"
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  max={7}
                  lift={18}
                  className="card-shine section-card group relative flex h-full min-h-[180px] flex-col overflow-hidden rounded-3xl border border-ink-foreground/12 bg-gradient-to-br from-ink-foreground/[0.07] via-ink/70 to-ink/90 p-5 backdrop-blur-md transition-shadow duration-500 hover:border-accent/35 hover:shadow-[0_0_40px_-8px_rgba(56,189,248,0.35)] sm:min-h-[220px] sm:p-7"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-sky-400/10 blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute -bottom-12 -left-8 size-32 rounded-full bg-amber-400/10 blur-3xl opacity-40 transition-opacity duration-500 group-hover:opacity-90" />

                  <div className="relative z-[1] flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-ink-foreground/35">
                      {p.id}
                    </span>
                    <span className="rounded-full border border-ink-foreground/15 bg-ink-foreground/[0.06] px-2.5 py-1 text-[9px] tracking-wide text-accent">
                      {p.stack}
                    </span>
                  </div>

                  <h3 className={`font-display relative z-[1] mt-5 font-semibold tracking-tight text-ink-foreground transition-colors duration-300 group-hover:text-accent sm:mt-6 ${i === 0 ? "text-xl sm:text-[1.65rem]" : "text-base sm:text-xl"}`}>
                    {p.title}
                  </h3>
                  <p className="relative z-[1] mt-3 max-w-lg flex-1 text-[12px] leading-relaxed text-ink-foreground/55 sm:text-[13px]">
                    {p.body}
                  </p>

                  <span className="relative z-[1] mt-5 inline-flex items-center gap-2.5 text-[11px] font-medium tracking-wide text-ink-foreground/55 transition-all duration-300 group-hover:gap-3.5 group-hover:text-accent sm:mt-6">
                    <Arrow />
                    Launch app
                    <span className="ml-1 h-px w-0 bg-accent transition-all duration-300 group-hover:w-8" />
                  </span>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative overflow-hidden border-t border-border bg-background px-4 py-16 sm:px-8 sm:py-22 md:px-10 lg:px-14 lg:py-28"
      >
        <NeuralNetworkBG tone="light" />
        <div className="relative z-10">
          <Reveal as="p" className="eyebrow">
            Contact
          </Reveal>
          <Reveal
            as="h2"
            variant="blur"
            delay={100}
            className="font-display mt-4 max-w-2xl text-xl leading-snug font-semibold tracking-tight sm:mt-5 sm:text-[1.85rem] md:text-[2.2rem]"
          >
            Open to ML / AI roles and interesting collaborations
          </Reveal>

          <div className="scene-3d mt-10 grid gap-3 sm:mt-12 sm:grid-cols-3">
            {[
              {
                label: "Email",
                value: "karthikeyan80555@gmail.com",
                href: "mailto:karthikeyan80555@gmail.com",
                Icon: IconEmail,
              },
              {
                label: "LinkedIn",
                value: "karthikeyanyamini",
                href: "https://www.linkedin.com/in/karthikeyanyamini/",
                Icon: IconLinkedIn,
              },
              {
                label: "GitHub",
                value: "github.com/KarthiKN-ML",
                href: "https://github.com/KarthiKN-ML",
                Icon: IconGitHub,
              },
            ].map((c, i) => {
              const Icon = c.Icon;
              return (
                <Reveal key={c.label} variant="scale" delay={i * 80} className="h-full">
                  <Tilt
                    as="a"
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                    max={8}
                    lift={16}
                    className="section-card group flex h-full min-h-[64px] items-center gap-4 rounded-2xl border border-border/70 bg-card/80 p-4 hover:bg-card sm:p-5"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="size-5" />
                    </span>
                    <div className="layer-lift min-w-0">
                      <span className="text-[10px] tracking-wider text-muted-foreground uppercase">{c.label}</span>
                      <span className="mt-1 block truncate text-[13px] font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                        {c.value}
                      </span>
                    </div>
                  </Tilt>
                </Reveal>
              );
            })}
          </div>

          <Reveal
            as="footer"
            className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-[10px] text-muted-foreground sm:mt-20"
          >
            <span className="flex items-center gap-2.5">
              <span className="font-display text-sm font-semibold tracking-tight text-foreground">Karthikeyan Y</span>
              <span className="opacity-60">— AI Engineer</span>
            </span>
            <span>© {new Date().getFullYear()}</span>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
