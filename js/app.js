/* BlockCraft Studio — Aplicação principal */
(function () {
  'use strict';

  const $ = function (sel) { return document.querySelector(sel); };
  const $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  const t = function (key, vars) { return window.I18N.t(key, vars); };

  const ICON_PATHS = {
    chat: '<path d="M5 5h14v10H9l-4 4z"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M4 13h16M12 9v11M8.5 9a2.5 2.5 0 1 1 2.5-2.5M15.5 9a2.5 2.5 0 1 0-2.5-2.5"/>',
    wand: '<path d="m5 19 9-9M14 6l4 4M17 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 20v-2a6 6 0 0 0-3-5"/>',
    shield: '<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    gem: '<path d="m12 3 8 6-8 12-8-12z"/><path d="M4 9h16M12 3v18"/>',
    axe: '<path d="M14 3 5 20M10 7c4-4 9-4 11-1-3-1-6 0-8 2"/>',
    pick: '<path d="M6 20 16 7M4 7c5-5 13-4 17 0-5-2-10-1-14 2"/>',
    grid: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M9 4v16M14 4v16M4 9h16M4 14h16"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  };
  const TUTORIAL_ICONS = {
    hello: 'chat', kit: 'gift', wand: 'wand', welcome: 'users', moderation: 'shield',
    vip: 'gem', tree: 'axe', vein: 'pick', radius: 'grid', functions: 'file',
  };
  function uiIcon(name) {
    return '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICON_PATHS[name] || ICON_PATHS.chat) + '</svg>';
  }

  const state = {
    workspace: null,
    lastAst: null,
    lastResult: null,
    currentView: 'home',
    tutorialFilter: 'all',
    currentDoc: 'overview',
    toastTimer: null,
    compileTimer: null,
    currentProjectId: null,
    gameVersion: '1.20.1',
    versionGateShown: false,
    customGuis: [],
  };

  const STORAGE_PROJECTS = 'blockcraft.projects';
  const STORAGE_CURRENT = 'blockcraft.current';

  const SPRITE_TRASH = '<svg class="icon-sprite" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' +
    '<g fill="#25292d"><path d="M6 3h1v1H6z M9 3h1v1H9z M3 4h10v1H3z M2 5h12v1H2z M3 7h10v1H3z M3 13h10v1H3z"/></g>' +
    '<g fill="#585f65"><path d="M3 6h10v1H3z M12 8h1v5h-1z M6 8h1v4H6z M9 8h1v4H9z M4 12h8v1H4z"/></g>' +
    '<g fill="#8b949b"><path d="M4 8h8v4H4z"/></g>' +
    '<g fill="#c5ccd2"><path d="M7 2h2v1H7z M3 5h10v1H3z M3 8h1v5H3z"/></g>' +
    '<g fill="#e9eef2"><path d="M4 5h2v1H4z"/></g></svg>';

  const SPRITE_CLOSE = '<svg class="icon-sprite" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' +
    '<g fill="#25292d"><path d="M3 3h3v1H3z M10 3h3v1h-3z M4 4h3v1H4z M9 4h3v1H9z M4 5h3v1H4z M9 5h3v1H9z M5 6h4v1H5z M6 7h4v1H6z M6 8h4v1H6z M5 9h4v1H5z M4 10h3v1H4z M9 10h3v1H9z M4 11h3v1H4z M9 11h3v1H9z M3 12h3v1H3z M10 12h3v1h-3z"/></g>' +
    '<g fill="#d85353"><path d="M4 4h2v1H4z M10 4h2v1h-2z M5 5h2v1H5z M9 5h2v1H9z M6 6h2v1H6z M8 6h2v1H8z M7 7h2v1H7z M6 9h2v1H6z M8 9h2v1H8z M5 10h2v1H5z M9 10h2v1H9z M4 11h2v1H4z M10 11h2v1h-2z"/></g>' +
    '<g fill="#ff9b9b"><path d="M4 4h1v1H4z M10 4h1v1h-1z M5 5h1v1H5z M9 5h1v1H9z M6 6h1v1H6z M8 6h1v1H8z"/></g></svg>';

  /* ------------------------------------------------------------------ */
  /* Utilitários                                                         */
  /* ------------------------------------------------------------------ */
  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  function slug(value) {
    return String(value || 'plugin')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'plugin';
  }

  function getMeta() {
    return {
      name: ($('#projectName').value || '').trim() || t('editor.untitled'),
      version: ($('#projectVersion').value || '').trim() || '1.0.0',
      author: ($('#projectAuthor').value || '').trim(),
      gameVersion: ($('#gameVersion').value || '').trim() || '1.20.1',
      customGuis: state.customGuis.slice(),
    };
  }

  function readProjects() {
    try { return JSON.parse(localStorage.getItem(STORAGE_PROJECTS) || '[]'); }
    catch (e) { return []; }
  }

  function writeProjects(list) {
    try { localStorage.setItem(STORAGE_PROJECTS, JSON.stringify(list)); }
    catch (e) { toast('LocalStorage indisponível'); }
  }

  function download(filename, content) {
    const blob = content instanceof Blob
      ? content
      : new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ------------------------------------------------------------------ */
  /* Blockly                                                             */
  /* ------------------------------------------------------------------ */
  function applyBlocklyLocale(lang) {
    if (!window.Blockly || !Blockly.Msg) return;
    const src = lang === 'en' ? window.__blocklyEnMsg : window.__blocklyPtMsg;
    if (!src) return;
    Object.keys(Blockly.Msg).forEach(function (key) { delete Blockly.Msg[key]; });
    Object.assign(Blockly.Msg, src);
  }

  function buildWorkspaceOptions() {
    return {
      toolbox: window.BlockCraftBlocks.getToolbox(window.I18N.getLang()),
      trashcan: true,
      scrollbars: true,
      sounds: false,
      zoom: { controls: false, wheel: true, startScale: 0.82, maxScale: 1.6, minScale: 0.4, scaleSpeed: 1.15 },
      grid: { spacing: 20, length: 3, colour: '#ccc', snap: true },
      move: { scrollbars: true, drag: true, wheel: true },
    };
  }

  function initWorkspace(serialized) {
    if (typeof window.Blockly === 'undefined') {
      $('#blocklyDiv').innerHTML = '<div style="padding:40px;color:#333;font-family:sans-serif">' +
        'Blockly não carregou. Verifique sua conexão com a internet e recarregue a página.</div>';
      return;
    }
    applyBlocklyLocale(window.I18N.getLang());
    window.BlockCraftBlocks.defineBlocks(window.I18N.getLang());

    if (state.workspace) {
      try { state.workspace.dispose(); } catch (e) { /* ignore */ }
      state.workspace = null;
    }
    state.workspace = Blockly.inject('blocklyDiv', buildWorkspaceOptions());

    if (serialized) {
      try { Blockly.serialization.workspaces.load(serialized, state.workspace); }
      catch (e) { console.warn('Não foi possível restaurar o workspace', e); }
    }
    state.workspace.addChangeListener(onWorkspaceChange);
    enableTouchContextMenu(state.workspace);
    refresh();
  }

  /** No celular/tablet, segurar um bloco (sem arrastar) abre o menu de contexto. */
  function enableTouchContextMenu(workspace) {
    const svg = workspace.getSvgRoot && workspace.getSvgRoot();
    if (!svg) return;
    let timer = null;
    let startX = 0;
    let startY = 0;
    let pressedBlock = null;

    svg.addEventListener('pointerdown', function (event) {
      if (event.pointerType !== 'touch') return;
      const element = event.target.closest && event.target.closest('[data-id]');
      if (!element) return;
      pressedBlock = workspace.getBlockById(element.getAttribute('data-id'));
      if (!pressedBlock) return;
      startX = event.clientX;
      startY = event.clientY;
      const originalEvent = event;
      timer = setTimeout(function () {
        timer = null;
        if (!pressedBlock) return;
        try {
          pressedBlock.showContextMenu(originalEvent);
        } catch (error) {
          console.warn('Não foi possível abrir o menu de contexto:', error);
        }
      }, 550);
    }, true);

    svg.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'touch' || !timer) return;
      if (Math.abs(event.clientX - startX) > 8 || Math.abs(event.clientY - startY) > 8) {
        clearTimeout(timer);
        timer = null;
      }
    }, true);

    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (name) {
      svg.addEventListener(name, function (event) {
        if (event.pointerType !== 'touch') return;
        clearTimeout(timer);
        timer = null;
        pressedBlock = null;
      }, true);
    });
  }

  function onWorkspaceChange(event) {
    if (!event || event.isUiEvent) return;
    clearTimeout(state.compileTimer);
    state.compileTimer = setTimeout(refresh, 120);
  }

  function guiGridHtml(gui) {
    if (!gui) return '';
    const slots = Math.max(9, Math.min(54, Math.round(Number(gui.slots) || 27)));
    const bySlot = Object.create(null);
    (gui.items || []).forEach(function (item) {
      const index = Math.max(0, Math.min(slots - 1, Number(item.slot) || 0));
      bySlot[index] = item;
    });
    const title = String(gui.title || '').replace(/&/g, '§').replace(/§./g, '');
    let html = '<div class="gui-window"><div class="gui-title">' + escapeHtml(title) + '</div><div class="gui-grid">';
    for (let i = 0; i < slots; i++) {
      const item = bySlot[i];
      if (!item) { html += '<div class="gui-slot empty"></div>'; continue; }
      const label = String(item.item || '').replace(/&/g, '§').replace(/§./g, '');
      const badge = item.pickup === true ? ''
        : '<span class="gui-lock" title="' + t('editor.guiLocked') + '">•</span>';
      let action = '';
      if (item.onClick === 'give') action = '<span class="gui-action" title="' + t('editor.guiGive') + '">+</span>';
      else if (item.onClick === 'open_gui') action = '<span class="gui-action" title="' + t('editor.guiOpen') + '">&gt;</span>';
      else if (item.onClick === 'run') action = '<span class="gui-action" title="' + t('editor.guiRun') + '">*</span>';
      else if (item.onClick === 'close') action = '<span class="gui-action" title="' + t('editor.guiClose') + '">x</span>';
      html += '<div class="gui-slot" title="' + escapeHtml(label) + '">' +
        '<div class="gui-item">' + escapeHtml(label.slice(0, 14)) + '</div>' + badge + action + '</div>';
    }
    return html + '</div></div>';
  }

  function renderGuiPreview(ast) {
    const card = $('#guiPreviewCard');
    if (!card) return;
    const guis = (ast && ast.guis) || [];
    card.hidden = guis.length === 0;
    if (!guis.length) return;
    $('#guiPreview').innerHTML = guis.map(function (gui) {
      return '<div class="gui-preview-block"><p class="gui-preview-id">' + escapeHtml(gui.id) + '</p>' +
        guiGridHtml(gui) + '</div>';
    }).join('');
  }

  function refresh() {
    if (!state.workspace) return;
    const result = window.BlockCraftCompiler.compile(state.workspace, getMeta());
    state.lastResult = result;
    state.lastAst = result.ast;

    const display = JSON.parse(JSON.stringify(result.ast));
    delete display.workspace;
    $('#jsonPreview').textContent = JSON.stringify(display, null, 2);
    $('#blocksCount').textContent = String(result.count);
    renderGuiPreview(result.ast);

    const statusText = $('#statusText');
    const errors = $('#statusErrors');
    errors.innerHTML = '';
    if (result.warnings.length) {
      statusText.textContent = t('editor.status.warn');
      statusText.style.color = '#e2e4e6';
      result.warnings.slice(0, 8).forEach(function (msg) {
        const div = document.createElement('div');
        div.className = 'error-item';
        div.textContent = '• ' + msg;
        errors.appendChild(div);
      });
    } else if (result.count === 0) {
      statusText.textContent = t('editor.status.empty');
      statusText.style.color = '#a9acaf';
    } else {
      statusText.textContent = t('editor.status.ok');
      statusText.style.color = '#e6e8ea';
    }

    try { localStorage.setItem(STORAGE_CURRENT, JSON.stringify(Blockly.serialization.workspaces.save(state.workspace))); }
    catch (e) { /* ignore */ }
    autoSave();
  }

  /** Salva automaticamente o projeto atual na lista do navegador. */
  function autoSave() {
    if (!state.workspace) return;
    if (!state.currentProjectId) state.currentProjectId = 'p_' + Date.now();
    const ast = compileWithWorkspace();
    const project = {
      id: state.currentProjectId,
      name: ast.name,
      version: ast.version,
      gameVersion: ast.minecraftVersion,
      updatedAt: new Date().toLocaleString(),
      workspace: ast.workspace,
      customGuis: state.customGuis.slice(),
      meta: { name: ast.name, version: ast.version, author: ast.author },
    };
    const list = readProjects().filter(function (p) { return p.id !== state.currentProjectId; });
    list.unshift(project);
    writeProjects(list.slice(0, 50));
    state.gameVersion = ast.minecraftVersion;
  }

  /* ------------------------------------------------------------------ */
  /* Editor: ações                                                       */
  /* ------------------------------------------------------------------ */
  function compileWithWorkspace() {
    const ast = window.BlockCraftCompiler.compile(state.workspace, getMeta()).ast;
    ast.workspace = Blockly.serialization.workspaces.save(state.workspace);
    return ast;
  }

  function actionNew() {
    if (!state.workspace) return;
    state.currentProjectId = null;
    state.customGuis = [];
    state.workspace.clear();
    $('#projectName').value = t('editor.untitled');
    $('#projectVersion').value = '1.0.0';
    $('#projectAuthor').value = '';
    refresh();
    toast(t('editor.cleared'));
  }

  function actionSave() {
    autoSave();
    toast(t('editor.saved'));
  }

  function actionExport() {
    if (!state.workspace) return;
    const ast = compileWithWorkspace();
    if (!ast.commands.length && !ast.events.length && !ast.items.length) {
      toast(t('editor.status.empty'));
      return;
    }
    download(slug(ast.name) + '.mcplugin.json', JSON.stringify(ast, null, 2));
    toast(t('editor.exported'));
  }

  function actionExportJar() {
    if (!state.workspace) return;
    const ast = compileWithWorkspace();
    if (!ast.commands.length && !ast.events.length && !ast.items.length) {
      toast(t('editor.status.empty'));
      return;
    }
    try {
      const blob = window.BlockCraftJar.buildJar(ast, $('#gameVersion').value);
      download(slug(ast.name) + '.jar', blob);
      toast(t('editor.jarReady'));
    } catch (error) {
      console.error(error);
      toast(t('editor.jarError'));
    }
  }

  function actionImport(file) {
    const reader = new FileReader();
    reader.onload = function () {
      let data;
      try { data = JSON.parse(reader.result); }
      catch (e) { toast(t('editor.importError')); return; }
      if (!data || data.format !== 'mcplugin@1') { toast(t('editor.importError')); return; }
      state.currentProjectId = null;
      initWorkspace(data.workspace || null);
      $('#projectName').value = data.name || t('editor.untitled');
      $('#projectVersion').value = data.version || '1.0.0';
      $('#projectAuthor').value = data.author || '';
      if (data.minecraftVersion || data.gameVersion) $('#gameVersion').value = data.minecraftVersion || data.gameVersion;
      state.customGuis = (data.guis || []).slice();
      refresh();
      toast(t('editor.imported'));
    };
    reader.readAsText(file);
  }

  function applyProject(project) {
    state.currentProjectId = project.id;
    initWorkspace(project.workspace || null);
    if (project.meta) {
      $('#projectName').value = project.meta.name || t('editor.untitled');
      $('#projectVersion').value = project.meta.version || '1.0.0';
      $('#projectAuthor').value = project.meta.author || '';
    }
    if (project.gameVersion) $('#gameVersion').value = project.gameVersion;
    state.customGuis = (project.customGuis || []).slice();
    refresh();
  }

  /* ------------------------------------------------------------------ */
  /* Modal                                                               */
  /* ------------------------------------------------------------------ */
  function openModal(html) {
    const root = $('#modalRoot');
    root.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + '</div>';
    root.hidden = false;
    document.body.style.overflow = 'hidden';
    root.querySelectorAll('.modal-close').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
  }

  function closeModal() {
    const root = $('#modalRoot');
    root.hidden = true;
    root.innerHTML = '';
    document.body.style.overflow = '';
  }

  function showProjects() {
    const projects = readProjects();
    let body = '';
    if (!projects.length) {
      body = '<p style="color:var(--muted);font-size:14px">' + t('editor.noProjects') + '</p>';
    } else {
      body = projects.map(function (p) {
        return '<div class="project-row">' +
          '<div class="proj-info"><strong>' + escapeHtml(p.name || '—') + '</strong>' +
          '<small>' + escapeHtml(p.updatedAt || '') + ' · v' + escapeHtml(p.version || '1.0.0') +
          ' · MC ' + escapeHtml(p.gameVersion || '1.20.1') + '</small></div>' +
          '<button class="btn btn-sm btn-primary" data-open-project="' + p.id + '">' + t('editor.openProject') + '</button>' +
          '<button class="btn btn-sm icon-btn danger" data-delete-project="' + p.id + '" aria-label="' + t('editor.confirmDelete') + '">' + SPRITE_TRASH + '</button>' +
          '</div>';
      }).join('');
    }
    openModal(
      '<div class="modal-head"><div><h2>' + t('editor.projects') + '</h2><p>' + t('editor.subtitle') + '</p></div>' +
      '<button class="modal-close" aria-label="' + t('common.close') + '">' + SPRITE_CLOSE + '</button></div>' +
      '<div class="modal-body">' + body + '</div>'
    );
    $$('[data-open-project]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const p = readProjects().find(function (x) { return x.id === btn.getAttribute('data-open-project'); });
        if (p) { applyProject(p); closeModal(); }
      });
    });
    $$('[data-delete-project]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!window.confirm(t('editor.confirmDelete'))) return;
        const id = btn.getAttribute('data-delete-project');
        writeProjects(readProjects().filter(function (x) { return x.id !== id; }));
        showProjects();
      });
    });
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------ */
  /* Seleção de versão do Minecraft                                      */
  /* ------------------------------------------------------------------ */
  const GAME_VERSIONS = ['1.20', '1.20.1', '1.20.4', '1.20.6', '1.21', '1.21.4', '1.21.8'];

  function showVersionModal() {
    const options = GAME_VERSIONS.map(function (v) {
      return '<option value="' + v + '"' + (v === state.gameVersion ? ' selected' : '') + '>' + v + '</option>';
    }).join('');
    openModal(
      '<div class="modal-head"><div><h2>' + t('version.title') + '</h2><p>' + t('version.subtitle') + '</p></div>' +
      '<button class="modal-close" aria-label="' + t('common.close') + '">' + SPRITE_CLOSE + '</button></div>' +
      '<div class="modal-body"><div class="modal-section"><h3>' + t('version.label') + '</h3>' +
      '<select id="versionSelect" class="docs-search" style="width:100%">' + options + '</select></div>' +
      '<div class="tip-box">' + t('version.note') + '</div></div>' +
      '<div class="modal-foot"><button class="btn btn-primary" data-version-start>' + t('version.confirm') + '</button></div>'
    );
    document.querySelector('[data-version-start]').addEventListener('click', function () {
      state.gameVersion = document.querySelector('#versionSelect').value;
      state.versionGateShown = true;
      $('#gameVersion').value = state.gameVersion;
      closeModal();
      autoSave();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Editor visual de interfaces                                         */
  /* ------------------------------------------------------------------ */
  function showGuiEditor(editId) {
    const existing = editId ? state.customGuis.find(function (g) { return g.id === editId; }) : null;
    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : { id: 'menu_' + Date.now(), title: t('gui.new'), slots: 27, items: {} };
    let selected = 0;

    const actions = [
      ['none', '—'], ['give', t('gui.give')], ['open_gui', t('gui.open')],
      ['close', t('gui.close')], ['message', t('gui.message')], ['command', t('gui.command')],
    ];

    function gridHtml() {
      let html = '<div class="gui-grid">';
      for (let i = 0; i < draft.slots; i++) {
        html += '<button type="button" data-slot="' + i + '" class="' +
          (draft.items[i] ? 'filled' : '') + (i === selected ? ' selected' : '') + '">' + (i + 1) + '</button>';
      }
      return html + '</div>';
    }

    function currentItem() { return draft.items[selected] || {}; }

    function formHtml() {
      const item = currentItem();
      const options = actions.map(function (a) {
        return '<option value="' + a[0] + '"' + ((item.onClick || 'none') === a[0] ? ' selected' : '') + '>' + a[1] + '</option>';
      }).join('');
      return '<div class="gui-form">' +
        '<label>' + t('gui.material') + '<input id="guiMaterial" value="' + escapeHtml(item.material || 'STONE') + '"></label>' +
        '<label>' + t('gui.name') + '<input id="guiName" value="' + escapeHtml(item.name || '') + '"></label>' +
        '<label>' + t('gui.lore') + '<input id="guiLore" value="' + escapeHtml(item.lore || '') + '"></label>' +
        '<label>' + t('gui.action') + '<select id="guiAction">' + options + '</select></label>' +
        '<label>' + t('gui.param') + '<input id="guiParam" value="' + escapeHtml(item.target || item.param || '') + '"></label>' +
        '<button type="button" class="btn btn-sm" id="guiSaveSlot">' + t('gui.saveSlot') + '</button>' +
        '<p class="preview-hint" id="guiSlotHint">' + t('gui.pick') + '</p>' +
        '</div>';
    }

    function listHtml() {
      if (!state.customGuis.length) return '';
      return '<div class="gui-list"><strong>' + t('gui.list') + '</strong>' +
        state.customGuis.map(function (g) {
          return '<div class="project-row"><div class="proj-info"><strong>' + escapeHtml(g.title || g.id) + '</strong>' +
            '<small>' + g.slots + ' slots · ' + escapeHtml(g.id) + '</small></div>' +
            '<button class="btn btn-sm" data-gui-edit="' + escapeHtml(g.id) + '">' + t('gui.edit') + '</button>' +
            '<button class="btn btn-sm danger" data-gui-del="' + escapeHtml(g.id) + '">🗑</button></div>';
        }).join('') + '</div>';
    }

    openModal(
      '<div class="modal-head"><div><h2>' + t('gui.editor') + '</h2><p>' + t('editor.subtitle') + '</p></div>' +
      '<button class="modal-close" aria-label="' + t('common.close') + '">✕</button></div>' +
      '<div class="modal-body">' +
      '<div class="gui-form" style="margin-bottom:14px"><label>' + t('gui.title') +
      '<input id="guiTitle" value="' + escapeHtml(draft.title) + '"></label>' +
      '<label>' + t('gui.slots') + '<select id="guiSlots">' +
      [9, 27, 54].map(function (n) { return '<option value="' + n + '"' + (draft.slots === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') +
      '</select></label></div>' +
      '<div class="gui-editor-layout"><div>' + gridHtml() + '</div>' + formHtml() + '</div>' +
      listHtml() + '</div>' +
      '<div class="modal-foot"><button class="btn" data-gui-new>' + t('gui.new') + '</button>' +
      '<button class="btn btn-primary" id="guiSaveGui">' + t('gui.saveGui') + '</button></div>'
    );

    function bindSlotButtons() {
      $$('[data-slot]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selected = Number(btn.getAttribute('data-slot'));
          $$('[data-slot]').forEach(function (b) { b.classList.toggle('selected', b === btn); });
          const item = currentItem();
          $('#guiMaterial').value = item.material || 'STONE';
          $('#guiName').value = item.name || '';
          $('#guiLore').value = item.lore || '';
          $('#guiAction').value = item.onClick || 'none';
          $('#guiParam').value = item.target || item.param || '';
        });
      });
    }
    bindSlotButtons();

    $('#guiSaveSlot').addEventListener('click', function () {
      const action = $('#guiAction').value;
      const param = $('#guiParam').value.trim();
      let onClick = action;
      let body = [];
      let target = param;
      if (action === 'message') {
        onClick = 'run';
        body = [{ op: 'send_message', target: 'player', text: param }];
      } else if (action === 'command') {
        onClick = 'run';
        body = [{ op: 'console_command', command: param }];
      }
      draft.items[selected] = {
        slot: selected,
        item: $('#guiMaterial').value.trim(),
        material: $('#guiMaterial').value.trim(),
        name: $('#guiName').value.trim(),
        lore: $('#guiLore').value.trim().split('|').map(function (s) { return s.trim(); }).filter(Boolean),
        pickup: false,
        onClick: onClick,
        target: target,
        param: param,
        body: body,
      };
      const btn = document.querySelector('[data-slot="' + selected + '"]');
      if (btn) btn.classList.add('filled');
      $('#guiSlotHint').textContent = t('common.saved');
    });

    $('#guiSlots').addEventListener('change', function () {
      draft.slots = Number($('#guiSlots').value);
      showGuiEditorFromDraft(draft);
    });
    $('#guiTitle').addEventListener('input', function () { draft.title = $('#guiTitle').value; });

    $('#guiSaveGui').addEventListener('click', function () {
      draft.title = $('#guiTitle').value.trim() || draft.id;
      draft.slots = Number($('#guiSlots').value);
      const list = state.customGuis.filter(function (g) { return g.id !== draft.id; });
      list.push(draft);
      state.customGuis = list;
      closeModal();
      refresh();
      toast(t('editor.saved'));
    });

    $('[data-gui-new]') && $('[data-gui-new]').addEventListener('click', function () { showGuiEditor(); });
    $$('[data-gui-edit]').forEach(function (btn) {
      btn.addEventListener('click', function () { showGuiEditor(btn.getAttribute('data-gui-edit')); });
    });
    $$('[data-gui-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-gui-del');
        state.customGuis = state.customGuis.filter(function (g) { return g.id !== id; });
        showGuiEditor();
        refresh();
      });
    });

    function showGuiEditorFromDraft(next) {
      const saved = state.customGuis.filter(function (g) { return g.id !== draft.id; });
      saved.push(draft);
      state.customGuis = saved;
      showGuiEditor(next.id);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Tutoriais                                                           */
  /* ------------------------------------------------------------------ */
  function langValue(value) {
    if (value && typeof value === 'object') return value[window.I18N.getLang()] || value.pt || '';
    return value || '';
  }

  function renderTutorials() {
    const lang = window.I18N.getLang();
    const list = window.BlockCraftTutorials.filter(function (item) {
      return state.tutorialFilter === 'all' || item.level === state.tutorialFilter;
    });
    const grid = $('#tutorialsGrid');
    if (!list.length) { grid.innerHTML = '<p>' + t('tut.empty') + '</p>'; return; }
    grid.innerHTML = list.map(function (item) {
      const levelLabel = item.level === 'beginner' ? t('tut.beginner') : t('tut.intermediate');
      return '<article class="tutorial-card" data-tutorial="' + item.id + '" tabindex="0" role="button">' +
        '<div class="tut-top"><span class="tut-icon">' + uiIcon(TUTORIAL_ICONS[item.id]) + '</span>' +
        '<span class="tut-level ' + item.level + '">' + levelLabel + '</span></div>' +
        '<h3>' + escapeHtml(langValue(item.title)) + '</h3>' +
        '<p>' + escapeHtml(langValue(item.desc)) + '</p>' +
        '<div class="tut-meta"><span>' + uiIcon('clock') + item.minutes + ' ' + t('tut.time') + '</span><span>' + item.steps.length + ' ' + t('tut.steps').toLowerCase() + '</span></div>' +
        '<span class="tut-cta">' + t('tut.open') + ' →</span>' +
        '</article>';
    }).join('');

    $$('[data-tutorial]').forEach(function (card) {
      function open() { showTutorial(card.getAttribute('data-tutorial')); }
      card.addEventListener('click', open);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
    void lang;
  }

  function showTutorial(id) {
    const item = window.BlockCraftTutorials.find(function (x) { return x.id === id; });
    if (!item) return;
    const steps = item.steps.map(function (s) {
      return '<li><strong>' + escapeHtml(langValue(s.title)) + '</strong><span>' + escapeHtml(langValue(s.text)) + '</span></li>';
    }).join('');
    const preview = (item.preview || []).map(function (b) {
      return (b.connector ? '<div class="tut-block-connector" style="margin-left:' + (b.indent || 0) + 'px"></div>' : '') +
        '<div class="tut-block preview-' + (b.colour || 'blue') + '" style="margin-left:' + (b.indent || 0) + 'px">' +
        escapeHtml(langValue(b.label)) + '</div>';
    }).join('');
    openModal(
      '<div class="modal-head"><div><h2>' + escapeHtml(langValue(item.title)) + '</h2>' +
      '<p>' + escapeHtml(langValue(item.desc)) + '</p></div>' +
      '<button class="modal-close" aria-label="' + t('common.close') + '">' + SPRITE_CLOSE + '</button></div>' +
      '<div class="modal-body">' +
      '<div class="modal-section"><h3>' + t('tut.objective') + '</h3><div class="objective-box">' + escapeHtml(langValue(item.objective)) + '</div></div>' +
      (preview ? '<div class="modal-section"><h3>' + t('tut.preview') + '</h3><p class="preview-hint">' + t('tut.previewHint') + '</p><div class="tut-preview">' + preview + '</div></div>' : '') +
      (item.guiPreview ? '<div class="modal-section"><h3>' + t('tut.guiPreview') + '</h3>' + guiGridHtml(item.guiPreview) + '</div>' : '') +
      '<div class="modal-section"><h3>' + t('tut.steps') + '</h3><ol class="step-list">' + steps + '</ol></div>' +
      '<div class="modal-section"><h3>' + t('tut.tip') + '</h3><div class="tip-box">' + escapeHtml(langValue(item.tip)) + '</div></div>' +
      '<div class="modal-section"><h3>' + t('tut.result') + '</h3><div class="result-box">' + escapeHtml(langValue(item.result)) + '</div></div>' +
      '</div>' +
      '<div class="modal-foot"><button class="btn" data-modal-close>' + t('common.close') + '</button>' +
      '<button class="btn btn-primary" data-load-example="' + item.example + '">' + t('tut.open') + '</button></div>'
    );
    $$('[data-modal-close]').forEach(function (b) { b.addEventListener('click', closeModal); });
    $$('[data-load-example]').forEach(function (b) {
      b.addEventListener('click', function () { loadExample(b.getAttribute('data-load-example')); });
    });
  }

  function loadExample(id) {
    if (!state.workspace) { initWorkspace(null); }
    try {
      window.BlockCraftExamples.build(id, state.workspace);
      if (id === 'hello') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Hello Plugin' : 'Meu Primeiro Plugin';
      if (id === 'kit') $('#projectName').value = window.I18N.getLang() === 'en' ? 'GUI Kit System' : 'Sistema de Kits';
      if (id === 'wand') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Magic Wand' : 'Varinha Mágica';
      if (id === 'welcome') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Welcome' : 'Boas-vindas';
      if (id === 'moderation') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Chat Moderation' : 'Moderação do Chat';
      if (id === 'vip') $('#projectName').value = 'VIP Kit';
      if (id === 'race') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Race System' : 'Sistema de Raças';
      if (id === 'raceability') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Race with Ability' : 'Raça com Habilidade';
      if (id === 'abilities') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Abilities and Shortcuts' : 'Habilidades e Atalhos';
      if (id === 'projectile') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Display Projectiles' : 'Projéteis com Display';
      if (id === 'system') $('#projectName').value = window.I18N.getLang() === 'en' ? 'My First System' : 'Meu Primeiro Sistema';
      if (id === 'tree') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Tree Enchant' : 'Encanto da Árvore';
      if (id === 'vein') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Vein Miner' : 'Minerador de Veios';
      if (id === 'radius') $('#projectName').value = window.I18N.getLang() === 'en' ? '3x3 Hammer' : 'Martelo 3x3';
      if (id === 'functions') $('#projectName').value = window.I18N.getLang() === 'en' ? 'McFunction Demo' : 'Demo .mcfunction';
      closeModal();
      state.versionGateShown = true;
      setView('#editor');
      if (location.hash !== '#editor') location.hash = '#editor';
      refresh();
      toast(t('editor.loadExample'));
    } catch (e) {
      console.error(e);
      toast(String(e.message || e));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Documentação                                                        */
  /* ------------------------------------------------------------------ */
  function renderDocsNav() {
    const query = ($('#docsSearch').value || '').trim().toLowerCase();
    const nav = $('#docsNav');
    const sections = window.BlockCraftDocs.filter(function (s) {
      const body = langValue(s.body).replace(/<[^>]*>/g, ' ');
      return !query || (langValue(s.title) + ' ' + body).toLowerCase().indexOf(query) !== -1;
    });
    if (!sections.length) { nav.innerHTML = '<p style="font-size:12px;color:var(--muted)">' + t('docs.noResults') + '</p>'; return; }
    nav.innerHTML = sections.map(function (s) {
      return '<button type="button" data-doc="' + s.id + '" class="' + (s.id === state.currentDoc ? 'active' : '') + '">' +
        escapeHtml(langValue(s.title)) + '</button>';
    }).join('');
    $$('[data-doc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.currentDoc = btn.getAttribute('data-doc');
        $$('[data-doc]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderDocContent();
        renderDocsNav();
      });
    });
  }

  function renderDocContent() {
    const section = window.BlockCraftDocs.find(function (s) { return s.id === state.currentDoc; }) || window.BlockCraftDocs[0];
    $('#docsContent').innerHTML =
      '<h2>' + escapeHtml(langValue(section.title)) + '</h2>' +
      '<p class="docs-updated">' + t('docs.updated') + '</p>' +
      '<div class="prose">' + langValue(section.body) + '</div>';
  }

  /* ------------------------------------------------------------------ */
  /* Navegação                                                           */
  /* ------------------------------------------------------------------ */
  function setView(hash) {
    const name = (hash || '').replace('#', '') || 'home';
    state.currentView = ['home', 'editor', 'tutorials', 'docs'].indexOf(name) !== -1 ? name : 'home';
    $$('.view').forEach(function (v) { v.classList.toggle('active', v.id === 'view-' + state.currentView); });
    $$('[data-nav]').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === state.currentView);
    });
    $('#mainNav').classList.remove('open');
    $('#navToggle').setAttribute('aria-expanded', 'false');
    if (state.currentView === 'editor' && state.workspace) {
      setTimeout(function () { Blockly.svgResize(state.workspace); }, 60);
    }
    if (state.currentView === 'editor' && !state.versionGateShown) showVersionModal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bindEvents() {
    $$('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.I18N.setLang(btn.getAttribute('data-lang-btn'));
      });
    });

    $$('[data-nav]').forEach(function (a) {
      a.addEventListener('click', function () { setView(a.getAttribute('href')); });
    });

    $('#navToggle').addEventListener('click', function () {
      const nav = $('#mainNav');
      const open = nav.classList.toggle('open');
      $('#navToggle').setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    $('#btnNew').addEventListener('click', actionNew);
    $('#btnSave').addEventListener('click', actionSave);
    $('#btnProjects').addEventListener('click', showProjects);
    $('#btnGuiEditor').addEventListener('click', function () { showGuiEditor(); });
    $('#btnExport').addEventListener('click', actionExport);
    $('#btnExportJar').addEventListener('click', actionExportJar);
    $('#btnImport').addEventListener('click', function () { $('#importFile').click(); });
    $('#importFile').addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (file) actionImport(file);
      e.target.value = '';
    });
    $('#btnUndo').addEventListener('click', function () { if (state.workspace) state.workspace.undo(); });
    $('#btnRedo').addEventListener('click', function () { if (state.workspace) state.workspace.redo(); });
    $('#btnClear').addEventListener('click', function () {
      if (window.confirm(t('editor.confirmClear'))) actionNew();
    });
    $('#btnCopyJson').addEventListener('click', function () {
      const text = $('#jsonPreview').textContent;
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast(t('common.copied')); });
      else toast(t('common.copy'));
    });

    ['#projectName', '#projectVersion', '#projectAuthor'].forEach(function (sel) {
      $(sel).addEventListener('input', refresh);
    });
    $('#gameVersion').addEventListener('change', function () {
      state.gameVersion = $('#gameVersion').value;
      refresh();
    });

    $$('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.tutorialFilter = btn.getAttribute('data-filter');
        $$('[data-filter]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderTutorials();
      });
    });

    $('#docsSearch').addEventListener('input', renderDocsNav);

    $('#modalRoot').addEventListener('click', function (e) {
      if (e.target === $('#modalRoot')) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('#modalRoot').hidden) closeModal();
    });

    window.addEventListener('hashchange', function () { setView(location.hash); });
    window.addEventListener('resize', function () {
      if (state.workspace && state.currentView === 'editor') Blockly.svgResize(state.workspace);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */
  function onLanguageChanged() {
    renderTutorials();
    renderDocContent();
    renderDocsNav();
    let serialized = null;
    if (state.workspace) {
      try { serialized = Blockly.serialization.workspaces.save(state.workspace); }
      catch (e) { /* ignore */ }
    }
    initWorkspace(serialized);
  }

  function boot() {
    window.I18N.applyStatic();
    window.I18N.setLang(window.I18N.getLang(), true);
    window.I18N.onChange(onLanguageChanged);

    bindEvents();
    renderTutorials();
    renderDocContent();
    renderDocsNav();

    setView(location.hash);

    let current = null;
    try { current = JSON.parse(localStorage.getItem(STORAGE_CURRENT) || 'null'); }
    catch (e) { /* ignore */ }
    initWorkspace(current);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
