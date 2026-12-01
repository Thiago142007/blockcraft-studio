# BlockCraft Studio

**🌐 Site publicado: https://blockcraft-studio.pages.dev**

Crie plugins para **Minecraft Java (Bukkit / Spigot / Paper)** usando blocos visuais — sem saber programar. O site tem tutoriais interativos, documentação completa e funciona em **português** e **inglês**.

> O plano completo do projeto está em [`PLANO.md`](PLANO.md).

## Como funciona

```
Blocos no navegador (Blockly) → .mcplugin.json → motor no servidor (BlockCraftEngine)
```

O site gera um arquivo JSON legível. No servidor, um único plugin (o motor) lê esse JSON e registra comandos, eventos, itens, interfaces e encantamentos dinamicamente. Não é preciso compilar Java nem instalar nada no computador.

> **Sincronização com o Cloudflare:** os arquivos web deste repositório foram sincronizados a partir da versão publicada em `blockcraft-studio.pages.dev` (cache `?v=7`). As classes compiladas mais recentes do motor — incluindo `GuiManager`, `MiningManager` e `EnchantmentManager` — estão em `js/engine-bytes.js`; a pasta `engine/` contém o código-fonte histórico das versões anteriores.

## Rodando o site

É um site estático — qualquer servidor de arquivos serve.

```bash
cd blockcraft-studio
python3 -m http.server 8000
```

Acesse `http://localhost:8000`. Também é possível abrir `index.html` diretamente no navegador. O Blockly está incluído localmente em `vendor/blockly/`, então o editor funciona sem internet.

## Recursos

- **Editor de blocos colorido** com **75 blocos customizados + blocos padrão** em 18 categorias: sistemas, variáveis, listas, lógica avançada, comandos, eventos, itens, interfaces, raças, habilidades, displays, ações, condições, dados, texto e números.
- **Criação livre de sistemas**: defina seu próprio sistema com regras (gatilho → condição → ações), variáveis salvas por jogador (`$state:`) e variáveis locais (`$var:`).
- **Editor visual de interfaces**: monte menus clicando em slots, com material, nome, lore e ação por slot.
- **Exportação de `.jar` executável**: o navegador empacota o motor + seu projeto em um plugin pronto para `plugins/`.
- **Seleção da versão do Minecraft** antes de iniciar cada projeto (gravada no `api-version`).
- **Todos os projetos salvos automaticamente** no navegador, sem precisar clicar em “Salvar”.
- **Exportação/importação** de `.mcplugin.json` e salvamento local de projetos.
- **Validação em tempo real** e preview do JSON gerado.
- **15 tutoriais interativos**, cada um com botão para carregar o exemplo já montado no editor:
  - Seu primeiro comando `/ola`
  - Comando que dá um item
  - Item com habilidade (varinha que cura)
  - Mensagem de boas-vindas
  - Moderação automática do chat
  - Sistema VIP com título e habilidades
  - Derrubar árvores, veios e áreas
  - Funções `.mcfunction`
  - Encantamentos personalizados
  - Criar interfaces (GUI)
  - Criar raças e raças com habilidades
  - Habilidades por atalho e clique sem item
  - Projéteis com block display
  - Criando seu próprio sistema
- **Documentação** com 17 seções: instalação, exportação de JAR, sistemas próprios, blocos, eventos, itens, ações, lógica, GUI, encantamentos, raças/habilidades, displays/projéteis, placeholders, formato JSON, solução de problemas e FAQ.
- **Bilíngue**: português e inglês em toda a interface, tutoriais e documentação.

## Estrutura

```
blockcraft-studio/
├── index.html              # SPA (home, editor, tutoriais, docs)
├── DEPLOY.md               # publicação no Cloudflare Pages
├── css/styles.css
├── js/
│   ├── i18n.js             # PT / EN
│   ├── blocks.js           # blocos customizados e toolbox
│   ├── compiler.js         # Blockly -> AST JSON
│   ├── examples.js         # exemplos dos tutoriais
│   ├── tutorials-data.js
│   ├── docs-data.js
│   ├── engine-bytes.js     # classes compiladas do motor (base64)
│   ├── jar-builder.js      # empacotador de JAR no navegador
│   └── app.js              # aplicação
├── engine/                 # plugin universal para Paper/Spigot
├── examples/               # JSON de exemplo
└── PLANO.md
```

## Instalando no servidor

Se você exportou um **`.jar` pelo editor**, basta colocá-lo em `plugins/` — ele já contém o motor e o projeto embutido.

Para usar a opção JSON, compile ou baixe `BlockCraftEngine.jar` (veja [`engine/README.md`](engine/README.md)).
2. Coloque o JAR em `plugins/`.
3. Baixe um `.mcplugin.json` do editor e coloque em `plugins/BlockCraftEngine/plugins/`.
4. Use `/blockcraft reload` no jogo.

## Tecnologias

- [Blockly 11.2.2](https://blockly.com/) (cópia local em `vendor/blockly/`) — editor visual
- HTML, CSS e JavaScript puro — sem build step
- Bukkit/Paper API + Gson — motor do servidor

## Licença

MIT.
