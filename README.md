# Studio Dmiles Hair — site

Site estático (HTML + CSS + JS), sem build e sem dependências. Funciona direto no Cloudflare Pages.

## 1. Antes de publicar (obrigatório)

1. Troque `www.SEUDOMINIO.com.br` pelo domínio real em `index.html`, `robots.txt` e `sitemap.xml`:
   - Mac/Linux: `grep -rl SEUDOMINIO . | xargs sed -i 's/www.SEUDOMINIO.com.br/www.dmileshair.com.br/g'`
   - Windows: use "Localizar e substituir" no VS Code (Ctrl+Shift+H).
2. Em `index.html`, procure `CNPJ: [preencher]` (Política de Privacidade) e coloque o CNPJ do studio.
3. Confira com o cliente os itens da seção "Cuidados legais" abaixo.

## 2. GitHub

```bash
git init
git add .
git commit -m "Site Studio Dmiles Hair"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/dmiles-hair.git
git push -u origin main
```
Crie antes o repositório vazio em github.com/new (pode ser privado).

## 3. Cloudflare Pages

1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → escolha o repositório.
2. Framework preset: None. Build command: (vazio). Build output directory: `/`.
3. Deploy. A cada `git push` o site atualiza sozinho.

## 4. Domínio próprio

1. No projeto Pages → Custom domains → Set up a domain → digite o domínio (e depois o `www`).
2. Domínio `.com.br` registrado no Registro.br: troque os servidores DNS para os dois nameservers que a Cloudflare indicar, ou crie o CNAME que ela mostrar.
3. SSL/TLS → Overview → modo **Full (strict)**. Edge Certificates → ligue **Always Use HTTPS** e **Automatic HTTPS Rewrites**.
4. Redirecione o domínio sem `www` para o com `www` (ou o contrário): Rules → Redirect Rules.
5. Depois de tudo funcionando, em Edge Certificates ative **HSTS**.

## 5. Segurança já incluída

- `_headers`: HSTS, CSP estrita (só scripts do próprio site), anti-clickjacking (`frame-ancestors`/`X-Frame-Options`), `nosniff`, `no-referrer`, Permissions-Policy, COOP/CORP. A Cloudflare Pages aplica esse arquivo sozinha.
- Sem formulários, cookies, analytics ou rastreadores. Todos os links externos usam `noopener`.
- Teste depois de publicar: securityheaders.com e observatory.mozilla.org.

## 6. Cuidados legais (leia antes de entregar ao cliente)

Isto é um checklist técnico, não é parecer jurídico. Valide com um advogado ou contador.

- **Formol / ANVISA:** o catálogo do studio cita progressiva "com formol". Os produtos alisantes com formaldeído são restritos pela ANVISA. Por isso o site não usa esse termo. Confirme com o cliente os produtos usados antes de publicar qualquer alegação.
- **Imagens ilustrativas:** as fotos vêm dos catálogos do studio e parecem imagens ilustrativas, não trabalhos reais. O site avisa isso. Para propaganda honesta (Código de Defesa do Consumidor), prefira fotos reais do salão.
- **Direito de imagem:** para fotos de clientes, tenha autorização escrita (termo de uso de imagem).
- **Depoimentos:** só use avaliações reais e públicas, sem alterar o texto.
- **Preços:** estão como "a partir de", como no catálogo. Mantenha atualizado.
- **LGPD:** o site não coleta dados, mas as fontes vêm do Google Fonts (que pode receber o IP). Para zerar isso, baixe as fontes (Cormorant Garamond e Inter) em fontsource.org, coloque em `assets/fonts/` e remova o link do Google Fonts no `index.html` e no `_headers`.
- **Política de Privacidade:** já está no rodapé do site; revise o texto com o cliente.
