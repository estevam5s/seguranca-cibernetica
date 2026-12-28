import type { CSSProperties, ReactNode } from "react";
/** Bloco do painel. */
export const Tl = ({ t, a, c = "", n = 0, children, id }: { t?: ReactNode; a?: ReactNode; c?: string; n?: number; children: ReactNode; id?: string }) => <section id={id} className={`tl ${c}`} style={{ "--n": n } as CSSProperties}>{(t || a) && <header>{t ? <h3>{t}</h3> : <span />}{a}</header>}{children}</section>;
export const Pc = ({ t, p, a }: { t: ReactNode; p?: ReactNode; a?: ReactNode }) => <div className="pcab"><div style={{ minWidth: 0 }}><h1>{t}</h1>{p && <p>{p}</p>}</div>{a && <div className="fila">{a}</div>}</div>;
export const Et = ({ c, children }: { c: string; children: ReactNode }) => <span className={`et ${c}`}>{children}</span>;
export const Br = ({ v }: { v: number }) => <div className="br" role="img" aria-label={`${Math.round(v * 100)}%`}><i style={{ width: `${v * 100}%` }} /></div>;
export const Vz = ({ children, a }: { children: ReactNode; a?: ReactNode }) => <div className="vz"><p>{children}</p>{a}</div>;
export const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
export const diaSp = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(d);
/** Últimos 30 dias, com zero onde não houve nada. */
export const trinta = (datas: string[], ruins: string[] = []) => { const a: Record<string, number> = {}, b: Record<string, number> = {}; datas.forEach((d) => { const k = diaSp(new Date(d)); a[k] = (a[k] ?? 0) + 1; }); ruins.forEach((d) => { const k = diaSp(new Date(d)); b[k] = (b[k] ?? 0) + 1; }); return Array.from({ length: 30 }, (_, i) => { const k = diaSp(new Date(Date.now() - (29 - i) * 864e5)); return { dia: k, v: a[k] ?? 0, ruim: b[k] ?? 0 }; }); };
