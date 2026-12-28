import { NextResponse, type NextRequest } from "next/server";
/** Só encurta o caminho de quem não tem cookie. Quem confere a sessão de verdade é cada tela e cada ação. */
export function proxy(r: NextRequest) { if (r.cookies.has("__Host-cs") || r.cookies.has("cs")) return; const u = r.nextUrl.clone(); u.pathname = "/entrar"; u.search = "?volta=" + encodeURIComponent(r.nextUrl.pathname); return NextResponse.redirect(u); }
export const config = { matcher: ["/painel/:path*", "/admin/:path*"] };
