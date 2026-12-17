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
      thumbPlay: '再生 · 8',
      createBlankTitle: 'ゼロから作る',
      createBlankSub: '空のキャンバスで新規作成',
      toastNewCanvas: '新しいキャンバスを作成しました',
      toastRenamed: 'グラフ名を変更しました',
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
      thumbPlay: 'Play · 8',
      createBlankTitle: 'Start from Scratch',
      createBlankSub: 'New empty canvas',
      toastNewCanvas: 'Created a blank canvas',
      toastRenamed: 'Graph renamed',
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

  var state = {
    lang: 'ja',
    presetId: 'mentions',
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
  var svgEl = document.getElementById('graph-svg');
  var canvasWrap = document.getElementById('canvas-wrap');
  var presetPillShell = document.querySelector('.preset-pill-shell');
  var presetPillBtn = document.getElementById('preset-pill-btn');
  var presetPillTitle = document.getElementById('preset-pill-title');
  var presetRenameInput = document.getElementById('preset-rename-input');
  var btnRenameGraph = document.getElementById('btn-rename-graph');
  var btnNewCanvas = document.getElementById('btn-new-canvas');
  var presetMenu = document.getElementById('preset-menu');
  var btnFit = document.getElementById('btn-fit');
  var btnSettings = document.getElementById('btn-settings');
  var settingsPopover = document.getElementById('settings-popover');
  var spStats = document.getElementById('sp-stats');
  var btnImport = document.getElementById('btn-import');
  var btnExport = document.getElementById('btn-export');
  var btnTableToggle = document.getElementById('btn-table-toggle');
  var railCount = document.getElementById('rail-count');
  var btnLang = document.getElementById('btn-lang');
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
  var shiftDragSource = null;

  function tr(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function pickBi(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.ja || obj.en || '';
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-show');
    }, 2600);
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

    var defs = svg.append('defs');
    function makeMarker(id, color) {
      var m = defs.append('marker')
        .attr('id', id)
        .attr('viewBox', '0 -5 10 10')
        .attr('refX', 8.5)
        .attr('refY', 0)
        .attr('markerWidth', 6.5)
        .attr('markerHeight', 6.5)
        .attr('orient', 'auto')
        .attr('markerUnits', 'userSpaceOnUse');
      m.append('path')
        .attr('d', 'M0,-4.5 L9.5,0 L0,4.5 Z')
        .attr('fill', color);
    }

    makeMarker('ng-arrow-default', '#8c8a7e');
    makeMarker('ng-arrow-hi', '#2b62a0');
    makeMarker('ng-arrow-sel', '#b03f2b');
    makeMarker('ng-arrow-dim', 'rgba(140,138,126,0.28)');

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

  function drawTempLine(x1, y1, x2, y2) {
    var line = tempLayer.selectAll('line.temp-link').data([1]);
    line.enter()
      .append('line')
      .attr('class', 'temp-link')
      .merge(line)
      .attr('x1', x1).attr('y1', y1)
      .attr('x2', x2).attr('y2', y2);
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

    var maxVal = 1;
    if (state.metrics) {
      state.metrics.byId.forEach(function (v) {
        var x = v[state.sizeBy] || 0;
        if (x > maxVal) maxVal = x;
      });
    }
    var raw = m[state.sizeBy] || 0;
    if (raw <= 0) return 18;
    return 19 + Math.sqrt(raw / maxVal) * 20;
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
    if (!state.graph.directed) return false;
    var s = edge.source.id || edge.source;
    var t = edge.target.id || edge.target;
    return state.graph.edges.some(function (other) {
      var os = other.source.id || other.source;
      var ot = other.target.id || other.target;
      return os === t && ot === s;
    });
  }

  function edgePathGeometry(link) {
    var sx = link.source.x || 0;
    var sy = link.source.y || 0;
    var tx = link.target.x || 0;
    var ty = link.target.y || 0;
    var dx = tx - sx;
    var dy = ty - sy;
    var dist = Math.hypot(dx, dy) || 1;
    var rSrc = nodeRadius(link.source) + 3;
    var rTgt = nodeRadius(link.target) + (state.graph.directed ? 9 : 3);

    var ux = dx / dist;
    var uy = dy / dist;

    if (hasReciprocalEdge(link)) {
      var curve = Math.min(44, Math.max(22, dist * 0.16));
      var nx = -uy;
      var ny = ux;
      var cx = (sx + tx) / 2 + nx * curve;
      var cy = (sy + ty) / 2 + ny * curve;

      var sdx = cx - sx, sdy = cy - sy, sd = Math.hypot(sdx, sdy) || 1;
      var tdx = tx - cx, tdy = ty - cy, td = Math.hypot(tdx, tdy) || 1;

      var x1 = sx + (sdx / sd) * rSrc;
      var y1 = sy + (sdy / sd) * rSrc;
      var x2 = tx - (tdx / td) * rTgt;
      var y2 = ty - (tdy / td) * rTgt;

      var mx = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
      var my = 0.25 * y1 + 0.5 * cy + 0.25 * y2;
      return {
        d: 'M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1),
        mx: mx,
        my: my
      };
    }

    var x1s = sx + ux * rSrc;
    var y1s = sy + uy * rSrc;
    var x2s = tx - ux * rTgt;
    var y2s = ty - uy * rTgt;
    return {
      d: 'M' + x1s.toFixed(1) + ',' + y1s.toFixed(1) + ' L' + x2s.toFixed(1) + ',' + y2s.toFixed(1),
      mx: (x1s + x2s) / 2,
      my: (y1s + y2s) / 2
    };
  }

  function edgeStrokeWidth(e) {
    var w = Number(e.weight) || 1;
    return Math.min(9.5, 1.9 + Math.sqrt(Math.max(0.5, w)) * 1.45);
  }

  /* ========================================================================
     Simulation & Smooth Layout Morphing
     ======================================================================== */

  function rebuildGraphRender(opts) {
    opts = opts || {};
    var g = state.graph;
    var prevComp = state.metrics ? state.metrics.components : 1;
    state.metrics = IO.computeMetrics(g);

    if (opts.checkSplit && state.metrics.components > prevComp) {
      showToast(tr('toastSplit') + ' ' + prevComp + ' → ' + state.metrics.components + ')');
    }

    var sz = getCanvasSize();
    g.nodes.forEach(function (n, idx) {
      if (!isFinite(n.x) || !isFinite(n.y)) {
        var angle = -Math.PI / 2 + (idx / Math.max(1, g.nodes.length)) * Math.PI * 2;
        var rad = Math.min(sz.usableW, sz.usableH) * 0.32;
        n.x = sz.cx + Math.cos(angle) * rad;
        n.y = sz.cy + Math.sin(angle) * rad;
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
        var targetW = Math.min(820, sz.usableW * 0.84);
        var targetH = Math.min(500, sz.usableH * 0.78);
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
    simLinks = g.edges.map(function (e) {
      var sid = String(typeof e.source === 'object' ? e.source.id : e.source);
      var tid = String(typeof e.target === 'object' ? e.target.id : e.target);
      e.source = nodeById.get(sid);
      e.target = nodeById.get(tid);
      return e;
    }).filter(function (e) { return e.source && e.target; });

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
    edgeEnter.append('rect').attr('class', 'g-edge-weight-bg');
    edgeEnter.append('text').attr('class', 'g-edge-weight');

    var edgeMerged = edgeEnter.merge(edgeSel);
    edgeMerged.select('.g-edge-line').attr('stroke-width', function (d) { return edgeStrokeWidth(d); });

    edgeMerged.each(function (d) {
      var text = d.label ? (d.weight > 1 && d.label !== String(d.weight) && d.label !== (d.weight + 'x') ? d.label + ' · ' + d.weight : d.label) : (d.weight !== 1 ? String(d.weight) : '');
      var gEl = d3.select(this);
      var tEl = gEl.select('.g-edge-weight').text(text);
      var bg = gEl.select('.g-edge-weight-bg');
      if (text) {
        var w = Math.max(22, text.length * 7.2 + 10);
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

    nodeMerged.select('.g-node-circle')
      .attr('r', function (d) { return nodeRadius(d); })
      .attr('fill', function (d) { return d.color || '#2b62a0'; });

    nodeMerged.select('.g-node-badge').text(function (d) { return metricDisplayValue(d); });

    nodeMerged.select('.g-node-label')
      .attr('dy', function (d) { return nodeRadius(d) + 18; })
      .text(function (d) { return d.label; });

    if (state.enteringNodeIds.size) {
      setTimeout(function () { state.enteringNodeIds.clear(); }, 420);
    }

    if (simulation) simulation.stop();
    var charge = simNodes.length > 25 ? -360 : -520;
    var linkDist = simNodes.length > 20 ? 115 : 155;

    simulation = d3.forceSimulation(simNodes)
      .force('link', d3.forceLink(simLinks).id(function (d) { return d.id; }).distance(linkDist).strength(0.55))
      .force('charge', d3.forceManyBody().strength(charge))
      .force('collide', d3.forceCollide().radius(function (d) { return nodeRadius(d) + 22; }))
      .force('centerX', d3.forceX(sz.cx).strength(0.04))
      .force('centerY', d3.forceY(sz.cy).strength(0.05))
      .on('tick', updatePositions);

    if (state.layout !== 'force') {
      simulation.stop();
    } else if (opts.preservePositions) {
      simulation.alpha(0.18).restart();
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
    if (opts.fit) {
      setTimeout(fitToView, opts.preservePositions ? 80 : 320);
    }
  }

  function updatePositions() {
    edgeLayer.selectAll('g.g-edge').each(function (d) {
      var geo = edgePathGeometry(d);
      var gEl = d3.select(this);
      gEl.select('.g-edge-line').attr('d', geo.d);
      gEl.select('.g-edge-hit').attr('d', geo.d);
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

        if (!moved) {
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
      var s = typeof e.source === 'object' ? e.source.id : e.source;
      var t = typeof e.target === 'object' ? e.target.id : e.target;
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
    rebuildGraphRender({ preservePositions: true });
  }

  function addNodeAt(x, y, labelOverride) {
    var g = state.graph;
    var num = g.nodes.length + 1;
    var id = 'n' + Date.now().toString(36).slice(-4) + num;
    var label = labelOverride || ('Node ' + num);
    var color = IO.PALETTE[g.nodes.length % IO.PALETTE.length].hex;
    g.nodes.push({ id: id, label: label, group: '', color: color, x: x, y: y, muted: false });
    state.enteringNodeIds.add(id);
    state.selectedNodeId = id;
    state.selectedEdgeId = null;
    rebuildGraphRender({ preservePositions: true });
  }

  function syncVisualStates() {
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

    var dir = Boolean(state.graph.directed);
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

      var markerId = !dir ? null :
        isSel ? 'url(#ng-arrow-sel)' :
        isHi ? 'url(#ng-arrow-hi)' :
        (isDim || isMuted) ? 'url(#ng-arrow-dim)' :
        'url(#ng-arrow-default)';

      gEl.select('.g-edge-line').attr('marker-end', markerId);
    });
  }

  function applyLayout(nextLayout) {
    state.layout = nextLayout;
    document.querySelectorAll('[data-layout]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-layout') === nextLayout);
    });

    if (layoutAnimFrame) {
      cancelAnimationFrame(layoutAnimFrame);
      layoutAnimFrame = null;
    }

    if (nextLayout === 'force') {
      simNodes.forEach(function (n) { n.fx = null; n.fy = null; });
      if (simulation) simulation.alpha(0.75).restart();
      return;
    }

    if (simulation) simulation.stop();
    var sz = getCanvasSize();
    var nCount = simNodes.length;
    if (!nCount) return;

    var starts = simNodes.map(function (n) { return { x: n.x || sz.cx, y: n.y || sz.cy }; });
    var targets = [];

    if (nextLayout === 'circle') {
      var rad = Math.min(sz.usableW, sz.usableH) * 0.36;
      simNodes.forEach(function (_, i) {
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
      simNodes.forEach(function (_, i) {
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
      var p = Math.min(1, (now - t0) / dur);
      var k = easeOutCubic(p);
      for (var i = 0; i < simNodes.length; i++) {
        simNodes[i].x = starts[i].x + (targets[i].x - starts[i].x) * k;
        simNodes[i].y = starts[i].y + (targets[i].y - starts[i].y) * k;
        simNodes[i].fx = simNodes[i].x;
        simNodes[i].fy = simNodes[i].y;
      }
      updatePositions();
      if (p < 1) {
        layoutAnimFrame = requestAnimationFrame(step);
      } else {
        layoutAnimFrame = null;
        fitToView();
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

    var sampleItems = Presets.SAMPLES.map(function (id) {
      var p = Presets.PRESETS[id];
      var act = id === state.presetId ? ' is-active' : '';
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

    presetMenu.innerHTML = sampleItems + createCard;

    presetMenu.querySelectorAll('[data-pid]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-pid');
        loadPreset(pid);
        togglePresetMenu(false);
        if (pid === 'blank') showToast(tr('toastNewCanvas'));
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
      if (nextName) {
        if (typeof state.graph.title !== 'object' || !state.graph.title) {
          state.graph.title = { ja: nextName, en: nextName };
        } else {
          state.graph.title[state.lang] = nextName;
          if (state.presetId === 'blank' || !state.presetId) {
            state.graph.title.ja = nextName;
            state.graph.title.en = nextName;
          }
        }
        presetPillTitle.textContent = nextName;
        showToast(tr('toastRenamed'));
      }
    }
  }

  function togglePresetMenu(force) {
    state.presetMenuOpen = force != null ? Boolean(force) : !state.presetMenuOpen;
    presetMenu.classList.toggle('is-open', state.presetMenuOpen);
    presetMenu.setAttribute('aria-hidden', state.presetMenuOpen ? 'false' : 'true');
    presetPillBtn.setAttribute('aria-expanded', state.presetMenuOpen ? 'true' : 'false');
    if (state.presetMenuOpen) toggleSettings(false);
  }

  function toggleSettings(force) {
    state.settingsOpen = force != null ? Boolean(force) : !state.settingsOpen;
    settingsPopover.classList.toggle('is-open', state.settingsOpen);
    settingsPopover.setAttribute('aria-hidden', state.settingsOpen ? 'false' : 'true');
    btnSettings.classList.toggle('is-open', state.settingsOpen);
    btnSettings.setAttribute('aria-expanded', state.settingsOpen ? 'true' : 'false');
    if (state.settingsOpen) togglePresetMenu(false);
  }

  function toggleDrawer(force) {
    state.drawerOpen = force != null ? Boolean(force) : !state.drawerOpen;
    dataDrawer.classList.toggle('is-open', state.drawerOpen);
    dataDrawer.setAttribute('aria-hidden', state.drawerOpen ? 'false' : 'true');
    btnTableToggle.classList.toggle('is-on', state.drawerOpen);
    btnTableToggle.setAttribute('aria-expanded', state.drawerOpen ? 'true' : 'false');
    if (state.drawerOpen) renderDrawerTable();
  }

  function closePopovers() {
    togglePresetMenu(false);
    toggleSettings(false);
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

  function renderDock() {
    if (!state.graph) return;
    if (state.selectedNodeId) {
      var node = state.graph.nodes.find(function (n) { return n.id === state.selectedNodeId; });
      if (node) {
        var m = (state.metrics && state.metrics.byId.get(String(node.id))) || { degree: 0, inDegree: 0, outDegree: 0, betweenness: 0 };
        var swatches = IO.PALETTE.map(function (p) {
          var act = (node.color || '').toLowerCase() === p.hex.toLowerCase();
          return '<button type="button" class="swatch' + (act ? ' is-active' : '') + '" data-color="' + p.hex + '" style="background:' + p.hex + '" aria-label="' + p.key + '"></button>';
        }).join('');

        var statText = state.graph.directed
          ? (tr('inShort') + ':' + m.inDegree + ' ' + tr('outShort') + ':' + m.outDegree + ' ' + tr('betShort') + ':' + m.betweenness.toFixed(1).replace(/\.0$/, ''))
          : (tr('degShort') + ':' + m.degree + ' ' + tr('betShort') + ':' + m.betweenness.toFixed(1).replace(/\.0$/, ''));

        selectionDock.innerHTML =
          '<div class="dock-inner">' +
            '<input id="dock-node-label" class="dock-input" value="' + escAttr(node.label) + '" placeholder="' + escAttr(tr('labelPlaceholder')) + '">' +
            '<input id="dock-node-group" class="dock-input is-sm" value="' + escAttr(node.group || '') + '" placeholder="' + escAttr(tr('groupPlaceholder')) + '">' +
            '<div class="swatch-row">' + swatches + '</div>' +
            '<span class="dock-stat">' + statText + '</span>' +
            '<button type="button" id="dock-mute" class="dock-btn' + (node.muted ? ' is-mute-on' : '') + '">' + (node.muted ? '↺ ' + tr('unmute') : '◌ ' + tr('mute')) + '</button>' +
            '<button type="button" id="dock-del-node" class="dock-btn is-danger">' + tr('delete') + '</button>' +
          '</div>';

        document.getElementById('dock-node-label').addEventListener('input', function (e) {
          node.label = e.target.value || node.id;
          nodeLayer.selectAll('g.g-node').filter(function (d) { return d.id === node.id; }).select('.g-node-label').text(node.label);
          renderDrawerTable();
        });
        document.getElementById('dock-node-group').addEventListener('input', function (e) {
          node.group = e.target.value;
          renderDrawerTable();
        });
        selectionDock.querySelectorAll('.swatch').forEach(function (btn) {
          btn.addEventListener('click', function () {
            node.color = btn.getAttribute('data-color');
            rebuildGraphRender({ preservePositions: true });
          });
        });
        document.getElementById('dock-mute').addEventListener('click', function () {
          node.muted = !node.muted;
          if (!node.muted) showToast(tr('toastUnmuted'));
          else showToast(node.label + ' — ' + tr('toastMuted'));
          rebuildGraphRender({ preservePositions: true, checkSplit: node.muted });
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
        var sLabel = edge.source.label || edge.source;
        var tLabel = edge.target.label || edge.target;
        var arrow = state.graph.directed ? ' → ' : ' — ';
        selectionDock.innerHTML =
          '<div class="dock-inner">' +
            '<span class="dock-stat">' + escHtml(sLabel + arrow + tLabel) + '</span>' +
            '<span class="sp-label">' + tr('weight') + '</span>' +
            '<div class="stepper"><button type="button" id="dock-w-dec">−</button><span>' + (edge.weight || 1) + '</span><button type="button" id="dock-w-inc">＋</button></div>' +
            '<input id="dock-edge-label" class="dock-input is-sm" value="' + escAttr(edge.label || '') + '" placeholder="' + escAttr(tr('edgeLabelPlaceholder')) + '">' +
            (state.graph.directed ? '<button type="button" id="dock-flip" class="dock-btn">⇄ ' + tr('reverse') + '</button>' : '') +
            '<button type="button" id="dock-del-edge" class="dock-btn is-danger">' + tr('delete') + '</button>' +
          '</div>';

        document.getElementById('dock-w-dec').addEventListener('click', function () {
          edge.weight = Math.max(1, (Number(edge.weight) || 1) - 1);
          rebuildGraphRender({ preservePositions: true });
        });
        document.getElementById('dock-w-inc').addEventListener('click', function () {
          edge.weight = (Number(edge.weight) || 1) + 1;
          rebuildGraphRender({ preservePositions: true });
        });
        document.getElementById('dock-edge-label').addEventListener('input', function (e) {
          edge.label = e.target.value;
          rebuildGraphRender({ preservePositions: true });
        });
        var flipBtn = document.getElementById('dock-flip');
        if (flipBtn) {
          flipBtn.addEventListener('click', function () {
            var tmp = edge.source;
            edge.source = edge.target;
            edge.target = tmp;
            rebuildGraphRender({ preservePositions: true });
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
    state.graph.nodes = state.graph.nodes.filter(function (n) { return n.id !== id; });
    state.graph.edges = state.graph.edges.filter(function (e) {
      var s = typeof e.source === 'object' ? e.source.id : e.source;
      var t = typeof e.target === 'object' ? e.target.id : e.target;
      return s !== id && t !== id;
    });
    if (state.selectedNodeId === id) state.selectedNodeId = null;
    if (state.connectSourceId === id) state.connectSourceId = null;
    rebuildGraphRender({ preservePositions: true });
  }

  function deleteEdge(id) {
    state.graph.edges = state.graph.edges.filter(function (e) { return e.id !== id; });
    if (state.selectedEdgeId === id) state.selectedEdgeId = null;
    rebuildGraphRender({ preservePositions: true });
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
        return '<div class="row-item' + sel + mut + '" data-nid="' + escAttr(n.id) + '">' +
          '<button type="button" class="row-color-dot" data-cycle-color="' + escAttr(n.id) + '" style="background:' + escAttr(n.color || '#2b62a0') + '" title="色を変更"></button>' +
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
          var idx = IO.PALETTE.findIndex(function (p) { return p.hex.toLowerCase() === (n.color || '').toLowerCase(); });
          n.color = IO.PALETTE[(idx + 1) % IO.PALETTE.length].hex;
          rebuildGraphRender({ preservePositions: true });
        });
      });

      ddBody.querySelectorAll('[data-edit-label]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var id = inp.getAttribute('data-edit-label');
          var n = state.graph.nodes.find(function (x) { return x.id === id; });
          if (n) {
            n.label = inp.value || n.id;
            nodeLayer.selectAll('g.g-node').filter(function (d) { return d.id === id; }).select('.g-node-label').text(n.label);
          }
        });
      });

      ddBody.querySelectorAll('[data-edit-group]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var id = inp.getAttribute('data-edit-group');
          var n = state.graph.nodes.find(function (x) { return x.id === id; });
          if (n) n.group = inp.value;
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
            else showToast(n.label + ' — ' + tr('toastMuted'));
            rebuildGraphRender({ preservePositions: true, checkSplit: n.muted });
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
      var nodeMap = new Map(state.graph.nodes.map(function (n) { return [n.id, n.label]; }));
      var arrow = state.graph.directed ? '→' : '—';
      ddBody.innerHTML = state.graph.edges.map(function (e) {
        var sid = typeof e.source === 'object' ? e.source.id : e.source;
        var tid = typeof e.target === 'object' ? e.target.id : e.target;
        var sel = e.id === state.selectedEdgeId ? ' is-selected' : '';
        return '<div class="row-item' + sel + '" data-eid="' + escAttr(e.id) + '">' +
          '<div class="row-edge-pair">' +
            escHtml(nodeMap.get(sid) || sid) +
            '<span class="row-edge-arrow">' + arrow + '</span>' +
            escHtml(nodeMap.get(tid) || tid) +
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
            edge.weight = Math.max(1, (Number(edge.weight) || 1) - 1);
            rebuildGraphRender({ preservePositions: true });
          }
        });
      });

      ddBody.querySelectorAll('[data-w-inc]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var edge = state.graph.edges.find(function (x) { return x.id === btn.getAttribute('data-w-inc'); });
          if (edge) {
            edge.weight = (Number(edge.weight) || 1) + 1;
            rebuildGraphRender({ preservePositions: true });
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

    var pairLines = state.graph.edges.map(function (e) {
      var s = (typeof e.source === 'object' ? e.source.label : e.source);
      var t = (typeof e.target === 'object' ? e.target.label : e.target);
      return (e.weight && e.weight !== 1) ? (s + ', ' + t + ', ' + e.weight) : (s + ', ' + t);
    });
    var connectedIds = new Set();
    state.graph.edges.forEach(function (e) {
      connectedIds.add(typeof e.source === 'object' ? e.source.id : e.source);
      connectedIds.add(typeof e.target === 'object' ? e.target.id : e.target);
    });
    state.graph.nodes.forEach(function (n) {
      if (!connectedIds.has(n.id)) pairLines.unshift(n.label);
    });

    ddBody.innerHTML =
      '<div class="paste-wrap">' +
        '<div class="paste-help">' + escHtml(tr('pasteHelp')) + '</div>' +
        '<textarea id="paste-area" class="paste-area" spellcheck="false">' + escHtml(pairLines.join('\n')) + '</textarea>' +
        '<button type="button" id="paste-apply" class="paste-apply">' + escHtml(tr('pasteApply')) + '</button>' +
      '</div>';

    document.getElementById('paste-apply').addEventListener('click', function () {
      var txt = document.getElementById('paste-area').value;
      var parsed = IO.parsePairList(txt, state.graph.directed);
      parsed.title = state.graph.title;
      parsed.legend = state.graph.legend;
      state.graph = parsed;
      state.selectedNodeId = null;
      state.selectedEdgeId = null;
      rebuildGraphRender({ fit: true });
      showToast(tr('toastPasteDone'));
    });
  }

  /* ========================================================================
     Upload / Download Modals & PNG/SVG Export (with Legend)
     ======================================================================== */

  function openModal(title, html) {
    closePopovers();
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  function triggerDownload(filename, content, mime) {
    var blob = content instanceof Blob ? content : new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function buildExportSVGString() {
    var activeNodes = state.graph.nodes.filter(function (n) { return !n.muted; });
    var activeSet = new Set(activeNodes.map(function (n) { return n.id; }));
    var activeEdges = state.graph.edges.filter(function (e) {
      var s = typeof e.source === 'object' ? e.source.id : e.source;
      var t = typeof e.target === 'object' ? e.target.id : e.target;
      return activeSet.has(s) && activeSet.has(t);
    });

    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    activeNodes.forEach(function (n) {
      var r = nodeRadius(n) + 48;
      if (n.x - r < minX) minX = n.x - r;
      if (n.x + r > maxX) maxX = n.x + r;
      if (n.y - r < minY) minY = n.y - r;
      if (n.y + r > maxY) maxY = n.y + r;
    });
    if (!activeNodes.length) { minX = 0; maxX = 800; minY = 0; maxY = 500; }

    var pad = 44, headerH = 66, footerH = 74;
    var gw = Math.max(680, (maxX - minX) + pad * 2);
    var gh = Math.max(420, (maxY - minY) + pad * 2);
    var W = Math.round(gw), H = Math.round(gh + headerH + footerH);
    var ox = (W - (maxX - minX)) / 2 - minX;
    var oy = headerH + (gh - (maxY - minY)) / 2 - minY;

    var titleText = pickBi(state.graph.title) || 'Network Graph';
    var legN = legendNodeInput.value || '';
    var legE = legendEdgeInput.value || '';

    var parts = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">',
      '  <defs><marker id="exp-arrow" viewBox="0 -5 10 10" refX="8.5" refY="0" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,-4.5 L9.5,0 L0,4.5 Z" fill="#8c8a7e"/></marker></defs>',
      '  <rect width="' + W + '" height="' + H + '" fill="#f5f4ef"/>',
      '  <text x="36" y="44" font-family="LINE Seed JP, Hiragino Sans, Noto Sans JP, sans-serif" font-size="24" font-weight="800" fill="#1a1b18">' + escXml(titleText) + '</text>',
      '  <text x="' + (W - 36) + '" y="44" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#62635b">Nodes ' + activeNodes.length + ' · Edges ' + activeEdges.length + '</text>',
      '  <line x1="36" y1="62" x2="' + (W - 36) + '" y2="62" stroke="#dedcd3" stroke-width="1"/>',
      '  <g transform="translate(' + ox.toFixed(1) + ',' + oy.toFixed(1) + ')">'
    ];

    activeEdges.forEach(function (e) {
      var geo = edgePathGeometry(e);
      var sw = edgeStrokeWidth(e).toFixed(2);
      var mk = state.graph.directed ? ' marker-end="url(#exp-arrow)"' : '';
      parts.push('    <path d="' + geo.d + '" fill="none" stroke="#8c8a7e" stroke-width="' + sw + '" stroke-linecap="round"' + mk + '/>');
      if (e.weight !== 1 || e.label) {
        var txt = e.label || String(e.weight);
        parts.push('    <rect x="' + (geo.mx - 16).toFixed(1) + '" y="' + (geo.my - 9).toFixed(1) + '" width="32" height="18" rx="7" fill="#fbfaf7" stroke="#dedcd3"/>');
        parts.push('    <text x="' + geo.mx.toFixed(1) + '" y="' + (geo.my + 4).toFixed(1) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#62635b">' + escXml(txt) + '</text>');
      }
    });

    activeNodes.forEach(function (n) {
      var r = nodeRadius(n);
      var badge = metricDisplayValue(n);
      parts.push('    <g transform="translate(' + n.x.toFixed(1) + ',' + n.y.toFixed(1) + ')">');
      parts.push('      <circle r="' + r.toFixed(1) + '" fill="' + escXml(n.color || '#2b62a0') + '" stroke="#fbfaf7" stroke-width="3"/>');
      if (badge) parts.push('      <text y="4" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">' + escXml(badge) + '</text>');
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
      var scale = 2;
      var canvas = document.createElement('canvas');
      canvas.width = built.width * scale;
      canvas.height = built.height * scale;
      var ctx = canvas.getContext('2d');
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      canvas.toBlob(function (pngBlob) {
        triggerDownload('network-graph.png', pngBlob, 'image/png');
        showToast(tr('toastExported') + ' (PNG)');
      }, 'image/png');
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
          '<div class="io-fmt">Image · PNG / SVG（凡例・タイトル付き）</div>' +
          '<div class="io-compat">Week 12 宿題提出（図1枚＋点と線の意味明記）やスライド貼り付けにそのまま使えます。凡例は下部「詳細」から編集できます。</div>' +
        '</div>' +
        '<div class="io-btn-row">' +
          '<button type="button" class="io-btn is-green" id="exp-png">↓ ' + escHtml(tr('dlPng')) + '</button>' +
          '<button type="button" class="io-btn" id="exp-svg">↓ ' + escHtml(tr('dlSvg')) + '</button>' +
        '</div>' +
      '</div>';

    openModal(tr('modalDownloadTitle'), html);

    document.getElementById('exp-gexf').addEventListener('click', function () {
      triggerDownload('network.gexf', IO.toGEXF(state.graph), 'application/xml;charset=utf-8');
      showToast(tr('toastExported') + ' (.gexf)');
    });
    document.getElementById('exp-graphml').addEventListener('click', function () {
      triggerDownload('network.graphml', IO.toGraphML(state.graph), 'application/xml;charset=utf-8');
      showToast(tr('toastExported') + ' (.graphml)');
    });
    document.getElementById('exp-csv-n').addEventListener('click', function () {
      triggerDownload('nodes.csv', IO.toNodesCSV(state.graph), 'text/csv;charset=utf-8');
      showToast(tr('toastExported') + ' (nodes.csv)');
    });
    document.getElementById('exp-csv-e').addEventListener('click', function () {
      triggerDownload('edges.csv', IO.toEdgesCSV(state.graph), 'text/csv;charset=utf-8');
      showToast(tr('toastExported') + ' (edges.csv)');
    });
    document.getElementById('exp-csv-both').addEventListener('click', function () {
      triggerDownload('nodes.csv', IO.toNodesCSV(state.graph), 'text/csv;charset=utf-8');
      setTimeout(function () {
        triggerDownload('edges.csv', IO.toEdgesCSV(state.graph), 'text/csv;charset=utf-8');
      }, 220);
      showToast(tr('toastExported') + ' (nodes.csv + edges.csv)');
    });
    document.getElementById('exp-json').addEventListener('click', function () {
      triggerDownload('network-graphology.json', IO.toGraphologyJSON(state.graph), 'application/json;charset=utf-8');
      showToast(tr('toastExported') + ' (.json)');
    });
    document.getElementById('exp-png').addEventListener('click', exportPNG);
    document.getElementById('exp-svg').addEventListener('click', function () {
      var built = buildExportSVGString();
      triggerDownload('network-graph.svg', built.svg, 'image/svg+xml;charset=utf-8');
      showToast(tr('toastExported') + ' (.svg)');
    });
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
          '<div class="io-compat">yohman/26-2-Dataviz Week 12 Activity 1 の配布ファイルから実ファイル読込を試せます。</div>' +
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
        .then(function (r) { return r.text(); })
        .then(function (txt) {
          applyImportedFiles([{ name: 'week12-mentions.gexf', text: txt }]);
          closeModal();
        })
        .catch(function () { loadPreset('mentions'); closeModal(); });
    });

    document.getElementById('imp-sample-csv').addEventListener('click', function () {
      Promise.all([
        fetch('samples/week12-nodes.csv').then(function (r) { return r.text(); }),
        fetch('samples/week12-edges.csv').then(function (r) { return r.text(); })
      ]).then(function (arr) {
        applyImportedFiles([
          { name: 'week12-nodes.csv', text: arr[0] },
          { name: 'week12-edges.csv', text: arr[1] }
        ]);
        closeModal();
      }).catch(function () { loadPreset('mentions'); closeModal(); });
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
      var res = IO.parseFiles(items, state.graph);
      if (!res || !res.graph) return;
      state.presetId = null;
      state.graph = res.graph;
      state.selectedNodeId = null;
      state.selectedEdgeId = null;
      state.connectSourceId = null;
      state.layout = 'force';
      document.querySelectorAll('[data-layout]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-layout') === 'force');
      });
      legendNodeInput.value = pickBi(state.graph.legend.node);
      legendEdgeInput.value = pickBi(state.graph.legend.edge);
      renderPresetMenu();
      var hasPos = state.graph.nodes.some(function (n) { return isFinite(n.x) && isFinite(n.y); });
      rebuildGraphRender({ normalizeCoords: hasPos, preservePositions: hasPos, fit: true });
      showToast(tr('toastLoaded') + ' (' + res.format.toUpperCase() + ' · ' + state.graph.nodes.length + ' nodes)');
    } catch (err) {
      showToast('Parse error: ' + err.message);
    }
  }

  /* ========================================================================
     Preset Loading & Language Sync
     ======================================================================== */

  function loadPreset(id) {
    state.presetId = id;
    var p = Presets.clone(id);
    state.graph = p;
    state.sizeBy = p.sizeBy || 'degree';
    sizeSelect.value = state.sizeBy;
    state.selectedNodeId = null;
    state.selectedEdgeId = null;
    state.connectSourceId = null;
    state.layout = 'force';
    document.querySelectorAll('[data-layout]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-layout') === 'force');
    });

    p.nodes.forEach(function (n) { state.enteringNodeIds.add(n.id); });
    legendNodeInput.value = pickBi(p.legend.node);
    legendEdgeInput.value = pickBi(p.legend.edge);
    renderPresetMenu();
    rebuildGraphRender({ normalizeCoords: true, preservePositions: true, fit: true });
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = tr(el.getAttribute('data-i18n'));
    });
    document.getElementById('st-play-label').textContent = tr('thumbPlay');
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
    return escAttr(s).replace(/'/g, '&apos;');
  }

  /* ========================================================================
     Wiring & Boot
     ======================================================================== */

  function bindEvents() {
    presetPillBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      togglePresetMenu();
    });

    btnRenameGraph.addEventListener('click', function (e) {
      e.stopPropagation();
      startRenameGraph();
    });

    presetRenameInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); commitRenameGraph(true); }
      else if (e.key === 'Escape') { e.preventDefault(); commitRenameGraph(false); }
    });

    presetRenameInput.addEventListener('blur', function () {
      commitRenameGraph(true);
    });

    btnNewCanvas.addEventListener('click', function (e) {
      e.stopPropagation();
      togglePresetMenu(false);
      loadPreset('blank');
      showToast(tr('toastNewCanvas'));
    });

    btnSettings.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleSettings();
    });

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
        state.graph.directed = btn.getAttribute('data-dir') === 'directed';
        rebuildGraphRender({ preservePositions: true });
      });
    });

    btnFit.addEventListener('click', fitToView);
    btnImport.addEventListener('click', openImportModal);
    btnExport.addEventListener('click', openExportModal);
    btnLang.addEventListener('click', toggleLang);
    btnTableToggle.addEventListener('click', function () { toggleDrawer(); });
    ddClose.addEventListener('click', function () { toggleDrawer(false); });

    sizeSelect.addEventListener('change', function () {
      state.sizeBy = sizeSelect.value;
      rebuildGraphRender({ preservePositions: true });
    });

    legendNodeInput.addEventListener('input', function () {
      if (state.graph && state.graph.legend) state.graph.legend.node[state.lang] = legendNodeInput.value;
    });

    legendEdgeInput.addEventListener('input', function () {
      if (state.graph && state.graph.legend) state.graph.legend.edge[state.lang] = legendEdgeInput.value;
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
        if (state.graph.nodes.length < 2) {
          addNodeAt(sz.cx - 80, sz.cy);
          addNodeAt(sz.cx + 80, sz.cy);
        }
        connectNodes(state.graph.nodes[0].id, state.graph.nodes[state.graph.nodes.length - 1].id);
      }
    });

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', function (e) { if (e.target === modalBackdrop) closeModal(); });

    var dragDepth = 0;
    window.addEventListener('dragenter', function (e) {
      if (e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files')) {
        e.preventDefault();
        dragDepth++;
        dropOverlay.classList.add('is-active');
      }
    });
    window.addEventListener('dragover', function (e) {
      if (e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files')) e.preventDefault();
    });
    window.addEventListener('dragleave', function () {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) dropOverlay.classList.remove('is-active');
    });
    window.addEventListener('drop', function (e) {
      dragDepth = 0;
      dropOverlay.classList.remove('is-active');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        e.preventDefault();
        importFileList(e.dataTransfer.files);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (global.WorkshopSlides && global.WorkshopSlides.isOpen()) return;
      if (modalBackdrop.classList.contains('is-open')) {
        if (e.key === 'Escape') closeModal();
        return;
      }
      if (e.key === 'Escape') {
        if (state.presetMenuOpen || state.settingsOpen) { closePopovers(); return; }
        if (state.drawerOpen) { toggleDrawer(false); return; }
      }
      var tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'v' || e.key === 'V') setMode('select');
      else if (e.key === 'c' || e.key === 'C') setMode('connect');
      else if (e.key === 'a' || e.key === 'A') setMode('add');
      else if (e.key === '0') fitToView();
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
    loadPreset('mentions');
    applyLanguage();
    var params = new URLSearchParams(global.location.search || '');
    var qPreset = params.get('preset');
    if (qPreset && Presets.PRESETS[qPreset]) loadPreset(qPreset);
    if (params.get('lang') === 'en') toggleLang();
    if (params.get('drawer') === '1') toggleDrawer(true);
    if (params.get('settings') === '1') toggleSettings(true);
    if (params.get('presets') === '1') togglePresetMenu(true);
  }

  global.NetGraphApp = {
    loadPreset: loadPreset,
    getLang: function () { return state.lang; },
    toggleLang: toggleLang,
    onLangChange: function (fn) { state.langListeners.push(fn); },
    openExport: openExportModal,
    openImport: openImportModal,
    toggleDrawer: toggleDrawer
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
