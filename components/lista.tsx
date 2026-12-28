"use client";
import { useEffect, useState } from "react";
/** Guia com itens de marcar. A marcação fica só no aparelho. */
export function Lista({ id, partes }: { id: string; partes: { t: string; p?: string; l?: string[] }[] }) {
  const [m, sm] = useState<string[]>([]), k = "guia:" + id; useEffect(() => { try { sm(JSON.parse(localStorage.getItem(k) ?? "[]")); } catch { /* sem memória no aparelho */ } }, [k]);
  const total = partes.reduce((s, p) => s + (p.l?.length ?? 0), 0); const troca = (c: string) => { const n = m.includes(c) ? m.filter((x) => x !== c) : [...m, c]; sm(n); try { localStorage.setItem(k, JSON.stringify(n)); } catch { /* segue sem guardar */ } };
  return <><div><p role="status" style={{ marginBottom: 8 }}>{m.length} de {total} itens marcados</p><div className="passo-b"><i style={{ width: `${total ? (m.length / total) * 100 : 0}%` }} /></div></div>{partes.map((p, i) => <section key={p.t}><h2>{p.t}</h2>{p.p && <p style={{ marginTop: 14 }}>{p.p}</p>}{p.l && <div style={{ display: "grid", gap: 13, marginTop: 18 }}>{p.l.map((x, j) => <label key={x} className="marca-x"><input type="checkbox" checked={m.includes(`${i}.${j}`)} onChange={() => troca(`${i}.${j}`)} /><span>{x}</span></label>)}</div>}</section>)}</>;
}
