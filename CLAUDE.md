# Bigode's — cardápio online

## Regras do projeto (do usuário)
- **Não publicar no Netlify até 21/01/2027.** O plano gratuito tem 300 créditos por ciclo (21/12–20/01); cada publicação custa 15 créditos e os créditos estavam em ~75% em 23/12. Se acabar, o site fica fora do ar até o próximo ciclo. Alterações: commit no GitHub + cópia no Google Drive, publicar só quando o usuário pedir (em lote).
- Cada nova versão do site é salva no Google Drive, pasta do projeto id `1SyUvvuzJJJ85LyKXwB8YCg2KxwbgwrKP` (index_vN.html).

## Onde fica cada coisa
- Site: https://bigodes-cardapio.netlify.app (Netlify siteId 961ad114-cf09-4cba-9fe3-be70d0d938c2). Publicação manual: Composio NETLIFY_MCP_NETLIFY_DEPLOY_SERVICES_UPDATER (deploy-site) → comando npx, rodado numa pasta com index.html, manifest.webmanifest, sw.js e os 3 PNG, com NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt. O token do comando expira: pegar um novo a cada publicação.
- Estatística de pedidos: planilha "Bigode's — Pedidos (estatística)" id `1Fc9J28D-dH3p0Y6ydSQxdObH92-VRCbOY1rK4Q71r8I`; o site grava via Google Apps Script (`apps-script/Code.gs`, URL em ORDER_LOG_URL no index.html).
- WhatsApp dos pedidos: WHATSAPP_NUMBER no index.html.
