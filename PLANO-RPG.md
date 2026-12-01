# Plano Completo — Sistema de RPG, Raças, Habilidades e Block Displays

> **Data:** 01/12/2026
> **Status:** ✅ Executado — recursos implementados, testados e prontos para publicação
> **Base:** versão publicada em https://blockcraft-studio.pages.dev (cache `?v=7`), já sincronizada com o repositório GitHub.

---

## 1. Objetivo

Ampliar o BlockCraft Studio para que o usuário consiga montar, apenas com blocos:

1. **Sistemas de raças** com identidade persistente, menus (interfaces/GUI) e habilidades próprias.
2. **Habilidades ativadas por atalhos e cliques sem item** — sem exigir que o jogador segure uma ferramenta.
3. **Criação, edição e personalização de block displays** em versões que suportam a API (1.20+).
4. **Projéteis feitos com block displays** — com movimento, colisão, dano/efeito e duração configuráveis.
5. **4 tutoriais novos** cobrindo exatamente: criar raças, raças com habilidades, criar habilidades/atalhos e criar projéteis com block displays.

---

## 2. Análise da versão atual (antes de mexer)

| Aspecto | Estado atual |
|---------|--------------|
| Blocos customizados | 54, em 11 categorias |
| Tutoriais | 10 |
| Seções da documentação | 14 |
| Motor compilado (`js/engine-bytes.js`) | 11 classes, incluindo `GuiManager`, `GuiHolder`, `MiningManager`, `EnchantmentManager` |
| Código-fonte em `engine/` | Versão histórica (7 classes) — **mais antiga que o bytecode publicado** |
| Formato do projeto | `mcplugin@1` com `commands`, `events`, `items` e campos novos de GUI/encantos/mineração |

**Implicação importante:** para adicionar recursos que rodam no servidor, preciso trabalhar sobre o motor **realmente publicado**, não sobre o `engine/` antigo. Estratégia adotada:

1. Extrair as 11 classes compiladas de `js/engine-bytes.js`.
2. Decompilá-las com um decompilador Java (CFR/Fernflower) para recuperar o código-fonte atual.
3. Aplicar as mudanças nesse código recuperado, recompilar e gerar um novo `engine-bytes.js`.
4. Manter `engine/` atualizado com o mesmo código-fonte, para o repositório ficar coerente.

> Se a decompilação falhar, o plano de contingência é manter as classes atuais intactas e adicionar um **novo main class** com as novas funcionalidades, compilando apenas classes adicionais e anexando-as ao JAR gerado.

---

## 3. Pesquisa técnica (fontes consultadas)

- **Bukkit/Paper Display API:** `org.bukkit.entity.BlockDisplay`, `org.bukkit.entity.Display`, `setBlock(BlockData)`, `setTransformation(Transformation)`, `setInterpolationDuration`, `setViewRange`, `setBrightness`. Disponível a partir do Minecraft 1.19.4; estável em 1.20+.
- **PersistentDataContainer:** `NamespacedKey` + `PersistentDataType.STRING` no `Player` permite guardar a ração escolhida de forma persistente e por jogador.
- **Cliques sem item:** `PlayerInteractEvent` dispara `LEFT_CLICK_AIR` / `RIGHT_CLICK_AIR` mesmo sem item na mão; `PlayerToggleSneakEvent` e `PlayerToggleSprintEvent` cobrem agachar/correr.
- **Atalhos:** a API do Bukkit **não expõe teclas arbitrárias do cliente** (isso exigiria mod/resource pack). Os "atalhos" serão implementados como: comandos curtos (`/skill`, `/h1`), clique esquerdo/direito no ar, agachar, correr e troca de slot da hotbar. Isso será documentado claramente.

---

## 4. Decisões de arquitetura

### 4.1 Raças
- Uma raça é uma entrada no AST: `{ id, name, description, icon, abilities: [...], gui: {...} }`.
- A raça ativa de cada jogador fica no PDC com a chave `blockcraft:race`.
- Comandos gerados: `/race` (abre a GUI de seleção), `/race set <id>` (admin), `/race info` (raça atual).
- A GUI de seleção reusa o sistema `mc_gui` existente: cada botão representa uma raça e, ao clicar, dispara a ação `set_race`.
- Ao entrar no servidor, o motor reaplica automaticamente os efeitos/passivos da raça salva.

### 4.2 Habilidades
- Novo bloco **top-level** `mc_ability` ("criar habilidade"):
  - campos: `id`, `nome`, `descrição`, `cooldown` (segundos), `custo` (XP ou vida, opcional);
  - gatilho (`trigger`): `left_click`, `right_click`, `sneak`, `sprint`, `slot_change`, `command`, `damage`, `kill`, `join`;
  - atalho (`shortcut`): nome do comando curto, ex.: `fogo`;
  - corpo: ações normais do editor (`mc_say`, `mc_effect`, `mc_teleport`, projéteis etc.).
- Um bloco `mc_race_ability` vincula uma habilidade existente a uma raça (também aceita `passive` para ativar ao entrar).
- O motor registra um `Listener` único que verifica o gatilho, o cooldown (mapa em memória) e a raça do jogador antes de executar.

### 4.3 Interação sem item
- `PlayerInteractEvent` com `Action.LEFT_CLICK_AIR` / `RIGHT_CLICK_AIR` e `event.getItem() == null` dispara habilidades de clique.
- `PlayerToggleSneakEvent`, `PlayerToggleSprintEvent` e `PlayerItemHeldEvent` cobrem os demais gatilhos.
- `/<atalho>` é registrado dinamicamente no `CommandMap` pelo mesmo mecanismo dos comandos normais.

### 4.4 Block displays
- Novos blocos:
  - `mc_display_create` — cria um display no mundo (material do bloco, posição, escala, rotação, brilho, visibilidade, duração).
  - `mc_display_move` — move/gira um display criado com interpolação suave.
  - `mc_display_remove` — remove um display.
  - `mc_display_style` — edita cor, brilho, sombra e alcance de visualização.
- Cada display recebe um id e é marcado com PDC (`blockcraft:display`) para poder ser encontrado e editado depois.
- **Projétil:** bloco `mc_projectile` — origem (jogador), id do display, velocidade, gravidade, dano, efeito, tempo de vida e "ao acertar" (ações). O motor cria um `BlockDisplay`, move a cada tick com `BukkitRunnable`, verifica colisão com entidades/blocos e executa as ações de impacto.

### 4.5 Compatibilidade de versão
- O seletor de versão já existente continua obrigatório.
- Recursos de display exigem `minecraftVersion >= 1.20`. Se o usuário escolher uma versão antiga (quando adicionada no futuro), o compilador gera aviso e omite esses blocos do AST.
- Todas as versões atualmente oferecidas (1.20 → 1.21.8) suportam block displays.

---

## 5. Novos blocos

| Categoria | Blocos novos |
|-----------|--------------|
| **Raças** (nova) | `mc_race` (definição da raça + GUI), `mc_race_ability` (vincula habilidade), `mc_set_race` (ação: definir raça do jogador) |
| **Habilidades** (nova) | `mc_ability` (definição com gatilho/atalho/cooldown), `mc_cooldown` (ação: ajustar cooldown), `mc_trigger_test` (condição: habilidade pronta) |
| **Interfaces** (existente) | `mc_gui` ganha campo "tipo: seleção de raça" |
| ** Displays** (nova) | `mc_display_create`, `mc_display_style`, `mc_display_move`, `mc_display_remove`, `mc_projectile` |
| **Condições** | `mc_cond_race` (jogador é da raça X), `mc_cond_display` (display existe) |

Total estimado após a implementação: **~64 blocos** e **3 categorias novas** (Raças, Habilidades, Displays).

---

## 6. Formato do arquivo (extensão do `mcplugin@1`)

```jsonc
{
  "format": "mcplugin@1",
  "minecraftVersion": "1.21.4",
  "races": [
    {
      "id": "elfo", "name": "§aElfo", "icon": "EMERALD",
      "abilities": ["cura"],
      "passive": [{ "op": "effect", "potion": "REGENERATION", "duration": 10, "amplifier": 0 }]
    }
  ],
  "abilities": [
    {
      "id": "cura", "name": "Cura", "trigger": "right_click",
      "shortcut": "cura", "cooldown": 15, "cost": 0,
      "body": [{ "op": "heal" }]
    }
  ],
  "displays": [
    {
      "id": "bola", "material": "DIAMOND_BLOCK", "scale": [0.3,0.3,0.3],
      "glow": true, "brightness": 15, "viewRange": 1
    }
  ],
  "projectiles": [
    {
      "id": "fireball", "display": "bola", "speed": 1.2, "gravity": -0.02,
      "damage": 6, "lifetime": 100,
      "onHit": [{ "op": "effect", "potion": "FIRE_RESISTANCE", "duration": 2, "amplifier": 0 }]
    },
    { "op": "launch_projectile", "projectile": "fireball" }
  ]
}
```

Campos antigos (`commands`, `events`, `items`) permanecem intactos — o formato é retrocompatível.

---

## 7. Motor (mudanças no Java)

| Classe nova | Responsabilidade |
|-------------|------------------|
| `RpgManager` | Guarda raças, habilidade por raça, raça atual do jogador (PDC) e aplica passivos no join. |
| `AbilityManager` | Registra gatilhos, comandos de atalho, cooldowns e executa habilidades com contexto do jogador. |
| `DisplayManager` | Cria/edita/remove `BlockDisplay`, mantém registry por id e PDC. |
| `ProjectileTask` | `BukkitRunnable` que move projéteis, detecta colisão e dispara `onHit`. |

Alterações em classes existentes:
- `BlockCraftEngine`: carregar as novas seções do JSON e registrar comandos `/race` e `/skill`.
- `ListenerHub`: novos handlers (sneak, sprint, troca de slot, dano, kill) delegando ao `AbilityManager`; interact sem item delegando ao `AbilityManager`.
- `ScriptRunner`: novas operações `set_race`, `launch_projectile`, `display_*`, `cooldown`.
- `Context`: incluir `raceId` e `abilityId` para placeholders (`$race`, `$ability`).
- `ItemManager`/`GuiManager`: reutilizar a infraestrutura de GUI existente para o menu de raças.

Limites de segurança: máximo de **20 raças**, **60 habilidades**, **200 displays ativos** e **50 projéteis simultâneos** por servidor; cooldown mínimo de 1 segundo.

---

## 8. Tutoriais novos

1. **Criando sua primeira raça** — raça "Elfo", com nome, ícone e comando `/race`.
2. **Raça com habilidade** — vincular "Cura" à raça, passivo no join.
3. **Habilidades com atalhos e cliques sem item** — habilidade ativada por clique direito no ar e por `/cura`.
4. **Projéteis com block display** — criar display, personalizar e lançar projétil com dano/efeito.

Cada tutorial terá objetivo, passo a passo, dica, resultado esperado e botão para carregar o exemplo pronto.

---

## 9. Documentação nova

- Seção **Raças e habilidades** (conceitos, PDC, passivos, cooldown, atalhos e limitações de teclas).
- Seção **Block displays e projéteis** (API, versões, personalização, colisão, performance).
- Atualizar referência de ações, condições, placeholders (`$race`, `$ability`) e FAQ.

---

## 10. Fases de execução

| Fase | Escopo |
|------|--------|
| 0 | Pesquisa + plano (esta etapa) ✅ |
| 1 | Recuperar fonte do motor publicado (decompilação) e validar compilação |
| 2 | Blocos + toolbox + compilador (AST das novas seções) |
| 3 | Classes Java novas e integração com o motor |
| 4 | Regenerar `engine-bytes.js` e validar JAR gerado |
| 5 | Tutoriais e documentação bilíngues |
| 6 | Testes (AST, JAR, sintaxe), deploy e sincronização do GitHub |

---

## 11. Critérios de aceite

1. O editor carrega com as novas categorias e os blocos coloridos.
2. Montar uma raça com habilidade gera AST válido e sem avisos.
3. Exportar `.jar` gera um arquivo zip válido com as novas classes do motor.
4. No servidor Paper 1.21.x: `/race` abre a GUI; escolher raça salva no PDC; passivo aplica no join.
5. Clique direito no ar sem item ativa a habilidade e respeita cooldown.
6. Um projétil de block display é criado, move, acerta um alvo, aplica efeito e desaparece.
7. Os 4 tutoriais novos abrem exemplos que compilam sem erro.
8. Site e repo permanecem em PT/EN, sem dados sensíveis.

---

## 12. Riscos e mitigações

| Risco | Mitigação |
|-------|-----------|
| Bytecode atual sem fonte | Decompilação com CFR e recompilação controlada; contingência: main class adicional. |
| API de display diferente entre versões | Compilar contra Paper 1.20.1 (já usado) e testar recursos disponíveis nessa API. |
| "Atalhos" de teclado impossíveis via Bukkit puro | Comandos curtos + cliques/sneak/sprint; documentar a limitação. |
| Performance de projéteis | Limites por projeto, tick assíncrono apenas para cálculo, chamadas Bukkit na thread principal. |
| Perda de compatibilidade do formato | Novas seções são opcionais; projetos antigos continuam funcionando. |
