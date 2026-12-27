# 🚀 Instruções para Colocar no GitHub

## ✅ Status Atual
- ✅ Projeto funcionando (localhost:3003)
- ✅ Git inicializado e commitado
- ✅ Todos os arquivos prontos

## 📋 Próximos Passos

### 1. Criar Repositório no GitHub
1. Acesse [github.com](https://github.com)
2. Clique em "New Repository" ou "+"
3. Nome sugerido: `plataforma-ciberseguranca`
4. Deixe como **Público** se quiser mostrar
5. **NÃO marque** "Initialize with README" (já temos um)
6. Clique em "Create Repository"

### 2. Conectar o Repositório Local
Execute estes comandos no terminal do VS Code:

```bash
# Substitua [SEU_USUARIO] pelo seu usuário do GitHub
git remote add origin https://github.com/[SEU_USUARIO]/plataforma-ciberseguranca.git

# Renomear branch para main (padrão atual do GitHub)
git branch -M main

# Enviar código para GitHub
git push -u origin main
```

### 3. Configurar Deploy Automático (Opcional)

#### Opção A: Vercel (Recomendado)
1. Acesse [vercel.com](https://vercel.com)
2. Conecte com sua conta GitHub
3. Selecione o repositório
4. Deploy automático!
5. URL: `https://[nome-do-projeto].vercel.app`

#### Opção B: Netlify
1. Acesse [netlify.com](https://netlify.com)
2. "New site from Git"
3. Conecte GitHub e selecione repositório
4. Build command: `npm run build`
5. Publish directory: `.next`

### 4. Comandos Úteis

```bash
# Ver status do repositório
git status

# Fazer novos commits
git add .
git commit -m "Sua mensagem"
git push

# Ver repositórios remotos
git remote -v

# Ver logs de commits
git log --oneline
```

## 🌐 Após o Deploy

### URLs de Acesso
- **Local:** http://localhost:3003
- **Vercel:** https://[seu-projeto].vercel.app
- **GitHub:** https://github.com/[seu-usuario]/plataforma-ciberseguranca

### Próximas Melhorias Sugeridas
1. **Backend**: Integrar com API de contato real
2. **CMS**: Adicionar painel administrativo
3. **Blog**: Seção de artigos sobre cibersegurança
4. **Certificados**: Exibir certificações em tempo real
5. **Analytics**: Google Analytics/Hotjar

## 🛠️ Troubleshooting

### Problema: Git push negado
```bash
git config --global user.email "seu@email.com"
git config --global user.name "Seu Nome"
```

### Problema: Porta em uso
```bash
# Matar processo na porta 3000
npx kill-port 3000
# Ou usar porta alternativa
npm run dev -- -p 3001
```

### Problema: Build falhando
```bash
# Limpar cache
rm -rf .next node_modules
npm install
npm run build
```

## 📞 Suporte

Se houver problemas:
1. Verifique se o servidor está rodando (`npm run dev`)
2. Verifique se o Git está configurado corretamente
3. Confirme que o repositório GitHub foi criado
4. Execute `git status` para verificar pending changes

---

**Projeto pronto para produção! 🚀**
