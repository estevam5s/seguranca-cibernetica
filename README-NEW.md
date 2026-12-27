# 🛡️ CyberSec Pro - Plataforma de Cibersegurança

Uma plataforma completa de consultoria em cibersegurança com serviços profissionais de pentests, compliance, análise de normas e recursos educacionais.

## 🚀 Funcionalidades

### 🏠 **Plataforma Principal**
- Landing page profissional com design cyberpunk
- Sistema de navegação responsiva
- Integração completa entre serviços

### 🔬 **Serviços de Segurança**
- **Testes de Penetração**: Análise completa de vulnerabilidades
- **Dashboard Automatizado**: Execução de testes com relatórios
- **Gerador de Orçamentos**: Sistema inteligente de cotação
- **Resposta a Incidentes**: Suporte especializado 24/7

### 📋 **Compliance e Regulamentações**
- **Base de Normas Completa**: 15+ normas atualizadas (LGPD, ISO 27001, NIST, GDPR, PCI DSS)
- **Consulta de Conformidade**: Análise personalizada por setor
- **Recursos Educacionais**: Guias, templates e checklists

### 📰 **Centro de Inteligência**
- **Agregador de Notícias**: Feed atualizado de ameaças cibernéticas
- **Filtros Avançados**: Por categoria, localização e severidade
- **Monitoramento Global**: Brasil e mundial

## 🛠️ Tecnologias

- **Frontend**: Next.js 15.5.2 com App Router
- **Styling**: Tailwind CSS com tema cyberpunk
- **TypeScript**: Tipagem completa e segura
- **Build**: Turbopack para desenvolvimento rápido
- **API**: Rotas RESTful integradas

## 📦 Estrutura do Projeto

```
src/
├── app/                          # App Router do Next.js
│   ├── api/                      # APIs backend
│   │   ├── news/                 # Agregador de notícias
│   │   └── normas/               # Sistema de normas
│   ├── consulta-conformidade/    # Análise de compliance
│   ├── dashboard/                # Testes automatizados
│   ├── news/                     # Centro de notícias
│   ├── normas/                   # Base de regulamentações
│   ├── payment/                  # Sistema de pagamento
│   ├── pentest-request/          # Solicitação de pentest
│   ├── quote/                    # Gerador de orçamentos
│   └── recursos/                 # Recursos educacionais
├── components/                   # Componentes reutilizáveis
│   ├── layout/                   # Layout e navegação
│   ├── sections/                 # Seções da página
│   └── ui/                       # Componentes de interface
├── contexts/                     # Context providers
├── hooks/                        # Custom hooks
├── lib/                          # Utilitários e constantes
└── types/                        # Definições TypeScript
```

## 🚦 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/segurancacibernetica.git
cd segurancacibernetica
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o servidor de desenvolvimento**
```bash
npm run dev
```

4. **Acesse a aplicação**
```
http://localhost:3000
```

### Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento com Turbopack
- `npm run build` - Build de produção
- `npm run start` - Servidor de produção
- `npm run lint` - Análise de código com ESLint

## 📊 Funcionalidades Detalhadas

### 🔍 **Sistema de Normas**
- **15+ Regulamentações**: LGPD, ISO 27001:2022, NIST CSF 2.0, GDPR, PCI DSS v4.0
- **Filtros Inteligentes**: Por categoria, tipo, status e busca textual
- **Informações Completas**: Multas, órgãos reguladores, prazos
- **API RESTful**: Endpoints para integração

### 💼 **Consulta de Conformidade**
- **Análise Personalizada**: Por setor, porte e localização
- **Recomendações Automáticas**: Baseadas no perfil empresarial
- **Estimativas Precisas**: Custos e prazos de implementação
- **Relatórios Exportáveis**: PDF com roadmap detalhado

### 📚 **Recursos Educacionais**
- **8+ Tipos de Conteúdo**: Guias, templates, checklists, vídeos
- **Níveis de Dificuldade**: Iniciante, intermediário, avançado
- **Recursos Gratuitos**: Conteúdo acessível para todos
- **Sistema de Avaliação**: Feedback da comunidade

## 🌐 APIs Disponíveis

### News API (`/api/news`)
```javascript
GET /api/news?category=breach&location=brasil
```

### Normas API (`/api/normas`)
```javascript
GET /api/normas?categoria=lgpd&tipo=obrigatoria
POST /api/normas { normaId: "lgpd", tipoConsulta: "gap-analysis" }
```

## 🎨 Design System

### Cores Principais
- **Primary**: `#10b981` (Green)
- **Secondary**: `#1e293b` (Slate)
- **Accent**: `#06b6d4` (Cyan)
- **Background**: `#0f172a` (Dark Slate)

### Componentes
- **Cards**: Componentes reutilizáveis com hover effects
- **Buttons**: Estados interativos com gradientes
- **Forms**: Inputs customizados com validação
- **Animations**: Efeitos cyberpunk e transições suaves

## 📱 Responsividade

- **Mobile First**: Design otimizado para dispositivos móveis
- **Breakpoints**: sm, md, lg, xl, 2xl
- **Navigation**: Menu hamburger para mobile
- **Touch Friendly**: Elementos otimizados para touch

## 🔒 Segurança

- **TypeScript**: Tipagem estática para prevenir erros
- **ESLint**: Análise estática de código
- **Sanitização**: Inputs protegidos contra XSS
- **CSP**: Content Security Policy implementado

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm i -g vercel
vercel
```

### Docker
```bash
docker build -t cybersec-pro .
docker run -p 3000:3000 cybersec-pro
```

## 📈 Performance

- **Turbopack**: Build system ultra-rápido
- **Code Splitting**: Carregamento otimizado
- **Image Optimization**: Next.js Image component
- **Static Generation**: Páginas estáticas quando possível

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 📞 Contato

- **Website**: [cybersecpro.com](https://cybersecpro.com)
- **Email**: contato@cybersecpro.com
- **LinkedIn**: [CyberSec Pro](https://linkedin.com/company/cybersecpro)

---

<div align="center">
  <p>🛡️ Desenvolvido com segurança em mente</p>
  <p>⚡ Powered by Next.js & TypeScript</p>
</div>
