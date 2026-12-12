"use client";

// "Letters to the editor": a short message form that writes to Supabase (insert-only for visitors).
import { useState } from "react";
import { track } from "@vercel/analytics";
import { getBrowserClient } from "@/lib/supabase";

type State = "idle" | "sending" | "sent" | "error";

export default function Letters({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [body, setBody] = useState("");
  const [trap, setTrap] = useState("");

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (trap) { setState("sent"); return; } // bots fill hidden fields
    const sb = getBrowserClient();
    if (!sb) { setState("error"); return; }
    setState("sending");
    const { error } = await sb.from("v1_editorial_letters").insert({ name: name.trim(), email: from.trim() || null, body: body.trim() });
    if (error) { setState("error"); return; }
    track("Letter sent");
    setState("sent");
  };

  const field = "w-full border-0 border-b border-[var(--fg)]/40 bg-transparent px-0 py-2 text-lg outline-none transition focus:border-[var(--accent)]";

  if (state === "sent") {
    return (
      <div className="border-y border-[var(--fg)] py-8" role="status">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">Received</p>
        <p className="serif mt-3 text-3xl">Your letter is in the post.</p>
        <p className="mt-2 text-[var(--muted)]">I read every one and reply within 24 hours{from ? "" : " (if you left an email)"}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={send} className="border-y border-[var(--fg)] py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">Letters to the editor</p>
        <p className="text-sm text-[var(--muted)]">Short is fine. Replies within 24 hours.</p>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">Your name</span>
          <input required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
        </label>
        <label className="block">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">Email (optional, for a reply)</span>
          <input type="email" maxLength={120} value={from} onChange={(e) => setFrom(e.target.value)} className={field} autoComplete="email" />
        </label>
      </div>
      <label className="mt-6 block">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">Your letter</span>
        <textarea required minLength={10} maxLength={2000} rows={4} value={body} onChange={(e) => setBody(e.target.value)} className={`${field} serif resize-y`} placeholder="Dear editor," />
      </label>
      <input tabIndex={-1} aria-hidden autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="rounded-full bg-[var(--fg)] px-6 py-3 font-semibold text-[var(--bg)] transition hover:opacity-90 disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send to the editor"}
        </button>
        {state === "error" && (
          <p className="text-sm text-[var(--accent)]" role="alert">
            That didn&apos;t go through. Email me instead: <a className="ulink" href={`mailto:${email}`}>{email}</a>
          </p>
        )}
      </div>
    </form>
  );
}
