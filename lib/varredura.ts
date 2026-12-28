import "server-only";
import { promises as dns } from "node:dns";
import http from "node:http"; import https from "node:https";
import { isIP } from "node:net"; import type { TLSSocket } from "node:tls";
import type { Item, Leitura } from "./tipos";
/**
 * Leitura passiva de um site: uma visita comum à página inicial, o certificado e registros públicos do DNS.
 * Não testa senha, não procura falha explorável e não envia nada ao site.
 * Toda conexão sai pelo IP já conferido, para um endereço não levar o servidor até a rede interna.
 */
export class Recusa extends Error {}
export function limpaDominio(v: unknown) {
  let s = String(v ?? "").trim().toLowerCase().replace(/^https?:\/\//, "").split(/[/?#]/)[0].replace(/\.$/, "");
  try { s = new URL("https://" + s).hostname; } catch { throw new Recusa("Escreva só o domínio, como exemplo.com.br."); }
  if (s.length > 253 || isIP(s) || !/^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/.test(s) || /\.(local|localhost|internal|test|lan|home|arpa|invalid|onion)$/.test(s)) throw new Recusa("Escreva um domínio público, como exemplo.com.br.");
  return s;
}
export function ipInterno(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b, c] = ip.split(".").map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b < 128) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b < 32) || (a === 192 && b === 168) || (a === 192 && b === 0 && (c === 0 || c === 2)) || (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) || (a === 203 && b === 0 && c === 113);
  }
  // Em IPv6 só passa o espaço público (2000::/3), sem túneis que escondem um IPv4 dentro.
  const x = ip.toLowerCase(); return !/^[23]/.test(x) || /^(2001:0?0?0?0?:|2001:db8|2002:)/.test(x);
}
async function resolve(h: string) {
  const l = await dns.lookup(h, { all: true, verbatim: true }).catch(() => []);
  if (!l.length) throw new Recusa("Este domínio não tem endereço no DNS.");
  if (l.some((x) => ipInterno(x.address))) throw new Recusa("Este domínio aponta para uma rede interna e não pode ser lido.");
  return l.find((x) => x.family === 4) ?? l[0];
}
type Resp = { status: number; h: http.IncomingHttpHeaders; corpo: string; tls?: { versao: string; expira: string; emissor: string; valido: boolean; erro?: string }; ip: string; ms: number };
async function pede(u: URL): Promise<Resp> {
  if (u.protocol !== "https:" && u.protocol !== "http:") throw new Recusa("Endereço recusado.");
  if (u.port && !["80", "443"].includes(u.port)) throw new Recusa("O site desvia para uma porta fora do comum.");
  limpaDominio(u.hostname); const end = await resolve(u.hostname); const seg = u.protocol === "https:"; const t0 = Date.now();
  return new Promise((ok, erro) => {
    const prazo = setTimeout(() => r.destroy(new Error("tempo")), 8000);
    const r = (seg ? https : http).request(u, {
      method: "GET", agent: false, ...(seg ? { rejectUnauthorized: false, servername: u.hostname } : {}),
      lookup: ((_: string, o: { all?: boolean }, cb: (...a: unknown[]) => void) => (o?.all ? cb(null, [end]) : cb(null, end.address, end.family))) as never,
      headers: { "user-agent": "Mozilla/5.0 (compatible; VerificadorCyberSecPro/3.0)", accept: "text/html,*/*;q=0.5", "accept-encoding": "identity" },
    }, (res) => {
      let tls: Resp["tls"];
      if (seg) { const s = res.socket as TLSSocket, c = s.getPeerCertificate(); const um = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v); tls = { versao: s.getProtocol() ?? "", expira: c?.valid_to ? new Date(c.valid_to).toISOString() : "", emissor: um(c?.issuer?.O) ?? um(c?.issuer?.CN) ?? "", valido: s.authorized, erro: s.authorizationError ? String(s.authorizationError) : undefined }; }
      let corpo = ""; const fim = () => { clearTimeout(prazo); ok({ status: res.statusCode ?? 0, h: res.headers, corpo, tls, ip: end.address, ms: Date.now() - t0 }); };
      res.setEncoding("utf8"); res.on("data", (d: string) => { corpo += d; if (corpo.length > 2e5) { res.destroy(); fim(); } }); res.on("end", fim); res.on("error", fim);
    });
    r.on("error", (e) => { clearTimeout(prazo); erro(e); }); r.end();
  });
}
async function segue(u: URL) { let r = await pede(u); for (let i = 0; i < 4 && r.status >= 300 && r.status < 400 && r.h.location; i++) { u = new URL(r.h.location, u); r = await pede(u); } return { u, r }; }
const txt = async (n: string) => (await dns.resolveTxt(n).catch(() => [])).map((x) => x.join(""));

export async function varre(dominio: string): Promise<Leitura> {
  const base = await segue(new URL(`https://${dominio}/`)).catch((e) => { if (e instanceof Recusa) throw e; return null; });
  const claro = await pede(new URL(`http://${dominio}/`)).catch(() => null);
  if (!base && !claro) throw new Recusa("O site não respondeu. Confira o endereço ou tente de novo em alguns minutos.");
  // O registro de e-mail fica no domínio principal, não no www.
  const raiz = dominio.replace(/^www\./, ""), p2 = raiz.split("."); const org = p2.slice(/^(com|org|net|gov|edu|jus|leg|mil|co|ac)$/.test(p2.at(-2) ?? "") ? -3 : -2).join("."); const sub = org !== raiz;
  const [t, dmx, mx, caa, st] = await Promise.all([txt(raiz), txt("_dmarc." + raiz), dns.resolveMx(raiz).catch(() => []), dns.resolveCaa(raiz).catch(() => []), base ? pede(new URL("/.well-known/security.txt", base.u)).catch(() => null) : null]);
  // Sem regra própria, o subdomínio herda o DMARC do domínio principal.
  const dm = dmx.length || !sub ? dmx : await txt("_dmarc." + org);
  const it: Item[] = []; const p = (i: Item) => it.push(i); const H = (n: string) => String(base?.r.h[n] ?? "");
  const c = base?.r.tls, dias = c?.expira ? Math.floor((+new Date(c.expira) - Date.now()) / 864e5) : 0;
  const G1 = "Conexão", G2 = "Navegador", G3 = "E-mail", G4 = "Exposição";
  p(base ? { id: "https", grupo: G1, titulo: "Responde por HTTPS", estado: "bom", detalhe: "A página inicial abre com conexão cifrada.", peso: 15 } : { id: "https", grupo: G1, titulo: "Responde por HTTPS", estado: "falha", detalhe: "A conexão cifrada não abriu.", correcao: "Instale um certificado. O Let's Encrypt emite de graça e renova sozinho.", peso: 15, sev: "critica" });
  if (c) {
    p(c.valido ? { id: "cert", grupo: G1, titulo: "Certificado confiável", estado: "bom", detalhe: `Emitido por ${c.emissor || "autoridade reconhecida"}.`, peso: 12 } : { id: "cert", grupo: G1, titulo: "Certificado confiável", estado: "falha", detalhe: `O navegador recusaria este certificado (${c.erro ?? "motivo não informado"}).`, correcao: "Emita um certificado que cubra este nome e instale também a cadeia intermediária.", peso: 12, sev: "alta" });
    p({ id: "validade", grupo: G1, titulo: "Validade do certificado", estado: dias < 0 ? "falha" : dias < 15 ? "atencao" : "bom", detalhe: dias < 0 ? "O certificado está vencido." : `Vence em ${dias} dia${dias === 1 ? "" : "s"}.`, correcao: "Renove agora e deixe a renovação automática ligada.", peso: 6, sev: dias < 0 ? "alta" : "media" });
    const novo = /1\.[23]/.test(c.versao); p({ id: "tls", grupo: G1, titulo: "Versão do TLS", estado: novo ? "bom" : "falha", detalhe: `Negociou ${c.versao || "versão desconhecida"}.`, correcao: "Desligue TLS 1.0 e 1.1 no servidor e aceite só 1.2 e 1.3.", peso: 6, sev: "alta" });
  }
  const loc = String(claro?.h.location ?? ""); const desvia = !!claro && claro.status >= 300 && claro.status < 400 && /^https:/i.test(loc);
  p({ id: "redir", grupo: G1, titulo: "HTTP leva para HTTPS", estado: !claro ? "info" : desvia ? "bom" : "falha", detalhe: !claro ? "A porta 80 não responde, então não há o que desviar." : desvia ? "Quem digita sem o https é levado para a conexão cifrada." : "O site também abre sem cifra.", correcao: "Configure um redirecionamento 301 de http para https.", peso: claro ? 8 : 0, sev: "media" });
  if (base) {
    const hs = H("strict-transport-security"), idade = Number(/max-age=(\d+)/i.exec(hs)?.[1] ?? 0);
    p({ id: "hsts", grupo: G1, titulo: "HSTS", estado: idade >= 15552000 ? "bom" : idade ? "atencao" : "falha", detalhe: idade ? `O navegador guarda a regra por ${Math.round(idade / 86400)} dias.` : "O navegador não é avisado para usar sempre HTTPS.", correcao: "Envie Strict-Transport-Security: max-age=31536000; includeSubDomains.", peso: 8, sev: "media" });
    const csp = H("content-security-policy"); const fraca = /unsafe-eval|script-src[^;]*\s\*(\s|;|$)|default-src[^;]*\s\*(\s|;|$)/i.test(csp);
    p({ id: "csp", grupo: G2, titulo: "Política de conteúdo (CSP)", estado: !csp ? "falha" : fraca ? "atencao" : "bom", detalhe: !csp ? "Nada limita de onde a página pode carregar scripts." : fraca ? "Existe, mas libera origens ou funções demais." : "A página diz de onde pode carregar cada coisa.", correcao: "Comece com Content-Security-Policy-Report-Only, veja o que quebra e depois ative.", peso: 10, sev: "media" });
    const quadro = !!H("x-frame-options") || /frame-ancestors/i.test(csp);
    p({ id: "quadro", grupo: G2, titulo: "Proteção contra moldura", estado: quadro ? "bom" : "falha", detalhe: quadro ? "Outro site não consegue abrir esta página dentro dele." : "Outro site pode abrir esta página dentro dele e enganar o clique.", correcao: "Envie X-Frame-Options: DENY ou frame-ancestors 'none' na CSP.", peso: 6, sev: "media" });
    const ns = /nosniff/i.test(H("x-content-type-options")); p({ id: "nosniff", grupo: G2, titulo: "Tipo de arquivo respeitado", estado: ns ? "bom" : "falha", detalhe: ns ? "O navegador não tenta adivinhar o tipo dos arquivos." : "O navegador pode tratar um arquivo comum como script.", correcao: "Envie X-Content-Type-Options: nosniff.", peso: 5, sev: "baixa" });
    const rf = H("referrer-policy"); p({ id: "referrer", grupo: G2, titulo: "Endereço de origem", estado: rf ? "bom" : "atencao", detalhe: rf ? `Política: ${rf.slice(0, 60)}.` : "O site não diz quanto do endereço pode ir para outros sites.", correcao: "Envie Referrer-Policy: strict-origin-when-cross-origin.", peso: 3, sev: "baixa" });
    const pp = H("permissions-policy"); p({ id: "permissoes", grupo: G2, titulo: "Câmera, microfone e localização", estado: pp ? "bom" : "atencao", detalhe: pp ? "O site limita os recursos do aparelho." : "Nenhum limite declarado para recursos do aparelho.", correcao: "Envie Permissions-Policy: camera=(), microphone=(), geolocation=().", peso: 3, sev: "baixa" });
    const ck = base.r.h["set-cookie"] ?? []; const soltos = ck.filter((x) => !/;\s*secure/i.test(x) || !/;\s*samesite/i.test(x)).length;
    p({ id: "cookies", grupo: G2, titulo: "Cookies da página inicial", estado: !ck.length ? "info" : soltos ? "atencao" : "bom", detalhe: !ck.length ? "Nenhum cookie na primeira visita." : soltos ? `${soltos} de ${ck.length} sem Secure ou SameSite.` : "Todos com Secure e SameSite.", correcao: "Marque os cookies com Secure, SameSite e, nos de sessão, HttpOnly.", peso: ck.length ? 4 : 0, sev: "media" });
    const misto = base.u.protocol === "https:" ? (base.r.corpo.match(/<(?:script|link|iframe|img)[^>]+(?:src|href)=["']http:\/\//gi) ?? []).length : 0;
    p({ id: "misto", grupo: G4, titulo: "Conteúdo sem cifra", estado: misto ? "atencao" : "bom", detalhe: misto ? `${misto} recurso(s) da página ainda usam http.` : "Nenhum recurso da página inicial usa http.", correcao: "Troque os endereços http por https no código da página.", peso: 4, sev: "media" });
    const sv = [H("server"), H("x-powered-by")].filter(Boolean).join(", "); const ver = /\d+\.\d+/.test(sv);
    p({ id: "versao", grupo: G4, titulo: "Versão do servidor à vista", estado: ver ? "atencao" : "bom", detalhe: ver ? `O site anuncia: ${sv.slice(0, 80)}.` : "O site não anuncia números de versão.", correcao: "Esconda a versão (server_tokens off no Nginx, ServerTokens Prod no Apache) e retire X-Powered-By.", peso: 4, sev: "baixa" });
    const temSt = !!st && st.status === 200 && /contact:/i.test(st.corpo); p({ id: "security-txt", grupo: G4, titulo: "Canal para avisar falhas", estado: temSt ? "bom" : "atencao", detalhe: temSt ? "Existe o arquivo security.txt." : "Quem achar uma falha não sabe a quem avisar.", correcao: "Publique /.well-known/security.txt com Contact e Expires (RFC 9116).", peso: 2, sev: "baixa" });
  }
  const spf = t.filter((x) => /^v=spf1/i.test(x)); const dmarc = dm.find((x) => /^v=dmarc1/i.test(x)); const pol = /;\s*p=(\w+)/i.exec(dmarc ?? "")?.[1]?.toLowerCase();
  if (sub && !spf.length && !mx.length) p({ id: "spf", grupo: G3, titulo: "SPF", estado: "info", detalhe: "Este subdomínio não recebe e-mail. O que vale é o registro do domínio principal.", peso: 0 });
  else p({ id: "spf", grupo: G3, titulo: "SPF", estado: spf.length > 1 ? "falha" : !spf.length ? "falha" : /[~-]all/i.test(spf[0]) ? "bom" : "atencao", detalhe: spf.length > 1 ? "Há mais de um registro SPF, o que anula os dois." : !spf.length ? "Ninguém sabe quais servidores podem enviar em nome do domínio." : /[~-]all/i.test(spf[0]) ? "O domínio lista quem pode enviar em nome dele." : "O registro existe, mas não recusa os outros servidores.", correcao: mx.length ? "Publique um único TXT começando com v=spf1, com seus serviços de e-mail e -all no fim." : "Se o domínio não envia e-mail, publique v=spf1 -all.", peso: 7, sev: "media" });
  p({ id: "dmarc", grupo: G3, titulo: "DMARC", estado: !dmarc ? "falha" : pol === "none" ? "atencao" : "bom", detalhe: !dmarc ? "Sem regra para e-mail falso em nome do domínio." : pol === "none" ? "Só observa: e-mail falso ainda é entregue." : `E-mail falso é tratado como ${pol === "reject" ? "recusado" : "suspeito"}.`, correcao: "Publique _dmarc com p=none para observar, depois passe para quarantine e reject.", peso: 8, sev: "media" });
  p({ id: "caa", grupo: G1, titulo: "Quem pode emitir certificado (CAA)", estado: caa.length ? "bom" : "atencao", detalhe: caa.length ? "O domínio limita as autoridades certificadoras." : "Qualquer autoridade pode emitir certificado para o domínio.", correcao: "Publique um registro CAA com a autoridade que você usa.", peso: 2, sev: "baixa" });
  const tot = it.reduce((s, x) => s + x.peso, 0), g = it.reduce((s, x) => s + x.peso * (x.estado === "bom" ? 1 : x.estado === "atencao" ? 0.4 : 0), 0);
  return { nota: tot ? Math.round((g / tot) * 100) : 0, itens: it, dados: { ip: base?.r.ip ?? claro?.ip, endereco: base?.u.origin, tls: c?.versao, expira: c?.expira, emissor: c?.emissor, servidor: H("server").slice(0, 60) || undefined, tempo: base?.r.ms } };
}
