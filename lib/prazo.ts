/** Três dias úteis depois do dia em que se soube. Não conta feriado: o texto da tela avisa. */
export function prazoAnpd(q: string) { const d = new Date(q); let n = 0; while (n < 3) { d.setUTCDate(d.getUTCDate() + 1); const s = new Date(+d - 3 * 36e5).getUTCDay(); if (s && s !== 6) n++; } return new Date(new Date(+d - 3 * 36e5).toISOString().slice(0, 10) + "T23:59:59-03:00").toISOString(); }
