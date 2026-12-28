import "server-only"; import { unstable_cache } from "next/cache"; import { ARTIGOS, type Artigo } from "./c/artigos"; import { ler } from "./db";
const doBanco = unstable_cache(() => ler("artigos", { publicado: true }, "slug,titulo,resumo,tema,texto,criado_em", "order=criado_em.desc&limit=200"), ["artigos-1"], { revalidate: 300, tags: ["artigos"] });
/** Artigos do código mais os publicados no painel. Sem banco, o blog continua no ar com os do código. */
export async function artigos(): Promise<Artigo[]> { const b = await doBanco().catch(() => []); return [...b.map((a) => ({ ...a, foto: "notebook", data: a.criado_em as string })), ...ARTIGOS] as Artigo[]; }
export const minutos = (t: string) => Math.max(1, Math.round(t.split(/\s+/).length / 200));
