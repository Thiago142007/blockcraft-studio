/* BlockCraft Studio — Exemplos programáveis para os tutoriais */
(function (global) {
  'use strict';

  function make(ws, type, fields, x, y) {
    const b = ws.newBlock(type);
    if (!b.getSvgRoot()) b.initSvg();
    b.render();
    Object.keys(fields || {}).forEach(function (key) {
      b.setFieldValue(String(fields[key]), key);
    });
    if (typeof x === 'number') b.setPosition(x, y || 0);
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
      const item = make(ws, 'mc_item', {
        NAME: 'Kit Inicial', ID: 'kit_inicial', MATERIAL: 'CHEST',
        LORE: 'Um kit para começar|a automaticamente pelo /kit',
      }, 60, 60);
      const cmd = make(ws, 'mc_command', { NAME: 'kit', PERM: '' }, 60, 330);
      const say = make(ws, 'mc_say', { TARGET: 'player' });
      into(say, 'TEXT', text(ws, 'Aqui está seu kit, $player!'));
      const give = make(ws, 'mc_give', { ITEM: 'kit_inicial', AMOUNT: 1 });
      chain(say, give);
      into(cmd, 'DO', say);
      return 2;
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
  };

  function build(id, workspace) {
    const builder = BUILDERS[id];
    if (!builder) throw new Error('Exemplo desconhecido: ' + id);
    workspace.clear();
    return builder(workspace);
  }

  global.BlockCraftExamples = { build: build, ids: Object.keys(BUILDERS) };
})(window);
