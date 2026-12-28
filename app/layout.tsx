import type { Metadata, Viewport } from "next"; import type { ReactNode } from "react";
import "./base.css"; import { casa } from "@/lib/c/casa";
export const metadata: Metadata = { metadataBase: new URL(casa.url), title: { default: "CyberSec Pro: segurança da informação em português", template: "%s | CyberSec Pro" }, description: "Verificador de sites, normas explicadas, roteiros de incidente, treinamentos e painel de acompanhamento. Projeto do LTD da Estácio Florianópolis.", openGraph: { type: "website", locale: "pt_BR", siteName: casa.nome }, twitter: { card: "summary_large_image" } };
export const viewport: Viewport = { themeColor: "#0F2453", width: "device-width", initialScale: 1 };
export default function R({ children }: { children: ReactNode }) { return <html lang="pt-BR"><body>{children}</body></html>; }
