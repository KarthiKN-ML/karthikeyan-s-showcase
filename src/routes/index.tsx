import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { NeuralBrainVisual } from "@/components/NeuralBrainVisual";
import { SkillsNetwork3D } from "@/components/SkillsNetwork3D";
import heroOrb from "@/assets/hero-orb.jpg";

async function downloadResume() {
  const res = await fetch("/resume.b64.txt");
  const b64 = await res.text();
  const bin = atob(b64.trim());
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const blob = new Blob([bytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Karthikeyan_Y_Resume.pdf";
  a.click();
  URL.revokeObjectURL(url);
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karthikeyan Y — AI Engineer" },
      {
        name: "description",
        content:
          "Karthikeyan Y builds end-to-end Generative AI, NLP, and Machine Learning applications. Selected work and contact.",
      },
      { property: "og:title", content: "Karthikeyan Y — AI Engineer" },
      {
        property: "og:description",
        content: "Generative AI, NLP, and Machine Learning — portfolio of Karthikeyan Y.",
      },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const SKILL_GROUPS = [
  {
    code: "01",
    title: "Languages",
    items: ["Python", "HTML", "CSS"],
  },
  {
    code: "02",
    title: "Libraries & Frameworks",
    items: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "NLTK",
      "TensorFlow",
      "LangChain",
      "LangGraph",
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
      "LangSmith",
      "Git",
      "GitHub",
    ],
  },
  {
    code: "04",
    title: "Concepts",
    items: [
      "NLP",
      "Machine Learning",
      "Deep Learning",
      "Transformers",
      "Generative AI",
      "Large Language Models (LLMs)",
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
    github: "https://github.com/KarthiKN-ML/Conversational_RAG_Multi-PDF_Chatbot_with_history",
    layout: "feature" as const,
  },
  {
    id: "02",
    title: "Chat with SQL Database",
    stack: "Streamlit · SQL · LLM",
    body: "Natural-language questions over a SQL database — ask in plain English, get structured answers.",
    href: "https://chatwithsqldatabaseapp-9omhsggfbztk66rejqnfwh.streamlit.app/",
    github: "https://github.com/KarthiKN-ML/Chat_with_SQL_Database_app",
    layout: "pair" as const,
  },
  {
    id: "03",
    title: "URL To Content Generator",
    stack: "Streamlit · NLP · Summarization",
    body: "Paste a URL and generate a clear content summary from the page.",
    href: "https://url-to-contentsummarizerapp-eqzxmsfmg2zmgkwmtqkfry.streamlit.app/",
    github: "https://github.com/KarthiKN-ML/URL-to-Content_Summarizer_app",
    layout: "pair" as const,
  },
];

function ArrowIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.75}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav-masthead fixed inset-x-0 top-0 z-50 ${scrolled ? "is-scrolled" : ""}`}>
      <div className="section-shell mx-auto flex max-w-6xl items-center justify-between py-4 sm:py-5">
        <a href="#top" className="group flex items-baseline gap-2.5">
          <span className="font-mono text-[11px] tracking-[0.18em] text-foreground">KY</span>
          <span className="hidden font-display text-[15px] tracking-[0.04em] text-muted-foreground transition-colors group-hover:text-foreground sm:inline">
            Karthikeyan Y
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void downloadResume()}
            className="hidden items-center gap-2 border border-foreground/15 px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-foreground transition-colors hover:border-bronze hover:text-bronze sm:inline-flex"
          >
            Resume
            <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth={1.75}>
              <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
            </svg>
          </button>
          <button
            type="button"
            className="flex size-10 items-center justify-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-px w-full bg-foreground transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-px w-full bg-foreground transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 h-px w-full bg-foreground transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-foreground/10 bg-background md:hidden">
          <nav className="section-shell flex flex-col gap-1 py-6" aria-label="Mobile">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3 font-display text-2xl tracking-tight text-foreground"
              >
                {n.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                void downloadResume();
              }}
              className="mt-4 border border-foreground/15 px-4 py-3 text-left font-mono text-[11px] tracking-[0.16em] text-foreground"
            >
              Download Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

function Index() {
  return (
    <main id="top" className="overflow-x-hidden bg-background text-foreground">
      <Nav />

      <section className="relative min-h-[100dvh] bg-ink text-ink-foreground">
        <div className="absolute inset-0">
          <img src={heroOrb} alt="" width={1920} height={1088} className="size-full object-cover opacity-55" />
          <SkillsNetwork3D />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/70" />
        </div>

        <div className="section-shell relative z-10 mx-auto flex min-h-[100dvh] max-w-6xl flex-col justify-end pb-16 pt-28 sm:pb-20 sm:pt-32">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <p className="animate-rise font-mono text-[10px] tracking-[0.28em] text-ink-foreground/45 uppercase">Portfolio · 2026</p>
              <h1 className="animate-rise mt-6 font-display text-[clamp(3.25rem,12vw,7.5rem)] leading-[0.92] font-medium tracking-[-0.03em] text-ink-foreground">
                Karthikeyan
                <span className="block text-ink-foreground/70">Y</span>
              </h1>
              <p className="animate-rise mt-6 font-editorial text-[clamp(1.35rem,3.5vw,2rem)] italic tracking-[-0.01em] text-bronze">AI Engineer</p>
            </div>
            <div className="lg:col-span-4 lg:pb-3">
              <p className="animate-rise max-w-sm text-[14px] leading-relaxed text-ink-foreground/60 sm:text-[15px]">
                I build models and AI systems that turn raw data into decisions — from classical ML to LLM-powered products.
              </p>
              <p className="signature animate-rise mt-10 text-2xl text-ink-foreground/50 sm:text-3xl">Karthikeyan Y</p>
            </div>
          </div>
          <div className="animate-rise mt-14 flex items-center gap-4 sm:mt-16">
            <span className="font-mono text-[9px] tracking-[0.25em] text-ink-foreground/35 uppercase">Scroll</span>
            <span className="h-px max-w-[4rem] flex-1 bg-ink-foreground/20" />
          </div>
        </div>
      </section>

      <section id="about" className="section-shell border-t border-foreground/8 bg-background py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal as="p" className="eyebrow">About</Reveal>
            <Reveal as="h2" variant="left" delay={60} className="font-display mt-5 text-[clamp(1.85rem,4vw,3rem)] leading-[1.1] tracking-tight">
              Building end-to-end GenAI tools from models to production apps
            </Reveal>
            <Reveal variant="scale" delay={120} className="mt-10 hidden lg:block">
              <div className="overflow-hidden border border-foreground/10 bg-secondary/40">
                <NeuralBrainVisual className="rounded-none! shadow-none! ring-0!" />
              </div>
              <p className="mt-3 font-mono text-[9px] tracking-[0.2em] text-muted-foreground uppercase">Interactive · hover a neuron</p>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal as="p" variant="right" delay={80} className="text-[15px] leading-[1.75] text-foreground/85 sm:text-[16px]">
              I am an AI Engineer passionate about building and deploying end-to-end Generative AI, NLP, and Machine Learning applications. With a strong foundation in Python, SQL, and Deep Learning architectures like Transformers, I focus on turning complex data and Large Language Models into fast, practical web tools.
            </Reveal>
            <Reveal as="p" variant="right" delay={140} className="mt-6 text-[14px] leading-[1.75] text-muted-foreground sm:text-[15px]">
              From RAG chatbots to SQL-powered assistants, I ship interactive AI tools that are fast, reliable, and ready for real users.
            </Reveal>
            <div className="mt-12 grid gap-0 border-t border-foreground/10">
              {[
                { n: "01", t: "ML / DL", d: "Models & Pipelines" },
                { n: "02", t: "NLP / RAG", d: "Language Systems" },
                { n: "03", t: "GenAI", d: "LLMs & Agents" },
              ].map((s, i) => (
                <Reveal key={s.n} variant="up" delay={180 + i * 70}>
                  <div className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-foreground/10 py-5 sm:grid-cols-[4rem_1fr_1fr]">
                    <span className="font-mono text-[11px] tracking-wider text-bronze">{s.n}</span>
                    <span className="font-display text-lg tracking-tight sm:text-xl">{s.t}</span>
                    <span className="col-span-2 font-mono text-[11px] tracking-wide text-muted-foreground sm:col-span-1 sm:text-right">{s.d}</span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal variant="scale" delay={120} className="mt-12 lg:hidden">
              <div className="overflow-hidden border border-foreground/10 bg-secondary/40">
                <NeuralBrainVisual className="rounded-none! shadow-none! ring-0!" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="skills" className="section-shell border-t border-foreground/8 bg-secondary py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal as="p" className="eyebrow">Skills</Reveal>
          <Reveal as="h2" variant="blur" delay={60} className="font-display mt-5 max-w-xl text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.12] tracking-tight">
            Languages, libraries, tools & concepts I work with
          </Reveal>
          <div className="mt-14 grid gap-12 sm:mt-16 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-14">
            {SKILL_GROUPS.map((g, i) => (
              <Reveal key={g.code} variant="up" delay={i * 80}>
                <article>
                  <div className="flex items-baseline justify-between gap-4 border-b border-foreground/12 pb-3">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-bronze">S/{g.code}</span>
                    <h3 className="font-display text-xl tracking-tight sm:text-2xl">{g.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-x-1 gap-y-2">
                    {g.items.map((item, j) => (
                      <li key={item} className="flex items-center text-[13px] text-foreground/80 sm:text-[14px]">
                        {j > 0 && <span className="mx-2 text-foreground/20" aria-hidden>·</span>}
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="section-shell border-t border-foreground/8 bg-ink py-20 text-ink-foreground sm:py-28 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal as="p" className="eyebrow text-ink-foreground/40">Selected work</Reveal>
          <Reveal as="h2" variant="blur" delay={60} className="font-display mt-5 text-[clamp(1.85rem,4vw,3rem)] leading-[1.1] tracking-tight text-ink-foreground">
            Generative AI Projects
          </Reveal>
          <div className="mt-14 space-y-0 sm:mt-16">
            {PROJECTS.map((p, i) => {
              const isFeature = p.layout === "feature";
              return (
                <Reveal key={p.id} variant="up" delay={i * 60}>
                  <article className="group grid gap-4 border-t border-ink-foreground/12 py-10 transition-colors hover:bg-ink-foreground/[0.02] sm:grid-cols-12 sm:gap-6 sm:py-12">
                    <div className="sm:col-span-2">
                      <span className="font-mono text-[11px] tracking-[0.18em] text-bronze">{p.id}</span>
                    </div>
                    <div className="sm:col-span-6">
                      <h3 className={`font-display tracking-tight text-ink-foreground transition-colors group-hover:text-bronze ${isFeature ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>
                        <a href={p.href} target="_blank" rel="noreferrer" className="link-underline">
                          {p.title}
                        </a>
                      </h3>
                      <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-ink-foreground/55 sm:text-[14px]">{p.body}</p>
                    </div>
                    <div className="flex flex-col justify-between gap-4 sm:col-span-4 sm:items-end">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-ink-foreground/40">{p.stack}</span>
                      <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-ink-foreground/50 uppercase transition-all hover:gap-3 hover:text-bronze"
                        >
                          GitHub
                          <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
                            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                          </svg>
                        </a>
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-ink-foreground/50 uppercase transition-all hover:gap-3 hover:text-bronze"
                        >
                          Launch
                          <ArrowIcon className="size-3" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
            <div className="border-t border-ink-foreground/12" />
          </div>
        </div>
      </section>

      <section id="contact" className="section-shell border-t border-foreground/8 bg-background py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-6xl">
          <Reveal as="p" className="eyebrow">Contact</Reveal>
          <Reveal as="h2" variant="blur" delay={80} className="font-display mt-6 max-w-3xl text-[clamp(2rem,5vw,3.75rem)] leading-[1.08] tracking-tight">
            Open to ML / AI roles and interesting collaborations
          </Reveal>
          <div className="mt-14 grid gap-0 border-t border-foreground/10 sm:mt-16">
            {[
              { label: "Email", value: "karthikeyan80555@gmail.com", href: "mailto:karthikeyan80555@gmail.com" },
              { label: "LinkedIn", value: "karthikeyan123456", href: "https://www.linkedin.com/in/karthikeyan123456/" },
              { label: "GitHub", value: "github.com/KarthiKN-ML", href: "https://github.com/KarthiKN-ML" },
            ].map((c, i) => (
              <Reveal key={c.label} variant="up" delay={100 + i * 60}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group grid grid-cols-1 items-baseline gap-2 border-b border-foreground/10 py-6 sm:grid-cols-12 sm:gap-4 sm:py-7"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase sm:col-span-2">{c.label}</span>
                  <span className="font-display text-xl tracking-tight text-foreground transition-colors group-hover:text-bronze sm:col-span-8 sm:text-2xl">
                    <span className="link-underline">{c.value}</span>
                  </span>
                  <span className="hidden items-center justify-end gap-2 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase transition-colors group-hover:text-bronze sm:col-span-2 sm:flex">
                    Open
                    <ArrowIcon className="size-3" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <button
              type="button"
              onClick={() => void downloadResume()}
              className="inline-flex items-center gap-3 border border-foreground/20 bg-foreground px-5 py-3 font-mono text-[11px] tracking-[0.18em] text-background transition-colors hover:border-bronze hover:bg-bronze"
            >
              Download Resume
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={1.75}>
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
              </svg>
            </button>
          </Reveal>

          <Reveal as="footer" className="mt-16 flex flex-col gap-6 border-t border-foreground/10 pt-10 sm:mt-20 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="signature text-3xl text-foreground/70 sm:text-4xl">Karthikeyan Y</p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">AI Engineer</p>
            </div>
            <div className="flex flex-col items-start gap-4 sm:items-end">
              <a
                href="https://leetcode.com/u/KarthiKN123/"
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode profile"
                className="inline-flex size-9 items-center justify-center border border-foreground/15 text-muted-foreground transition-colors hover:border-bronze hover:text-bronze"
              >
                <svg viewBox="0 0 24 24" className="size-4.5" fill="currentColor" aria-hidden>
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 7.992-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.56 2.56 0 0 1 .237-1.041 2.494 2.494 0 0 1 .614-1.003l3.854-4.126a1.375 1.375 0 0 0 0-1.943L12.522.438A1.374 1.374 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                </svg>
              </a>
              <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground">© {new Date().getFullYear()}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
