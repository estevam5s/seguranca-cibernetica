import type { Metadata } from "next"; import type { ReactNode } from "react"; import { Casca } from "@/components/casca"; import { exige } from "@/lib/exige";
export const metadata: Metadata = { title: { default: "Painel", template: "%s | Painel" }, robots: { index: false } }; export const dynamic = "force-dynamic"; export const maxDuration = 45;
export default async function L({ children }: { children: ReactNode }) { return <Casca eu={await exige(true)}>{children}</Casca>; }
