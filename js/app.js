/* BlockCraft Studio — Aplicação principal */
(function () {
  'use strict';

  const $ = function (sel) { return document.querySelector(sel); };
  const $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  const t = function (key, vars) { return window.I18N.t(key, vars); };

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
  };

  const STORAGE_PROJECTS = 'blockcraft.projects';
  const STORAGE_CURRENT = 'blockcraft.current';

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
      zoom: { controls: true, wheel: true, startScale: 0.82, maxScale: 1.6, minScale: 0.4, scaleSpeed: 1.15 },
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
    refresh();
  }

  function onWorkspaceChange(event) {
    if (!event || event.isUiEvent) return;
    clearTimeout(state.compileTimer);
    state.compileTimer = setTimeout(refresh, 120);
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
          '<button class="btn btn-sm danger" data-delete-project="' + p.id + '">🗑</button>' +
          '</div>';
      }).join('');
    }
    openModal(
      '<div class="modal-head"><div><h2>' + t('editor.projects') + '</h2><p>' + t('editor.subtitle') + '</p></div>' +
      '<button class="modal-close" aria-label="' + t('common.close') + '">✕</button></div>' +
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
      '<button class="modal-close" aria-label="' + t('common.close') + '">✕</button></div>' +
      '<div class="modal-body"><div class="modal-section"><h3>' + t('version.label') + '</h3>' +
      '<select id="versionSelect" class="docs-search" style="width:100%">' + options + '</select></div>' +
      '<div class="tip-box">ℹ️ ' + t('version.note') + '</div></div>' +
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
        '<div class="tut-top"><span class="tut-icon">' + item.icon + '</span>' +
        '<span class="tut-level ' + item.level + '">' + levelLabel + '</span></div>' +
        '<h3>' + escapeHtml(langValue(item.title)) + '</h3>' +
        '<p>' + escapeHtml(langValue(item.desc)) + '</p>' +
        '<div class="tut-meta"><span>⏱ ' + item.minutes + ' ' + t('tut.time') + '</span><span>' + item.steps.length + ' ' + t('tut.steps').toLowerCase() + '</span></div>' +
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
    openModal(
      '<div class="modal-head"><div><h2>' + escapeHtml(langValue(item.title)) + '</h2>' +
      '<p>' + escapeHtml(langValue(item.desc)) + '</p></div>' +
      '<button class="modal-close" aria-label="' + t('common.close') + '">✕</button></div>' +
      '<div class="modal-body">' +
      '<div class="modal-section"><h3>' + t('tut.objective') + '</h3><div class="objective-box">' + escapeHtml(langValue(item.objective)) + '</div></div>' +
      '<div class="modal-section"><h3>' + t('tut.steps') + '</h3><ol class="step-list">' + steps + '</ol></div>' +
      '<div class="modal-section"><h3>' + t('tut.tip') + '</h3><div class="tip-box">💡 ' + escapeHtml(langValue(item.tip)) + '</div></div>' +
      '<div class="modal-section"><h3>' + t('tut.result') + '</h3><div class="result-box">✅ ' + escapeHtml(langValue(item.result)) + '</div></div>' +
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
      if (id === 'kit') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Starter Kit' : 'Kit Inicial';
      if (id === 'wand') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Magic Wand' : 'Varinha Mágica';
      if (id === 'welcome') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Welcome' : 'Boas-vindas';
      if (id === 'moderation') $('#projectName').value = window.I18N.getLang() === 'en' ? 'Chat Moderation' : 'Moderação do Chat';
      if (id === 'vip') $('#projectName').value = 'VIP Kit';
      closeModal();
      state.versionGateShown = true;
      location.hash = '#editor';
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

    $('#navToggle').addEventListener('click', function () {
      const nav = $('#mainNav');
      const open = nav.classList.toggle('open');
      $('#navToggle').setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    $('#btnNew').addEventListener('click', actionNew);
    $('#btnSave').addEventListener('click', actionSave);
    $('#btnProjects').addEventListener('click', showProjects);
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
