/** CVSS 3.1, nota base, pela fórmula publicada pelo FIRST. */
export const METRICAS = [
  ["AV", "Por onde o ataque chega", [["N", "Rede"], ["A", "Rede vizinha"], ["L", "Local"], ["P", "Contato físico"]]],
  ["AC", "Dificuldade", [["L", "Baixa"], ["H", "Alta"]]],
  ["PR", "Acesso que precisa ter antes", [["N", "Nenhum"], ["L", "Conta comum"], ["H", "Conta de administrador"]]],
  ["UI", "Precisa que alguém clique?", [["N", "Não"], ["R", "Sim"]]],
  ["S", "Atinge outros sistemas?", [["U", "Não"], ["C", "Sim"]]],
  ["C", "Estrago no sigilo", [["N", "Nenhum"], ["L", "Parcial"], ["H", "Total"]]],
  ["I", "Estrago na integridade", [["N", "Nenhum"], ["L", "Parcial"], ["H", "Total"]]],
  ["A", "Estrago na disponibilidade", [["N", "Nenhum"], ["L", "Parcial"], ["H", "Total"]]],
] as const;
export type Vetor = Record<string, string>;
export const PADRAO: Vetor = { AV: "N", AC: "L", PR: "N", UI: "N", S: "U", C: "N", I: "N", A: "N" };
const sobe = (x: number) => { const i = Math.round(x * 1e5); return i % 1e4 === 0 ? i / 1e5 : (Math.floor(i / 1e4) + 1) / 10; };
export function nota(v: Vetor) {
  const m = v.S === "C", im = { N: 0, L: 0.22, H: 0.56 } as Record<string, number>;
  const iss = 1 - (1 - im[v.C]) * (1 - im[v.I]) * (1 - im[v.A]);
  const imp = m ? 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15) : 6.42 * iss;
  const pr = ({ N: 0.85, L: m ? 0.68 : 0.62, H: m ? 0.5 : 0.27 } as Record<string, number>)[v.PR];
  const exp = 8.22 * ({ N: 0.85, A: 0.62, L: 0.55, P: 0.2 } as Record<string, number>)[v.AV] * (v.AC === "L" ? 0.77 : 0.44) * pr * (v.UI === "N" ? 0.85 : 0.62);
  return imp <= 0 ? 0 : sobe(Math.min(m ? 1.08 * (imp + exp) : imp + exp, 10));
}
export const texto = (v: Vetor) => "CVSS:3.1/" + METRICAS.map(([k]) => `${k}:${v[k]}`).join("/");
export function le(t: string): Vetor | null { if (!/^CVSS:3\.1\//.test(t)) return null; const v: Vetor = Object.fromEntries(t.split("/").slice(1).map((x) => x.split(":"))); return METRICAS.every(([k, , o]) => o.some(([a]) => a === v[k])) ? v : null; }
export const faixa = (n: number) => (n >= 9 ? "critica" : n >= 7 ? "alta" : n >= 4 ? "media" : "baixa") as "critica" | "alta" | "media" | "baixa";
export const rotulo = (n: number) => (n === 0 ? "Nenhuma" : n >= 9 ? "Crítica" : n >= 7 ? "Alta" : n >= 4 ? "Média" : "Baixa");
