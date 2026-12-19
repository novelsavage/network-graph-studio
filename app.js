/* ==========================================================================
   app.js — NetGraph Studio (Discord Whiteboard-style Minimal Workbench)
   Full-bleed D3-force canvas, bottom whiteboard dock, settings popover,
   right floating rail (Upload / Download / Data Sheet), live table sync
   ========================================================================== */

(function (global) {
  'use strict';

  var IO = global.GraphIO;
  var Presets = global.GraphPresets;

  /* ========================================================================
     Bilingual Dictionary (JP / EN)
     ======================================================================== */

  var I18N = {
    ja: {
      modeSelect: '選択',
      modeConnect: '線を引く',
      modeAdd: '点追加',
      viewForce: '力学',
      viewCircle: '円形',
      viewGrid: '格子',
      settingsBtn: '詳細',
      settingsTitle: '詳細設定',
      edgeDirection: '線の向き',
      directed: '有向 →',
      undirected: '無向 —',
      uploadBtn: 'アップロード',
      downloadBtn: 'ダウンロード',
      tableBtn: 'データ表',
      helpBtn: '使い方',
      railGroupData: 'データ管理',
      railGroupHelp: 'ヘルプと言語',
      tipRename: 'グラフ名を変更',
      tipNewCanvas: '新しいキャンバス（ゼロから作る）',
      tipPlay: 'ワークショップスライドを再生 (P)',
      tipUpload: 'ファイルをアップロード (GEXF / GraphML / CSV / JSON)',
      tipDownload: '互換形式でダウンロード (GEXF / GraphML / CSV / JSON / PNG)',
      tipTable: '点と線のデータ表を開く / 閉じる',
      tipCanvas: 'ネットワーク図の編集キャンバス',
      tipSettingsPanel: '詳細設定',
      tipLegendNode: '点の意味',
      tipLegendEdge: '線の意味',
      tipUndo: '元に戻す (Ctrl+Z)',
      tipRedo: 'やり直す (Ctrl+Shift+Z)',
      tipSelect: '選択・移動 (V)',
      tipAdd: 'キャンバスをクリックして点を追加 (A)',
      tipConnect: '2つの点をつないで線を引く (C)',
      tipForce: '力学ビュー：つながる点同士が引き合い、塊（クラスター）が浮かぶ',
      tipCircle: '円形ビュー：全員を円周上に均等配置し、全体のつながりを俯瞰',
      tipGrid: '格子ビュー：規則正しいグリッドに整列して比較',
      tipFit: '全体を表示 (0)',
      tipSettings: '詳細設定（有向/無向・サイズ・凡例）',
      tipCloseTable: 'データ表を閉じる',
      tipClose: '閉じる',
      tipPrev: '前へ (←)',
      tipAllSlides: 'スライド一覧 (O)',
      tipNext: '次へ (→ / Space)',
      tipOverview: '一覧 (O)',
      tipFullscreen: '全画面 (F)',
      tipBack: 'ツールへ戻る (Esc)',
      toastParseError: '読み込めませんでした',
      reportBtn: '不具合報告',
      reportShort: '報告',
      tipReport: '不具合を報告（Google フォームが開きます。グラフの中身は送られません）',
      toastSampleFailed: 'サンプルファイルを読み込めませんでした。通信状態を確かめてください',
      helpTitle: '使い方',
      tableTitle: 'データ表（グラフと同期）',
      dropTitle: 'ファイルをドロップしてアップロード',
      sizeBy: '点の大きさ',
      szFixed: '固定',
      szDegree: '次数',
      szIn: '入次数',
      szOut: '出次数',
      szBet: '媒介中心性',
      legendHeading: '凡例（PNG/SVG ダウンロードに反映）',
      tabNodes: '点 (Nodes)',
      tabEdges: '線 (Edges)',
      tabPaste: 'テキスト編集',
      addRow: '行を追加',
      slOverview: '一覧',
      slFs: '全画面',
      slBack: 'ツールへ',
      slOverviewTitle: '全7フレーム一覧',
      thumbPlay: '再生 · 7',
      createBlankTitle: 'ゼロから作る',
      createBlankSub: '新しいグラフを作成（ブラウザに自動保存）',
      myGraphs: '自分のグラフ',
      samples: 'サンプル',
      emptyTitle: '空のキャンバスです',
      emptySub: 'ダブルクリックまたは下の「点追加」でノードを作成 · ファイルをドロップして読み込み',
      untitledPrefix: 'マイグラフ',
      editedSuffix: ' (編集)',
      deleteGraph: 'このグラフを削除',
      undo: '元に戻す',
      redo: 'やり直す',
      toastNodeDeleted: '点を削除しました',
      toastEdgeDeleted: '線を削除しました',
      toastNewCanvas: '新しいグラフを作成しました',
      toastRenamed: 'グラフ名を変更しました',
      toastDeletedGraph: 'グラフを削除しました',
      toastRestoredGraph: 'グラフを元に戻しました',
      toastMergedEdge: '同じ向きの線と統合しました',
      toastUndirMerged: '双方向の線を無向エッジに統合しました',
      toastExportErr: '画像の書き出しに失敗しました',
      changeColor: '色を変更',
      colorBase: '基本の色',
      colorMine: 'マイカラー',
      colorNew: '＋ 色をつくる',
      colorMineHint: '作った色はこのブラウザに残ります（最大12色）',
      colorRemove: 'マイカラーから外す',
      toastSaveFailed: 'ブラウザに保存できませんでした。大事なグラフはダウンロードしてください',
      imgFmtTitle: 'Image · PNG / SVG（凡例・タイトル付き）',
      imgFmtDesc: 'Week 12 宿題提出（図1枚＋点と線の意味明記）やスライド貼り付けにそのまま使えます。凡例は下部「詳細」から編集できます。',
      sampleFilesDesc: 'yohman/26-2-Dataviz Week 12 Activity 1 の配布ファイルから実ファイル読込を試せます。',
      mute: '一時ミュート',
      unmute: '復帰',
      delete: '削除',
      reverse: '向き反転',
      weight: '重み',
      groupPlaceholder: 'グループ',
      labelPlaceholder: 'ラベル',
      edgeLabelPlaceholder: '線のラベル',
      pasteHelp: '1行に「A, B」または「A, B, 重み」を入力して反映できます。孤立点は名前だけ1行に書きます。',
      pasteApply: 'グラフに反映する',
      modalUploadTitle: 'ファイルをアップロード',
      modalDownloadTitle: '互換形式でダウンロード',
      dropClick: 'クリックしてファイルを選択、または画面へドラッグ＆ドロップ',
      dropMultiNote: 'CSV は nodes.csv と edges.csv を2枚同時に選べます。GEXF / GraphML / Graphology JSON / D3・AUDIOGRAPH JSON を自動判別します。',
      loadClassSamples: '授業のサンプルファイルを読み込む',
      loadMentionsGexf: 'week12-mentions.gexf（5人）',
      loadMentionsCsv: 'week12 CSV 2枚組（5人）',
      exportNoteMuted: '※ 一時ミュート中のノードと接続線は、実験状態を反映するためダウンロードから除外されます。',
      exportGephiHint: '保存した .gexf を Gephi Lite にドラッグ＆ドロップすると、座標・色・重みごと開けます。',
      openGephiLite: 'Gephi Lite を開く ↗',
      dlGexf: 'GEXF (.gexf)',
      dlGraphml: 'GraphML (.graphml)',
      dlNodesCsv: 'nodes.csv',
      dlEdgesCsv: 'edges.csv',
      dlBothCsv: '2枚まとめて保存',
      dlJson: 'Graphology JSON (.json)',
      dlPng: 'PNG 画像 (2x・凡例付)',
      dlSvg: 'SVG ベクター (凡例付)',
      toastLoaded: 'アップロードしました',
      toastExported: 'ダウンロードしました',
      toastWeightUp: '既存エッジの重みを増やしました',
      toastMuted: '一時ミュートしました',
      toastSplit: '分断されました（島',
      toastUnmuted: 'ノードを復帰しました',
      toastPasteDone: 'テキストからグラフを更新しました',
      degShort: '次数',
      inShort: '入',
      outShort: '出',
      betShort: '媒介',
      statFmt: function (m) {
        return '点 ' + m.nodeCount + ' · 線 ' + m.edgeCount + ' · 密度 ' + Math.round(m.density * 100) + '% · 島 ' + m.components;
      }
    },
    en: {
      modeSelect: 'Select',
      modeConnect: 'Connect',
      modeAdd: 'Add Node',
      viewForce: 'Force',
      viewCircle: 'Circle',
      viewGrid: 'Grid',
      settingsBtn: 'Settings',
      settingsTitle: 'Graph Settings',
      edgeDirection: 'Edge Type',
      directed: 'Directed →',
      undirected: 'Undirected —',
      uploadBtn: 'Upload',
      downloadBtn: 'Download',
      tableBtn: 'Data Table',
      helpBtn: 'Help',
      railGroupData: 'Data',
      railGroupHelp: 'Help and language',
      tipRename: 'Rename graph',
      tipNewCanvas: 'New canvas (start from scratch)',
      tipPlay: 'Play the workshop slides (P)',
      tipUpload: 'Upload a file (GEXF / GraphML / CSV / JSON)',
      tipDownload: 'Download in a common format (GEXF / GraphML / CSV / JSON / PNG)',
      tipTable: 'Open / close the data table',
      tipCanvas: 'Network graph editing canvas',
      tipSettingsPanel: 'Settings',
      tipLegendNode: 'What a point means',
      tipLegendEdge: 'What a line means',
      tipUndo: 'Undo (Ctrl+Z)',
      tipRedo: 'Redo (Ctrl+Shift+Z)',
      tipSelect: 'Select and move (V)',
      tipAdd: 'Click the canvas to add a point (A)',
      tipConnect: 'Click two points to draw a line (C)',
      tipForce: 'Force view: connected points pull together and groups appear',
      tipCircle: 'Circle view: points sit evenly on a circle to show all ties at once',
      tipGrid: 'Grid view: points line up on a grid for comparison',
      tipFit: 'Fit to screen (0)',
      tipSettings: 'Settings (direction, size, legend)',
      tipCloseTable: 'Close the data table',
      tipClose: 'Close',
      tipPrev: 'Previous (←)',
      tipAllSlides: 'All slides (O)',
      tipNext: 'Next (→ / Space)',
      tipOverview: 'Overview (O)',
      tipFullscreen: 'Full screen (F)',
      tipBack: 'Back to the tool (Esc)',
      toastParseError: 'Could not open the file',
      reportBtn: 'Report a bug',
      reportShort: 'Report',
      tipReport: 'Report a problem (opens a Google Form; your graph is not sent)',
      toastSampleFailed: 'Could not load the sample files. Please check your connection.',
      helpTitle: 'How to Use',
      tableTitle: 'Live Data Table',
      dropTitle: 'Drop files to upload network',
      sizeBy: 'Node Size',
      szFixed: 'Fixed',
      szDegree: 'Degree',
      szIn: 'In-degree',
      szOut: 'Out-degree',
      szBet: 'Betweenness',
      legendHeading: 'Legend (included in PNG/SVG download)',
      tabNodes: 'Nodes',
      tabEdges: 'Edges',
      tabPaste: 'Text',
      addRow: 'Add row',
      slOverview: 'Grid',
      slFs: 'Full',
      slBack: 'Workbench',
      slOverviewTitle: 'All 7 Slides',
      thumbPlay: 'Play · 7',
      createBlankTitle: 'Start from Scratch',
      createBlankSub: 'New empty canvas (auto-saved locally)',
      myGraphs: 'My Graphs',
      samples: 'Samples',
      emptyTitle: 'Empty canvas',
      emptySub: 'Double-click or use "Add Node" below to add dots · Drop a file anywhere to upload',
      untitledPrefix: 'My Graph',
      editedSuffix: ' (edited)',
      deleteGraph: 'Delete this graph',
      undo: 'Undo',
      redo: 'Redo',
      toastNodeDeleted: 'Point deleted',
      toastEdgeDeleted: 'Line deleted',
      toastNewCanvas: 'Created a new graph',
      toastRenamed: 'Graph renamed',
      toastDeletedGraph: 'Deleted graph',
      toastRestoredGraph: 'Graph restored',
      toastMergedEdge: 'Merged with existing edge',
      toastUndirMerged: 'Merged reciprocal edges into undirected links',
      toastExportErr: 'Failed to export image',
      changeColor: 'Change color',
      colorBase: 'Colors',
      colorMine: 'My colors',
      colorNew: '+ New color',
      colorMineHint: 'Colors you make stay in this browser (up to 12).',
      colorRemove: 'Remove from My colors',
      toastSaveFailed: 'Could not save in this browser. Please download graphs you want to keep.',
      imgFmtTitle: 'Image · PNG / SVG (with Title & Legend)',
      imgFmtDesc: 'Ready for Week 12 homework submission or slides. Edit the node/edge legend from Settings below.',
      sampleFilesDesc: 'Test real file import using the Week 12 Activity 1 class sample files.',
      mute: 'Mute',
      unmute: 'Restore',
      delete: 'Delete',
      reverse: 'Flip',
      weight: 'Weight',
      groupPlaceholder: 'Group',
      labelPlaceholder: 'Label',
      edgeLabelPlaceholder: 'Edge label',
      pasteHelp: 'One pair per line: "A, B" or "A, B, weight". Single name adds an isolated node.',
      pasteApply: 'Apply to Graph',
      modalUploadTitle: 'Upload Network File',
      modalDownloadTitle: 'Download Compatible Formats',
      dropClick: 'Click to choose files, or drag & drop anywhere on the canvas',
      dropMultiNote: 'Select nodes.csv + edges.csv together, or any GEXF / GraphML / Graphology / D3 / AUDIOGRAPH JSON.',
      loadClassSamples: 'Load class sample files directly',
      loadMentionsGexf: 'week12-mentions.gexf (5 ppl)',
      loadMentionsCsv: 'week12 CSV pair (5 ppl)',
      exportNoteMuted: 'Note: Currently muted nodes are omitted from download so you export the active topology.',
      exportGephiHint: 'Drag & drop the saved .gexf into Gephi Lite to keep positions, colors, and weights.',
      openGephiLite: 'Open Gephi Lite ↗',
      dlGexf: 'GEXF (.gexf)',
      dlGraphml: 'GraphML (.graphml)',
      dlNodesCsv: 'nodes.csv',
      dlEdgesCsv: 'edges.csv',
      dlBothCsv: 'Save both CSVs',
      dlJson: 'Graphology JSON (.json)',
      dlPng: 'PNG Image (2x + Legend)',
      dlSvg: 'SVG Vector (+ Legend)',
      toastLoaded: 'Uploaded',
      toastExported: 'Downloaded',
      toastWeightUp: 'Incremented edge weight',
      toastMuted: 'Muted node',
      toastSplit: 'Graph split (components',
      toastUnmuted: 'Node restored',
      toastPasteDone: 'Graph updated from text',
      degShort: 'Deg',
      inShort: 'In',
      outShort: 'Out',
      betShort: 'Betw',
      statFmt: function (m) {
        return 'Nodes ' + m.nodeCount + ' · Edges ' + m.edgeCount + ' · Density ' + Math.round(m.density * 100) + '% · Comp ' + m.components;
      }
    }
  };

  /* ========================================================================
     Application State
     ======================================================================== */

  var STORAGE_KEY = 'netgraph_studio_workspaces_v1';
  var CUSTOM_COLORS_KEY = 'netgraph_studio_custom_colors_v1';
  var LANG_KEY = 'netgraph_studio_lang_v1';
  var LAST_STYLE_KEY = 'netgraph_studio_last_style_v1';
  var CUSTOM_COLORS_MAX = 12;

  var state = {
    lang: 'ja',
    presetId: 'mentions',
    userGraphId: null,    /* active user-saved workspace id, or null when viewing a clean sample */
    userGraphs: [],       /* [{ id, updatedAt, graph }] persisted in localStorage */
    graphTombstones: {},  /* { id: deletedAt } so a graph deleted in one tab is not revived by another */
    lastDeletedWorkspace: null,
    mode: 'select',       /* select | add | connect */
    layout: 'force',      /* force | circle | grid */
    sizeBy: 'inDegree',   /* fixed | degree | inDegree | outDegree | betweenness */
    drawerTab: 'nodes',   /* nodes | edges | paste */
    drawerOpen: false,    /* Clean full-bleed canvas by default! */
    settingsOpen: false,
    presetMenuOpen: false,
    graph: null,
    metrics: null,
    selectedNodeId: null,
    selectedEdgeId: null,
    connectSourceId: null,
    hoveredNodeId: null,
    enteringNodeIds: new Set(),
    lastComponents: 1,
    langListeners: []
  };

  /* DOM refs */
  var appShell = document.getElementById('app');
  var svgEl = document.getElementById('graph-svg');
  var canvasWrap = document.getElementById('canvas-wrap');
  var emptyCanvasHint = document.getElementById('empty-canvas-hint');
  var presetFloating = document.querySelector('.preset-floating');
  var presetPillShell = document.querySelector('.preset-pill-shell');
  var presetPillBtn = document.getElementById('preset-pill-btn');
  var presetPillTitle = document.getElementById('preset-pill-title');
  var presetRenameInput = document.getElementById('preset-rename-input');
  var btnRenameGraph = document.getElementById('btn-rename-graph');
  var btnNewCanvas = document.getElementById('btn-new-canvas');
  var presetMenu = document.getElementById('preset-menu');
  var rightRail = document.getElementById('right-rail');
  var btnFit = document.getElementById('btn-fit');
  var btnSettings = document.getElementById('btn-settings');
  var settingsPopover = document.getElementById('settings-popover');
  var spStats = document.getElementById('sp-stats');
  var btnImport = document.getElementById('btn-import');
  var btnExport = document.getElementById('btn-export');
  var btnTableToggle = document.getElementById('btn-table-toggle');
  var railCount = document.getElementById('rail-count');
  var btnLang = document.getElementById('btn-lang');
  var btnHelp = document.getElementById('btn-help');
  var btnUndo = document.getElementById('btn-undo');
  var btnRedo = document.getElementById('btn-redo');
  var sizeSelect = document.getElementById('size-select');
  var legendNodeInput = document.getElementById('legend-node');
  var legendEdgeInput = document.getElementById('legend-edge');
  var legendLineGlyph = document.getElementById('legend-line-glyph');
  var selectionDock = document.getElementById('selection-dock');
  var dataDrawer = document.getElementById('data-drawer');
  var ddClose = document.getElementById('dd-close');
  var ddStats = document.getElementById('dd-stats');
  var ddBody = document.getElementById('dd-body');
  var cntNodes = document.getElementById('cnt-nodes');
  var cntEdges = document.getElementById('cnt-edges');
  var btnQuickAdd = document.getElementById('btn-quick-add');
  var dropOverlay = document.getElementById('drop-overlay');
  var modalBackdrop = document.getElementById('modal-backdrop');
  var modalTitle = document.getElementById('modal-title');
  var modalBody = document.getElementById('modal-body');
  var modalClose = document.getElementById('modal-close');
  var toastEl = document.getElementById('toast');

  var svg, zoomBehavior, rootG, edgeLayer, tempLayer, nodeLayer;
  var simulation = null;
  var simNodes = [];
  var simLinks = [];
  var layoutAnimFrame = null;
  var toastTimer = null;
  var fitTimer = null;
  var enterTimer = null;
  var saveTimer = null;
  var lastSaveWarnAt = 0;
  var pendingWrite = null;

  /* Write a pending save right away when the tab is closed or hidden, so the last edit is not lost */
  function flushPendingSave() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    if (pendingWrite) {
      var w = pendingWrite;
      pendingWrite = null;
      w();
    }
  }
  global.addEventListener('pagehide', flushPendingSave);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') flushPendingSave();
  });
  var shiftDragSource = null;
  var cachedMaxMetric = 1;
  var reciprocalEdgeIds = new Set();

  function tr(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function pickBi(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.ja || obj.en || '';
  }

  function showToast(msg, opts) {
    opts = opts || {};
    toastEl.innerHTML = '';
    var span = document.createElement('span');
    span.textContent = msg;
    toastEl.appendChild(span);
    toastEl.classList.remove('is-action');
    if (opts.actionLabel && typeof opts.onAction === 'function') {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-undo';
      btn.textContent = opts.actionLabel;
      btn.addEventListener('click', function () {
        toastEl.classList.remove('is-show', 'is-action');
        if (toastTimer) clearTimeout(toastTimer);
        opts.onAction();
      });
      toastEl.appendChild(btn);
      toastEl.classList.add('is-action');
    }
    toastEl.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-show', 'is-action');
    }, opts.duration || (opts.actionLabel ? 5200 : 2600));
  }

  /* ========================================================================
     Multi-Graph LocalStorage Persistence (My Graphs)
     ======================================================================== */

  function serializeGraph(g) {
    if (!g) return null;
    var title = typeof g.title === 'object' && g.title
      ? { ja: String(g.title.ja || g.title.en || ''), en: String(g.title.en || g.title.ja || '') }
      : { ja: String(g.title || ''), en: String(g.title || '') };
    var leg = g.legend || {
      node: { ja: '点：人物・要素', en: 'Node: Entity' },
      edge: { ja: '線：つながり', en: 'Edge: Relationship' }
    };
    return {
      title: title,
      directed: Boolean(g.directed),
      sizeBy: state.sizeBy || g.sizeBy || 'degree',
      legend: {
        node: typeof leg.node === 'object' ? { ja: String(leg.node.ja || ''), en: String(leg.node.en || '') } : { ja: String(leg.node || ''), en: String(leg.node || '') },
        edge: typeof leg.edge === 'object' ? { ja: String(leg.edge.ja || ''), en: String(leg.edge.en || '') } : { ja: String(leg.edge || ''), en: String(leg.edge || '') }
      },
      nodes: (g.nodes || []).map(function (n, idx) {
        return {
          id: String(n.id),
          label: String(n.label != null ? n.label : n.id),
          group: String(n.group || ''),
          color: IO.sanitizeColor(n.color, IO.groupColor(n.group, idx)),
          x: IO.isNum(n.x) ? Math.round(Number(n.x) * 10) / 10 : null,
          y: IO.isNum(n.y) ? Math.round(Number(n.y) * 10) / 10 : null,
          muted: Boolean(n.muted)
        };
      }),
      edges: (g.edges || []).map(function (e, idx) {
        return {
          id: String(e.id || ('e' + idx)),
          source: IO.endpointId(e.source),
          target: IO.endpointId(e.target),
          weight: IO.isNum(e.weight) && Number(e.weight) > 0 ? Number(e.weight) : 1,
          label: String(e.label || '')
        };
      }).filter(function (e) { return e.source && e.target && e.source !== e.target; })
    };
  }

  function loadWorkspacesFromStorage() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { activeId: null, userGraphs: [] };
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.userGraphs)) return { activeId: null, userGraphs: [] };
      var cleanList = parsed.userGraphs.filter(function (w) {
        return w && w.id && w.graph && Array.isArray(w.graph.nodes) && Array.isArray(w.graph.edges);
      });
      var tomb = {};
      if (parsed.deleted && typeof parsed.deleted === 'object') {
        Object.keys(parsed.deleted).forEach(function (id) {
          var t = Number(parsed.deleted[id]);
          if (t > 0) tomb[id] = t;
        });
      }
      return {
        activeId: typeof parsed.activeId === 'string' ? parsed.activeId : null,
        userGraphs: cleanList,
        deleted: tomb
      };
    } catch (_) {
      return { activeId: null, userGraphs: [], deleted: {} };
    }
  }

  /* Merge what other tabs saved into this tab's list, so two open tabs never erase each other's graphs.
     Per graph the newer updatedAt wins, except the graph this tab is editing, which this tab owns. */
  function mergeStoredWorkspaces(stored) {
    var tomb = {};
    var now = Date.now();
    [state.graphTombstones, stored.deleted || {}].forEach(function (src) {
      Object.keys(src).forEach(function (id) {
        if (now - src[id] < 30 * 24 * 3600 * 1000 && (!tomb[id] || src[id] > tomb[id])) tomb[id] = src[id];
      });
    });
    state.graphTombstones = tomb;

    var activeId = state.userGraphId;
    var localById = {};
    state.userGraphs.forEach(function (w) { localById[w.id] = w; });
    var newcomers = [];
    stored.userGraphs.forEach(function (sw) {
      var lw = localById[sw.id];
      if (!lw) {
        newcomers.push(sw);
      } else if (sw.id !== activeId && (Number(sw.updatedAt) || 0) > (Number(lw.updatedAt) || 0)) {
        localById[sw.id] = sw;
      }
    });
    var merged = newcomers.concat(state.userGraphs.map(function (w) { return localById[w.id]; }));
    state.userGraphs = merged.filter(function (w) {
      if (w.id === activeId) return true;
      return !(tomb[w.id] && tomb[w.id] >= (Number(w.updatedAt) || 0));
    });
  }

  function persistWorkspacesNow() {
    try {
      if (!global.localStorage) return;
      mergeStoredWorkspaces(loadWorkspacesFromStorage());
      var activeId = state.userGraphId ? ('user:' + state.userGraphId) : (state.presetId ? ('preset:' + state.presetId) : null);
      var payload = {
        version: 1,
        activeId: activeId,
        userGraphs: state.userGraphs,
        deleted: state.graphTombstones
      };
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      /* Storage disabled or quota exceeded: keep working in memory, but tell the student once in a while */
      if (Date.now() - lastSaveWarnAt > 15000) {
        lastSaveWarnAt = Date.now();
        /* Defer so a routine toast fired by the same action does not hide this warning */
        setTimeout(function () { showToast(tr('toastSaveFailed'), { duration: 6500 }); }, 0);
      }
    }
  }

  function nextUntitledNumber() {
    var used = new Set();
    state.userGraphs.forEach(function (w) {
      var tJa = (w.graph && w.graph.title && w.graph.title.ja) || '';
      var tEn = (w.graph && w.graph.title && w.graph.title.en) || '';
      var m = (tJa + ' ' + tEn).match(/(?:マイグラフ|My Graph|無題のグラフ|Untitled Graph)\s*(\d+)/i);
      if (m) used.add(Number(m[1]));
    });
    var n = 1;
    while (used.has(n)) n++;
    return n;
  }

  function registerCurrentAsUserGraph(customTitle) {
    var id = 'ug_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 1000).toString(36);
    if (customTitle) {
      state.graph.title = typeof customTitle === 'object' ? customTitle : { ja: String(customTitle), en: String(customTitle) };
    }
    var entry = {
      id: id,
      updatedAt: Date.now(),
      graph: serializeGraph(state.graph)
    };
    state.userGraphs.unshift(entry);
    state.userGraphId = id;
    state.presetId = null;
    persistWorkspacesNow();
    renderPresetMenu();
    return entry;
  }

  /* ---------- Undo / redo history for the open graph (in memory, per graph) ---------- */
  var HISTORY_MAX = 60;
  var editHistory = { past: [], future: [], current: null };
  var historyTimer = null;
  var historyPending = false; /* only user edits (which call save) create steps; layout drift does not */
  var applyingHistory = false;

  function graphSnapshot() {
    return JSON.stringify(serializeGraph(state.graph));
  }

  function updateHistoryButtons() {
    if (btnUndo) btnUndo.disabled = editHistory.past.length === 0;
    if (btnRedo) btnRedo.disabled = editHistory.future.length === 0;
  }

  /* Call after a different graph is opened: history never crosses graphs */
  function historyReset() {
    if (historyTimer) { clearTimeout(historyTimer); historyTimer = null; }
    historyPending = false;
    editHistory.past = [];
    editHistory.future = [];
    editHistory.current = state.graph ? graphSnapshot() : null;
    updateHistoryButtons();
  }

  function historyFlush() {
    if (historyTimer) { clearTimeout(historyTimer); historyTimer = null; }
    if (!historyPending || !state.graph) return;
    historyPending = false;
    var snap = graphSnapshot();
    if (editHistory.current === null) { editHistory.current = snap; return; }
    if (snap === editHistory.current) return;
    editHistory.past.push(editHistory.current);
    if (editHistory.past.length > HISTORY_MAX) editHistory.past.shift();
    editHistory.current = snap;
    editHistory.future = [];
    updateHistoryButtons();
  }

  /* Edits arrive in bursts (typing, dragging); group what happens within a short pause into one step */
  function historySchedule() {
    if (applyingHistory) return;
    historyPending = true;
    if (historyTimer) clearTimeout(historyTimer);
    historyTimer = setTimeout(historyFlush, 350);
  }

  function applyHistorySnapshot(snap) {
    var g = JSON.parse(snap);
    cancelLayoutAnim();
    closePopovers();
    resetTransientSelection();
    state.graph = g;
    state.sizeBy = g.sizeBy || 'degree';
    sizeSelect.value = state.sizeBy;
    legendNodeInput.value = pickBi(g.legend && g.legend.node);
    legendEdgeInput.value = pickBi(g.legend && g.legend.edge);
    applyingHistory = true;
    try {
      rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
      renderPresetMenu();
    } finally {
      applyingHistory = false;
    }
    updateHistoryButtons();
  }

  function historyUndo() {
    historyFlush();
    if (!editHistory.past.length) return false;
    editHistory.future.push(editHistory.current);
    editHistory.current = editHistory.past.pop();
    applyHistorySnapshot(editHistory.current);
    return true;
  }

  function historyRedo() {
    historyFlush();
    if (!editHistory.future.length) return false;
    editHistory.past.push(editHistory.current);
    editHistory.current = editHistory.future.pop();
    applyHistorySnapshot(editHistory.current);
    return true;
  }

  function saveCurrentWorkspace(opts) {
    opts = opts || {};
    if (!state.graph) return;
    historySchedule();

    /* Copy-on-write: explicit edit on a clean sample forks into My Graphs automatically */
    if (!state.userGraphId && opts.forkSample) {
      var baseJa = (state.graph.title && state.graph.title.ja) || pickBi(state.graph.title) || tr('untitledPrefix');
      var baseEn = (state.graph.title && state.graph.title.en) || pickBi(state.graph.title) || tr('untitledPrefix');
      if (!opts.keepTitle) {
        if (baseJa.indexOf('(編集)') === -1) baseJa = baseJa + I18N.ja.editedSuffix;
        if (baseEn.indexOf('(edited)') === -1) baseEn = baseEn + I18N.en.editedSuffix;
      }
      registerCurrentAsUserGraph({ ja: baseJa, en: baseEn });
      return;
    }

    if (!state.userGraphId) return;

    var doWrite = function () {
      var entry = state.userGraphs.find(function (w) { return w.id === state.userGraphId; });
      if (entry) {
        entry.graph = serializeGraph(state.graph);
        entry.updatedAt = Date.now();
        persistWorkspacesNow();
        renderPresetMenu();
      }
    };

    if (opts.immediate) {
      if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
      pendingWrite = null;
      doWrite();
    } else {
      if (saveTimer) clearTimeout(saveTimer);
      pendingWrite = doWrite;
      saveTimer = setTimeout(function () {
        saveTimer = null;
        pendingWrite = null;
        doWrite();
      }, 280);
    }
  }

  function createBlankUserGraph() {
    cancelLayoutAnim();
    resetTransientSelection();
    var p = Presets.clone('blank');
    var num = nextUntitledNumber();
    p.title = {
      ja: I18N.ja.untitledPrefix + ' ' + num,
      en: I18N.en.untitledPrefix + ' ' + num
    };
    state.graph = p;
    state.sizeBy = p.sizeBy || 'degree';
    sizeSelect.value = state.sizeBy;
    state.layout = 'force';
    document.querySelectorAll('[data-layout]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-layout') === 'force');
    });
    legendNodeInput.value = pickBi(p.legend.node);
    legendEdgeInput.value = pickBi(p.legend.edge);
    registerCurrentAsUserGraph(p.title);
    rebuildGraphRender({ normalizeCoords: false, preservePositions: false, fit: true });
    historyReset();
    showToast(tr('toastNewCanvas'));
  }

  function loadUserGraph(id) {
    var entry = state.userGraphs.find(function (w) { return w.id === id; });
    if (!entry) return;
    cancelLayoutAnim();
    resetTransientSelection();
    var cloned = JSON.parse(JSON.stringify(entry.graph));
    state.userGraphId = entry.id;
    state.presetId = null;
    state.graph = cloned;
    state.sizeBy = cloned.sizeBy || 'degree';
    sizeSelect.value = state.sizeBy;
    state.layout = 'force';
    document.querySelectorAll('[data-layout]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-layout') === 'force');
    });
    cloned.nodes.forEach(function (n) { state.enteringNodeIds.add(n.id); });
    legendNodeInput.value = pickBi(cloned.legend && cloned.legend.node);
    legendEdgeInput.value = pickBi(cloned.legend && cloned.legend.edge);
    persistWorkspacesNow();
    renderPresetMenu();
    var hasPos = cloned.nodes.some(function (n) { return IO.isNum(n.x) && IO.isNum(n.y); });
    rebuildGraphRender({ normalizeCoords: false, preservePositions: hasPos, fit: true });
    historyReset();
  }

  function deleteUserGraph(id) {
    var idx = state.userGraphs.findIndex(function (w) { return w.id === id; });
    if (idx === -1) return;
    var removed = state.userGraphs.splice(idx, 1)[0];
    state.graphTombstones[id] = Date.now();
    state.lastDeletedWorkspace = { entry: removed, index: idx };
    var wasActive = state.userGraphId === id;

    if (wasActive) {
      if (state.userGraphs.length > 0) {
        loadUserGraph(state.userGraphs[0].id);
      } else {
        loadPreset('mentions');
      }
    } else {
      persistWorkspacesNow();
      renderPresetMenu();
    }

    showToast(tr('toastDeletedGraph'), {
      actionLabel: tr('undo'),
      onAction: function () {
        if (!state.lastDeletedWorkspace) return;
        var item = state.lastDeletedWorkspace;
        state.lastDeletedWorkspace = null;
        var insertAt = Math.min(item.index, state.userGraphs.length);
        delete state.graphTombstones[item.entry.id];
        item.entry.updatedAt = Date.now() + 1;
        state.userGraphs.splice(insertAt, 0, item.entry);
        persistWorkspacesNow();
        loadUserGraph(item.entry.id);
        showToast(tr('toastRestoredGraph'));
      }
    });
  }

  function cancelLayoutAnim() {
    if (layoutAnimFrame) {
      cancelAnimationFrame(layoutAnimFrame);
      layoutAnimFrame = null;
    }
  }

  function resetTransientSelection() {
    state.selectedNodeId = null;
    state.selectedEdgeId = null;
    state.connectSourceId = null;
    state.hoveredNodeId = null;
    if (tempLayer) tempLayer.selectAll('*').remove();
  }

  function getCanvasSize() {
    var rect = canvasWrap.getBoundingClientRect();
    var rightReserve = state.drawerOpen && rect.width > 900 ? 356 : 160;
    return {
      width: Math.max(400, rect.width),
      height: Math.max(320, rect.height),
      cx: Math.max(200, (rect.width - (state.drawerOpen ? rightReserve : 40)) / 2),
      cy: Math.max(180, rect.height / 2 - 12),
      usableW: Math.max(320, rect.width - rightReserve - 80),
      usableH: Math.max(240, rect.height - 190)
    };
  }

  /* ========================================================================
     SVG & D3 Setup
     ======================================================================== */

  function initSVG() {
    svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    rootG = svg.append('g').attr('class', 'ng-root');
    edgeLayer = rootG.append('g').attr('class', 'ng-edges');
    tempLayer = rootG.append('g').attr('class', 'ng-temp');
    nodeLayer = rootG.append('g').attr('class', 'ng-nodes');

    zoomBehavior = d3.zoom()
      .scaleExtent([0.22, 3.8])
      .filter(function (event) {
        if (event.shiftKey) return false;
        if (event.type === 'dblclick') return false;
        return !event.ctrlKey || event.type === 'wheel';
      })
      .on('start', function (event) {
        if (event.sourceEvent && fitTimer) {
          clearTimeout(fitTimer);
          fitTimer = null;
        }
      })
      .on('zoom', function (event) {
        rootG.attr('transform', event.transform);
      });

    svg.call(zoomBehavior);

    svg.on('click', function (event) {
      if (event.target !== svgEl) return;
      closePopovers();
      if (state.mode === 'add') {
        var pt = d3.pointer(event, rootG.node());
        addNodeAt(pt[0], pt[1]);
        return;
      }
      state.selectedNodeId = null;
      state.selectedEdgeId = null;
      state.connectSourceId = null;
      tempLayer.selectAll('*').remove();
      syncVisualStates();
      renderDock();
      renderDrawerTable();
    });

    svg.on('dblclick', function (event) {
      if (event.target !== svgEl) return;
      event.preventDefault();
      var pt = d3.pointer(event, rootG.node());
      addNodeAt(pt[0], pt[1]);
    });

    svg.on('pointermove', function (event) {
      if (state.connectSourceId && state.mode === 'connect') {
        var src = state.graph.nodes.find(function (n) { return n.id === state.connectSourceId; });
        if (src) {
          var pt = d3.pointer(event, rootG.node());
          drawTempLine(src.x, src.y, pt[0], pt[1]);
        }
      }
    });
  }

  function buildArrowHeadPath(tipX, tipY, ux, uy, headLen, headHalfW) {
    var nx = -uy;
    var ny = ux;
    var bx = tipX - ux * headLen;
    var by = tipY - uy * headLen;
    var lx = bx + nx * headHalfW;
    var ly = by + ny * headHalfW;
    var rx = bx - nx * headHalfW;
    var ry = by - ny * headHalfW;
    var notchX = tipX - ux * (headLen * 0.78);
    var notchY = tipY - uy * (headLen * 0.78);
    return (
      'M' + tipX.toFixed(1) + ',' + tipY.toFixed(1) +
      ' L' + lx.toFixed(1) + ',' + ly.toFixed(1) +
      ' L' + notchX.toFixed(1) + ',' + notchY.toFixed(1) +
      ' L' + rx.toFixed(1) + ',' + ry.toFixed(1) + ' Z'
    );
  }

  function drawTempLine(x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var dist = Math.hypot(dx, dy);
    var directed = Boolean(state.graph && state.graph.directed);
    var endX = x2;
    var endY = y2;
    var arrowD = '';
    if (directed && dist > 14) {
      var ux = dx / dist;
      var uy = dy / dist;
      var hl = 12;
      endX = x2 - ux * (hl * 0.74);
      endY = y2 - uy * (hl * 0.74);
      arrowD = buildArrowHeadPath(x2, y2, ux, uy, hl, 5.5);
    }

    var line = tempLayer.selectAll('line.temp-link').data([1]);
    line.enter()
      .append('line')
      .attr('class', 'temp-link')
      .merge(line)
      .attr('x1', x1).attr('y1', y1)
      .attr('x2', endX).attr('y2', endY);

    var head = tempLayer.selectAll('path.temp-arrow').data(arrowD ? [arrowD] : []);
    head.exit().remove();
    head.enter()
      .append('path')
      .attr('class', 'temp-arrow')
      .merge(head)
      .attr('d', function (d) { return d; });
  }

  /* ========================================================================
     Node Radius & Edge Path Geometry
     ======================================================================== */

  function nodeRadius(n) {
    if (n.muted) return 18;
    var m = (state.metrics && state.metrics.byId.get(String(n.id))) || {
      degree: 0, inDegree: 0, outDegree: 0, betweenness: 0
    };
    if (state.sizeBy === 'fixed') return 22;
    var raw = m[state.sizeBy] || 0;
    if (raw <= 0) return 18;
    return 19 + Math.sqrt(raw / Math.max(1, cachedMaxMetric)) * 20;
  }

  function refreshPerformanceCaches() {
    var maxVal = 1;
    if (state.metrics && state.sizeBy !== 'fixed') {
      state.metrics.byId.forEach(function (v) {
        var x = v[state.sizeBy] || 0;
        if (x > maxVal) maxVal = x;
      });
    }
    cachedMaxMetric = maxVal;

    reciprocalEdgeIds = new Set();
    if (state.graph && state.graph.directed) {
      var pairSet = new Set();
      state.graph.edges.forEach(function (e) {
        var s = IO.endpointId(e.source);
        var t = IO.endpointId(e.target);
        if (s && t && s !== t) pairSet.add(JSON.stringify([s, t]));
      });
      state.graph.edges.forEach(function (e) {
        var s = IO.endpointId(e.source);
        var t = IO.endpointId(e.target);
        if (s && t && pairSet.has(JSON.stringify([t, s]))) {
          reciprocalEdgeIds.add(e.id);
        }
      });
    }
  }

  function metricDisplayValue(n) {
    if (n.muted) return '×';
    var m = state.metrics && state.metrics.byId.get(String(n.id));
    if (!m) return '';
    if (state.sizeBy === 'fixed') return '';
    if (state.sizeBy === 'betweenness') {
      return m.betweenness > 0 ? m.betweenness.toFixed(1).replace(/\.0$/, '') : '0';
    }
    return String(m[state.sizeBy] || 0);
  }

  function hasReciprocalEdge(edge) {
    if (!state.graph || !state.graph.directed) return false;
    return reciprocalEdgeIds.has(edge.id);
  }

  function formatEdgeDisplayText(d) {
    var w = Number(d.weight) || 1;
    var wStr = String(w);
    if (d.label) {
      if (w !== 1 && d.label !== wStr && d.label !== (wStr + 'x')) {
        return d.label + ' · ' + wStr;
      }
      return d.label;
    }
    return w !== 1 ? wStr : '';
  }

  function measureBadgeWidth(text) {
    if (!text) return 0;
    var px = 0;
    for (var i = 0; i < text.length; i++) {
      px += text.charCodeAt(i) > 255 ? 12.2 : 7.2;
    }
    return Math.max(24, Math.ceil(px + 14));
  }

  function updateSingleEdgeLabel(edge) {
    var text = formatEdgeDisplayText(edge);
    var gEl = edgeLayer.selectAll('g.g-edge').filter(function (d) { return d.id === edge.id; });
    if (gEl.empty()) return;
    var tEl = gEl.select('.g-edge-weight').text(text);
    var bg = gEl.select('.g-edge-weight-bg');
    if (text) {
      var w = measureBadgeWidth(text);
      var geo = edgePathGeometry(edge);
      bg.attr('width', w).attr('height', 18).attr('x', geo.mx - w / 2).attr('y', geo.my - 9).style('display', null);
      tEl.attr('x', geo.mx).attr('y', geo.my).style('display', null);
    } else {
      bg.style('display', 'none');
      tEl.style('display', 'none');
    }
  }

  function edgeStrokeWidth(e) {
    var w = Number(e.weight) || 1;
    return Math.min(8.5, 1.45 + Math.sqrt(Math.max(0.5, w)) * 1.35);
  }

  function edgePathGeometry(link) {
    var sx = link.source.x || 0;
    var sy = link.source.y || 0;
    var tx = link.target.x || 0;
    var ty = link.target.y || 0;
    var directed = Boolean(state.graph && state.graph.directed);
    var sw = edgeStrokeWidth(link);
    var headLen = directed ? Math.min(19, Math.max(10.5, sw * 1.85 + 6.2)) : 0;
    var headHalfW = directed ? Math.min(9.5, Math.max(5.0, sw * 0.88 + 2.8)) : 0;
    var rSrc = nodeRadius(link.source) + 4;
    var rTgtTip = nodeRadius(link.target) + (directed ? 5 : 4);

    // Self-loop safety
    var srcId = link.source.id || link.source;
    var tgtId = link.target.id || link.target;
    if (String(srcId) === String(tgtId)) {
      var r = nodeRadius(link.source);
      var loopR = Math.max(24, r * 0.95);
      var startX = sx - r * 0.65;
      var startY = sy - r * 0.82;
      var tipX = sx + r * 0.65;
      var tipY = sy - r * 0.82 - 2;
      var c1x = sx - loopR * 1.35;
      var c1y = sy - r - loopR * 1.75;
      var c2x = sx + loopR * 1.35;
      var c2y = sy - r - loopR * 1.75;
      var tdx = tipX - c2x, tdy = tipY - c2y, td = Math.hypot(tdx, tdy) || 1;
      var aux = tdx / td, auy = tdy / td;
      var endX = directed ? tipX - aux * (headLen * 0.72) : tipX;
      var endY = directed ? tipY - auy * (headLen * 0.72) : tipY;
      var loopD = 'M' + startX.toFixed(1) + ',' + startY.toFixed(1) +
        ' C' + c1x.toFixed(1) + ',' + c1y.toFixed(1) +
        ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(1) +
        ' ' + endX.toFixed(1) + ',' + endY.toFixed(1);
      var loopHitD = 'M' + startX.toFixed(1) + ',' + startY.toFixed(1) +
        ' C' + c1x.toFixed(1) + ',' + c1y.toFixed(1) +
        ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(1) +
        ' ' + tipX.toFixed(1) + ',' + tipY.toFixed(1);
      return {
        d: loopD,
        hitD: loopHitD,
        arrowD: directed ? buildArrowHeadPath(tipX, tipY, aux, auy, headLen * 0.85, headHalfW * 0.85) : '',
        mx: sx,
        my: sy - r - loopR * 1.35
      };
    }

    var dx = tx - sx;
    var dy = ty - sy;
    var dist = Math.hypot(dx, dy);
    if (dist < 1e-3) {
      return { d: '', hitD: '', arrowD: '', mx: sx, my: sy };
    }
    var ux = dx / dist;
    var uy = dy / dist;

    if (hasReciprocalEdge(link)) {
      var curve = Math.min(46, Math.max(24, dist * 0.17));
      var nx = -uy;
      var ny = ux;
      var cx = (sx + tx) / 2 + nx * curve;
      var cy = (sy + ty) / 2 + ny * curve;

      var sdx = cx - sx, sdy = cy - sy, sd = Math.hypot(sdx, sdy) || 1;
      var tdx2 = tx - cx, tdy2 = ty - cy, td2 = Math.hypot(tdx2, tdy2) || 1;

      /* Proximity guard: prevent 180-deg arrow inversion when reciprocal nodes overlap closely */
      if (dist <= (rSrc + rTgtTip) * 0.65 || sd <= rSrc + 4 || td2 <= rTgtTip + 6) {
        return { d: '', hitD: '', arrowD: '', mx: (sx + tx) / 2, my: (sy + ty) / 2 };
      }

      var x1 = sx + (sdx / sd) * rSrc;
      var y1 = sy + (sdy / sd) * rSrc;
      var tipX2 = tx - (tdx2 / td2) * rTgtTip;
      var tipY2 = ty - (tdy2 / td2) * rTgtTip;

      /* Exact tangent at t=1 of quadratic Bezier (x1,y1)-(cx,cy)-(tipX2,tipY2) */
      var adx = tipX2 - cx;
      var ady = tipY2 - cy;
      var ad = Math.hypot(adx, ady) || 1;
      var ax = adx / ad;
      var ay = ady / ad;

      var localLen = Math.min(headLen, Math.max(6, ad * 0.55));
      var localHalfW = headLen > 0 ? headHalfW * (localLen / headLen) : 0;
      var baseDist = directed ? Math.min(ad * 0.65, localLen * 0.72) : 0;
      var x2 = tipX2 - ax * baseDist;
      var y2 = tipY2 - ay * baseDist;

      var mx = 0.25 * x1 + 0.5 * cx + 0.25 * tipX2;
      var my = 0.25 * y1 + 0.5 * cy + 0.25 * tipY2;
      return {
        d: 'M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1),
        hitD: 'M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + tipX2.toFixed(1) + ',' + tipY2.toFixed(1),
        arrowD: directed ? buildArrowHeadPath(tipX2, tipY2, ax, ay, localLen, localHalfW) : '',
        mx: mx,
        my: my
      };
    }

    var avail = dist - rSrc - rTgtTip;
    if (avail <= 2) {
      return { d: '', hitD: '', arrowD: '', mx: (sx + tx) / 2, my: (sy + ty) / 2 };
    }

    var x1s = sx + ux * rSrc;
    var y1s = sy + uy * rSrc;
    var tipXs = tx - ux * rTgtTip;
    var tipYs = ty - uy * rTgtTip;

    var slen = directed ? Math.min(headLen, Math.max(6, avail * 0.75)) : 0;
    var shw = directed && headLen > 0 ? headHalfW * (slen / headLen) : 0;
    var shaftEndDist = directed ? Math.min(avail - 0.5, slen * 0.72) : 0;
    var x2s = tipXs - ux * shaftEndDist;
    var y2s = tipYs - uy * shaftEndDist;

    return {
      d: (avail > slen * 0.72 + 0.5)
        ? ('M' + x1s.toFixed(1) + ',' + y1s.toFixed(1) + ' L' + x2s.toFixed(1) + ',' + y2s.toFixed(1))
        : '',
      hitD: 'M' + x1s.toFixed(1) + ',' + y1s.toFixed(1) + ' L' + tipXs.toFixed(1) + ',' + tipYs.toFixed(1),
      arrowD: directed ? buildArrowHeadPath(tipXs, tipYs, ux, uy, slen, shw) : '',
      mx: (x1s + tipXs) / 2,
      my: (y1s + tipYs) / 2
    };
  }

  /* ========================================================================
     Simulation & Smooth Layout Morphing
     ======================================================================== */

  function rebuildGraphRender(opts) {
    opts = opts || {};
    cancelLayoutAnim();
    var g = state.graph;
    var prevComp = state.metrics ? state.metrics.components : 1;
    state.metrics = IO.computeMetrics(g);
    refreshPerformanceCaches();

    if (opts.checkSplit && state.metrics.components > prevComp) {
      showToast(tr('toastSplit') + ' ' + prevComp + ' → ' + state.metrics.components + ')');
    }

    var sz = getCanvasSize();
    g.nodes.forEach(function (n, idx) {
      if (!IO.isNum(n.x) || !IO.isNum(n.y)) {
        var angle = -Math.PI / 2 + (idx / Math.max(1, g.nodes.length)) * Math.PI * 2;
        var rad = Math.min(sz.usableW, sz.usableH) * 0.32;
        n.x = sz.cx + Math.cos(angle) * rad;
        n.y = sz.cy + Math.sin(angle) * rad;
      } else {
        n.x = Number(n.x);
        n.y = Number(n.y);
      }
    });

    if (opts.normalizeCoords && g.nodes.length > 1) {
      var xs = g.nodes.map(function (n) { return n.x; });
      var ys = g.nodes.map(function (n) { return n.y; });
      var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
      var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
      var spanX = maxX - minX;
      var spanY = maxY - minY;
      if (spanX > 1 || spanY > 1) {
        var targetW = Math.min(860, sz.usableW * 0.86);
        var targetH = Math.min(540, sz.usableH * 0.80);
        var sc = Math.min(
          spanX > 1 ? targetW / spanX : 1,
          spanY > 1 ? targetH / spanY : 1
        );
        var midX = (minX + maxX) / 2;
        var midY = (minY + maxY) / 2;
        g.nodes.forEach(function (n) {
          n.x = sz.cx + (n.x - midX) * sc;
          n.y = sz.cy + (n.y - midY) * sc;
        });
      }
    }

    var nodeById = new Map(g.nodes.map(function (n) { return [String(n.id), n]; }));
    simNodes = g.nodes;
    var validEdges = [];
    g.edges.forEach(function (e) {
      var sid = IO.endpointId(e.source);
      var tid = IO.endpointId(e.target);
      var sNode = nodeById.get(sid);
      var tNode = nodeById.get(tid);
      if (sNode && tNode && sid !== tid) {
        e.source = sNode;
        e.target = tNode;
        validEdges.push(e);
      }
    });
    g.edges = validEdges;
    simLinks = validEdges;

    if (emptyCanvasHint) {
      emptyCanvasHint.classList.toggle('is-show', simNodes.length === 0);
    }

    var edgeSel = edgeLayer.selectAll('g.g-edge').data(simLinks, function (d) { return d.id; });
    edgeSel.exit().remove();

    var edgeEnter = edgeSel.enter()
      .append('g')
      .attr('class', 'g-edge')
      .on('click', function (event, d) {
        event.stopPropagation();
        closePopovers();
        state.selectedEdgeId = d.id;
        state.selectedNodeId = null;
        state.connectSourceId = null;
        tempLayer.selectAll('*').remove();
        syncVisualStates();
        renderDock();
        renderDrawerTable();
      });

    edgeEnter.append('path').attr('class', 'g-edge-hit');
    edgeEnter.append('path').attr('class', 'g-edge-line');
    edgeEnter.append('path').attr('class', 'g-edge-arrow');
    edgeEnter.append('rect').attr('class', 'g-edge-weight-bg');
    edgeEnter.append('text').attr('class', 'g-edge-weight');

    var edgeMerged = edgeEnter.merge(edgeSel);
    edgeMerged.select('.g-edge-line').attr('stroke-width', function (d) { return edgeStrokeWidth(d); });

    edgeMerged.each(function (d) {
      var text = formatEdgeDisplayText(d);
      var gEl = d3.select(this);
      var tEl = gEl.select('.g-edge-weight').text(text);
      var bg = gEl.select('.g-edge-weight-bg');
      if (text) {
        var w = measureBadgeWidth(text);
        bg.attr('width', w).attr('height', 18).style('display', null);
        tEl.style('display', null);
      } else {
        bg.style('display', 'none');
        tEl.style('display', 'none');
      }
    });

    var nodeSel = nodeLayer.selectAll('g.g-node').data(simNodes, function (d) { return d.id; });
    nodeSel.exit().remove();

    var nodeEnter = nodeSel.enter()
      .append('g')
      .attr('class', 'g-node')
      .on('pointerenter', function (event, d) {
        state.hoveredNodeId = d.id;
        syncVisualStates();
      })
      .on('pointerleave', function () {
        state.hoveredNodeId = null;
        syncVisualStates();
      })
      .call(makeNodeDrag());

    var body = nodeEnter.append('g').attr('class', 'g-node-body');
    body.append('circle').attr('class', 'g-node-halo');
    body.append('circle').attr('class', 'g-node-circle');
    body.append('text').attr('class', 'g-node-badge');
    body.append('text').attr('class', 'g-node-label');

    var nodeMerged = nodeEnter.merge(nodeSel);

    nodeMerged.select('.g-node-body')
      .classed('is-entering', function (d) { return state.enteringNodeIds.has(d.id); });

    nodeMerged.select('.g-node-halo')
      .attr('r', function (d) { return nodeRadius(d) + 8; })
      .attr('stroke', function (d) { return d.color || '#2b62a0'; });

    nodeMerged.classed('is-light', function (d) { return IO.isLightColor(d.color || '#2b62a0'); });

    nodeMerged.select('.g-node-circle')
      .attr('r', function (d) { return nodeRadius(d); })
      .attr('fill', function (d) { return d.color || '#2b62a0'; });

    nodeMerged.select('.g-node-badge').text(function (d) { return metricDisplayValue(d); });

    nodeMerged.select('.g-node-label')
      .attr('dy', function (d) { return nodeRadius(d) + 18; })
      .text(function (d) { return d.label; });

    if (enterTimer) { clearTimeout(enterTimer); enterTimer = null; }
    if (state.enteringNodeIds.size) {
      enterTimer = setTimeout(function () {
        state.enteringNodeIds.clear();
        enterTimer = null;
      }, 420);
    }

    if (simulation) simulation.stop();
    var charge = simNodes.length > 25 ? -380 : -560;
    var linkDist = simNodes.length > 20 ? 120 : 168;

    simulation = d3.forceSimulation(simNodes)
      .force('link', d3.forceLink(simLinks).id(function (d) { return d.id; }).distance(linkDist).strength(0.5))
      .force('charge', d3.forceManyBody().strength(charge))
      .force('collide', d3.forceCollide().radius(function (d) { return nodeRadius(d) + 28; }))
      .force('centerX', d3.forceX(sz.cx).strength(0.04))
      .force('centerY', d3.forceY(sz.cy).strength(0.05))
      .on('tick', updatePositions);

    if (state.layout !== 'force') {
      simulation.stop();
    } else if (opts.preservePositions) {
      simulation.alpha(0.16).restart();
    } else if (opts.reheat !== false) {
      simulation.alpha(0.65).restart();
    } else {
      simulation.stop();
    }

    updatePositions();
    syncVisualStates();
    updateMetricsUI();
    renderDock();
    renderDrawerTable();
    if (fitTimer) { clearTimeout(fitTimer); fitTimer = null; }
    if (opts.fit) {
      fitTimer = setTimeout(function () {
        fitTimer = null;
        fitToView();
      }, opts.preservePositions ? 100 : 340);
    }
    if (opts.save) {
      saveCurrentWorkspace({ forkSample: Boolean(opts.forkSample) });
    }
  }

  function updatePositions() {
    edgeLayer.selectAll('g.g-edge').each(function (d) {
      var geo = edgePathGeometry(d);
      var gEl = d3.select(this);
      gEl.select('.g-edge-line').attr('d', geo.d || null);
      gEl.select('.g-edge-hit').attr('d', geo.hitD || geo.d || null);
      gEl.select('.g-edge-arrow').attr('d', geo.arrowD || null);
      var bg = gEl.select('.g-edge-weight-bg');
      var w = parseFloat(bg.attr('width')) || 22;
      bg.attr('x', geo.mx - w / 2).attr('y', geo.my - 9);
      gEl.select('.g-edge-weight').attr('x', geo.mx).attr('y', geo.my);
    });

    nodeLayer.selectAll('g.g-node')
      .attr('transform', function (d) {
        return 'translate(' + (d.x || 0).toFixed(1) + ',' + (d.y || 0).toFixed(1) + ')';
      });
  }

  function makeNodeDrag() {
    var dragStartX = 0, dragStartY = 0, moved = false;

    return d3.drag()
      .on('start', function (event, d) {
        closePopovers();
        cancelLayoutAnim();
        if (fitTimer) { clearTimeout(fitTimer); fitTimer = null; }
        dragStartX = event.x;
        dragStartY = event.y;
        moved = false;

        if (event.sourceEvent && event.sourceEvent.shiftKey) {
          shiftDragSource = d;
          drawTempLine(d.x, d.y, d.x, d.y);
          return;
        }
        shiftDragSource = null;

        if (state.mode === 'connect') return;
        if (state.layout === 'force' && !event.active && simulation) {
          simulation.alphaTarget(0.25).restart();
        }
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', function (event, d) {
        if (Math.hypot(event.x - dragStartX, event.y - dragStartY) > 4) moved = true;

        if (shiftDragSource) {
          drawTempLine(shiftDragSource.x, shiftDragSource.y, event.x, event.y);
          return;
        }
        if (state.mode === 'connect') return;
        d.fx = event.x;
        d.fy = event.y;
        d.x = event.x;
        d.y = event.y;
        if (state.layout !== 'force') updatePositions();
      })
      .on('end', function (event, d) {
        if (shiftDragSource) {
          tempLayer.selectAll('*').remove();
          var targetNode = findNodeAt(event.x, event.y, shiftDragSource.id);
          if (targetNode) connectNodes(shiftDragSource.id, targetNode.id);
          shiftDragSource = null;
          return;
        }

        if (state.mode === 'connect') {
          handleConnectClick(d);
          return;
        }

        if (state.layout === 'force' && !event.active && simulation) {
          simulation.alphaTarget(0);
        }
        if (state.layout === 'force') {
          d.fx = null;
          d.fy = null;
        }

        if (moved) {
          saveCurrentWorkspace();
        } else {
          state.selectedNodeId = state.selectedNodeId === d.id ? null : d.id;
          state.selectedEdgeId = null;
          syncVisualStates();
          renderDock();
          renderDrawerTable();
        }
      });
  }

  function findNodeAt(x, y, excludeId) {
    for (var i = 0; i < simNodes.length; i++) {
      var n = simNodes[i];
      if (n.id === excludeId) continue;
      if (Math.hypot((n.x || 0) - x, (n.y || 0) - y) <= nodeRadius(n) + 14) return n;
    }
    return null;
  }

  function handleConnectClick(node) {
    if (!state.connectSourceId) {
      state.connectSourceId = node.id;
      state.selectedNodeId = node.id;
      syncVisualStates();
      renderDock();
      return;
    }
    if (state.connectSourceId === node.id) {
      state.connectSourceId = null;
      tempLayer.selectAll('*').remove();
      syncVisualStates();
      renderDock();
      return;
    }
    connectNodes(state.connectSourceId, node.id);
    state.connectSourceId = null;
    tempLayer.selectAll('*').remove();
    syncVisualStates();
  }

  function connectNodes(srcId, tgtId) {
    if (srcId === tgtId) return;
    var g = state.graph;
    var existing = g.edges.find(function (e) {
      var s = IO.endpointId(e.source);
      var t = IO.endpointId(e.target);
      return g.directed
        ? (s === srcId && t === tgtId)
        : ((s === srcId && t === tgtId) || (s === tgtId && t === srcId));
    });

    if (existing) {
      existing.weight = Math.round(((Number(existing.weight) || 1) + 1) * 100) / 100;
      state.selectedEdgeId = existing.id;
      state.selectedNodeId = null;
      showToast(tr('toastWeightUp') + ' (' + existing.weight + ')');
    } else {
      var newEdge = {
        id: 'e' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        source: srcId,
        target: tgtId,
        weight: 1,
        label: ''
      };
      g.edges.push(newEdge);
      state.selectedEdgeId = newEdge.id;
      state.selectedNodeId = null;
    }
    rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
  }

  /* ------------------------------------------------------------------------
     Last used style: a new point takes the color (and, in the same graph, the group)
     that was last chosen for a point, so students can add many points of one group in a row.
     The color is kept in this browser; the group only applies to the graph it came from.
     ------------------------------------------------------------------------ */
  function currentGraphKey() {
    return state.userGraphId ? ('user:' + state.userGraphId) : ('preset:' + (state.presetId || ''));
  }

  function loadLastStyle() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(LAST_STYLE_KEY);
      var o = raw ? JSON.parse(raw) : null;
      if (!o || !/^#[0-9a-f]{6}$/i.test(String(o.color))) return null;
      return { color: String(o.color).toLowerCase(), group: String(o.group || ''), graph: String(o.graph || '') };
    } catch (_) {
      return null;
    }
  }

  var lastStyle = loadLastStyle();

  function rememberNodeStyle(node) {
    if (!node || !node.color) return;
    lastStyle = { color: String(node.color).toLowerCase(), group: String(node.group || ''), graph: currentGraphKey() };
    try { if (global.localStorage) global.localStorage.setItem(LAST_STYLE_KEY, JSON.stringify(lastStyle)); } catch (_) { /* ignore */ }
  }

  function addNodeAt(x, y, labelOverride) {
    var g = state.graph;
    var num = g.nodes.length + 1;
    var id = 'n' + Date.now().toString(36).slice(-4) + num;
    var label = labelOverride || ('Node ' + num);
    var color = IO.AUTO_PALETTE[g.nodes.length % IO.AUTO_PALETTE.length].hex;
    var group = '';
    if (lastStyle) {
      color = lastStyle.color;
      if (lastStyle.graph === currentGraphKey()) group = lastStyle.group;
    }
    g.nodes.push({ id: id, label: label, group: group, color: color, x: x, y: y, muted: false });
    state.enteringNodeIds.add(id);
    state.selectedNodeId = id;
    state.selectedEdgeId = null;
    rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
  }

  function syncVisualStates() {
    var nodeIds = new Set(simNodes.map(function (n) { return n.id; }));
    var edgeIds = new Set(simLinks.map(function (e) { return e.id; }));
    if (state.hoveredNodeId && !nodeIds.has(state.hoveredNodeId)) state.hoveredNodeId = null;
    if (state.selectedNodeId && !nodeIds.has(state.selectedNodeId)) state.selectedNodeId = null;
    if (state.connectSourceId && !nodeIds.has(state.connectSourceId)) {
      state.connectSourceId = null;
      if (tempLayer) tempLayer.selectAll('*').remove();
    }
    if (state.selectedEdgeId && !edgeIds.has(state.selectedEdgeId)) state.selectedEdgeId = null;

    var focusId = state.hoveredNodeId || state.selectedNodeId;
    var neighborIds = new Set();
    if (focusId) {
      neighborIds.add(focusId);
      simLinks.forEach(function (e) {
        if (e.source.muted || e.target.muted) return;
        if (e.source.id === focusId) neighborIds.add(e.target.id);
        if (e.target.id === focusId) neighborIds.add(e.source.id);
      });
    }

    nodeLayer.selectAll('g.g-node')
      .classed('is-selected', function (d) { return d.id === state.selectedNodeId; })
      .classed('is-connect-src', function (d) { return d.id === state.connectSourceId; })
      .classed('is-muted', function (d) { return Boolean(d.muted); })
      .classed('is-dim', function (d) {
        if (!focusId || state.selectedEdgeId) return false;
        return !neighborIds.has(d.id);
      });

    edgeLayer.selectAll('g.g-edge').each(function (d) {
      var isMuted = Boolean(d.source.muted || d.target.muted);
      var isSel = d.id === state.selectedEdgeId;
      var isHi = Boolean(focusId && !isMuted && (d.source.id === focusId || d.target.id === focusId));
      var isDim = Boolean(focusId && !isHi && !isSel);

      var gEl = d3.select(this);
      gEl.classed('is-muted', isMuted)
         .classed('is-selected', isSel)
         .classed('is-highlight', isHi)
         .classed('is-dim', isDim);
    });
  }

  function applyLayout(nextLayout) {
    state.layout = nextLayout;
    document.querySelectorAll('[data-layout]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-layout') === nextLayout);
    });

    cancelLayoutAnim();

    if (nextLayout === 'force') {
      simNodes.forEach(function (n) { n.fx = null; n.fy = null; });
      if (simulation) simulation.alpha(0.75).restart();
      return;
    }

    if (simulation) simulation.stop();
    var sz = getCanvasSize();
    var nCount = simNodes.length;
    if (!nCount) return;

    var animNodes = simNodes.slice();
    var starts = animNodes.map(function (n) { return { x: n.x || sz.cx, y: n.y || sz.cy }; });
    var targets = [];

    if (nextLayout === 'circle') {
      var rad = Math.min(sz.usableW, sz.usableH) * 0.36;
      animNodes.forEach(function (_, i) {
        var a = -Math.PI / 2 + (i / nCount) * Math.PI * 2;
        targets.push({ x: sz.cx + Math.cos(a) * rad, y: sz.cy + Math.sin(a) * rad });
      });
    } else {
      var cols = Math.ceil(Math.sqrt(nCount * 1.35));
      var rows = Math.ceil(nCount / cols);
      var stepX = Math.min(165, sz.usableW / Math.max(1, cols));
      var stepY = Math.min(130, sz.usableH / Math.max(1, rows));
      var startX = sz.cx - ((cols - 1) * stepX) / 2;
      var startY = sz.cy - ((rows - 1) * stepY) / 2;
      animNodes.forEach(function (_, i) {
        targets.push({
          x: startX + (i % cols) * stepX,
          y: startY + Math.floor(i / cols) * stepY
        });
      });
    }

    var t0 = performance.now();
    var dur = 520;
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    function step(now) {
      if (animNodes.length !== simNodes.length) {
        layoutAnimFrame = null;
        return;
      }
      var p = Math.min(1, (now - t0) / dur);
      var k = easeOutCubic(p);
      for (var i = 0; i < animNodes.length; i++) {
        animNodes[i].x = starts[i].x + (targets[i].x - starts[i].x) * k;
        animNodes[i].y = starts[i].y + (targets[i].y - starts[i].y) * k;
        animNodes[i].fx = animNodes[i].x;
        animNodes[i].fy = animNodes[i].y;
      }
      updatePositions();
      if (p < 1) {
        layoutAnimFrame = requestAnimationFrame(step);
      } else {
        layoutAnimFrame = null;
        fitToView();
        saveCurrentWorkspace();
      }
    }
    layoutAnimFrame = requestAnimationFrame(step);
  }

  function fitToView() {
    if (!simNodes.length) {
      svg.transition().duration(360).call(zoomBehavior.transform, d3.zoomIdentity);
      return;
    }
    var sz = getCanvasSize();
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    simNodes.forEach(function (n) {
      var r = nodeRadius(n) + 36;
      if (n.x - r < minX) minX = n.x - r;
      if (n.x + r > maxX) maxX = n.x + r;
      if (n.y - r < minY) minY = n.y - r;
      if (n.y + r > maxY) maxY = n.y + r;
    });
    var bw = Math.max(120, maxX - minX);
    var bh = Math.max(120, maxY - minY);
    var scale = Math.min(1.28, Math.min(sz.usableW / bw, sz.usableH / bh) * 0.9);
    var tx = sz.cx - ((minX + maxX) / 2) * scale;
    var ty = sz.cy - ((minY + maxY) / 2) * scale;
    svg.transition().duration(420).ease(d3.easeCubicOut)
      .call(zoomBehavior.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
  }

  /* ========================================================================
     UI Renderers: Preset Pill, Stats, Contextual Selection Dock, Data Sheet
     ======================================================================== */

  function renderPresetMenu() {
    if (state.graph) {
      presetPillTitle.textContent = pickBi(state.graph.title);
    }

    var userSection = '';
    if (state.userGraphs.length > 0) {
      var userRows = state.userGraphs.map(function (w) {
        var act = w.id === state.userGraphId ? ' is-active' : '';
        var nLen = (w.graph && w.graph.nodes ? w.graph.nodes.length : 0);
        var eLen = (w.graph && w.graph.edges ? w.graph.edges.length : 0);
        var meta = state.lang === 'ja' ? (nLen + '点 · ' + eLen + '線') : (nLen + 'n · ' + eLen + 'e');
        return (
          '<div class="pm-user-row">' +
            '<button type="button" class="pm-item' + act + '" data-uid="' + escAttr(w.id) + '" role="option">' +
              '<span class="pm-item-left">' +
                '<span class="pm-saved-dot" aria-hidden="true"></span>' +
                '<span class="pm-item-title">' + escHtml(pickBi(w.graph.title) || tr('untitledPrefix')) + '</span>' +
              '</span>' +
              '<span class="pm-item-meta">' + escHtml(meta) + '</span>' +
            '</button>' +
            '<button type="button" class="pm-del-btn" data-del-uid="' + escAttr(w.id) + '" title="' + escAttr(tr('deleteGraph')) + '" aria-label="' + escAttr(tr('deleteGraph')) + '">✕</button>' +
          '</div>'
        );
      }).join('');
      userSection =
        '<div class="pm-sec-label">' + escHtml(tr('myGraphs')) + '</div>' +
        userRows +
        '<div class="pm-divider"></div>';
    }

    var sampleItems =
      '<div class="pm-sec-label">' + escHtml(tr('samples')) + '</div>' +
      Presets.SAMPLES.map(function (id) {
        var p = Presets.PRESETS[id];
        var act = (!state.userGraphId && id === state.presetId) ? ' is-active' : '';
        return '<button type="button" class="pm-item' + act + '" data-pid="' + id + '" role="option">' +
          '<span class="pm-item-title">' + escHtml(pickBi(p.title)) + '</span>' +
          '<span class="pm-item-meta">' + escHtml(pickBi(p.meta)) + '</span>' +
        '</button>';
      }).join('');

    var createCard =
      '<div class="pm-divider"></div>' +
      '<button type="button" class="pm-create-card" data-pid="blank" role="option">' +
        '<span class="pm-create-plus" aria-hidden="true">' +
          '<svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
            '<path d="M9 3.8 V14.2 M3.8 9 H14.2"/>' +
          '</svg>' +
        '</span>' +
        '<span class="pm-create-copy">' +
          '<span class="pm-create-title">' + escHtml(tr('createBlankTitle')) + '</span>' +
          '<span class="pm-create-sub">' + escHtml(tr('createBlankSub')) + '</span>' +
        '</span>' +
      '</button>';

    presetMenu.innerHTML = userSection + sampleItems + createCard;

    presetMenu.querySelectorAll('[data-uid]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        loadUserGraph(btn.getAttribute('data-uid'));
        togglePresetMenu(false);
      });
    });

    presetMenu.querySelectorAll('[data-del-uid]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        deleteUserGraph(btn.getAttribute('data-del-uid'));
      });
    });

    presetMenu.querySelectorAll('[data-pid]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-pid');
        togglePresetMenu(false);
        if (pid === 'blank') {
          createBlankUserGraph();
        } else {
          loadPreset(pid);
        }
      });
    });
  }

  function startRenameGraph() {
    if (!state.graph) return;
    togglePresetMenu(false);
    presetRenameInput.value = pickBi(state.graph.title);
    presetPillShell.classList.add('is-renaming');
    presetRenameInput.focus();
    presetRenameInput.select();
  }

  function commitRenameGraph(save) {
    if (!presetPillShell.classList.contains('is-renaming')) return;
    presetPillShell.classList.remove('is-renaming');
    if (save && state.graph) {
      var nextName = presetRenameInput.value.trim();
      var prevName = pickBi(state.graph.title);
      if (nextName && nextName !== prevName) {
        state.graph.title = { ja: nextName, en: nextName };
        presetPillTitle.textContent = nextName;
        saveCurrentWorkspace({ forkSample: true, keepTitle: true, immediate: true });
        showToast(tr('toastRenamed'));
      }
    }
  }

  function togglePresetMenu(force) {
    state.presetMenuOpen = force != null ? Boolean(force) : !state.presetMenuOpen;
    presetMenu.classList.toggle('is-open', state.presetMenuOpen);
    presetMenu.setAttribute('aria-hidden', state.presetMenuOpen ? 'false' : 'true');
    presetMenu.inert = !state.presetMenuOpen;
    presetPillBtn.setAttribute('aria-expanded', state.presetMenuOpen ? 'true' : 'false');
    if (presetFloating) presetFloating.classList.toggle('is-menu-open', state.presetMenuOpen);
    if (state.presetMenuOpen) toggleSettings(false);
  }

  function toggleSettings(force) {
    state.settingsOpen = force != null ? Boolean(force) : !state.settingsOpen;
    settingsPopover.classList.toggle('is-open', state.settingsOpen);
    settingsPopover.setAttribute('aria-hidden', state.settingsOpen ? 'false' : 'true');
    settingsPopover.inert = !state.settingsOpen;
    btnSettings.classList.toggle('is-open', state.settingsOpen);
    btnSettings.setAttribute('aria-expanded', state.settingsOpen ? 'true' : 'false');
    if (appShell) appShell.classList.toggle('is-settings-open', state.settingsOpen);
    if (state.settingsOpen) togglePresetMenu(false);
  }

  function toggleDrawer(force) {
    state.drawerOpen = force != null ? Boolean(force) : !state.drawerOpen;
    dataDrawer.classList.toggle('is-open', state.drawerOpen);
    dataDrawer.setAttribute('aria-hidden', state.drawerOpen ? 'false' : 'true');
    dataDrawer.inert = !state.drawerOpen;
    btnTableToggle.classList.toggle('is-on', state.drawerOpen);
    btnTableToggle.setAttribute('aria-expanded', state.drawerOpen ? 'true' : 'false');
    if (rightRail) rightRail.classList.toggle('is-shifted', state.drawerOpen);
    if (appShell) appShell.classList.toggle('is-drawer-open', state.drawerOpen);
    if (state.drawerOpen) renderDrawerTable();
  }

  function closePopovers() {
    togglePresetMenu(false);
    toggleSettings(false);
    closeColorPopover();
  }

  function updateMetricsUI() {
    if (!state.graph) return;
    var m = state.metrics || { nodeCount: 0, edgeCount: 0, density: 0, components: 0 };
    var summary = tr('statFmt')(m);
    spStats.textContent = summary;
    ddStats.textContent = summary;
    railCount.textContent = String(state.graph.nodes.length);
    cntNodes.textContent = String(state.graph.nodes.length);
    cntEdges.textContent = String(state.graph.edges.length);

    document.querySelectorAll('[data-dir]').forEach(function (btn) {
      var wantDir = btn.getAttribute('data-dir') === 'directed';
      btn.classList.toggle('is-active', wantDir === Boolean(state.graph.directed));
    });
    legendLineGlyph.textContent = state.graph.directed ? '→' : '—';
  }

  function stepWeight(edge, delta) {
    var cur = Number(edge.weight) || 1;
    var next = Math.round((cur + delta) * 100) / 100;
    if (delta < 0) {
      if (cur <= 1) next = Math.max(0.1, Math.round((cur - 0.1) * 100) / 100);
      else next = Math.max(1, next);
    } else {
      next = Math.max(1, next);
    }
    edge.weight = next;
  }

  /* ---------- Color popover: 12 base colors + "My colors" kept in localStorage ---------- */
  var colorPop = null;
  var colorPopAnchor = null;
  var COLOR_NAMES_JA = { red: '赤', orange: 'オレンジ', yellow: '黄', lime: '黄緑', green: '緑', cyan: '水色',
    blue: '青', purple: '紫', magenta: 'ピンク', brown: '茶', black: '黒', white: '白' };

  function loadCustomColors() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(CUSTOM_COLORS_KEY);
      var list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) return [];
      return list.map(function (c) { return String(c).toLowerCase(); })
        .filter(function (c) { return /^#[0-9a-f]{6}$/.test(c); })
        .slice(0, CUSTOM_COLORS_MAX);
    } catch (_) {
      return [];
    }
  }

  function saveCustomColors(list) {
    try {
      if (global.localStorage) global.localStorage.setItem(CUSTOM_COLORS_KEY, JSON.stringify(list.slice(0, CUSTOM_COLORS_MAX)));
    } catch (_) { /* ignore: colors still apply to the node itself */ }
  }

  function addCustomColor(hex) {
    var c = String(hex).toLowerCase();
    var list = loadCustomColors().filter(function (x) { return x !== c; });
    list.unshift(c);
    saveCustomColors(list);
  }

  function removeCustomColor(hex) {
    var c = String(hex).toLowerCase();
    saveCustomColors(loadCustomColors().filter(function (x) { return x !== c; }));
  }

  function closeColorPopover() {
    if (!colorPop) return;
    var hadFocus = colorPop.contains(document.activeElement);
    colorPop.remove();
    colorPop = null;
    if (hadFocus && colorPopAnchor && document.body.contains(colorPopAnchor)) colorPopAnchor.focus();
    colorPopAnchor = null;
  }

  function openColorPopover(anchor, currentColor, onPick) {
    if (colorPop && colorPopAnchor === anchor) { closeColorPopover(); return; }
    closeColorPopover();
    var cur = String(currentColor || '').toLowerCase();

    function swatchBtn(hex, label, cls) {
      var act = hex.toLowerCase() === cur;
      return '<button type="button" class="' + cls + (act ? ' is-active' : '') + '" data-pick="' + hex + '" style="background:' + hex + '" aria-label="' + escAttr(label) + '" aria-pressed="' + act + '"></button>';
    }

    function render() {
      var mine = loadCustomColors();
      colorPop.innerHTML =
        '<div class="cp-label">' + escHtml(tr('colorBase')) + '</div>' +
        '<div class="cp-grid">' + IO.PALETTE.map(function (p) { return swatchBtn(p.hex, state.lang === 'ja' ? (COLOR_NAMES_JA[p.key] || p.key) : p.key, 'cp-sw'); }).join('') + '</div>' +
        '<div class="cp-sep"></div>' +
        '<div class="cp-label">' + escHtml(tr('colorMine')) + '</div>' +
        '<div class="cp-mine">' +
          mine.map(function (hex) {
            return '<span class="cp-mine-item">' + swatchBtn(hex, hex, 'cp-sw') +
              '<button type="button" class="cp-x" data-remove="' + hex + '" aria-label="' + escAttr(tr('colorRemove') + ' ' + hex) + '" title="' + escAttr(tr('colorRemove')) + '">×</button></span>';
          }).join('') +
          '<label class="cp-new">' + escHtml(tr('colorNew')) +
            '<input type="color" class="cp-native" value="' + (/^#[0-9a-f]{6}$/.test(cur) ? cur : '#2b62a0') + '" aria-label="' + escAttr(tr('colorNew')) + '">' +
          '</label>' +
        '</div>' +
        '<div class="cp-hint">' + escHtml(tr('colorMineHint')) + '</div>';

      colorPop.querySelectorAll('[data-pick]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var hex = btn.getAttribute('data-pick');
          closeColorPopover();
          onPick(hex);
        });
      });
      colorPop.querySelectorAll('[data-remove]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          removeCustomColor(btn.getAttribute('data-remove'));
          render();
          place();
        });
      });
      colorPop.querySelector('.cp-native').addEventListener('change', function (e) {
        var hex = String(e.target.value || '').toLowerCase();
        if (!/^#[0-9a-f]{6}$/.test(hex)) return;
        addCustomColor(hex);
        closeColorPopover();
        onPick(hex);
      });
    }

    function place() {
      var r = anchor.getBoundingClientRect();
      var w = colorPop.offsetWidth;
      var h = colorPop.offsetHeight;
      var vw = document.documentElement.clientWidth;
      var left = Math.max(8, Math.min(vw - w - 8, r.left + r.width / 2 - w / 2));
      var top = r.top - h - 10;
      if (top < 8) top = Math.min(window.innerHeight - h - 8, r.bottom + 10);
      colorPop.style.left = Math.round(left) + 'px';
      colorPop.style.top = Math.round(Math.max(8, top)) + 'px';
    }

    colorPop = document.createElement('div');
    colorPop.className = 'color-pop';
    colorPop.setAttribute('role', 'dialog');
    colorPop.setAttribute('aria-label', tr('changeColor'));
    colorPop.tabIndex = -1;
    colorPopAnchor = anchor;
    document.body.appendChild(colorPop);
    render();
    place();
    /* Focus the current color if it is listed; otherwise the panel itself, so no other swatch looks selected */
    (colorPop.querySelector('.cp-sw.is-active') || colorPop).focus({ preventScroll: true });
  }

  function renderDock() {
    if (!state.graph) return;
    if (state.selectedNodeId) {
      var node = state.graph.nodes.find(function (n) { return n.id === state.selectedNodeId; });
      if (node) {
        var m = (state.metrics && state.metrics.byId.get(String(node.id))) || { degree: 0, inDegree: 0, outDegree: 0, betweenness: 0 };
        var nodeCol = IO.sanitizeColor(node.color, '#2b62a0');
        var colorChip = '<button type="button" id="dock-color" class="color-chip" aria-haspopup="dialog" aria-label="' + escAttr(tr('changeColor')) + '" title="' + escAttr(tr('changeColor')) + '">' +
          '<i style="background:' + escAttr(nodeCol) + '"></i>' +
          '<svg viewBox="0 0 10 6" width="9" height="6" aria-hidden="true"><path d="M1 1 L5 5 L9 1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>';

        var statText = state.graph.directed
          ? (tr('inShort') + ':' + m.inDegree + ' ' + tr('outShort') + ':' + m.outDegree + ' ' + tr('betShort') + ':' + m.betweenness.toFixed(1).replace(/\.0$/, ''))
          : (tr('degShort') + ':' + m.degree + ' ' + tr('betShort') + ':' + m.betweenness.toFixed(1).replace(/\.0$/, ''));

        selectionDock.innerHTML =
          '<div class="dock-inner">' +
            '<input id="dock-node-label" class="dock-input" value="' + escAttr(node.label) + '" placeholder="' + escAttr(tr('labelPlaceholder')) + '">' +
            '<input id="dock-node-group" class="dock-input is-sm" value="' + escAttr(node.group || '') + '" placeholder="' + escAttr(tr('groupPlaceholder')) + '">' +
            colorChip +
            '<span class="dock-stat">' + statText + '</span>' +
            '<button type="button" id="dock-mute" class="dock-btn' + (node.muted ? ' is-mute-on' : '') + '">' + (node.muted ? '↺ ' + tr('unmute') : '◌ ' + tr('mute')) + '</button>' +
            '<button type="button" id="dock-del-node" class="dock-btn is-danger">' + tr('delete') + '</button>' +
          '</div>';

        var dockLblInp = document.getElementById('dock-node-label');
        var prevNodeLabel = node.label;
        dockLblInp.addEventListener('input', function (e) {
          node.label = e.target.value;
          var display = node.label || node.id;
          nodeLayer.selectAll('g.g-node').filter(function (d) { return d.id === node.id; }).select('.g-node-label').text(display);
          var rowInp = ddBody.querySelector('[data-edit-label="' + CSS.escape(node.id) + '"]');
          if (rowInp && document.activeElement !== rowInp) rowInp.value = node.label;
          saveCurrentWorkspace({ forkSample: true });
        });
        dockLblInp.addEventListener('blur', function () {
          if (!node.label || !node.label.trim()) {
            node.label = prevNodeLabel || node.id;
            dockLblInp.value = node.label;
            nodeLayer.selectAll('g.g-node').filter(function (d) { return d.id === node.id; }).select('.g-node-label').text(node.label);
            renderDrawerTable();
          } else {
            prevNodeLabel = node.label;
          }
        });

        document.getElementById('dock-node-group').addEventListener('input', function (e) {
          node.group = e.target.value;
          var rowGrp = ddBody.querySelector('[data-edit-group="' + CSS.escape(node.id) + '"]');
          if (rowGrp && document.activeElement !== rowGrp) rowGrp.value = node.group;
          saveCurrentWorkspace({ forkSample: true });
          rememberNodeStyle(node);
        });
        document.getElementById('dock-color').addEventListener('click', function (e) {
          e.stopPropagation();
          openColorPopover(e.currentTarget, node.color, function (hex) {
            node.color = hex;
            rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
            rememberNodeStyle(node);
          });
        });
        document.getElementById('dock-mute').addEventListener('click', function () {
          node.muted = !node.muted;
          if (!node.muted) showToast(tr('toastUnmuted'));
          else showToast((node.label || node.id) + ' — ' + tr('toastMuted'));
          rebuildGraphRender({ preservePositions: true, checkSplit: node.muted, save: true, forkSample: true });
        });
        document.getElementById('dock-del-node').addEventListener('click', function () {
          deleteNode(node.id);
        });
        return;
      }
    }

    if (state.selectedEdgeId) {
      var edge = state.graph.edges.find(function (e) { return e.id === state.selectedEdgeId; });
      if (edge) {
        var sLabel = (edge.source && typeof edge.source === 'object' ? (edge.source.label || edge.source.id) : edge.source);
        var tLabel = (edge.target && typeof edge.target === 'object' ? (edge.target.label || edge.target.id) : edge.target);
        var arrow = state.graph.directed ? ' → ' : ' — ';
        selectionDock.innerHTML =
          '<div class="dock-inner">' +
            '<span class="dock-stat">' + escHtml(String(sLabel) + arrow + String(tLabel)) + '</span>' +
            '<span class="sp-label">' + tr('weight') + '</span>' +
            '<div class="stepper"><button type="button" id="dock-w-dec">−</button><span>' + escHtml(edge.weight || 1) + '</span><button type="button" id="dock-w-inc">＋</button></div>' +
            '<input id="dock-edge-label" class="dock-input is-sm" value="' + escAttr(edge.label || '') + '" placeholder="' + escAttr(tr('edgeLabelPlaceholder')) + '">' +
            (state.graph.directed ? '<button type="button" id="dock-flip" class="dock-btn">⇄ ' + tr('reverse') + '</button>' : '') +
            '<button type="button" id="dock-del-edge" class="dock-btn is-danger">' + tr('delete') + '</button>' +
          '</div>';

        document.getElementById('dock-w-dec').addEventListener('click', function () {
          stepWeight(edge, -1);
          rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
        });
        document.getElementById('dock-w-inc').addEventListener('click', function () {
          stepWeight(edge, 1);
          rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
        });
        document.getElementById('dock-edge-label').addEventListener('input', function (e) {
          edge.label = e.target.value;
          updateSingleEdgeLabel(edge);
          saveCurrentWorkspace({ forkSample: true });
        });
        var flipBtn = document.getElementById('dock-flip');
        if (flipBtn) {
          flipBtn.addEventListener('click', function () {
            var sid = IO.endpointId(edge.source);
            var tid = IO.endpointId(edge.target);
            var dup = state.graph.edges.find(function (other) {
              return other.id !== edge.id && IO.endpointId(other.source) === tid && IO.endpointId(other.target) === sid;
            });
            if (dup) {
              dup.weight = Math.round(((Number(dup.weight) || 1) + (Number(edge.weight) || 1)) * 100) / 100;
              if (!dup.label && edge.label) dup.label = edge.label;
              state.graph.edges = state.graph.edges.filter(function (x) { return x.id !== edge.id; });
              state.selectedEdgeId = dup.id;
              showToast(tr('toastMergedEdge'));
            } else {
              var tmp = edge.source;
              edge.source = edge.target;
              edge.target = tmp;
            }
            rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
          });
        }
        document.getElementById('dock-del-edge').addEventListener('click', function () {
          deleteEdge(edge.id);
        });
        return;
      }
    }

    /* Zero clutter when nothing is selected */
    selectionDock.innerHTML = '';
  }

  function deleteNode(id) {
    var removedNode = state.graph.nodes.find(function (n) { return n.id === id; });
    var removedLabel = removedNode ? String(removedNode.label || removedNode.id) : '';
    state.graph.nodes = state.graph.nodes.filter(function (n) { return n.id !== id; });
    var removedEdgeIds = new Set();
    state.graph.edges = state.graph.edges.filter(function (e) {
      var s = IO.endpointId(e.source);
      var t = IO.endpointId(e.target);
      var keep = s !== id && t !== id;
      if (!keep) removedEdgeIds.add(e.id);
      return keep;
    });
    if (state.selectedNodeId === id) state.selectedNodeId = null;
    if (state.hoveredNodeId === id) state.hoveredNodeId = null;
    if (state.connectSourceId === id) {
      state.connectSourceId = null;
      if (tempLayer) tempLayer.selectAll('*').remove();
    }
    if (state.selectedEdgeId && removedEdgeIds.has(state.selectedEdgeId)) {
      state.selectedEdgeId = null;
    }
    rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
    historyFlush();
    showToast(tr('toastNodeDeleted') + (removedLabel ? '：' + removedLabel : ''), { actionLabel: tr('undo'), onAction: historyUndo });
  }

  function deleteEdge(id) {
    state.graph.edges = state.graph.edges.filter(function (e) { return e.id !== id; });
    if (state.selectedEdgeId === id) state.selectedEdgeId = null;
    rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
    historyFlush();
    showToast(tr('toastEdgeDeleted'), { actionLabel: tr('undo'), onAction: historyUndo });
  }

  /* ========================================================================
     Right Slide-Over Data Sheet (Clear Visual Row List)
     ======================================================================== */

  var ICO_EYE_OFF = '<svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 9s2.7-4.5 7-4.5S16 9 16 9s-2.7 4.5-7 4.5S2 9 2 9Z"/><circle cx="9" cy="9" r="2"/></svg>';
  var ICO_RESTORE = '<svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9a5 5 0 1 1 1.5 3.6M4 13V9.5H7.5"/></svg>';
  var ICO_DEL = '<svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5 L13 13 M13 5 L5 13"/></svg>';

  function renderDrawerTable() {
    if (!state.graph) return;
    document.querySelectorAll('.dd-tab').forEach(function (tab) {
      var act = tab.getAttribute('data-dtab') === state.drawerTab;
      tab.classList.toggle('is-active', act);
      tab.setAttribute('aria-selected', act ? 'true' : 'false');
    });

    btnQuickAdd.style.visibility = state.drawerTab === 'paste' ? 'hidden' : 'visible';

    if (state.drawerTab === 'nodes') {
      ddBody.innerHTML = state.graph.nodes.map(function (n) {
        var sel = n.id === state.selectedNodeId ? ' is-selected' : '';
        var mut = n.muted ? ' is-muted' : '';
        var safeCol = IO.sanitizeColor(n.color, '#2b62a0');
        return '<div class="row-item' + sel + mut + '" data-nid="' + escAttr(n.id) + '">' +
          '<button type="button" class="row-color-dot" data-cycle-color="' + escAttr(n.id) + '" style="background:' + escAttr(safeCol) + '" title="' + escAttr(tr('changeColor')) + '" aria-label="' + escAttr(tr('changeColor')) + '" aria-haspopup="dialog"></button>' +
          '<div class="row-fields">' +
            '<input class="row-input" data-edit-label="' + escAttr(n.id) + '" value="' + escAttr(n.label) + '">' +
            '<input class="row-input row-group" data-edit-group="' + escAttr(n.id) + '" value="' + escAttr(n.group || '') + '" placeholder="' + escAttr(tr('groupPlaceholder')) + '">' +
          '</div>' +
          '<div class="row-actions">' +
            '<button type="button" class="row-act-btn' + (n.muted ? ' is-mute-on' : '') + '" data-toggle-mute="' + escAttr(n.id) + '" title="' + escAttr(n.muted ? tr('unmute') : tr('mute')) + '">' + (n.muted ? ICO_RESTORE : ICO_EYE_OFF) + '</button>' +
            '<button type="button" class="row-act-btn is-del" data-del-node="' + escAttr(n.id) + '" title="' + escAttr(tr('delete')) + '">' + ICO_DEL + '</button>' +
          '</div>' +
        '</div>';
      }).join('');

      ddBody.querySelectorAll('[data-nid]').forEach(function (rowEl) {
        rowEl.addEventListener('click', function (e) {
          if (e.target.tagName === 'INPUT' || e.target.closest('button')) return;
          state.selectedNodeId = rowEl.getAttribute('data-nid');
          state.selectedEdgeId = null;
          syncVisualStates();
          renderDock();
          renderDrawerTable();
        });
      });

      ddBody.querySelectorAll('[data-cycle-color]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var id = btn.getAttribute('data-cycle-color');
          var n = state.graph.nodes.find(function (x) { return x.id === id; });
          if (!n) return;
          openColorPopover(btn, n.color, function (hex) {
            n.color = hex;
            rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
            rememberNodeStyle(n);
          });
        });
      });

      ddBody.querySelectorAll('[data-edit-label]').forEach(function (inp) {
        var origLabel = inp.value;
        inp.addEventListener('input', function () {
          var id = inp.getAttribute('data-edit-label');
          var n = state.graph.nodes.find(function (x) { return x.id === id; });
          if (n) {
            n.label = inp.value;
            var display = n.label || n.id;
            nodeLayer.selectAll('g.g-node').filter(function (d) { return d.id === id; }).select('.g-node-label').text(display);
            if (state.selectedNodeId === id) {
              var dockInp = document.getElementById('dock-node-label');
              if (dockInp && document.activeElement !== dockInp) dockInp.value = n.label;
            }
            saveCurrentWorkspace({ forkSample: true });
          }
        });
        inp.addEventListener('blur', function () {
          var id = inp.getAttribute('data-edit-label');
          var n = state.graph.nodes.find(function (x) { return x.id === id; });
          if (n && (!n.label || !n.label.trim())) {
            n.label = origLabel || n.id;
            inp.value = n.label;
            nodeLayer.selectAll('g.g-node').filter(function (d) { return d.id === id; }).select('.g-node-label').text(n.label);
            if (state.selectedNodeId === id) {
              var dockInp = document.getElementById('dock-node-label');
              if (dockInp) dockInp.value = n.label;
            }
          } else if (n) {
            origLabel = n.label;
          }
        });
      });

      ddBody.querySelectorAll('[data-edit-group]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var id = inp.getAttribute('data-edit-group');
          var n = state.graph.nodes.find(function (x) { return x.id === id; });
          if (n) {
            n.group = inp.value;
            if (state.selectedNodeId === id) {
              var dockGrp = document.getElementById('dock-node-group');
              if (dockGrp && document.activeElement !== dockGrp) dockGrp.value = n.group;
            }
            saveCurrentWorkspace({ forkSample: true });
            rememberNodeStyle(n);
          }
        });
      });

      ddBody.querySelectorAll('[data-toggle-mute]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var id = btn.getAttribute('data-toggle-mute');
          var n = state.graph.nodes.find(function (x) { return x.id === id; });
          if (n) {
            n.muted = !n.muted;
            if (!n.muted) showToast(tr('toastUnmuted'));
            else showToast((n.label || n.id) + ' — ' + tr('toastMuted'));
            rebuildGraphRender({ preservePositions: true, checkSplit: n.muted, save: true, forkSample: true });
          }
        });
      });

      ddBody.querySelectorAll('[data-del-node]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          deleteNode(btn.getAttribute('data-del-node'));
        });
      });
      return;
    }

    if (state.drawerTab === 'edges') {
      var nodeMap = new Map(state.graph.nodes.map(function (n) { return [n.id, n.label || n.id]; }));
      var arrow = state.graph.directed ? '→' : '—';
      ddBody.innerHTML = state.graph.edges.map(function (e) {
        var sid = IO.endpointId(e.source);
        var tid = IO.endpointId(e.target);
        var sName = nodeMap.get(sid) || sid;
        var tName = nodeMap.get(tid) || tid;
        var sel = e.id === state.selectedEdgeId ? ' is-selected' : '';
        return '<div class="row-item' + sel + '" data-eid="' + escAttr(e.id) + '">' +
          '<div class="row-edge-pair" title="' + escAttr(sName + ' ' + arrow + ' ' + tName) + '">' +
            '<span class="row-edge-node">' + escHtml(sName) + '</span>' +
            '<span class="row-edge-arrow">' + arrow + '</span>' +
            '<span class="row-edge-node">' + escHtml(tName) + '</span>' +
          '</div>' +
          '<div class="mini-stepper">' +
            '<button type="button" data-w-dec="' + escAttr(e.id) + '">−</button>' +
            '<span>' + escHtml(e.weight || 1) + '</span>' +
            '<button type="button" data-w-inc="' + escAttr(e.id) + '">＋</button>' +
          '</div>' +
          '<button type="button" class="row-act-btn is-del" data-del-edge="' + escAttr(e.id) + '" title="' + escAttr(tr('delete')) + '">' + ICO_DEL + '</button>' +
        '</div>';
      }).join('');

      ddBody.querySelectorAll('[data-eid]').forEach(function (rowEl) {
        rowEl.addEventListener('click', function (e) {
          if (e.target.closest('button')) return;
          state.selectedEdgeId = rowEl.getAttribute('data-eid');
          state.selectedNodeId = null;
          syncVisualStates();
          renderDock();
          renderDrawerTable();
        });
      });

      ddBody.querySelectorAll('[data-w-dec]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var edge = state.graph.edges.find(function (x) { return x.id === btn.getAttribute('data-w-dec'); });
          if (edge) {
            stepWeight(edge, -1);
            rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
          }
        });
      });

      ddBody.querySelectorAll('[data-w-inc]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var edge = state.graph.edges.find(function (x) { return x.id === btn.getAttribute('data-w-inc'); });
          if (edge) {
            stepWeight(edge, 1);
            rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
          }
        });
      });

      ddBody.querySelectorAll('[data-del-edge]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          deleteEdge(btn.getAttribute('data-del-edge'));
        });
      });
      return;
    }

    function quotePairName(name) {
      var s = String(name == null ? '' : name);
      return /[,、，\t"→]|->/.test(s) ? ('"' + s.replace(/"/g, '""') + '"') : s;
    }

    var pairLines = state.graph.edges.map(function (e) {
      var s = (e.source && typeof e.source === 'object' ? (e.source.label || e.source.id) : e.source);
      var t = (e.target && typeof e.target === 'object' ? (e.target.label || e.target.id) : e.target);
      var base = quotePairName(s) + ', ' + quotePairName(t);
      if (e.weight && e.weight !== 1) base += ', ' + e.weight;
      if (e.label) base += ', ' + quotePairName(e.label);
      return base;
    });
    var connectedIds = new Set();
    state.graph.edges.forEach(function (e) {
      connectedIds.add(IO.endpointId(e.source));
      connectedIds.add(IO.endpointId(e.target));
    });
    state.graph.nodes.forEach(function (n) {
      if (!connectedIds.has(n.id)) pairLines.unshift(quotePairName(n.label || n.id));
    });

    ddBody.innerHTML =
      '<div class="paste-wrap">' +
        '<div class="paste-help">' + escHtml(tr('pasteHelp')) + '</div>' +
        '<textarea id="paste-area" class="paste-area" spellcheck="false">' + escHtml(pairLines.join('\n')) + '</textarea>' +
        '<button type="button" id="paste-apply" class="paste-apply">' + escHtml(tr('pasteApply')) + '</button>' +
      '</div>';

    document.getElementById('paste-apply').addEventListener('click', function () {
      var txt = document.getElementById('paste-area').value;
      var prevByLabel = new Map();
      state.graph.nodes.forEach(function (n) {
        prevByLabel.set(n.label || n.id, n);
      });
      var parsed = IO.parsePairList(txt, state.graph.directed);
      /* Carry over visual styling & coordinates for nodes with matching labels */
      var reusedAnyPos = false;
      parsed.nodes.forEach(function (n) {
        var old = prevByLabel.get(n.label);
        if (old) {
          n.group = old.group || '';
          n.color = old.color || n.color;
          n.muted = Boolean(old.muted);
          if (IO.isNum(old.x) && IO.isNum(old.y)) {
            n.x = old.x;
            n.y = old.y;
            reusedAnyPos = true;
          }
        }
      });
      parsed.title = state.graph.title;
      parsed.legend = state.graph.legend;
      state.graph = parsed;
      resetTransientSelection();
      if (state.layout !== 'force' && !reusedAnyPos) {
        state.layout = 'force';
        document.querySelectorAll('[data-layout]').forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-layout') === 'force');
        });
      }
      rebuildGraphRender({ preservePositions: reusedAnyPos, fit: true, save: true, forkSample: true });
      showToast(tr('toastPasteDone'));
    });
  }

  /* ========================================================================
     Upload / Download Modals & PNG/SVG Export (with Legend)
     ======================================================================== */

  var modalReturnFocus = null;

  function openModal(title, html) {
    closePopovers();
    var wasOpen = modalBackdrop.classList.contains('is-open');
    if (!wasOpen) modalReturnFocus = document.activeElement;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.inert = false;
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    /* Keep keyboard focus inside the window: the page behind cannot be reached while it is open */
    var shell = document.getElementById('app');
    if (shell) shell.inert = true;
    var closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    modalBackdrop.inert = true;
    modalBody.innerHTML = '';
    var shell = document.getElementById('app');
    if (shell) shell.inert = false;
    if (modalReturnFocus && document.body.contains(modalReturnFocus) && modalReturnFocus.focus) {
      modalReturnFocus.focus({ preventScroll: true });
    }
    modalReturnFocus = null;
  }

  var PARSE_ERRORS_JA = {
    'Empty input': 'ファイルが空です',
    'Empty CSV': 'CSV が空です',
    'HTML files are not supported': 'HTML ファイルは読み込めません',
    'No valid network data found': '点と線のデータが見つかりません',
    'Unrecognized file format (expected node/edge pairs)': '形式が分かりません（点と線のペアが必要です）',
    'CSV contains no valid node rows': 'CSV に点の行がありません',
    'CSV contains no valid edge rows': 'CSV に線の行がありません（1行目は source, target にしてください）',
    'Unrecognized JSON graph format': 'この JSON の形式には対応していません',
    'Invalid GEXF XML': 'GEXF の書式が壊れています',
    'Invalid GraphML XML': 'GraphML の書式が壊れています'
  };

  function parseErrorText(err) {
    var msg = String((err && err.message) || err || '');
    if (state.lang !== 'ja') return msg;
    if (PARSE_ERRORS_JA[msg]) return PARSE_ERRORS_JA[msg];
    if (err && err.name === 'SyntaxError') return 'JSON の書式が壊れています';
    return msg;
  }

  /* File names like "5人メンション_20261218-1430.gexf", so several downloads stay tellable apart */
  function downloadName(suffix) {
    var title = state.graph ? pickBi(state.graph.title) : '';
    var base = String(title || 'network')
      .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '')
      .replace(/\s+/g, '-')
      .replace(/^[.-]+|[.-]+$/g, '')
      .slice(0, 40) || 'network';
    var d = new Date();
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var stamp = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes());
    return base + '_' + stamp + suffix;
  }

  function triggerDownload(filename, content, mime) {
    var blob = content instanceof Blob ? content : new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function buildExportSVGString() {
    var activeNodes = state.graph.nodes.filter(function (n) { return !n.muted; });
    var activeSet = new Set(activeNodes.map(function (n) { return n.id; }));
    var activeEdges = state.graph.edges.filter(function (e) {
      var s = IO.endpointId(e.source);
      var t = IO.endpointId(e.target);
      return activeSet.has(s) && activeSet.has(t);
    });

    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    activeNodes.forEach(function (n) {
      var r = nodeRadius(n);
      var lblHalf = Math.max(r + 36, measureBadgeWidth(n.label || n.id) * 0.68);
      if (n.x - lblHalf < minX) minX = n.x - lblHalf;
      if (n.x + lblHalf > maxX) maxX = n.x + lblHalf;
      if (n.y - (r + 32) < minY) minY = n.y - (r + 32);
      if (n.y + (r + 44) > maxY) maxY = n.y + (r + 44);
    });
    if (!activeNodes.length) { minX = 0; maxX = 800; minY = 0; maxY = 500; }

    var pad = 44, headerH = 66, footerH = 74;
    var gw = Math.max(720, (maxX - minX) + pad * 2);
    var gh = Math.max(420, (maxY - minY) + pad * 2);
    var W = Math.round(gw), H = Math.round(gh + headerH + footerH);
    var ox = (W - (maxX - minX)) / 2 - minX;
    var oy = headerH + (gh - (maxY - minY)) / 2 - minY;

    var titleText = pickBi(state.graph.title) || 'Network Graph';
    if (titleText.length > 42) titleText = titleText.slice(0, 41) + '…';
    var legN = legendNodeInput.value || '';
    var legE = legendEdgeInput.value || '';

    var parts = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">',
      '  <rect width="' + W + '" height="' + H + '" fill="#f5f4ef"/>',
      '  <text x="36" y="44" font-family="LINE Seed JP, Hiragino Sans, Noto Sans JP, sans-serif" font-size="24" font-weight="800" fill="#1a1b18">' + escXml(titleText) + '</text>',
      '  <text x="' + (W - 36) + '" y="44" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#62635b">Nodes ' + activeNodes.length + ' · Edges ' + activeEdges.length + '</text>',
      '  <line x1="36" y1="62" x2="' + (W - 36) + '" y2="62" stroke="#dedcd3" stroke-width="1"/>',
      '  <g transform="translate(' + ox.toFixed(1) + ',' + oy.toFixed(1) + ')">'
    ];

    activeEdges.forEach(function (e) {
      var geo = edgePathGeometry(e);
      var sw = edgeStrokeWidth(e).toFixed(2);
      if (geo.d) {
        parts.push('    <path d="' + geo.d + '" fill="none" stroke="#8f8d81" stroke-width="' + sw + '" stroke-linecap="butt"/>');
      }
      if (geo.arrowD) {
        parts.push('    <path d="' + geo.arrowD + '" fill="#8f8d81"/>');
      }
      var txt = formatEdgeDisplayText(e);
      if (txt) {
        var bw = measureBadgeWidth(txt);
        parts.push('    <rect x="' + (geo.mx - bw / 2).toFixed(1) + '" y="' + (geo.my - 9).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="18" rx="7" fill="#fbfaf7" stroke="#dedcd3"/>');
        parts.push('    <text x="' + geo.mx.toFixed(1) + '" y="' + (geo.my + 4).toFixed(1) + '" text-anchor="middle" font-family="JetBrains Mono, LINE Seed JP, sans-serif" font-size="11" font-weight="700" fill="#62635b">' + escXml(txt) + '</text>');
      }
    });

    activeNodes.forEach(function (n) {
      var r = nodeRadius(n);
      var badge = metricDisplayValue(n);
      var col = IO.sanitizeColor(n.color, '#2b62a0');
      parts.push('    <g transform="translate(' + n.x.toFixed(1) + ',' + n.y.toFixed(1) + ')">');
      var light = IO.isLightColor(col);
      parts.push('      <circle r="' + r.toFixed(1) + '" fill="' + escXml(col) + '" stroke="' + (light ? '#8c8a7e' : '#fbfaf7') + '" stroke-width="' + (light ? 1.5 : 3) + '"/>');
      if (badge) parts.push('      <text y="4" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="' + (light ? '#1a1b18' : '#ffffff') + '">' + escXml(badge) + '</text>');
      parts.push('      <text y="' + (r + 18).toFixed(1) + '" text-anchor="middle" font-family="LINE Seed JP, Hiragino Sans, Noto Sans JP, sans-serif" font-size="13.5" font-weight="700" fill="#1a1b18" stroke="#f5f4ef" stroke-width="4" paint-order="stroke">' + escXml(n.label) + '</text>');
      parts.push('    </g>');
    });

    parts.push('  </g>');
    parts.push('  <rect x="24" y="' + (H - footerH + 8) + '" width="' + (W - 48) + '" height="' + (footerH - 22) + '" rx="12" fill="#fbfaf7" stroke="#dedcd3"/>');
    parts.push('  <circle cx="46" cy="' + (H - footerH + 26) + '" r="5" fill="#2b62a0"/>');
    parts.push('  <text x="60" y="' + (H - footerH + 30) + '" font-family="LINE Seed JP, Hiragino Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1a1b18">' + escXml(legN) + '</text>');
    parts.push('  <text x="41" y="' + (H - footerH + 49) + '" font-family="LINE Seed JP, sans-serif" font-size="13" font-weight="800" fill="#62635b">' + (state.graph.directed ? '→' : '—') + '</text>');
    parts.push('  <text x="60" y="' + (H - footerH + 49) + '" font-family="LINE Seed JP, Hiragino Sans, sans-serif" font-size="12.5" font-weight="700" fill="#62635b">' + escXml(legE) + '</text>');
    parts.push('</svg>');
    return { svg: parts.join('\n'), width: W, height: H };
  }

  function exportPNG() {
    var built = buildExportSVGString();
    var blob = new Blob([built.svg], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var img = new Image();
    img.onload = function () {
      try {
        var maxSide = Math.max(built.width, built.height, 1);
        var scale = Math.min(2, 4096 / maxSide);
        var canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(built.width * scale));
        canvas.height = Math.max(1, Math.round(built.height * scale));
        var ctx = canvas.getContext('2d');
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        canvas.toBlob(function (pngBlob) {
          if (!pngBlob) {
            showToast(tr('toastExportErr'));
            return;
          }
          triggerDownload(downloadName('.png'), pngBlob, 'image/png');
          showToast(tr('toastExported') + ' (PNG)');
        }, 'image/png');
      } catch (_) {
        URL.revokeObjectURL(url);
        showToast(tr('toastExportErr'));
      }
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      showToast(tr('toastExportErr'));
    };
    img.src = url;
  }

  function openExportModal() {
    var mutedNote = (state.metrics && state.metrics.mutedCount > 0)
      ? '<div class="io-note">' + escHtml(tr('exportNoteMuted')) + '</div>'
      : '';

    var html =
      mutedNote +
      '<div class="io-grid">' +
        '<div class="io-card">' +
          '<div class="io-card-top">' +
            '<div class="io-fmt">GEXF 1.2 (.gexf)</div>' +
            '<div class="io-compat">Gephi Lite · Gephi Desktop · NetworkX · Cytoscape<br>' + escHtml(tr('exportGephiHint')) + '</div>' +
          '</div>' +
          '<div class="io-btn-row">' +
            '<button type="button" class="io-btn is-accent" id="exp-gexf">↓ ' + escHtml(tr('dlGexf')) + '</button>' +
            '<a class="io-btn" href="https://lite.gephi.org/" target="_blank" rel="noopener">' + escHtml(tr('openGephiLite')) + '</a>' +
          '</div>' +
        '</div>' +

        '<div class="io-card">' +
          '<div class="io-card-top">' +
            '<div class="io-fmt">CSV Tables (Nodes &amp; Edges)</div>' +
            '<div class="io-compat">Gephi Desktop · Flourish · Excel · Google Sheets · Cosmograph</div>' +
          '</div>' +
          '<div class="io-btn-row">' +
            '<button type="button" class="io-btn is-green" id="exp-csv-both">↓ ' + escHtml(tr('dlBothCsv')) + '</button>' +
            '<button type="button" class="io-btn" id="exp-csv-n">' + escHtml(tr('dlNodesCsv')) + '</button>' +
            '<button type="button" class="io-btn" id="exp-csv-e">' + escHtml(tr('dlEdgesCsv')) + '</button>' +
          '</div>' +
        '</div>' +

        '<div class="io-card">' +
          '<div class="io-card-top">' +
            '<div class="io-fmt">GraphML (.graphml)</div>' +
            '<div class="io-compat">Cytoscape · NetworkX · igraph · yEd · Gephi Lite</div>' +
          '</div>' +
          '<div class="io-btn-row">' +
            '<button type="button" class="io-btn" id="exp-graphml">↓ ' + escHtml(tr('dlGraphml')) + '</button>' +
          '</div>' +
        '</div>' +

        '<div class="io-card">' +
          '<div class="io-card-top">' +
            '<div class="io-fmt">Graphology JSON (.json)</div>' +
            '<div class="io-compat">Gephi Lite (Import) · Sigma.js · JavaScript / Web</div>' +
          '</div>' +
          '<div class="io-btn-row">' +
            '<button type="button" class="io-btn" id="exp-json">↓ ' + escHtml(tr('dlJson')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="io-card">' +
        '<div class="io-card-top">' +
          '<div class="io-fmt">' + escHtml(tr('imgFmtTitle')) + '</div>' +
          '<div class="io-compat">' + escHtml(tr('imgFmtDesc')) + '</div>' +
        '</div>' +
        '<div class="io-btn-row">' +
          '<button type="button" class="io-btn is-green" id="exp-png">↓ ' + escHtml(tr('dlPng')) + '</button>' +
          '<button type="button" class="io-btn" id="exp-svg">↓ ' + escHtml(tr('dlSvg')) + '</button>' +
        '</div>' +
      '</div>';

    openModal(tr('modalDownloadTitle'), html);

    document.getElementById('exp-gexf').addEventListener('click', function () {
      triggerDownload(downloadName('.gexf'), IO.toGEXF(state.graph), 'application/xml;charset=utf-8');
      showToast(tr('toastExported') + ' (.gexf)');
    });
    document.getElementById('exp-graphml').addEventListener('click', function () {
      triggerDownload(downloadName('.graphml'), IO.toGraphML(state.graph), 'application/xml;charset=utf-8');
      showToast(tr('toastExported') + ' (.graphml)');
    });
    document.getElementById('exp-csv-n').addEventListener('click', function () {
      triggerDownload(downloadName('_nodes.csv'), IO.toNodesCSV(state.graph), 'text/csv;charset=utf-8');
      showToast(tr('toastExported') + ' (nodes.csv)');
    });
    document.getElementById('exp-csv-e').addEventListener('click', function () {
      triggerDownload(downloadName('_edges.csv'), IO.toEdgesCSV(state.graph), 'text/csv;charset=utf-8');
      showToast(tr('toastExported') + ' (edges.csv)');
    });
    document.getElementById('exp-csv-both').addEventListener('click', function () {
      triggerDownload(downloadName('_nodes.csv'), IO.toNodesCSV(state.graph), 'text/csv;charset=utf-8');
      setTimeout(function () {
        triggerDownload(downloadName('_edges.csv'), IO.toEdgesCSV(state.graph), 'text/csv;charset=utf-8');
      }, 220);
      showToast(tr('toastExported') + ' (nodes.csv + edges.csv)');
    });
    document.getElementById('exp-json').addEventListener('click', function () {
      triggerDownload(downloadName('.json'), IO.toGraphologyJSON(state.graph), 'application/json;charset=utf-8');
      showToast(tr('toastExported') + ' (.json)');
    });
    document.getElementById('exp-png').addEventListener('click', exportPNG);
    document.getElementById('exp-svg').addEventListener('click', function () {
      var built = buildExportSVGString();
      triggerDownload(downloadName('.svg'), built.svg, 'image/svg+xml;charset=utf-8');
      showToast(tr('toastExported') + ' (.svg)');
    });
  }

  /* ------------------------------------------------------------------------
     Bug reports go to a Google Form. Only the setup is pre-filled (browser,
     screen, language, counts, the error shown); the graph's contents are never sent.
     ------------------------------------------------------------------------ */
  var REPORT_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdjfXGMeX-NWSHAZ2DwWDg-4cw4GDG9nljm9UDMNeyJk-Iimg/viewform';
  var REPORT_ENTRY = { kind: 'entry.2085630662', env: 'entry.722263252' };
  var REPORT_KIND_FILE = 'ファイルの読み込み・書き出し / File upload or download';

  function reportEnvironment(extra) {
    var g = state.graph;
    var lines = [
      'page: ' + location.origin + location.pathname,
      'browser: ' + navigator.userAgent,
      'screen: ' + global.innerWidth + 'x' + global.innerHeight + ' @' + Math.round((global.devicePixelRatio || 1) * 100) / 100 + 'x',
      'language: ' + state.lang,
      'graph: ' + (g ? (g.nodes.length + ' points, ' + g.edges.length + ' lines, ' + (g.directed ? 'directed' : 'undirected')) : '-'),
      'mode: ' + state.mode + ' / layout: ' + state.layout,
      'saved graphs: ' + ((state.userGraphs && state.userGraphs.length) || 0),
      'time: ' + new Date().toISOString()
    ];
    if (extra) lines.push('message: ' + extra);
    return lines.join('\n');
  }

  function openBugReport(opts) {
    opts = opts || {};
    var q = 'usp=pp_url&' + REPORT_ENTRY.env + '=' + encodeURIComponent(reportEnvironment(opts.message));
    if (opts.kind) q += '&' + REPORT_ENTRY.kind + '=' + encodeURIComponent(opts.kind);
    global.open(REPORT_FORM + '?' + q, '_blank', 'noopener');
  }

  function openHelpModal() {
    var help = global.NetGraphHelp;
    if (!help) return;
    openModal(tr('helpTitle'), '<div class="help-body">' + (help[state.lang] || help.ja) + '</div>');
    modalBody.scrollTop = 0;
  }

  function openImportModal() {
    var html =
      '<div class="dropzone-box" id="modal-dropzone">' +
        '<div style="font-size:28px;font-weight:800;color:var(--blue);margin-bottom:6px;">↑</div>' +
        '<div style="font-size:15px;font-weight:800;">' + escHtml(tr('dropClick')) + '</div>' +
        '<div style="font-size:12px;color:var(--sub);margin-top:6px;">' + escHtml(tr('dropMultiNote')) + '</div>' +
        '<input type="file" id="modal-file-input" multiple accept=".gexf,.graphml,.csv,.tsv,.json,.xml,.txt" style="display:none;">' +
      '</div>' +
      '<div class="io-card">' +
        '<div class="io-card-top">' +
          '<div class="io-fmt">' + escHtml(tr('loadClassSamples')) + '</div>' +
          '<div class="io-compat">' + escHtml(tr('sampleFilesDesc')) + '</div>' +
        '</div>' +
        '<div class="io-btn-row">' +
          '<button type="button" class="io-btn is-accent" id="imp-sample-gexf">' + escHtml(tr('loadMentionsGexf')) + '</button>' +
          '<button type="button" class="io-btn is-green" id="imp-sample-csv">' + escHtml(tr('loadMentionsCsv')) + '</button>' +
        '</div>' +
      '</div>';

    openModal(tr('modalUploadTitle'), html);

    var dz = document.getElementById('modal-dropzone');
    var fi = document.getElementById('modal-file-input');
    dz.addEventListener('click', function () { fi.click(); });
    fi.addEventListener('change', function () {
      if (fi.files && fi.files.length) {
        importFileList(fi.files);
        closeModal();
      }
    });

    document.getElementById('imp-sample-gexf').addEventListener('click', function () {
      fetch('samples/week12-mentions.gexf')
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
        .then(function (txt) {
          applyImportedFiles([{ name: 'week12-mentions.gexf', text: txt }]);
          closeModal();
        })
        .catch(function () { showToast(tr('toastSampleFailed'), { duration: 8000, actionLabel: tr('reportShort'), onAction: function () { openBugReport({ kind: REPORT_KIND_FILE, message: 'sample load failed' }); } }); });
    });

    document.getElementById('imp-sample-csv').addEventListener('click', function () {
      Promise.all([
        fetch('samples/week12-nodes.csv').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }),
        fetch('samples/week12-edges.csv').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      ]).then(function (arr) {
        applyImportedFiles([
          { name: 'week12-nodes.csv', text: arr[0] },
          { name: 'week12-edges.csv', text: arr[1] }
        ]);
        closeModal();
      }).catch(function () { showToast(tr('toastSampleFailed'), { duration: 8000, actionLabel: tr('reportShort'), onAction: function () { openBugReport({ kind: REPORT_KIND_FILE, message: 'sample load failed' }); } }); });
    });
  }

  function importFileList(fileList) {
    var files = Array.from(fileList);
    Promise.all(files.map(function (f) {
      return f.text().then(function (text) { return { name: f.name, text: text }; });
    })).then(applyImportedFiles).catch(function (err) {
      showToast('Upload error: ' + err.message);
    });
  }

  function applyImportedFiles(items) {
    try {
      var res = IO.parseFiles(items);
      if (!res || !res.graph) return;
      cancelLayoutAnim();
      resetTransientSelection();
      var g = res.graph;
      var firstName = items[0] && items[0].name ? items[0].name.replace(/\.[^.]+$/, '') : '';
      if (firstName && (!g.title || g.title.en === 'Imported Network')) {
        g.title = { ja: firstName, en: firstName };
      }
      state.graph = g;
      state.layout = 'force';
      document.querySelectorAll('[data-layout]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-layout') === 'force');
      });
      legendNodeInput.value = pickBi(state.graph.legend.node);
      legendEdgeInput.value = pickBi(state.graph.legend.edge);
      var hasPos = state.graph.nodes.some(function (n) { return IO.isNum(n.x) && IO.isNum(n.y); });
      registerCurrentAsUserGraph(state.graph.title);
      rebuildGraphRender({ normalizeCoords: hasPos, preservePositions: hasPos, fit: true });
      saveCurrentWorkspace({ immediate: true });
      historyReset();
      showToast(tr('toastLoaded') + ' (' + res.format.toUpperCase() + ' · ' + state.graph.nodes.length + ' nodes)');
    } catch (err) {
      var parseMsg = tr('toastParseError') + ': ' + parseErrorText(err);
      showToast(parseMsg, {
        duration: 8000,
        actionLabel: tr('reportShort'),
        onAction: function () { openBugReport({ kind: REPORT_KIND_FILE, message: String((err && err.message) || err) }); }
      });
    }
  }

  /* ========================================================================
     Preset Loading & Language Sync
     ======================================================================== */

  function loadPreset(id) {
    if (id === 'blank') {
      createBlankUserGraph();
      return;
    }
    cancelLayoutAnim();
    resetTransientSelection();
    state.userGraphId = null;
    state.presetId = id;
    var p = Presets.clone(id);
    state.graph = p;
    state.sizeBy = p.sizeBy || 'degree';
    sizeSelect.value = state.sizeBy;
    state.layout = 'force';
    document.querySelectorAll('[data-layout]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-layout') === 'force');
    });

    p.nodes.forEach(function (n) { state.enteringNodeIds.add(n.id); });
    legendNodeInput.value = pickBi(p.legend.node);
    legendEdgeInput.value = pickBi(p.legend.edge);
    persistWorkspacesNow();
    renderPresetMenu();
    rebuildGraphRender({ normalizeCoords: true, preservePositions: true, fit: true });
    historyReset();
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = tr(el.getAttribute('data-i18n'));
    });
    /* JP / EN toggle shows the current language */
    document.querySelectorAll('[data-lang-opt]').forEach(function (el) {
      var on = el.getAttribute('data-lang-opt') === state.lang;
      el.classList.toggle('is-on', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    /* Tooltips and screen-reader names follow the language too */
    document.querySelectorAll('[data-i18n-tip]').forEach(function (el) {
      var txt = tr(el.getAttribute('data-i18n-tip'));
      if (el.hasAttribute('title')) el.setAttribute('title', txt);
      if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', txt);
    });
    document.getElementById('st-play-label').textContent = tr('thumbPlay');
    btnHelp.title = tr('helpBtn') + ' (?)';
    btnHelp.setAttribute('aria-label', tr('helpBtn') + ' (?)');
    renderPresetMenu();
    if (state.graph && state.graph.legend) {
      legendNodeInput.value = pickBi(state.graph.legend.node);
      legendEdgeInput.value = pickBi(state.graph.legend.edge);
    }
    updateMetricsUI();
    renderDock();
    renderDrawerTable();
    state.langListeners.forEach(function (fn) { fn(state.lang); });
  }

  function toggleLang() {
    state.lang = state.lang === 'ja' ? 'en' : 'ja';
    try { if (global.localStorage) global.localStorage.setItem(LANG_KEY, state.lang); } catch (_) { /* ignore */ }
    applyLanguage();
  }

  function setMode(mode) {
    state.mode = mode;
    state.connectSourceId = null;
    tempLayer.selectAll('*').remove();
    document.querySelectorAll('[data-mode]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-mode') === mode);
    });
    svgEl.classList.toggle('mode-add', mode === 'add');
    svgEl.classList.toggle('mode-connect', mode === 'connect');
    syncVisualStates();
    renderDock();
  }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function escAttr(s) {
    return escHtml(s).replace(/"/g, '&quot;');
  }

  function escXml(s) {
    return escAttr(String(s == null ? '' : s).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, '')).replace(/'/g, '&apos;');
  }

  /* ========================================================================
     Wiring & Boot
     ======================================================================== */

  function bindEvents() {
    presetPillBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      togglePresetMenu();
    });

    btnRenameGraph.addEventListener('mousedown', function (e) {
      if (presetPillShell.classList.contains('is-renaming')) {
        e.preventDefault();
      }
    });

    btnRenameGraph.addEventListener('click', function (e) {
      e.stopPropagation();
      if (presetPillShell.classList.contains('is-renaming')) {
        commitRenameGraph(true);
      } else {
        startRenameGraph();
      }
    });

    presetRenameInput.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); commitRenameGraph(true); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); commitRenameGraph(false); }
    });

    presetRenameInput.addEventListener('blur', function () {
      commitRenameGraph(true);
    });

    btnNewCanvas.addEventListener('click', function (e) {
      e.stopPropagation();
      togglePresetMenu(false);
      createBlankUserGraph();
    });

    btnSettings.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleSettings();
    });

    document.addEventListener('pointerdown', function (e) {
      if (!colorPop) return;
      if (colorPop.contains(e.target)) return;
      if (colorPopAnchor && colorPopAnchor.contains(e.target)) return;
      closeColorPopover();
    }, true);
    window.addEventListener('resize', closeColorPopover);

    document.addEventListener('click', function (e) {
      if (state.presetMenuOpen && !e.target.closest('.preset-floating')) togglePresetMenu(false);
      if (state.settingsOpen && !e.target.closest('#settings-popover') && !e.target.closest('#btn-settings')) toggleSettings(false);
    });

    document.querySelectorAll('[data-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () { setMode(btn.getAttribute('data-mode')); });
    });

    document.querySelectorAll('[data-layout]').forEach(function (btn) {
      btn.addEventListener('click', function () { applyLayout(btn.getAttribute('data-layout')); });
    });

    document.querySelectorAll('[data-dir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextDir = btn.getAttribute('data-dir') === 'directed';
        if (state.graph.directed === nextDir) return;
        state.graph.directed = nextDir;
        /* When switching Directed -> Undirected, merge reciprocal pairs to avoid stacked duplicate edges */
        if (!nextDir) {
          var beforeLen = state.graph.edges.length;
          var seenPair = new Map();
          var merged = [];
          state.graph.edges.forEach(function (e) {
            var s = IO.endpointId(e.source);
            var t = IO.endpointId(e.target);
            if (!s || !t || s === t) return;
            var key = JSON.stringify(s < t ? [s, t] : [t, s]);
            var w = IO.isNum(e.weight) && Number(e.weight) > 0 ? Number(e.weight) : 1;
            if (seenPair.has(key)) {
              var prev = seenPair.get(key);
              prev.weight = Math.round(((Number(prev.weight) || 1) + w) * 100) / 100;
              if (!prev.label && e.label) prev.label = e.label;
              if (state.selectedEdgeId === e.id) state.selectedEdgeId = prev.id;
            } else {
              seenPair.set(key, e);
              merged.push(e);
            }
          });
          state.graph.edges = merged;
          if (merged.length < beforeLen) {
            showToast(tr('toastUndirMerged'));
          }
        }
        rebuildGraphRender({ preservePositions: true, save: true, forkSample: true });
      });
    });

    btnFit.addEventListener('click', fitToView);
    btnImport.addEventListener('click', openImportModal);
    btnExport.addEventListener('click', openExportModal);
    /* JP and EN are separate buttons: pressing the current one does nothing */
    btnLang.querySelectorAll('[data-lang-opt]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('data-lang-opt') !== state.lang) toggleLang();
      });
    });
    /* A button clicked with the mouse keeps focus, and the next shortcut key (A, C ...) then makes the
       browser draw its focus ring on it. Let go of focus after mouse clicks; keyboard presses (detail 0) keep it. */
    document.addEventListener('click', function (e) {
      if (!e.detail) return;
      var b = e.target && e.target.closest && e.target.closest('.lang-opt, .wb-btn, .rail-btn');
      if (b && document.activeElement === b) b.blur();
    });
    btnHelp.addEventListener('click', openHelpModal);
    var btnReport = document.getElementById('btn-report');
    if (btnReport) btnReport.addEventListener('click', function () { openBugReport(); });
    /* Mac keyboards say ⌘ instead of Ctrl */
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '')) {
      var kU = document.querySelector('[data-key-undo]'), kR = document.querySelector('[data-key-redo]');
      if (kU) kU.innerHTML = '<kbd>⌘</kbd><kbd>Z</kbd>';
      if (kR) kR.innerHTML = '<kbd>⇧</kbd><kbd>⌘</kbd><kbd>Z</kbd>';
    }
    btnUndo.addEventListener('click', historyUndo);
    btnRedo.addEventListener('click', historyRedo);
    btnTableToggle.addEventListener('click', function () { toggleDrawer(); });
    ddClose.addEventListener('click', function () { toggleDrawer(false); });

    sizeSelect.addEventListener('change', function () {
      state.sizeBy = sizeSelect.value;
      rebuildGraphRender({ preservePositions: true, save: true });
    });

    legendNodeInput.addEventListener('input', function () {
      if (state.graph && state.graph.legend) {
        state.graph.legend.node[state.lang] = legendNodeInput.value;
        saveCurrentWorkspace({ forkSample: true });
      }
    });

    legendEdgeInput.addEventListener('input', function () {
      if (state.graph && state.graph.legend) {
        state.graph.legend.edge[state.lang] = legendEdgeInput.value;
        saveCurrentWorkspace({ forkSample: true });
      }
    });

    document.querySelectorAll('.dd-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.drawerTab = tab.getAttribute('data-dtab');
        renderDrawerTable();
      });
    });

    btnQuickAdd.addEventListener('click', function () {
      var sz = getCanvasSize();
      if (state.drawerTab === 'nodes') {
        addNodeAt(sz.cx + (Math.random() - 0.5) * 140, sz.cy + (Math.random() - 0.5) * 120);
      } else if (state.drawerTab === 'edges') {
        while (state.graph.nodes.length < 2) {
          var offset = state.graph.nodes.length === 0 ? -80 : 80;
          addNodeAt(sz.cx + offset, sz.cy);
        }
        /* Find first unconnected pair before falling back to incrementing an existing edge */
        var existingPairs = new Set();
        state.graph.edges.forEach(function (e) {
          var s = IO.endpointId(e.source);
          var t = IO.endpointId(e.target);
          existingPairs.add(JSON.stringify([s, t]));
          if (!state.graph.directed) existingPairs.add(JSON.stringify([t, s]));
        });
        var pickS = null, pickT = null;
        for (var i = 0; i < state.graph.nodes.length && !pickS; i++) {
          for (var j = i + 1; j < state.graph.nodes.length && !pickS; j++) {
            var a = state.graph.nodes[i].id;
            var b = state.graph.nodes[j].id;
            if (!existingPairs.has(JSON.stringify([a, b]))) {
              pickS = a; pickT = b;
            } else if (state.graph.directed && !existingPairs.has(JSON.stringify([b, a]))) {
              pickS = b; pickT = a;
            }
          }
        }
        connectNodes(pickS || state.graph.nodes[0].id, pickT || state.graph.nodes[state.graph.nodes.length - 1].id);
      }
    });

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', function (e) { if (e.target === modalBackdrop) closeModal(); });

    var dragDepth = 0;
    window.addEventListener('dragenter', function (e) {
      if (global.WorkshopSlides && global.WorkshopSlides.isOpen()) return;
      if (e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files')) {
        e.preventDefault();
        dragDepth++;
        dropOverlay.classList.add('is-active');
      }
    });
    window.addEventListener('dragover', function (e) {
      if (global.WorkshopSlides && global.WorkshopSlides.isOpen()) return;
      if (e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files')) e.preventDefault();
    });
    window.addEventListener('dragleave', function () {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) dropOverlay.classList.remove('is-active');
    });
    window.addEventListener('drop', function (e) {
      dragDepth = 0;
      dropOverlay.classList.remove('is-active');
      if (global.WorkshopSlides && global.WorkshopSlides.isOpen()) return;
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        e.preventDefault();
        closeModal();
        importFileList(e.dataTransfer.files);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (global.WorkshopSlides && global.WorkshopSlides.isOpen()) return;
      if (modalBackdrop.classList.contains('is-open')) {
        if (e.key === 'Escape') closeModal();
        return;
      }
      if (colorPop) {
        if (e.key === 'Escape') { e.preventDefault(); closeColorPopover(); }
        return;
      }

      var tag = e.target && e.target.tagName;
      var inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === 'Escape') {
        if (inField) {
          if (e.target.blur) e.target.blur();
          return;
        }
        if (state.connectSourceId) {
          state.connectSourceId = null;
          tempLayer.selectAll('*').remove();
          syncVisualStates();
          renderDock();
          return;
        }
        if (state.presetMenuOpen || state.settingsOpen) { closePopovers(); return; }
        if (state.drawerOpen) { toggleDrawer(false); return; }
        if (state.selectedNodeId || state.selectedEdgeId) {
          state.selectedNodeId = null;
          state.selectedEdgeId = null;
          syncVisualStates();
          renderDock();
          renderDrawerTable();
        }
        return;
      }

      if (inField) return;
      if ((e.metaKey || e.ctrlKey) && !e.altKey) {
        var hk = String(e.key).toLowerCase();
        if (hk === 'z' || hk === 'y') {
          e.preventDefault();
          if (hk === 'y' || e.shiftKey) historyRedo();
          else historyUndo();
        }
        return;
      }
      if (e.altKey) return;

      if (e.key === 'v' || e.key === 'V') setMode('select');
      else if (e.key === 'c' || e.key === 'C') setMode('connect');
      else if (e.key === 'a' || e.key === 'A') setMode('add');
      else if (e.key === '0') fitToView();
      else if (e.key === '?') openHelpModal();
      else if (e.key === 'p' || e.key === 'P') {
        if (global.WorkshopSlides) global.WorkshopSlides.open();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (state.selectedNodeId) deleteNode(state.selectedNodeId);
        else if (state.selectedEdgeId) deleteEdge(state.selectedEdgeId);
      }
    });

    window.addEventListener('resize', function () {
      if (state.layout === 'force' && simulation) {
        var sz = getCanvasSize();
        simulation.force('centerX', d3.forceX(sz.cx).strength(0.04));
        simulation.force('centerY', d3.forceY(sz.cy).strength(0.05));
      }
    });
  }

  function boot() {
    initSVG();
    bindEvents();

    var stored = loadWorkspacesFromStorage();
    state.userGraphs = stored.userGraphs;
    state.graphTombstones = stored.deleted || {};

    /* Another tab saved: pull its graphs into this tab's menu (this tab's open graph stays as is) */
    global.addEventListener('storage', function (e) {
      if (e.key !== STORAGE_KEY) return;
      mergeStoredWorkspaces(loadWorkspacesFromStorage());
      renderPresetMenu();
    });

    var params = new URLSearchParams(global.location.search || '');
    var qPreset = params.get('preset');

    if (qPreset && Presets.PRESETS[qPreset]) {
      loadPreset(qPreset);
    } else if (stored.activeId && stored.activeId.indexOf('user:') === 0) {
      var uid = stored.activeId.slice(5);
      if (state.userGraphs.some(function (w) { return w.id === uid; })) {
        loadUserGraph(uid);
      } else {
        loadPreset('mentions');
      }
    } else if (stored.activeId && stored.activeId.indexOf('preset:') === 0) {
      var pid = stored.activeId.slice(7);
      loadPreset(Presets.PRESETS[pid] ? pid : 'mentions');
    } else {
      loadPreset('mentions');
    }

    applyLanguage();
    /* ?lang=en / ?lang=ja wins; otherwise reuse the language chosen last time in this browser */
    var wantLang = params.get('lang');
    if (wantLang !== 'ja' && wantLang !== 'en') {
      try { wantLang = global.localStorage && global.localStorage.getItem(LANG_KEY); } catch (_) { wantLang = null; }
    }
    if ((wantLang === 'ja' || wantLang === 'en') && wantLang !== state.lang) toggleLang();
    if (params.get('drawer') === '1') toggleDrawer(true);
    if (params.get('settings') === '1') toggleSettings(true);
    if (params.get('presets') === '1') togglePresetMenu(true);
  }

  global.NetGraphApp = {
    loadPreset: loadPreset,
    loadUserGraph: loadUserGraph,
    createBlankUserGraph: createBlankUserGraph,
    getLang: function () { return state.lang; },
    toggleLang: toggleLang,
    onLangChange: function (fn) { state.langListeners.push(fn); },
    openExport: openExportModal,
    openImport: openImportModal,
    openHelp: openHelpModal,
    toast: showToast,
    toggleDrawer: toggleDrawer
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
