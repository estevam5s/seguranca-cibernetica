import "server-only";
import { randomBytes, randomInt } from "node:crypto";
import { revalidateTag } from "next/cache";
import QRCode from "qrcode";
import { ARTIGOS } from "./c/artigos"; import { NORMAS } from "./c/normas"; import { ROTEIROS } from "./c/roteiros"; import { TRILHAS } from "./c/trilhas";
import { le, nota as notaCvss } from "./cvss";
import { ler, muda, por, rpc, tira, troca } from "./db";
import { LEGAL_VERSAO } from "./legal";
import { abre, cifra, confereSenha, confereTotp, decifra, eu, fecha, guardaSenha, hashAtual, ip, limite, quem, resumo, segredoNovo } from "./sessao";
import { SIT_ACHADO, SIT_INC, SIT_PEDIDO, type Achado, type Eu, type Leitura, type Pedido, type Sev } from "./tipos";
import { limpaDominio, Recusa, varre } from "./varredura";
export class Erro extends Error { constructor(m: string, public status = 400) { super(m); } }
type C = Record<string, unknown>;
const tx = (v: unknown, max: number, nome = "", min = 0) => { const s = typeof v === "string" ? v.replace(/\u0000/g, "").trim() : ""; if (s.length < min) throw new Erro(`Preencha ${nome}.`); if (s.length > max) throw new Erro(`${nome || "O texto"} passou do tamanho (${max} caracteres).`); return s; };
const mail = (v: unknown) => { const s = tx(v, 160, "o e-mail", 5).toLowerCase(); if (!/^[^\s@<>"',;()]+@[^\s@<>"',;()]+\.[a-z]{2,}$/.test(s)) throw new Erro("Confira o e-mail."); return s; };
const uid = (v: unknown) => { const s = String(v ?? ""); if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)) throw new Erro("Registro não encontrado.", 404); return s; };
const de = <T extends string>(v: unknown, o: readonly T[], m = "Escolha uma opção válida.") => { if (!o.includes(v as T)) throw new Erro(m); return v as T; };
const SEVS = ["critica", "alta", "media", "baixa"] as const;
const um = <T,>(l: T[], m = "Registro não encontrado.") => { if (!l[0]) throw new Erro(m, 404); return l[0]; };
const senhaOk = (v: unknown) => { const s = typeof v === "string" ? v : ""; if (s.length < 12) throw new Erro("A senha precisa ter pelo menos 12 caracteres."); if (s.length > 200) throw new Erro("A senha passou de 200 caracteres."); return s; };
async function trava(ch: string, max: number, seg: number, m = "Muitas tentativas. Espere alguns minutos.") { if (!(await limite(ch, max, seg))) throw new Erro(m, 429); }
const logado = async () => { const e = await eu(); if (!e) throw new Erro("Entre na sua conta para continuar.", 401); await trava("uso:" + e.id, 120, 60, "Calma: muitos pedidos em um minuto."); return e; };
const adm = async () => { const e = await logado(); if (e.papel !== "admin") throw new Erro("Só a equipe tem acesso.", 403); return e; };
const registra = (u: string | null, acao: string, alvo?: string) => por("registro", { usuario_id: u, acao, alvo: alvo?.slice(0, 200) ?? null }).catch(() => null);
const avisa = (u: string | null, texto: string, link: string) => (u ? por("avisos", { usuario_id: u, texto: texto.slice(0, 300), link }).catch(() => null) : null);
const avisaEquipe = async (texto: string, link: string) => { for (const a of await ler<{ id: string }>("usuarios", { papel: "admin", ativo: true }, "id")) await avisa(a.id, texto, link); };
/** Leitura do site vira nota no histórico; cada falha com correção vira achado, e some sozinha quando o site melhora. */
async function guarda(e: Eu, site: { id: string; dominio: string; nome: string }) {
  const l: Leitura = await varre(site.dominio); await por("leituras", { site_id: site.id, nota: l.nota, itens: l.itens, dados: l.dados });
  const tem = await ler<Achado>("achados", { site_id: site.id }, "id,chave,situacao,titulo"); let novos = 0;
  for (const i of l.itens) {
    const a = tem.find((x) => x.chave === i.id); const ruim = i.estado === "falha" || i.estado === "atencao";
    if (ruim && !a) { await por("achados", { usuario_id: e.id, site_id: site.id, chave: i.id, titulo: i.titulo, severidade: i.estado === "atencao" ? "baixa" : i.sev ?? "baixa", descricao: i.detalhe, correcao: i.correcao ?? null }); novos++; }
    else if (ruim && a?.situacao === "corrigido") { await muda("achados", { id: a.id }, { situacao: "aberto", corrigido_em: null, descricao: i.detalhe }); novos++; }
    else if (!ruim && i.estado === "bom" && a && ["aberto", "em_correcao"].includes(a.situacao)) await muda("achados", { id: a.id }, { situacao: "corrigido", corrigido_em: new Date().toISOString() });
  }
  if (novos) await avisa(e.id, `${site.nome}: ${novos} ponto${novos > 1 ? "s" : ""} novo${novos > 1 ? "s" : ""} para corrigir.`, `/painel/sites/${site.id}`);
  return { nota: l.nota, novos };
}
export const ACOES: Record<string, (c: C) => Promise<unknown>> = {
  /* ---- abertas ---- */
  async verificar(c) { await trava("ver:" + (await ip()), 12, 600, "Você já fez várias leituras. Espere dez minutos."); return varre(limpaDominio(c.dominio)); },
  async vazada(c) {
    const p = String(c.prefixo ?? "").toUpperCase(); if (!/^[0-9A-F]{5}$/.test(p)) throw new Erro("Pedido inválido."); await trava("vaz:" + (await ip()), 40, 600);
    const r = await fetch("https://api.pwnedpasswords.com/range/" + p, { headers: { "add-padding": "true", "user-agent": "CyberSecPro" }, signal: AbortSignal.timeout(8000), cache: "no-store" }).catch(() => null); if (!r?.ok) throw new Erro("A busca de vazamentos não respondeu. Tente de novo.", 502); return { lista: await r.text() };
  },
  async pedido(c) {
    if (c.site2) return { protocolo: "CS-0000-000000" }; // campo escondido: só robô preenche
    const quemPede = await eu(); await trava("ped:" + (await ip()), 6, 3600, "Você já enviou vários pedidos nesta hora. Espere um pouco.");
    if (c.aceite !== true) throw new Erro("Marque que leu o aviso de privacidade."); const tipo = de(c.tipo, ["contato", "teste", "orcamento", "conformidade", "incidente"] as const);
    if (tipo === "teste" && (c.dados as C)?.autorizado !== true) throw new Erro("O teste só pode ser pedido por quem tem autorização sobre o sistema.");
    const dados = Object.fromEntries(Object.entries((c.dados ?? {}) as C).slice(0, 20).map(([k, v]) => [k.replace(/[^\w ]/g, "").slice(0, 40), Array.isArray(v) ? v.slice(0, 20).map((x) => String(x).slice(0, 120)) : typeof v === "boolean" ? v : String(v ?? "").slice(0, 600)]));
    const linha = { tipo, nome: tx(c.nome, 80, "o nome", 2), email: quemPede?.email ?? mail(c.email), empresa: tx(c.empresa, 120, "A organização") || null, telefone: tx(c.telefone, 30, "O telefone") || null, mensagem: tx(c.mensagem, 4000, "a mensagem", 10), usuario_id: quemPede?.id ?? null, dados: { ...dados, privacidade: LEGAL_VERSAO } };
    const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; const protocolo = `CS-${new Date().getFullYear()}-${Array.from({ length: 8 }, () => A[randomInt(A.length)]).join("")}`;
    const p = um(await por<Pedido>("pedidos", { ...linha, protocolo })); await avisaEquipe(`Pedido novo de ${linha.nome}`, `/admin/pedidos/${p.id}`); return { protocolo };
  },
  async protocolo(c) {
    await trava("prot:" + (await ip()), 12, 600); const [p] = await ler<Pedido>("pedidos", { protocolo: tx(c.protocolo, 24, "o protocolo", 5).toUpperCase(), email: mail(c.email) }); if (!p) throw new Erro("Não achei pedido com esse protocolo e esse e-mail.", 404);
    const r = await ler("respostas", { pedido_id: p.id, interna: false }, "texto,equipe,criado_em", "order=id"); return { protocolo: p.protocolo, tipo: p.tipo, situacao: p.situacao, criado_em: p.criado_em, atualizado_em: p.atualizado_em, mensagem: p.mensagem, respostas: r };
  },
  async entrar(c) {
    const e = mail(c.email), s = typeof c.senha === "string" ? c.senha.slice(0, 200) : ""; await trava("ent:" + (await ip()), 12, 900); await trava("ente:" + resumo(e), 8, 900);
    const [u] = await ler("usuarios", { email: e, ativo: true }, "id,senha,totp_em,papel"); if (!(await confereSenha(s, u?.senha))) throw new Erro("E-mail ou senha não conferem.", 401);
    await fecha(); await abre(u.id, !!u.totp_em); if (!u.totp_em) await registra(u.id, "entrou"); return { etapa: u.totp_em ? "codigo" : "pronto", papel: u.papel };
  },
  async codigo(c) {
    const e = await quem(); if (!e?.pendente) throw new Erro("Entre de novo com a senha.", 401); await trava("cod:" + e.id, 6, 600);
    const [u] = await ler("usuarios", { id: e.id }, "totp,papel"); const passo = u?.totp ? confereTotp(decifra(u.totp), String(c.codigo ?? "").replace(/\s/g, "")) : null;
    if (passo === null || !(await rpc<boolean>("passo", { p_id: e.id, p_passo: passo }))) throw new Erro("Código recusado. Espere o próximo e tente de novo.", 401);
    await fecha(); await abre(e.id); await registra(e.id, "entrou com segunda etapa"); return { papel: u.papel };
  },
  async sair() { await fecha(); return { ok: true }; },
  async convite(c) {
    await trava("conv:" + (await ip()), 10, 900); if (c.aceite !== true) throw new Erro("Marque que leu os termos e a política de privacidade.");
    const id = await rpc<string | null>("usar_convite", { p_hash: resumo(String(c.chave ?? "")), p_senha: await guardaSenha(senhaOk(c.senha)), p_versao: LEGAL_VERSAO }); if (!id) throw new Erro("Este convite venceu ou já foi usado. Peça outro à equipe.", 410);
    await abre(id); await registra(id, "criou a senha pelo convite"); return { ok: true };
  },
  /* ---- da pessoa ---- */
  async "site-novo"(c) {
    const e = await logado(); if (c.autorizo !== true) throw new Erro("Confirme que o site é seu ou que você cuida dele."); const dominio = limpaDominio(c.dominio);
    if ((await ler("sites", { usuario_id: e.id }, "id")).length >= 20) throw new Erro("O limite é de 20 sites por conta."); if ((await ler("sites", { usuario_id: e.id, dominio }, "id")).length) throw new Erro("Este site já está na sua lista."); await trava("ler:" + e.id, 20, 600);
    const s = um(await por("sites", { usuario_id: e.id, dominio, nome: tx(c.nome, 60, "O nome") || dominio })); try { return { id: s.id, ...(await guarda(e, s)) }; } catch (x) { await tira("sites", { id: s.id }); throw x; }
  },
  async "site-ler"(c) { const e = await logado(); await trava("ler:" + e.id, 20, 600, "Muitas leituras seguidas. Espere dez minutos."); return guarda(e, um(await ler("sites", { id: uid(c.id), usuario_id: e.id }))); },
  async "site-tira"(c) { const e = await logado(); um(await tira("sites", { id: uid(c.id), usuario_id: e.id })); return { ok: true }; },
  async "achado-novo"(c) {
    const e = await logado(); let dono = e.id; if (c.usuario_id && c.usuario_id !== e.id) { await adm(); dono = um(await ler("usuarios", { id: uid(c.usuario_id) }, "id")).id; }
    const vetor = tx(c.vetor, 80), v = vetor ? le(vetor) : null; if (vetor && !v) throw new Erro("O vetor CVSS 3.1 não está completo."); const n = v ? notaCvss(v) : null;
    const severidade: Sev = n !== null ? (n >= 9 ? "critica" : n >= 7 ? "alta" : n >= 4 ? "media" : "baixa") : de(c.severidade, SEVS); const prazo = tx(c.prazo, 10); if (prazo && !/^\d{4}-\d{2}-\d{2}$/.test(prazo)) throw new Erro("Confira o prazo.");
    const a = um(await por("achados", { usuario_id: dono, titulo: tx(c.titulo, 140, "o título", 3), severidade, cvss: n, vetor: vetor || null, descricao: tx(c.descricao, 3000) || null, correcao: tx(c.correcao, 3000) || null, prazo: prazo || null })); if (dono !== e.id) { await avisa(dono, `A equipe registrou um achado: ${a.titulo}`, "/painel/achados"); await registra(e.id, "registrou achado", a.titulo); } return { id: a.id };
  },
  async "achado-muda"(c) { const e = await logado(); const s = de(c.situacao, Object.keys(SIT_ACHADO)); const prazo = tx(c.prazo, 10); um(await muda("achados", { id: uid(c.id), usuario_id: e.id }, { situacao: s, corrigido_em: s === "corrigido" ? new Date().toISOString() : null, ...(c.prazo !== undefined ? { prazo: /^\d{4}-\d{2}-\d{2}$/.test(prazo) ? prazo : null } : {}) })); return { ok: true }; },
  async controle(c) { const e = await logado(); const n = NORMAS.find((x) => x.id === c.norma); if (!n?.controles.some(([i]) => i === c.controle)) throw new Erro("Controle não encontrado.", 404); await troca("controles", { usuario_id: e.id, norma: n.id, controle: c.controle, situacao: de(c.situacao, ["sim", "parcial", "nao", "na"] as const), nota: tx(c.nota, 600) || null, atualizado_em: new Date().toISOString() }, "usuario_id,norma,controle"); return { ok: true }; },
  async "incidente-novo"(c) { const e = await logado(); const r = ROTEIROS.find((x) => x.id === c.tipo); if (!r) throw new Erro("Escolha o tipo."); const q = c.percebido_em ? new Date(String(c.percebido_em)) : new Date(); if (isNaN(+q) || +q > Date.now() + 6e4) throw new Erro("Confira a data em que foi percebido.");
    const i = um(await por("incidentes", { usuario_id: e.id, titulo: tx(c.titulo, 140, "o título", 3), tipo: r.id, severidade: de(c.severidade, SEVS), dados_pessoais: c.dados_pessoais === true, descricao: tx(c.descricao, 3000) || null, percebido_em: q.toISOString() })); await por("linha", { incidente_id: i.id, autor_id: e.id, texto: "Incidente registrado." }); await avisaEquipe(`${e.nome} registrou um incidente: ${i.titulo}`, "/admin"); return { id: i.id }; },
  async "incidente-passo"(c) { const e = await logado(); const i = um(await ler("incidentes", { id: uid(c.id), usuario_id: e.id })); const r = ROTEIROS.find((x) => x.id === i.tipo)!; const n = Number(c.passo); if (!r.passos[n]) throw new Erro("Passo não encontrado.", 404); const feito = i.passos.includes(n); const passos = feito ? i.passos.filter((x: number) => x !== n) : [...i.passos, n]; await muda("incidentes", { id: i.id }, { passos }); await por("linha", { incidente_id: i.id, autor_id: e.id, texto: `${feito ? "Passo reaberto" : "Passo feito"}: ${r.passos[n][1]}` }); return { passos }; },
  async "incidente-nota"(c) { const e = await logado(); const i = um(await ler("incidentes", { id: uid(c.id), usuario_id: e.id }, "id")); await por("linha", { incidente_id: i.id, autor_id: e.id, texto: tx(c.texto, 2000, "a anotação", 1) }); return { ok: true }; },
  async "incidente-sit"(c) { const e = await logado(); const s = de(c.situacao, Object.keys(SIT_INC)); um(await muda("incidentes", { id: uid(c.id), usuario_id: e.id }, { situacao: s, encerrado_em: s === "encerrado" ? new Date().toISOString() : null })); await por("linha", { incidente_id: c.id, autor_id: e.id, texto: `Situação: ${SIT_INC[s]}.` }); return { ok: true }; },
  async licao(c) { const e = await logado(); const l = TRILHAS.flatMap((t) => t.licoes).find((x) => x.id === c.licao); if (!l) throw new Erro("Lição não encontrada.", 404); const r = Array.isArray(c.respostas) ? c.respostas : []; const acertos = l.perguntas.filter((p, i) => r[i] === p.c).length; const [a] = await ler("licoes", { usuario_id: e.id, licao: l.id }, "acertos"); if (!a || acertos >= a.acertos) await troca("licoes", { usuario_id: e.id, licao: l.id, acertos, total: l.perguntas.length, feito_em: new Date().toISOString() }, "usuario_id,licao"); return { acertos, total: l.perguntas.length }; },
  async "avisos-lidos"() { const e = await logado(); await muda("avisos", { usuario_id: e.id, lido: false }, { lido: true }); return { ok: true }; },
  async responder(c) { const e = await logado(); const p = um(await ler<Pedido>("pedidos", { id: uid(c.id), usuario_id: e.id })); await por("respostas", { pedido_id: p.id, autor_id: e.id, texto: tx(c.texto, 4000, "a mensagem", 1) }); await muda("pedidos", { id: p.id }, { atualizado_em: new Date().toISOString(), ...(p.situacao === "aguardando" ? { situacao: "em_analise" } : {}) }); await avisaEquipe(`${e.nome} respondeu o pedido ${p.protocolo}`, `/admin/pedidos/${p.id}`); return { ok: true }; },
  async conta(c) { const e = await logado(); await muda("usuarios", { id: e.id }, { nome: tx(c.nome, 80, "o nome", 2), empresa: tx(c.empresa, 120, "A organização") || null, telefone: tx(c.telefone, 30, "O telefone") || null }); return { ok: true }; },
  async senha(c) { const e = await logado(); await trava("sen:" + e.id, 6, 900); const [u] = await ler("usuarios", { id: e.id }, "senha"); if (!(await confereSenha(String(c.atual ?? "").slice(0, 200), u.senha))) throw new Erro("A senha atual não confere."); await muda("usuarios", { id: e.id }, { senha: await guardaSenha(senhaOk(c.nova)) }); const h = await hashAtual(); for (const s of await ler("sessoes", { usuario_id: e.id }, "hash")) if (s.hash !== h) await tira("sessoes", { hash: s.hash }); await registra(e.id, "trocou a senha"); return { ok: true }; },
  async "totp-inicia"() { const e = await logado(); if (e.totp) throw new Erro("A segunda etapa já está ligada."); const s = segredoNovo(); await muda("usuarios", { id: e.id }, { totp: cifra(s) }); return { segredo: s, qr: await QRCode.toDataURL(`otpauth://totp/CyberSec%20Pro:${encodeURIComponent(e.email)}?secret=${s}&issuer=CyberSec%20Pro`, { margin: 1, width: 240 }) }; },
  async "totp-liga"(c) { const e = await logado(); if (e.totp) throw new Erro("A segunda etapa já está ligada."); await trava("totp:" + e.id, 8, 600); const [u] = await ler("usuarios", { id: e.id }, "totp"); const p = u.totp ? confereTotp(decifra(u.totp), String(c.codigo ?? "").replace(/\s/g, "")) : null; if (p === null) throw new Erro("Código recusado. Confira a hora do celular."); await muda("usuarios", { id: e.id }, { totp_em: new Date().toISOString(), totp_passo: p }); await registra(e.id, "ligou a segunda etapa"); return { ok: true }; },
  async "totp-tira"(c) { const e = await logado(); await trava("sen:" + e.id, 6, 900); const [u] = await ler("usuarios", { id: e.id }, "senha"); if (!(await confereSenha(String(c.senha ?? "").slice(0, 200), u.senha))) throw new Erro("A senha não confere."); await muda("usuarios", { id: e.id }, { totp: null, totp_em: null, totp_passo: null }); await registra(e.id, "desligou a segunda etapa"); return { ok: true }; },
  async "sessao-fecha"(c) { const e = await logado(); const h = await hashAtual(); for (const s of await ler("sessoes", { usuario_id: e.id }, "hash")) if (s.hash !== h && (!c.id || s.hash.startsWith(String(c.id)))) await tira("sessoes", { hash: s.hash }); return { ok: true }; },
  async exportar() { const e = await logado(); await trava("exp:" + e.id, 5, 600); const f = { usuario_id: e.id }; const [pedidos, sites, achados, controles, incidentes, licoes, avisos] = await Promise.all(["pedidos", "sites", "achados", "controles", "incidentes", "licoes", "avisos"].map((t) => ler(t, f))); return { gerado_em: new Date().toISOString(), conta: { nome: e.nome, email: e.email, empresa: e.empresa, telefone: e.telefone }, pedidos, sites, achados, controles, incidentes, licoes, avisos }; },
  async "conta-apagar"(c) { const e = await logado(); await trava("sen:" + e.id, 6, 900); const [u] = await ler("usuarios", { id: e.id }, "senha"); if (!(await confereSenha(String(c.senha ?? "").slice(0, 200), u.senha))) throw new Erro("A senha não confere."); if (e.papel === "admin" && (await ler("usuarios", { papel: "admin", ativo: true }, "id")).length < 2) throw new Erro("Você é o único administrador. Dê esse papel a outra pessoa antes."); await fecha(); await tira("usuarios", { id: e.id }); return { ok: true }; },
  /* ---- da equipe ---- */
  async "adm-pedido"(c) { const e = await adm(); const s = de(c.situacao, Object.keys(SIT_PEDIDO)); const p = um(await muda<Pedido>("pedidos", { id: uid(c.id) }, { situacao: s, atualizado_em: new Date().toISOString() })); await registra(e.id, `pedido: ${SIT_PEDIDO[s]}`, p.protocolo); await avisa(p.usuario_id, `Pedido ${p.protocolo}: ${SIT_PEDIDO[s]}.`, `/painel/pedidos/${p.id}`); return { ok: true }; },
  async "adm-responder"(c) { const e = await adm(); const p = um(await ler<Pedido>("pedidos", { id: uid(c.id) })); const interna = c.interna === true; await por("respostas", { pedido_id: p.id, autor_id: e.id, equipe: true, interna, texto: tx(c.texto, 4000, "a mensagem", 1) }); await muda("pedidos", { id: p.id }, { atualizado_em: new Date().toISOString(), ...(p.situacao === "novo" ? { situacao: "em_analise" } : {}) }); if (!interna) await avisa(p.usuario_id, `A equipe respondeu o pedido ${p.protocolo}.`, `/painel/pedidos/${p.id}`); return { ok: true }; },
  async "adm-convite"(c) { const e = await adm(); const email = mail(c.email); const chave = randomBytes(24).toString("base64url"); await por("convites", { hash: resumo(chave), email, nome: tx(c.nome, 80, "o nome", 2), empresa: tx(c.empresa, 120) || null, papel: de(c.papel, ["cliente", "admin"] as const), criado_por: e.id, expira_em: new Date(Date.now() + 72 * 36e5).toISOString() }); await registra(e.id, "criou convite", email); return { link: `/convite?c=${chave}` }; },
  async "adm-convite-tira"(c) { const e = await adm(); const h = String(c.id ?? ""); if (!/^[0-9a-f]{64}$/.test(h)) throw new Erro("Convite não encontrado.", 404); const x = um(await tira("convites", { hash: h })); await registra(e.id, "cancelou convite", x.email); return { ok: true }; },
  async "adm-usuario"(c) { const e = await adm(); const id = uid(c.id); if (id === e.id) throw new Erro("Você não pode mudar o próprio acesso."); const d: C = {}; if (typeof c.ativo === "boolean") d.ativo = c.ativo; if (c.papel) d.papel = de(c.papel, ["cliente", "admin"] as const); if (!Object.keys(d).length) throw new Erro("Nada para mudar."); const u = um(await muda("usuarios", { id }, d)); if (d.ativo === false || d.papel) await tira("sessoes", { usuario_id: id }); await registra(e.id, d.ativo === false ? "suspendeu conta" : d.ativo ? "reativou conta" : `papel: ${d.papel}`, u.email); return { ok: true }; },
  async "adm-artigo"(c) { const e = await adm(); const slug = tx(c.slug, 80, "o endereço", 3).toLowerCase(); if (!/^[a-z0-9-]+$/.test(slug)) throw new Erro("O endereço usa só letras sem acento, números e hífen."); if (ARTIGOS.some((a) => a.slug === slug)) throw new Erro("Este endereço já é de um artigo do site."); const d = { slug, titulo: tx(c.titulo, 140, "o título", 3), resumo: tx(c.resumo, 260, "o resumo", 10), tema: tx(c.tema, 40, "o tema", 2), texto: tx(c.texto, 30000, "o texto", 20), publicado: c.publicado === true, atualizado_em: new Date().toISOString() }; const [ja] = await ler("artigos", { slug }, "id"); if (ja && ja.id !== c.id) throw new Erro("Já existe um artigo com este endereço."); const a = c.id ? um(await muda("artigos", { id: uid(c.id) }, d)) : um(await por("artigos", { ...d, autor_id: e.id })); revalidateTag("artigos", { expire: 0 }); await registra(e.id, d.publicado ? "publicou artigo" : "salvou rascunho", slug); return { id: a.id }; },
  async "adm-artigo-tira"(c) { const e = await adm(); const a = um(await tira("artigos", { id: uid(c.id) })); revalidateTag("artigos", { expire: 0 }); await registra(e.id, "apagou artigo", a.slug); return { ok: true }; },
};
export { Recusa };
