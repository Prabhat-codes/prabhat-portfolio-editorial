"use client";

// Admin: letters sent through the "Letters to the editor" form. Only admins can read them (RLS).
import { useCallback, useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase";

type Letter = { id: string; created_at: string; name: string; email: string | null; body: string; read: boolean };

export default function LettersInbox() {
  const sb = getBrowserClient()!;
  const [rows, setRows] = useState<Letter[] | null>(null);
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    const { data, error } = await sb.from("v1_editorial_letters").select("*").order("created_at", { ascending: false });
    if (error) { setErr(error.message.includes("does not exist") || error.code === "42P01" ? "The letters table isn't set up yet. Run supabase/letters.sql once in the Supabase SQL editor." : error.message); setRows([]); return; }
    setErr(""); setRows(data as Letter[]);
  }, [sb]);

  useEffect(() => { load(); }, [load]);

  const markRead = async (l: Letter) => {
    await sb.from("v1_editorial_letters").update({ read: !l.read }).eq("id", l.id);
    load();
  };
  const remove = async (l: Letter) => {
    if (!confirm(`Delete the letter from ${l.name}? This can't be undone.`)) return;
    await sb.from("v1_editorial_letters").delete().eq("id", l.id);
    load();
  };

  const unread = rows?.filter((r) => !r.read).length ?? 0;
  return (
    <div className="adm-pad">
      <div className="adm-row" style={{ justifyContent: "space-between" }}>
        <h2 style={{ margin: 0 }}>Letters {rows ? <span className="adm-muted adm-small">({unread} unread of {rows.length})</span> : null}</h2>
        <button className="adm-btn" onClick={load}>Refresh</button>
      </div>
      {err && <p className="adm-danger">{err}</p>}
      {rows === null && <p className="adm-muted">Loading…</p>}
      {rows?.length === 0 && !err && <p className="adm-muted">No letters yet.</p>}
      <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
        {rows?.map((l) => (
          <div key={l.id} className="adm-card" style={{ opacity: l.read ? 0.65 : 1 }}>
            <div className="adm-row" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
              <strong>{l.name}{!l.read && <span className="adm-pill" style={{ marginLeft: 8 }}>new</span>}</strong>
              <span className="adm-muted adm-small">{new Date(l.created_at).toLocaleString()}</span>
            </div>
            <p style={{ whiteSpace: "pre-wrap", margin: "10px 0" }}>{l.body}</p>
            <div className="adm-row" style={{ flexWrap: "wrap" }}>
              {l.email && <a className="adm-btn" href={`mailto:${l.email}?subject=${encodeURIComponent("Re: your letter")}`}>Reply to {l.email}</a>}
              <button className="adm-btn adm-ghost" onClick={() => markRead(l)}>{l.read ? "Mark unread" : "Mark read"}</button>
              <button className="adm-btn adm-ghost adm-danger" onClick={() => remove(l)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
