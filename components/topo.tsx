"use client";
import { ChevronDown, Mail, MapPin, Menu, MessageSquareText, Search, X } from "lucide-react";
import Link from "next/link"; import { usePathname } from "next/navigation"; import { useEffect, useMemo, useRef, useState } from "react";
import { casa, menu } from "@/lib/c/casa"; import { Bt, Marca } from "./ui";
type I = [string, string, string, string];
const limpa = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function Busca({ fecha }: { fecha: () => void }) {
  const [q, sq] = useState(""), [d, sd] = useState<I[]>([]), caixa = useRef<HTMLDivElement>(null);
  useEffect(() => { fetch("/indice.json").then((r) => r.json()).then(sd).catch(() => {}); const antes = document.activeElement as HTMLElement | null; const k = (e: KeyboardEvent) => { if (e.key === "Escape") fecha(); if (e.key === "Tab") { const f = [...caixa.current!.querySelectorAll<HTMLElement>("a,button,input")]; const i = f.indexOf(document.activeElement as HTMLElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0)?.focus(); } } }; addEventListener("keydown", k); document.body.style.overflow = "hidden"; return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; antes?.focus(); }; }, [fecha]);
  const r = useMemo(() => { const p = limpa(q).split(/\s+/).filter((x) => x.length > 1); if (!p.length) return []; return d.map((i) => { const t = limpa(i[1]), c = limpa(i[2]); return { i, n: p.every((x) => t.includes(x) || c.includes(x)) ? p.reduce((s, x) => s + (t.startsWith(x) ? 4 : t.includes(x) ? 3 : 1), 0) : 0 }; }).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 12); }, [q, d]);
  return <div className="busca" role="dialog" aria-modal aria-label="Busca" onClick={(e) => e.target === e.currentTarget && fecha()}><div ref={caixa}><div className="campo-b"><Search size={21} aria-hidden /><input autoFocus value={q} onChange={(e) => sq(e.target.value)} placeholder="Senha, LGPD, ransomware…" aria-label="Buscar no site" /><button className="redondo" onClick={fecha} aria-label="Fechar busca"><X size={20} /></button></div>
    {r.length ? <ul>{r.map(({ i }) => <li key={i[0] + i[1]}><Link href={i[0]} onClick={fecha}>{i[1]}<small>{i[3]}: {i[2].slice(0, 100)}</small></Link></li>)}</ul> : <p role="status">{q.length > 1 ? "Nada encontrado. Tente outra palavra." : "Escreva o que procura."}</p>}</div></div>;
}
export function Topo() {
  const cam = usePathname(), [fixo, sf] = useState(false), [gav, sg] = useState(false), [busca, sb] = useState(false), [papel, sp] = useState<string | null>(null), g = useRef<HTMLDivElement>(null);
  useEffect(() => { const r = () => sf(scrollY > 260); r(); addEventListener("scroll", r, { passive: true }); return () => removeEventListener("scroll", r); }, []);
  useEffect(() => { sg(false); fetch("/api/sessao").then((r) => r.json()).then((j) => sp(j.papel)).catch(() => {}); }, [cam]);
  useEffect(() => { if (!gav) return; const k = (e: KeyboardEvent) => e.key === "Escape" && sg(false); addEventListener("keydown", k); document.body.style.overflow = "hidden"; g.current?.querySelector("button")?.focus(); return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; }; }, [gav]);
  const ativo = (h?: string) => (h === "/" ? cam === "/" : !!h && cam.startsWith(h)) || undefined;
  const conta = papel ? { h: papel === "admin" ? "/admin" : "/painel", n: "Painel" } : { h: "/entrar", n: "Entrar" };
  const barra = (<div className="cont largo"><Marca /><nav className="nav" aria-label="Principal"><ul>{menu.map((m) => <li key={m.n}><Link href={m.h!} aria-current={ativo(m.h) && "page"}>{m.n}{m.s && <ChevronDown size={15} aria-hidden />}</Link>{m.s && <div className="sub">{m.s.map(([h, n, d]) => <Link key={h} href={h}>{n}<small>{d}</small></Link>)}</div>}</li>)}</ul></nav>
    <div className="acoes"><button className="redondo" onClick={() => sb(true)} aria-label="Buscar"><Search size={19} /></button><Link className="bt p" href={conta.h}>{conta.n}</Link><button className="redondo abre" onClick={() => sg(true)} aria-label="Abrir menu" aria-expanded={gav}><Menu size={21} /></button></div></div>);
  return <>
    <div className="fita"><div className="cont largo"><ul><li><a href={`mailto:${casa.email}`}><Mail size={16} aria-hidden />{casa.email}</a></li><li className="some"><MapPin size={16} aria-hidden />{casa.cidade}</li></ul><ul className="some"><li><Link href="/acompanhar"><MessageSquareText size={16} aria-hidden />Acompanhar um pedido</Link></li></ul></div></div>
    <header className="topo">{barra}</header><div className={`fixo${fixo ? " ok" : ""}`} inert={!fixo}>{barra}</div>
    <div className={`gaveta${gav ? " ok" : ""}`} inert={!gav} onClick={(e) => e.target === e.currentTarget && sg(false)}><div ref={g} role="dialog" aria-modal aria-label="Menu"><div className="cab"><Marca /><button className="redondo" onClick={() => sg(false)} aria-label="Fechar menu"><X size={21} /></button></div>
      {menu.map((m) => m.s ? <details key={m.n}><summary>{m.n}<ChevronDown size={19} aria-hidden /></summary>{m.s.map(([h, n]) => <Link key={h} href={h} onClick={() => sg(false)}>{n}</Link>)}</details> : <Link key={m.n} className="so" href={m.h!} onClick={() => sg(false)}>{m.n}</Link>)}<Bt href={conta.h}>{conta.n}</Bt></div></div>
    {busca && <Busca fecha={() => sb(false)} />}</>;
}
export function Protocolo() { return <form action="/acompanhar"><label className="so-leitor" htmlFor="pr">Número do protocolo</label><input id="pr" name="p" placeholder="CS-2026-XXXXXXXX" required maxLength={20} /><button className="bt p">Consultar</button></form>; }
