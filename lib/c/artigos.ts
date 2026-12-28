export type Artigo = { slug: string; titulo: string; resumo: string; tema: string; foto: string; data: string; texto: string };
/* Texto simples: linha em branco separa parágrafos, "## " abre um título e "- " abre item de lista. */
export const ARTIGOS: Artigo[] = [
  { slug: "tres-dias-uteis", titulo: "Três dias úteis: o prazo que quase ninguém ensaiou", resumo: "O que a Resolução 15/2024 da ANPD pede quando há incidente com dados pessoais.", tema: "Conformidade", foto: "reuniao", data: "2026-12-28",
    texto: `A LGPD dizia que o incidente deveria ser comunicado em prazo razoável. Em abril de 2024, a ANPD trocou o razoável por um número: três dias úteis, contados do momento em que a organização soube que o incidente afetou dados pessoais.

## Quando avisar

Nem todo problema precisa de aviso. Ele é obrigatório quando o incidente pode trazer risco ou dano relevante às pessoas. A resolução ajuda a decidir: conta se há dado sensível, de criança, de idoso, financeiro, de autenticação, protegido por sigilo ou em grande volume.

## O que escrever

- que dados foram afetados e de quem
- quantas pessoas, mesmo que seja estimativa
- que proteção existia
- que risco as pessoas correm
- o que já foi feito e o que será

O que ainda não se sabe pode ser completado depois. Esperar ter todas as respostas é o jeito mais comum de perder o prazo.

## O que preparar antes

Um modelo de comunicado, o nome de quem envia e a lista de quem precisa aprovar. Com isso pronto, três dias bastam. Sem isso, o primeiro dia inteiro vai embora procurando o formulário.

O registro do incidente deve ser guardado por pelo menos cinco anos, inclusive quando a decisão foi não comunicar.` },
  { slug: "frase-senha", titulo: "Por que uma frase vence um símbolo", resumo: "Tamanho pesa mais que complicação, e a conta mostra o motivo.", tema: "Boas práticas", foto: "cadeado", data: "2026-12-28",
    texto: `Durante anos pedimos letra maiúscula, número e símbolo. As pessoas responderam com Senha@123, que cumpre a regra e cai em menos de um segundo.

## A conta

Cada caractere a mais multiplica o trabalho de quem tenta adivinhar. Trocar um a por um arroba quase não muda nada, porque os programas de ataque já fazem essa troca sozinhos. Somar quatro palavras sorteadas muda tudo.

## O que o NIST recomenda hoje

- aceitar senhas longas, com espaços
- comparar com listas de senhas vazadas
- não obrigar troca periódica sem motivo
- não exigir mistura de tipos de caractere

A troca obrigatória a cada 90 dias parece cuidado, mas empurra a pessoa para Janeiro2026, Abril2026, Julho2026.

## Na prática

Use um cofre de senhas e deixe que ele invente todas. Memorize só duas frases: a do cofre e a do computador. O gerador da página de ferramentas sorteia palavras no próprio aparelho, sem mandar nada para fora.` },
  { slug: "comecar-pelo-inventario", titulo: "A planilha que vem antes do antivírus", resumo: "Os CIS Controls começam por uma lista, e há um bom motivo.", tema: "Boas práticas", foto: "servidores", data: "2026-12-28",
    texto: `O primeiro controle do CIS não é firewall. É inventário. O segundo também. Só depois vem o resto.

## O motivo

O servidor esquecido é o que ninguém atualiza. A conta de teste é a que ninguém desativa. Quem ataca procura exatamente essas sobras, porque sabe que ninguém está olhando.

## Uma lista que serve

- nome do sistema e para que serve
- quem responde por ele
- onde fica
- que dados guarda
- se recebe atualização
- o que para se ele parar

Comece com o que você lembra. Depois confira o extrato do cartão da empresa, os domínios registrados e as contas de nuvem: é ali que aparecem os serviços que alguém contratou e esqueceu.

## E depois

Marque o que está exposto à internet. Essa coluna define a ordem de tudo: atualização, segunda etapa, cópia e teste.` },
  { slug: "confianca-zero-sem-comprar-nada", titulo: "Confiança zero sem comprar nada", resumo: "A ideia por trás do termo e três mudanças que cabem em qualquer orçamento.", tema: "Arquitetura", foto: "circuito", data: "2026-12-28",
    texto: `Confiança zero virou nome de produto, mas nasceu como princípio: estar dentro da rede não prova nada. Cada acesso é conferido, com o mínimo de permissão, como se a rede já estivesse comprometida. O documento de referência é o NIST SP 800-207.

## Três mudanças sem custo

- segunda etapa em tudo que tem administrador, inclusive de dentro do escritório
- contas separadas: uma para o trabalho diário, outra para administrar
- acesso por função, com data para acabar

## O que medir

Quantas contas têm permissão de administrador. Quantas não são usadas há 60 dias. Quantos sistemas aceitam entrada só com senha. Esses três números dizem mais sobre a sua situação que qualquer folheto.

## O que evitar

Trocar tudo de uma vez. Escolha o sistema mais sensível, aplique o princípio nele inteiro e use o que aprendeu no próximo.` },
  { slug: "anatomia-de-um-email-falso", titulo: "Anatomia de um e-mail falso", resumo: "Cinco lugares para olhar em dez segundos.", tema: "Pessoas", foto: "celular", data: "2026-12-28",
    texto: `Erro de português deixou de ser pista. As mensagens falsas de hoje são bem escritas. O que ainda entrega o golpe é a estrutura.

## Onde olhar

- o endereço depois do arroba, não o nome que aparece
- a pressa: prazo curto, ameaça ou prêmio
- o pedido fora do caminho normal, como mudar uma conta de pagamento
- o endereço do link, lido da direita para a esquerda
- o anexo que ninguém combinou

## O endereço do link

Em banco.com.br.confirma.top, o dono é confirma.top. O que vem antes é enfeite escolhido por quem montou a página.

## A regra que resolve

Pedido de dinheiro, senha ou dado sensível se confirma por outro canal, com um número que você já tinha. Vale para o chefe, para o banco e para a família.

## Se clicou

Avise na hora. Senha trocada em cinco minutos costuma encerrar o caso. Senha trocada na semana seguinte costuma abrir outro.` },
  { slug: "o-que-corrigir-primeiro", titulo: "Mil falhas na lista: qual corrigir primeiro?", resumo: "Nota alta não basta. O catálogo KEV mostra o que já está sendo usado.", tema: "Vulnerabilidades", foto: "matriz", data: "2026-12-28",
    texto: `Todo ano são publicadas dezenas de milhares de falhas. Nenhuma equipe corrige todas. A pergunta certa não é qual é a pior, e sim qual vai ser usada contra você.

## Três filtros

- está no catálogo KEV? Então já há ataque real com ela
- o sistema está exposto à internet?
- o que ele guarda ou controla?

Falha com nota 9,8 em servidor isolado pode esperar a falha 7,5 no portal que atende clientes.

## O catálogo KEV

É uma lista pública da CISA, agência dos Estados Unidos, com as falhas que têm exploração confirmada. Cada entrada traz um prazo de correção para órgãos federais de lá, que serve como boa referência para qualquer um. A página Falhas em ataque deste site lê esse catálogo.

## A nota CVSS

Ela mede gravidade, não probabilidade. Use a calculadora para entender de onde vem o número e some a ele o contexto da sua rede.` },
];
export const artigoFixo = (s: string) => ARTIGOS.find((a) => a.slug === s);
