# BlockCraftEngine

Motor universal que executa os arquivos `.mcplugin.json` criados no **BlockCraft Studio**. Instale este JAR **uma vez** no servidor e todos os plugins criados no site passam a funcionar.

> Os JARs exportados pelo editor já incluem estas classes compiladas e um projeto embutido em `blockcraft-embedded.json`, funcionando de forma independente.

## Requisitos

- Paper ou Spigot **1.20+**
- Java **17+**
- Gradle (apenas para compilar o JAR; não é necessário para usar o site)

## Compilando

```bash
cd engine
gradle build
```

O arquivo será gerado em `engine/build/libs/BlockCraftEngine.jar`.

> Se você não tem Gradle instalado, use o wrapper: `gradle wrapper` e depois `./gradlew build`.

## Instalando

1. Copie `BlockCraftEngine.jar` para a pasta `plugins/` do servidor.
2. Inicie o servidor uma vez. A pasta `plugins/BlockCraftEngine/plugins/` será criada.
3. Baixe um `.mcplugin.json` no site e coloque nessa pasta.
4. No jogo: `/blockcraft reload`.

## Comandos do motor

| Comando | Descrição | Permissão |
|---------|-----------|-----------|
| `/blockcraft reload` | Recarrega todos os JSONs sem reiniciar | `blockcraft.admin` (OP) |
| `/blockcraft list` | Lista plugins carregados | `blockcraft.admin` |
| `/blockcraft give <id> [jogador]` | Entrega um item criado | `blockcraft.give` |

## Arquitetura

| Classe | Função |
|--------|--------|
| `BlockCraftEngine` | Ciclo de vida, leitura dos JSONs, comandos do motor |
| `CommandRegistrar` | Registro/remoção dinâmica via `SimpleCommandMap` |
| `ListenerHub` | Eventos do Bukkit → blocos de evento do site |
| `ItemManager` | Cria `ItemStack` e marca com `PersistentDataContainer` |
| `ScriptRunner` | Interpreta operações, condições, repetições e placeholders |
| `Context` | Dados da execução e limite de segurança |

## Arquitetura de segurança

- Limite de **500 operações** por execução.
- Limite de **12 níveis** de aninhamento (`if` / `repeat`).
- `repeat` limitado a 20 repetições por bloco.
- Comandos do motor exigem permissão; jogadores comuns não podem recarregar plugins.

## Solução de problemas

- **Comando não aparece:** rode `/blockcraft reload` e veja o console.
- **Erro de JSON:** o console mostra o nome do arquivo e o motivo.
- **Item sem habilidade:** use `/blockcraft give <id>` para obter o item com a marcação correta.

Licença: MIT.
