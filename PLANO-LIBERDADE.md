# Plano Completo — Liberdade total de criação no BlockCraft Studio

> **Data:** 01/12/2026
> **Status:** ✅ Executado — blocos genéricos, lógica avançada, editor visual de interfaces e motor atualizados
> **Motivo:** o usuário quer que o site permita **criar** sistemas do zero, não apenas oferecer blocos/prontos fixos.

---

## 1. Diagnóstico do que falta hoje

| Limitação atual | O que o usuário quer |
|-----------------|----------------------|
| `mc_race`, `mc_ability` e `mc_projectile` têm campos fixos (dropdowns e números pré-definidos) | Definir seus próprios sistemas com nome, campos, regras e ações livres |
| Interfaces são só um bloco com lista de slots em texto | Um **editor visual** onde ele monta o menu, arrasta/clica em slots e configura cada um |
| A caixa de ferramentas tem poucos blocos de lógica | Variáveis, listas, condições compostas, laços, números aleatórios e comparações |
| Estados só existem como raça/PDC specific | Variáveis persistentes por jogador, livres (chave → valor) para qualquer sistema |
| Projéteis e habilidades são “receitas” fechadas | Regras genéricas: **quando** condição → **faça** ações, reutilizáveis em qualquer sistema |

---

## 2. Objetivo

Transformar o editor em uma **ferramenta de criação de sistemas**, onde o usuário:

1. Cria um **sistema** com nome e id próprios.
2. Define **regras** livres: condição → ações.
3. Usa **variáveis persistentes** por jogador para guardar qualquer dado (nível, mana, Pontos, raça, progresso de missão).
4. Monta **interfaces visualmente**, configurando cada slot com ícone, nome, descrição e ação.
5. Combina **blocos avançados** de lógica, listas, variáveis e matemática.
6. Continua tendo os blocos de alto nível (raça, habilidade, projétil) como atalhos — agora construídos sobre o mesmo motor genérico.

---

## 3. Decisões de arquitetura

### 3.1 Sistema genérico (rule engine)

Novos blocos:

| Bloco | Função |
|-------|--------|
| `mc_system` (topo) | Define `id`, `nome` e contém uma cadeia de regras. |
| `mc_rule` | `quando <condição>` → `faça <ações>`; conectável em cadeia dentro de `mc_system`. |
| `mc_state_set` | Define variável persistente do jogador: chave + valor. |
| `mc_state_inc` | Soma/subtrai de uma variável persistente. |
| `mc_cond_state` | Compara variável persistente (igual, maior, menor). |
| `mc_var_set` / `mc_var_get` | Variáveis locais do script (durante a execução). |

AST resultante:

```jsonc
{
  "systems": [
    {
      "id": "rpg",
      "name": "Meu RPG",
      "rules": [
        {
          "name": "Mana regeneration",
          "condition": { "type": "state_gte", "key": "mana", "value": 10 },
          "actions": [
            { "op": "state_inc", "key": "mana", "amount": 1 },
            { "op": "send_message", "target": "player", "text": "Mana: $state:mana" }
          ]
        }
      ]
    }
  ]
}
```

O motor executa as regras de cada sistema em eventos configuráveis (`join`, `tick`, `clique`, `comando`, `dano`).

### 3.2 Editor visual de interfaces

- Novo botão **“Editor de interfaces”** na barra do editor.
- Modal com: título do menu, tamanho (9/27/54 slots), grade clicável.
- Ao clicar num slot: painel com **material**, **nome**, **lore**, **ação** (fechar, dar item, abrir outro menu, executar comando, enviar mensagem) e parâmetro.
- Salvar gera uma entrada em `guis[]` do AST (compatível com o `GuiManager` existente).
- Lista de interfaces criadas com editar/excluir. Tudo fica no projeto e no `localStorage`.

### 3.3 Blocos avançados

Categorias novas na toolbox (usando blocos padrão do Blockly já carregados):

- **Lógica avançada**: `logic_compare`, `logic_operation`, `logic_negate`, `logic_boolean`, `controls_if`, `controls_repeat_ext`.
- **Variáveis**: `variables_get`, `variables_set` (com vibe 'String'/'Number').
- **Listas**: `lists_create_with`, `lists_getIndex`, `lists_setIndex`, `lists_length`.
- **Números/matemática**: `math_arithmetic`, `math_random_int`, `math_round`, `math_number`.
- **Texto**: `text_join`, `text_length`, `text_isEmpty`, `text_changeCase`.

O compilador passa a entender todos eles, convertendo para condições/valores/ações do AST.

### 3.4 Variáveis e estado no motor

- `Context` ganha um mapa `variables` (por execução) e um resolvedor de `$state:chave` e `$var:nome`.
- `ScriptRunner`: novas operações `state_set`, `state_inc`, `var_set`; novas condições `state_equals`, `state_gte`, `state_lte`.
- Estado persistente usa `PersistentDataContainer` com `NamespacedKey` por chave, em um mapa compacto (`k:v;k:v`).
- `RpgManager` passa a expor helpers genéricos de estado, mantendo compatibilidade com raças.

### 3.5 Compatibilidade

- Nada do que existe é removido: raças, habilidades, GUI antiga, encantos, mineração, displays e projéteis continuam funcionando.
- Os blocos antigos passam a ser **atalhos** que geram o mesmo tipo de AST das regras genéricas.

---

## 4. Resultado esperado para o usuário

Ele entra no editor e consegue, sem escrever Java:

1. Criar um sistema “RPG” com regras próprias.
2. Guardar “mana”, “nível de missão” e “reputação” por jogador.
3. Montar um menu de raças visualmente, com cada slot ativando uma regra.
4. Criar habilidades com condições compostas (`se estado X > 5 e jogador tem item Y`).
5. Usar listas e variáveis para sortear recompensas e contar kills.

---

## 5. Fases

| Fase | Escopo |
|------|--------|
| 0 | Plano (esta etapa) |
| 1 | Blocos genéricos + categorias avançadas no Blockly |
| 2 | Compilador: system/rule/state/variáveis/listas/lógica |
| 3 | Motor: operações e condições de estado + resolvedor de placeholders |
| 4 | Editor visual de interfaces (modal com grade) |
| 5 | Tutorials e docs atualizados |
| 6 | Testes, JAR, deploy Cloudflare e sync GitHub |

---

## 6. Critérios de aceite

1. O usuário cria um sistema com 2 regras usando condição de estado e ações; compila sem avisos.
2. Variáveis persistentes funcionam entre reconexões (PDC).
3. O editor visual de interfaces cria um menu com 3 slots personalizados e o JSON gerado contém `guis[]`.
4. Blocos de lógica/variáveis/listas aparecem e compilam.
5. Raças/habilidades/projéteis antigos continuam intactos.
6. JAR gerado contém as classes atualizadas e passa no teste de zip.
7. Site PT/EN e repo GitHub atualizados.

---

## 7. Riscos

| Risco | Mitigação |
|-------|-----------|
| Muitos blocos padrão confundem iniciantes | Categorias separadas e tutoriais mostram o caminho básico primeiro |
| Variáveis locais vs persistentes | Nomenclatura clara: `$var:` (durante execução) e `$state:` (salvo) |
| Editor visual de GUI复杂度 | Modal simples, com preview em tempo real e limite de 54 slots |
| Compatibility do formato | Novas seções opcionais; projetos antigos continuam válidos |
