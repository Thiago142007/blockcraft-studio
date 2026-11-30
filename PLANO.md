# Plano Completo do Projeto — BlockCraft Studio

> **Data:** 29/11/2026
> **Status:** Planejamento aprovado para execução
> **Idiomas do produto:** Português (padrão) e Inglês

---

## 1. Visão geral

Criar uma **plataforma web gratuita e sem necessidade de compilação** para que qualquer pessoa, sem saber programar, crie plugins para **Minecraft Java Edition (Bukkit/Spigot/Paper)** usando **blocos visuais estilo Scratch**.

O usuário monta blocos no navegador, o site gera um arquivo de configuração `.mcplugin.json` e o servidor usa um **plugin universal (motor)** que interpreta esse arquivo. Ou seja: **um único JAR instalado no servidor serve para todos os plugins criados no site**.

### Objetivos de produto

| # | Objetivo | Prioridade |
|---|----------|-----------|
| 1 | Editor de blocos funcional no navegador, com blocos específicos de Minecraft | Alta (MVP) |
| 2 | Gerar um plugin real que roda em servidor Paper/Bukkit | Alta (MVP) |
| 3 | Tutoriais interativos: comando, item com habilidade, boas-vindas | Alta (MVP) |
| 4 | Área de documentação completa | Alta (MVP) |
| 5 | Alternância PT/EN em todo o site | Alta (MVP) |
| 6 | Salvar/carregar projetos no navegador, importar/exportar arquivos | Alta (MVP) |
| 7 | Exportar código-fonte Java para JAR independente | Média (Fase 2) |
| 8 | Comunidade, contas e plugins publicados | Baixa (Fase 3) |

---

## 2. Pesquisa realizada e conclusões

### 2.1 Blockly (editor de blocos)

Fontes consultadas: documentação oficial do Blockly (docs.blockly.com), guia "Get the code" e codelab "Build a custom generator".

Conclusões:
- **Blockly** é a biblioteca usada pelo Scratch e por dezenas de editores visuais. É mantida pelo Google/Raspberry Pi Foundation, licença Apache-2.0.
- Blocos customizados são definidos em **JSON** (`Blockly.defineBlocksWithJsonArray`) — forma recomendada pela documentação.
- É possível carregar via **CDN com `<script>`**, sem build:
  ```html
  <script src="https://unpkg.com/blockly@11.2.2/blockly_compressed.js"></script>
  <script src="https://unpkg.com/blockly@11.2.2/blocks_compressed.js"></script>
  <script src="https://unpkg.com/blockly@11.2.2/msg/pt-br.js"></script>
  ```
  Versão fixada em **11.2.2** (confirmada via `package.json`: contém `blockly_compressed.js`, `blocks_compressed.js` e `msg/pt-br.js`).
- Serialização do workspace: `Blockly.serialization.workspaces.save(workspace)` / `.load(state, workspace)` — ideal para salvar, importar e trocar idioma.
- Cada bloco precisa de um **gerador**. Para um AST estruturado, é mais simples percorrer a árvore de blocos diretamente (`getInputTargetBlock`, `getNextBlock`, `valueToCode` adaptado) do que usar um gerador de texto.

### 2.2 Minecraft Java / Bukkit

Fontes: Bukkit/Spigot Javadocs, Mine Academy, artigo de plugin development com Paper, Bukkit forums e StackOverflow sobre registro dinâmico.

Conclusões:
- Plugins Java usam a API **Bukkit**, implementada por **Spigot/Paper** (Paper é o recomendado atualmente, `api-version: 1.20+`).
- **Comandos** normalmente exigem declaração no `plugin.yml`. Porém é possível registrar em runtime usando reflexão em `SimpleCommandMap` (`commandMap` field do `PluginManager`), técnica amplamente documentada e usada por plugins de comandos dinâmicos.
- **Eventos** são registrados com `PluginManager.registerEvents(Listener, Plugin)` e funcionam perfeitamente em runtime.
- **Itens customizados** devem usar `PersistentDataContainer` (PDC) com uma `NamespacedKey` para marcar o `ItemStack`; isso evita false positives e funciona em 1.20+ sem NMS.
- O servidor já inclui **Gson**, então o motor pode parsear JSON sem dependências extras.

### 2.3 Produtos existentes (referência, não cópia)

Encontramos EasyBukkit, Ayu-IDE, ForgeScratch e enderdevelopment (gerador por IA). Isso valida a demanda. Nossa diferenciação proposta: **site 100% gratuito, sem login, sem JDK no navegador, bilíngue e com tutoriais embutidos**, gerando um formato JSON simples e auditável.

### 2.4 Decisão arquitetural central

| Alternativa | Prós | Contras | Decisão |
|------------|------|---------|---------|
| Gerar Java e compilar no navegador | JAR independente | Precisa JDK/compilador no browser, lento, frágil | ❌ |
| Gerar Java e compilar no backend | JAR real | Exige servidor, fila de build, custo | ❌ (Fase 2) |
| **Gerar JSON + motor universal no servidor** | Sem compilação, hot-reload, formato auditável, simples | Depende de um JAR instalado uma vez | ✅ **MVP** |

---

## 3. Arquitetura

```
┌────────────────────────── Site (estático, SPA) ────────────────────────┐
│  index.html + CSS + JS                                                │
│                                                                       │
│  ┌─────────┐   ┌──────────────┐   ┌────────────┐   ┌───────────────┐  │
│  │ Landing │   │ Editor Blockly│   │ Tutoriais  │   │ Documentação  │  │
│  └─────────┘   └──────┬───────┘   └─────┬──────┘   └───────┬───────┘  │
│                       │                 │                  │          │
│                       ▼                 ▼                  │          │
│              ┌──────────────────┐   exemplos prontos        │          │
│              │ blocks.js        │◀──────────────────────────┘          │
│              │ compiler.js      │                                     │
│              │ i18n.js          │                                     │
│              └────────┬─────────┘                                     │
│                       │ AST JSON (.mcplugin.json)                      │
└───────────────────────┼───────────────────────────────────────────────┘
                        │ download
                        ▼
┌──────────────── Servidor Minecraft (Paper/Bukkit) ────────────────────┐
│  plugins/BlockCraftEngine.jar                                         │
│  plugins/BlockCraftEngine/plugins/meu-plugin.mcplugin.json            │
│                                                                       │
│  BlockCraftEngine → lê JSON → registra comandos (CommandMap)          │
│                            → registra listeners (eventos)             │
│                            → cria itens (PDC) e habilidades           │
│  /blockcraft reload  → recarrega sem reiniciar o servidor             │
└───────────────────────────────────────────────────────────────────────┘
```

---

## 4. Especificação do formato `.mcplugin.json`

```jsonc
{
  "format": "mcplugin@1",
  "name": "Meu Primeiro Plugin",
  "version": "1.0.0",
  "author": "Steve",
  "generatedBy": "BlockCraft Studio",
  "workspace": { /* estado interno do Blockly — ignorado pelo motor */ },
  "commands": [
    {
      "name": "ola",
      "description": "Envia uma saudação",
      "permission": "none",
      "aliases": [],
      "body": [
        { "op": "send_message", "target": "player", "text": "Olá, $player!" }
      ]
    }
  ],
  "events": [
    {
      "trigger": "player_join",
      "filter": "",
      "body": [
        { "op": "send_message", "target": "all", "text": "$player entrou no servidor!" }
      ]
    }
  ],
  "items": [
    {
      "id": "varinha",
      "name": "§dVarinha Mágica",
      "material": "BLAZE_ROD",
      "lore": ["Clique direito para curar"],
      "amount": 1,
      "abilities": [
        {
          "trigger": "right_click",
          "body": [
            { "op": "heal" },
            { "op": "send_message", "target": "player", "text": "Você foi curado!" }
          ]
        }
      ]
    }
  ]
}
```

### Operações suportadas (MVP)

| op | Campos | Descrição |
|----|--------|-----------|
| `send_message` | `target` (player/all/console), `text` | Envia mensagem com placeholders |
| `give_item` | `item`, `amount` | Dá um item criado no projeto |
| `console_command` | `command` | Executa comando como console |
| `play_sound` | `sound`, `volume`, `pitch` | Toca som no jogador |
| `teleport` | `x`, `y`, `z` | Teleporta (aceita `~` relativo) |
| `heal` / `feed` | — | Cura / alimenta |
| `effect` | `potion`, `duration`, `amplifier` | Aplica efeito |
| `kick` | `reason` | Expulsa jogador |
| `set_block` | `x`, `y`, `z`, `material` | Muda um bloco |
| `cancel_event` | — | Cancela o evento atual |
| `if` | `condition`, `then`, `else` | Condicional |
| `repeat` | `count`, `body` | Repetição |

### Condições

`arg_equals` (índice + valor), `has_permission`, `is_op`, `chance` (0-1), `player_name_equals`.

### Placeholders

`$player`, `$uuid`, `$arg0`…`$argN`, `$world`, `$x`, `$y`, `$z`, `$item`.

---

## 5. Blocos planejados

| Categoria | Blocos |
|-----------|--------|
| **Comandos** | `mc_command` (nome, permissão, corpo) |
| **Eventos** | `mc_event` (entrada, saída, chat, quebrar bloco, colocar bloco, morte; filtro opcional) |
| **Itens** | `mc_item` (id, nome, material, lore) + `mc_item_ability` (clique direito, clique esquerdo, ao segurar) |
| **Ações** | `mc_say`, `mc_give`, `mc_console`, `mc_sound`, `mc_teleport`, `mc_heal`, `mc_feed`, `mc_effect`, `mc_kick`, `mc_setblock`, `mc_cancel`, `mc_if`, `mc_repeat` |
| **Dados** | `mc_text`, `mc_arg`, `mc_player_name`, `mc_condition`, `text`, `math_number`, `text_join` |

Cores por categoria seguem o padrão Scratch/Blockly (comandos em verde, eventos em amarelo, ações em azul, itens em roxo, dados em claro).

---

## 6. Funcionalidades do site (MVP)

### 6.1 Navegação (SPA com hash routing)
- `#home` — landing page com hero, benefícios, captura ilustrativa do editor, CTA.
- `#editor` — workspace Blockly + barra de ferramentas + painel de projeto + preview do JSON.
- `#tutorials` — lista de tutoriais com passos e botão “carregar exemplo no editor”.
- `#docs` — documentação com menu lateral, busca por título e seções.

### 6.2 Editor
- Toolbox com categorias, pesquisa e colapsos.
- Botões: Novo, Salvar, Meus projetos, Importar, Exportar `.mcplugin.json`, Desfazer/Refazer, Limpar.
- Campo de nome/versão/autor do projeto.
- Validação em tempo real (nomes duplicados, comando inválido, bloco órfão) com status colorido.
- Preview do JSON gerado (sempre sincronizado).
- Salvar/carregar no `localStorage`.

### 6.3 Tutoriais (interativos)
1. **Olá mundo:** criar `/ola` que envia mensagem.
2. **Comando que dá item:** `/kit` que entrega um item.
3. **Item com habilidade:** varinha que cura ao clique direito.
4. **Boas-vindas:** mensagem global no `player_join`.
5. **Moderando o chat:** expulsar quem digita uma palavra proibida.

Cada tutorial: objetivo, passo a passo, dica, resultado esperado e botão para abrir o exemplo já montado no editor.

### 6.4 Documentação
- Início rápido (instalar motor, baixar JSON, testar).
- Referência de todos os blocos.
- Referência do formato JSON e das operações.
- Guia de instalação no servidor (Paper/Spigot), permissões, reload.
- Solução de problemas e FAQ.

### 6.5 Internacionalização
- Dicionário `pt` e `en` para toda a interface (`data-i18n`).
- Conteúdo de tutoriais/docs com versões nos dois idiomas.
- Troca de idioma preserva o workspace via serialização.
- Preferência salva no `localStorage`.

---

## 7. Motor Java (plugin universal)

Pacote: `com.blockcraft.engine`

| Classe | Responsabilidade |
|--------|------------------|
| `BlockCraftEngine` | `JavaPlugin`, ciclo de vida, carrega JSONs, comando `/blockcraft` |
| `CommandRegistrar` | Registro/remoção dinâmica de comandos via `SimpleCommandMap` |
| `ListenerHub` | `@EventHandler` para join/quit/chat/break/place/death/interact |
| `ItemManager` | Cria `ItemStack`, marca com PDC, resolve habilidades |
| `ScriptRunner` | Executa o AST (operações, condições, repetição, placeholders) |
| `Context` | Jogador, sender, args, evento e item da execução atual |

Build: Gradle Kotlin DSL, `paper-api` 1.20.6 como `compileOnly`, Gson fornecido pelo servidor.

Fluxo do `/blockcraft reload`:
1. Desregistrar comandos anteriores.
2. Limpar mapas de eventos/itens.
3. Reler todos os `.json` da pasta.
4. Registrar novamente. Tudo sem reiniciar o servidor.

---

## 8. Estrutura de arquivos

```
blockcraft-studio/
├── index.html
├── css/styles.css
├── js/
│   ├── i18n.js
│   ├── blocks.js
│   ├── compiler.js
│   ├── examples.js
│   ├── tutorials-data.js
│   ├── docs-data.js
│   └── app.js
├── engine/
│   ├── settings.gradle.kts
│   ├── build.gradle.kts
│   ├── src/main/resources/plugin.yml
│   ├── src/main/java/com/blockcraft/engine/*.java
│   └── README.md
├── examples/ola.mcplugin.json
├── vendor/blockly/       # Blockly 11.2.2 local (funciona offline)
├── PLANO.md
└── README.md
```

---

## 9. Roadmap de execução

| Fase | Escopo | Status |
|------|--------|--------|
| 0 | Pesquisa + plano | ✅ Concluída |
| 1 | Estrutura do site, design system, i18n, landing | ⏳ |
| 2 | Definição dos blocos + toolbox + editor Blockly | ⏳ |
| 3 | Compilador AST + validação + preview + persistência/export | ⏳ |
| 4 | Tutoriais e documentação bilíngues | ⏳ |
| 5 | Motor Java universal + exemplo instalável | ⏳ |
| 6 | Testes, ajustes finais e README | ⏳ |

**Fase 2 (futuro):** exportador de código-fonte Java, templates, mais eventos, variáveis persistentes.
**Fase 3 (futuro):** contas, galeria de plugins, compartilhamento por link.

---

## 10. Critérios de aceite (MVP)

1. Abrir `index.html` (ou servir via `python3 -m http.server`) e ver o editor carregar sem erro.
2. Montar `/ola` com blocos, exportar JSON e validar o formato.
3. Trocar PT ↔ EN e confirmar que rótulos, tutoriais e docs mudam sem perder blocos.
4. Carregar cada um dos 5 exemplos dos tutoriais e compilar sem erros.
5. Instalar o JAR do motor em Paper 1.20+, colocar um JSON exportado na pasta e ver o comando/evento/item funcionando.
6. `/blockcraft reload` aplica alterações sem restart.

---

## 11. Riscos e mitigações

| Risco | Mitigação |
|-------|-----------|
| CDN do Blockly indisponível | ✅ Mitigado: Blockly versionado em `vendor/blockly/` (site funciona offline) |
| Troca de idioma reiniciar workspace | Salvar/restaurar estado serializado antes de re-injetar |
| Registro dinâmico de comandos quebrar em versões novas | Isolar reflexão em `CommandRegistrar`; documentar versões testadas |
| Usuário confundir “plugin” com “config” | Explicar claramente a arquitetura na docs e no onboarding |
| Itens com caracteres especiais/§ | Aceitar código `§` direto no campo de nome; documentar |

---

## 12. Decisões de produto registradas

- **Nome:** BlockCraft Studio.
- **Domínio sugerido (futuro):** blockcraft.studio.
- **Licença do projeto:** MIT (código do site e do motor).
- **Público-alvo:** jogadores, professores, jovens e administradores de servidores pequenos.
- **Tom da interface:** amigável, colorido, com ícones e linguagem simples, mas sem infantilizar adultos.
