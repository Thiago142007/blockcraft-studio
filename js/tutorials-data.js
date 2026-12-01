/* BlockCraft Studio — Conteúdo dos tutoriais (PT / EN) */
(function (global) {
  'use strict';

  const TUTORIALS = [
    {
      id: 'hello',
      level: 'beginner',
      minutes: 4,
      icon: '💬',
      example: 'hello',
      title: { pt: 'Seu primeiro comando: /ola', en: 'Your first command: /hello' },
      desc: {
        pt: 'Crie um comando que responde ao jogador com uma mensagem.',
        en: 'Create a command that replies to the player with a message.',
      },
      objective: {
        pt: 'Ao digitar /ola, o jogador deve ver "Olá, <seu nome>!".',
        en: 'Typing /hello should show "Hello, <your name>!" to the player.',
      },
      steps: [
        {
          title: { pt: '1. Abra o editor', en: '1. Open the editor' },
          text: { pt: 'Clique em "Abrir o editor" no início da página (ou use o menu Editor).', en: 'Click "Open the editor" on the home page (or use the Editor menu).' },
        },
        {
          title: { pt: '2. Pegue o bloco de comando', en: '2. Grab the command block' },
          text: { pt: 'Na categoria Comandos, arraste o bloco "comando /" para a área de trabalho.', en: 'In the Commands category, drag the "command /" block into the workspace.' },
        },
        {
          title: { pt: '3. Escolha o nome', en: '3. Choose the name' },
          text: { pt: 'Troque o texto "ola" pelo nome que quiser. Deixe a permissão vazia para qualquer pessoa usar.', en: 'Replace "ola" with the name you want. Leave permission empty so everyone can use it.' },
        },
        {
          title: { pt: '4. Adicione uma ação', en: '4. Add an action' },
          text: { pt: 'Em Ações, pegue "Enviar mensagem para" e encaixe dentro do espaço "ao executar" do comando.', en: 'In Actions, grab "Send message to" and snap it into the command’s "on execute" input.' },
        },
        {
          title: { pt: '5. Escreva a mensagem', en: '5. Write the message' },
          text: { pt: 'Em Dados, pegue "texto" e encaixe na ação. Escreva: Olá, $player!', en: 'In Data, grab "text" and plug it into the action. Type: Hello, $player!' },
        },
        {
          title: { pt: '6. Exporte e instale', en: '6. Export and install' },
          text: { pt: 'Clique em "Exportar .json", coloque o arquivo na pasta do motor e use /blockcraft reload.', en: 'Click "Export .json", drop the file into the engine folder and use /blockcraft reload.' },
        },
      ],
      tip: {
        pt: '$player é um placeholder: na hora da execução ele vira o nome de quem digitou o comando.',
        en: '$player is a placeholder: at runtime it becomes the name of whoever ran the command.',
      },
      result: {
        pt: 'O jogador vê a mensagem colorida no chat e mais ninguém é avisado.',
        en: 'The player sees the message in chat and nobody else is notified.',
      },
    },
    {
      id: 'kit',
      level: 'beginner',
      minutes: 9,
      icon: '🎁',
      example: 'kit',
      title: { pt: 'Sistema de kits com interface', en: 'Kit system with a GUI' },
      desc: {
        pt: 'Crie itens, monte uma interface protegida e abra tudo com um comando.',
        en: 'Create items, build a protected interface and open it all with one command.',
      },
      objective: {
        pt: '/kits abre uma janela com 9 slots. Clicar em um item protegido dá uma cópia infinitamente; o slot 8 fecha a janela.',
        en: '/kits opens a 9-slot window. Clicking a protected item gives an infinite copy; slot 8 closes the window.',
      },
      guiPreview: {
        title: { pt: 'Kits do Servidor', en: 'Server Kits' },
        slots: 9,
        items: [
          { slot: 0, item: { pt: 'Kit Inicial', en: 'Starter Kit' }, pickup: false, onClick: 'give' },
          { slot: 1, item: { pt: 'Kit VIP', en: 'VIP Kit' }, pickup: false, onClick: 'give' },
          { slot: 8, item: { pt: 'Fechar', en: 'Close' }, pickup: false, onClick: 'close' },
        ],
      },
      steps: [
        {
          title: { pt: '1. Crie os itens', en: '1. Create the items' },
          text: { pt: 'Em Itens, crie "kit_inicial" (CHEST) e "vip_kit" (DIAMOND_SWORD). O id é usado na interface.', en: 'In Items, create "kit_inicial" (CHEST) and "vip_kit" (DIAMOND_SWORD). The id is used in the interface.' },
        },
        {
          title: { pt: '2. Crie a interface', en: '2. Create the interface' },
          text: { pt: 'Na categoria Interfaces, pegue "Criar interface". Use id kits, título §8Kits do Servidor e 9 slots.', en: 'In the Interfaces category, grab "Create interface". Use id kits, title §8Server Kits and 9 slots.' },
        },
        {
          title: { pt: '3. Configure os slots', en: '3. Configure the slots' },
          text: { pt: 'Encaixe blocos "Item na interface": slot 0 com kit_inicial, slot 1 com vip_kit. Marque "não (protegido)" e "dar cópia do item".', en: 'Snap "Item in interface" blocks: slot 0 with kit_inicial, slot 1 with vip_kit. Set "no (protected)" and "give a copy".' },
        },
        {
          title: { pt: '4. Botão de fechar', en: '4. Close button' },
          text: { pt: 'No slot 8, use RED_STAINED_GLASS_PANE com "não (protegido)" e ação "fechar".', en: 'In slot 8, use RED_STAINED_GLASS_PANE with "no (protected)" and the "close" action.' },
        },
        {
          title: { pt: '5. Abra com um comando', en: '5. Open with a command' },
          text: { pt: 'Crie /kits e coloque a ação "Abrir interface" com o texto kits dentro dela.', en: 'Create /kits and put the "Open interface" action with the text kits inside it.' },
        },
      ],
      tip: {
        pt: 'A prévia ao lado mostra a janela como ela aparece no jogo. Itens protegidos não podem ser arrastados; "dar cópia" deixa o kit disponível sempre.',
        en: 'The preview shows the window as it appears in game. Protected items cannot be dragged; "give a copy" keeps the kit available forever.',
      },
      result: {
        pt: '/kits abre a janela, cada clique entrega o item e a janela permanece igual. O botão vermelho fecha.',
        en: '/kits opens the window, each click delivers the item and the window stays the same. The red button closes it.',
      },
    },
    {
      id: 'wand',
      level: 'intermediate',
      minutes: 8,
      icon: '🪄',
      example: 'wand',
      title: { pt: 'Item com habilidade', en: 'An item with an ability' },
      desc: {
        pt: 'Crie uma varinha que cura com clique direito e alimenta com clique esquerdo.',
        en: 'Create a wand that heals on right click and feeds on left click.',
      },
      objective: {
        pt: 'A varinha deve curar o jogador ao clique direito e dar comida ao clique esquerdo.',
        en: 'The wand should heal the player on right click and feed them on left click.',
      },
      steps: [
        {
          title: { pt: '1. Crie a varinha', en: '1. Create the wand' },
          text: { pt: 'Use um bloco "Criar item" com material BLAZE_ROD e id varinha.', en: 'Use a "Create item" block with BLAZE_ROD material and id wand.' },
        },
        {
          title: { pt: '2. Abra as habilidades', en: '2. Open the abilities' },
          text: { pt: 'Dentro do espaço "habilidades", encaixe um bloco "Quando".', en: 'Inside the "abilities" input, snap a "When" block.' },
        },
        {
          title: { pt: '3. Clique direito', en: '3. Right click' },
          text: { pt: 'Escolha "clique direito" e coloque as ações "Curar jogador" e "Enviar mensagem".', en: 'Choose "right click" and add the actions "Heal player" and "Send message".' },
        },
        {
          title: { pt: '4. Clique esquerdo', en: '4. Left click' },
          text: { pt: 'Encaixe um segundo bloco "Quando" abaixo do primeiro e escolha "clique esquerdo".', en: 'Snap a second "When" block below the first one and choose "left click".' },
        },
        {
          title: { pt: '5. Entregue a varinha', en: '5. Give the wand' },
          text: { pt: 'Crie um comando /varinha com a ação "Dar item" para testar rapidamente.', en: 'Create a /wand command with a "Give item" action for quick testing.' },
        },
      ],
      tip: {
        pt: 'Use § na frente da cor para colorir o nome: §c vermelho, §a verde, §d roxo.',
        en: 'Use § before a color code to color the name: §c red, §a green, §d purple.',
      },
      result: {
        pt: 'Segurar a varinha e clicar dispara a habilidade correspondente.',
        en: 'Holding the wand and clicking triggers the matching ability.',
      },
    },
    {
      id: 'welcome',
      level: 'beginner',
      minutes: 5,
      icon: '👋',
      example: 'welcome',
      title: { pt: 'Mensagem de boas-vindas', en: 'Welcome message' },
      desc: {
        pt: 'Use eventos para avisar o servidor quando alguém entra ou sai.',
        en: 'Use events to notify the server when someone joins or leaves.',
      },
      objective: {
        pt: 'Toda entrada deve tocar um som e enviar uma mensagem para todos.',
        en: 'Every join should play a sound and send a message to everyone.',
      },
      steps: [
        {
          title: { pt: '1. Pegue um evento', en: '1. Grab an event' },
          text: { pt: 'Na categoria Eventos, arraste "Quando" para o workspace.', en: 'In the Events category, drag "When" into the workspace.' },
        },
        {
          title: { pt: '2. Escolha o gatilho', en: '2. Pick the trigger' },
          text: { pt: 'Selecione "jogador entra" no menu do bloco.', en: 'Select "player joins" in the block’s dropdown.' },
        },
        {
          title: { pt: '3. Envie para todos', en: '3. Send to everyone' },
          text: { pt: 'Coloque "Enviar mensagem para" e mude o alvo para "todos os jogadores".', en: 'Add "Send message to" and change the target to "every player".' },
        },
        {
          title: { pt: '4. Toque um som', en: '4. Play a sound' },
          text: { pt: 'Encaixe "Tocar som" abaixo da mensagem para dar mais destaque.', en: 'Snap "Play sound" below the message to make it stand out.' },
        },
        {
          title: { pt: '5. Repita para a saída', en: '5. Repeat for leaving' },
          text: { pt: 'Crie outro evento com "jogador sai" e uma mensagem de despedida.', en: 'Create another event with "player quits" and a goodbye message.' },
        },
      ],
      tip: {
        pt: 'Deixe o filtro vazio para que o evento aconteça sempre.',
        en: 'Leave the filter empty so the event always happens.',
      },
      result: {
        pt: 'O chat recebe o aviso e um som toca para todos quando alguém entra.',
        en: 'Chat receives the notice and a sound plays for everyone on join.',
      },
    },
    {
      id: 'moderation',
      level: 'intermediate',
      minutes: 6,
      icon: '🛡️',
      example: 'moderation',
      title: { pt: 'Moderando o chat', en: 'Moderating chat' },
      desc: {
        pt: 'Expulse automaticamente quem escrever uma palavra proibida.',
        en: 'Automatically kick anyone who types a forbidden word.',
      },
      objective: {
        pt: 'Ao citar "palavrao" no chat, o jogador é expulso com um motivo.',
        en: 'Typing "badword" in chat kicks the player with a reason.',
      },
      steps: [
        {
          title: { pt: '1. Evento de chat', en: '1. Chat event' },
          text: { pt: 'Crie um evento "jogador fala no chat".', en: 'Create a "player chats" event.' },
        },
        {
          title: { pt: '2. Use o filtro', en: '2. Use the filter' },
          text: { pt: 'No campo "filtro", escreva a palavra proibida em minúsculas.', en: 'In the "filter" field, type the forbidden word in lowercase.' },
        },
        {
          title: { pt: '3. Adicione a punição', en: '3. Add the punishment' },
          text: { pt: 'Coloque a ação "Expulsar jogador" com um motivo usando um bloco de texto.', en: 'Add the "Kick player" action with a reason using a text block.' },
        },
        {
          title: { pt: '4. Aviso global', en: '4. Global notice' },
          text: { pt: 'Encaixe "Enviar mensagem" com alvo "todos os jogadores" abaixo do kick.', en: 'Snap "Send message" with target "every player" below the kick.' },
        },
      ],
      tip: {
        pt: 'O filtro ignora maiúsculas e minúsculas, então "PALAVRAO" também é detectado.',
        en: 'The filter ignores letter case, so "BADWORD" is detected too.',
      },
      result: {
        pt: 'O jogador sai do servidor e os demais veem o aviso no chat.',
        en: 'The player leaves the server and everyone else sees the notice.',
      },
    },
    {
      id: 'vip',
      level: 'intermediate',
      minutes: 7,
      icon: '💎',
      example: 'vip',
      title: { pt: 'Sistema VIP com título e habilidades', en: 'VIP system with titles and abilities' },
      desc: {
        pt: 'Use os blocos novos: título, barra de ação, gamemode, XP e condição de item.',
        en: 'Use the new blocks: title, action bar, gamemode, XP and item condition.',
      },
      objective: {
        pt: 'O comando /vip (com permissão vip.vip) deve dar um título, modo criativo, XP e uma espada com habilidade.',
        en: 'The /vip command (permission vip.vip) should show a title, creative mode, XP and a sword with an ability.',
      },
      steps: [
        {
          title: { pt: '1. Crie a espada VIP', en: '1. Create the VIP sword' },
          text: { pt: 'Use "Criar item" com material DIAMOND_SWORD e id vip_kit.', en: 'Use "Create item" with DIAMOND_SWORD material and id vip_kit.' },
        },
        {
          title: { pt: '2. Barra de ação', en: '2. Action bar' },
          text: { pt: 'Dentro de uma habilidade de clique direito, coloque "Mensagem na barra de ação".', en: 'Inside a right-click ability, add an "Action bar message".' },
        },
        {
          title: { pt: '3. Monte o /vip', en: '3. Build /vip' },
          text: { pt: 'Crie um comando com permissão vip.vip e encadeie: título, mudar modo de jogo, dar experiência e dar item.', en: 'Create a command with permission vip.vip and chain: title, change game mode, give experience and give item.' },
        },
        {
          title: { pt: '4. Condição de item', en: '4. Item condition' },
          text: { pt: 'Use "Se" com "jogador tem o item" para avisar quem já possui o kit.', en: 'Use "If" with "player has item" to warn players who already own the kit.' },
        },
      ],
      tip: {
        pt: 'O bloco "quantidade de argumentos" também pode ser usado para validar comandos como /vip Steve.',
        en: 'The "argument count" block can also validate commands like /vip Steve.',
      },
      result: {
        pt: 'O jogador recebe o título, vira criativo, ganha XP e a espada mostra a mensagem ao clique direito.',
        en: 'The player sees the title, turns creative, gains XP and the sword shows the message on right click.',
      },
    },
    {
      id: 'tree',
      level: 'intermediate',
      minutes: 8,
      icon: '🪓',
      example: 'tree',
      title: { pt: 'Encanto: derrubar a árvore inteira', en: 'Enchantment: chop the whole tree' },
      desc: {
        pt: 'Crie um encantamento personalizado que faz um machado derrubar a árvore inteira.',
        en: 'Create a custom enchantment that lets an axe chop down the whole tree.',
      },
      objective: {
        pt: 'Ao quebrar qualquer bloco de madeira com o machado, todos os blocos conectados da árvore são quebrados (limite 128).',
        en: 'Breaking any wood block with the axe breaks all connected tree blocks (limit 128).',
      },
      steps: [
        {
          title: { pt: '1. Defina o encantamento', en: '1. Define the enchantment' },
          text: { pt: 'Na categoria Encantos, pegue "Criar encantamento". Use id lenha_infinita, aplicar em "qualquer item" e alvo AXE.', en: 'In the Enchantments category, grab "Create enchantment". Use id lenha_infinita, apply to "any item" and target AXE.' },
        },
        {
          title: { pt: '2. Adicione a habilidade', en: '2. Add the ability' },
          text: { pt: 'Dentro do encanto, encaixe uma habilidade "ao quebrar bloco" com o bloco "Quebrar árvore inteira" (limite 128).', en: 'Inside the enchant, snap a "when breaking a block" ability with the "Break whole tree" block (limit 128).' },
        },
        {
          title: { pt: '3. Crie o machado', en: '3. Create the axe' },
          text: { pt: 'Em "Criar item", use material DIAMOND_AXE e preencha "encantos" com lenha_infinita:1.', en: 'In "Create item", use DIAMOND_AXE material and fill "enchants" with lenha_infinita:1.' },
        },
        {
          title: { pt: '4. Entregue o item', en: '4. Give the item' },
          text: { pt: 'Crie /machado com o bloco "Dar item" para testar no servidor.', en: 'Create /machado with a "Give item" block to test it on the server.' },
        },
      ],
      tip: {
        pt: 'O alvo AXE serve para qualquer machado. Use um id do seu item para limitar a um item específico; vazio vale para tudo.',
        en: 'Target AXE matches any axe. Use your item id to limit it to one item; empty matches everything.',
      },
      result: {
        pt: 'Um único golpe derruba tronco, galhos e folhas conectados, até o limite definido.',
        en: 'A single hit breaks the connected logs, branches and leaves, up to the configured limit.',
      },
    },
    {
      id: 'vein',
      level: 'intermediate',
      minutes: 7,
      icon: '⛏️',
      example: 'vein',
      title: { pt: 'Encanto: minerar o veio inteiro', en: 'Enchantment: mine the whole vein' },
      desc: {
        pt: 'Uma picareta que quebra minério conectado com um limite seguro.',
        en: 'A pickaxe that breaks connected ore with a safe limit.',
      },
      objective: {
        pt: 'Ao quebrar um minério, o veio inteiro do mesmo tipo é minerado (máximo 64 blocos).',
        en: 'Breaking an ore mines the whole vein of the same type (max 64 blocks).',
      },
      steps: [
        {
          title: { pt: '1. Novo encantamento', en: '1. New enchantment' },
          text: { pt: 'Crie o encanto veio_rapido com alvo PICKAXE.', en: 'Create the veio_rapido enchant with target PICKAXE.' },
        },
        {
          title: { pt: '2. Habilidade de mineração', en: '2. Mining ability' },
          text: { pt: 'Use "ao quebrar bloco" + "Quebrar veio inteiro" com limite 64.', en: 'Use "when breaking a block" + "Break whole vein" with limit 64.' },
        },
        {
          title: { pt: '3. Aplique ao item', en: '3. Apply to the item' },
          text: { pt: 'No item DIAMOND_PICKAXE, coloque veio_rapido:1 no campo "encantos".', en: 'On the DIAMOND_PICKAXE item, put veio_rapido:1 in the "enchants" field.' },
        },
      ],
      tip: {
        pt: 'Use o limite para controlar o impacto no servidor. Blocos de tipos diferentes não entram no mesmo veio.',
        en: 'Use the limit to control server impact. Blocks of different types are not part of the same vein.',
      },
      result: {
        pt: 'Um clique mineraliza o veio inteiro e todos os drops são entregues ao jogador.',
        en: 'One click mines the whole vein and all drops are given to the player.',
      },
    },
    {
      id: 'radius',
      level: 'intermediate',
      minutes: 6,
      icon: '🧱',
      example: 'radius',
      title: { pt: 'Ferramenta que quebra 3x3', en: 'Tool that breaks 3x3' },
      desc: {
        pt: 'Um encantamento de área para criar um martelo ou picareta 3x3.',
        en: 'An area enchantment to create a 3x3 hammer or pickaxe.',
      },
      objective: {
        pt: 'Cada bloco quebrado com a ferramenta também quebra os blocos vizinhos em uma área 3x3.',
        en: 'Each block broken with the tool also breaks neighbouring blocks in a 3x3 area.',
      },
      steps: [
        {
          title: { pt: '1. Encanto de área', en: '1. Area enchant' },
          text: { pt: 'Crie o encanto area3x3 aplicado a qualquer item (alvo vazio).', en: 'Create the area3x3 enchant applied to any item (empty target).' },
        },
        {
          title: { pt: '2. Bloco de área', en: '2. Area block' },
          text: { pt: 'Na habilidade "ao quebrar bloco", use "Quebrar área" com raio 1 e limite 9.', en: 'In the "when breaking a block" ability, use "Break area" with radius 1 and limit 9.' },
        },
        {
          title: { pt: '3. Teste', en: '3. Test' },
          text: { pt: 'Dê o item com /martelo e quebre um bloco para ver a área 3x3.', en: 'Give the item with /martelo and break a block to see the 3x3 area.' },
        },
      ],
      tip: {
        pt: 'Raio 2 gera 5x5. Aumente o limite junto com o raio para não deixar blocos sem quebrar.',
        en: 'Radius 2 creates 5x5. Increase the limit along with the radius so no blocks are skipped.',
      },
      result: {
        pt: 'A ferramenta abre um buraco 3x3 por clique, como um martelo de Minecraft.',
        en: 'The tool digs a 3x3 hole per click, like a Minecraft hammer.',
      },
    },
    {
      id: 'functions',
      level: 'intermediate',
      minutes: 6,
      icon: '📜',
      example: 'functions',
      title: { pt: 'Executando .mcfunction', en: 'Running .mcfunction' },
      desc: {
        pt: 'Rode vários comandos de uma vez ou deixe o jogador escrever o script no chat.',
        en: 'Run several commands at once or let the player type the script in chat.',
      },
      objective: {
        pt: '/power executa três comandos; /script pede no chat o texto do .mcfunction do jogador.',
        en: '/power runs three commands; /script asks in chat for the player’s .mcfunction text.',
      },
      steps: [
        {
          title: { pt: '1. Comando de teste', en: '1. Test command' },
          text: { pt: 'Crie /power com permissão op e encaixe "Executar .mcfunction" com origem "escrito aqui".', en: 'Create /power with op permission and snap "Run .mcfunction" with source "written here".' },
        },
        {
          title: { pt: '2. Escreva os comandos', en: '2. Write the commands' },
          text: { pt: 'No texto, use ; entre os comandos: say $player usou /power;give $player diamond 1.', en: 'In the text, use ; between commands: say $player used /power;give $player diamond 1.' },
        },
        {
          title: { pt: '3. Script pelo chat', en: '3. Script from chat' },
          text: { pt: 'Crie /script com o mesmo bloco, mas origem "pedir no chat".', en: 'Create /script with the same block, but source "ask in chat".' },
        },
      ],
      tip: {
        pt: 'Placeholders como $player, $arg0 e $x funcionam dentro das linhas do .mcfunction.',
        en: 'Placeholders such as $player, $arg0 and $x work inside .mcfunction lines.',
      },
      result: {
        pt: 'Vários comandos rodam em sequência como se fossem um arquivo de datapack.',
        en: 'Several commands run in sequence as if they were a datapack file.',
      },
    },
    {
      id: 'race',
      level: 'beginner',
      minutes: 5,
      icon: '🧝',
      example: 'race',
      title: { pt: 'Criando sua primeira raça', en: 'Creating your first race' },
      desc: { pt: 'Defina uma raça com nome, ícone e um efeito passivo.', en: 'Define a race with name, icon and a passive effect.' },
      objective: {
        pt: 'Criar a raça Elfo com regeneração passiva ao entrar no servidor.',
        en: 'Create the Elf race with passive regeneration on join.',
      },
      steps: [
        { title: { pt: '1. Abra Raças', en: '1. Open Races' }, text: { pt: 'Pegue o bloco "Criar raça" na nova categoria Raças.', en: 'Grab the "Create race" block in the new Races category.' } },
        { title: { pt: '2. Preencha os dados', en: '2. Fill in the data' }, text: { pt: 'Use id elfo, nome Elfo e ícone EMERALD.', en: 'Use id elf, name Elf and icon EMERALD.' } },
        { title: { pt: '3. Passivo', en: '3. Passive' }, text: { pt: 'Coloque "Aplicar efeito" REGENERATION dentro do espaço "passivo".', en: 'Put an "Apply effect" REGENERATION block inside "passive".' } },
        { title: { pt: '4. Teste', en: '4. Test' }, text: { pt: 'Use /blockcraft race ou /race para ver sua raça atual.', en: 'Use /blockcraft race or /race to see your current race.' } },
      ],
      tip: { pt: 'A raça fica salva no PDC do jogador e volta após reconectar.', en: 'The race is stored in the player PDC and returns after reconnecting.' },
      result: { pt: 'O jogador recebe regeneração automaticamente ao entrar.', en: 'The player receives regeneration automatically on join.' },
    },
    {
      id: 'raceability',
      level: 'intermediate',
      minutes: 7,
      icon: '✨',
      example: 'raceability',
      title: { pt: 'Raça com habilidade', en: 'Race with ability' },
      desc: { pt: 'Vincule uma habilidade de cura à raça Elfo.', en: 'Link a healing ability to the Elf race.' },
      objective: {
        pt: 'Apenas elfos podem usar /cura ou clique direito sem item para curar.',
        en: 'Only elves can use /cura or right click with no item to heal.',
      },
      steps: [
        { title: { pt: '1. Crie a habilidade', en: '1. Create the ability' }, text: { pt: 'Em Habilidades, pegue "Criar habilidade" com id cura e gatilho clique direito.', en: 'In Abilities, grab "Create ability" with id heal and right-click trigger.' } },
        { title: { pt: '2. Atalho e cooldown', en: '2. Shortcut and cooldown' }, text: { pt: 'Defina atalho cura e cooldown 10 segundos.', en: 'Set shortcut heal and 10 second cooldown.' } },
        { title: { pt: '3. Corpo', en: '3. Body' }, text: { pt: 'Coloque "Curar jogador" e uma mensagem dentro da habilidade.', en: 'Put "Heal player" and a message inside the ability.' } },
        { title: { pt: '4. Vincule à raça', en: '4. Link to the race' }, text: { pt: 'Dentro da raça, encaixe "Habilidade da raça" com id cura.', en: 'Inside the race, snap a "Race ability" block with id heal.' } },
      ],
      tip: { pt: 'O campo raça na habilidade restringe quem pode ativá-la.', en: 'The race field on the ability restricts who can trigger it.' },
      result: { pt: 'Somente a raça escolhada ativa a cura.', en: 'Only the chosen race triggers the heal.' },
    },
    {
      id: 'abilities',
      level: 'intermediate',
      minutes: 6,
      icon: '⌨️',
      example: 'abilities',
      title: { pt: 'Habilidades por atalho e clique sem item', en: 'Abilities by shortcut and no-item click' },
      desc: { pt: 'Ative habilidades com /fogo e ao agachar, sem segurar nenhum item.', en: 'Trigger abilities with /fire and by sneaking, holding no item.' },
      objective: {
        pt: 'Criar duas habilidades: /fogo (comando) e velocidade ao agachar.',
        en: 'Create two abilities: /fire (command) and speed on sneak.',
      },
      steps: [
        { title: { pt: '1. Habilidade de comando', en: '1. Command ability' }, text: { pt: 'Crie uma habilidade com gatilho "usar atalho" e atalho fogo.', en: 'Create an ability with "use shortcut" trigger and shortcut fire.' } },
        { title: { pt: '2. Ações', en: '2. Actions' }, text: { pt: 'Coloque título e som dentro dela.', en: 'Put a title and sound inside it.' } },
        { title: { pt: '3. Agachar', en: '3. Sneak' }, text: { pt: 'Crie outra com gatilho "agachar" e ação "Aplicar efeito" SPEED.', en: 'Create another with "sneak" trigger and "Apply effect" SPEED.' } },
        { title: { pt: '4. Sem item', en: '4. No item' }, text: { pt: 'Cliques no ar sem item também disparam habilidades de clique.', en: 'Clicks in the air with no item also trigger click abilities.' } },
      ],
      tip: { pt: 'O Bukkit não expõe teclas arbitrárias; use atalhos de comando, cliques, agachar e correr.', en: 'Bukkit does not expose arbitrary keys; use command shortcuts, clicks, sneak and sprint.' },
      result: { pt: '/fogo e agachar ativam habilidades diferentes com cooldown próprio.', en: '/fire and sneaking trigger different abilities with their own cooldowns.' },
    },
    {
      id: 'projectile',
      level: 'intermediate',
      minutes: 8,
      icon: '☄️',
      example: 'projectile',
      title: { pt: 'Projétil com block display', en: 'Projectile with block display' },
      desc: { pt: 'Crie um display personalizado e lance-o como projétil com dano.', en: 'Create a customized display and launch it as a damaging projectile.' },
      objective: {
        pt: 'O comando /atirar deve lançar uma bola de fogo que causa dano ao acertar.',
        en: 'The /atirar command should launch a fireball that damages on hit.',
      },
      steps: [
        { title: { pt: '1. Requisitos', en: '1. Requirements' }, text: { pt: 'Use Minecraft 1.20+ — block displays não existem em versões antigas.', en: 'Use Minecraft 1.20+ — block displays do not exist on older versions.' } },
        { title: { pt: '2. Crie o projétil', en: '2. Create the projectile' }, text: { pt: 'Em Displays, pegue "Criar projétil" e configure velocidade, gravidade, duração e dano.', en: 'In Displays, grab "Create projectile" and set speed, gravity, lifetime and damage.' } },
        { title: { pt: '3. Personalize', en: '3. Customize' }, text: { pt: 'O display é gerado automaticamente com material FIRE, brilho e escala pequena.', en: 'The display is generated automatically with FIRE material, glow and small scale.' } },
        { title: { pt: '4. Ao acertar', en: '4. On hit' }, text: { pt: 'Coloque ações em "ao acertar", como aplicar efeito.', en: 'Put actions in "on hit", such as applying an effect.' } },
        { title: { pt: '5. Lance', en: '5. Launch' }, text: { pt: 'Crie /atirar com a ação "Lançar projétil".', en: 'Create /atirar with the "Launch projectile" action.' } },
      ],
      tip: { pt: 'Projéteis são limitados a 400 ticks e desaparecem ao bater em bloco ou entidade.', en: 'Projectiles last up to 400 ticks and disappear on hitting a block or entity.' },
      result: { pt: 'Uma bola de fogo brilhante voa na direção do olhar e aplica dano/efeito.', en: 'A glowing fireball flies in the look direction and applies damage/effect.' },
    },
    {
      id: 'system',
      level: 'intermediate',
      minutes: 8,
      icon: '⚙️',
      example: 'system',
      title: { pt: 'Criando seu próprio sistema', en: 'Creating your own system' },
      desc: { pt: 'Use regras e variáveis salvas para montar um sistema do zero.', en: 'Use rules and saved variables to build a system from scratch.' },
      objective: {
        pt: 'Criar um sistema "RPG" que dá 10 de mana ao entrar e +1 ao falar no chat.',
        en: 'Create an "RPG" system that gives 10 mana on join and +1 on chat.',
      },
      steps: [
        { title: { pt: '1. Novo sistema', en: '1. New system' }, text: { pt: 'Na categoria Sistemas, pegue "Criar sistema" com id rpg.', en: 'In the Systems category, grab "Create system" with id rpg.' } },
        { title: { pt: '2. Regra de entrada', en: '2. Join rule' }, text: { pt: 'Encaixe uma regra com gatilho "jogador entra" e condição "valor salvo do jogador mana é igual a".', en: 'Snap a rule with "player joins" trigger and "player saved value mana equals" condition.' } },
        { title: { pt: '3. Ações', en: '3. Actions' }, text: { pt: 'Dentro da regra: "Salvar valor do jogador" mana = 10 e mensagem com $state:mana.', en: 'Inside the rule: "Save player value" mana = 10 and a message with $state:mana.' } },
        { title: { pt: '4. Regra do chat', en: '4. Chat rule' }, text: { pt: 'Crie outra regra com gatilho chat e ação "Alterar valor salvo" +1.', en: 'Create another rule with chat trigger and "Change saved value" +1.' } },
        { title: { pt: '5. Interfaces visuais', en: '5. Visual interfaces' }, text: { pt: 'Clique em "Editor de interfaces" na barra para montar menus arrastando slots.', en: 'Click "Interface editor" in the toolbar to build menus by arranging slots.' } },
      ],
      tip: { pt: '$state:mana mostra o valor salvo. $var:contador funciona só durante a execução.', en: '$state:mana shows the saved value. $var:counter works only during execution.' },
      result: { pt: 'O valor de mana persiste entre reconexões e pode ser usado em condições.', en: 'Mana persists across reconnects and can be used in conditions.' },
    },
  ];

  const PREVIEWS = {
    hello: [
      { label: { pt: 'comando /ola', en: 'command /hello' }, colour: 'green' },
      { label: { pt: 'ao executar → enviar mensagem', en: 'on execute → send message' }, colour: 'blue', indent: 18, connector: true },
      { label: { pt: 'texto "Olá, $player!"', en: 'text "Hello, $player!"' }, colour: 'teal', indent: 36 },
    ],
    kit: [
      { label: { pt: 'criar interface "kits" · 9 slots', en: 'create interface "kits" · 9 slots' }, colour: 'teal' },
      { label: { pt: 'slot 0: kit_inicial → dar cópia', en: 'slot 0: kit_inicial → give copy' }, colour: 'teal', indent: 18, connector: true },
      { label: { pt: 'slot 1: vip_kit → dar cópia', en: 'slot 1: vip_kit → give copy' }, colour: 'teal', indent: 18 },
      { label: { pt: 'slot 8: vidro → fechar', en: 'slot 8: glass → close' }, colour: 'teal', indent: 18 },
      { label: { pt: 'comando /kits → abrir interface', en: 'command /kits → open interface' }, colour: 'green' },
    ],
    wand: [
      { label: { pt: 'criar item "Varinha Mágica"', en: 'create item "Magic Wand"' }, colour: 'purple' },
      { label: { pt: 'ao clicar direito → curar', en: 'on right click → heal' }, colour: 'yellow', indent: 18, connector: true },
      { label: { pt: 'ao clicar esquerdo → alimentar', en: 'on left click → feed' }, colour: 'yellow', indent: 18, connector: true },
    ],
    welcome: [
      { label: { pt: 'quando jogador entra', en: 'when player joins' }, colour: 'yellow' },
      { label: { pt: 'mensagem para todos → tocar som', en: 'message to all → play sound' }, colour: 'blue', indent: 18, connector: true },
    ],
    moderation: [
      { label: { pt: 'quando jogador fala (filtro: palavrao)', en: 'when player chats (filter: badword)' }, colour: 'yellow' },
      { label: { pt: 'expulsar jogador → avisar todos', en: 'kick player → warn everyone' }, colour: 'blue', indent: 18, connector: true },
    ],
    vip: [
      { label: { pt: 'criar item "Espada VIP"', en: 'create item "VIP Sword"' }, colour: 'purple' },
      { label: { pt: 'comando /vip (permissão vip.vip)', en: 'command /vip (permission vip.vip)' }, colour: 'green' },
      { label: { pt: 'título → gamemode → XP → dar item', en: 'title → gamemode → XP → give item' }, colour: 'blue', indent: 18, connector: true },
    ],
    tree: [
      { label: { pt: 'encanto "Lenha Infinita" (alvo AXE)', en: 'enchant "Endless Wood" (target AXE)' }, colour: 'pink' },
      { label: { pt: 'ao quebrar bloco → quebrar árvore (128)', en: 'when breaking block → break tree (128)' }, colour: 'purple', indent: 18, connector: true },
      { label: { pt: 'item "Machado da Floresta" · lenha_infinita:1', en: 'item "Forest Axe" · lenha_infinita:1' }, colour: 'purple' },
    ],
    vein: [
      { label: { pt: 'encanto "Veio Rápido" (alvo PICKAXE)', en: 'enchant "Fast Vein" (target PICKAXE)' }, colour: 'pink' },
      { label: { pt: 'ao quebrar bloco → quebrar veio (64)', en: 'when breaking block → break vein (64)' }, colour: 'purple', indent: 18, connector: true },
      { label: { pt: 'item "Picareta do Veio" · veio_rapido:1', en: 'item "Vein Pickaxe" · veio_rapido:1' }, colour: 'purple' },
    ],
    radius: [
      { label: { pt: 'encanto "Área 3x3" (qualquer item)', en: 'enchant "3x3 Area" (any item)' }, colour: 'pink' },
      { label: { pt: 'ao quebrar bloco → quebrar área 3x3', en: 'when breaking block → break 3x3 area' }, colour: 'purple', indent: 18, connector: true },
      { label: { pt: 'item "Martelo 3x3" · area3x3:1', en: 'item "3x3 Hammer" · area3x3:1' }, colour: 'purple' },
    ],
    functions: [
      { label: { pt: 'comando /power (op)', en: 'command /power (op)' }, colour: 'green' },
      { label: { pt: 'executar .mcfunction → say; give; playsound', en: 'run .mcfunction → say; give; playsound' }, colour: 'blue', indent: 18, connector: true },
      { label: { pt: 'comando /script → pedir no chat', en: 'command /script → ask in chat' }, colour: 'green' },
    ],
    race: [
      { label: { pt: 'criar raça "Elfo"', en: 'create race "Elf"' }, colour: 'pink' },
      { label: { pt: 'passivo → aplicar REGENERATION', en: 'passive → apply REGENERATION' }, colour: 'blue', indent: 18, connector: true },
      { label: { pt: 'habilidade: cura', en: 'ability: heal' }, colour: 'pink', indent: 18 },
    ],
    raceability: [
      { label: { pt: 'criar habilidade "Cura" · clique direito', en: 'create ability "Heal" · right click' }, colour: 'pink' },
      { label: { pt: 'atalho /cura · cooldown 10s', en: 'shortcut /heal · cooldown 10s' }, colour: 'blue', indent: 18, connector: true },
      { label: { pt: 'raça "Elfo" → habilidade cura', en: 'race "Elf" → heal ability' }, colour: 'pink' },
    ],
    abilities: [
      { label: { pt: 'habilidade "Fogo" → atalho /fogo', en: 'ability "Fire" → shortcut /fire' }, colour: 'pink' },
      { label: { pt: 'título + som', en: 'title + sound' }, colour: 'blue', indent: 18, connector: true },
      { label: { pt: 'habilidade "Veloz" → agachar', en: 'ability "Swift" → sneak' }, colour: 'pink' },
    ],
    projectile: [
      { label: { pt: 'criar projétil "bola_fogo"', en: 'create projectile "fireball"' }, colour: 'teal' },
      { label: { pt: 'display FIRE · velocidade 1.2 · dano 6', en: 'FIRE display · speed 1.2 · damage 6' }, colour: 'blue', indent: 18, connector: true },
      { label: { pt: 'comando /atirar → lançar projétil', en: 'command /shoot → launch projectile' }, colour: 'green' },
    ],
    system: [
      { label: { pt: 'criar sistema "rpg"', en: 'create system "rpg"' }, colour: 'pink' },
      { label: { pt: 'regra entrada → salvar mana = 10', en: 'join rule → save mana = 10' }, colour: 'blue', indent: 18, connector: true },
      { label: { pt: 'regra chat → mana +1', en: 'chat rule → mana +1' }, colour: 'blue', indent: 18 },
    ],
  };

  TUTORIALS.forEach(function (item) {
    item.preview = PREVIEWS[item.example] || [];
  });

  global.BlockCraftTutorials = TUTORIALS;
})(window);
