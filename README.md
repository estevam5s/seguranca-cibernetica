<p align="center"><img src="public/brand/logo.svg" width="72" alt="CyberSec Pro"></p>
<h1 align="center">CyberSec Pro</h1>
<p align="center">Segurança da informação explicada, medida e acompanhada em português.<br><a href="https://seguranca-cibernetica.vercel.app">seguranca-cibernetica.vercel.app</a></p>

Projeto do Laboratório de Transformação Digital (LTD) da Estácio Florianópolis. As pessoas que fizeram estão em [AUTORES.md](AUTORES.md).

## O que tem

| Parte | O que faz |
|---|---|
| Site | Serviços, normas, roteiros de incidente, guias, treinamentos, blog, falhas em ataque (catálogo KEV da CISA) e nove documentos legais |
| Ferramentas | Leitura de site, calculadora CVSS 3.1, força de senha, senha vazada, análise de link, resumo SHA-256 de arquivo e gerador de senha |
| Painel | Sites com nota e histórico, achados, conformidade por norma, incidentes com linha do tempo e prazo da ANPD, pedidos, treinamento, relatórios e conta |
| Equipe (`/admin`) | Pedidos, incidentes, pessoas e convites, artigos, registro de ações e saúde do sistema |

Não há cadastro aberto: toda conta nasce de um convite feito em `/admin/usuarios`. A leitura de site é só observação e recusa endereços de rede interna.

## Rodar

```bash
npm install
cp .env.example .env.local   # preencher; SEM_HTTPS=1 para usar em localhost
npm run dev
```

O banco é PostgreSQL com PostgREST. O arquivo `banco/ciber.sql` cria as tabelas `cs_*` e o papel `ciber_app`, e pode ser rodado de novo sem perder dados. `BANCO_JWT` é um token assinado para esse papel e nunca vai para o navegador.

## Testes

```bash
npm run testes                                          # CVSS, senha, link e trava de rede interna
node testes/fluxo.mjs http://localhost:3000 <convite>   # percorre tudo pela API, só em banco de teste
```

## Onde fica cada coisa

| Pasta | Conteúdo |
|---|---|
| `app/(site)` | Site público |
| `app/painel`, `app/admin` | Painel da pessoa e da equipe |
| `app/api/[acao]` | Entrada única das ações, em `lib/acoes.ts` |
| `lib/c` | Textos: serviços, normas, roteiros, guias, artigos e trilhas |
| `lib/varredura.ts` | Leitura de sites |

Mudou lei, prazo ou norma em `lib/c`: trocar também a fonte. Mudou `lib/legal.ts`: subir a versão, porque o aceite é gravado com ela.

## Segurança

Senhas com scrypt, segunda etapa por aplicativo, sessão em cookie `__Host-` e limite de tentativas no banco. Para avisar uma falha: [`/.well-known/security.txt`](https://seguranca-cibernetica.vercel.app/.well-known/security.txt).

Licença MIT.
