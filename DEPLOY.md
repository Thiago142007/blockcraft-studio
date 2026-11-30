# Publicando no Cloudflare Pages

**Deploy atual:** https://blockcraft-studio.pages.dev (projeto `blockcraft-studio`, branch `main`).

O site é 100% estático, então o Cloudflare Pages serve os arquivos diretamente.

## 1. Preparar o pacote

A pasta `dist/` deve conter apenas os arquivos web:

```bash
mkdir -p dist
cp -r index.html css js vendor examples dist/
```

> Não inclua `engine/`, `PLANO.md` nem este arquivo no deploy.

## 2. Instalar o Wrangler

```bash
npm install -g wrangler
# ou, dentro do projeto:
npm install wrangler
```

## 3. Autenticar

Em ambientes com navegador:

```bash
npx wrangler login
```

Em ambientes remotos/headless (sem navegador e sem port forwarding):

```bash
npx wrangler login --device --browser=false
```

O comando imprime uma URL e um código de 5 minutos. Acesse a URL, aprove o acesso e o Wrangler salva as credenciais.

Alternativa para CI: usar `CLOUDFLARE_API_TOKEN` com permissão **Pages:Edit**.

## 4. Fazer o deploy

```bash
cd dist
npx wrangler pages deploy . --project-name=blockcraft-studio --branch=main
```

Na primeira vez, o Wrangler cria o projeto se ele não existir. Ao final, ele mostra a URL de produção (normalmente `https://blockcraft-studio.pages.dev`).

## 5. Configuração do projeto no dashboard

- **Build command:** vazio (não há build).
- **Output directory:** `/` (raiz do pacote enviado).
- **Compatibility date:** qualquer recente.
- **Branch de produção:** `main`.

## Atualizações futuras

Sempre que mudar o site:

```bash
cp -r index.html css js vendor examples dist/
cd dist && npx wrangler pages deploy . --project-name=blockcraft-studio
```

Ou configure a integração com GitHub para deploy automático a cada push.
