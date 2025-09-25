# SANSSES — Assessoria de Corrida

## Estrutura
- index.html
- css/estilo.css
- js/script.js
- manifest.json
- service-worker.js
- assets/images (placeholders)
- assets/svgs

## Deploy
- Hospedar no Netlify/Vercel/Cloudflare Pages
- Ativar HTTPS obrigatório
- Configurar headers de segurança (CSP, HSTS, X-Frame-Options)

## Comandos úteis
1. Instalar dependências (se necessário): `npm install`
2. Rodar localmente: `npx serve .`
3. Testar PWA: abrir no Chrome DevTools > Lighthouse
4. Gerar build otimizada: `npm run build` (se usar bundler)
5. Subir para Vercel: `vercel --prod`
