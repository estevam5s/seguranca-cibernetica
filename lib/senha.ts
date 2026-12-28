/** Avaliação de senha feita no próprio navegador. */
const COMUNS = ["123456", "senha", "password", "qwerty", "abc123", "admin", "brasil", "mudar", "102030", "iloveyou", "flamengo", "corinthians", "deus", "jesus", "familia", "letmein", "welcome", "bemvindo", "teste", "master"];
const SEQ = ["abcdefghijklmnopqrstuvwxyz", "0123456789", "qwertyuiop", "asdfghjkl", "zxcvbnm"];
export function avalia(s: string) {
  const dicas: string[] = []; if (!s) return { bits: 0, nivel: 0, nome: "Vazia", tempo: "", dicas };
  let a = 0; if (/[a-z]/.test(s)) a += 26; if (/[A-Z]/.test(s)) a += 26; if (/\d/.test(s)) a += 10; if (/[^A-Za-z0-9]/.test(s)) a += 33;
  const n = s.toLowerCase().replace(/[@4]/g, "a").replace(/[3]/g, "e").replace(/[1!]/g, "i").replace(/[0]/g, "o").replace(/[5$]/g, "s");
  let uteis = s.length;
  for (const c of COMUNS) if (n.includes(c) || s.toLowerCase().includes(c)) { uteis -= c.length - 1; dicas.push(`Contém "${c}", que está entre as primeiras tentativas de qualquer ataque.`); break; }
  for (const q of SEQ) for (const w of [q, [...q].reverse().join("")]) for (let i = 0; i + 4 <= w.length; i++) if (s.toLowerCase().includes(w.slice(i, i + 4))) { uteis -= 3; dicas.push("Tem uma sequência do teclado ou do alfabeto."); i = 99; }
  if (/(.)\1{2,}/.test(s)) { uteis -= 2; dicas.push("Repete o mesmo caractere várias vezes."); }
  if (/(19|20)\d{2}/.test(s)) { uteis -= 2; dicas.push("Parece ter um ano. Datas são fáceis de adivinhar."); }
  if (s.length < 12) dicas.push("Use pelo menos 12 caracteres. Tamanho vale mais do que símbolos.");
  const bits = Math.max(1, Math.round(Math.max(1, uteis) * Math.log2(a || 1)));
  const seg = Math.pow(2, bits - 1) / 1e10; // dez bilhões de tentativas por segundo, para um resumo rápido vazado
  const tempo = seg < 1 ? "menos de um segundo" : seg < 60 ? "segundos" : seg < 3600 ? "minutos" : seg < 86400 ? "horas" : seg < 2.6e6 ? "dias" : seg < 3.15e7 ? "meses" : seg < 3.15e9 ? "anos" : "séculos";
  const nivel = bits < 35 ? 1 : bits < 55 ? 2 : bits < 75 ? 3 : 4;
  return { bits, nivel, nome: ["", "Fraca", "Razoável", "Boa", "Forte"][nivel], tempo, dicas: [...new Set(dicas)] };
}
const PAL = "abacaxi abelha acorde agulha alicate amora ancora areia arroz aurora avental azeite bambu barco baleia banco bico bigode bilhete bolota bosque botina brisa bule cabana cacto caderno caju camelo caneca canoa capim caracol carvao casaco cebola cenoura chaleira chave cidra cinzel cipo coador cobre coelho colina concha coral corda corvo costela couro cravo cristal cuia dado degrau dente doce duna eclipse ema enxada escada esfera espiga espuma esteira estufa farol fava feijao ferro figo fivela flauta fogao folha forno fronha funil gaita galho garfo gaveta geada gelo girassol goiaba grampo grilo hortela igreja ilha janela jarra jiboia joelho ladeira lagoa lampada lancha lapis lenha lima linho lombo lousa lua macaco madeira malha manga mapa martelo massa melado mesa milho moeda molho morango muda navio neblina ninho novelo oleo onda orvalho osso ovelha padaria palha panela papel pato pedra peixe pena pente pera pilao pinha pipa pires pistache poeira polvo ponte porta pote praia prego quadro queijo quiabo rabanete raiz rampa rede regador relogio remo rio roda romã rosca sabao sacola salsa sapato semente serra sino sofa sombra tabua tambor tapete telha tigela tijolo tinta toalha tomate torre trigo trilho tucano tulipa turbante urso vagalume varanda vassoura vela vento viola xadrez xicara zebra".split(" ");
const sorteia = (n: number) => { const lim = Math.floor(2 ** 32 / n) * n; const b = new Uint32Array(1); do crypto.getRandomValues(b); while (b[0] >= lim); return b[0] % n; };
export const frase = (n = 6) => Array.from({ length: n }, () => PAL[sorteia(PAL.length)]).join("-") + "-" + (10 + sorteia(90));
export const aleatoria = (n = 20) => { const a = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!#$%&*+-=?@_"; return Array.from({ length: n }, () => a[sorteia(a.length)]).join(""); };
export const PALAVRAS = PAL.length;
/** Sinais de link falso. Trabalha só com o texto do endereço, sem abrir nada. */
export function avaliaLink(t: string) {
  let u: URL; const x = t.trim(); try { u = new URL(/^[a-z]+:/i.test(x) ? x : "https://" + x); } catch { return null; }
  const h = u.hostname, s: [boolean, string, number][] = [
    [u.protocol !== "https:", "Não usa conexão cifrada (https).", 2],
    [/^\d+\.\d+\.\d+\.\d+$/.test(h) || h.startsWith("["), "Usa um número de IP no lugar do nome do site.", 3],
    [!!u.username, "Tem um @ antes do endereço verdadeiro. O que vem antes dele é só enfeite.", 4],
    [/(^|\.)xn--/.test(h), "Usa letras de outro alfabeto, que podem imitar as nossas.", 3],
    [h.split(".").length > 4, "Tem subdomínios demais. O dono é quem aparece no fim do nome.", 2],
    [(h.match(/-/g) ?? []).length >= 3, "Tem muitos hifens no nome, comum em cópia de site conhecido.", 1],
    [/^(bit\.ly|tinyurl\.com|t\.co|is\.gd|cutt\.ly|goo\.gl|encurtador\.com\.br|ow\.ly|rebrand\.ly)$/.test(h), "É um encurtador: o destino real está escondido.", 2],
    [/\.(zip|mov|top|xyz|click|cam|icu|gq|tk|ml|cf)$/.test(h), "Usa uma terminação muito comum em golpe.", 2],
    [/(login|entrar|senha|conta|seguranca|verific|atualiz|premio|pix|boleto|rastreio|receita|gov)/i.test(h) && !/\.(gov|jus|leg|mil)\.br$/.test(h), "O nome do site traz uma palavra de urgência ou de órgão público.", 2],
    [!!u.port && !["80", "443"].includes(u.port), "Usa uma porta fora do comum.", 2],
    [x.length > 140, "O endereço é longo demais, o que ajuda a esconder o fim dele.", 1],
    [/\.(exe|scr|bat|apk|msi|js|vbs|iso|lnk)(\?|$)/i.test(u.pathname), "Leva direto a um arquivo que pode instalar programa.", 3]];
  const f = s.filter(([v]) => v); const p = f.reduce((a, b) => a + b[2], 0); const partes = h.split("."); const dono = partes.slice(/\.(com|org|net|gov|edu|jus|leg)\.br$/.test(h) ? -3 : -2).join(".");
  return { host: h, dono, sinais: f.map((q) => q[1]), nivel: p >= 4 ? 3 : p >= 2 ? 2 : 1 };
}
