/* BlockCraft Studio — Conteúdo da documentação (PT / EN) */
(function (global) {
  'use strict';

  const SECTIONS = [
    {
      id: 'overview',
      title: { pt: 'Visão geral', en: 'Overview' },
      body: {
        pt: `<p>O <strong>BlockCraft Studio</strong> transforma blocos visuais em plugins para Minecraft Java (Bukkit / Spigot / Paper). Você não escreve Java e não precisa compilar nada.</p>
        <p>O fluxo é simples:</p>
        <ol><li>Você monta os blocos no editor do site.</li><li>O site gera um arquivo <code>.mcplugin.json</code>.</li><li>Você coloca esse arquivo na pasta do <strong>BlockCraftEngine</strong> no servidor.</li><li>Usa <code>/blockcraft reload</code> e o plugin está ativo.</li></ol>
        <div class="doc-callout"><strong>Por que um "motor"?</strong><br>Porque assim qualquer plugin criado por qualquer pessoa roda com o mesmo JAR. Não é preciso gerar um .jar novo para cada ideia, nem instalar JDK no navegador.</div>
        <p><strong>Todos os projetos ficam salvos automaticamente no seu navegador</strong> enquanto você monta os blocos. Use <strong>Meus projetos</strong> para abrir qualquer um deles depois. Também é possível exportar o projeto como <strong>.json</strong> (para editar/reimportar) ou como <strong>.jar</strong> (para colocar direto no servidor).</p>`,
        en: `<p><strong>BlockCraft Studio</strong> turns visual blocks into plugins for Minecraft Java (Bukkit / Spigot / Paper). You don't write Java and don't compile anything.</p>
        <p>The flow is simple:</p>
        <ol><li>You build blocks in the site's editor.</li><li>The site generates a <code>.mcplugin.json</code> file.</li><li>You drop that file into the <strong>BlockCraftEngine</strong> folder on the server.</li><li>Run <code>/blockcraft reload</code> and the plugin is live.</li></ol>
        <div class="doc-callout"><strong>Why an "engine"?</strong><br>Because every plugin made by anyone runs on the same JAR. There's no need to generate a new .jar for each idea or install a JDK in the browser.</div>
        <p><strong>All projects are saved automatically in your browser</strong> while you build. Use <strong>My projects</strong> to reopen any of them later. You can also export the project as <strong>.json</strong> (to edit/reimport) or as <strong>.jar</strong> (to drop straight into the server).</p>`,
      },
    },
    {
      id: 'install',
      title: { pt: 'Instalando no servidor', en: 'Installing on the server' },
      body: {
        pt: `<h3>1. Requisitos</h3><ul><li>Servidor <strong>Paper</strong> ou <strong>Spigot</strong> 1.20+ (Java 17 ou superior).</li><li>Permissão para adicionar arquivos na pasta <code>plugins/</code>.</li></ul>
        <h3>2. Instale o motor uma vez</h3><ol><li>Baixe ou compile o <code>BlockCraftEngine.jar</code> (pasta <code>engine/</code> do repositório).</li><li>Coloque o JAR em <code>plugins/</code>.</li><li>Inicie o servidor. A pasta <code>plugins/BlockCraftEngine/</code> será criada.</li></ol>
        <h3>3. Coloque seu plugin</h3><ol><li>No editor, clique em <strong>Exportar .json</strong>.</li><li>Copie o arquivo baixado para <code>plugins/BlockCraftEngine/plugins/</code>.</li><li>No jogo, digite <code>/blockcraft reload</code>.</li></ol>
        <div class="doc-callout doc-warning"><strong>Atenção:</strong> o nome do arquivo não pode ter espaços. Use algo como <code>meu_plugin.json</code>.</div>
        <h3>Comandos do motor</h3>
        <table><thead><tr><th>Comando</th><th>O que faz</th></tr></thead><tbody>
        <tr><td><code>/blockcraft reload</code></td><td>Recarrega todos os JSONs sem reiniciar o servidor.</td></tr>
        <tr><td><code>/blockcraft list</code></td><td>Lista os plugins carregados.</td></tr>
        <tr><td><code>/blockcraft give &lt;id&gt; [jogador]</code></td><td>Entrega um item criado no projeto (ótimo para testar).</td></tr>
        </tbody></table>`,
        en: `<h3>1. Requirements</h3><ul><li>A <strong>Paper</strong> or <strong>Spigot</strong> 1.20+ server (Java 17 or newer).</li><li>Permission to add files to the <code>plugins/</code> folder.</li></ul>
        <h3>2. Install the engine once</h3><ol><li>Download or build <code>BlockCraftEngine.jar</code> (the <code>engine/</code> folder in the repo).</li><li>Put the JAR in <code>plugins/</code>.</li><li>Start the server. The <code>plugins/BlockCraftEngine/</code> folder will be created.</li></ol>
        <h3>3. Add your plugin</h3><ol><li>In the editor, click <strong>Export .json</strong>.</li><li>Copy the downloaded file into <code>plugins/BlockCraftEngine/plugins/</code>.</li><li>In game, type <code>/blockcraft reload</code>.</li></ol>
        <div class="doc-callout doc-warning"><strong>Warning:</strong> the file name cannot contain spaces. Use something like <code>my_plugin.json</code>.</div>
        <h3>Engine commands</h3>
        <table><thead><tr><th>Command</th><th>What it does</th></tr></thead><tbody>
        <tr><td><code>/blockcraft reload</code></td><td>Reloads every JSON without restarting the server.</td></tr>
        <tr><td><code>/blockcraft list</code></td><td>Lists loaded plugins.</td></tr>
        <tr><td><code>/blockcraft give &lt;id&gt; [player]</code></td><td>Gives an item created in a project (great for testing).</td></tr>
        </tbody></table>`,
      },
    },
    {
      id: 'jar',
      title: { pt: 'Exportando um JAR', en: 'Exporting a JAR' },
      body: {
        pt: `<p>Além do JSON, o editor pode entregar um arquivo <strong>.jar pronto para colocar em <code>plugins/</code></strong>. Clique em <strong>Exportar .jar</strong> na barra do editor.</p>
        <h3>O que acontece</h3><p>O navegador empacota as classes do motor já compiladas junto com o seu projeto (comandos, eventos e itens) em um único JAR. É uma "compilação" feita localmente: não é enviado nada para a nuvem e não é preciso Java no seu computador.</p>
        <h3>Versão do jogo</h3><p>Antes de começar um projeto, o site pede a versão do Minecraft. Ela é gravada no <code>api-version</code> do <code>plugin.yml</code> e no projeto. O motor é compilado contra a API 1.20.1, então o JAR funciona em servidores Paper/Spigot 1.20 ou superiores.</p>
        <div class="doc-callout doc-warning"><strong>Atenção:</strong> use um JAR por projeto. Se instalar vários JARs gerados ao mesmo tempo, o comando <code>/blockcraft</code> entrará em conflito.</div>
        <h3>Como testar</h3><ol><li>Exporte o JAR.</li><li>Coloque em <code>plugins/</code>.</li><li>Inicie o servidor.</li><li>Digite o comando que você criou.</li></ol>`,
        en: `<p>Besides JSON, the editor can deliver a <strong>.jar file ready to drop into <code>plugins/</code></strong>. Click <strong>Export .jar</strong> in the editor toolbar.</p>
        <h3>What happens</h3><p>The browser packages the already-compiled engine classes together with your project (commands, events and items) into a single JAR. It is a local "compilation": nothing is uploaded to the cloud and you don't need Java on your computer.</p>
        <h3>Game version</h3><p>Before starting a project, the site asks for the Minecraft version. It is written to the <code>api-version</code> field of <code>plugin.yml</code> and into the project. The engine is compiled against the 1.20.1 API, so the JAR works on Paper/Spigot 1.20 or newer.</p>
        <div class="doc-callout doc-warning"><strong>Warning:</strong> use one JAR per project. Installing several generated JARs at once will conflict on the <code>/blockcraft</code> command.</div>
        <h3>How to test</h3><ol><li>Export the JAR.</li><li>Drop it into <code>plugins/</code>.</li><li>Start the server.</li><li>Type the command you created.</li></ol>`,
      },
    },
    {
      id: 'commands',
      title: { pt: 'Blocos de comando', en: 'Command blocks' },
      body: {
        pt: `<p>O bloco <code>comando /</code> cria um comando registrado no servidor.</p>
        <h3>Campos</h3><ul><li><strong>Nome:</strong> sem a barra. Use letras, números, <code>-</code> e <code>_</code>. Ex.: <code>ola</code> vira <code>/ola</code>.</li><li><strong>Permissão:</strong> vazio = todos podem usar; <code>op</code> = somente operadores; ou um nó como <code>vip.vip</code>.</li><li><strong>ao executar:</strong> encaixe aqui as ações que devem acontecer.</li></ul>
        <h3>Argumentos</h3><p>Use o bloco <code>argumento nº</code> para ler o que o jogador digitou. O índice <code>0</code> é o primeiro argumento depois do comando.</p>
        <div class="doc-callout"><strong>Exemplo:</strong> com <code>/dar vip Steve</code>, o argumento 0 é <code>vip</code> e o 1 é <code>Steve</code>. Use o bloco <code>argumento nº 0 é igual a</code> dentro de um <code>Se</code> para tomar decisões.</div>`,
        en: `<p>The <code>command /</code> block creates a command registered on the server.</p>
        <h3>Fields</h3><ul><li><strong>Name:</strong> without the slash. Use letters, numbers, <code>-</code> and <code>_</code>. E.g. <code>hello</code> becomes <code>/hello</code>.</li><li><strong>Permission:</strong> empty = everyone can use it; <code>op</code> = operators only; or a node like <code>vip.vip</code>.</li><li><strong>on execute:</strong> snap the actions that should happen here.</li></ul>
        <h3>Arguments</h3><p>Use the <code>argument #</code> block to read what the player typed. Index <code>0</code> is the first argument after the command.</p>
        <div class="doc-callout"><strong>Example:</strong> with <code>/give vip Steve</code>, argument 0 is <code>vip</code> and 1 is <code>Steve</code>. Use the <code>argument #0 equals</code> block inside an <code>If</code> to make decisions.</div>`,
      },
    },
    {
      id: 'events',
      title: { pt: 'Blocos de evento', en: 'Event blocks' },
      body: {
        pt: `<p>Eventos reagem ao que acontece no servidor. Você não precisa de comando para dispará-los.</p>
        <table><thead><tr><th>Gatilho</th><th>Quando acontece</th><th>Filtro útil</th></tr></thead><tbody>
        <tr><td>jogador entra</td><td>Login no servidor</td><td>—</td></tr>
        <tr><td>jogador sai</td><td>Desconexão</td><td>—</td></tr>
        <tr><td>jogador fala no chat</td><td>Mensagem no chat</td><td>palavra-chave</td></tr>
        <tr><td>jogador quebra bloco</td><td>BlockBreakEvent</td><td>material, ex.: DIAMOND_ORE</td></tr>
        <tr><td>jogador coloca bloco</td><td>BlockPlaceEvent</td><td>material</td></tr>
        <tr><td>jogador morre</td><td>PlayerDeathEvent</td><td>—</td></tr>
        <tr><td>jogador renasce</td><td>PlayerRespawnEvent</td><td>—</td></tr>
        </tbody></table>
        <p><strong>Filtro:</strong> quando preenchido, o corpo só roda se o texto do chat ou o material do bloco contiver o valor informado. Não diferencia maiúsculas de minúsculas no chat.</p>
        <p>Dentro de qualquer evento, use <code>Cancelar evento</code> para impedir a ação original (por exemplo, impedir a quebra de um bloco).</p>`,
        en: `<p>Events react to things happening on the server. You don't need a command to trigger them.</p>
        <table><thead><tr><th>Trigger</th><th>When it happens</th><th>Useful filter</th></tr></thead><tbody>
        <tr><td>player joins</td><td>Server login</td><td>—</td></tr>
        <tr><td>player quits</td><td>Disconnect</td><td>—</td></tr>
        <tr><td>player chats</td><td>Chat message</td><td>keyword</td></tr>
        <tr><td>player breaks block</td><td>BlockBreakEvent</td><td>material, e.g. DIAMOND_ORE</td></tr>
        <tr><td>player places block</td><td>BlockPlaceEvent</td><td>material</td></tr>
        <tr><td>player dies</td><td>PlayerDeathEvent</td><td>—</td></tr>
        <tr><td>player respawns</td><td>PlayerRespawnEvent</td><td>—</td></tr>
        </tbody></table>
        <p><strong>Filter:</strong> when filled, the body only runs if the chat text or block material contains the given value. Chat filtering ignores letter case.</p>
        <p>Inside any event, use <code>Cancel event</code> to stop the original action (for example, preventing a block from being broken).</p>`,
      },
    },
    {
      id: 'items',
      title: { pt: 'Itens e habilidades', en: 'Items and abilities' },
      body: {
        pt: `<p>O bloco <code>Criar item</code> define um item que pode ser entregue com <code>Dar item</code> ou com <code>/blockcraft give</code>.</p>
        <h3>Campos</h3><ul><li><strong>Nome:</strong> aceita códigos de cor, como <code>§cEspada</code>.</li><li><strong>id:</strong> identificador único em minúsculas. É o que você usa em <code>Dar item</code>.</li><li><strong>material:</strong> o ItemStack base (BLAZE_ROD, DIAMOND_SWORD etc.).</li><li><strong>descrição (lore):</strong> separe cada linha com <code>|</code>.</li></ul>
        <h3>Habilidades</h3><p>Encaixe blocos <code>Quando</code> dentro do espaço "habilidades". Cada um pode ser:</p><ul><li><code>clique direito</code> — clique com botão direito no ar ou em bloco;</li><li><code>clique esquerdo</code> — clique com botão esquerdo;</li><li><code>ao segurar o item</code> — reservado para versões futuras.</li></ul>
        <div class="doc-callout"><strong>Como funciona:</strong> o motor marca o ItemStack com um valor escondido (PersistentDataContainer). Quando você clica, ele lê esse valor e descobre qual habilidade executar. Itens normais com o mesmo material não disparam a habilidade.</div>`,
        en: `<p>The <code>Create item</code> block defines an item that can be given with <code>Give item</code> or <code>/blockcraft give</code>.</p>
        <h3>Fields</h3><ul><li><strong>Name:</strong> accepts color codes such as <code>§cSword</code>.</li><li><strong>id:</strong> unique lowercase identifier. This is what you use in <code>Give item</code>.</li><li><strong>material:</strong> the base ItemStack (BLAZE_ROD, DIAMOND_SWORD, etc.).</li><li><strong>lore:</strong> separate each line with <code>|</code>.</li></ul>
        <h3>Abilities</h3><p>Snap <code>When</code> blocks into the "abilities" input. Each one can be:</p><ul><li><code>right click</code> — right click in the air or on a block;</li><li><code>left click</code> — left click;</li><li><code>while holding item</code> — reserved for future versions.</li></ul>
        <div class="doc-callout"><strong>How it works:</strong> the engine marks the ItemStack with a hidden value (PersistentDataContainer). When you click, it reads that value and finds which ability to run. Normal items with the same material do not trigger it.</div>`,
      },
    },
    {
      id: 'actions',
      title: { pt: 'Referência de ações', en: 'Actions reference' },
      body: {
        pt: `<p>Todas as ações podem ser encaixadas em comandos, eventos e habilidades de item.</p>
        <table><thead><tr><th>Bloco</th><th>Efeito no servidor</th></tr></thead><tbody>
        <tr><td>Enviar mensagem</td><td>Mensagem ao executante, a todos ou ao console.</td></tr>
        <tr><td>Dar item</td><td>Adiciona um item criado ao inventário.</td></tr>
        <tr><td>Executar comando no console</td><td>Roda qualquer comando com permissão de console.</td></tr>
        <tr><td>Tocar som</td><td>Toca um som com volume e altura configuráveis.</td></tr>
        <tr><td>Teleportar</td><td>Move o jogador para X/Y/Z. Use <code>~</code> para relativo.</td></tr>
        <tr><td>Curar / Alimentar</td><td>Enche a vida ou a barra de fome.</td></tr>
        <tr><td>Aplicar efeito</td><td>Poção com duração (segundos) e nível.</td></tr>
        <tr><td>Expulsar jogador</td><td>Kick com motivo personalizado.</td></tr>
        <tr><td>Colocar bloco</td><td>Define um material em X/Y/Z.</td></tr>
        <tr><td>Mostrar título / Barra de ação</td><td>Texto grande no centro da tela ou mensagem acima da barra de fome.</td></tr>
        <tr><td>Dar experiência</td><td>Adiciona níveis de XP ao jogador.</td></tr>
        <tr><td>Mudar modo de jogo</td><td>Sobrevivência, criativo, aventura ou espectador.</td></tr>
        <tr><td>Encantar item na mão</td><td>Aplica um encantamento com o nível escolhido.</td></tr>
        <tr><td>Limpar inventário</td><td>Remove todos os itens do inventário.</td></tr>
        <tr><td>Definir horário / clima</td><td>Muda o tempo do mundo para dia, noite, pôr do sol ou meia-noite; e o clima para limpo, chuva ou tempestade.</td></tr>
        <tr><td>Cancelar evento</td><td>Cancela o evento atual (somente em eventos).</td></tr>
        <tr><td>Se / Repetir</td><td>Lógica: condição e laço com número fixo de vezes.</td></tr>
        </tbody></table>`,
        en: `<p>Every action can be snapped into commands, events and item abilities.</p>
        <table><thead><tr><th>Block</th><th>Effect on the server</th></tr></thead><tbody>
        <tr><td>Send message</td><td>Message to the executor, everyone or the console.</td></tr>
        <tr><td>Give item</td><td>Adds a created item to the inventory.</td></tr>
        <tr><td>Run console command</td><td>Runs any command with console permission.</td></tr>
        <tr><td>Play sound</td><td>Plays a sound with configurable volume and pitch.</td></tr>
        <tr><td>Teleport</td><td>Moves the player to X/Y/Z. Use <code>~</code> for relative.</td></tr>
        <tr><td>Heal / Feed</td><td>Fills health or hunger bar.</td></tr>
        <tr><td>Apply effect</td><td>Potion with duration (seconds) and level.</td></tr>
        <tr><td>Kick player</td><td>Kick with a custom reason.</td></tr>
        <tr><td>Place block</td><td>Sets a material at X/Y/Z.</td></tr>
        <tr><td>Show title / Action bar</td><td>Big center-screen text or a message above the hunger bar.</td></tr>
        <tr><td>Give experience</td><td>Adds XP levels to the player.</td></tr>
        <tr><td>Change game mode</td><td>Survival, creative, adventure or spectator.</td></tr>
        <tr><td>Enchant held item</td><td>Applies an enchantment at the chosen level.</td></tr>
        <tr><td>Clear inventory</td><td>Removes every item from the inventory.</td></tr>
        <tr><td>Set time / weather</td><td>Changes world time to day, night, sunset or midnight; and weather to clear, rain or thunder.</td></tr>
        <tr><td>Cancel event</td><td>Cancels the current event (events only).</td></tr>
        <tr><td>If / Repeat</td><td>Logic: condition and a fixed-count loop.</td></tr>
        </tbody></table>`,
      },
    },
    {
      id: 'logic',
      title: { pt: 'Lógica e condições', en: 'Logic and conditions' },
      body: {
        pt: `<p>Use o bloco <code>Se</code> quando quiser que algo aconteça só em certas situações. Encaixe um bloco de condição (categoria Condições) no espaço de teste.</p>
        <ul><li><code>argumento nº 0 é igual a</code> — compara um argumento do comando;</li><li><code>jogador tem permissão</code> — verifica um nó de permissão;</li><li><code>jogador é operador</code> — verifica OP;</li><li><code>chance de 50%</code> — aleatório;</li><li><code>nome do jogador é</code> — compara o nome;</li><li><code>jogador tem o item</code> — verifica um item criado no projeto;</li><li><code>modo de jogo é</code> — compara o gamemode;</li><li><code>mundo do jogador é</code> — compara o mundo atual.</li></ul>
        <p>O bloco <code>Repetir</code> executa as ações internas várias vezes. O limite é 20 para proteger o servidor.</p>
        <h3>Montando texto</h3><p>Use <code>texto</code>, <code>unir</code> e os blocos de argumento para montar mensagens dinâmicas. Exemplo: <code>unir "Você escolheu " com argumento nº 0</code>.</p>`,
        en: `<p>Use the <code>If</code> block when something should happen only in certain situations. Snap a condition block (Conditions category) into the test input.</p>
        <ul><li><code>argument #0 equals</code> — compares a command argument;</li><li><code>player has permission</code> — checks a permission node;</li><li><code>player is operator</code> — checks OP status;</li><li><code>chance of 50%</code> — random;</li><li><code>player name is</code> — compares the name;</li><li><code>player has item</code> — checks an item created in the project;</li><li><code>game mode is</code> — compares the gamemode;</li><li><code>player world is</code> — compares the current world.</li></ul>
        <p>The <code>Repeat</code> block runs its inner actions several times. The limit is 20 to protect the server.</p>
        <h3>Building text</h3><p>Use <code>text</code>, <code>join</code> and argument blocks to build dynamic messages. Example: <code>join "You picked " with argument #0</code>.</p>`,
      },
    },
    {
      id: 'placeholders',
      title: { pt: 'Placeholders', en: 'Placeholders' },
      body: {
        pt: `<p>Placeholders são atalhos que o motor substitui durante a execução. Funcionam em mensagens, comandos de console e motivos de kick.</p>
        <table><thead><tr><th>Placeholder</th><th>Vira</th></tr></thead><tbody>
        <tr><td><code>$player</code></td><td>Nome do jogador</td></tr>
        <tr><td><code>$uuid</code></td><td>UUID do jogador</td></tr>
        <tr><td><code>$arg0</code>, <code>$arg1</code>...</td><td>Argumentos do comando</td></tr>
        <tr><td><code>$world</code></td><td>Nome do mundo atual</td></tr>
        <tr><td><code>$x</code>, <code>$y</code>, <code>$z</code></td><td>Coordenadas do jogador</td></tr>
        <tr><td><code>$item</code></td><td>Id do item na mão (quando houver)</td></tr>
        <tr><td><code>$level</code>, <code>$health</code></td><td>Nível e vida atual do jogador</td></tr>
        <tr><td><code>$argc</code></td><td>Quantidade de argumentos do comando</td></tr>
        </tbody></table>
        <div class="doc-callout"><strong>Dica:</strong> em eventos que não envolvem jogador, os placeholders de jogador ficam vazios.</div>`,
        en: `<p>Placeholders are shortcuts the engine replaces at runtime. They work in messages, console commands and kick reasons.</p>
        <table><thead><tr><th>Placeholder</th><th>Becomes</th></tr></thead><tbody>
        <tr><td><code>$player</code></td><td>Player name</td></tr>
        <tr><td><code>$uuid</code></td><td>Player UUID</td></tr>
        <tr><td><code>$arg0</code>, <code>$arg1</code>...</td><td>Command arguments</td></tr>
        <tr><td><code>$world</code></td><td>Current world name</td></tr>
        <tr><td><code>$x</code>, <code>$y</code>, <code>$z</code></td><td>Player coordinates</td></tr>
        <tr><td><code>$item</code></td><td>Id of the held item, when present</td></tr>
        <tr><td><code>$level</code>, <code>$health</code></td><td>Player's current level and health</td></tr>
        <tr><td><code>$argc</code></td><td>Number of command arguments</td></tr>
        </tbody></table>
        <div class="doc-callout"><strong>Tip:</strong> in events without a player, player placeholders stay empty.</div>`,
      },
    },
    {
      id: 'json',
      title: { pt: 'Formato do arquivo JSON', en: 'JSON file format' },
      body: {
        pt: `<p>O arquivo exportado usa o formato <code>mcplugin@1</code>. Ele é legível por pessoas e contém um campo <code>workspace</code> ignorado pelo servidor — ele só permite reabrir o projeto no editor.</p>
        <pre><code>{
  "format": "mcplugin@1",
  "name": "Meu Plugin",
  "version": "1.0.0",
  "author": "Steve",
  "commands": [ { "name": "ola", "permission": "none", "body": [ ... ] } ],
  "events":   [ { "trigger": "player_join", "filter": "", "body": [ ... ] } ],
  "items":    [ { "id": "varinha", "material": "BLAZE_ROD", "abilities": [ ... ] } ]
}</code></pre>
        <p>Cada ação vira um objeto com a chave <code>op</code>, por exemplo <code>{"op":"send_message","target":"player","text":"Olá!"}</code>.</p>
        <p>Se quiser editar o JSON na mão, você pode: mudar o nome, ajustar permissões ou adicionar ações. Depois salve e use <code>/blockcraft reload</code>. O editor continuará funcionando se o campo <code>workspace</code> estiver presente.</p>`,
        en: `<p>Exported files use the <code>mcplugin@1</code> format. It is human-readable and contains a <code>workspace</code> field ignored by the server — it only lets you reopen the project in the editor.</p>
        <pre><code>{
  "format": "mcplugin@1",
  "name": "My Plugin",
  "version": "1.0.0",
  "author": "Steve",
  "commands": [ { "name": "hello", "permission": "none", "body": [ ... ] } ],
  "events":   [ { "trigger": "player_join", "filter": "", "body": [ ... ] } ],
  "items":    [ { "id": "wand", "material": "BLAZE_ROD", "abilities": [ ... ] } ]
}</code></pre>
        <p>Each action becomes an object with an <code>op</code> key, for example <code>{"op":"send_message","target":"player","text":"Hi!"}</code>.</p>
        <p>You can hand-edit the JSON: change the name, tweak permissions or add actions. Save it and run <code>/blockcraft reload</code>. The editor keeps working as long as the <code>workspace</code> field is present.</p>`,
      },
    },
    {
      id: 'systems',
      title: { pt: 'Criando sistemas próprios', en: 'Building your own systems' },
      body: {
        pt: `<p>Use <code>Criar sistema</code> para definir um sistema com id e nome. Dentro dele, encadeie <code>Regra</code> blocos: cada regra escolhe um gatilho (entrar, chat, clique, dano), uma condição e ações.</p>
        <h3>Variáveis salvas</h3><p><code>Salvar valor do jogador</code> e <code>Alterar valor salvo</code> guardam dados no PDC com a chave escolhida. Use <code>$state:chave</code> em mensagens e o bloco <code>valor salvo do jogador</code> em condições.</p>
        <h3>Variáveis locais</h3><p><code>Definir variável local</code> dura apenas aquela execução e aparece como <code>$var:nome</code>. A diferença: <code>$state:</code> persiste, <code>$var:</code> não.</p>
        <h3>Lógica avançada</h3><p>Use comparações, <code>e</code>/<code>ou</code>/<code>não</code>, listas e números aleatórios para montar condições complexas. <code>$random:1:10</code> sorteia um número.</p>
        <h3>Editor de interfaces</h3><p>Clique em <strong>Editor de interfaces</strong> na barra do editor: escolha o título e o tamanho (9/27/54), clique num slot e configure material, nome, lore e ação. As interfaces criadas entram no projeto e aparecem em <code>guis[]</code>.</p>`,
        en: `<p>Use <code>Create system</code> to define a system with id and name. Inside it, chain <code>Rule</code> blocks: each rule picks a trigger (join, chat, click, damage), a condition and actions.</p>
        <h3>Saved variables</h3><p><code>Save player value</code> and <code>Change saved value</code> store data in the PDC under the chosen key. Use <code>$state:key</code> in messages and the <code>player saved value</code> block in conditions.</p>
        <h3>Local variables</h3><p><code>Set local variable</code> lasts only for that execution and appears as <code>$var:name</code>. Difference: <code>$state:</code> persists, <code>$var:</code> does not.</p>
        <h3>Advanced logic</h3><p>Use comparisons, <code>and</code>/<code>or</code>/<code>not</code>, lists and random numbers to build complex conditions. <code>$random:1:10</code> picks a number.</p>
        <h3>Interface editor</h3><p>Click <strong>Interface editor</strong> in the editor toolbar: pick title and size (9/27/54), click a slot and set material, name, lore and action. Created interfaces go into the project as <code>guis[]</code>.</p>`,
      },
    },
    {
      id: 'races',
      title: { pt: 'Raças e habilidades', en: 'Races and abilities' },
      body: {
        pt: `<p>Uma ração define identidade, efeitos passivos e habilidades permitidas. O jogador escolhe a raça no menu gerado por uma interface (GUI) ou com <code>/race</code>; a escolha fica salva no <strong>PersistentDataContainer</strong> e retorna no login.</p>
        <h3>Criando</h3><p>Use <code>Criar raça</code> com id único, nome e ícone. Coloque ações em <code>passivo</code> para aplicar efeitos ao entrar. Encaixe <code>Habilidade da raça</code> com o id da habilidade para vinculá-la.</p>
        <h3>Habilidades</h3><p><code>Criar habilidade</code> define o gatilho: clique esquerdo/direito <strong>sem item</strong>, agachar, correr, trocar de slot, atacar, matar, entrar ou usar um atalho <code>/comando</code>. Configure cooldown em segundos e custo em níveis de XP.</p>
        <div class="doc-callout doc-warning"><strong>Limitação:</strong> a API do Bukkit não permite capturar teclas arbitrárias do cliente. Use atalhos de comando, cliques sem item, agachar e correr como "atalhos".</div>
        <p>Placeholders adicionais: <code>$race</code> e <code>$ability</code>.</p>`,
        en: `<p>A race defines identity, passive effects and allowed abilities. The player picks a race in a GUI or with <code>/race</code>; the choice is saved in the <strong>PersistentDataContainer</strong> and restored on login.</p>
        <h3>Creating</h3><p>Use <code>Create race</code> with a unique id, name and icon. Put actions in <code>passive</code> to apply effects on join. Snap a <code>Race ability</code> block with the ability id to link it.</p>
        <h3>Abilities</h3><p><code>Create ability</code> defines the trigger: left/right click <strong>with no item</strong>, sneak, sprint, hotbar change, attack, kill, join or a <code>/command</code> shortcut. Configure cooldown in seconds and cost in XP levels.</p>
        <div class="doc-callout doc-warning"><strong>Limitation:</strong> the Bukkit API cannot capture arbitrary client keys. Use command shortcuts, no-item clicks, sneak and sprint as "shortcuts".</div>
        <p>Extra placeholders: <code>$race</code> and <code>$ability</code>.</p>`,
      },
    },
    {
      id: 'displays',
      title: { pt: 'Block displays e projéteis', en: 'Block displays and projectiles' },
      body: {
        pt: `<p>Disponível em <strong>Minecraft 1.20+</strong> (Paper/Spigot). Um block display é uma entidade que mostra um bloco com transformações, brilho e sombra personalizados.</p>
        <h3>Criar e editar</h3><p><code>Criar block display</code> cria um display com id próprio em uma posição relativa ao jogador. <code>Personalizar</code> ajusta material, brilho, sombra e cor; <code>Mover / girar</code> aplica deslocamento e rotação com interpolação suave; <code>Remover</code> apaga o display.</p>
        <h3>Projéteis</h3><p><code>Criar projétil</code> gera automaticamente um display e o lança com velocidade, gravidade, duração (ticks) e dano. A cada tick o motor move a entidade e verifica colisão com blocos e entidades. As ações em <code>ao acertar</code> são executadas no impacto.</p>
        <div class="doc-callout doc-warning"><strong>Performance:</strong> use durações curtas e poucos projéteis. O motor limita a 400 ticks e remove a entidade ao acertar algo.</div>
        <h3>Dica visual</h3><p>Use materiais como <code>FIRE</code>, <code>END_ROD</code> ou <code>SEA_LANTERN</code> com brilho alto para efeitos de magia.</p>`,
        en: `<p>Available on <strong>Minecraft 1.20+</strong> (Paper/Spigot). A block display is an entity that shows a block with custom transforms, glow and shadows.</p>
        <h3>Create and edit</h3><p><code>Create block display</code> spawns a display with its own id at a relative position. <code>Customize</code> adjusts material, glow, shadow and color; <code>Move / rotate</code> applies smooth interpolated movement; <code>Remove</code> deletes it.</p>
        <h3>Projectiles</h3><p><code>Create projectile</code> automatically generates a display and launches it with speed, gravity, lifetime (ticks) and damage. Each tick the engine moves the entity and checks block/entity collisions. Actions in <code>on hit</code> run on impact.</p>
        <div class="doc-callout doc-warning"><strong>Performance:</strong> keep lifetimes short and use few projectiles. The engine caps at 400 ticks and removes the entity on impact.</div>
        <h3>Visual tip</h3><p>Use materials like <code>FIRE</code>, <code>END_ROD</code> or <code>SEA_LANTERN</code> with high brightness for magic effects.</p>`,
      },
    },
    {
      id: 'troubleshooting',
      title: { pt: 'Solução de problemas', en: 'Troubleshooting' },
      body: {
        pt: `<h3>Meu comando não aparece no jogo</h3><ul><li>Confirme que você rodou <code>/blockcraft reload</code> depois de copiar o arquivo.</li><li>Olhe o console do servidor: erros de JSON aparecem lá.</li><li>O nome do arquivo não pode ter espaços.</li></ul>
        <h3>"Comando duplicado" no editor</h3><p>Dois blocos de comando com o mesmo nome. Renomeie um deles.</p>
        <h3>O item não tem habilidade</h3><p>Use <code>/blockcraft give &lt;id&gt;</code> para pegar o item gerado pelo motor. Itens comuns com o mesmo material não funcionam porque não possuem a marcação interna.</p>
        <h3>Troquei o idioma e meus blocos sumiram?</h3><p>Não. O editor salva e restaura o workspace automaticamente. Se ainda assim sumir, use <strong>Meus projetos</strong> para recuperar a última versão salva.</p>
        <h3>O servidor diz que o JAR é incompatível</h3><p>Confira a versão: o motor é compilado para Paper/Spigot 1.20+ com Java 17. Em versões mais antigas, recompile com o paper-api correspondente.</p>`,
        en: `<h3>My command doesn't show up in game</h3><ul><li>Make sure you ran <code>/blockcraft reload</code> after copying the file.</li><li>Check the server console: JSON errors show up there.</li><li>The file name cannot contain spaces.</li></ul>
        <h3>"Duplicate command" in the editor</h3><p>Two command blocks share the same name. Rename one of them.</p>
        <h3>The item has no ability</h3><p>Use <code>/blockcraft give &lt;id&gt;</code> to get the item generated by the engine. Regular items with the same material won't work because they lack the internal marker.</p>
        <h3>I switched language and my blocks disappeared?</h3><p>They didn't. The editor saves and restores the workspace automatically. If that fails, use <strong>My projects</strong> to recover the last saved version.</p>
        <h3>The server says the JAR is incompatible</h3><p>Check the version: the engine targets Paper/Spigot 1.20+ with Java 17. On older versions, rebuild with the matching paper-api.</p>`,
      },
    },
    {
      id: 'faq',
      title: { pt: 'Perguntas frequentes', en: 'FAQ' },
      body: {
        pt: `<h3>Preciso pagar algo?</h3><p>Não. O site e o motor são gratuitos e de código aberto.</p>
        <h3>Preciso saber programar?</h3><p>Não. Você monta blocos. Se quiser entender mais, a documentação explica o que acontece por trás.</p>
        <h3>Posso usar em servidor com plugins?</h3><p>Sim. O motor é só mais um plugin e não substitui os outros.</p>
        <h3>Posso compartilhar meus plugins?</h3><p>Sim! Exporte o JSON e envie para outra pessoa. Ela só precisa ter o motor instalado.</p>
        <h3>Vai funcionar na Bedrock?</h3><p>Não. Este projeto é exclusivo para Minecraft Java Edition com Bukkit/Spigot/Paper.</p>
        <h3>Posso criar recipes, menus e scores?</h3><p>Ainda não nesta versão. Esses recursos estão planejados para versões futuras.</p>`,
        en: `<h3>Do I have to pay?</h3><p>No. The site and the engine are free and open source.</p>
        <h3>Do I need to know how to code?</h3><p>No. You build blocks. If you want to learn more, the docs explain what happens behind the scenes.</p>
        <h3>Can I use it on a server with other plugins?</h3><p>Yes. The engine is just another plugin and doesn't replace the others.</p>
        <h3>Can I share my plugins?</h3><p>Yes! Export the JSON and send it to someone. They only need the engine installed.</p>
        <h3>Does it work on Bedrock?</h3><p>No. This project is for Minecraft Java Edition with Bukkit/Spigot/Paper only.</p>
        <h3>Can I create recipes, menus or scoreboards?</h3><p>Not in this version. Those are planned for future releases.</p>`,
      },
    },
    {
      id: 'enchants',
      title: { pt: 'Encantos, habilidades e .mcfunction', en: 'Enchants, abilities and .mcfunction' },
      body: {
        pt: `<h3>Encantamentos personalizados</h3><p>Na categoria <strong>Encantos</strong>, use <strong>Criar encantamento</strong> para dar um id, um nome e habilidades. O campo <em>aplicar em</em> aceita <strong>item específico</strong> (id do item ou material) ou <strong>qualquer item</strong>. Alvos como <code>AXE</code>, <code>PICKAXE</code>, <code>SHOVEL</code>, <code>HOE</code> e <code>SWORD</code> valem para qualquer ferramenta desse tipo; deixe vazio para valer para tudo.</p>
        <p>Para colocar o encanto em um item criado, preencha o campo <strong>encantos</strong> do bloco <strong>Criar item</strong> com <code>id:nível</code> (ex.: <code>lenha_infinita:1</code>). Para dar o encanto em qualquer item na mão, use a ação <strong>Aplicar encanto personalizado</strong>.</p>
        <h3>Habilidades em uma ação</h3><p>Cada habilidade (clique direito, clique esquerdo ou ao quebrar bloco) carrega uma sequência de blocos de ação. Você pode encadear quantos quiser: uma única habilidade executa a série inteira. A condição <strong>item na mão tem o encanto</strong> permite criar comportamentos diferentes conforme o encanto equipado.</p>
        <h3>Mineração em área</h3><ul><li><strong>Quebrar árvore inteira</strong>: percorre troncos conectados e folhas próximas até o limite.</li><li><strong>Quebrar veio inteiro</strong>: percorre blocos do mesmo tipo conectados ao bloco quebrado.</li><li><strong>Quebrar área</strong>: raio 1 gera 3x3, raio 2 gera 5x5 (limite padrão 9).</li></ul>
        <p>Todos têm limite de blocos para proteger o servidor e funcionam dentro de uma habilidade <strong>ao quebrar bloco</strong> (de item ou de encanto). Os drops são entregues normalmente.</p>
        <h3>.mcfunction</h3><p>A ação <strong>Executar .mcfunction</strong> roda várias linhas de comando em sequência. Separe os comandos com <code>;</code> ou quebras de linha, use <code>#</code> para comentários e placeholders como <code>$player</code> e <code>$arg0</code>. Com a origem <strong>pedir no chat</strong>, o jogador digita o texto do script no chat depois de executar o comando.</p>
        <div class="doc-callout doc-warning"><strong>Segurança:</strong>Cada linha é executada como console. Use permissões no comando que dispara o script para limitar quem pode usá-lo.</div>`,
        en: `<h3>Custom enchantments</h3><p>In the <strong>Enchantments</strong> category, use <strong>Create enchantment</strong> to set an id, a name and abilities. The <em>apply to</em> field accepts a <strong>specific item</strong> (item id or material) or <strong>any item</strong>. Targets such as <code>AXE</code>, <code>PICKAXE</code>, <code>SHOVEL</code>, <code>HOE</code> and <code>SWORD</code> match any tool of that type; leave it empty to match everything.</p>
        <p>To put the enchant on a created item, fill the <strong>enchants</strong> field of <strong>Create item</strong> with <code>id:level</code> (e.g. <code>lenha_infinita:1</code>). To enchant any held item, use the <strong>Apply custom enchantment</strong> action.</p>
        <h3>Abilities with an action list</h3><p>Each ability (right click, left click or when breaking a block) carries a sequence of action blocks. You can chain as many as you want: one ability runs the whole series. The <strong>held item has enchantment</strong> condition lets you branch based on the equipped enchant.</p>
        <h3>Area mining</h3><ul><li><strong>Break whole tree</strong>: walks connected logs and nearby leaves up to the limit.</li><li><strong>Break whole vein</strong>: walks connected blocks of the same type.</li><li><strong>Break area</strong>: radius 1 creates 3x3, radius 2 creates 5x5 (default limit 9).</li></ul>
        <p>All have a block limit to protect the server and work inside a <strong>when breaking a block</strong> ability (item or enchant). Drops are delivered normally.</p>
        <h3>.mcfunction</h3><p>The <strong>Run .mcfunction</strong> action executes several command lines in sequence. Separate commands with <code>;</code> or line breaks, use <code>#</code> for comments and placeholders such as <code>$player</code> and <code>$arg0</code>. With the <strong>ask in chat</strong> source, the player types the script text in chat after running the command.</p>
        <div class="doc-callout doc-warning"><strong>Security:</strong> every line runs as console. Add a permission to the command that triggers the script to limit who can use it.</div>`,
      },
    },
    {
      id: 'gui',
      title: { pt: 'Interfaces (GUI)', en: 'Interfaces (GUI)' },
      body: {
        pt: `<h3>Criando uma interface</h3><p>Na categoria <strong>Interfaces</strong>, use <strong>Criar interface</strong> para definir id, título e quantidade de slots (9 a 54, múltiplos de 9). A prévia no painel lateral mostra exatamente como a janela aparecerá no jogo, com os itens nos seus slots.</p>
        <p>Dentro da interface, encaixe blocos <strong>Item na interface</strong>. Cada bloco define o slot, o item (id de um item criado ou um material do Minecraft), a quantidade, se o jogador pode pegar e o que acontece ao clicar:</p>
        <ul><li><strong>nada</strong>: sem ação (com "pode pegar = não", o slot fica protegido).</li><li><strong>dar cópia do item</strong>: entrega uma cópia e mantém o item na janela — ideal para kits infinitos.</li><li><strong>abrir interface</strong>: abre outra janela pelo id.</li><li><strong>executar ações</strong>: roda a sequência de blocos encaixados no slot.</li><li><strong>fechar</strong>: fecha a janela.</li></ul>
        <h3>Abrindo a interface</h3><p>Use a ação <strong>Abrir interface</strong> dentro de um comando (ou de qualquer outra habilidade) com o id da janela. A ação <strong>Dar o item clicado</strong> também pode ser usada dentro das ações de um slot.</p>
        <div class="doc-callout"><strong>Dica:</strong> o tutorial de kits monta uma janela completa com itens protegidos, duplicação e botão de fechar. Use-o como ponto de partida.</div>`,
        en: `<h3>Creating an interface</h3><p>In the <strong>Interfaces</strong> category, use <strong>Create interface</strong> to set an id, a title and the slot count (9 to 54, multiples of 9). The side-panel preview shows exactly how the window will look in game, with the items in their slots.</p>
        <p>Inside the interface, snap <strong>Item in interface</strong> blocks. Each block sets the slot, the item (a created item id or a Minecraft material), the amount, whether the player can take it and what happens on click:</p>
        <ul><li><strong>nothing</strong>: no action (with "can take = no", the slot is protected).</li><li><strong>give a copy</strong>: hands out a copy and keeps the item in the window — perfect for infinite kits.</li><li><strong>open interface</strong>: opens another window by id.</li><li><strong>run actions</strong>: runs the block sequence snapped into the slot.</li><li><strong>close</strong>: closes the window.</li></ul>
        <h3>Opening the interface</h3><p>Use the <strong>Open interface</strong> action inside a command (or any ability) with the window id. The <strong>Give the clicked item</strong> action can also be used inside a slot's action list.</p>
        <div class="doc-callout"><strong>Tip:</strong> the kits tutorial builds a complete window with protected items, duplication and a close button. Use it as a starting point.</div>`,
      },
    },
  ];

  global.BlockCraftDocs = SECTIONS;
})(window);
