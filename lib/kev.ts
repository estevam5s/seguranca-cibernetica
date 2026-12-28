import "server-only";
import { unstable_cache } from "next/cache";
/** Falhas que já estão sendo usadas em ataques: catálogo KEV da CISA (governo dos Estados Unidos), dado público. */
export type Falha = { id: string; marca: string; produto: string; nome: string; entrou: string; prazo: string; resgate: boolean; acao: string };
const FONTES = ["https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json", "https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json"];
export const falhas = unstable_cache(async () => {
  for (const f of FONTES) try {
    const r = await fetch(f, { cache: "no-store", signal: AbortSignal.timeout(9000) }); if (!r.ok) continue;
    const j = (await r.json()) as { count: number; dateReleased: string; vulnerabilities: Record<string, string>[] };
    const v = j.vulnerabilities.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded)); const corte = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    const meses: Record<string, number> = {}; for (const x of v) { const m = x.dateAdded.slice(0, 7); meses[m] = (meses[m] ?? 0) + 1; }
    const marcas: Record<string, number> = {}; const ano = new Date(Date.now() - 365 * 864e5).toISOString().slice(0, 10); for (const x of v) if (x.dateAdded >= ano) marcas[x.vendorProject] = (marcas[x.vendorProject] ?? 0) + 1;
    return { total: v.length, lido: j.dateReleased, mes: v.filter((x) => x.dateAdded >= corte).length, resgate: v.filter((x) => x.knownRansomwareCampaignUse === "Known").length, meses: Object.entries(meses).sort().slice(-12), marcas: Object.entries(marcas).sort((a, b) => b[1] - a[1]).slice(0, 6),
      itens: v.slice(0, 60).map((x): Falha => ({ id: x.cveID, marca: x.vendorProject, produto: x.product, nome: x.vulnerabilityName, entrou: x.dateAdded, prazo: x.dueDate, resgate: x.knownRansomwareCampaignUse === "Known", acao: x.requiredAction.slice(0, 260) })) };
  } catch { /* tenta a próxima fonte */ }
  throw new Error("KEV fora do ar");
}, ["kev-3"], { revalidate: 21600 });
export const falhasOuNada = () => falhas().catch(() => null);
