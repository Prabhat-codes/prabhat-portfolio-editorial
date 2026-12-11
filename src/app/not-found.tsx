import Link from "next/link";

// Error 404, set as a newspaper correction.
export default function NotFound() {
  return (
    <main className="core-page grid min-h-[80vh] place-items-center">
      <div className="max-w-xl border-y-2 border-[var(--fg)] py-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Corrections &amp; clarifications · Error 404</p>
        <h1 className="serif mt-4 text-4xl leading-tight md:text-5xl">An earlier link pointed to a page that does not exist.</h1>
        <p className="mt-4 text-[var(--muted)]">The editors regret the error. The rest of this edition is where you left it.</p>
        <Link href="/" className="ulink mt-8 inline-block text-lg">← Back to the front page</Link>
      </div>
    </main>
  );
}
