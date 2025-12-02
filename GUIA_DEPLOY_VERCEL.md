# 🚀 Guia Completo de Deploy na Vercel - DoubleDev

Este guia detalha como hospedar o site da DoubleDev na Vercel e configurar o domínio personalizado www.doubledev.com.br.

## 📋 Pré-requisitos

- Conta no GitHub
- Conta na Vercel (gratuita)
- Domínio doubledev.com.br registrado
- Acesso ao painel de controle do domínio

## 🔧 Passo 1: Preparação do Repositório

### 1.1 Criar Repositório no GitHub

1. Acesse [GitHub](https://github.com) e faça login
2. Clique em "New repository"
3. Nome: `doubledev-website`
4. Descrição: `Site oficial da DoubleDev - Soluções em Tecnologia`
5. Marque como "Public" ou "Private" (sua escolha)
6. Clique em "Create repository"

### 1.2 Fazer Upload dos Arquivos

```bash
# No terminal, dentro da pasta do projeto
cd /home/ubuntu/doubledev-website/frontend

# Inicializar git (se ainda não foi feito)
git init

# Adicionar remote do GitHub
git remote add origin https://github.com/SEU_USUARIO/doubledev-website.git

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "Initial commit - DoubleDev website"

# Enviar para o GitHub
git push -u origin main
```

## 🌐 Passo 2: Deploy na Vercel

### 2.1 Conectar GitHub à Vercel

1. Acesse [Vercel](https://vercel.com) e faça login
2. Clique em "New Project"
3. Conecte sua conta do GitHub se ainda não conectou
4. Selecione o repositório `doubledev-website`
5. Clique em "Import"

### 2.2 Configurar o Projeto

1. **Framework Preset**: Next.js (detectado automaticamente)
2. **Root Directory**: `./` (raiz do projeto)
3. **Build Command**: `npm run build` (padrão)
4. **Output Directory**: `.next` (padrão)
5. **Install Command**: `npm install` (padrão)

### 2.3 Variáveis de Ambiente (se necessário)

Se você tiver variáveis de ambiente, adicione em "Environment Variables":

```
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://seu-dominio.com.br/api
```

### 2.4 Deploy

1. Clique em "Deploy"
2. Aguarde o build completar (2-5 minutos)
3. Seu site estará disponível em: `https://doubledev-website-xxx.vercel.app`

## 🔗 Passo 3: Configurar Domínio Personalizado

### 3.1 Adicionar Domínio na Vercel

1. No dashboard da Vercel, clique no seu projeto
2. Vá para a aba "Settings"
3. Clique em "Domains" no menu lateral
4. Clique em "Add Domain"
5. Digite: `www.doubledev.com.br`
6. Clique em "Add"

### 3.2 Configurar DNS

A Vercel fornecerá instruções específicas. Geralmente você precisa:

#### Opção A: CNAME (Recomendado)
No painel do seu provedor de domínio, adicione:

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600 (ou automático)
```

#### Opção B: A Record
Se não puder usar CNAME:

```
Type: A
Name: www
Value: 76.76.19.61
TTL: 3600
```

### 3.3 Configurar Redirecionamento (Opcional)

Para redirecionar `doubledev.com.br` para `www.doubledev.com.br`:

1. Adicione também o domínio sem www: `doubledev.com.br`
2. Configure um A Record apontando para o mesmo IP
3. A Vercel automaticamente redirecionará para www

## ⚙️ Passo 4: Configurações Avançadas

### 4.1 Certificado SSL

- A Vercel automaticamente provisiona certificados SSL gratuitos
- Aguarde alguns minutos após configurar o DNS
- Verifique se o site carrega com `https://`

### 4.2 Configurar next.config.js (se necessário)

Crie o arquivo `next.config.js` na raiz do projeto:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    unoptimized: true
  },
  trailingSlash: true,
  output: 'export' // Se quiser export estático
}

module.exports = nextConfig
```

### 4.3 Configurar Redirects

Para redirects personalizados, adicione no `next.config.js`:

```javascript
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/contato',
        destination: '/#contact',
        permanent: true,
      },
    ]
  },
}
```

## 🔄 Passo 5: Atualizações Automáticas

### 5.1 Deploy Automático

- Toda vez que você fizer push para o branch `main`, a Vercel fará deploy automaticamente
- Você receberá notificações por email sobre o status do deploy

### 5.2 Preview Deployments

- Branches e Pull Requests geram URLs de preview automaticamente
- Útil para testar mudanças antes de ir para produção

## 📊 Passo 6: Monitoramento e Analytics

### 6.1 Vercel Analytics

1. No dashboard do projeto, vá para "Analytics"
2. Ative o Vercel Analytics (gratuito para uso básico)
3. Veja métricas de performance e visitantes

### 6.2 Google Analytics (Opcional)

Adicione o Google Analytics no `src/app/layout.tsx`:

```typescript
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <GoogleAnalytics gaId="GA_MEASUREMENT_ID" />
      </body>
    </html>
  )
}
```

## 🛠️ Passo 7: Otimizações de Performance

### 7.1 Compressão de Imagens

As imagens já estão otimizadas, mas você pode:

1. Usar o componente `Image` do Next.js
2. Configurar domínios externos no `next.config.js`
3. Usar formatos WebP quando possível

### 7.2 Cache Headers

A Vercel configura automaticamente headers de cache otimizados.

## 🔧 Passo 8: Configurações de Segurança

### 8.1 Headers de Segurança

Adicione no `next.config.js`:

```javascript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}
```

## 📱 Passo 9: Testes Finais

### 9.1 Checklist de Verificação

- [ ] Site carrega em `https://www.doubledev.com.br`
- [ ] Certificado SSL ativo (cadeado verde)
- [ ] Todas as seções funcionando
- [ ] Formulário de contato operacional
- [ ] Botão WhatsApp funcionando
- [ ] Site responsivo (mobile/desktop)
- [ ] Velocidade de carregamento boa
- [ ] SEO básico configurado

### 9.2 Ferramentas de Teste

- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [SSL Labs](https://www.ssllabs.com/ssltest/)

## 🚨 Solução de Problemas Comuns

### DNS não Propagou
- Aguarde até 48h para propagação completa
- Use [DNS Checker](https://dnschecker.org/) para verificar

### Erro de Build
- Verifique logs no dashboard da Vercel
- Teste build local: `npm run build`
- Verifique dependências no `package.json`

### Domínio não Funciona
- Verifique configuração DNS
- Confirme se o domínio está ativo
- Contate suporte da Vercel se necessário

## 📞 Suporte

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Suporte Vercel**: https://vercel.com/support

## 🎉 Conclusão

Após seguir todos os passos, seu site estará:

✅ Hospedado na Vercel com performance otimizada
✅ Acessível via www.doubledev.com.br
✅ Com certificado SSL ativo
✅ Deploy automático configurado
✅ Monitoramento ativo

**Tempo estimado total**: 30-60 minutos (+ tempo de propagação DNS)

---

*Desenvolvido por DoubleDev - Soluções em Tecnologia*

