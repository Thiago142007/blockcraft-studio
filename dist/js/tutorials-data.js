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
      minutes: 6,
      icon: '🎁',
      example: 'kit',
      title: { pt: 'Um comando que dá um item', en: 'A command that gives an item' },
      desc: {
        pt: 'Crie um item e um comando /kit que o entrega ao jogador.',
        en: 'Create an item and a /kit command that hands it to the player.',
      },
      objective: {
        pt: 'O comando /kit deve dar um baú chamado "Kit Inicial" e avisar o jogador.',
        en: 'The /kit command should give a chest named "Starter Kit" and notify the player.',
      },
      steps: [
        {
          title: { pt: '1. Crie o item', en: '1. Create the item' },
          text: { pt: 'Em Itens, pegue "Criar item". Preencha o nome, o id (ex.: kit_inicial) e escolha o material.', en: 'In Items, grab "Create item". Fill in the name, the id (e.g. starter_kit) and pick a material.' },
        },
        {
          title: { pt: '2. Escreva a descrição', en: '2. Write the lore' },
          text: { pt: 'Use | para separar cada linha da descrição. Ex.: Linha 1|Linha 2.', en: 'Use | to separate lore lines. Ex.: Line 1|Line 2.' },
        },
        {
          title: { pt: '3. Monte o comando', en: '3. Build the command' },
          text: { pt: 'Crie um bloco de comando com o nome kit e coloque duas ações dentro dele.', en: 'Create a command block named kit and put two actions inside it.' },
        },
        {
          title: { pt: '4. Avise e entregue', en: '4. Notify and give' },
          text: { pt: 'A primeira ação é "Enviar mensagem". A segunda é "Dar item" com o mesmo id do item criado.', en: 'The first action is "Send message". The second is "Give item" with the same id as the created item.' },
        },
        {
          title: { pt: '5. Teste no servidor', en: '5. Test on the server' },
          text: { pt: 'Depois de recarregar, digite /kit. O baú vai para o inventário do jogador.', en: 'After reloading, type /kit. The chest goes straight into the player’s inventory.' },
        },
      ],
      tip: {
        pt: 'O id do item precisa ser igual nos dois blocos. Use letras minúsculas, números, _ e -.',
        en: 'The item id must match in both blocks. Use lowercase letters, numbers, _ and -.',
      },
      result: {
        pt: 'O jogador recebe o item e lê uma mensagem de confirmação.',
        en: 'The player receives the item and reads a confirmation message.',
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
  ];

  global.BlockCraftTutorials = TUTORIALS;
})(window);
