import Link from "next/link";
import TabTitle from "@/components/TabTitle";
import Edition from "@/components/Edition";
import InkCursor from "@/components/InkCursor";
import Puzzle from "@/components/Puzzle";
import InkMark from "@/components/InkMark";
import { glossify } from "@/lib/glossify";
import Icon from "@/components/Icon";
import BuildPopup from "@/components/BuildPopup";
import { getContent } from "@/lib/data";
import QuickView from "@/components/QuickView";
import JsonLd from "@/components/JsonLd";
import Extras from "@/components/Extras";
import SelectShare from "@/components/SelectShare";
import Letters from "@/components/Letters";
import NavSpy from "@/components/NavSpy";
import LocalTime from "@/components/LocalTime";
import BackToTop from "@/components/BackToTop";
import AskBot from "@/components/AskBot";
import { Counter, ProgressBar, Reveal, SplitHeadline } from "@/components/motion";
import ExperienceIndex from "@/components/ExperienceIndex";
import Nav from "@/components/Nav";
import Contents from "@/components/Contents";

export const revalidate = 60;

const roman = ["I", "II", "III", "IV", "V", "VI"];

export default async function Home() {
  const c = await getContent();
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const ticker = [...c.heroStats.map((s) => `${s.value} ${s.label}`), ...c.achievements.slice(0, 6).map((a) => a.title)];
  const featured = c.builds.filter((b) => b.featured);
  const rest = c.builds.filter((b) => !b.featured);
  const honourGroups = Array.from(new Set(c.achievements.map((a) => a.category)));

  return (
    <main id="top" className="relative overflow-x-clip">
      <TabTitle titles={{ top: "Prabhat · Front page", story: "The lede · Prabhat", features: "Features · Prabhat", career: "The archive · Prabhat", workshop: "Workshop · Prabhat", honours: "Honours · Prabhat", puzzle: "The puzzle · Prabhat", contact: "Letters · Prabhat" }} away={"Stop the press!"} awayIcon={'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#d2451e"/><rect x="14" y="6" width="4" height="13" fill="#fff"/><rect x="14" y="22" width="4" height="4" fill="#fff"/></svg>'} />
      <JsonLd content={c} />
      <QuickView position="bottom-left" name={c.name} avatar={c.avatar} headline={c.headline} heroStats={c.heroStats} email={c.email} resumeUrl={c.resumeUrl} links={c.links} openTo={c.openTo} location={c.location} />
      <Extras email={c.email} resumeUrl={c.resumeUrl} />
      <SelectShare name={c.name} />
      <BackToTop />
      <NavSpy />
      <AskBot content={c} />
      <ProgressBar />
      <InkCursor />
      <Nav name={c.name} />
      <Contents />

      {/* ───────── Masthead ───────── */}
      <section className="mx-auto max-w-[1320px] px-5 pt-6 md:px-10 md:pt-8">
        <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
          <span className="hidden sm:inline">{today}</span>
          <span className="sm:hidden">Vol. 27</span>
          <span className="hidden md:inline">The Product Edition · Vol. 27</span>
          <Edition />
        </div>
        <div className="rule-2 press-rule mt-3" style={{ ["--d" as string]: "0.05s" }} />
        <div className="flex items-end justify-between gap-6 py-4 md:py-6">
          <p className="press-title serif text-[13vw] font-semibold leading-[0.85] tracking-[-0.04em] md:text-[8.6vw] xl:text-[124px]">
            The Prabhat<span className="text-[var(--accent)]">.</span>
          </p>
          <nav className="hidden flex-col items-end gap-1 pb-2 text-sm lg:flex">
            <a className="ulink" href="#features">Features</a>
            <a className="ulink" href="#career">Career</a>
            <a className="ulink" href="#workshop">Workshop</a>
            <Link className="ulink" href="/blog">Writing</Link>
          </nav>
        </div>
        <div className="rule press-rule" style={{ ["--d" as string]: "0.35s" }} />
        <div className="hero-in flex flex-wrap items-center justify-between gap-2 py-2 text-[11px] uppercase tracking-[0.18em]" style={{ ["--d" as string]: "0.45s" }}>
          <span>Engineering · Marketing · Product</span>
          <span>{c.location}</span>
        </div>
        <div className="rule press-rule" style={{ ["--d" as string]: "0.5s" }} />
      </section>

      {/* ───────── Hero ───────── */}
      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 pb-16 pt-10 md:grid-cols-12 md:px-10 md:pb-24 md:pt-16">
        <div className="md:col-span-8">
          <p className="mb-6 text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Cover story</p>
          <SplitHeadline
            text={c.headline}
            className="serif text-[11vw] font-medium leading-[0.98] tracking-[-0.03em] md:text-[6.4vw] xl:text-[92px]"
          />
          <div className="hero-in" style={{ ["--d" as string]: "0.7s" }}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">{c.subhead}</p>
          </div>
          <div className="hero-in" style={{ ["--d" as string]: "0.85s" }}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#features" className="group inline-flex items-center gap-3 rounded-full bg-[var(--fg)] px-6 py-3.5 text-sm text-[var(--bg)] transition hover:bg-[var(--accent)]">
                Read the case studies <span className="transition group-hover:translate-y-0.5">↓</span>
              </a>
              <a href={c.resumeUrl} target="_blank" className="inline-flex items-center gap-2 rounded-full border border-[var(--fg)] px-6 py-3.5 text-sm transition hover:bg-[var(--fg)] hover:text-[var(--bg)]">
                Résumé (PDF)
              </a>
            </div>
          </div>
        </div>
        <div className="hero-in md:col-span-4" style={{ ["--d" as string]: "0.4s" }}>
          <figure className="relative mx-auto w-full max-w-[340px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-[var(--card)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.avatar} alt={c.name} className="h-full w-full object-cover grayscale-[35%] sepia-[18%]" />
            </div>
            <div className="absolute -bottom-10 -left-8 h-28 w-28 md:-left-12">
              <svg viewBox="0 0 100 100" className="spin-slow h-full w-full">
                <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <circle cx="50" cy="50" r="49" fill="var(--accent)" />
                <text fontSize="9.5" letterSpacing="2.2" fill="#fff" fontFamily="var(--font-sans)">
                  <textPath href="#c">PRODUCT · STRATEGY · BUILD · REPEAT ·</textPath>
                </text>
              </svg>
              <span className="absolute inset-0 grid place-items-center text-2xl text-white">✦</span>
            </div>
            <figcaption className="mt-14 pl-24 text-right text-xs italic text-[var(--muted)]">
              {c.name}, photographed between two sprints.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ───────── Ticker ───────── */}
      <section className="border-y border-[var(--fg)] bg-[var(--fg)] py-4 text-[var(--bg)]">
        <div className="overflow-hidden">
          <div className="marquee">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} className="serif flex shrink-0 items-center gap-8 px-4 text-xl italic md:text-2xl">
                {t} <span className="not-italic text-[var(--accent)]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Story ───────── */}
      <section id="story" className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">The long read</p>
            <h2 className="serif mt-4 text-5xl leading-[1.02] tracking-tight md:text-6xl">From the engineer&apos;s chair to the PM&apos;s whiteboard.</h2>
            <p className="mt-6 text-sm text-[var(--muted)]">By {c.shortName} · 3 min read</p>
          </Reveal>
          <div className="md:col-span-7 md:col-start-6">
            {c.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="mb-10">
                  <p className="mb-3 font-mono text-xs text-[var(--muted)]">Chapter {roman[i]}</p>
                  <p className={`text-lg leading-[1.8] md:text-xl ${i === 0 ? "dropcap" : ""}`}>{p}</p>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <blockquote className="serif my-14 border-l-4 border-[var(--accent)] pl-6 text-3xl italic leading-snug md:text-4xl">
                &ldquo;A PM who can prototype on a Sunday <InkMark>ships better on Monday.</InkMark>&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── By the numbers ───────── */}
      <section className="border-y border-[var(--fg)] bg-[var(--paper)]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 md:grid-cols-4">
          {c.heroStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className={`px-5 py-12 md:px-8 md:py-16 ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""} border-[var(--line)]`}>
              <Counter value={s.value} className="serif block text-5xl font-medium tracking-tight md:text-7xl" />
              <p className="mt-3 text-sm leading-snug">{glossify(s.label)}</p>
              {s.detail && <p className="mt-1 text-xs text-[var(--muted)]">{s.detail}</p>}
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Principles ───────── */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <h2 className="serif text-5xl tracking-tight md:text-7xl">How I work</h2>
            <p className="hidden max-w-xs text-sm text-[var(--muted)] md:block">Four habits that show up in every project, taken from real work rather than a textbook.</p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden border border-[var(--fg)] bg-[var(--fg)] md:grid-cols-2">
          {c.principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <div className="group h-full bg-[var(--bg)] p-8 transition-colors duration-500 hover:bg-[var(--fg)] hover:text-[var(--bg)] md:p-12">
                <span className="serif text-6xl italic text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="serif mt-6 text-3xl leading-tight">{p.title}</h3>
                <p className="mt-4 max-w-md leading-relaxed opacity-80">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Features (case studies) ───────── */}
      <section id="features" className="bg-[var(--fg)] py-24 text-[var(--bg)] md:py-36">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Features</p>
            <h2 className="serif mt-4 max-w-4xl text-5xl leading-[1.02] tracking-tight md:text-8xl">Case studies, in the order they mattered.</h2>
          </Reveal>
          <div className="mt-20 space-y-28 md:space-y-40">
            {c.caseStudies.map((cs, i) => (
              <article key={cs.slug} className="grid gap-10 md:grid-cols-12">
                <Reveal className="md:col-span-5">
                  <div className="md:sticky md:top-24">
                    <p className="font-mono text-xs uppercase tracking-widest text-white/50">No. {String(i + 1).padStart(2, "0")} · {cs.org} · {cs.year}</p>
                    <h3 className="serif mt-5 text-4xl leading-[1.05] md:text-5xl">{cs.title}</h3>
                    <span className="mt-6 inline-block rounded-full border border-white/25 px-3 py-1 text-xs text-white/70">{cs.kind}</span>
                    <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
                      {cs.metrics.map((m) => (
                        <div key={m.label}>
                          <Counter value={m.value} className="serif block text-3xl text-[var(--accent)] md:text-4xl" />
                          <p className="mt-1 text-xs leading-tight text-white/60">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
                <div className="space-y-10 md:col-span-6 md:col-start-7">
                  {([
                    ["The problem", cs.problem],
                    ["What I did", cs.approach],
                    ["What happened", cs.outcome],
                  ] as const).map(([h, body], j) => (
                    <Reveal key={h} delay={j * 0.08}>
                      <div className="border-l border-white/20 pl-6">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/50">{h}</p>
                        <p className={`mt-3 leading-relaxed ${j === 2 ? "serif text-2xl text-white md:text-3xl" : "text-lg text-white/85"}`}>{body}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Career index ───────── */}
      <section id="career" className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <div className="mb-12 grid gap-6 md:grid-cols-12">
            <h2 className="serif text-5xl tracking-tight md:col-span-7 md:text-7xl">The career index</h2>
            <p className="self-end text-[var(--muted)] md:col-span-4 md:col-start-9">Engineering, a founder&apos;s office, FMCG and research. Tap a row to open it.</p>
          </div>
        </Reveal>
        <ExperienceIndex roles={c.experience} />
      </section>

      {/* ───────── Workshop ───────── */}
      <section id="workshop" className="border-t border-[var(--fg)] bg-[var(--paper)] py-24 md:py-36">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">The workshop</p>
            <h2 className="serif mt-4 max-w-3xl text-5xl leading-[1.02] tracking-tight md:text-7xl">Things I built because nobody asked me to.</h2>
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {featured.map((b, i) => (
              <Reveal key={b.name} delay={(i % 2) * 0.08}>
                <BuildPopup build={b} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden border border-[var(--fg)] bg-[var(--bg)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[8px_8px_0_var(--fg)]">
                  {b.image && (
                    <div className="aspect-[16/8] overflow-hidden border-b border-[var(--fg)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={b.image} alt={`Screenshot of ${b.name}`} loading="lazy" className="h-full w-full object-cover object-top grayscale-[30%] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-8 md:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">{b.category} · {b.year}</span>
                    {b.href ? (
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-[var(--fg)] transition group-hover:bg-[var(--accent)] group-hover:text-white group-hover:border-[var(--accent)]">+</span>
                    ) : (
                      <span className="rounded-full bg-[var(--card)] px-3 py-1 text-[11px] text-[var(--muted)]">Private build</span>
                    )}
                  </div>
                  <div className="mt-8">
                    <h3 className="serif text-4xl leading-none md:text-5xl">{b.name}</h3>
                    <p className="serif mt-3 text-xl italic text-[var(--accent)]">{b.tagline}</p>
                    <p className="mt-4 max-w-md leading-relaxed text-[var(--muted)]">{b.description}</p>
                    <p className="mt-6 text-xs uppercase tracking-widest">{b.stack.join(" · ")}</p>
                  </div>
                  </div>
                </div>
                </BuildPopup>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 border-t border-[var(--fg)]">
            {rest.map((b) => (
              <Reveal key={b.name}>
                <BuildPopup build={b}>
                <div className="group grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-[var(--line)] py-6 md:grid-cols-[1.2fr_2fr_auto]">
                  <span className="serif text-2xl transition group-hover:translate-x-2 group-hover:text-[var(--accent)]">{b.name}</span>
                  <span className="col-span-2 row-start-2 text-[var(--muted)] md:col-span-1 md:row-start-auto">{b.description}</span>
                  <span className="col-start-2 row-start-1 text-sm md:col-start-auto md:row-start-auto">{b.href ? "Visit ↗" : "More +"}</span>
                </div>
                </BuildPopup>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Leadership ───────── */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <h2 className="serif text-5xl tracking-tight md:text-7xl">Leading people, not just projects</h2>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {c.leadership.map((l, i) => (
            <Reveal key={l.org} delay={i * 0.08}>
              <div className="border-t-4 border-[var(--fg)] pt-6">
                <p className="text-xs uppercase tracking-widest text-[var(--muted)]">{l.period}</p>
                <h3 className="serif mt-3 text-3xl">{l.role}</h3>
                <p className="mt-1 italic text-[var(--accent)]">{glossify(l.org)}</p>
                <ul className="mt-6 space-y-3 text-[15px] leading-relaxed">
                  {l.points.map((p) => <li key={p}>— {p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Honours ───────── */}
      <section id="honours" className="border-t border-[var(--fg)] bg-[var(--card)] py-16 md:py-20">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="serif text-5xl tracking-tight md:text-7xl">Honours roll</h2>
              <p className="max-w-sm text-[var(--muted)]">Exams, case competitions and the occasional writing trophy.</p>
            </div>
          </Reveal>
          <div className="mt-14 columns-1 gap-10 md:columns-2 lg:columns-3">
            {honourGroups.map((g) => (
              <Reveal key={g} className="mb-10 break-inside-avoid">
                <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[var(--accent)]">{g}</p>
                <ul className="space-y-4">
                  {c.achievements.filter((a) => a.category === g).map((a) => (
                    <li key={a.title} className="border-b border-[var(--line)] pb-4">
                      <p className="serif text-xl leading-snug">{glossify(a.title)}</p>
                      <p className="mt-1 text-sm text-[var(--muted)]">{a.detail} · {a.year}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Education + skills ───────── */}
      <section className="mx-auto grid max-w-[1320px] gap-16 px-5 py-24 md:grid-cols-2 md:px-10 md:py-32">
        <div>
          <Reveal><h2 className="serif text-4xl md:text-5xl">Schooling</h2></Reveal>
          <ul className="mt-10">
            {c.education.map((e) => (
              <Reveal key={e.degree}>
                <li className="grid grid-cols-[5rem_1fr] gap-4 border-t border-[var(--line)] py-5">
                  <span className="font-mono text-xs text-[var(--muted)]">{e.period}</span>
                  <div>
                    <p className="serif text-xl">{e.degree}</p>
                    <p className="text-sm text-[var(--muted)]">{e.school}</p>
                    <p className="mt-1 text-sm text-[var(--accent)]">{e.score}{e.note ? ` · ${e.note}` : ""}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <Reveal><h2 className="serif text-4xl md:text-5xl">Toolkit</h2></Reveal>
          <div className="mt-10 space-y-8">
            {c.skills.map((s) => (
              <Reveal key={s.group}>
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">{s.group}</p>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <span key={it} className="rounded-full border border-[var(--fg)] px-4 py-1.5 text-sm transition hover:bg-[var(--fg)] hover:text-[var(--bg)]">{it}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Off the record ───────── */}
      <section className="border-y border-[var(--fg)] bg-[var(--paper)] py-16 md:py-20">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Off the record</p>
            <h2 className="serif mt-4 text-5xl tracking-tight md:text-7xl">The person behind the work</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {c.life.map((l, i) => (
              <Reveal key={l.title} delay={(i % 3) * 0.06} className="h-full">
                <div className="group h-full bg-[var(--paper)] p-8">
                  <span className="inline-block text-[var(--accent)] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125"><Icon name={l.icon} size={36} /></span>
                  <p className="serif mt-5 text-2xl">{l.title}</p>
                  <p className="mt-2 text-[var(--muted)]">{l.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="serif mx-auto mt-14 max-w-3xl text-center text-3xl italic leading-snug md:text-5xl">
              &ldquo;<InkMark>{c.quote.text}</InkMark>&rdquo;
              <span className="mt-4 block font-sans text-sm not-italic text-[var(--muted)]">— {c.quote.by}</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────── Contact ───────── */}
      <Puzzle />

      <section id="contact" className="mx-auto max-w-[1320px] px-5 pb-10 pt-16 md:px-10 md:pt-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Classifieds</p>
          <div className="flex items-end justify-between gap-6">
            <h2 className="serif mt-4 text-[16vw] font-medium leading-[0.88] tracking-[-0.04em] md:text-[11vw] xl:text-[160px]">
              Let&apos;s build<br /> something<span className="italic text-[var(--accent)]"> good.</span>
            </h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/art/pen-roadmap.svg" alt="" aria-hidden className="ink-art hidden w-[22vw] max-w-[300px] shrink-0 -rotate-3 transition-transform duration-700 hover:rotate-0 md:block" loading="lazy" />
          </div>
        </Reveal>
        <div className="mt-14 grid gap-10 border-t border-[var(--fg)] pt-10 md:grid-cols-3">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">Write</p>
            <a href={`mailto:${c.email}`} className="ulink serif mt-3 inline-block break-all text-2xl md:text-3xl">{c.email}</a>
            <LocalTime className="mt-2 text-sm text-[var(--muted)]" />
          </Reveal>
          <Reveal delay={0.06}>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">Call</p>
            <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="ulink serif mt-3 inline-block text-2xl md:text-3xl">{c.phone}</a>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">Elsewhere</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-lg">
              {c.links.filter((l) => !l.href.startsWith("mailto")).map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="ulink">{l.label} ↗</a>
              ))}
              <a href={c.resumeUrl} target="_blank" className="ulink">Résumé ↗</a>
              <Link href="/blog" className="ulink">Writing →</Link>
            </div>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3" aria-label="Classified ads">
          {[
            ["Wanted", "One product manager role, full-time, from 2027. Speaks engineering, customers and P&L. Apply within."],
            ["For hire", "Two years shipping software at Wells Fargo, now an MBA at XLRI. References on request."],
            ["Free", "Twenty-minute coffee chats. No slides. Replies within 24 hours."],
          ].map(([k, t]) => (
            <div key={k} className="border border-[var(--fg)] p-4">
              <p className="serif text-xl font-semibold uppercase tracking-wide">{k}.</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{t}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 max-w-3xl"><Letters email={c.email} /></div>
        <div className="rule-2 mt-12" />
        <footer className="flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-[var(--muted)]">
          <span>© {new Date().getFullYear()} {c.name}. Set in Fraunces &amp; Inter.</span>
          <span>Printed in Jamshedpur, on the internet.</span>
        </footer>
      </section>
    </main>
  );
}
