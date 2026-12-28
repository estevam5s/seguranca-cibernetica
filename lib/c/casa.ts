export const casa = { nome: "CyberSec Pro", url: process.env.NEXT_PUBLIC_SITE || "https://seguranca-cibernetica.vercel.app", email: "contato@estevamsouza.com.br", cidade: "Florianópolis, SC",
  frase: "Segurança da informação explicada, medida e acompanhada em português." };
export const menu: { n: string; h?: string; s?: [string, string, string][] }[] = [
  { n: "Início", h: "/" }, { n: "Sobre", h: "/sobre" },
  { n: "Serviços", h: "/servicos", s: [["/servicos", "Todos os serviços", "Sete frentes de trabalho"], ["/pentest-request", "Pedir teste de invasão", "Escopo, janela e autorização"], ["/quote", "Pedir orçamento", "Monte o escopo em quatro passos"], ["/resposta-a-incidentes", "Resposta a incidentes", "O que fazer agora, por tipo"], ["/contratacao", "Como contratar", "Do pedido ao relatório"], ["/report", "Relatório de exemplo", "Como a entrega é escrita"]] },
  { n: "Conformidade", h: "/normas", s: [["/normas", "Normas e leis", "LGPD, ISO 27001, NIST e outras"], ["/consulta-conformidade", "O que vale para mim?", "Oito perguntas, uma lista"]] },
  { n: "Aprender", h: "/recursos", s: [["/recursos", "Guias práticos", "Listas para usar hoje"], ["/treinamentos", "Treinamentos", "Quatro trilhas com teste"], ["/blog", "Blog", "Textos curtos, com fonte"], ["/news", "Falhas em ataque", "Catálogo da CISA, ao vivo"], ["/perguntas", "Perguntas", "Respostas diretas"]] },
  { n: "Ferramentas", h: "/ferramentas" }, { n: "Contato", h: "/contato" },
];
export const equipe = [
  { nome: "Vagner Cordeiro", papel: "Professor, criador do projeto", foto: "/equipe/vagner.jpg", git: "https://github.com/cordeirotelecom" },
  { nome: "Estevam Souza", papel: "Desenvolvimento e versão atual", foto: "/equipe/estevam.jpg", git: "https://github.com/estevam5s" },
];
export const perguntas: [string, string][] = [
  ["O CyberSec Pro é uma empresa?", "Não. É um projeto do Laboratório de Transformação Digital (LTD) da Estácio, em Florianópolis. Os pedidos enviados por aqui são lidos pela equipe do projeto, que responde se e como pode ajudar."],
  ["O verificador de sites ataca o meu site?", "Não. Ele abre a página inicial como um navegador comum, lê os cabeçalhos, o certificado e os registros públicos do DNS. Não testa senha, não procura falha explorável e não envia nada ao site."],
  ["Posso pedir um teste de invasão de qualquer sistema?", "Só do que é seu ou do que você tem autorização por escrito para testar. Invadir dispositivo alheio sem autorização é crime no Brasil, previsto no artigo 154-A do Código Penal."],
  ["A minha senha é enviada quando eu testo a força dela?", "Não. A conta é feita no seu navegador. Na busca por vazamentos, só saem do aparelho os cinco primeiros caracteres de um resumo da senha, que não permitem descobrir qual é ela."],
  ["Como crio uma conta?", "As contas são por convite. Envie um pedido em Contato ou em Orçamento e a equipe manda o link para você definir a senha. Sem conta, dá para usar todas as ferramentas e acompanhar pedidos pelo protocolo."],
  ["Quanto custa?", "Não há preço de tabela, porque o trabalho depende do tamanho do que será avaliado. O pedido de orçamento é gratuito e nada é cobrado pelo site."],
  ["O resultado da autoavaliação vale como certificado?", "Não. Ela mostra onde você está e o que falta. Certificação ISO 27001 só é emitida por organismo acreditado, depois de auditoria."],
  ["Tive um vazamento agora. O que faço primeiro?", "Isole o que foi afetado sem desligar, anote os horários e guarde os registros. Depois siga o roteiro do seu caso em Resposta a incidentes. Se houver dados pessoais, o prazo para avisar a ANPD é de três dias úteis."],
];
