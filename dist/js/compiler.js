/* BlockCraft Studio — Compilador: árvore de blocos -> AST .mcplugin.json */
(function (global) {
  'use strict';

  const COMMAND_NAME = /^[a-z0-9_-]{1,32}$/i;

  function field(block, name, fallback) {
    try {
      const value = block.getFieldValue(name);
      return value === null || value === undefined ? fallback : String(value);
    } catch (e) {
      return fallback;
    }
  }

  function clampLimit(value) {
    return Math.max(1, Math.min(512, Number(value) || 64));
  }

  function parseEnchants(text) {
    return String(text || '').split(/[,;]/).map(function (part) {
      const pieces = part.trim().split(/[:=]/);
      const id = (pieces[0] || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
      if (!id) return null;
      const level = Math.max(1, Math.min(10, Number(pieces[1]) || 1));
      return { id: id, level: level };
    }).filter(Boolean);
  }

  /* ---------- Valores (reporters) ---------- */
  function valueOf(block) {
    if (!block) return '';
    switch (block.type) {
      case 'mc_text':
      case 'text':
        return field(block, 'TEXT', '');
      case 'mc_arg':
        return '$arg' + Math.max(0, parseInt(field(block, 'INDEX', '0'), 10) || 0);
      case 'mc_player_name':
        return '$player';
      case 'mc_player_uuid':
        return '$uuid';
      case 'mc_player_level':
        return '$level';
      case 'mc_player_health':
        return '$health';
      case 'mc_player_x':
        return '$x';
      case 'mc_player_y':
        return '$y';
      case 'mc_player_z':
        return '$z';
      case 'mc_arg_count':
        return '$argc';
      case 'math_number':
        return Number(field(block, 'NUM', '0')) || 0;
      case 'text_join': {
        let parts = [];
        for (let i = 0; i < 20; i++) {
          const input = block.getInput('ADD' + i);
          if (!input) break;
          const target = input.connection && input.connection.targetBlock();
          if (target) parts.push(String(valueOf(target)));
        }
        return parts.join('');
      }
      case 'math_arithmetic': {
        const op = field(block, 'OP', 'ADD');
        const a = Number(valueOf(block.getInputTargetBlock('A'))) || 0;
        const b = Number(valueOf(block.getInputTargetBlock('B'))) || 0;
        if (op === 'ADD') return a + b;
        if (op === 'MINUS') return a - b;
        if (op === 'MULTIPLY') return a * b;
        if (op === 'DIVIDE') return b === 0 ? 0 : a / b;
        if (op === 'POWER') return Math.pow(a, b);
        return a + b;
      }
      case 'mc_var_get':
        return '$var:' + field(block, 'NAME', '').trim().toLowerCase();
      case 'variables_get': {
        const model = block.getFieldValue('VAR');
        const name = model && model.name ? model.name : String(model || '');
        return '$var:' + name.trim().toLowerCase();
      }
      case 'math_random_int': {
        const min = Number(valueOf(block.getInputTargetBlock('FROM'))) || 0;
        const max = Number(valueOf(block.getInputTargetBlock('TO'))) || 1;
        return '$random:' + min + ':' + max;
      }
      case 'lists_create_with': {
        const items = [];
        for (let i = 0; i < 20; i++) {
          const target = block.getInputTargetBlock('ADD' + i);
          if (!target) break;
          items.push(valueOf(target));
        }
        return items;
      }
      case 'lists_length': {
        const list = valueOf(block.getInputTargetBlock('LIST'));
        return Array.isArray(list) ? list.length : 0;
      }
      case 'lists_getIndex': {
        const list = valueOf(block.getInputTargetBlock('LIST'));
        const index = Number(valueOf(block.getInputTargetBlock('AT'))) || 0;
        return Array.isArray(list) ? list[Math.max(0, Math.min(list.length - 1, index))] : '';
      }
      case 'text_length': {
        const text = String(valueOf(block.getInputTargetBlock('VALUE')));
        return text.length;
      }
      case 'logic_boolean':
        return field(block, 'BOOL', 'FALSE') === 'TRUE';
      default: {
        // Bloco desconhecido com campo de texto: melhor esforço.
        const names = ['TEXT', 'VALUE', 'NAME', 'NUM'];
        for (let i = 0; i < names.length; i++) {
          try {
            const v = block.getFieldValue(names[i]);
            if (v !== null && v !== undefined) return v;
          } catch (e) { /* ignore */ }
        }
        return '';
      }
    }
  }

  /* ---------- Condições ---------- */
  function conditionOf(block) {
    if (!block) return { type: 'chance', value: 0 };
    switch (block.type) {
      case 'mc_cond_arg':
        return {
          type: 'arg_equals',
          index: Math.max(0, parseInt(field(block, 'INDEX', '0'), 10) || 0),
          value: String(valueOf(block.getInputTargetBlock('VALUE'))),
        };
      case 'mc_cond_perm':
        return { type: 'has_permission', value: String(valueOf(block.getInputTargetBlock('VALUE'))) };
      case 'mc_cond_op':
        return { type: 'is_op' };
      case 'mc_cond_chance': {
        const pct = Math.min(100, Math.max(0, Number(field(block, 'PERCENT', '50')) || 0));
        return { type: 'chance', value: pct / 100 };
      }
      case 'mc_cond_name':
        return { type: 'player_name_equals', value: String(valueOf(block.getInputTargetBlock('VALUE'))) };
      case 'mc_cond_has_item':
        return { type: 'has_item', value: String(valueOf(block.getInputTargetBlock('VALUE'))) };
      case 'mc_cond_gamemode':
        return { type: 'gamemode_equals', value: field(block, 'MODE', 'SURVIVAL') };
      case 'mc_cond_world':
        return { type: 'world_equals', value: String(valueOf(block.getInputTargetBlock('VALUE'))) };
      case 'mc_cond_enchant':
        return { type: 'has_enchant', value: String(valueOf(block.getInputTargetBlock('VALUE'))) };
      case 'mc_cond_race':
        return { type: 'race_equals', value: String(valueOf(block.getInputTargetBlock('VALUE'))).trim().toLowerCase() };
      case 'mc_cond_display':
        return { type: 'display_exists', value: String(valueOf(block.getInputTargetBlock('VALUE'))).trim() };
      case 'mc_trigger_test':
        return { type: 'ability_ready' };
      case 'mc_cond_state': {
        const op = field(block, 'OP', 'eq');
        return {
          type: op === 'gte' ? 'state_gte' : op === 'lte' ? 'state_lte' : 'state_equals',
          key: field(block, 'KEY', '').trim().toLowerCase(),
          value: String(valueOf(block.getInputTargetBlock('VALUE'))),
        };
      }
      case 'logic_compare': {
        const op = field(block, 'OP', 'EQ');
        const map = { EQ: 'eq', NEQ: 'neq', LT: 'lt', LTE: 'lte', GT: 'gt', GTE: 'gte' };
        return {
          type: 'compare',
          op: map[op] || 'eq',
          left: valueOf(block.getInputTargetBlock('A')),
          right: valueOf(block.getInputTargetBlock('B')),
        };
      }
      case 'logic_operation': {
        const op = field(block, 'OP', 'AND') === 'OR' ? 'or' : 'and';
        return {
          type: op,
          left: conditionOf(block.getInputTargetBlock('A')),
          right: conditionOf(block.getInputTargetBlock('B')),
        };
      }
      case 'logic_negate':
        return { type: 'not', value: conditionOf(block.getInputTargetBlock('BOOL')) };
      case 'logic_boolean':
        return Boolean(valueOf(block));
      default:
        return { type: 'chance', value: 0 };
    }
  }

  /* ---------- Chamadas de uma entrada de declaração ---------- */
  function statementsFrom(container, inputName, warnings) {
    const out = [];
    if (!container) return out;
    let block = container.getInputTargetBlock(inputName);
    let guard = 0;
    while (block && guard++ < 500) {
      if (!block.isEnabled()) {
        warnings.push('Bloco desativado ignorado: ' + block.type);
      } else {
        const node = statementOf(block, warnings);
        if (node) out.push(node);
      }
      block = block.getNextBlock();
    }
    return out;
  }

  /* ---------- Ações (statements) ---------- */
  function statementOf(block, warnings) {
    switch (block.type) {
      case 'mc_say':
        return {
          op: 'send_message',
          target: field(block, 'TARGET', 'player'),
          text: String(valueOf(block.getInputTargetBlock('TEXT'))),
        };
      case 'mc_give':
        return {
          op: 'give_item',
          item: field(block, 'ITEM', ''),
          amount: Math.max(1, Math.min(64, Number(field(block, 'AMOUNT', '1')) || 1)),
        };
      case 'mc_console':
        return { op: 'console_command', command: String(valueOf(block.getInputTargetBlock('COMMAND'))) };
      case 'mc_sound':
        return {
          op: 'play_sound',
          sound: field(block, 'SOUND', 'ENTITY_PLAYER_LEVELUP'),
          volume: Number(field(block, 'VOLUME', '1')) || 1,
          pitch: Number(field(block, 'PITCH', '1')) || 1,
        };
      case 'mc_teleport':
        return {
          op: 'teleport',
          x: field(block, 'X', '0'),
          y: field(block, 'Y', '100'),
          z: field(block, 'Z', '0'),
        };
      case 'mc_heal':
        return { op: 'heal' };
      case 'mc_feed':
        return { op: 'feed' };
      case 'mc_effect':
        return {
          op: 'effect',
          potion: field(block, 'POTION', 'HEAL'),
          duration: Math.max(1, Number(field(block, 'DURATION', '30')) || 30),
          amplifier: Math.max(0, Number(field(block, 'AMPLIFIER', '0')) || 0),
        };
      case 'mc_kick':
        return { op: 'kick', reason: String(valueOf(block.getInputTargetBlock('REASON'))) };
      case 'mc_setblock':
        return {
          op: 'set_block',
          material: field(block, 'MATERIAL', 'STONE'),
          x: field(block, 'X', '0'),
          y: field(block, 'Y', '64'),
          z: field(block, 'Z', '0'),
        };
      case 'mc_cancel':
        return { op: 'cancel_event' };
      case 'mc_xp':
        return { op: 'give_xp', amount: Math.max(1, Number(field(block, 'AMOUNT', '10')) || 10) };
      case 'mc_gamemode':
        return { op: 'set_gamemode', mode: field(block, 'MODE', 'SURVIVAL') };
      case 'mc_clear':
        return { op: 'clear_inventory' };
      case 'mc_enchant':
        return {
          op: 'enchant_held',
          enchant: field(block, 'ENCHANT', 'SHARPNESS'),
          level: Math.max(1, Number(field(block, 'LEVEL', '1')) || 1),
        };
      case 'mc_time':
        return { op: 'set_time', time: field(block, 'TIME', 'day') };
      case 'mc_weather':
        return { op: 'set_weather', weather: field(block, 'WEATHER', 'clear') };
      case 'mc_title':
        return {
          op: 'title',
          title: String(valueOf(block.getInputTargetBlock('TITLE'))),
          subtitle: String(valueOf(block.getInputTargetBlock('SUBTITLE'))),
          stay: Math.max(1, Number(field(block, 'STAY', '3')) || 3),
        };
      case 'mc_actionbar':
        return { op: 'actionbar', text: String(valueOf(block.getInputTargetBlock('TEXT'))) };
      case 'mc_apply_enchant':
        return {
          op: 'apply_enchant',
          enchant: field(block, 'ENCHANT', '').trim().toLowerCase(),
          level: Math.max(1, Number(field(block, 'LEVEL', '1')) || 1),
        };
      case 'mc_mcfunction':
        return {
          op: 'run_mcfunction',
          mode: field(block, 'MODE', 'inline'),
          text: String(valueOf(block.getInputTargetBlock('TEXT'))),
        };
      case 'mc_break_tree':
        return { op: 'break_tree', limit: clampLimit(field(block, 'LIMIT', '64')) };
      case 'mc_break_vein':
        return { op: 'break_vein', limit: clampLimit(field(block, 'LIMIT', '64')) };
      case 'mc_break_radius':
        return {
          op: 'break_radius',
          radius: Math.max(0, Math.min(5, Number(field(block, 'RADIUS', '1')) || 0)),
          limit: clampLimit(field(block, 'LIMIT', '64')),
        };
      case 'mc_open_gui':
        return { op: 'open_gui', gui: String(valueOf(block.getInputTargetBlock('GUI'))) };
      case 'mc_gui_give':
        return { op: 'give_gui_item' };
      case 'mc_set_race':
        return { op: 'set_race', race: field(block, 'RACE', '').trim().toLowerCase() };
      case 'mc_cooldown':
        return { op: 'cooldown', seconds: Math.max(0, Number(field(block, 'SECONDS', '10')) || 0) };
      case 'mc_display_create':
        return {
          op: 'display_create',
          display: field(block, 'DISPLAY', ''),
          x: Number(field(block, 'X', '0')) || 0,
          y: Number(field(block, 'Y', '1')) || 1,
          z: Number(field(block, 'Z', '2')) || 2,
        };
      case 'mc_display_style':
        return {
          op: 'display_style',
          display: field(block, 'DISPLAY', ''),
          style: {
            material: field(block, 'MATERIAL', 'STONE'),
            blockLight: Math.max(0, Math.min(15, Number(field(block, 'BRIGHTNESS', '15')) || 15)),
            skyLight: Math.max(0, Math.min(15, Number(field(block, 'BRIGHTNESS', '15')) || 15)),
            shadow: Math.max(0, Math.min(1, Number(field(block, 'SHADOW', '0.5')) || 0)),
            glowColor: field(block, 'COLOR', '255,0,0'),
          },
        };
      case 'mc_display_move':
        return {
          op: 'display_move',
          display: field(block, 'DISPLAY', ''),
          x: Number(field(block, 'X', '0')) || 0,
          y: Number(field(block, 'Y', '0')) || 0,
          z: Number(field(block, 'Z', '0')) || 0,
          degrees: Number(field(block, 'DEGREES', '45')) || 0,
        };
      case 'mc_display_remove':
        return { op: 'display_remove', display: field(block, 'DISPLAY', '') };
      case 'mc_launch_projectile':
        return { op: 'launch_projectile', projectile: field(block, 'PROJECTILE', '') };
      case 'mc_state_set':
        return {
          op: 'state_set',
          key: field(block, 'KEY', '').trim().toLowerCase(),
          value: valueOf(block.getInputTargetBlock('VALUE')),
        };
      case 'mc_state_inc':
        return {
          op: 'state_inc',
          key: field(block, 'KEY', '').trim().toLowerCase(),
          amount: Number(field(block, 'AMOUNT', '1')) || 0,
        };
      case 'mc_var_set':
        return {
          op: 'var_set',
          name: field(block, 'NAME', '').trim().toLowerCase(),
          value: valueOf(block.getInputTargetBlock('VALUE')),
        };
      case 'variables_set': {
        const model = block.getFieldValue('VAR');
        const name = model && model.name ? model.name : String(model || '');
        return {
          op: 'var_set',
          name: name.trim().toLowerCase(),
          value: valueOf(block.getInputTargetBlock('VALUE')),
        };
      }
      case 'controls_if':
        return {
          op: 'if',
          condition: conditionOf(block.getInputTargetBlock('IF0')),
          then: statementsFrom(block, 'DO0', warnings),
          else: statementsFrom(block, 'ELSE', warnings),
        };
      case 'controls_repeat_ext':
        return {
          op: 'repeat',
          count: Math.max(1, Math.min(20, Number(valueOf(block.getInputTargetBlock('TIMES'))) || 1)),
          body: statementsFrom(block, 'DO', warnings),
        };
      case 'mc_if':
        return {
          op: 'if',
          condition: conditionOf(block.getInputTargetBlock('COND')),
          then: statementsFrom(block, 'DO', warnings),
          else: statementsFrom(block, 'ELSE', warnings),
        };
      case 'mc_repeat':
        return {
          op: 'repeat',
          count: Math.max(1, Math.min(20, Number(field(block, 'COUNT', '3')) || 3)),
          body: statementsFrom(block, 'DO', warnings),
        };
      default:
        warnings.push('Bloco de ação não reconhecido: ' + block.type);
        return null;
    }
  }

  function abilitiesFrom(block, warnings) {
    const abilities = [];
    let ability = block.getInputTargetBlock('ABILITIES');
    let guard = 0;
    while (ability && guard++ < 100) {
      if (ability.type === 'mc_item_ability') {
        abilities.push({
          trigger: field(ability, 'TRIGGER', 'right_click'),
          body: statementsFrom(ability, 'DO', warnings),
        });
      }
      ability = ability.getNextBlock();
    }
    return abilities;
  }

  function guiSlotsFrom(block, warnings) {
    const slots = [];
    let slot = block.getInputTargetBlock('ITEMS');
    let guard = 0;
    while (slot && guard++ < 100) {
      if (slot.type === 'mc_gui_slot') {
        const index = Math.max(0, Math.min(53, Number(field(slot, 'SLOT', '0')) || 0));
        slots.push({
          slot: index,
          item: field(slot, 'ITEM', '').trim(),
          amount: Math.max(1, Math.min(64, Number(field(slot, 'AMOUNT', '1')) || 1)),
          pickup: field(slot, 'PICKUP', 'false') === 'true',
          onClick: field(slot, 'ONCLICK', 'none'),
          target: field(slot, 'TARGET', '').trim(),
          body: statementsFrom(slot, 'DO', warnings),
        });
      }
      slot = slot.getNextBlock();
    }
    return slots;
  }

  /* ---------- Compilação completa ---------- */
  function compile(workspace, meta) {
    const warnings = [];
    const commands = [];
    const events = [];
    const items = [];
    const enchantments = [];
    const guis = (meta && Array.isArray(meta.customGuis)) ? meta.customGuis.slice() : [];
    const races = [];
    const abilities = [];
    const displays = [];
    const projectiles = [];
    const systems = [];
    const commandNames = Object.create(null);
    const itemIds = Object.create(null);
    const enchantIds = Object.create(null);
    const guiIds = Object.create(null);
    const raceIds = Object.create(null);
    const abilityIds = Object.create(null);
    const displayIds = Object.create(null);
    const projectileIds = Object.create(null);

    const topBlocks = workspace.getTopBlocks(true);
    topBlocks.forEach(function (block) {
      if (!block.isEnabled()) return;
      switch (block.type) {
        case 'mc_command': {
          const name = field(block, 'NAME', '').trim().replace(/^\//, '');
          if (!COMMAND_NAME.test(name)) {
            warnings.push('Nome de comando inválido: "' + name + '" (use letras, números, - e _)');
            return;
          }
          if (commandNames[name]) {
            warnings.push('Comando duplicado: /' + name);
            return;
          }
          commandNames[name] = true;
          commands.push({
            name: name,
            description: 'Comando ' + name + ' criado com BlockCraft Studio',
            permission: field(block, 'PERM', '').trim() || 'none',
            aliases: [],
            body: statementsFrom(block, 'DO', warnings),
          });
          break;
        }
        case 'mc_event':
          events.push({
            trigger: field(block, 'TRIGGER', 'player_join'),
            filter: field(block, 'FILTER', '').trim(),
            body: statementsFrom(block, 'DO', warnings),
          });
          break;
        case 'mc_item': {
          const id = field(block, 'ID', '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
          if (!id) {
            warnings.push('Item sem id válido: "' + field(block, 'ID', '') + '"');
            return;
          }
          if (itemIds[id]) {
            warnings.push('Id de item duplicado: ' + id);
            return;
          }
          itemIds[id] = true;
          const loreText = field(block, 'LORE', '');
          items.push({
            id: id,
            name: field(block, 'NAME', id),
            material: field(block, 'MATERIAL', 'STICK'),
            lore: loreText.split('|').map(function (s) { return s.trim(); }).filter(Boolean),
            amount: 1,
            enchantments: parseEnchants(field(block, 'ENCHANTS', '')),
            abilities: abilitiesFrom(block, warnings),
          });
          break;
        }
        case 'mc_custom_enchant': {
          const id = field(block, 'ID', '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
          if (!id) {
            warnings.push('Encantamento sem id válido: "' + field(block, 'ID', '') + '"');
            return;
          }
          if (enchantIds[id]) {
            warnings.push('Id de encantamento duplicado: ' + id);
            return;
          }
          enchantIds[id] = true;
          enchantments.push({
            id: id,
            name: field(block, 'NAME', id),
            apply: field(block, 'APPLY', 'item'),
            target: field(block, 'TARGET', '').trim(),
            maxLevel: Math.max(1, Math.min(10, Number(field(block, 'MAXLEVEL', '1')) || 1)),
            abilities: abilitiesFrom(block, warnings),
          });
          break;
        }
        case 'mc_gui': {
          const id = field(block, 'ID', '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
          if (!id) {
            warnings.push('Interface sem id válido: "' + field(block, 'ID', '') + '"');
            return;
          }
          if (guiIds[id]) {
            warnings.push('Id de interface duplicado: ' + id);
            return;
          }
          guiIds[id] = true;
          let slots = Math.round(Number(field(block, 'SLOTS', '27')) || 27);
          slots = Math.max(9, Math.min(54, Math.round(slots / 9) * 9));
          guis.push({
            id: id,
            title: field(block, 'TITLE', id),
            slots: slots,
            items: guiSlotsFrom(block, warnings),
          });
          break;
        }
        case 'mc_gui_slot':
          warnings.push('Bloco de slot solto: coloque-o dentro de um bloco "Criar interface".');
          break;
        case 'mc_race': {
          const id = field(block, 'ID', '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
          if (!id) { warnings.push('Raça sem id válido.'); return; }
          if (raceIds[id]) { warnings.push('Id de raça duplicado: ' + id); return; }
          raceIds[id] = true;
          const abilityRefs = [];
          let ref = block.getInputTargetBlock('ABILITIES');
          let guard = 0;
          while (ref && guard++ < 100) {
            if (ref.type === 'mc_race_ability') {
              abilityRefs.push(field(ref, 'ABILITY', '').trim().toLowerCase());
            }
            ref = ref.getNextBlock();
          }
          races.push({
            id: id,
            name: field(block, 'NAME', id),
            icon: field(block, 'ICON', 'EMERALD'),
            abilities: abilityRefs.filter(Boolean),
            passive: statementsFrom(block, 'PASSIVE', warnings),
          });
          break;
        }
        case 'mc_race_ability':
          warnings.push('Bloco de habilidade de raça solto: coloque-o dentro de "Criar raça".');
          break;
        case 'mc_system': {
          const id = field(block, 'ID', '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
          if (!id) { warnings.push('Sistema sem id válido.'); return; }
          const rules = [];
          let rule = block.getInputTargetBlock('RULES');
          let guard = 0;
          while (rule && guard++ < 100) {
            if (rule.type === 'mc_rule') {
              rules.push({
                name: field(rule, 'NAME', 'Regra'),
                trigger: field(rule, 'TRIGGER', 'join'),
                condition: conditionOf(rule.getInputTargetBlock('COND')),
                actions: statementsFrom(rule, 'DO', warnings),
              });
            }
            rule = rule.getNextBlock();
          }
          systems.push({ id: id, name: field(block, 'NAME', id), rules: rules });
          break;
        }
        case 'mc_rule':
          warnings.push('Bloco de regra solto: coloque-o dentro de "Criar sistema".');
          break;
        case 'mc_ability': {
          const id = field(block, 'ID', '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
          if (!id) { warnings.push('Habilidade sem id válido.'); return; }
          if (abilityIds[id]) { warnings.push('Id de habilidade duplicado: ' + id); return; }
          abilityIds[id] = true;
          abilities.push({
            id: id,
            name: field(block, 'NAME', id),
            trigger: field(block, 'TRIGGER', 'right_click'),
            shortcut: field(block, 'SHORTCUT', '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, ''),
            cooldown: Math.max(0, Number(field(block, 'COOLDOWN', '5')) || 0),
            cost: Math.max(0, Number(field(block, 'COST', '0')) || 0),
            race: field(block, 'RACE', '').trim().toLowerCase(),
            body: statementsFrom(block, 'DO', warnings),
          });
          break;
        }
        case 'mc_projectile': {
          const id = field(block, 'ID', '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
          if (!id) { warnings.push('Projétil sem id válido.'); return; }
          if (projectileIds[id]) { warnings.push('Id de projétil duplicado: ' + id); return; }
          projectileIds[id] = true;
          projectiles.push({
            id: id,
            display: field(block, 'DISPLAY', '').trim().toLowerCase() || id,
            speed: Number(field(block, 'SPEED', '1.2')) || 1.2,
            gravity: Number(field(block, 'GRAVITY', '-0.02')) || -0.02,
            lifetime: Math.max(1, Math.min(400, Number(field(block, 'LIFETIME', '100')) || 100)),
            damage: Math.max(0, Math.min(100, Number(field(block, 'DAMAGE', '6')) || 6)),
            onHit: statementsFrom(block, 'ONHIT', warnings),
          });
          displays.push({
            id: field(block, 'DISPLAY', '').trim().toLowerCase() || id,
            material: 'FIRE',
            scale: [0.3, 0.3, 0.3],
            glow: true,
            glowColor: '255,120,0',
            viewRange: 1,
            shadow: 0.5,
            interpolation: 2,
          });
          break;
        }
        case 'mc_item_ability':
          warnings.push('Bloco de habilidade solto: coloque-o dentro de um bloco "Criar item".');
          break;
        default:
          if (/^mc_/.test(block.type)) {
            warnings.push('Bloco solto ignorado: ' + block.type);
          }
          break;
      }
    });

    const ast = {
      format: 'mcplugin@1',
      name: (meta && meta.name) || 'Meu Plugin',
      version: (meta && meta.version) || '1.0.0',
      author: (meta && meta.author) || '',
      minecraftVersion: (meta && meta.gameVersion) || '1.20',
      generatedBy: 'BlockCraft Studio',
      workspace: null,
      commands: commands,
      events: events,
      items: items,
      enchantments: enchantments,
      guis: guis,
      races: races,
      abilities: abilities,
      displays: displays,
      projectiles: projectiles,
      systems: systems,
    };

    return { ast: ast, warnings: warnings, count: topBlocks.length };
  }

  global.BlockCraftCompiler = {
    compile: compile,
    valueOf: valueOf,
    conditionOf: conditionOf,
  };
})(window);
