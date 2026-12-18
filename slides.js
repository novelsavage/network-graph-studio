/* ==========================================================================
   slides.js — 8-Frame Cardless 1920x1080 Presentation Overlay
   Triggered from Top-Right Mini Thumbnail with Seamless FLIP Expand/Collapse
   ========================================================================== */

(function (global) {
  'use strict';

  var FLIP_DURATION = 520;
  var FLIP_EASING = 'cubic-bezier(.22, 1, .36, 1)';
  var LEAVE_DURATION = 160;

  var triggerBtn = document.getElementById('slide-trigger');
  var stThumb = document.getElementById('st-thumb');
  var stLiveStage = document.getElementById('st-live-stage');
  var overlayEl = document.getElementById('slide-overlay');
  var stageEl = document.getElementById('slide-stage');
  var progressBar = document.getElementById('slide-progress-bar');
  var shPrev = document.getElementById('sh-prev');
  var shNext = document.getElementById('sh-next');
  var shCur = document.getElementById('sh-cur');
  var shTotal = document.getElementById('sh-total');
  var shCounter = document.getElementById('sh-counter');
  var shOverview = document.getElementById('sh-overview');
  var shFs = document.getElementById('sh-fs');
  var shLang = document.getElementById('sh-lang');
  var shClose = document.getElementById('sh-close');
  var ovEl = document.getElementById('slide-ov');
  var ovTitle = document.getElementById('slide-ov-title');
  var ovGrid = document.getElementById('slide-ov-grid');
  var ovClose = document.getElementById('slide-ov-close');

  var isOpen = false;
  var isClosing = false;
  var curIndex = 0;
  var currentScale = 1;
  var s06Step = 0;
  var s06AutoTimer = null;

  function injectSlideExtStyles() {
    if (document.getElementById('ng-slide-ext-css')) return;
    var st = document.createElement('style');
    st.id = 'ng-slide-ext-css';
    st.textContent = [
      '.s03-wrap{width:100%;height:100%;display:flex;flex-direction:column;gap:10px;min-width:0;min-height:0;}',
      '.s03-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}',
      '.s03-pills{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '.s03-pill{padding:7px 16px;border-radius:999px;border:1.5px solid var(--rule);background:var(--surface);color:var(--sub);font-size:17px;font-weight:800;cursor:pointer;transition:all 160ms ease;white-space:nowrap;}',
      '.s03-pill:hover{border-color:var(--blue);color:var(--ink);transform:translateY(-1px);}',
      '.s03-pill.is-active{background:var(--t-blue-bg);border-color:var(--blue);color:var(--t-blue-ink);}',
      '.s03-pill.is-star.is-active{background:#fdeae8;border-color:#b03f2b;color:#7a1e10;}',
      '.s03-pill.is-sub.is-active{background:#f2e8f7;border-color:#8a4f9e;color:#4f2261;}',
      '.s03-pill.is-nav-on{background:var(--ink);border-color:var(--ink);color:#fff;}',
      '.s03-svg-box{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative;}',
      '#s03-svg{width:100%;height:100%;max-height:575px;user-select:none;touch-action:none;overflow:visible;}',
      '.s03-node{cursor:grab;transition:opacity 180ms ease;}',
      '.s03-node:active{cursor:grabbing;}',
      '.s03-edge{transition:opacity 180ms ease;}',
      '.s03-lbl-halo{paint-order:stroke;stroke:#f5f4ef;stroke-width:5.5px;stroke-linejoin:round;}',
      '.s03-status{height:34px;line-height:34px;font-size:19px;font-weight:700;color:var(--sub);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.s03-status strong{color:var(--ink);}',
      '.s04-step{transition:opacity 280ms cubic-bezier(.22,1,.36,1),transform 280ms cubic-bezier(.22,1,.36,1),background 200ms ease,border-color 200ms ease;}',
      '.s04-step.is-hidden{opacity:0;transform:translateY(14px);pointer-events:none;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function lang() {
    return (global.NetGraphApp && global.NetGraphApp.getLang()) || 'ja';
  }

  function t(ja, en) {
    return lang() === 'ja' ? ja : en;
  }

  function isReducedMotion() {
    return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function fitStage() {
    var vw = global.innerWidth || 1920;
    var vh = global.innerHeight || 1080;
    currentScale = Math.min(vw / 1920, vh / 1080);
    stageEl.style.transform = 'translate(-50%, -50%) scale(' + currentScale.toFixed(5) + ')';
    fitThumb();
  }

  function fitThumb() {
    if (!stThumb || !stLiveStage) return;
    var w = stThumb.clientWidth || stThumb.offsetWidth;
    if (w <= 0) return;
    var sc = w / 1920;
    stLiveStage.style.transform = 'scale(' + sc.toFixed(6) + ')';
  }

  function renderThumbPreview() {
    if (!stLiveStage || !FRAMES[0]) return;
    stLiveStage.innerHTML = FRAMES[0].render();
    /* Strip FLIP keys & animations inside thumbnail so they never affect main stage */
    stLiveStage.querySelectorAll('[data-k]').forEach(function (el) { el.removeAttribute('data-k'); });
    stLiveStage.querySelectorAll('[data-in]').forEach(function (el) { el.removeAttribute('data-in'); });
    fitThumb();
  }

  function buildSlideArrow(x1, y1, tipX, tipY, sw, col, opacity, directed) {
    var dx = tipX - x1, dy = tipY - y1, d = Math.hypot(dx, dy) || 1;
    var ux = dx / d, uy = dy / d;
    var opAttr = opacity != null ? ' opacity="' + opacity + '"' : '';
    if (!directed) {
      return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + tipX.toFixed(1) + '" y2="' + tipY.toFixed(1) + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="butt"' + opAttr + '/>';
    }
    var hl = Math.max(18, sw * 2.3 + 9);
    var hw = Math.max(9, sw * 1.05 + 4.5);
    var endX = tipX - ux * (hl * 0.72);
    var endY = tipY - uy * (hl * 0.72);
    var nx = -uy, ny = ux;
    var bx = tipX - ux * hl, by = tipY - uy * hl;
    var lx = bx + nx * hw, ly = by + ny * hw;
    var rx = bx - nx * hw, ry = by - ny * hw;
    var ntx = tipX - ux * (hl * 0.78), nty = tipY - uy * (hl * 0.78);
    var headD = 'M' + tipX.toFixed(1) + ',' + tipY.toFixed(1) +
      ' L' + lx.toFixed(1) + ',' + ly.toFixed(1) +
      ' L' + ntx.toFixed(1) + ',' + nty.toFixed(1) +
      ' L' + rx.toFixed(1) + ',' + ry.toFixed(1) + ' Z';
    return (
      '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + endX.toFixed(1) + '" y2="' + endY.toFixed(1) + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="butt"' + opAttr + '/>' +
      '<path d="' + headD + '" fill="' + col + '"' + opAttr + '/>'
    );
  }

  /* ========================================================================
     8 Frames Definition — Clean Editorial, Real Visuals, Zero Card Clutter
     ======================================================================== */

  var FRAMES = [
    /* 01 — Title Monument */
    {
      id: 's01',
      num: '01',
      title: function () { return t('ネットワークとは？', 'What Is a Network?'); },
      render: function () {
        return (
          '<div class="sf-center">' +
            '<svg class="s01-bg" viewBox="0 0 1920 1080" aria-hidden="true">' +
              '<g stroke="#dedcd3" stroke-width="2.5" fill="none">' +
                '<line x1="210" y1="260" x2="470" y2="170"/>' +
                '<line x1="470" y1="170" x2="620" y2="390"/>' +
                '<line x1="210" y1="260" x2="360" y2="540"/>' +
                '<line x1="360" y1="540" x2="620" y2="390"/>' +
                '<line x1="1420" y1="210" x2="1670" y2="320"/>' +
                '<line x1="1420" y1="210" x2="1320" y2="470"/>' +
                '<line x1="1670" y1="320" x2="1560" y2="620"/>' +
                '<line x1="1320" y1="470" x2="1560" y2="620"/>' +
                '<line x1="1560" y1="620" x2="1740" y2="790"/>' +
                '<line x1="260" y1="820" x2="540" y2="760"/>' +
                '<line x1="540" y1="760" x2="360" y2="540"/>' +
              '</g>' +
              '<g>' +
                '<circle cx="210" cy="260" r="14" fill="#2b62a0" opacity="0.42"/>' +
                '<circle cx="470" cy="170" r="19" fill="#2f7d4a" opacity="0.42"/>' +
                '<circle cx="620" cy="390" r="16" fill="#b03f2b" opacity="0.42"/>' +
                '<circle cx="360" cy="540" r="13" fill="#8a4f9e" opacity="0.42"/>' +
                '<circle cx="260" cy="820" r="12" fill="#9e6714" opacity="0.42"/>' +
                '<circle cx="540" cy="760" r="15" fill="#2b62a0" opacity="0.42"/>' +
                '<circle cx="1420" cy="210" r="18" fill="#2f7d4a" opacity="0.42"/>' +
                '<circle cx="1670" cy="320" r="14" fill="#2b62a0" opacity="0.42"/>' +
                '<circle cx="1320" cy="470" r="22" fill="#b03f2b" opacity="0.42"/>' +
                '<circle cx="1560" cy="620" r="16" fill="#8a4f9e" opacity="0.42"/>' +
                '<circle cx="1740" cy="790" r="13" fill="#9e6714" opacity="0.42"/>' +
              '</g>' +
            '</svg>' +
            '<h1 class="s01-title" data-k="hero-title" data-in="rise" data-delay="70">' +
              t('<span class="hl hl-b">ネットワーク</span>とは？', 'What Is a <span class="hl hl-b">Network</span>?') +
            '</h1>' +
            '<p class="s01-sub" data-in="rise" data-delay="150">' +
              t('ネットワークグラフ入門 · AUDIOGRAPH · ツール実演', 'Network Graphs · AUDIOGRAPH · Live Workbench') +
            '</p>' +
            '<div class="s01-byline" data-in="fade" data-delay="220">' +
              '<div class="s-avatar"><img src="assets/mori-icon.jpg" alt="Moriumi Maeda"></div>' +
              '<span>' + t('前田 守海 (SA)', 'Moriumi Maeda (SA)') + '</span>' +
              '<span style="opacity:.4">·</span>' +
              '<span style="font-family:var(--font-mono);font-size:24px;">2026.12.18</span>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* 02 — Bar Chart vs Network Graph (Cardless) */
    {
      id: 's02',
      num: '02',
      title: function () { return t('大きさではなく、つながりの構造を見る', 'Structure Over Individual Size'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                t('個別の<span class="hl hl-a">大きさ</span>ではなく、関係の<span class="hl hl-b">構造</span>を見る。', 'Not individual <span class="hl hl-a">size</span> — the <span class="hl hl-b">structure</span> of ties.') +
              '</h1>' +
            '</div>' +
            '<div class="s02-grid">' +
              '<div class="s02-col" data-in="rise" data-delay="110">' +
                '<h2 class="s02-col-label">' + t('棒グラフ', 'Bar Chart') + '</h2>' +
                '<svg viewBox="0 0 480 300" style="width:100%;height:auto;" aria-hidden="true">' +
                  '<line x1="30" y1="246" x2="450" y2="246" stroke="#c8c6bc" stroke-width="3"/>' +
                  '<rect x="58"  y="128" width="58" height="118" rx="10" fill="#d8d6cc"/>' +
                  '<rect x="138" y="84"  width="58" height="162" rx="10" fill="#d8d6cc"/>' +
                  '<rect x="218" y="146" width="58" height="100" rx="10" fill="#f6e7c6" stroke="#9e6714" stroke-width="3"/>' +
                  '<rect x="298" y="64"  width="58" height="182" rx="10" fill="#d8d6cc"/>' +
                  '<rect x="378" y="172" width="58" height="74"  rx="10" fill="#d8d6cc"/>' +
                  '<g font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#62635b" text-anchor="middle">' +
                    '<text x="87" y="280">A</text><text x="167" y="280">B</text><text x="247" y="280" fill="#9e6714">C</text><text x="327" y="280">D</text><text x="407" y="280">E</text>' +
                  '</g>' +
                '</svg>' +
                '<p class="s02-col-note">' + t('C は真ん中くらいの値にしか見えない', 'C looks ordinary in the middle') + '</p>' +
              '</div>' +

              '<div class="s02-arrow" data-in="pop" data-delay="170">→</div>' +

              '<div class="s02-col" data-in="rise" data-delay="190">' +
                '<h2 class="s02-col-label" style="color:var(--blue);">' + t('ネットワークグラフ', 'Network Graph') + '</h2>' +
                '<svg viewBox="0 0 640 310" style="width:100%;height:auto;" aria-hidden="true">' +
                  '<g stroke="#2b62a0" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round">' +
                    '<line x1="95" y1="88" x2="205" y2="225"/>' +
                    '<line x1="95" y1="88" x2="315" y2="155"/>' +
                    '<line x1="205" y1="225" x2="315" y2="155"/>' +
                    '<line x1="315" y1="155" x2="455" y2="95" stroke="#b03f2b" stroke-opacity="0.88" stroke-width="6.5"/>' +
                    '<line x1="315" y1="155" x2="485" y2="230" stroke="#b03f2b" stroke-opacity="0.88" stroke-width="6.5"/>' +
                    '<line x1="455" y1="95" x2="485" y2="230"/>' +
                    '<line x1="455" y1="95" x2="585" y2="160"/>' +
                  '</g>' +
                  '<circle cx="95"  cy="88"  r="30" fill="#2b62a0" stroke="#f5f4ef" stroke-width="5"/>' +
                  '<circle cx="205" cy="225" r="32" fill="#2b62a0" stroke="#f5f4ef" stroke-width="5"/>' +
                  '<circle cx="315" cy="155" r="40" fill="#b03f2b" stroke="#f5f4ef" stroke-width="6"/>' +
                  '<circle cx="455" cy="95"  r="32" fill="#2f7d4a" stroke="#f5f4ef" stroke-width="5"/>' +
                  '<circle cx="485" cy="230" r="28" fill="#2f7d4a" stroke="#f5f4ef" stroke-width="5"/>' +
                  '<circle cx="585" cy="160" r="25" fill="#2f7d4a" stroke="#f5f4ef" stroke-width="5"/>' +
                  '<g font-family="JetBrains Mono, monospace" font-size="24" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central">' +
                    '<text x="95" y="88">A</text><text x="205" y="225">B</text><text x="315" y="155">C</text><text x="455" y="95">D</text><text x="485" y="230">E</text><text x="585" y="160">F</text>' +
                  '</g>' +
                '</svg>' +
                '<div class="s02-tags">' +
                  '<span class="s-tag hl-c" data-in="pop" data-delay="250">' + t('急所 / Bridge (C)', 'Bridge (C)') + '</span>' +
                  '<span class="s-tag hl-b" data-in="pop" data-delay="300">' + t('ハブ / Hub', 'Hub') + '</span>' +
                  '<span class="s-tag hl-g" data-in="pop" data-delay="350">' + t('派閥 / Cluster', 'Cluster') + '</span>' +
                  '<span class="s-tag hl-p" data-in="pop" data-delay="400">' + t('連鎖 / Cascade', 'Cascade') + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* 03 — Real Case 1: Web Links & Search Engines (26-2-Dataviz PageRank) */
    {
      id: 's03',
      num: '03',
      title: function () { return t('実例① 検索エンジンと Web のリンク構造', 'Case 1: Search Engines & Web Links'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                t('検索エンジンは、Webを<span class="hl hl-b">リンクの網</span>で順位づける。', 'Search engines rank the Web as a <span class="hl hl-b">link network</span>.') +
              '</h1>' +
            '</div>' +
            '<div class="case-stage">' +
              '<div class="case-media" data-in="fade" data-delay="100">' +
                '<div class="s03-wrap">' +
                  '<div class="s03-toolbar">' +
                    '<div class="s03-pills">' +
                      '<button type="button" class="s03-pill is-active" data-s03-focus="all">' + t('全体 (11)', 'All (11)') + '</button>' +
                      '<button type="button" class="s03-pill is-star" data-s03-focus="viewer">' + t('★ viewer (4.9%)', '★ viewer (4.9%)') + '</button>' +
                      '<button type="button" class="s03-pill is-sub" data-s03-focus="activity">' + t('対比: activity (1.7%)', 'Contrast: activity (1.7%)') + '</button>' +
                    '</div>' +
                    '<div class="s03-pills">' +
                      '<button type="button" class="s03-pill" id="s03-nav-toggle">' + t('共通ナビ線', 'Global Nav') + '</button>' +
                      '<button type="button" class="s03-pill" id="s03-reset" title="' + t('位置をリセット', 'Reset layout') + '">↺</button>' +
                    '</div>' +
                  '</div>' +
                  '<div class="s03-svg-box">' +
                    '<svg id="s03-svg" viewBox="0 0 980 590" aria-label="' + t('26-2-Dataviz サイトの PageRank インタラクティブ図', 'Interactive PageRank graph of 26-2-Dataviz') + '"></svg>' +
                  '</div>' +
                  '<div class="s03-status" id="s03-status"></div>' +
                '</div>' +
              '</div>' +
              '<div class="case-copy" data-in="rise" data-delay="160">' +
                '<div class="case-kv is-b">' +
                  '<p class="case-line"><span>' + t('点：', 'Node: ') + '</span>' + t('授業サイトの各ページ（実測）', 'Course site page (live)') + '</p>' +
                  '<p class="case-line"><span>' + t('矢印：', 'Arrow: ') + '</span>' + t('ページ間のリンク (PageRank)', 'Hyperlink (PageRank)') + '</p>' +
                '</div>' +
                '<p class="case-point">' +
                  t('<strong>activity-results (1.7%)</strong> は周辺から2本指されても小さいまま。一方 <strong>viewer.html (4.9% / 5位)</strong> は巨大ハブ <strong>resources.html (18.9%)</strong> から<strong>1本</strong>指されただけで跳ね上がる。<br>「何本か」より「誰から指されるか」が順位を決める。',
                    '<strong>activity-results (1.7%)</strong> gets 2 peripheral links and stays small, while <strong>viewer.html (4.9%, #5)</strong> gets just 1 link from hub <strong>resources.html (18.9%)</strong>.<br>Who links to you matters more than raw count.') +
                '</p>' +
                '<p class="case-cite">' +
                  t('yohman.github.io/26-2-Dataviz 実測リンク構造（主要11ページ抜粋 · PageRank d = 0.85）',
                    'yohman.github.io/26-2-Dataviz live structure (11 key pages · PageRank d = 0.85)') +
                '</p>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        var VB_W = 980, VB_H = 590;
        var baseNodes = [
          { id: 'index', label: 'index.html', pr: 19.6, r: 62, x: 385, y: 175, role: 'hub',
            ja: '<strong>index.html · 19.6% (1位)</strong> — 4大ハブの筆頭。全ページのヘッダーから集約',
            en: '<strong>index.html · 19.6% (#1)</strong> — Top hub linked from global header across pages' },
          { id: 'resources', label: 'resources.html', pr: 18.9, r: 61, x: 615, y: 175, role: 'hub',
            ja: '<strong>resources.html · 18.9% (2位)</strong> — 巨大ハブ。ここからの1本が viewer.html を5位へ',
            en: '<strong>resources.html · 18.9% (#2)</strong> — Massive hub whose single link lifts viewer.html to #5' },
          { id: 'gallery', label: 'gallery.html', pr: 18.3, r: 58, x: 385, y: 405, role: 'hub',
            ja: '<strong>gallery.html · 18.3% (3位)</strong> — 4大ハブ。共通ナビに加え課題提出からも流入',
            en: '<strong>gallery.html · 18.3% (#3)</strong> — Major hub receiving global nav & homework links' },
          { id: 'agenda', label: 'agenda.html', pr: 18.1, r: 58, x: 615, y: 405, role: 'hub',
            ja: '<strong>agenda.html · 18.1% (4位)</strong> — 4大ハブ。各教材やビューアからの戻り先',
            en: '<strong>agenda.html · 18.1% (#4)</strong> — Major hub receiving return links from guides & viewer' },
          { id: 'viewer', label: 'viewer.html', pr: 4.9, r: 42, x: 865, y: 138, role: 'star', labelPos: 'top',
            ja: '<strong>viewer.html · 4.9% (5位)</strong> — 被リンク1本だけでも resources.html 発のため高スコア！',
            en: '<strong>viewer.html · 4.9% (#5)</strong> — Only 1 incoming link, yet scores 4.9% via resources.html' },
          { id: 'gis', label: 'week11-gis-guide', pr: 2.6, r: 30, x: 865, y: 350, role: 'gis', labelPos: 'top',
            ja: '<strong>week11-gis-guide · 2.6%</strong> — W11 地図クラスターの中心。課題提出へ接続',
            en: '<strong>week11-gis-guide · 2.6%</strong> — Center of Week 11 GIS cluster, linking to homework' },
          { id: 'hw', label: 'homework-submit', pr: 1.3, r: 24, x: 785, y: 505, role: 'task',
            ja: '<strong>homework-submit · 1.3%</strong> — W11ガイドからリンクされ gallery.html へ',
            en: '<strong>homework-submit · 1.3%</strong> — Linked from W11 guide, points onward to gallery.html' },
          { id: 'actRes', label: 'activity-results', pr: 1.7, r: 27, x: 180, y: 475, role: 'sub',
            ja: '<strong>activity-results · 1.7%</strong> — 周辺から被リンク2本あっても 1.7% にとどまる',
            en: '<strong>activity-results · 1.7%</strong> — 2 incoming links from peripheral pages still yield 1.7%' },
          { id: 'actSub', label: 'activity-submit', pr: 1.6, r: 26, x: 84, y: 318, role: 'sub',
            ja: '<strong>activity-submit · 1.6%</strong> — activity-results と相互リンクする提出ページ',
            en: '<strong>activity-submit · 1.6%</strong> — Peripheral submit page mutually linked with results' },
          { id: 'csv', label: 'csv-preview', pr: 1.1, r: 23, x: 196, y: 175, role: 'sub',
            ja: '<strong>csv-preview · 1.1%</strong> — pokemon-variables からのリンク先',
            en: '<strong>csv-preview · 1.1%</strong> — Data preview page linked from pokemon-variables' },
          { id: 'poke', label: 'pokemon-variables', pr: 0.8, r: 21, x: 94, y: 74, role: 'sub',
            ja: '<strong>pokemon-variables · 0.8%</strong> — 周辺ページ。csv-preview と activity-results へリンク',
            en: '<strong>pokemon-variables · 0.8%</strong> — Peripheral page linking to csv-preview & activity-results' }
        ];

        var palette = {
          hub:  { fill: '#e6effc', stroke: '#2b62a0', ink: '#103466', sw: 4.5 },
          star: { fill: '#fdeae8', stroke: '#b03f2b', ink: '#7a1e10', sw: 5 },
          gis:  { fill: '#e4f3e9', stroke: '#2f7d4a', ink: '#154727', sw: 3.5 },
          task: { fill: '#faeed7', stroke: '#9e6714', ink: '#5c3906', sw: 3.5 },
          sub:  { fill: '#f2e8f7', stroke: '#8a4f9e', ink: '#4f2261', sw: 3.5 }
        };

        var edges = [
          { s: 'resources', t: 'viewer', kind: 'hero', curve: 0 },
          { s: 'viewer', t: 'agenda', kind: 'main', curve: 0 },
          { s: 'index', t: 'resources', kind: 'hub', curve: 0 },
          { s: 'index', t: 'gallery', kind: 'hub', curve: 0 },
          { s: 'index', t: 'agenda', kind: 'hub', curve: 0 },
          { s: 'resources', t: 'gallery', kind: 'hub', curve: 0 },
          { s: 'resources', t: 'agenda', kind: 'hub', curve: 0 },
          { s: 'gallery', t: 'agenda', kind: 'hub', curve: 0 },
          { s: 'gis', t: 'hw', kind: 'main', curve: 0 },
          { s: 'hw', t: 'gallery', kind: 'main', curve: 0 },
          { s: 'actSub', t: 'actRes', kind: 'main', curve: 20 },
          { s: 'actRes', t: 'actSub', kind: 'main', curve: 20 },
          { s: 'poke', t: 'csv', kind: 'main', curve: 0 },
          { s: 'poke', t: 'actRes', kind: 'main', curve: 0 },
          /* Global header nav links (shown when toggle is ON) */
          { s: 'resources', t: 'index', kind: 'nav', curve: 24 },
          { s: 'gallery', t: 'index', kind: 'nav', curve: 24 },
          { s: 'agenda', t: 'index', kind: 'nav', curve: 28 },
          { s: 'gallery', t: 'resources', kind: 'nav', curve: 28 },
          { s: 'agenda', t: 'resources', kind: 'nav', curve: 24 },
          { s: 'agenda', t: 'gallery', kind: 'nav', curve: 24 },
          { s: 'viewer', t: 'index', kind: 'nav', curve: -36 },
          { s: 'viewer', t: 'gallery', kind: 'nav', curve: 32 },
          { s: 'hw', t: 'index', kind: 'nav', curve: 34 },
          { s: 'hw', t: 'agenda', kind: 'nav', curve: 0 },
          { s: 'csv', t: 'index', kind: 'nav', curve: 0 },
          { s: 'csv', t: 'resources', kind: 'nav', curve: -28 },
          { s: 'csv', t: 'agenda', kind: 'nav', curve: 18 },
          { s: 'actSub', t: 'index', kind: 'nav', curve: 0 },
          { s: 'actSub', t: 'agenda', kind: 'nav', curve: -26 },
          { s: 'actRes', t: 'index', kind: 'nav', curve: 20 },
          { s: 'actRes', t: 'agenda', kind: 'nav', curve: 24 },
          { s: 'poke', t: 'index', kind: 'nav', curve: -20 },
          { s: 'gis', t: 'agenda', kind: 'nav', curve: 0 }
        ];

        var nodes = baseNodes.map(function (n) { return Object.assign({}, n); });
        var nodeMap = {};
        nodes.forEach(function (n) { nodeMap[n.id] = n; });

        var svgEl = frameEl.querySelector('#s03-svg');
        var statusEl = frameEl.querySelector('#s03-status');
        var navToggleBtn = frameEl.querySelector('#s03-nav-toggle');
        var resetBtn = frameEl.querySelector('#s03-reset');
        var focusBtns = frameEl.querySelectorAll('[data-s03-focus]');

        var focusMode = 'all';
        var showNav = false;
        var hoverId = null;
        var selectedId = null;

        function computeEdgePath(e) {
          var a = nodeMap[e.s], b = nodeMap[e.t];
          var dx = b.x - a.x, dy = b.y - a.y;
          var dist = Math.hypot(dx, dy) || 1;
          var ux = dx / dist, uy = dy / dist;
          var nx = -uy, ny = ux;
          var c = e.curve || 0;
          var mx = (a.x + b.x) / 2 + nx * c;
          var my = (a.y + b.y) / 2 + ny * c;

          var d1x = mx - a.x, d1y = my - a.y, l1 = Math.hypot(d1x, d1y) || 1;
          var x1 = a.x + (d1x / l1) * (a.r + 3);
          var y1 = a.y + (d1y / l1) * (a.r + 3);

          var d2x = b.x - mx, d2y = b.y - my, l2 = Math.hypot(d2x, d2y) || 1;
          var padEnd = e.kind === 'hero' ? 14 : 11;
          var x2 = b.x - (d2x / l2) * (b.r + padEnd);
          var y2 = b.y - (d2y / l2) * (b.r + padEnd);

          return c === 0
            ? 'M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ',' + y2.toFixed(1)
            : 'M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Q' + mx.toFixed(1) + ',' + my.toFixed(1) + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1);
        }

        function buildGraphDom() {
          var defs =
            '<defs>' +
              '<marker id="s03-m-hero" viewBox="0 -5 10 10" refX="8" refY="0" markerWidth="11" markerHeight="11" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,-4.6 L9.5,0 L0,4.6 Z" fill="#b03f2b"/></marker>' +
              '<marker id="s03-m-main" viewBox="0 -5 10 10" refX="8" refY="0" markerWidth="9" markerHeight="9" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,-4.2 L9,0 L0,4.2 Z" fill="#4a4b45"/></marker>' +
              '<marker id="s03-m-hub" viewBox="0 -5 10 10" refX="8" refY="0" markerWidth="8.5" markerHeight="8.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,-4 L8.5,0 L0,4 Z" fill="#6b82a3"/></marker>' +
              '<marker id="s03-m-nav" viewBox="0 -5 10 10" refX="8" refY="0" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,-3.5 L8,0 L0,3.5 Z" fill="#9c9b91"/></marker>' +
            '</defs>';

          var edgeHtml = '<g id="s03-edges">';
          edges.forEach(function (e, idx) {
            var isHero = e.kind === 'hero';
            var isHub = e.kind === 'hub';
            var isNav = e.kind === 'nav';
            var stroke = isHero ? '#b03f2b' : isHub ? '#6b82a3' : isNav ? '#9c9b91' : '#4a4b45';
            var sw = isHero ? 5.5 : isHub ? 2.4 : isNav ? 1.5 : 2.8;
            var marker = isHero ? 's03-m-hero' : isHub ? 's03-m-hub' : isNav ? 's03-m-nav' : 's03-m-main';
            var dash = isNav ? ' stroke-dasharray="5 5"' : '';
            edgeHtml += '<path class="s03-edge" data-eid="' + idx + '" data-kind="' + e.kind + '" d="' + computeEdgePath(e) + '" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linecap="round"' + dash + ' marker-end="url(#' + marker + ')"/>';
          });
          edgeHtml += '</g>';

          var nodeHtml = '<g id="s03-nodes">';
          nodes.forEach(function (n) {
            var p = palette[n.role];
            nodeHtml += '<g class="s03-node" data-nid="' + n.id + '" transform="translate(' + n.x + ',' + n.y + ')">';
            nodeHtml += '<circle class="s03-halo" r="' + (n.r + 9) + '" fill="none" stroke="' + p.stroke + '" stroke-width="3.5" opacity="0"/>';
            nodeHtml += '<circle r="' + n.r + '" fill="' + p.fill + '" stroke="' + p.stroke + '" stroke-width="' + p.sw + '"/>';
            if (n.role === 'hub') {
              nodeHtml += '<text y="-10" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" fill="' + p.ink + '">' + n.label + '</text>';
              nodeHtml += '<text y="19" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="27" font-weight="800" fill="' + p.ink + '">' + n.pr.toFixed(1) + '%</text>';
            } else {
              var fs = n.role === 'star' ? 23 : (n.r >= 27 ? 15 : 13.5);
              var lblY = n.labelPos === 'top' ? -(n.r + 12) : (n.r + 22);
              nodeHtml += '<text y="' + Math.round(fs * 0.35) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="' + fs + '" font-weight="800" fill="' + p.ink + '">' + n.pr.toFixed(1) + '%</text>';
              nodeHtml += '<text class="s03-lbl-halo" y="' + lblY + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="' + (n.role === 'star' ? 18 : 15) + '" font-weight="800" fill="#1a1b18">' + n.label + '</text>';
            }
            nodeHtml += '</g>';
          });
          nodeHtml += '</g>';

          svgEl.innerHTML = defs + edgeHtml + nodeHtml;
        }

        function updatePositions() {
          svgEl.querySelectorAll('.s03-edge').forEach(function (el) {
            var e = edges[Number(el.getAttribute('data-eid'))];
            el.setAttribute('d', computeEdgePath(e));
          });
          svgEl.querySelectorAll('.s03-node').forEach(function (el) {
            var n = nodeMap[el.getAttribute('data-nid')];
            el.setAttribute('transform', 'translate(' + n.x.toFixed(1) + ',' + n.y.toFixed(1) + ')');
          });
        }

        function updateHighlight() {
          var activeId = hoverId || selectedId;
          var hiNodes = new Set();
          var hiEdges = new Set();

          if (activeId) {
            hiNodes.add(activeId);
            edges.forEach(function (e, idx) {
              if (!showNav && e.kind === 'nav') return;
              if (e.s === activeId || e.t === activeId) {
                hiEdges.add(idx);
                hiNodes.add(e.s);
                hiNodes.add(e.t);
              }
            });
          } else if (focusMode === 'viewer') {
            ['resources', 'viewer', 'agenda'].forEach(function (id) { hiNodes.add(id); });
            edges.forEach(function (e, idx) {
              if ((e.s === 'resources' && e.t === 'viewer') || (e.s === 'viewer' && e.t === 'agenda')) {
                hiEdges.add(idx);
              }
            });
          } else if (focusMode === 'activity') {
            ['actRes', 'actSub', 'poke'].forEach(function (id) { hiNodes.add(id); });
            edges.forEach(function (e, idx) {
              if (e.kind !== 'nav' && hiNodes.has(e.s) && hiNodes.has(e.t)) {
                hiEdges.add(idx);
              }
            });
          }

          var hasFilter = Boolean(activeId) || focusMode !== 'all';

          svgEl.querySelectorAll('.s03-edge').forEach(function (el) {
            var idx = Number(el.getAttribute('data-eid'));
            var e = edges[idx];
            if (e.kind === 'nav' && !showNav) {
              el.style.display = 'none';
              return;
            }
            el.style.display = '';
            var baseOp = e.kind === 'nav' ? 0.45 : e.kind === 'hub' ? 0.65 : 0.92;
            if (!hasFilter) {
              el.style.opacity = String(baseOp);
            } else {
              el.style.opacity = hiEdges.has(idx) ? '1' : '0.12';
            }
          });

          svgEl.querySelectorAll('.s03-node').forEach(function (el) {
            var id = el.getAttribute('data-nid');
            var halo = el.querySelector('.s03-halo');
            if (!hasFilter) {
              el.style.opacity = '1';
              if (halo) halo.setAttribute('opacity', '0');
            } else {
              var on = hiNodes.has(id);
              el.style.opacity = on ? '1' : '0.18';
              if (halo) halo.setAttribute('opacity', (id === activeId || (focusMode === 'viewer' && id === 'viewer') || (focusMode === 'activity' && id === 'actRes')) ? '0.65' : '0');
            }
          });

          if (activeId && nodeMap[activeId]) {
            statusEl.innerHTML = t(nodeMap[activeId].ja, nodeMap[activeId].en);
          } else if (focusMode === 'viewer') {
            statusEl.innerHTML = t(
              '<strong>viewer.html (4.9% / 5位)</strong> — 巨大ハブ resources.html (18.9%) からの1本だけで高順位に',
              '<strong>viewer.html (4.9%, #5)</strong> — A single link from hub resources.html (18.9%) lifts its rank'
            );
          } else if (focusMode === 'activity') {
            statusEl.innerHTML = t(
              '<strong>activity-results (1.7%)</strong> — 周辺ページから2本指されてもスコアは小さいまま',
              '<strong>activity-results (1.7%)</strong> — Even 2 links from peripheral pages yield a low score'
            );
          } else {
            statusEl.innerHTML = t(
              '点をドラッグして移動 · ホバー / クリックでリンクと PageRank を確認',
              'Drag nodes to move · Hover or click any page to inspect its links &amp; PageRank'
            );
          }
        }

        buildGraphDom();
        updateHighlight();

        /* Pointer drag & click / hover interaction */
        var dragState = null;
        function clientToSvg(cx, cy) {
          var rect = svgEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return { x: VB_W / 2, y: VB_H / 2 };
          return {
            x: Math.max(30, Math.min(VB_W - 30, (cx - rect.left) * (VB_W / rect.width))),
            y: Math.max(30, Math.min(VB_H - 40, (cy - rect.top) * (VB_H / rect.height)))
          };
        }

        svgEl.addEventListener('pointerdown', function (e) {
          var nodeEl = e.target.closest ? e.target.closest('.s03-node') : null;
          if (!nodeEl) {
            if (selectedId) {
              selectedId = null;
              updateHighlight();
            }
            return;
          }
          e.stopPropagation();
          var nid = nodeEl.getAttribute('data-nid');
          var pt = clientToSvg(e.clientX, e.clientY);
          var nd = nodeMap[nid];
          dragState = {
            id: nid,
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            offX: nd.x - pt.x,
            offY: nd.y - pt.y,
            moved: false
          };
          if (svgEl.setPointerCapture) svgEl.setPointerCapture(e.pointerId);
        });

        svgEl.addEventListener('pointermove', function (e) {
          if (dragState) {
            if (Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY) > 4) {
              dragState.moved = true;
            }
            var pt = clientToSvg(e.clientX, e.clientY);
            var nd = nodeMap[dragState.id];
            nd.x = Math.max(nd.r + 12, Math.min(VB_W - nd.r - 12, pt.x + dragState.offX));
            nd.y = Math.max(nd.r + 12, Math.min(VB_H - nd.r - 28, pt.y + dragState.offY));
            updatePositions();
            return;
          }
          var nodeEl = e.target.closest ? e.target.closest('.s03-node') : null;
          var nextHover = nodeEl ? nodeEl.getAttribute('data-nid') : null;
          if (nextHover !== hoverId) {
            hoverId = nextHover;
            updateHighlight();
          }
        });

        svgEl.addEventListener('pointerup', function (e) {
          if (!dragState) return;
          if (!dragState.moved) {
            selectedId = (selectedId === dragState.id) ? null : dragState.id;
            updateHighlight();
          }
          if (svgEl.releasePointerCapture) {
            try { svgEl.releasePointerCapture(dragState.pointerId); } catch (_) {}
          }
          dragState = null;
        });

        svgEl.addEventListener('pointerleave', function () {
          if (hoverId && !dragState) {
            hoverId = null;
            updateHighlight();
          }
        });

        focusBtns.forEach(function (btn) {
          btn.addEventListener('click', function () {
            focusMode = btn.getAttribute('data-s03-focus');
            selectedId = null;
            focusBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
            updateHighlight();
          });
        });

        navToggleBtn.addEventListener('click', function () {
          showNav = !showNav;
          navToggleBtn.classList.toggle('is-nav-on', showNav);
          updateHighlight();
        });

        resetBtn.addEventListener('click', function () {
          baseNodes.forEach(function (bn) {
            nodeMap[bn.id].x = bn.x;
            nodeMap[bn.id].y = bn.y;
          });
          selectedId = null;
          focusMode = 'all';
          focusBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-s03-focus') === 'all'); });
          updatePositions();
          updateHighlight();
        });
      }
    },

    /* 04 — Real Case 2: Football Passing Network (Buldú et al., 2019) */
    {
      id: 's04',
      num: '04',
      title: function () { return t('実例② サッカーのパス回しネットワーク', 'Case 2: Football Passing Network'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                t('試合の戦術も、<span class="hl hl-p">パスの網</span>で見えてくる。', 'Match tactics emerge in a <span class="hl hl-p">passing network</span>.') +
              '</h1>' +
            '</div>' +
            '<div class="case-pair">' +
              '<figure class="case-pair-fig" data-in="pop" data-delay="100">' +
                '<img class="is-blend" src="assets/case-football.png" alt="FC Barcelona passing network on pitch (Buldu et al. 2019)">' +
                '<figcaption>' + t('パスのネットワーク', 'Passing network') + '</figcaption>' +
              '</figure>' +
              '<figure class="case-pair-fig" data-in="pop" data-delay="160">' +
                '<video id="s04-video" class="case-video" src="assets/case-tikitaka.mp4" poster="assets/case-tikitaka-poster.jpg" muted loop playsinline preload="metadata" aria-label="FC Barcelona tiki-taka footage"></video>' +
                '<figcaption>' + t('実際のパス回し（クリックで一時停止）', 'The real passing (click to pause)') + '</figcaption>' +
              '</figure>' +
            '</div>' +
            '<div class="case-foot" data-in="rise" data-delay="220">' +
              '<div class="case-kv is-p">' +
                '<p class="case-line"><span>' + t('点：', 'Node: ') + '</span>' + t('選手（平均ポジション）', 'Player (mean position)') + '</p>' +
                '<p class="case-line"><span>' + t('矢印の太さ：', 'Width: ') + '</span>' + t('パスの成功本数', 'Completed passes') + '</p>' +
              '</div>' +
              '<div class="case-foot-text">' +
                '<p class="case-point">' +
                  t('2009/10 シーズン、レアル・マドリード戦の FCバルセロナ。得点表には出ない、中央の <strong>Xavi</strong> と <strong>Busquets</strong> が攻撃の巨大なハブになっていることが一目で分かる。',
                    'FC Barcelona vs Real Madrid, 2009/10. Invisible in a goals table, <strong>Xavi</strong> and <strong>Busquets</strong> stand out instantly as the team’s structural hubs.') +
                '</p>' +
                '<p class="case-cite">Network: Buldú, Busquets, Echegoyen &amp; Seirul·lo (2019), Scientific Reports 9:13602 (CC BY 4.0) · ' +
                  t('映像：TV3 中継（FC Barcelona vs Atlético Madrid）より、授業用に音声なしで抜粋', 'Video: TV3 broadcast (FC Barcelona vs Atlético Madrid), muted excerpt for class use') + '</p>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        var v = frameEl.querySelector('#s04-video');
        if (!v) return;
        v.muted = true;
        if (!isReducedMotion() && typeof v.play === 'function') {
          var p = v.play();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        }
        v.addEventListener('click', function () {
          if (v.paused) { var q = v.play(); if (q && q.catch) q.catch(function () {}); }
          else v.pause();
        });
      }
    },

    /* 05 — Real Case 3: Food Web (Chesapeake Bay USGS) */
    {
      id: 's05',
      num: '05',
      title: function () { return t('実例③ 生態系の食物連鎖・食物網', 'Case 3: Ecological Food Web'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                t('自然界も、<span class="hl hl-g">食べる・食べられるの網</span>。', 'Nature itself is a <span class="hl hl-g">food web</span>.') +
              '</h1>' +
            '</div>' +
            '<div class="case-stage">' +
              '<div class="case-media" data-in="pop" data-delay="100">' +
                '<img class="is-blend" src="assets/case-foodweb.jpg" alt="Chesapeake Bay Waterbird Food Web (USGS)">' +
              '</div>' +
              '<div class="case-copy" data-in="rise" data-delay="160">' +
                '<div class="case-kv is-g">' +
                  '<p class="case-line"><span>' + t('点：', 'Node: ') + '</span>' + t('生物種', 'Species') + '</p>' +
                  '<p class="case-line"><span>' + t('矢印：', 'Arrow: ') + '</span>' + t('食われる → 食う', 'Prey → Predator') + '</p>' +
                '</div>' +
                '<p class="case-point">' +
                  t('チェサピーク湾の食物網。<br>中間の <strong>小魚</strong> や <strong>二枚貝</strong> が消えると、直接食べていない上位の鳥類まで連鎖して崩れる。',
                    'Chesapeake Bay ecosystem.<br>If mid-level <strong>small fish</strong> or <strong>bivalves</strong> vanish, the shock cascades all the way to top predators.') +
                '</p>' +
                '<p class="case-cite">Chesapeake Bay Waterbird Food Web · U.S. Geological Survey (Public Domain)</p>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* 06 — 5 Building Blocks (Blank Start -> Step-by-Step Build via Next Button) */
    {
      id: 's06',
      num: '06',
      title: function () { return t('つくるための 5つの構成要素', '5 Building Blocks of a Network'); },
      render: function () {
        var steps = [
          { n: '01', k: 'Node（点）', ke: 'Node (Dot)', d: t('何を1つの単位にするか', 'What counts as one entity') },
          { n: '02', k: 'Edge（線）', ke: 'Edge (Link)', d: t('どんな関係で結ぶか', 'What connects two nodes') },
          { n: '03', k: 'Direction（向き）', ke: 'Direction (Arrow)', d: t('矢印あり（有向）か、対称（無向）か', 'Directed arrow vs undirected tie') },
          { n: '04', k: 'Weight（重み）', ke: 'Weight (Width)', d: t('回数・強さを線の太さに反映', 'Encode strength as line width') },
          { n: '05', k: 'Color & Size（色・大きさ）', ke: 'Color & Size', d: t('グループを色、次数を大きさへ', 'Map group to color, degree to size') }
        ];

        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                t('つくるための <span class="hl hl-p">5つの要素</span>', 'The <span class="hl hl-p">5 building blocks</span>') +
              '</h1>' +
              '<button type="button" id="s06-replay" class="s-cta is-blue" style="padding:11px 22px;font-size:20px;">' + t('▶ 1→5を順に再生', '▶ Animate 1→5') + '</button>' +
            '</div>' +
            '<div class="s04-grid">' +
              '<div class="s04-canvas-col" data-k="net-demo-box">' +
                '<svg id="s06-svg" viewBox="0 0 820 520" style="width:100%;height:auto;"></svg>' +
                '<div id="s06-caption" style="font-family:var(--font-mono);font-size:21px;font-weight:700;color:var(--sub);text-align:center;min-height:30px;"></div>' +
              '</div>' +
              '<div class="s04-steps">' +
                steps.map(function (st, idx) {
                  var num = idx + 1;
                  var cls = 's04-step' + (num === s06Step ? ' is-active' : '') + (num > s06Step ? ' is-hidden' : '');
                  return '<button type="button" class="' + cls + '" data-step="' + num + '">' +
                    '<span class="s04-num">' + st.n + '</span>' +
                    '<div><div class="s04-stitle">' + t(st.k, st.ke) + '</div><div class="s04-sdesc">' + st.d + '</div></div>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        function drawStep(step, prevStep) {
          var prev = prevStep != null ? prevStep : s06Step;
          s06Step = Math.max(0, Math.min(5, step));

          frameEl.querySelectorAll('.s04-step').forEach(function (b) {
            var num = Number(b.getAttribute('data-step'));
            b.classList.toggle('is-active', num === s06Step);
            b.classList.toggle('is-hidden', num > s06Step);
          });

          var showNode = s06Step >= 1;
          var showEdge = s06Step >= 2;
          var showDir = s06Step >= 3;
          var showWeight = s06Step >= 4;
          var showAttr = s06Step >= 5;

          var nodes = [
            { id: '0', label: 'Aki',  x: 100, y: 255, r: showAttr ? 30 : 34, c: showAttr ? '#2b62a0' : '#4a4b45', deg: '0' },
            { id: '1', label: 'Ren',  x: 305, y: 120, r: showAttr ? 38 : 34, c: showAttr ? '#2f7d4a' : '#4a4b45', deg: '1' },
            { id: '2', label: 'Yui',  x: 305, y: 390, r: showAttr ? 38 : 34, c: showAttr ? '#2f7d4a' : '#4a4b45', deg: '1' },
            { id: '3', label: 'Mio',  x: 525, y: 255, r: showAttr ? 50 : 34, c: showAttr ? '#b03f2b' : '#4a4b45', deg: '2' },
            { id: '4', label: 'Sora', x: 725, y: 255, r: showAttr ? 38 : 34, c: showAttr ? '#8a4f9e' : '#4a4b45', deg: '1' }
          ];
          var edges = [
            { a: 0, b: 1, w: 2 },
            { a: 0, b: 2, w: 1 },
            { a: 1, b: 3, w: 1 },
            { a: 2, b: 3, w: 1 },
            { a: 3, b: 4, w: 1 }
          ];

          var svgHtml = '';

          if (showEdge) {
            edges.forEach(function (e, idx) {
              var na = nodes[e.a], nb = nodes[e.b];
              var dx = nb.x - na.x, dy = nb.y - na.y, d = Math.hypot(dx, dy) || 1;
              var x1 = na.x + (dx / d) * (na.r + 6);
              var y1 = na.y + (dy / d) * (na.r + 6);
              var tipX = nb.x - (dx / d) * (nb.r + (showDir ? 8 : 6));
              var tipY = nb.y - (dy / d) * (nb.r + (showDir ? 8 : 6));
              var sw = showWeight ? (e.w === 2 ? 9.5 : 4.5) : 4.5;
              var col = showWeight && e.w === 2 ? '#2b62a0' : '#8c8a7e';
              svgHtml += '<g class="s06-e-line' + (e.w > 1 ? ' is-heavy' : '') + '" data-idx="' + idx + '">' + buildSlideArrow(x1, y1, tipX, tipY, sw, col, 1, showDir) + '</g>';
              if (showWeight && e.w > 1) {
                var mx = (x1 + tipX) / 2, my = (y1 + tipY) / 2;
                svgHtml += '<g class="s06-w-badge"><rect x="' + (mx - 24) + '" y="' + (my - 17) + '" width="48" height="34" rx="12" fill="#dce6f9" stroke="#2b62a0" stroke-width="2"/>';
                svgHtml += '<text x="' + mx + '" y="' + (my + 8) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#0d2d5c">2x</text></g>';
              }
            });
          }

          if (showNode) {
            nodes.forEach(function (n, idx) {
              svgHtml += '<g class="s06-n-grp" data-idx="' + idx + '" transform="translate(' + n.x + ',' + n.y + ')">';
              svgHtml += '<circle class="s06-n-circle" r="' + n.r + '" fill="' + n.c + '" stroke="#f5f4ef" stroke-width="6"/>';
              if (showAttr) {
                svgHtml += '<text class="s06-n-deg" y="8" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#fff">' + n.deg + '</text>';
              }
              svgHtml += '<text y="' + (n.r + 34) + '" text-anchor="middle" font-family="LINE Seed JP, sans-serif" font-size="27" font-weight="800" fill="#1a1b18">' + n.label + '</text>';
              svgHtml += '</g>';
            });
          }

          var svgEl = frameEl.querySelector('#s06-svg');
          svgEl.innerHTML = svgHtml;

          /* Subtle entrance animation for newly added step elements */
          if (!isReducedMotion() && s06Step > prev) {
            if (s06Step === 1 && prev === 0) {
              svgEl.querySelectorAll('.s06-n-grp').forEach(function (g, i) {
                if (typeof g.animate === 'function') {
                  g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, delay: i * 45, easing: FLIP_EASING, fill: 'backwards' });
                }
              });
            } else if (s06Step === 2 && prev < 2) {
              svgEl.querySelectorAll('.s06-e-line').forEach(function (ln, i) {
                if (typeof ln.animate === 'function') {
                  ln.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: i * 35, easing: FLIP_EASING, fill: 'backwards' });
                }
              });
            } else if (s06Step === 4 && prev < 4) {
              var wb = svgEl.querySelector('.s06-w-badge');
              if (wb && typeof wb.animate === 'function') {
                wb.animate([{ opacity: 0, transform: 'scale(0.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300, easing: FLIP_EASING, fill: 'backwards' });
              }
            } else if (s06Step === 5 && prev < 5) {
              svgEl.querySelectorAll('.s06-n-deg').forEach(function (dg) {
                if (typeof dg.animate === 'function') {
                  dg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: FLIP_EASING, fill: 'backwards' });
                }
              });
            }
          }

          var caps = [
            t('00 / 05 · → を押して最初の要素（Node）を追加', '00 / 05 · Press → to add the first block (Node)'),
            t('01 / 05 · まず「誰を点にするか」を決める', '01 / 05 · Define what each dot represents'),
            t('02 / 05 · つながりのあるペアを線で結ぶ', '02 / 05 · Connect pairs with documented ties'),
            t('03 / 05 · 向きを加えると、誰から誰へか分かる', '03 / 05 · Add arrows to show direction'),
            t('04 / 05 · 回数を太さにすると Aki→Ren が際立つ', '04 / 05 · Encode repetition as width (2x)'),
            t('05 / 05 · 色と大きさで Mio が急所だと一目で分かる', '05 / 05 · Color & size make Mio stand out')
          ];
          frameEl.querySelector('#s06-caption').textContent = caps[s06Step];
        }

        frameEl._s06SetStep = function (nextStep) {
          if (s06AutoTimer) { clearInterval(s06AutoTimer); s06AutoTimer = null; }
          drawStep(nextStep, s06Step);
        };

        frameEl.querySelectorAll('.s04-step').forEach(function (b) {
          b.addEventListener('click', function () {
            if (s06AutoTimer) { clearInterval(s06AutoTimer); s06AutoTimer = null; }
            var targetStep = Number(b.getAttribute('data-step'));
            if (targetStep <= s06Step) drawStep(targetStep, s06Step);
          });
        });

        frameEl.querySelector('#s06-replay').addEventListener('click', function () {
          if (s06AutoTimer) clearInterval(s06AutoTimer);
          var k = 1;
          drawStep(1, 0);
          s06AutoTimer = setInterval(function () {
            k++;
            if (k > 5) { clearInterval(s06AutoTimer); s06AutoTimer = null; return; }
            drawStep(k, k - 1);
          }, 950);
        });

        drawStep(s06Step, s06Step);
      }
    },

    /* 07 — Tables -> Graph (Clear Left-to-Right Flow, Cardless) */
    {
      id: 's07',
      num: '07',
      title: function () { return t('2つの表が、そのまま図になる', 'Two Tables Become One Graph'); },
      render: function () {
        var nRows = [
          ['0', 'Aki', 'Sender'],
          ['1', 'Ren', 'Relay'],
          ['2', 'Yui', 'Relay'],
          ['3', 'Mio', 'Bridge'],
          ['4', 'Sora', 'Target']
        ];
        var eRows = [
          ['0', '1', '2'],
          ['0', '2', '1'],
          ['1', '3', '1'],
          ['2', '3', '1'],
          ['3', '4', '1']
        ];
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                t('裏側のデータは、<span class="hl hl-b">2つの表</span>だけ。', 'Under the hood: just <span class="hl hl-b">two tables</span>.') +
              '</h1>' +
              '<p class="sf-lead">' + t('行に合わせる／クリックで、右の図と対応する', 'Hover or click any row to trace it on the graph') + '</p>' +
            '</div>' +
            '<div class="flow-grid">' +
              /* LEFT: Both tables stacked clearly */
              '<div class="flow-tables" data-in="rise" data-delay="100">' +
                '<div class="flow-tbl-block">' +
                  '<div class="flow-tbl-head">' +
                    '<span class="flow-tbl-name">① nodes.csv</span>' +
                    '<span class="flow-tbl-sub">' + t('— 誰がいるか（点）', '— who exists (dots)') + '</span>' +
                  '</div>' +
                  '<table class="s-tbl"><thead><tr><th>Id</th><th>Label</th><th>Group</th></tr></thead><tbody>' +
                    nRows.map(function (r) {
                      return '<tr data-hi-node="' + r[0] + '"><td>' + r[0] + '</td><td>' + r[1] + '</td><td style="color:var(--sub);">' + r[2] + '</td></tr>';
                    }).join('') +
                  '</tbody></table>' +
                '</div>' +
                '<div class="flow-tbl-block">' +
                  '<div class="flow-tbl-head">' +
                    '<span class="flow-tbl-name">② edges.csv</span>' +
                    '<span class="flow-tbl-sub">' + t('— 誰から誰へ（線）', '— who links to whom (lines)') + '</span>' +
                  '</div>' +
                  '<table class="s-tbl"><thead><tr><th>Source</th><th>Target</th><th>Weight</th></tr></thead><tbody>' +
                    eRows.map(function (r, idx) {
                      return '<tr data-hi-edge="' + idx + '"><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>';
                    }).join('') +
                  '</tbody></table>' +
                '</div>' +
              '</div>' +

              /* CENTER: Unmistakable flow arrow */
              '<div class="flow-bridge" data-in="pop" data-delay="180">' +
                '<span class="flow-bridge-arrow">→</span>' +
                '<span class="flow-bridge-lbl">' + t('図にする', 'render') + '</span>' +
              '</div>' +

              /* RIGHT: Resulting Network Graph directly on paper */
              '<div class="flow-graph-col" data-k="net-demo-box" data-in="rise" data-delay="200">' +
                '<svg id="s07-svg" viewBox="0 0 760 480" style="width:100%;height:auto;"></svg>' +
                '<div class="flow-hint" id="s07-status">' + t('左の1行が、右の「1つの点」または「1本の矢印」になる', 'Each row on the left becomes one dot or one arrow on the right') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        var nodes = [
          { id: '0', label: 'Aki',  x: 84,  y: 235, c: '#2b62a0' },
          { id: '1', label: 'Ren',  x: 275, y: 105, c: '#2f7d4a' },
          { id: '2', label: 'Yui',  x: 275, y: 365, c: '#2f7d4a' },
          { id: '3', label: 'Mio',  x: 478, y: 235, c: '#b03f2b' },
          { id: '4', label: 'Sora', x: 672, y: 235, c: '#8a4f9e' }
        ];
        var edges = [
          { a: 0, b: 1, w: 2 },
          { a: 0, b: 2, w: 1 },
          { a: 1, b: 3, w: 1 },
          { a: 2, b: 3, w: 1 },
          { a: 3, b: 4, w: 1 }
        ];
        var statusEl = frameEl.querySelector('#s07-status');
        var svgEl = frameEl.querySelector('#s07-svg');
        var pinnedNode = null;
        var pinnedEdge = null;

        function syncRowHighlights(hiNode, hiEdge) {
          frameEl.querySelectorAll('[data-hi-node]').forEach(function (trEl) {
            var id = trEl.getAttribute('data-hi-node');
            var on = hiNode === id || (hiEdge != null && (edges[hiEdge].a === Number(id) || edges[hiEdge].b === Number(id)));
            trEl.classList.toggle('is-hi', Boolean(on));
          });
          frameEl.querySelectorAll('[data-hi-edge]').forEach(function (trEl) {
            var idx = Number(trEl.getAttribute('data-hi-edge'));
            var on = hiEdge === idx || (hiNode != null && (edges[idx].a === Number(hiNode) || edges[idx].b === Number(hiNode)));
            trEl.classList.toggle('is-hi', Boolean(on));
          });
        }

        function draw(hiNode, hiEdge) {
          var html = '';
          edges.forEach(function (e, idx) {
            var na = nodes[e.a], nb = nodes[e.b];
            var dx = nb.x - na.x, dy = nb.y - na.y, d = Math.hypot(dx, dy) || 1;
            var x1 = na.x + (dx / d) * 40, y1 = na.y + (dy / d) * 40;
            var tipX = nb.x - (dx / d) * 42, tipY = nb.y - (dy / d) * 42;
            var active = hiEdge === idx || hiNode === na.id || hiNode === nb.id;
            var dim = (hiNode != null || hiEdge != null) && !active;
            var sw = e.w === 2 ? 9.5 : 4.8;
            var col = active ? '#2b62a0' : '#8c8a7e';
            html += '<g data-svg-edge="' + idx + '" style="cursor:pointer">';
            html += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + tipX.toFixed(1) + '" y2="' + tipY.toFixed(1) + '" stroke="transparent" stroke-width="26"/>';
            html += buildSlideArrow(x1, y1, tipX, tipY, sw, col, dim ? 0.2 : 1, true);
            if (e.w > 1) {
              var mx = (x1 + tipX) / 2, my = (y1 + tipY) / 2;
              html += '<rect x="' + (mx - 22) + '" y="' + (my - 16) + '" width="44" height="32" rx="10" fill="#dce6f9" stroke="#2b62a0" stroke-width="2" opacity="' + (dim ? '0.25' : '1') + '"/>';
              html += '<text x="' + mx + '" y="' + (my + 8) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="20" font-weight="800" fill="#0d2d5c" opacity="' + (dim ? '0.25' : '1') + '">2x</text>';
            }
            html += '</g>';
          });
          nodes.forEach(function (n) {
            var active = hiNode === n.id || (hiEdge != null && (edges[hiEdge].a === Number(n.id) || edges[hiEdge].b === Number(n.id)));
            var dim = (hiNode != null || hiEdge != null) && !active;
            html += '<g data-svg-node="' + n.id + '" transform="translate(' + n.x + ',' + n.y + ')" opacity="' + (dim ? '0.25' : '1') + '" style="cursor:pointer">';
            if (active) html += '<circle r="44" fill="none" stroke="#2b62a0" stroke-width="5" opacity="0.45"/>';
            html += '<circle r="34" fill="' + n.c + '" stroke="#f5f4ef" stroke-width="5"/>';
            html += '<text y="8" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#fff">' + n.id + '</text>';
            html += '<text y="66" text-anchor="middle" font-family="LINE Seed JP, sans-serif" font-size="26" font-weight="800" fill="#1a1b18">' + n.label + '</text>';
            html += '</g>';
          });
          svgEl.innerHTML = html;
          syncRowHighlights(hiNode, hiEdge);

          svgEl.querySelectorAll('[data-svg-node]').forEach(function (g) {
            var nid = g.getAttribute('data-svg-node');
            g.addEventListener('pointerenter', function () { draw(nid, null); });
            g.addEventListener('pointerleave', function () { draw(pinnedNode, pinnedEdge); });
            g.addEventListener('click', function () {
              pinnedEdge = null;
              pinnedNode = pinnedNode === nid ? null : nid;
              draw(pinnedNode, pinnedEdge);
            });
          });
          svgEl.querySelectorAll('[data-svg-edge]').forEach(function (g) {
            var eid = Number(g.getAttribute('data-svg-edge'));
            g.addEventListener('pointerenter', function () { draw(null, eid); });
            g.addEventListener('pointerleave', function () { draw(pinnedNode, pinnedEdge); });
            g.addEventListener('click', function () {
              pinnedNode = null;
              pinnedEdge = pinnedEdge === eid ? null : eid;
              draw(pinnedNode, pinnedEdge);
            });
          });

          if (hiNode != null) {
            var nd = nodes[Number(hiNode)];
            statusEl.textContent = 'nodes.csv: Id=' + nd.id + ' → ' + nd.label;
          } else if (hiEdge != null) {
            var ed = edges[hiEdge];
            statusEl.textContent = 'edges.csv: ' + nodes[ed.a].label + ' (' + ed.a + ') → ' + nodes[ed.b].label + ' (' + ed.b + ') · Weight=' + ed.w;
          } else {
            statusEl.textContent = t('左の1行が、右の「1つの点」または「1本の矢印」になる', 'Each row on the left becomes one dot or one arrow on the right');
          }
        }
        draw(null, null);

        frameEl.querySelectorAll('[data-hi-node]').forEach(function (trEl) {
          var nid = trEl.getAttribute('data-hi-node');
          trEl.addEventListener('pointerenter', function () { draw(nid, null); });
          trEl.addEventListener('pointerleave', function () { draw(pinnedNode, pinnedEdge); });
          trEl.addEventListener('click', function () {
            pinnedEdge = null;
            pinnedNode = pinnedNode === nid ? null : nid;
            draw(pinnedNode, pinnedEdge);
          });
        });
        frameEl.querySelectorAll('[data-hi-edge]').forEach(function (trEl) {
          var eid = Number(trEl.getAttribute('data-hi-edge'));
          trEl.addEventListener('pointerenter', function () { draw(null, eid); });
          trEl.addEventListener('pointerleave', function () { draw(pinnedNode, pinnedEdge); });
          trEl.addEventListener('click', function () {
            pinnedNode = null;
            pinnedEdge = pinnedEdge === eid ? null : eid;
            draw(pinnedNode, pinnedEdge);
          });
        });
      }
    },

    /* 08 — Live Showcase: AUDIOGRAPH & Transition to Workbench */
    {
      id: 's08',
      num: '08',
      title: function () { return t('実演：AUDIOGRAPH ＆ ツール体験', 'Live Demo: AUDIOGRAPH & Workbench'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                t('音楽の共演をネットワークに：<span class="hl hl-g">AUDIOGRAPH</span>', 'Music Collaborations as a Network: <span class="hl hl-g">AUDIOGRAPH</span>') +
              '</h1>' +
            '</div>' +
            '<div class="case-stage">' +
              '<div class="case-media" data-in="pop" data-delay="100">' +
                '<img class="is-dark-shot" src="assets/audiograph.png" alt="AUDIOGRAPH featuring network visualization">' +
              '</div>' +
              '<div class="case-copy" data-in="rise" data-delay="160">' +
                '<div class="case-kv is-g">' +
                  '<p class="case-line"><span>' + t('点：', 'Node: ') + '</span>' + t('Spotify アーティスト（525名）', 'Spotify Artist (525 artists)') + '</p>' +
                  '<p class="case-line"><span>' + t('線：', 'Edge: ') + '</span>' + t('featuring 共演（太さ＝曲数）', 'featuring tracks (width = count)') + '</p>' +
                '</div>' +
                '<p class="case-point">' +
                  t('INTERNATIONAL / JAPANESE に加え、<strong>PERSONAL</strong> で自分が普段聴くアーティストの共演関係もその場で描ける。',
                    'Explore INTERNATIONAL &amp; JAPANESE scenes, or log into <strong>PERSONAL</strong> mode to map your own Spotify listening.') +
                '</p>' +
                '<div class="s-cta-row">' +
                  '<a class="s-cta" href="https://audiograph-data-visualization.vercel.app/" target="_blank" rel="noopener">' + t('AUDIOGRAPH を開く ↗', 'Launch AUDIOGRAPH ↗') + '</a>' +
                  '<button type="button" class="s-cta is-tonal" id="s08-to-tool">' + t('自作ツールで実演 →', 'Open Workbench →') + '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        var btn = frameEl.querySelector('#s08-to-tool');
        if (btn) btn.addEventListener('click', function () { close(); });
      }
    }
  ];

  /* ========================================================================
     FLIP Transition Engine (cp-20 × global-engineer-midterm)
     ======================================================================== */

  function snapshotKeys(frameEl) {
    var map = new Map();
    if (!frameEl) return map;
    frameEl.querySelectorAll('[data-k]').forEach(function (el) {
      var key = el.getAttribute('data-k');
      if (!key || map.has(key)) return;
      var rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      var cs = global.getComputedStyle(el);
      map.set(key, {
        el: el,
        rect: rect,
        color: cs.color,
        backgroundColor: cs.backgroundColor,
        opacity: cs.opacity
      });
    });
    return map;
  }

  function runEntrance(el) {
    var kind = el.getAttribute('data-in');
    var delay = Number(el.getAttribute('data-delay')) || 0;
    if (!kind || typeof el.animate !== 'function') return;
    var kf = kind === 'rise'
      ? [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'translateY(0)' }]
      : kind === 'pop'
        ? [{ opacity: 0, transform: 'scale(0.88)' }, { opacity: 1, transform: 'scale(1)' }]
        : [{ opacity: 0 }, { opacity: 1 }];
    el.animate(kf, { duration: kind === 'fade' ? 360 : 460, delay: delay, easing: FLIP_EASING, fill: 'backwards' });
  }

  function goTo(nextIdx, opts) {
    opts = opts || {};
    var target = Math.max(0, Math.min(FRAMES.length - 1, nextIdx));
    if (target === curIndex && !opts.force && stageEl.children.length) return;

    if (s06AutoTimer) { clearInterval(s06AutoTimer); s06AutoTimer = null; }

    var reduced = isReducedMotion() || Boolean(opts.instant);
    stageEl.querySelectorAll('.sframe.is-leaving').forEach(function (el) { el.remove(); });
    var oldFrame = stageEl.querySelector('.sframe:not(.is-leaving)');
    var oldSnap = snapshotKeys(oldFrame);

    var spec = FRAMES[target];
    if (spec.id === 's06' && !opts.preserveS06) {
      if (opts.s06Step != null) {
        s06Step = opts.s06Step;
      } else if (curIndex > target && !opts.fromOpen && !opts.fromOverview) {
        s06Step = 5;
      } else {
        s06Step = 0;
      }
    }

    var newFrame = document.createElement('section');
    newFrame.className = 'sframe';
    newFrame.setAttribute('data-frame', spec.id);
    newFrame.innerHTML = spec.render();
    stageEl.appendChild(newFrame);
    if (typeof spec.mount === 'function') spec.mount(newFrame);

    var matched = new Set();
    var scale = currentScale || 1;
    newFrame.querySelectorAll('[data-k]').forEach(function (newEl) {
      var key = newEl.getAttribute('data-k');
      var prev = oldSnap.get(key);
      if (!prev) return;
      matched.add(key);
      prev.el.style.visibility = 'hidden';
      if (reduced || typeof newEl.animate !== 'function') return;

      var nr = newEl.getBoundingClientRect();
      if (nr.width <= 0 || nr.height <= 0) return;
      var dx = ((prev.rect.left + prev.rect.width / 2) - (nr.left + nr.width / 2)) / scale;
      var dy = ((prev.rect.top + prev.rect.height / 2) - (nr.top + nr.height / 2)) / scale;
      var sx = prev.rect.width / nr.width;
      var sy = prev.rect.height / nr.height;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) return;

      newEl.animate([
        { transform: 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px) scale(' + sx.toFixed(4) + ',' + sy.toFixed(4) + ')' },
        { transform: 'translate(0px,0px) scale(1,1)' }
      ], { duration: FLIP_DURATION, easing: FLIP_EASING, fill: 'backwards' });
    });

    if (!reduced) {
      newFrame.querySelectorAll('[data-in]').forEach(function (el) {
        var k = el.getAttribute('data-k');
        if (k && matched.has(k)) return;
        runEntrance(el);
      });
    }

    if (oldFrame) {
      if (reduced || typeof oldFrame.animate !== 'function') {
        oldFrame.remove();
      } else {
        oldFrame.classList.add('is-leaving');
        var anim = oldFrame.animate([{ opacity: 1 }, { opacity: 0 }], { duration: LEAVE_DURATION, easing: 'ease-out', fill: 'forwards' });
        anim.onfinish = function () { if (oldFrame.parentNode) oldFrame.remove(); };
      }
    }

    curIndex = target;
    updateHud();
  }

  function nextSlideOrStep() {
    if (FRAMES[curIndex] && FRAMES[curIndex].id === 's06' && s06Step < 5) {
      var curFrame = stageEl.querySelector('.sframe[data-frame="s06"]:not(.is-leaving)');
      if (curFrame && typeof curFrame._s06SetStep === 'function') {
        curFrame._s06SetStep(s06Step + 1);
        return;
      }
    }
    goTo(curIndex + 1);
  }

  function prevSlideOrStep() {
    if (FRAMES[curIndex] && FRAMES[curIndex].id === 's06' && s06Step > 0) {
      var curFrame = stageEl.querySelector('.sframe[data-frame="s06"]:not(.is-leaving)');
      if (curFrame && typeof curFrame._s06SetStep === 'function') {
        curFrame._s06SetStep(s06Step - 1);
        return;
      }
    }
    goTo(curIndex - 1);
  }

  function updateHud() {
    shCur.textContent = String(curIndex + 1).padStart(2, '0');
    shTotal.textContent = String(FRAMES.length).padStart(2, '0');
    shPrev.disabled = curIndex <= 0;
    shNext.disabled = curIndex >= FRAMES.length - 1;
    progressBar.style.width = (((curIndex + 1) / FRAMES.length) * 100).toFixed(2) + '%';
    if (ovEl.classList.contains('is-open')) renderOverview();
  }

  function renderOverview() {
    ovTitle.textContent = t('全' + FRAMES.length + 'フレーム一覧', 'All ' + FRAMES.length + ' Slides');
    ovGrid.innerHTML = FRAMES.map(function (f, i) {
      return '<button type="button" class="ov-tile' + (i === curIndex ? ' is-current' : '') + '" data-ov="' + i + '">' +
        '<span class="ov-num">' + f.num + '</span>' +
        '<span class="ov-name">' + f.title() + '</span>' +
      '</button>';
    }).join('');
    ovGrid.querySelectorAll('[data-ov]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleOverview(false);
        goTo(Number(btn.getAttribute('data-ov')), { fromOverview: true });
      });
    });
  }

  function toggleOverview(force) {
    var openState = force != null ? Boolean(force) : !ovEl.classList.contains('is-open');
    ovEl.classList.toggle('is-open', openState);
    ovEl.setAttribute('aria-hidden', openState ? 'false' : 'true');
    ovEl.inert = !openState;
    if (openState) renderOverview();
  }

  /* ========================================================================
     Seamless FLIP Expand / Collapse from Top-Right Mini Thumbnail
     ======================================================================== */

  function cancelOverlayAnims() {
    if (typeof overlayEl.getAnimations === 'function') {
      overlayEl.getAnimations().forEach(function (a) { a.cancel(); });
    }
  }

  function open(startIndex, opts) {
    opts = opts || {};
    cancelOverlayAnims();
    isClosing = false;
    if (startIndex != null) curIndex = Math.max(0, Math.min(FRAMES.length - 1, startIndex));
    isOpen = true;
    fitStage();
    overlayEl.inert = false;
    overlayEl.classList.add('is-open');
    overlayEl.setAttribute('aria-hidden', 'false');
    goTo(curIndex, { instant: true, force: true, fromOpen: true });
    if (overlayEl.focus) overlayEl.focus({ preventScroll: true });

    if (!opts.instant && !isReducedMotion() && typeof overlayEl.animate === 'function' && triggerBtn) {
      var r = triggerBtn.getBoundingClientRect();
      var vw = global.innerWidth || 1920;
      var vh = global.innerHeight || 1080;
      var sx = Math.max(0.05, r.width / vw);
      var sy = Math.max(0.05, r.height / vh);
      var dx = (r.left + r.width / 2) - vw / 2;
      var dy = (r.top + r.height / 2) - vh / 2;

      overlayEl.animate([
        {
          transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(' + sx.toFixed(4) + ',' + sy.toFixed(4) + ')',
          borderRadius: '28px',
          opacity: 0.72
        },
        {
          transform: 'translate(0px,0px) scale(1,1)',
          borderRadius: '0px',
          opacity: 1
        }
      ], {
        duration: 460,
        easing: FLIP_EASING
      });
    }
  }

  function close(opts) {
    opts = opts || {};
    if (!isOpen || isClosing) return;
    isClosing = true;
    if (s06AutoTimer) { clearInterval(s06AutoTimer); s06AutoTimer = null; }
    toggleOverview(false);
    cancelOverlayAnims();

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }

    function finishClose(animRef) {
      if (!isClosing) return;
      isClosing = false;
      isOpen = false;
      overlayEl.classList.remove('is-open');
      overlayEl.setAttribute('aria-hidden', 'true');
      overlayEl.inert = true;
      if (animRef) animRef.cancel();
      if (triggerBtn && triggerBtn.focus) triggerBtn.focus({ preventScroll: true });
      if (typeof opts.after === 'function') opts.after();
    }

    if (!isReducedMotion() && typeof overlayEl.animate === 'function' && triggerBtn) {
      var r = triggerBtn.getBoundingClientRect();
      var vw = global.innerWidth || 1920;
      var vh = global.innerHeight || 1080;
      var sx = Math.max(0.05, r.width / vw);
      var sy = Math.max(0.05, r.height / vh);
      var dx = (r.left + r.width / 2) - vw / 2;
      var dy = (r.top + r.height / 2) - vh / 2;

      var anim = overlayEl.animate([
        { transform: 'translate(0px,0px) scale(1,1)', borderRadius: '0px', opacity: 1 },
        { transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(' + sx.toFixed(4) + ',' + sy.toFixed(4) + ')', borderRadius: '28px', opacity: 0.2 }
      ], {
        duration: 360,
        easing: FLIP_EASING,
        fill: 'forwards'
      });
      anim.onfinish = function () { finishClose(anim); };
      anim.oncancel = function () { /* cancelled by reopen */ };
    } else {
      finishClose(null);
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }

  function initSlides() {
    injectSlideExtStyles();
    triggerBtn.addEventListener('click', function () { open(curIndex); });
    triggerBtn.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(curIndex);
      }
    });
    shPrev.addEventListener('click', function () { shPrev.blur(); prevSlideOrStep(); });
    shNext.addEventListener('click', function () { shNext.blur(); nextSlideOrStep(); });
    shCounter.addEventListener('click', function () { shCounter.blur(); toggleOverview(); });
    shOverview.addEventListener('click', function () { shOverview.blur(); toggleOverview(); });
    shFs.addEventListener('click', function () { shFs.blur(); toggleFullscreen(); });
    shLang.addEventListener('click', function () {
      shLang.blur();
      if (global.NetGraphApp) global.NetGraphApp.toggleLang();
    });
    shClose.addEventListener('click', function () { shClose.blur(); close(); });
    ovClose.addEventListener('click', function () { toggleOverview(false); });
    ovEl.addEventListener('click', function (e) { if (e.target === ovEl) toggleOverview(false); });

    if (global.NetGraphApp && global.NetGraphApp.onLangChange) {
      global.NetGraphApp.onLangChange(function () {
        renderThumbPreview();
        if (isOpen) goTo(curIndex, { instant: true, force: true, preserveS06: true });
      });
    }

    renderThumbPreview();
    global.addEventListener('resize', fitStage);
    document.addEventListener('fullscreenchange', fitStage);

    document.addEventListener('keydown', function (e) {
      if (!isOpen || isClosing) return;
      if (e.isComposing || e.keyCode === 229) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key;
      if (k === 'Escape') {
        e.preventDefault();
        if (ovEl.classList.contains('is-open')) toggleOverview(false);
        else close();
      } else if (k === 'o' || k === 'O') {
        e.preventDefault();
        toggleOverview();
      } else if (k === 'f' || k === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (ovEl.classList.contains('is-open')) {
        return;
      } else if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') {
        if (k === ' ' && e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') && overlayEl.contains(e.target)) return;
        e.preventDefault();
        nextSlideOrStep();
      } else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') {
        e.preventDefault();
        prevSlideOrStep();
      } else if (k === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (k === 'End') {
        e.preventDefault();
        goTo(FRAMES.length - 1);
      }
    });

    var m = (global.location.hash || '').match(/slide=(\d+)/i);
    if (m) {
      var n = parseInt(m[1], 10);
      if (n >= 1 && n <= FRAMES.length) {
        open(n - 1, { instant: true });
      }
    }
  }

  global.WorkshopSlides = {
    open: open,
    close: close,
    goTo: goTo,
    isOpen: function () { return isOpen; },
    total: FRAMES.length
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSlides);
  } else {
    initSlides();
  }
})(window);
