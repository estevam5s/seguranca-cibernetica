import type { Metadata } from "next"; import { Convite } from "@/components/conta"; import { Quadro } from "@/components/quadro";
export const metadata: Metadata = { title: "Criar senha", robots: { index: false }, referrer: "no-referrer" };
export default function P() { return <Quadro t="Defina a sua senha" p="O convite vale por três dias e só pode ser usado uma vez." frase="Bem-vindo ao painel" texto="Depois de entrar, ligue a segunda etapa em Conta. Leva um minuto e barra a maioria das invasões de conta."><Convite /></Quadro>; }
