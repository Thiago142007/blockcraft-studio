/* BlockCraft Studio — Exemplos programáveis para os tutoriais */
(function (global) {
  'use strict';

  function make(ws, type, fields, x, y) {
    const b = ws.newBlock(type);
    if (typeof b.initSvg === 'function') {
      try { b.initSvg(); } catch (e) { /* bloco já inicializado */ }
    }
    b.render();
    Object.keys(fields || {}).forEach(function (key) {
      b.setFieldValue(String(fields[key]), key);
    });
    if (typeof x === 'number') {
      if (typeof b.moveTo === 'function' && global.Blockly && Blockly.utils && Blockly.utils.Coordinate) {
        b.moveTo(new Blockly.utils.Coordinate(x, y || 0));
      } else if (typeof b.moveBy === 'function') {
        b.moveBy(x, y || 0);
      }
    }
    return b;
  }

  function into(parent, inputName, child) {
    const input = parent.getInput(inputName);
    if (input && input.connection && child) {
      if (child.outputConnection) input.connection.connect(child.outputConnection);
      else if (child.previousConnection) input.connection.connect(child.previousConnection);
    }
    return child;
  }

  function chain() {
    const blocks = Array.prototype.slice.call(arguments);
    for (let i = 1; i < blocks.length; i++) {
      if (blocks[i - 1].nextConnection && blocks[i].previousConnection) {
        blocks[i - 1].nextConnection.connect(blocks[i].previousConnection);
      }
    }
    return blocks[0];
  }

  function text(ws, value) {
    return make(ws, 'mc_text', { TEXT: value });
  }

  const BUILDERS = {
    hello: function (ws) {
      const cmd = make(ws, 'mc_command', { NAME: 'ola', PERM: '' }, 60, 60);
      const say = make(ws, 'mc_say', { TARGET: 'player' });
      into(say, 'TEXT', text(ws, 'Olá, $player! Bem-vindo ao meu servidor '));
      into(cmd, 'DO', say);
      return 1;
    },

    kit: function (ws) {
      const gui = make(ws, 'mc_gui', {
        ID: 'kits', TITLE: '§8Kits do Servidor', SLOTS: 9,
      }, 60, 60);

      const slot1 = make(ws, 'mc_gui_slot', {
        SLOT: 0, ITEM: 'kit_inicial', AMOUNT: 1, PICKUP: 'false', ONCLICK: 'give', TARGET: '',
      });
      const msg1 = make(ws, 'mc_say', { TARGET: 'player' });
      into(msg1, 'TEXT', text(ws, '§aVocê recebeu o Kit Inicial!'));
      into(slot1, 'DO', msg1);

      const slot2 = make(ws, 'mc_gui_slot', {
        SLOT: 1, ITEM: 'vip_kit', AMOUNT: 1, PICKUP: 'false', ONCLICK: 'give', TARGET: '',
      });
      const msg2 = make(ws, 'mc_say', { TARGET: 'player' });
      into(msg2, 'TEXT', text(ws, '§dVocê recebeu o Kit VIP!'));
      into(slot2, 'DO', msg2);

      const slot3 = make(ws, 'mc_gui_slot', {
        SLOT: 8, ITEM: 'RED_STAINED_GLASS_PANE', AMOUNT: 1,
        PICKUP: 'false', ONCLICK: 'close', TARGET: '',
      });
      chain(slot1, slot2, slot3);
      into(gui, 'ITEMS', slot1);

      const item = make(ws, 'mc_item', {
        NAME: 'Kit Inicial', ID: 'kit_inicial', MATERIAL: 'CHEST',
        LORE: 'Um kit para começar|Clique na interface para pegar',
      }, 60, 400);
      const vip = make(ws, 'mc_item', {
        NAME: '§dKit VIP', ID: 'vip_kit', MATERIAL: 'DIAMOND_SWORD',
        LORE: 'Kit para jogadores VIP',
      }, 60, 660);

      const cmd = make(ws, 'mc_command', { NAME: 'kits', PERM: '' }, 60, 920);
      const open = make(ws, 'mc_open_gui');
      into(open, 'GUI', text(ws, 'kits'));
      into(cmd, 'DO', open);
      return 4;
    },

    wand: function (ws) {
      const item = make(ws, 'mc_item', {
        NAME: '§dVarinha Mágica', ID: 'varinha', MATERIAL: 'BLAZE_ROD',
        LORE: 'Clique direito: cura|Clique esquerdo: alimenta',
      }, 60, 60);
      const right = make(ws, 'mc_item_ability', { TRIGGER: 'right_click' });
      const heal = make(ws, 'mc_heal');
      const msg1 = make(ws, 'mc_say', { TARGET: 'player' });
      into(msg1, 'TEXT', text(ws, 'Você foi curado!'));
      chain(heal, msg1);
      into(right, 'DO', heal);

      const left = make(ws, 'mc_item_ability', { TRIGGER: 'left_click' });
      const feed = make(ws, 'mc_feed');
      const msg2 = make(ws, 'mc_say', { TARGET: 'player' });
      into(msg2, 'TEXT', text(ws, 'Você não está com fome!'));
      chain(feed, msg2);
      into(left, 'DO', feed);
      chain(right, left);
      into(item, 'ABILITIES', right);

      const cmd = make(ws, 'mc_command', { NAME: 'varinha', PERM: '' }, 60, 560);
      const give = make(ws, 'mc_give', { ITEM: 'varinha', AMOUNT: 1 });
      into(cmd, 'DO', give);
      return 2;
    },

    welcome: function (ws) {
      const join = make(ws, 'mc_event', { TRIGGER: 'player_join', FILTER: '' }, 60, 60);
      const broadcast = make(ws, 'mc_say', { TARGET: 'all' });
      into(broadcast, 'TEXT', text(ws, '§aBem-vindo, $player!'));
      const sound = make(ws, 'mc_sound', { SOUND: 'ENTITY_PLAYER_LEVELUP', VOLUME: 1, PITCH: 1 });
      chain(broadcast, sound);
      into(join, 'DO', broadcast);

      const quit = make(ws, 'mc_event', { TRIGGER: 'player_quit', FILTER: '' }, 60, 300);
      const bye = make(ws, 'mc_say', { TARGET: 'all' });
      into(bye, 'TEXT', text(ws, '§c$player saiu do servidor.'));
      into(quit, 'DO', bye);
      return 2;
    },

    moderation: function (ws) {
      const evt = make(ws, 'mc_event', { TRIGGER: 'player_chat', FILTER: 'palavrao' }, 60, 60);
      const kick = make(ws, 'mc_kick');
      into(kick, 'REASON', text(ws, 'Linguagem não permitida!'));
      const announce = make(ws, 'mc_say', { TARGET: 'all' });
      into(announce, 'TEXT', text(ws, '§c$player foi expulso pela moderação automática.'));
      chain(kick, announce);
      into(evt, 'DO', kick);
      return 1;
    },

    vip: function (ws) {
      const item = make(ws, 'mc_item', {
        NAME: '§7Espada VIP', ID: 'vip_kit', MATERIAL: 'DIAMOND_SWORD',
        LORE: 'Somente para VIP|Use para brilhar',
      }, 60, 60);
      const ability = make(ws, 'mc_item_ability', { TRIGGER: 'right_click' });
      const bar = make(ws, 'mc_actionbar');
      into(bar, 'TEXT', text(ws, '§7Você usa a Espada VIP!'));
      into(ability, 'DO', bar);
      into(item, 'ABILITIES', ability);

      const cmd = make(ws, 'mc_command', { NAME: 'vip', PERM: 'vip.vip' }, 60, 330);
      const title = make(ws, 'mc_title', { STAY: 4 });
      into(title, 'TITLE', text(ws, '§7Você é VIP!'));
      into(title, 'SUBTITLE', text(ws, 'Aproveite o servidor'));
      const mode = make(ws, 'mc_gamemode', { MODE: 'CREATIVE' });
      const xp = make(ws, 'mc_xp', { AMOUNT: 30 });
      const give = make(ws, 'mc_give', { ITEM: 'vip_kit', AMOUNT: 1 });
      const cond = make(ws, 'mc_cond_has_item');
      into(cond, 'VALUE', text(ws, 'vip_kit'));
      const iff = make(ws, 'mc_if');
      into(iff, 'COND', cond);
      const msg = make(ws, 'mc_say', { TARGET: 'player' });
      into(msg, 'TEXT', text(ws, 'Você já possui o kit VIP!'));
      into(iff, 'DO', msg);
      chain(title, mode, xp, give, iff);
      into(cmd, 'DO', title);
      return 2;
    },

    tree: function (ws) {
      const enchant = make(ws, 'mc_custom_enchant', {
        ID: 'lenha_infinita', NAME: '§dLenha Infinita', APPLY: 'any',
        TARGET: 'AXE', MAXLEVEL: 1,
      }, 60, 60);
      const ability = make(ws, 'mc_item_ability', { TRIGGER: 'block_break' });
      const tree = make(ws, 'mc_break_tree', { LIMIT: 128 });
      const msg = make(ws, 'mc_say', { TARGET: 'player' });
      into(msg, 'TEXT', text(ws, '§aÁrvore derrubada com Lenha Infinita!'));
      chain(tree, msg);
      into(ability, 'DO', tree);
      into(enchant, 'ABILITIES', ability);

      const item = make(ws, 'mc_item', {
        NAME: '§dMachado da Floresta', ID: 'machado_floresta', MATERIAL: 'DIAMOND_AXE',
        LORE: 'Derruba a árvore inteira|Encanto: Lenha Infinita',
        ENCHANTS: 'lenha_infinita:1',
      }, 60, 360);

      const cmd = make(ws, 'mc_command', { NAME: 'machado', PERM: '' }, 60, 620);
      const give = make(ws, 'mc_give', { ITEM: 'machado_floresta', AMOUNT: 1 });
      into(cmd, 'DO', give);
      return 3;
    },

    vein: function (ws) {
      const enchant = make(ws, 'mc_custom_enchant', {
        ID: 'veio_rapido', NAME: '§bVeio Rápido', APPLY: 'any',
        TARGET: 'PICKAXE', MAXLEVEL: 1,
      }, 60, 60);
      const ability = make(ws, 'mc_item_ability', { TRIGGER: 'block_break' });
      const vein = make(ws, 'mc_break_vein', { LIMIT: 64 });
      into(ability, 'DO', vein);
      into(enchant, 'ABILITIES', ability);

      const item = make(ws, 'mc_item', {
        NAME: '§bPicareta do Veio', ID: 'picareta_veio', MATERIAL: 'DIAMOND_PICKAXE',
        LORE: 'Quebra o veio inteiro (máx. 64 blocos)',
        ENCHANTS: 'veio_rapido:1',
      }, 60, 340);

      const cmd = make(ws, 'mc_command', { NAME: 'picareta', PERM: '' }, 60, 580);
      const give = make(ws, 'mc_give', { ITEM: 'picareta_veio', AMOUNT: 1 });
      into(cmd, 'DO', give);
      return 3;
    },

    radius: function (ws) {
      const enchant = make(ws, 'mc_custom_enchant', {
        ID: 'area3x3', NAME: '§eÁrea 3x3', APPLY: 'any',
        TARGET: '', MAXLEVEL: 1,
      }, 60, 60);
      const ability = make(ws, 'mc_item_ability', { TRIGGER: 'block_break' });
      const area = make(ws, 'mc_break_radius', { RADIUS: 1, LIMIT: 9 });
      into(ability, 'DO', area);
      into(enchant, 'ABILITIES', ability);

      const item = make(ws, 'mc_item', {
        NAME: '§eMartelo 3x3', ID: 'martelo3x3', MATERIAL: 'IRON_PICKAXE',
        LORE: 'Quebra uma área 3x3 por bloco',
        ENCHANTS: 'area3x3:1',
      }, 60, 340);

      const cmd = make(ws, 'mc_command', { NAME: 'martelo', PERM: '' }, 60, 580);
      const give = make(ws, 'mc_give', { ITEM: 'martelo3x3', AMOUNT: 1 });
      into(cmd, 'DO', give);
      return 3;
    },

    functions: function (ws) {
      const cmd = make(ws, 'mc_command', { NAME: 'power', PERM: 'op' }, 60, 60);
      const fn = make(ws, 'mc_mcfunction', { MODE: 'inline' });
      into(fn, 'TEXT', text(ws, 'say §6$player usou /power;give $player diamond 1;playsound entity.player.levelup master $player ~ ~ ~ 1 1'));
      into(cmd, 'DO', fn);

      const ask = make(ws, 'mc_command', { NAME: 'script', PERM: '' }, 60, 360);
      const chat = make(ws, 'mc_mcfunction', { MODE: 'chat' });
      into(chat, 'TEXT', text(ws, 'Digite no chat os comandos do seu .mcfunction (use ; entre eles).'));
      into(ask, 'DO', chat);
      return 2;
    },

    /* ---------- RPG: raças, habilidades e displays ---------- */
    race: function (ws) {
      const race = make(ws, 'mc_race', {
        NAME: 'Elfo', ID: 'elfo', ICON: 'EMERALD',
      }, 60, 60);
      const passive = make(ws, 'mc_effect', { POTION: 'REGENERATION', DURATION: 10, AMPLIFIER: 0 });
      into(race, 'PASSIVE', passive);
      const ref = make(ws, 'mc_race_ability', { ABILITY: 'cura' });
      into(race, 'ABILITIES', ref);
      return 1;
    },

    raceability: function (ws) {
      const ability = make(ws, 'mc_ability', {
        NAME: 'Cura', ID: 'cura', TRIGGER: 'right_click',
        SHORTCUT: 'cura', COOLDOWN: 10, COST: 0,
      }, 60, 60);
      const heal = make(ws, 'mc_heal');
      const msg = make(ws, 'mc_say', { TARGET: 'player' });
      into(msg, 'TEXT', text(ws, '§a$Cura ativada por $player!'));
      chain(heal, msg);
      into(ability, 'DO', heal);

      const race = make(ws, 'mc_race', { NAME: 'Elfo', ID: 'elfo', ICON: 'EMERALD' }, 60, 340);
      const passive = make(ws, 'mc_effect', { POTION: 'REGENERATION', DURATION: 10, AMPLIFIER: 0 });
      into(race, 'PASSIVE', passive);
      const ref = make(ws, 'mc_race_ability', { ABILITY: 'cura' });
      into(race, 'ABILITIES', ref);
      return 2;
    },

    abilities: function (ws) {
      const fire = make(ws, 'mc_ability', {
        NAME: 'Bola de Fogo', ID: 'fogo', TRIGGER: 'command',
        SHORTCUT: 'fogo', COOLDOWN: 8, COST: 1,
      }, 60, 60);
      const title = make(ws, 'mc_title', { STAY: 2 });
      into(title, 'TITLE', text(ws, '§cFOGO!'));
      into(title, 'SUBTITLE', text(ws, 'Habilidade ativada'));
      const sound = make(ws, 'mc_sound', { SOUND: 'ENTITY_BLAZE_SHOOT', VOLUME: 1, PITCH: 1 });
      chain(title, sound);
      into(fire, 'DO', title);

      const speed = make(ws, 'mc_ability', {
        NAME: 'Velocidade', ID: 'veloz', TRIGGER: 'sneak',
        SHORTCUT: '', COOLDOWN: 15, COST: 0,
      }, 60, 340);
      const effect = make(ws, 'mc_effect', { POTION: 'SPEED', DURATION: 10, AMPLIFIER: 1 });
      into(speed, 'DO', effect);
      return 2;
    },

    system: function (ws) {
      const system = make(ws, 'mc_system', { ID: 'rpg', NAME: 'Meu RPG' }, 60, 60);

      const joinRule = make(ws, 'mc_rule', { NAME: 'Iniciar mana', TRIGGER: 'join' });
      const cond1 = make(ws, 'mc_cond_state', { KEY: 'mana', OP: 'eq' });
      into(cond1, 'VALUE', text(ws, ''));
      into(joinRule, 'COND', cond1);
      const setMana = make(ws, 'mc_state_set', { KEY: 'mana' });
      into(setMana, 'VALUE', text(ws, '10'));
      const welcome = make(ws, 'mc_say', { TARGET: 'player' });
      into(welcome, 'TEXT', text(ws, '§aMana inicial: $state:mana'));
      chain(setMana, welcome);
      into(joinRule, 'DO', setMana);

      const chatRule = make(ws, 'mc_rule', { NAME: 'Ganhar mana', TRIGGER: 'chat' });
      const always = make(ws, 'logic_boolean', { BOOL: 'TRUE' });
      into(chatRule, 'COND', always);
      const inc = make(ws, 'mc_state_inc', { KEY: 'mana', AMOUNT: 1 });
      const msg = make(ws, 'mc_say', { TARGET: 'player' });
      into(msg, 'TEXT', text(ws, 'Mana: $state:mana'));
      chain(inc, msg);
      into(chatRule, 'DO', inc);

      chain(joinRule, chatRule);
      into(system, 'RULES', joinRule);
      return 1;
    },

    projectile: function (ws) {
      const projectile = make(ws, 'mc_projectile', {
        ID: 'bola_fogo', DISPLAY: 'bola_fogo', SPEED: 1.2,
        GRAVITY: -0.02, LIFETIME: 100, DAMAGE: 6,
      }, 60, 60);
      const effect = make(ws, 'mc_effect', { POTION: 'FIRE_RESISTANCE', DURATION: 2, AMPLIFIER: 0 });
      into(projectile, 'ONHIT', effect);

      const cmd = make(ws, 'mc_command', { NAME: 'atirar', PERM: '' }, 60, 360);
      const launch = make(ws, 'mc_launch_projectile', { PROJECTILE: 'bola_fogo' });
      const say = make(ws, 'mc_say', { TARGET: 'player' });
      into(say, 'TEXT', text(ws, '§cVocê lançou uma bola de fogo!'));
      chain(launch, say);
      into(cmd, 'DO', launch);
      return 2;
    },
  };

  function build(id, workspace) {
    const builder = BUILDERS[id];
    if (!builder) throw new Error('Exemplo desconhecido: ' + id);
    workspace.clear();
    return builder(workspace);
  }

  global.BlockCraftExamples = { build: build, ids: Object.keys(BUILDERS) };
})(window);
