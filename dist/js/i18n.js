/* BlockCraft Studio — Sistema de internacionalização (PT / EN) */
(function (global) {
  'use strict';

  const DICTS = {
    pt: {
      /* Navegação e chrome */
      'nav.home': 'Início',
      'nav.editor': 'Editor',
      'nav.tutorials': 'Tutoriais',
      'nav.docs': 'Documentação',
      'nav.lang': 'Idioma',
      'nav.menu': 'Menu',
      'nav.github': 'Código fonte',
      'common.close': 'Fechar',
      'common.cancel': 'Cancelar',
      'common.save': 'Salvar',
      'common.delete': 'Excluir',
      'common.confirm': 'Confirmar',
      'common.copy': 'Copiar',
      'common.copied': 'Copiado!',
      'common.download': 'Baixar',
      'common.back': 'Voltar',
      'common.next': 'Próximo',
      'common.loading': 'Carregando...',
      'common.new': 'Novo',
      'common.search': 'Buscar',

      /* Landing */
      'hero.badge': '100% gratuito • sem precisar programar',
      'hero.title1': 'Crie plugins para',
      'hero.title2': 'Minecraft Java',
      'hero.subtitle': 'Monte comandos, eventos e itens com habilidades usando blocos — igual no Scratch. Sem Java, sem compilador, sem dor de cabeça.',
      'hero.cta': 'Abrir o editor',
      'hero.cta2': 'Ver tutoriais',
      'hero.note': 'Funciona em servidores Paper e Spigot 1.20+',
      'hero.stat1': 'blocos prontos',
      'hero.stat2': 'idiomas',
      'hero.stat3': 'sem custo',
      'features.title': 'Tudo que você precisa para criar',
      'features.subtitle': 'Uma forma simples de transformar ideias em coisas que funcionam de verdade no seu servidor.',
      'feature1.title': 'Blocos estilo Scratch',
      'feature1.desc': 'Arraste, conecte e configure. A lógica aparece na frente dos seus olhos, sem linhas de código.',
      'feature2.title': 'Plugins de verdade',
      'feature2.desc': 'Seus blocos viram um arquivo que o motor lê no servidor. Comandos, eventos e itens funcionando de verdade.',
      'feature3.title': 'Aprenda enquanto cria',
      'feature3.desc': 'Tutoriais passo a passo e documentação completa, em português e inglês.',
      'feature4.title': 'Sem instalar nada',
      'feature4.desc': 'Tudo roda no navegador. Baixe o JSON, coloque na pasta do servidor e pronto.',
      'steps.title': 'Como funciona',
      'steps.subtitle': 'Três passos entre sua ideia e um plugin rodando.',
      'step1.title': '1. Monte com blocos',
      'step1.desc': 'Escolha um comando, um evento ou um item e conecte as ações que ele deve executar.',
      'step2.title': '2. Baixe o arquivo',
      'step2.desc': 'O site gera um arquivo .mcplugin.json com tudo que você criou.',
      'step3.title': '3. Coloque no servidor',
      'step3.desc': 'Instale o motor uma vez e jogue o arquivo na pasta. Use /blockcraft reload.',
      'cta.title': 'Pronto para criar seu primeiro plugin?',
      'cta.desc': 'Leva menos de 5 minutos. O primeiro tutorial te guia o caminho todo.',
      'cta.button': 'Começar agora',
      'footer.desc': 'Feito para quem tem ideias, não para quem decorou sintaxe.',
      'footer.links': 'Links úteis',

      /* Editor */
      'editor.title': 'Editor de blocos',
      'editor.subtitle': 'Arraste blocos da esquerda e monte seu plugin.',
      'editor.project': 'Projeto',
      'editor.name': 'Nome do plugin',
      'editor.version': 'Versão',
      'editor.author': 'Autor',
      'editor.actions': 'Ações',
      'editor.new': 'Novo',
      'editor.save': 'Salvar',
      'editor.projects': 'Meus projetos',
      'editor.import': 'Importar',
      'editor.export': 'Exportar .json',
      'editor.exportJar': 'Exportar .jar',
      'editor.gameVersion': 'Versão do Minecraft',
      'editor.undo': 'Desfazer',
      'editor.redo': 'Refazer',
      'editor.clear': 'Limpar tudo',
      'editor.preview': 'JSON gerado',
      'editor.previewHint': 'Este é o arquivo que vai para o servidor.',
      'editor.guiPreview': 'Prévia da interface',
      'editor.noGui': 'Monte um bloco "Criar interface" para ver a prévia.',
      'editor.guiLocked': 'Protegido: o jogador não pode pegar',
      'editor.guiGive': 'Dá uma cópia do item',
      'editor.guiOpen': 'Abre outra interface',
      'editor.guiRun': 'Executa ações',
      'editor.guiClose': 'Fecha a interface',
      'editor.status.ok': 'Tudo certo! Seu plugin está pronto.',
      'editor.status.empty': 'Adicione um bloco de comando, evento ou item para começar.',
      'editor.status.warn': 'Atenção: verifique os avisos abaixo.',
      'editor.errors': 'Avisos',
      'editor.blocks': 'blocos no projeto',
      'editor.saved': 'Projeto salvo neste navegador.',
      'editor.exported': 'Arquivo baixado!',
      'editor.imported': 'Projeto importado com sucesso.',
      'editor.cleared': 'Área limpa.',
      'editor.loadExample': 'Carregar exemplo',
      'editor.noProjects': 'Nenhum projeto salvo ainda.',
      'editor.deleteProject': 'Excluir projeto',
      'editor.openProject': 'Abrir projeto',
      'editor.collapsePreview': 'Mostrar / ocultar JSON',
      'editor.help': 'Precisa de ajuda? Veja os tutoriais.',
      'editor.tip': 'Dica: blocos de comando, evento e item são a base. Coloque ações dentro deles.',
      'editor.confirmClear': 'Tem certeza que quer apagar todos os blocos?',
      'editor.confirmDelete': 'Excluir este projeto salvo?',
      'editor.importError': 'Arquivo inválido. Escolha um .mcplugin.json exportado por este site.',
      'editor.untitled': 'Meu Plugin',
      'editor.mobileHint': 'Para a melhor experiência, use uma tela maior.',
      'editor.jarReady': 'JAR pronto! Coloque-o na pasta plugins do servidor.',
      'editor.jarError': 'Não foi possível gerar o JAR.',
      'editor.autosaved': 'Projeto salvo automaticamente neste navegador.',

      'version.title': 'Escolha a versão do jogo',
      'version.subtitle': 'Antes de começar, diga para qual versão do Minecraft este projeto será criado.',
      'version.label': 'Versão do Minecraft',
      'version.note': 'O JAR gerado será compatível com servidores Paper/Spigot desta versão ou superiores.',
      'version.confirm': 'Começar projeto',
      'gui.editor': 'Editor de interfaces',
      'gui.title': 'Título do menu',
      'gui.slots': 'Slots',
      'gui.slot': 'Slot',
      'gui.material': 'Material',
      'gui.name': 'Nome exibido',
      'gui.lore': 'Descrição (use | para linhas)',
      'gui.action': 'Ação ao clicar',
      'gui.param': 'Parâmetro',
      'gui.saveSlot': 'Salvar slot',
      'gui.saveGui': 'Salvar interface',
      'gui.close': 'Fechar menu',
      'gui.give': 'Dar item',
      'gui.command': 'Executar comando',
      'gui.message': 'Enviar mensagem',
      'gui.open': 'Abrir outro menu',
      'gui.list': 'Interfaces salvas',
      'gui.edit': 'Editar',
      'gui.delete': 'Excluir',
      'gui.new': 'Nova interface',
      'gui.pick': 'Clique num slot para configurar',

      /* Tutoriais */
      'tut.title': 'Tutoriais',
      'tut.subtitle': 'Aprenda fazendo. Cada lição termina com algo funcionando no seu servidor.',
      'tut.beginner': 'Iniciante',
      'tut.intermediate': 'Intermediário',
      'tut.objective': 'Objetivo',
      'tut.steps': 'Passo a passo',
      'tut.tip': 'Dica',
      'tut.result': 'Resultado esperado',
      'tut.preview': 'Como ficam os blocos',
      'tut.previewHint': 'Esta é uma prévia dos blocos que você vai montar.',
      'tut.guiPreview': 'Prévia no jogo',
      'tut.open': 'Abrir no editor',
      'tut.time': 'min',
      'tut.all': 'Todos',
      'tut.empty': 'Nenhum tutorial nesta categoria.',

      /* Documentação */
      'docs.title': 'Documentação',
      'docs.subtitle': 'Tudo sobre o editor, os blocos e como rodar seu plugin no servidor.',
      'docs.search': 'Buscar na documentação...',
      'docs.noResults': 'Nenhum resultado encontrado.',
      'docs.onThisPage': 'Nesta página',
      'docs.updated': 'Atualizado em 29/11/2026',
      'docs.tip': 'Dica',
      'docs.warning': 'Atenção',

      /* Blocos (usados na caixa de ferramentas) */
      'cat.commands': 'Comandos',
      'cat.events': 'Eventos',
      'cat.items': 'Itens',
      'cat.actions': 'Ações',
      'cat.data': 'Dados',
      'cat.logic': 'Lógica',
      'cat.text': 'Texto',
      'cat.math': 'Números',
    },

    en: {
      'nav.home': 'Home',
      'nav.editor': 'Editor',
      'nav.tutorials': 'Tutorials',
      'nav.docs': 'Docs',
      'nav.lang': 'Language',
      'nav.menu': 'Menu',
      'nav.github': 'Source code',
      'common.close': 'Close',
      'common.cancel': 'Cancel',
      'common.save': 'Save',
      'common.delete': 'Delete',
      'common.confirm': 'Confirm',
      'common.copy': 'Copy',
      'common.copied': 'Copied!',
      'common.download': 'Download',
      'common.back': 'Back',
      'common.next': 'Next',
      'common.loading': 'Loading...',
      'common.new': 'New',
      'common.search': 'Search',

      'hero.badge': '100% free • no coding required',
      'hero.title1': 'Create plugins for',
      'hero.title2': 'Minecraft Java',
      'hero.subtitle': 'Build commands, events and items with abilities using blocks — just like Scratch. No Java, no compiler, no headaches.',
      'hero.cta': 'Open the editor',
      'hero.cta2': 'View tutorials',
      'hero.note': 'Works on Paper and Spigot servers 1.20+',
      'hero.stat1': 'ready blocks',
      'hero.stat2': 'languages',
      'hero.stat3': 'always free',
      'features.title': 'Everything you need to create',
      'features.subtitle': 'A simple way to turn ideas into things that really work on your server.',
      'feature1.title': 'Scratch-style blocks',
      'feature1.desc': 'Drag, connect and configure. The logic shows right in front of you, without lines of code.',
      'feature2.title': 'Real plugins',
      'feature2.desc': 'Your blocks become a file the engine reads on the server. Commands, events and items actually working.',
      'feature3.title': 'Learn while creating',
      'feature3.desc': 'Step-by-step tutorials and full documentation, in Portuguese and English.',
      'feature4.title': 'Nothing to install',
      'feature4.desc': 'Everything runs in the browser. Download the JSON, drop it in the server folder and done.',
      'steps.title': 'How it works',
      'steps.subtitle': 'Three steps from your idea to a running plugin.',
      'step1.title': '1. Build with blocks',
      'step1.desc': 'Pick a command, an event or an item and connect the actions it should run.',
      'step2.title': '2. Download the file',
      'step2.desc': 'The site generates a .mcplugin.json file with everything you made.',
      'step3.title': '3. Drop it on the server',
      'step3.desc': 'Install the engine once and put the file in the folder. Use /blockcraft reload.',
      'cta.title': 'Ready to create your first plugin?',
      'cta.desc': 'It takes less than 5 minutes. The first tutorial guides you all the way.',
      'cta.button': 'Get started',
      'footer.desc': 'Made for people with ideas, not for people who memorized syntax.',
      'footer.links': 'Useful links',

      'editor.title': 'Block editor',
      'editor.subtitle': 'Drag blocks from the left and build your plugin.',
      'editor.project': 'Project',
      'editor.name': 'Plugin name',
      'editor.version': 'Version',
      'editor.author': 'Author',
      'editor.actions': 'Actions',
      'editor.new': 'New',
      'editor.save': 'Save',
      'editor.projects': 'My projects',
      'editor.import': 'Import',
      'editor.export': 'Export .json',
      'editor.exportJar': 'Export .jar',
      'editor.gameVersion': 'Minecraft version',
      'editor.undo': 'Undo',
      'editor.redo': 'Redo',
      'editor.clear': 'Clear all',
      'editor.preview': 'Generated JSON',
      'editor.previewHint': 'This is the file that goes to the server.',
      'editor.guiPreview': 'Interface preview',
      'editor.noGui': 'Build a "Create interface" block to see the preview.',
      'editor.guiLocked': 'Protected: the player cannot take it',
      'editor.guiGive': 'Gives a copy of the item',
      'editor.guiOpen': 'Opens another interface',
      'editor.guiRun': 'Runs actions',
      'editor.guiClose': 'Closes the interface',
      'editor.status.ok': 'All good! Your plugin is ready.',
      'editor.status.empty': 'Add a command, event or item block to get started.',
      'editor.status.warn': 'Warning: check the messages below.',
      'editor.errors': 'Messages',
      'editor.blocks': 'blocks in project',
      'editor.saved': 'Project saved in this browser.',
      'editor.exported': 'File downloaded!',
      'editor.imported': 'Project imported successfully.',
      'editor.cleared': 'Workspace cleared.',
      'editor.loadExample': 'Load example',
      'editor.noProjects': 'No saved projects yet.',
      'editor.deleteProject': 'Delete project',
      'editor.openProject': 'Open project',
      'editor.collapsePreview': 'Show / hide JSON',
      'editor.help': 'Need help? Check the tutorials.',
      'editor.tip': 'Tip: command, event and item blocks are the base. Put actions inside them.',
      'editor.confirmClear': 'Are you sure you want to delete all blocks?',
      'editor.confirmDelete': 'Delete this saved project?',
      'editor.importError': 'Invalid file. Choose a .mcplugin.json exported by this site.',
      'editor.untitled': 'My Plugin',
      'editor.mobileHint': 'For the best experience, use a larger screen.',
      'editor.jarReady': 'JAR ready! Drop it into the server plugins folder.',
      'editor.jarError': 'Could not generate the JAR.',
      'editor.autosaved': 'Project automatically saved in this browser.',

      'version.title': 'Choose the game version',
      'version.subtitle': 'Before you start, tell us which Minecraft version this project is for.',
      'version.label': 'Minecraft version',
      'version.note': 'The generated JAR will work on Paper/Spigot servers of this version or newer.',
      'version.confirm': 'Start project',
      'gui.editor': 'Interface editor',
      'gui.title': 'Menu title',
      'gui.slots': 'Slots',
      'gui.slot': 'Slot',
      'gui.material': 'Material',
      'gui.name': 'Display name',
      'gui.lore': 'Lore (use | for lines)',
      'gui.action': 'Click action',
      'gui.param': 'Parameter',
      'gui.saveSlot': 'Save slot',
      'gui.saveGui': 'Save interface',
      'gui.close': 'Close menu',
      'gui.give': 'Give item',
      'gui.command': 'Run command',
      'gui.message': 'Send message',
      'gui.open': 'Open another menu',
      'gui.list': 'Saved interfaces',
      'gui.edit': 'Edit',
      'gui.delete': 'Delete',
      'gui.new': 'New interface',
      'gui.pick': 'Click a slot to configure it',

      'tut.title': 'Tutorials',
      'tut.subtitle': 'Learn by doing. Every lesson ends with something working on your server.',
      'tut.beginner': 'Beginner',
      'tut.intermediate': 'Intermediate',
      'tut.objective': 'Goal',
      'tut.steps': 'Step by step',
      'tut.tip': 'Tip',
      'tut.result': 'Expected result',
      'tut.preview': 'Block preview',
      'tut.previewHint': 'This is a preview of the blocks you will build.',
      'tut.guiPreview': 'In-game preview',
      'tut.open': 'Open in editor',
      'tut.time': 'min',
      'tut.all': 'All',
      'tut.empty': 'No tutorials in this category.',

      'docs.title': 'Documentation',
      'docs.subtitle': 'Everything about the editor, the blocks and how to run your plugin on the server.',
      'docs.search': 'Search the docs...',
      'docs.noResults': 'No results found.',
      'docs.onThisPage': 'On this page',
      'docs.updated': 'Updated on 11/29/2026',
      'docs.tip': 'Tip',
      'docs.warning': 'Warning',

      'cat.commands': 'Commands',
      'cat.events': 'Events',
      'cat.items': 'Items',
      'cat.actions': 'Actions',
      'cat.data': 'Data',
      'cat.logic': 'Logic',
      'cat.text': 'Text',
      'cat.math': 'Numbers',
    },
  };

  let currentLang = 'pt';
  const listeners = [];

  function detect() {
    try {
      const saved = localStorage.getItem('blockcraft.lang');
      if (saved && DICTS[saved]) return saved;
    } catch (e) { /* ignore */ }
    return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
  }

  function getLang() { return currentLang; }

  function t(key, vars) {
    let value = (DICTS[currentLang] && DICTS[currentLang][key]) ||
      (DICTS.pt[key]) || key;
    if (vars && typeof value === 'string') {
      Object.keys(vars).forEach(function (k) {
        value = value.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return value;
  }

  function applyStatic(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const val = t(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
      else el.textContent = val;
    });
    scope.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.title = t(el.getAttribute('data-i18n-title'));
    });
    scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
  }

  function setLang(lang, skipNotify) {
    if (!DICTS[lang]) lang = 'pt';
    currentLang = lang;
    try { localStorage.setItem('blockcraft.lang', lang); } catch (e) { /* ignore */ }
    document.documentElement.setAttribute('lang', lang);
    applyStatic();
    updateLangButtons();
    if (!skipNotify) listeners.forEach(function (fn) { fn(lang); });
  }

  function updateLangButtons() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      const active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function onChange(fn) { listeners.push(fn); }

  currentLang = detect();
  document.documentElement.setAttribute('lang', currentLang);

  global.I18N = {
    t: t,
    getLang: getLang,
    setLang: setLang,
    applyStatic: applyStatic,
    onChange: onChange,
    dicts: DICTS,
  };
})(window);
