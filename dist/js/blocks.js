/* BlockCraft Studio — Definição dos blocos customizados e da toolbox */
(function (global) {
  'use strict';

  const LABELS = {
    pt: {
      'blk.command': 'comando /',
      'blk.permission': 'permissão',
      'blk.do': 'ao executar',
      'blk.event': 'Quando',
      'blk.eventFilter': 'filtro (chat/bloco)',
      'blk.item': 'Criar item',
      'blk.itemId': 'id',
      'blk.material': 'material',
      'blk.lore': 'descrição',
      'blk.abilities': 'habilidades',
      'blk.ability': 'Quando',
      'blk.say': 'Enviar mensagem para',
      'blk.give': 'Dar item',
      'blk.amount': 'quantidade',
      'blk.console': 'Executar comando no console',
      'blk.sound': 'Tocar som',
      'blk.volume': 'volume',
      'blk.pitch': 'altura',
      'blk.teleport': 'Teleportar para X',
      'blk.heal': 'Curar jogador',
      'blk.feed': 'Alimentar jogador',
      'blk.effect': 'Aplicar efeito',
      'blk.duration': 'por',
      'blk.seconds': 'segundos, nível',
      'blk.kick': 'Expulsar jogador. Motivo:',
      'blk.setblock': 'Colocar bloco',
      'blk.at': 'em X',
      'blk.cancel': 'Cancelar evento',
      'blk.if': 'Se',
      'blk.then': 'então',
      'blk.else': 'senão',
      'blk.repeat': 'Repetir',
      'blk.times': 'vezes',
      'blk.text': 'texto',
      'blk.arg': 'argumento nº',
      'blk.playerName': 'nome do jogador',
      'blk.playerUuid': 'UUID do jogador',
      'blk.condArg': 'argumento nº',
      'blk.condArgIs': 'é igual a',
      'blk.condPerm': 'jogador tem permissão',
      'blk.condOp': 'jogador é operador (OP)',
      'blk.condChance': 'chance de',
      'blk.condName': 'nome do jogador é',
      'blk.condData': 'valor',
      'blk.condHasItem': 'jogador tem o item',
      'blk.condGamemode': 'modo de jogo é',
      'blk.condWorld': 'mundo do jogador é',
      'blk.level': 'nível do jogador',
      'blk.health': 'vida do jogador',
      'blk.posX': 'coordenada X do jogador',
      'blk.posY': 'coordenada Y do jogador',
      'blk.posZ': 'coordenada Z do jogador',
      'blk.argCount': 'quantidade de argumentos',
      'blk.xp': 'Dar experiência',
      'blk.gamemode': 'Mudar modo de jogo para',
      'blk.clear': 'Limpar inventário',
      'blk.enchant': 'Encantar item na mão',
      'blk.enchantLevel': 'nível',
      'blk.time': 'Definir horário para',
      'blk.weather': 'Definir clima para',
      'blk.title': 'Mostrar título',
      'blk.subtitle': 'subtítulo',
      'blk.stay': 'duração (s)',
      'blk.actionbar': 'Mensagem na barra de ação',
      'blk.permHint': 'vazio = todos | op = operadores | ex.: vip.vip',
      'blk.filterHint': 'Ex.: "palavra" ou "DIAMOND_ORE". Vazio = sempre.',
      'blk.argHint': '0 = primeiro argumento após o comando',
      'blk.repeatHint': 'Cuidado: números muito altos podem travar o servidor.',

      'evt.join': 'jogador entra',
      'evt.quit': 'jogador sai',
      'evt.chat': 'jogador fala no chat',
      'evt.break': 'jogador quebra bloco',
      'evt.place': 'jogador coloca bloco',
      'evt.death': 'jogador morre',
      'evt.respawn': 'jogador renasce',
      'gm.survival': 'sobrevivência',
      'gm.creative': 'criativo',
      'gm.adventure': 'aventura',
      'gm.spectator': 'espectador',
      'time.day': 'dia',
      'time.night': 'noite',
      'time.sunset': 'pôr do sol',
      'time.midnight': 'meia-noite',
      'weather.clear': 'limpo',
      'weather.rain': 'chuva',
      'weather.thunder': 'tempestade',
      'abil.right': 'clique direito',
      'abil.left': 'clique esquerdo',
      'abil.hold': 'ao segurar o item',
      'target.player': 'quem executou',
      'target.all': 'todos os jogadores',
      'target.console': 'console',

      'cat.commands': 'Comandos',
      'cat.events': 'Eventos',
      'cat.items': 'Itens',
      'cat.actions': 'Ações',
      'cat.data': 'Dados',
      'cat.conditions': 'Condições',
      'cat.logic': 'Lógica',
      'cat.text': 'Texto',
      'cat.math': 'Números',
    },
    en: {
      'blk.command': 'command /',
      'blk.permission': 'permission',
      'blk.do': 'on execute',
      'blk.event': 'When',
      'blk.eventFilter': 'filter (chat/block)',
      'blk.item': 'Create item',
      'blk.itemId': 'id',
      'blk.material': 'material',
      'blk.lore': 'lore',
      'blk.abilities': 'abilities',
      'blk.ability': 'When',
      'blk.say': 'Send message to',
      'blk.give': 'Give item',
      'blk.amount': 'amount',
      'blk.console': 'Run console command',
      'blk.sound': 'Play sound',
      'blk.volume': 'volume',
      'blk.pitch': 'pitch',
      'blk.teleport': 'Teleport to X',
      'blk.heal': 'Heal player',
      'blk.feed': 'Feed player',
      'blk.effect': 'Apply effect',
      'blk.duration': 'for',
      'blk.seconds': 'seconds, level',
      'blk.kick': 'Kick player. Reason:',
      'blk.setblock': 'Place block',
      'blk.at': 'at X',
      'blk.cancel': 'Cancel event',
      'blk.if': 'If',
      'blk.then': 'then',
      'blk.else': 'else',
      'blk.repeat': 'Repeat',
      'blk.times': 'times',
      'blk.text': 'text',
      'blk.arg': 'argument #',
      'blk.playerName': 'player name',
      'blk.playerUuid': 'player UUID',
      'blk.condArg': 'argument #',
      'blk.condArgIs': 'equals',
      'blk.condPerm': 'player has permission',
      'blk.condOp': 'player is operator (OP)',
      'blk.condChance': 'chance of',
      'blk.condName': 'player name is',
      'blk.condData': 'value',
      'blk.condHasItem': 'player has item',
      'blk.condGamemode': 'game mode is',
      'blk.condWorld': 'player world is',
      'blk.level': 'player level',
      'blk.health': 'player health',
      'blk.posX': 'player X coordinate',
      'blk.posY': 'player Y coordinate',
      'blk.posZ': 'player Z coordinate',
      'blk.argCount': 'argument count',
      'blk.xp': 'Give experience',
      'blk.gamemode': 'Change game mode to',
      'blk.clear': 'Clear inventory',
      'blk.enchant': 'Enchant held item',
      'blk.enchantLevel': 'level',
      'blk.time': 'Set time to',
      'blk.weather': 'Set weather to',
      'blk.title': 'Show title',
      'blk.subtitle': 'subtitle',
      'blk.stay': 'duration (s)',
      'blk.actionbar': 'Action bar message',
      'blk.permHint': 'empty = everyone | op = operators | e.g. vip.vip',
      'blk.filterHint': 'E.g. "badword" or "DIAMOND_ORE". Empty = always.',
      'blk.argHint': '0 = first argument after the command',
      'blk.repeatHint': 'Careful: very high numbers can freeze the server.',

      'evt.join': 'player joins',
      'evt.quit': 'player quits',
      'evt.chat': 'player chats',
      'evt.break': 'player breaks block',
      'evt.place': 'player places block',
      'evt.death': 'player dies',
      'evt.respawn': 'player respawns',
      'gm.survival': 'survival',
      'gm.creative': 'creative',
      'gm.adventure': 'adventure',
      'gm.spectator': 'spectator',
      'time.day': 'day',
      'time.night': 'night',
      'time.sunset': 'sunset',
      'time.midnight': 'midnight',
      'weather.clear': 'clear',
      'weather.rain': 'rain',
      'weather.thunder': 'thunder',
      'abil.right': 'right click',
      'abil.left': 'left click',
      'abil.hold': 'while holding item',
      'target.player': 'the executor',
      'target.all': 'every player',
      'target.console': 'console',

      'cat.commands': 'Commands',
      'cat.events': 'Events',
      'cat.items': 'Items',
      'cat.actions': 'Actions',
      'cat.data': 'Data',
      'cat.conditions': 'Conditions',
      'cat.logic': 'Logic',
      'cat.text': 'Text',
      'cat.math': 'Numbers',
    },
  };

  const MATERIALS = [
    'DIAMOND_SWORD', 'IRON_SWORD', 'BLAZE_ROD', 'STICK', 'DIAMOND', 'EMERALD',
    'GOLD_INGOT', 'IRON_INGOT', 'OBSIDIAN', 'STONE', 'DIRT', 'GRASS_BLOCK',
    'DIAMOND_ORE', 'COAL_ORE', 'GLASS', 'CHEST', 'TNT', 'WATER_BUCKET',
    'LAVA_BUCKET', 'BREAD', 'APPLE', 'GOLDEN_APPLE', 'ENDER_PEARL', 'BOOK',
    'ENCHANTED_BOOK', 'NETHER_STAR', 'ELYTRA', 'SHIELD', 'CLOCK', 'COMPASS',
  ];

  const POTIONS = [
    'HEAL', 'REGENERATION', 'SPEED', 'JUMP', 'STRENGTH', 'FIRE_RESISTANCE',
    'WATER_BREATHING', 'INVISIBILITY', 'NIGHT_VISION', 'SLOW_FALLING', 'LUCK',
  ];

  const SOUNDS = [
    'ENTITY_PLAYER_LEVELUP', 'ENTITY_EXPERIENCE_ORB_PICKUP', 'BLOCK_NOTE_BLOCK_PLING',
    'ENTITY_PLAYER_BURP', 'ENTITY_ENDERMAN_TELEPORT', 'ENTITY_EXPLOSION',
    'ITEM_TOTEM_USE', 'UI_BUTTON_CLICK', 'ENTITY_WOLF_HOWL', 'BLOCK_ANVIL_USE',
  ];

  const ENCHANTMENTS = [
    'SHARPNESS', 'POWER', 'PROTECTION', 'UNBREAKING', 'EFFICIENCY',
    'FORTUNE', 'SILK_TOUCH', 'KNOCKBACK', 'FIRE_ASPECT', 'MENDING',
  ];

  // A área de criação permanece colorida para facilitar a identificação dos blocos.
  const COLOURS = {
    command: '#2f9e5e',
    event: '#c99b2b',
    item: '#8b5bd6',
    action: '#2b7fc4',
    data: '#3fa39b',
    condition: '#c45f92',
    logic: '#5c81c9',
    text: '#5aa35a',
    math: '#4d79b9',
  };

  function tr(lang, key) {
    return (LABELS[lang] && LABELS[lang][key]) || LABELS.pt[key] || key;
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function dropdown(items) {
    return items.map(function (pair) { return [pair[0], pair[1]]; });
  }

  function getDefinitions(lang) {
    const L = function (k) { return tr(lang, k); };

    const materialOptions = dropdown(MATERIALS.map(function (m) { return [m, m]; }));
    const potionOptions = dropdown(POTIONS.map(function (p) { return [p, p]; }));
    const soundOptions = dropdown(SOUNDS.map(function (s) { return [s, s]; }));
    const enchantOptions = dropdown(ENCHANTMENTS.map(function (e) { return [e, e]; }));
    const gamemodeOptions = dropdown([
      [L('gm.survival'), 'SURVIVAL'], [L('gm.creative'), 'CREATIVE'],
      [L('gm.adventure'), 'ADVENTURE'], [L('gm.spectator'), 'SPECTATOR'],
    ]);
    const timeOptions = dropdown([
      [L('time.day'), 'day'], [L('time.night'), 'night'],
      [L('time.sunset'), 'sunset'], [L('time.midnight'), 'midnight'],
    ]);
    const weatherOptions = dropdown([
      [L('weather.clear'), 'clear'], [L('weather.rain'), 'rain'],
      [L('weather.thunder'), 'thunder'],
    ]);

    return [
      {
        type: 'mc_command',
        message0: L('blk.command') + ' %1  ' + L('blk.permission') + ': %2  ' + L('blk.do') + ' %3',
        args0: [
          { type: 'field_input', name: 'NAME', text: 'ola' },
          { type: 'field_input', name: 'PERM', text: '' },
          { type: 'input_statement', name: 'DO' },
        ],
        colour: COLOURS.command,
        tooltip: L('blk.permHint'),
        helpUrl: '',
      },
      {
        type: 'mc_event',
        message0: L('blk.event') + ' %1  ' + L('blk.eventFilter') + ': %2  ' + L('blk.do') + ' %3',
        args0: [
          {
            type: 'field_dropdown', name: 'TRIGGER', options: [
              [L('evt.join'), 'player_join'],
              [L('evt.quit'), 'player_quit'],
              [L('evt.chat'), 'player_chat'],
              [L('evt.break'), 'block_break'],
              [L('evt.place'), 'block_place'],
              [L('evt.death'), 'player_death'],
              [L('evt.respawn'), 'player_respawn'],
            ],
          },
          { type: 'field_input', name: 'FILTER', text: '' },
          { type: 'input_statement', name: 'DO' },
        ],
        colour: COLOURS.event,
        tooltip: L('blk.filterHint'),
        helpUrl: '',
      },
      {
        type: 'mc_item',
        message0: L('blk.item') + ' %1  ' + L('blk.itemId') + ': %2  ' + L('blk.material') + ': %3  ' + L('blk.lore') + ': %4  ' + L('blk.abilities') + ' %5',
        args0: [
          { type: 'field_input', name: 'NAME', text: 'Varinha Mágica' },
          { type: 'field_input', name: 'ID', text: 'varinha' },
          { type: 'field_dropdown', name: 'MATERIAL', options: materialOptions },
          { type: 'field_input', name: 'LORE', text: '' },
          { type: 'input_statement', name: 'ABILITIES' },
        ],
        colour: COLOURS.item,
        tooltip: lang === 'en'
          ? 'Use this id in the "Give item" block and in /blockcraft give.'
          : 'Use este id no bloco "Dar item" e em /blockcraft give.',
        helpUrl: '',
      },
      {
        type: 'mc_item_ability',
        message0: L('blk.ability') + ' %1 ' + L('blk.do') + ' %2',
        args0: [
          {
            type: 'field_dropdown', name: 'TRIGGER', options: [
              [L('abil.right'), 'right_click'],
              [L('abil.left'), 'left_click'],
              [L('abil.hold'), 'hold'],
            ],
          },
          { type: 'input_statement', name: 'DO' },
        ],
        previousStatement: 'ABILITY',
        nextStatement: 'ABILITY',
        colour: COLOURS.item,
        tooltip: L('blk.abilities'),
        helpUrl: '',
      },
      {
        type: 'mc_say',
        message0: L('blk.say') + ' %1 : %2',
        args0: [
          {
            type: 'field_dropdown', name: 'TARGET', options: [
              [L('target.player'), 'player'],
              [L('target.all'), 'all'],
              [L('target.console'), 'console'],
            ],
          },
          { type: 'input_value', name: 'TEXT', check: 'String' },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.say'),
        helpUrl: '',
      },
      {
        type: 'mc_give',
        message0: L('blk.give') + ' %1  ' + L('blk.amount') + ': %2',
        args0: [
          { type: 'field_input', name: 'ITEM', text: 'varinha' },
          { type: 'field_number', name: 'AMOUNT', value: 1, min: 1, max: 64, precision: 1 },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.give'),
        helpUrl: '',
      },
      {
        type: 'mc_console',
        message0: L('blk.console') + ': %1',
        args0: [{ type: 'input_value', name: 'COMMAND', check: 'String' }],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.console'),
        helpUrl: '',
      },
      {
        type: 'mc_sound',
        message0: L('blk.sound') + ' %1  ' + L('blk.volume') + ': %2  ' + L('blk.pitch') + ': %3',
        args0: [
          { type: 'field_dropdown', name: 'SOUND', options: soundOptions },
          { type: 'field_number', name: 'VOLUME', value: 1, min: 0, max: 10, precision: 0.1 },
          { type: 'field_number', name: 'PITCH', value: 1, min: 0.1, max: 10, precision: 0.1 },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.sound'),
        helpUrl: '',
      },
      {
        type: 'mc_teleport',
        message0: L('blk.teleport') + ' %1  Y: %2  Z: %3',
        args0: [
          { type: 'field_input', name: 'X', text: '0' },
          { type: 'field_input', name: 'Y', text: '100' },
          { type: 'field_input', name: 'Z', text: '0' },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.teleport'),
        helpUrl: '',
      },
      {
        type: 'mc_heal',
        message0: L('blk.heal'),
        args0: [],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.heal'),
        helpUrl: '',
      },
      {
        type: 'mc_feed',
        message0: L('blk.feed'),
        args0: [],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.feed'),
        helpUrl: '',
      },
      {
        type: 'mc_effect',
        message0: L('blk.effect') + ' %1  ' + L('blk.duration') + ' %2 ' + L('blk.seconds') + ' %3',
        args0: [
          { type: 'field_dropdown', name: 'POTION', options: potionOptions },
          { type: 'field_number', name: 'DURATION', value: 30, min: 1, precision: 1 },
          { type: 'field_number', name: 'AMPLIFIER', value: 0, min: 0, max: 10, precision: 1 },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.effect'),
        helpUrl: '',
      },
      {
        type: 'mc_kick',
        message0: L('blk.kick') + ' %1',
        args0: [{ type: 'input_value', name: 'REASON', check: 'String' }],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.kick'),
        helpUrl: '',
      },
      {
        type: 'mc_setblock',
        message0: L('blk.setblock') + ' %1  ' + L('blk.at') + ' %2 Y: %3 Z: %4',
        args0: [
          { type: 'field_dropdown', name: 'MATERIAL', options: materialOptions },
          { type: 'field_input', name: 'X', text: '0' },
          { type: 'field_input', name: 'Y', text: '64' },
          { type: 'field_input', name: 'Z', text: '0' },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.setblock'),
        helpUrl: '',
      },
      {
        type: 'mc_cancel',
        message0: L('blk.cancel'),
        args0: [],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.cancel'),
        helpUrl: '',
      },
      {
        type: 'mc_if',
        message0: L('blk.if') + ' %1 ' + L('blk.then') + ' %2 ' + L('blk.else') + ' %3',
        args0: [
          { type: 'input_value', name: 'COND', check: 'Boolean' },
          { type: 'input_statement', name: 'DO' },
          { type: 'input_statement', name: 'ELSE' },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.logic,
        tooltip: L('blk.if'),
        helpUrl: '',
      },
      {
        type: 'mc_repeat',
        message0: L('blk.repeat') + ' %1 ' + L('blk.times') + ' %2',
        args0: [
          { type: 'field_number', name: 'COUNT', value: 3, min: 1, max: 20, precision: 1 },
          { type: 'input_statement', name: 'DO' },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.logic,
        tooltip: L('blk.repeatHint'),
        helpUrl: '',
      },
      {
        type: 'mc_text',
        message0: '%1',
        args0: [{ type: 'field_input', name: 'TEXT', text: 'Olá, $player!' }],
        output: 'String',
        colour: COLOURS.text,
        tooltip: L('blk.text'),
        helpUrl: '',
      },
      {
        type: 'mc_arg',
        message0: L('blk.arg') + ' %1',
        args0: [{ type: 'field_number', name: 'INDEX', value: 0, min: 0, precision: 1 }],
        output: 'String',
        colour: COLOURS.data,
        tooltip: L('blk.argHint'),
        helpUrl: '',
      },
      {
        type: 'mc_player_name',
        message0: L('blk.playerName'),
        args0: [],
        output: 'String',
        colour: COLOURS.data,
        tooltip: L('blk.playerName'),
        helpUrl: '',
      },
      {
        type: 'mc_player_uuid',
        message0: L('blk.playerUuid'),
        args0: [],
        output: 'String',
        colour: COLOURS.data,
        tooltip: L('blk.playerUuid'),
        helpUrl: '',
      },
      {
        type: 'mc_cond_arg',
        message0: L('blk.condArg') + ' %1 ' + L('blk.condArgIs') + ' %2',
        args0: [
          { type: 'field_number', name: 'INDEX', value: 0, min: 0, precision: 1 },
          { type: 'input_value', name: 'VALUE', check: 'String' },
        ],
        output: 'Boolean',
        colour: COLOURS.condition,
        tooltip: L('blk.condArg'),
        helpUrl: '',
      },
      {
        type: 'mc_cond_perm',
        message0: L('blk.condPerm') + ' %1',
        args0: [{ type: 'input_value', name: 'VALUE', check: 'String' }],
        output: 'Boolean',
        colour: COLOURS.condition,
        tooltip: L('blk.condPerm'),
        helpUrl: '',
      },
      {
        type: 'mc_cond_op',
        message0: L('blk.condOp'),
        args0: [],
        output: 'Boolean',
        colour: COLOURS.condition,
        tooltip: L('blk.condOp'),
        helpUrl: '',
      },
      {
        type: 'mc_cond_chance',
        message0: L('blk.condChance') + ' %1%',
        args0: [{ type: 'field_number', name: 'PERCENT', value: 50, min: 0, max: 100, precision: 1 }],
        output: 'Boolean',
        colour: COLOURS.condition,
        tooltip: L('blk.condChance'),
        helpUrl: '',
      },
      {
        type: 'mc_cond_name',
        message0: L('blk.condName') + ' %1',
        args0: [{ type: 'input_value', name: 'VALUE', check: 'String' }],
        output: 'Boolean',
        colour: COLOURS.condition,
        tooltip: L('blk.condName'),
        helpUrl: '',
      },
      {
        type: 'mc_cond_has_item',
        message0: L('blk.condHasItem') + ' %1',
        args0: [{ type: 'input_value', name: 'VALUE', check: 'String' }],
        output: 'Boolean',
        colour: COLOURS.condition,
        tooltip: L('blk.condHasItem'),
        helpUrl: '',
      },
      {
        type: 'mc_cond_gamemode',
        message0: L('blk.condGamemode') + ' %1',
        args0: [{ type: 'field_dropdown', name: 'MODE', options: gamemodeOptions }],
        output: 'Boolean',
        colour: COLOURS.condition,
        tooltip: L('blk.condGamemode'),
        helpUrl: '',
      },
      {
        type: 'mc_cond_world',
        message0: L('blk.condWorld') + ' %1',
        args0: [{ type: 'input_value', name: 'VALUE', check: 'String' }],
        output: 'Boolean',
        colour: COLOURS.condition,
        tooltip: L('blk.condWorld'),
        helpUrl: '',
      },
      {
        type: 'mc_player_level',
        message0: L('blk.level'),
        args0: [],
        output: 'String',
        colour: COLOURS.data,
        tooltip: L('blk.level'),
        helpUrl: '',
      },
      {
        type: 'mc_player_health',
        message0: L('blk.health'),
        args0: [],
        output: 'String',
        colour: COLOURS.data,
        tooltip: L('blk.health'),
        helpUrl: '',
      },
      {
        type: 'mc_player_x',
        message0: L('blk.posX'),
        args0: [],
        output: 'String',
        colour: COLOURS.data,
        tooltip: L('blk.posX'),
        helpUrl: '',
      },
      {
        type: 'mc_player_y',
        message0: L('blk.posY'),
        args0: [],
        output: 'String',
        colour: COLOURS.data,
        tooltip: L('blk.posY'),
        helpUrl: '',
      },
      {
        type: 'mc_player_z',
        message0: L('blk.posZ'),
        args0: [],
        output: 'String',
        colour: COLOURS.data,
        tooltip: L('blk.posZ'),
        helpUrl: '',
      },
      {
        type: 'mc_arg_count',
        message0: L('blk.argCount'),
        args0: [],
        output: 'String',
        colour: COLOURS.data,
        tooltip: L('blk.argCount'),
        helpUrl: '',
      },
      {
        type: 'mc_xp',
        message0: L('blk.xp') + ' %1',
        args0: [{ type: 'field_number', name: 'AMOUNT', value: 10, min: 1, max: 1000, precision: 1 }],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.xp'),
        helpUrl: '',
      },
      {
        type: 'mc_gamemode',
        message0: L('blk.gamemode') + ' %1',
        args0: [{ type: 'field_dropdown', name: 'MODE', options: gamemodeOptions }],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.gamemode'),
        helpUrl: '',
      },
      {
        type: 'mc_clear',
        message0: L('blk.clear'),
        args0: [],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.clear'),
        helpUrl: '',
      },
      {
        type: 'mc_enchant',
        message0: L('blk.enchant') + ' %1  ' + L('blk.enchantLevel') + ': %2',
        args0: [
          { type: 'field_dropdown', name: 'ENCHANT', options: enchantOptions },
          { type: 'field_number', name: 'LEVEL', value: 1, min: 1, max: 10, precision: 1 },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.enchant'),
        helpUrl: '',
      },
      {
        type: 'mc_time',
        message0: L('blk.time') + ' %1',
        args0: [{ type: 'field_dropdown', name: 'TIME', options: timeOptions }],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.time'),
        helpUrl: '',
      },
      {
        type: 'mc_weather',
        message0: L('blk.weather') + ' %1',
        args0: [{ type: 'field_dropdown', name: 'WEATHER', options: weatherOptions }],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.weather'),
        helpUrl: '',
      },
      {
        type: 'mc_title',
        message0: L('blk.title') + ' %1  ' + L('blk.subtitle') + ': %2  ' + L('blk.stay') + ': %3',
        args0: [
          { type: 'input_value', name: 'TITLE', check: 'String' },
          { type: 'input_value', name: 'SUBTITLE', check: 'String' },
          { type: 'field_number', name: 'STAY', value: 3, min: 1, max: 20, precision: 1 },
        ],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.title'),
        helpUrl: '',
      },
      {
        type: 'mc_actionbar',
        message0: L('blk.actionbar') + ': %1',
        args0: [{ type: 'input_value', name: 'TEXT', check: 'String' }],
        previousStatement: null,
        nextStatement: null,
        colour: COLOURS.action,
        tooltip: L('blk.actionbar'),
        helpUrl: '',
      },
    ];
  }

  function getToolbox(lang) {
    const L = function (k) { return tr(lang, k); };
    function cat(name, colour, blocks) {
      const inner = blocks.map(function (type) {
        return '<block type="' + type + '"></block>';
      }).join('');
      return '<category name="' + esc(name) + '" colour="' + colour + '">' + inner + '</category>';
    }
    return '<xml xmlns="https://developers.google.com/blockly/xml">' +
      '<category name="' + esc(L('cat.commands')) + '" colour="' + COLOURS.command + '">' +
      '<block type="mc_command"></block></category>' +
      cat(L('cat.events'), COLOURS.event, ['mc_event']) +
      cat(L('cat.items'), COLOURS.item, ['mc_item', 'mc_item_ability']) +
      cat(L('cat.actions'), COLOURS.action, [
        'mc_say', 'mc_title', 'mc_actionbar', 'mc_give', 'mc_console',
        'mc_sound', 'mc_teleport', 'mc_heal', 'mc_feed', 'mc_effect',
        'mc_xp', 'mc_gamemode', 'mc_enchant', 'mc_clear', 'mc_time',
        'mc_weather', 'mc_kick', 'mc_setblock', 'mc_cancel',
      ]) +
      cat(L('cat.logic'), COLOURS.logic, ['mc_if', 'mc_repeat']) +
      cat(L('cat.conditions'), COLOURS.condition, [
        'mc_cond_arg', 'mc_cond_perm', 'mc_cond_op', 'mc_cond_chance',
        'mc_cond_name', 'mc_cond_has_item', 'mc_cond_gamemode', 'mc_cond_world',
      ]) +
      cat(L('cat.data'), COLOURS.data, [
        'mc_text', 'mc_arg', 'mc_arg_count', 'mc_player_name', 'mc_player_uuid',
        'mc_player_level', 'mc_player_health', 'mc_player_x', 'mc_player_y', 'mc_player_z',
      ]) +
      cat(L('cat.text'), COLOURS.text, ['text', 'text_join']) +
      cat(L('cat.math'), COLOURS.math, ['math_number', 'math_arithmetic']) +
      '</xml>';
  }

  function defineBlocks(lang) {
    const defs = getDefinitions(lang);
    // Redefine (substitui) blocos com as mensagens do idioma atual.
    defs.forEach(function (def) {
      Blockly.Blocks[def.type] = {
        init: function () {
          this.jsonInit(def);
        },
      };
    });
  }

  global.BlockCraftBlocks = {
    defineBlocks: defineBlocks,
    getToolbox: getToolbox,
    colours: COLOURS,
    labels: LABELS,
  };
})(window);
