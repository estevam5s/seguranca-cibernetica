"use client";
import { ArrowUp } from "lucide-react";
import { createElement, Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
const n = (v: number) => ({ "--n": v }) as CSSProperties;
export function useVisto<T extends HTMLElement>(margem = "0px 0px -12% 0px") {
  const r = useRef<T>(null), [v, sv] = useState(false);
  useEffect(() => { const e = r.current; if (!e) return; const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { sv(true); o.disconnect(); } }, { rootMargin: margem }); o.observe(e); return () => o.disconnect(); }, [margem]);
  return [r, v] as const;
}
/** Título que acende letra por letra. O leitor de tela recebe a frase inteira. "*palavra*" fica com traço fino. */
export function Titulo({ t, como = "h2" }: { t: string; como?: "h1" | "h2" | "h3" }) {
  const [r, v] = useVisto<HTMLHeadingElement>(); let i = 0, leve = false;
  return createElement(como, { ref: r, className: v ? "vista" : undefined }, <span className="so-leitor">{t.replaceAll("*", "")}</span>,
    <span aria-hidden>{t.split(" ").map((p, k) => { if (p.startsWith("*")) leve = true; const eraLeve = leve; if (p.endsWith("*")) leve = false; return <Fragment key={k}><span className={`pal${eraLeve ? " leve" : ""}`}>{[...p.replaceAll("*", "")].map((c, j) => <span key={j} className="letra" style={n(i++)}>{c}</span>)}</span>{" "}</Fragment>; })}</span>);
}
export function Sobe({ children, i = 0, className = "", como = "div" }: { children: ReactNode; i?: number; className?: string; como?: "div" | "li" | "article" }) { const [r, v] = useVisto<HTMLElement>(); return createElement(como, { ref: r, className: `sobe ${v ? "vista " : ""}${className}`, style: n(i) }, children); }
/** Anel que enche até a parte pedida. O texto do meio diz o número de verdade. */
export function Anel({ parte, meio, tam = 122, cor = "var(--azul)", fundo = "rgb(63 130 251/.2)", traco = 11 }: { parte: number; meio: ReactNode; tam?: number; cor?: string; fundo?: string; traco?: number }) {
  const [r, v] = useVisto<HTMLDivElement>(); const raio = 50 - traco / 2, c = 2 * Math.PI * raio;
  return <div className="anel" ref={r} style={{ width: tam, height: tam }}><svg viewBox="0 0 100 100" aria-hidden><circle cx="50" cy="50" r={raio} stroke={fundo} strokeWidth={traco} /><circle className="cheio" cx="50" cy="50" r={raio} stroke={cor} strokeWidth={traco} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={v ? c * (1 - Math.min(1, Math.max(0, parte))) : c} /></svg><b>{meio}</b></div>;
}
export function Conta({ ate, casas = 0 }: { ate: number; casas?: number }) {
  const [r, v] = useVisto<HTMLSpanElement>("0px"), [x, sx] = useState(ate);
  useEffect(() => { if (!v || matchMedia("(prefers-reduced-motion:reduce)").matches) return sx(ate); let f = 0; const t0 = performance.now(); const p = (t: number) => { const k = Math.min(1, (t - t0) / 1100); sx(ate * (1 - Math.pow(1 - k, 4))); if (k < 1) f = requestAnimationFrame(p); }; f = requestAnimationFrame(p); return () => cancelAnimationFrame(f); }, [v, ate]);
  return <span ref={r}>{x.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas })}</span>;
}
export function Moldura() {
  const a = useRef<HTMLDivElement>(null), b = useRef<HTMLDivElement>(null), l = useRef<HTMLDivElement>(null), [ok, sok] = useState(false);
  useEffect(() => {
    const rola = () => { sok(scrollY > 600); const m = document.documentElement.scrollHeight - innerHeight; if (l.current) l.current.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; };
    rola(); addEventListener("scroll", rola, { passive: true }); if (!matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return () => removeEventListener("scroll", rola);
    let x = 0, y = 0, bx = 0, by = 0, f = 0;
    const anda = () => { bx += (x - bx) * 0.18; by += (y - by) * 0.18; if (b.current) b.current.style.transform = `translate(${bx}px,${by}px)`; f = Math.abs(x - bx) + Math.abs(y - by) > 0.3 ? requestAnimationFrame(anda) : 0; };
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; if (a.current && b.current) { a.current.style.opacity = b.current.style.opacity = "1"; a.current.style.transform = `translate(${x}px,${y}px)`; b.current.classList.toggle("g", !!(e.target as Element).closest?.("a,button,summary,label")); } if (!f) f = requestAnimationFrame(anda); };
    const sai = () => { if (a.current && b.current) a.current.style.opacity = b.current.style.opacity = "0"; };
    addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerleave", sai);
    return () => { removeEventListener("scroll", rola); removeEventListener("pointermove", move); document.removeEventListener("pointerleave", sai); cancelAnimationFrame(f); };
  }, []);
  return <><div className="barra-r" ref={l} aria-hidden /><div className="cur a" ref={a} aria-hidden /><div className="cur b" ref={b} aria-hidden /><button type="button" className={`voltar${ok ? " ok" : ""}`} aria-label="Voltar ao topo" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={22} /></button></>;
}
