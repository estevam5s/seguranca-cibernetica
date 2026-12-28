import { ARTIGOS } from "@/lib/c/artigos"; import { GUIAS } from "@/lib/c/guias"; import { menu, perguntas } from "@/lib/c/casa"; import { NORMAS } from "@/lib/c/normas"; import { ROTEIROS } from "@/lib/c/roteiros"; import { SERVICOS } from "@/lib/c/servicos"; import { TRILHAS } from "@/lib/c/trilhas";
export const dynamic = "force-static";
/** Índice da busca do site: [endereço, título, texto, seção]. */
export function GET() { return Response.json([
  ...menu.flatMap((m) => (m.s ?? [[m.h!, m.n, ""]]).map(([h, n, d]) => [h, n, d, "Página"])),
  ...SERVICOS.map((s) => [`/servicos/${s.id}`, s.nome, s.curto + " " + s.faz.join(" "), "Serviço"]), ...NORMAS.map((n) => [`/normas/${n.id}`, `${n.sigla}: ${n.nome}`, n.resumo, "Norma"]),
  ...GUIAS.map((g) => [`/recursos/${g.id}`, g.nome, g.resumo, "Guia"]), ...ARTIGOS.map((a) => [`/blog/${a.slug}`, a.titulo, a.resumo, "Blog"]), ...TRILHAS.map((t) => [`/treinamentos/${t.id}`, t.nome, t.resumo, "Trilha"]),
  ...ROTEIROS.map((r) => [`/resposta-a-incidentes#${r.id}`, r.nome, r.sinais, "Roteiro"]), ...perguntas.map(([q, a]) => ["/perguntas", q, a, "Pergunta"]),
]); }
