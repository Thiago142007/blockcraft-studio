#!/usr/bin/env bash
# Publica o BlockCraft Studio no Cloudflare Pages via Wrangler.
set -euo pipefail

PROJECT="${CLOUDFLARE_PAGES_PROJECT:-blockcraft-studio}"
DIR="$(cd "$(dirname "$0")" && pwd)"

echo "Preparando pacote em $DIR/dist..."
rm -rf "$DIR/dist"
mkdir -p "$DIR/dist"
cp -r "$DIR/index.html" "$DIR/css" "$DIR/js" "$DIR/vendor" "$DIR/examples" "$DIR/dist/"

if ! command -v wrangler >/dev/null 2>&1 && [ ! -x "$DIR/node_modules/.bin/wrangler" ]; then
  echo "Instalando wrangler..."
  npm install wrangler --no-audit --no-fund
fi

WRANGLER="$DIR/node_modules/.bin/wrangler"
[ -x "$WRANGLER" ] || WRANGLER="wrangler"

echo "Fazendo deploy do projeto '$PROJECT'..."
cd "$DIR/dist"
"$WRANGLER" pages deploy . --project-name="$PROJECT" --branch=main
