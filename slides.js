/* ==========================================================================
   slides.js — 9-Frame 1920x1080 Presentation Overlay with FLIP Morphing
   Triggered from Top-Right Mini Thumbnail with Seamless Expand/Collapse
   ========================================================================== */

(function (global) {
  'use strict';

  var FLIP_DURATION = 520;
  var FLIP_EASING = 'cubic-bezier(.22, 1, .36, 1)';
  var LEAVE_DURATION = 160;
  var DEFAULT_PUBLIC_URL = 'https://novelsavage.github.io/network-graph-studio/';

  var triggerBtn = document.getElementById('slide-trigger');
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
  var curIndex = 0;
  var currentScale = 1;
  var s04Step = 5;
  var s04AutoTimer = null;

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
  }

  function jumpToToolWithPreset(presetId) {
    close({
      after: function () {
        if (global.NetGraphApp && presetId) {
          global.NetGraphApp.loadPreset(presetId);
        }
      }
    });
  }

  /* ========================================================================
     9 Frames Definition (Bilingual JP / EN)
     ======================================================================== */

  var FRAMES = [
    /* 01 — Title Monument */
    {
      id: 's01',
      num: '01',
      title: function () { return t('点と線で、世界の構造を見る。', 'Seeing Structure in Dots & Lines.'); },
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
                '<circle cx="210" cy="260" r="14" fill="#2b62a0" opacity="0.45"/>' +
                '<circle cx="470" cy="170" r="19" fill="#2f7d4a" opacity="0.45"/>' +
                '<circle cx="620" cy="390" r="16" fill="#b03f2b" opacity="0.45"/>' +
                '<circle cx="360" cy="540" r="13" fill="#8a4f9e" opacity="0.45"/>' +
                '<circle cx="260" cy="820" r="12" fill="#9e6714" opacity="0.45"/>' +
                '<circle cx="540" cy="760" r="15" fill="#2b62a0" opacity="0.45"/>' +
                '<circle cx="1420" cy="210" r="18" fill="#2f7d4a" opacity="0.45"/>' +
                '<circle cx="1670" cy="320" r="14" fill="#2b62a0" opacity="0.45"/>' +
                '<circle cx="1320" cy="470" r="22" fill="#b03f2b" opacity="0.45"/>' +
                '<circle cx="1560" cy="620" r="16" fill="#8a4f9e" opacity="0.45"/>' +
                '<circle cx="1740" cy="790" r="13" fill="#9e6714" opacity="0.45"/>' +
              '</g>' +
            '</svg>' +
            '<div class="sf-kicker" data-k="kicker-top" data-in="fade" data-delay="40">2026–2 DATA VISUALIZATION · WEEK 12 · MORIUMI’S CORNER</div>' +
            '<h1 class="s01-title" data-k="hero-title" data-in="rise" data-delay="90">' +
              t('点と線で、<br><span class="hl hl-b">世界の構造</span>を見る。', 'Seeing <span class="hl hl-b">Structure</span><br>in Dots &amp; Lines.') +
            '</h1>' +
            '<p class="s01-sub" data-in="rise" data-delay="170">' +
              t('ネットワークグラフ入門 · AUDIOGRAPH 実演 · 互換ツール体験', 'Network Graphs · AUDIOGRAPH Live · Interoperable Workbench') +
            '</p>' +
            '<div class="s01-byline" data-k="byline" data-in="pop" data-delay="240">' +
              '<div class="s-avatar"><img src="assets/mori-icon.jpg" alt="Moriumi Maeda"></div>' +
              '<span>' + t('前田 守海 (SA)', 'Moriumi Maeda (SA)') + '</span>' +
              '<span style="opacity:.35">·</span>' +
              '<span style="font-family:var(--font-mono);font-size:24px;color:var(--sub);">2026.12.18</span>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* 02 — What is a Network Graph? (Bars vs Network) */
    {
      id: 's02',
      num: '02',
      title: function () { return t('棒グラフと何が違うのか？', 'What Makes a Network Different?'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<div>' +
                '<div class="sf-kicker" data-k="kicker-top">01 · WHAT IS A NETWORK GRAPH?</div>' +
                '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="60">' +
                  t('個別の<span class="hl hl-a">大きさ</span>ではなく、関係の<span class="hl hl-b">構造</span>を見る。', 'Not individual <span class="hl hl-a">size</span> — the <span class="hl hl-b">structure</span> of ties.') +
                '</h1>' +
              '</div>' +
            '</div>' +
            '<div class="s02-grid">' +
              '<div class="s-card" data-in="rise" data-delay="120">' +
                '<div>' +
                  '<h2 class="s02-card-title">' + t('棒グラフ・表', 'Bar Chart / Table') + '</h2>' +
                  '<p class="s02-card-sub">' + t('一人ひとりの「量・順位」を比べる', 'Compares individual values &amp; ranks') + '</p>' +
                '</div>' +
                '<svg viewBox="0 0 480 280" style="width:100%;height:auto;" aria-hidden="true">' +
                  '<line x1="40" y1="230" x2="440" y2="230" stroke="#dedcd3" stroke-width="3"/>' +
                  '<rect x="70"  y="120" width="54" height="110" rx="10" fill="#d8d6cc"/>' +
                  '<rect x="148" y="80"  width="54" height="150" rx="10" fill="#d8d6cc"/>' +
                  '<rect x="226" y="135" width="54" height="95"  rx="10" fill="#f6e7c6" stroke="#9e6714" stroke-width="2.5"/>' +
                  '<rect x="304" y="65"  width="54" height="165" rx="10" fill="#d8d6cc"/>' +
                  '<rect x="382" y="160" width="54" height="70"  rx="10" fill="#d8d6cc"/>' +
                  '<g font-family="JetBrains Mono, monospace" font-size="20" font-weight="700" fill="#62635b" text-anchor="middle">' +
                    '<text x="97" y="262">A</text><text x="175" y="262">B</text><text x="253" y="262" fill="#9e6714">C</text><text x="331" y="262">D</text><text x="409" y="262">E</text>' +
                  '</g>' +
                '</svg>' +
                '<p class="s02-card-sub">' + t('→ C は真ん中くらいの値に見える', '→ C looks ordinary in the middle') + '</p>' +
              '</div>' +

              '<div class="s02-arrow" data-in="pop" data-delay="180">→</div>' +

              '<div class="s-card is-tinted-b" data-in="rise" data-delay="200">' +
                '<div>' +
                  '<h2 class="s02-card-title" style="color:var(--t-blue-ink);">' + t('ネットワークグラフ', 'Network Graph') + '</h2>' +
                  '<p class="s02-card-sub" style="color:var(--t-blue-ink);opacity:.82;">' + t('「誰と誰が結ばれているか」を描くと、隠れた役割が浮かぶ', 'Drawing ties reveals hidden structural roles') + '</p>' +
                '</div>' +
                '<svg viewBox="0 0 600 280" style="width:100%;height:auto;" aria-hidden="true">' +
                  '<g stroke="#2b62a0" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round">' +
                    '<line x1="110" y1="80" x2="210" y2="195"/>' +
                    '<line x1="110" y1="80" x2="300" y2="140"/>' +
                    '<line x1="210" y1="195" x2="300" y2="140"/>' +
                    '<line x1="300" y1="140" x2="430" y2="90" stroke="#b03f2b" stroke-opacity="0.85" stroke-width="5.5"/>' +
                    '<line x1="300" y1="140" x2="460" y2="205" stroke="#b03f2b" stroke-opacity="0.85" stroke-width="5.5"/>' +
                    '<line x1="430" y1="90" x2="460" y2="205"/>' +
                    '<line x1="430" y1="90" x2="540" y2="145"/>' +
                  '</g>' +
                  '<circle cx="110" cy="80"  r="26" fill="#2b62a0" stroke="#fff" stroke-width="4"/>' +
                  '<circle cx="210" cy="195" r="28" fill="#2b62a0" stroke="#fff" stroke-width="4"/>' +
                  '<circle cx="300" cy="140" r="34" fill="#b03f2b" stroke="#fff" stroke-width="5"/>' +
                  '<circle cx="430" cy="90"  r="28" fill="#2f7d4a" stroke="#fff" stroke-width="4"/>' +
                  '<circle cx="460" cy="205" r="24" fill="#2f7d4a" stroke="#fff" stroke-width="4"/>' +
                  '<circle cx="540" cy="145" r="22" fill="#2f7d4a" stroke="#fff" stroke-width="4"/>' +
                  '<g font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central">' +
                    '<text x="110" y="80">A</text><text x="210" y="195">B</text><text x="300" y="140">C</text><text x="430" y="90">D</text><text x="460" y="205">E</text><text x="540" y="145">F</text>' +
                  '</g>' +
                '</svg>' +
                '<div class="s02-pills">' +
                  '<span class="s-pill hl-c" data-in="pop" data-delay="260">' + t('急所 / Bridge (C)', 'Bridge (C)') + '</span>' +
                  '<span class="s-pill" style="background:#fff;color:var(--t-blue-ink);" data-in="pop" data-delay="310">' + t('ハブ / Hub', 'Hub') + '</span>' +
                  '<span class="s-pill hl-g" data-in="pop" data-delay="360">' + t('派閥 / Cluster', 'Cluster') + '</span>' +
                  '<span class="s-pill hl-p" data-in="pop" data-delay="410">' + t('連鎖 / Cascade', 'Cascade') + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* 03 — 4 Real-World Examples (Non-overlapping with Yoh's examples) */
    {
      id: 's03',
      num: '03',
      title: function () { return t('こんな世界にも使われている（4つの実例）', '4 Real-World Domains Beyond Movies & Twitter'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<div>' +
                '<div class="sf-kicker" data-k="kicker-top">02 · WHERE NETWORKS WORK</div>' +
                '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                  t('映画・SNS・道路だけじゃない。<span class="hl hl-g">4つの実例</span>', 'Beyond films, Twitter &amp; roads: <span class="hl hl-g">4 cases</span>') +
                '</h1>' +
              '</div>' +
            '</div>' +
            '<div class="s03-grid">' +
              '<div class="case-card is-tinted-g" style="color:var(--t-green-ink);" data-in="rise" data-delay="90">' +
                '<div class="case-top"><span class="case-tag">01 · CULINARY SCIENCE</span><span class="case-tag">UNDIRECTED</span></div>' +
                '<h2 class="case-title">' + t('料理の食材フレーバーネットワーク', 'Culinary Flavor Network') + '</h2>' +
                '<div class="case-meta">' + t('点＝食材 ／ 線＝香り成分の共有。<br>西欧料理は「似た香り」を組み合わせ、東アジア料理は「異なる香り」を組み合わせる構造差を発見。', 'Nodes = ingredients / Edges = shared flavor compounds.<br>Western cuisines pair similar compounds; East Asian cuisines pair contrasting ones.') + '</div>' +
                '<div class="case-src">Ahn, Ahnert, Bagrow &amp; Barabási (2011), Scientific Reports 1:196</div>' +
              '</div>' +

              '<div class="case-card is-tinted-b" style="color:var(--t-blue-ink);" data-in="rise" data-delay="150">' +
                '<div class="case-top"><span class="case-tag">02 · WEB &amp; RECOMMENDATIONS</span><span class="case-tag">DIRECTED</span></div>' +
                '<h2 class="case-title">' + t('検索エンジン（PageRank）とおすすめ', 'Web PageRank &amp; Recommendations') + '</h2>' +
                '<div class="case-meta">' + t('点＝Webページや商品 ／ 線＝リンク・共購買。<br>「重要なノードから指されるノードはさらに重要」という再帰構造で検索順位が決まる。', 'Nodes = web pages or items / Edges = hyperlinks or co-listening.<br>Ranking flows recursively from important sources to their targets.') + '</div>' +
                '<div class="case-src">Brin &amp; Page (1998), Computer Networks &amp; ISDN Systems</div>' +
              '</div>' +

              '<div class="case-card is-tinted-p" style="color:var(--t-purple-ink);" data-in="rise" data-delay="210">' +
                '<div class="case-top"><span class="case-tag">03 · SPORTS ANALYTICS</span><span class="case-tag">WEIGHTED · DIRECTED</span></div>' +
                '<h2 class="case-title">' + t('サッカーのパス回しネットワーク', 'Football Passing Networks') + '</h2>' +
                '<div class="case-meta">' + t('点＝選手 ／ 矢印＝パス（太さ＝本数）。<br>得点表に現れない「攻撃の司令塔（ハブ）」や「封じると止まる急所」を可視化。', 'Nodes = players / Arrows = completed passes (width = count).<br>Exposes playmaker hubs and tactical bottlenecks invisible in box scores.') + '</div>' +
                '<div class="case-src">Buldú et al. (2019), Scientific Reports — FC Barcelona Analysis</div>' +
              '</div>' +

              '<div class="case-card is-tinted-c" style="color:var(--t-coral-ink);" data-in="rise" data-delay="270">' +
                '<div class="case-top"><span class="case-tag">04 · ECOLOGY &amp; SUPPLY CHAIN</span><span class="case-tag">CASCADE</span></div>' +
                '<h2 class="case-title">' + t('食物網のキーストーン種 ＆ 供給網', 'Food Webs &amp; Supply Chains') + '</h2>' +
                '<div class="case-meta">' + t('点＝生物種・工場 ／ 矢印＝捕食・部品供給。<br>数は小さくても、たった1つのノードが消えると全体が連鎖崩壊する急所を特定。', 'Nodes = species or factories / Arrows = predation or parts flow.<br>Removing a single keystone node triggers system-wide collapse.') + '</div>' +
                '<div class="case-src">Paine (1966), The American Naturalist — Intertidal Removal Experiment</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* 04 — 5 Building Blocks (Interactive Step-by-Step SVG Builder!) */
    {
      id: 's04',
      num: '04',
      title: function () { return t('ネットワークグラフの5つの構成要素', '5 Building Blocks of a Network Graph'); },
      render: function () {
        var steps = [
          { n: '01', k: 'Node（点）', ke: 'Node (Dot)', d: t('何を1つの単位にするか（人・食材・選手）', 'What counts as one entity (person, artist, species)') },
          { n: '02', k: 'Edge（線）', ke: 'Edge (Link)', d: t('どんな関係があるときに線を引くか', 'What evidence connects two nodes') },
          { n: '03', k: 'Direction（向き）', ke: 'Direction (Arrow)', d: t('矢印あり（有向）か、対称（無向）か', 'Asymmetric flow (directed) vs mutual tie (undirected)') },
          { n: '04', k: 'Weight（重み）', ke: 'Weight (Thickness)', d: t('回数・金額・強度を線の太さに反映', 'Encode frequency, volume, or strength as width') },
          { n: '05', k: 'Color & Size（属性・指標）', ke: 'Color & Size (Encoding)', d: t('グループを色、次数や中心性を円の大きさへ', 'Map group to color, degree/betweenness to radius') }
        ];

        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<div>' +
                '<div class="sf-kicker" data-k="kicker-top">03 · ANATOMY OF A NETWORK</div>' +
                '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                  t('つくるための <span class="hl hl-p">5つの構成要素</span>', 'The <span class="hl hl-p">5 building blocks</span> to design one') +
                '</h1>' +
              '</div>' +
              '<button type="button" id="s04-replay" class="s-cta is-blue" style="padding:12px 22px;font-size:21px;">' + t('▶ 1→5を順に再生', '▶ Animate 1→5') + '</button>' +
            '</div>' +
            '<div class="s04-grid">' +
              '<div class="s04-stage-card" data-k="net-demo-box">' +
                '<svg id="s04-svg" viewBox="0 0 820 560" style="width:100%;height:100%;"></svg>' +
                '<div id="s04-caption" style="font-family:var(--font-mono);font-size:21px;font-weight:700;color:var(--sub);text-align:center;"></div>' +
              '</div>' +
              '<div class="s04-steps">' +
                steps.map(function (st, idx) {
                  var num = idx + 1;
                  return '<button type="button" class="s04-step' + (num === s04Step ? ' is-active' : '') + '" data-step="' + num + '">' +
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
        function drawStep(step) {
          s04Step = step;
          frameEl.querySelectorAll('.s04-step').forEach(function (b) {
            b.classList.toggle('is-active', Number(b.getAttribute('data-step')) === step);
          });
          var showEdge = step >= 2;
          var showDir = step >= 3;
          var showWeight = step >= 4;
          var showAttr = step >= 5;

          var nodes = [
            { id: '0', label: 'Aki',  x: 110, y: 280, r: showAttr ? 30 : 34, c: showAttr ? '#2b62a0' : '#4a4b45', deg: '0' },
            { id: '1', label: 'Ren',  x: 310, y: 145, r: showAttr ? 38 : 34, c: showAttr ? '#2f7d4a' : '#4a4b45', deg: '1' },
            { id: '2', label: 'Yui',  x: 310, y: 415, r: showAttr ? 38 : 34, c: showAttr ? '#2f7d4a' : '#4a4b45', deg: '1' },
            { id: '3', label: 'Mio',  x: 525, y: 280, r: showAttr ? 50 : 34, c: showAttr ? '#b03f2b' : '#4a4b45', deg: '2' },
            { id: '4', label: 'Sora', x: 720, y: 280, r: showAttr ? 38 : 34, c: showAttr ? '#8a4f9e' : '#4a4b45', deg: '1' }
          ];
          var edges = [
            { a: 0, b: 1, w: 2 },
            { a: 0, b: 2, w: 1 },
            { a: 1, b: 3, w: 1 },
            { a: 2, b: 3, w: 1 },
            { a: 3, b: 4, w: 1 }
          ];

          var svgHtml =
            '<defs><marker id="s04-arr" viewBox="0 -5 10 10" refX="8.5" refY="0" markerWidth="11" markerHeight="11" orient="auto" markerUnits="userSpaceOnUse">' +
              '<path d="M0,-4.5 L9.5,0 L0,4.5 Z" fill="#62635b"/></marker></defs>';

          if (showEdge) {
            edges.forEach(function (e) {
              var na = nodes[e.a], nb = nodes[e.b];
              var dx = nb.x - na.x, dy = nb.y - na.y, d = Math.hypot(dx, dy) || 1;
              var x1 = na.x + (dx / d) * (na.r + 6);
              var y1 = na.y + (dy / d) * (na.r + 6);
              var x2 = nb.x - (dx / d) * (nb.r + (showDir ? 14 : 6));
              var y2 = nb.y - (dy / d) * (nb.r + (showDir ? 14 : 6));
              var sw = showWeight ? (e.w === 2 ? 10 : 4) : 4;
              var col = showWeight && e.w === 2 ? '#2b62a0' : '#8c8a7e';
              svgHtml += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round"' + (showDir ? ' marker-end="url(#s04-arr)"' : '') + '/>';
              if (showWeight && e.w > 1) {
                var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
                svgHtml += '<rect x="' + (mx - 22) + '" y="' + (my - 17) + '" width="44" height="34" rx="12" fill="#dce6f9" stroke="#2b62a0" stroke-width="2"/>';
                svgHtml += '<text x="' + mx + '" y="' + (my + 8) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#0d2d5c">2x</text>';
              }
            });
          }

          nodes.forEach(function (n) {
            svgHtml += '<g transform="translate(' + n.x + ',' + n.y + ')">';
            svgHtml += '<circle r="' + n.r + '" fill="' + n.c + '" stroke="#fbfaf7" stroke-width="5"/>';
            if (showAttr) {
              svgHtml += '<text y="8" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#fff">' + n.deg + '</text>';
            }
            svgHtml += '<text y="' + (n.r + 32) + '" text-anchor="middle" font-family="LINE Seed JP, sans-serif" font-size="26" font-weight="800" fill="#1a1b18">' + n.label + '</text>';
            svgHtml += '</g>';
          });

          frameEl.querySelector('#s04-svg').innerHTML = svgHtml;
          var caps = [
            t('Step 1: まず「誰（何）を点にするか」を決める', 'Step 1: Define what each node represents'),
            t('Step 2: つながりの根拠があるペアを線で結ぶ', 'Step 2: Connect pairs with documented ties'),
            t('Step 3: 向き（Source → Target）を加えると流れが見える', 'Step 3: Add direction (Source → Target)'),
            t('Step 4: 重み（回数）を太さにすると Aki→Ren が際立つ', 'Step 4: Map weight to thickness (Aki→Ren = 2x)'),
            t('Step 5: 色（役割）＋サイズ（入次数）で構造が一目で分かる', 'Step 5: Color (group) + size (in-degree) reveal the bridge')
          ];
          frameEl.querySelector('#s04-caption').textContent = caps[step - 1];
        }

        frameEl.querySelectorAll('.s04-step').forEach(function (b) {
          b.addEventListener('click', function () {
            if (s04AutoTimer) { clearInterval(s04AutoTimer); s04AutoTimer = null; }
            drawStep(Number(b.getAttribute('data-step')));
          });
        });

        frameEl.querySelector('#s04-replay').addEventListener('click', function () {
          if (s04AutoTimer) clearInterval(s04AutoTimer);
          var k = 1;
          drawStep(1);
          s04AutoTimer = setInterval(function () {
            k++;
            if (k > 5) { clearInterval(s04AutoTimer); s04AutoTimer = null; return; }
            drawStep(k);
          }, 950);
        });

        drawStep(s04Step);
      }
    },

    /* 05 — Under the Hood: Just Two Tables (Nodes & Edges) */
    {
      id: 's05',
      num: '05',
      title: function () { return t('裏側はたった「2枚の表」だけ', 'Under the Hood: Just Two Tables'); },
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
              '<div>' +
                '<div class="sf-kicker" data-k="kicker-top">04 · DATA STRUCTURE</div>' +
                '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                  t('複雑な図も、正体はたった<span class="hl hl-b">2枚の表</span>。', 'Every network is just <span class="hl hl-b">two simple tables</span>.') +
                '</h1>' +
              '</div>' +
              '<p class="sf-lead">' + t('行にカーソルを合わせると図と連動', 'Hover rows to highlight the graph') + '</p>' +
            '</div>' +
            '<div class="s05-grid">' +
              '<div class="s-tbl-card" data-in="rise" data-delay="110">' +
                '<div class="s-tbl-title"><span>nodes.csv</span><span style="color:var(--blue);font-size:18px;">' + t('誰がいるか', 'Who exists') + '</span></div>' +
                '<table class="s-tbl"><thead><tr><th>Id</th><th>Label</th><th>Group</th></tr></thead><tbody>' +
                  nRows.map(function (r) {
                    return '<tr data-hi-node="' + r[0] + '"><td>' + r[0] + '</td><td>' + r[1] + '</td><td style="color:var(--sub);">' + r[2] + '</td></tr>';
                  }).join('') +
                '</tbody></table>' +
              '</div>' +

              '<div class="s-card" data-k="net-demo-box" style="padding:20px;align-items:center;justify-content:center;">' +
                '<svg id="s05-svg" viewBox="0 0 640 420" style="width:100%;height:auto;"></svg>' +
              '</div>' +

              '<div class="s-tbl-card" data-in="rise" data-delay="170">' +
                '<div class="s-tbl-title"><span>edges.csv</span><span style="color:var(--green);font-size:18px;">' + t('誰から誰へ', 'Who → Whom') + '</span></div>' +
                '<table class="s-tbl"><thead><tr><th>Source</th><th>Target</th><th>Weight</th></tr></thead><tbody>' +
                  eRows.map(function (r, idx) {
                    return '<tr data-hi-edge="' + idx + '"><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>';
                  }).join('') +
                '</tbody></table>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        var nodes = [
          { id: '0', label: 'Aki',  x: 76,  y: 210, c: '#2b62a0' },
          { id: '1', label: 'Ren',  x: 235, y: 100, c: '#2f7d4a' },
          { id: '2', label: 'Yui',  x: 235, y: 320, c: '#2f7d4a' },
          { id: '3', label: 'Mio',  x: 405, y: 210, c: '#b03f2b' },
          { id: '4', label: 'Sora', x: 565, y: 210, c: '#8a4f9e' }
        ];
        var edges = [
          { a: 0, b: 1, w: 2 },
          { a: 0, b: 2, w: 1 },
          { a: 1, b: 3, w: 1 },
          { a: 2, b: 3, w: 1 },
          { a: 3, b: 4, w: 1 }
        ];
        function draw(hiNode, hiEdge) {
          var html = '<defs><marker id="s05-arr" viewBox="0 -5 10 10" refX="8.5" refY="0" markerWidth="10" markerHeight="10" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,-4.5 L9.5,0 L0,4.5 Z" fill="#62635b"/></marker></defs>';
          edges.forEach(function (e, idx) {
            var na = nodes[e.a], nb = nodes[e.b];
            var dx = nb.x - na.x, dy = nb.y - na.y, d = Math.hypot(dx, dy) || 1;
            var x1 = na.x + (dx / d) * 34, y1 = na.y + (dy / d) * 34;
            var x2 = nb.x - (dx / d) * 42, y2 = nb.y - (dy / d) * 42;
            var active = hiEdge === idx || hiNode === na.id || hiNode === nb.id;
            var dim = (hiNode != null || hiEdge != null) && !active;
            var sw = e.w === 2 ? 9 : 4.5;
            html += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + (active ? '#2b62a0' : '#8c8a7e') + '" stroke-opacity="' + (dim ? '0.2' : '1') + '" stroke-width="' + sw + '" stroke-linecap="round" marker-end="url(#s05-arr)"/>';
          });
          nodes.forEach(function (n) {
            var active = hiNode === n.id || (hiEdge != null && (edges[hiEdge].a === Number(n.id) || edges[hiEdge].b === Number(n.id)));
            var dim = (hiNode != null || hiEdge != null) && !active;
            html += '<g transform="translate(' + n.x + ',' + n.y + ')" opacity="' + (dim ? '0.28' : '1') + '">';
            if (active) html += '<circle r="38" fill="none" stroke="#2b62a0" stroke-width="5" opacity="0.45"/>';
            html += '<circle r="29" fill="' + n.c + '" stroke="#fbfaf7" stroke-width="4"/>';
            html += '<text y="7" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="19" font-weight="800" fill="#fff">' + n.id + '</text>';
            html += '<text y="56" text-anchor="middle" font-family="LINE Seed JP, sans-serif" font-size="22" font-weight="800" fill="#1a1b18">' + n.label + '</text>';
            html += '</g>';
          });
          frameEl.querySelector('#s05-svg').innerHTML = html;
        }
        draw(null, null);

        frameEl.querySelectorAll('[data-hi-node]').forEach(function (trEl) {
          trEl.addEventListener('pointerenter', function () { draw(trEl.getAttribute('data-hi-node'), null); });
          trEl.addEventListener('pointerleave', function () { draw(null, null); });
        });
        frameEl.querySelectorAll('[data-hi-edge]').forEach(function (trEl) {
          trEl.addEventListener('pointerenter', function () { draw(null, Number(trEl.getAttribute('data-hi-edge'))); });
          trEl.addEventListener('pointerleave', function () { draw(null, null); });
        });
      }
    },

    /* 06 — Live Showcase: AUDIOGRAPH */
    {
      id: 's06',
      num: '06',
      title: function () { return t('実演① 自作アプリ「AUDIOGRAPH」', 'Live Showcase: AUDIOGRAPH'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<div>' +
                '<div class="sf-kicker" data-k="kicker-top">05 · LIVE SHOWCASE · BUILT WITH D3 + SPOTIFY API</div>' +
                '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                  t('音楽の共演をネットワークにする：<span class="hl hl-g">AUDIOGRAPH</span>', 'Mapping Music Collaborations: <span class="hl hl-g">AUDIOGRAPH</span>') +
                '</h1>' +
              '</div>' +
            '</div>' +
            '<div class="s06-grid">' +
              '<div class="ag-shot-wrap" data-in="pop" data-delay="100">' +
                '<img src="assets/audiograph.png" alt="AUDIOGRAPH featuring network visualization">' +
              '</div>' +
              '<div class="ag-facts">' +
                '<div class="ag-fact-row" data-in="rise" data-delay="140">' +
                  '<span class="ag-fact-k">NODES &amp; EDGES</span>' +
                  t('点＝Spotify アーティスト（525名）<br>線＝featuring 共演（太さ＝共演曲数）', 'Node = Spotify Artist (525 artists)<br>Edge = featuring tracks (width = track count)') +
                '</div>' +
                '<div class="ag-fact-row" data-in="rise" data-delay="200">' +
                  '<span class="ag-fact-k">3 MODES</span>' +
                  t('INTERNATIONAL / JAPANESE に加え、<br><b>PERSONAL</b> で自分の聴くアーティストから即生成', 'INTERNATIONAL / JAPANESE presets plus<br><b>PERSONAL</b> mode from your own Spotify history') +
                '</div>' +
                '<div class="ag-fact-row" data-in="rise" data-delay="260">' +
                  '<span class="ag-fact-k">WHAT REVEALS?</span>' +
                  t('ヒップホップの客演ハブ（Wiz Khalifa, Ty Dolla $ign 等）やジャンルを跨ぐ橋渡しが見える', 'Highlights Hip-Hop featuring hubs (Wiz Khalifa, Ty Dolla $ign) and cross-genre bridges') +
                '</div>' +
                '<div class="s-cta-row" data-in="rise" data-delay="320">' +
                  '<a class="s-cta" href="https://audiograph-data-visualization.vercel.app/" target="_blank" rel="noopener">' + t('AUDIOGRAPH を開く ↗', 'Launch AUDIOGRAPH ↗') + '</a>' +
                  '<button type="button" class="s-cta is-tonal" id="s06-load-ag">' + t('実測抜粋をツールで触る →', 'Open Excerpt in Tool →') + '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        var btn = frameEl.querySelector('#s06-load-ag');
        if (btn) btn.addEventListener('click', function () { jumpToToolWithPreset('audiograph'); });
      }
    },

    /* 07 — Interoperability Ecosystem */
    {
      id: 's07',
      num: '07',
      title: function () { return t('ツールを跨ぐ「共通データ言語」', 'One Data Format, Any Visualization Tool'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<div>' +
                '<div class="sf-kicker" data-k="kicker-top">06 · INTEROPERABILITY</div>' +
                '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                  t('標準フォーマットなら、<span class="hl hl-b">ツール間を自由に行き来</span>できる。', 'Standard formats let you <span class="hl hl-b">move freely</span> across tools.') +
                '</h1>' +
              '</div>' +
            '</div>' +
            '<div class="s07-wrap" data-in="fade" data-delay="120">' +
              '<svg viewBox="0 0 1680 650" style="width:100%;height:auto;" aria-label="Interoperability ecosystem">' +
                /* Flowing bidirectional connectors */
                '<g fill="none" stroke-width="5" stroke-linecap="round">' +
                  '<path class="eco-flow" d="M 466 155 C 600 155, 625 300, 700 315" stroke="#2f7d4a"/>' +
                  '<path class="eco-flow" d="M 466 495 C 600 495, 625 350, 700 335" stroke="#8a4f9e"/>' +
                  '<path class="eco-flow" d="M 980 315 C 1055 300, 1085 145, 1214 145" stroke="#2b62a0"/>' +
                  '<path class="eco-flow" d="M 980 325 C 1065 325, 1120 325, 1214 325" stroke="#9e6714"/>' +
                  '<path class="eco-flow" d="M 980 335 C 1055 350, 1085 505, 1214 505" stroke="#b03f2b"/>' +
                '</g>' +

                /* Format badges on edges */
                '<g font-family="JetBrains Mono, monospace" font-size="20" font-weight="800" text-anchor="middle">' +
                  '<rect x="515" y="185" width="136" height="40" rx="12" fill="#d8ecd9"/><text x="583" y="212" fill="#113d22">CSV × 2</text>' +
                  '<rect x="505" y="420" width="156" height="40" rx="12" fill="#ecddf5"/><text x="583" y="447" fill="#3b1550">D3 / JSON</text>' +
                  '<rect x="1028" y="175" width="140" height="40" rx="12" fill="#dce6f9"/><text x="1098" y="202" fill="#0d2d5c">GEXF 1.2</text>' +
                  '<rect x="1030" y="276" width="136" height="40" rx="12" fill="#f6e7c6"/><text x="1098" y="303" fill="#5d3904">GraphML</text>' +
                  '<rect x="1024" y="425" width="148" height="40" rx="12" fill="#fadcd6"/><text x="1098" y="452" fill="#6e190c">PNG / SVG</text>' +
                '</g>' +

                /* Left Cards */
                '<g>' +
                  '<rect x="16" y="80" width="450" height="150" rx="24" fill="#fbfaf7" stroke="#dedcd3" stroke-width="2.5"/>' +
                  '<text x="48" y="138" font-family="LINE Seed JP, sans-serif" font-size="28" font-weight="800" fill="#1a1b18">Sheets / Excel / Flourish</text>' +
                  '<text x="48" y="182" font-family="LINE Seed JP, sans-serif" font-size="21" font-weight="700" fill="#62635b">' + t('班データの表 (Nodes &amp; Edges)', 'Group spreadsheet tables') + '</text>' +

                  '<rect x="16" y="420" width="450" height="150" rx="24" fill="#fbfaf7" stroke="#dedcd3" stroke-width="2.5"/>' +
                  '<text x="48" y="478" font-family="LINE Seed JP, sans-serif" font-size="28" font-weight="800" fill="#1a1b18">AUDIOGRAPH / Web</text>' +
                  '<text x="48" y="522" font-family="LINE Seed JP, sans-serif" font-size="21" font-weight="700" fill="#62635b">' + t('Graphology / D3 JSON 読込対応', 'Graphology &amp; D3 JSON import') + '</text>' +
                '</g>' +

                /* Center Hub Card */
                '<g>' +
                  '<rect x="700" y="210" width="280" height="230" rx="32" fill="#1a1b18"/>' +
                  '<text x="840" y="295" text-anchor="middle" font-family="LINE Seed JP, sans-serif" font-size="36" font-weight="800" fill="#ffffff">NetGraph</text>' +
                  '<text x="840" y="340" text-anchor="middle" font-family="LINE Seed JP, sans-serif" font-size="36" font-weight="800" fill="#9bc2f7">Studio</text>' +
                  '<text x="840" y="395" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="19" font-weight="700" fill="#c7c6bc">' + t('GUI + 表 + 変換ハブ', 'GUI + Table + Hub') + '</text>' +
                '</g>' +

                /* Right Cards */
                '<g>' +
                  '<rect x="1214" y="70" width="450" height="150" rx="24" fill="#dce6f9" stroke="#2b62a0" stroke-width="2.5"/>' +
                  '<text x="1248" y="128" font-family="LINE Seed JP, sans-serif" font-size="30" font-weight="800" fill="#0d2d5c">Gephi Lite / Gephi</text>' +
                  '<text x="1248" y="172" font-family="LINE Seed JP, sans-serif" font-size="21" font-weight="700" fill="#3d5985">' + t('座標・色・重みのまま開いて解析', 'Keep coords, colors &amp; weights') + '</text>' +

                  '<rect x="1214" y="250" width="450" height="150" rx="24" fill="#fbfaf7" stroke="#dedcd3" stroke-width="2.5"/>' +
                  '<text x="1248" y="308" font-family="LINE Seed JP, sans-serif" font-size="28" font-weight="800" fill="#1a1b18">Cytoscape / NetworkX</text>' +
                  '<text x="1248" y="352" font-family="LINE Seed JP, sans-serif" font-size="21" font-weight="700" fill="#62635b">' + t('Python / 研究用グラフ分析へ', 'Python &amp; scientific analysis') + '</text>' +

                  '<rect x="1214" y="430" width="450" height="150" rx="24" fill="#fadcd6" stroke="#b03f2b" stroke-width="2.5"/>' +
                  '<text x="1248" y="488" font-family="LINE Seed JP, sans-serif" font-size="28" font-weight="800" fill="#6e190c">' + t('Week 12 宿題提出', 'Week 12 Homework') + '</text>' +
                  '<text x="1248" y="532" font-family="LINE Seed JP, sans-serif" font-size="21" font-weight="700" fill="#8f3b2c">' + t('点と線の凡例付き画像 (2x PNG)', '2x PNG with node/edge legend') + '</text>' +
                '</g>' +
              '</svg>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* 08 — Live Demo Plan (Jump straight into workbench!) */
    {
      id: 's08',
      num: '08',
      title: function () { return t('実演② ツールで作って Gephi Lite へ渡す', 'Live Demo: Build & Hand Off to Gephi Lite'); },
      render: function () {
        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<div>' +
                '<div class="sf-kicker" data-k="kicker-top">07 · LIVE WORKBENCH DEMO</div>' +
                '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                  t('いまから<span class="hl hl-b">3ステップ</span>で実演します。', 'Live demo in <span class="hl hl-b">3 quick steps</span>.') +
                '</h1>' +
              '</div>' +
            '</div>' +
            '<div class="s08-steps">' +
              '<div class="demo-step-card" data-in="rise" data-delay="100">' +
                '<div class="demo-step-num">01</div>' +
                '<h2 class="demo-step-title">' + t('直感でつくる → 表が動く', 'Draw → Tables Sync Live') + '</h2>' +
                '<p class="demo-step-desc">' + t('ダブルクリックで点、ドラッグで線。右側の Nodes / Edges 表がリアルタイムに変わるのを確認。', 'Double-click to add nodes, drag to link. Watch Nodes &amp; Edges tables update in sync.') + '</p>' +
                '<div style="margin-top:auto;padding:12px 16px;border-radius:14px;background:var(--t-blue-bg);color:var(--t-blue-ink);font-family:var(--font-mono);font-size:18px;font-weight:700;">Double-click · Shift+Drag</div>' +
              '</div>' +
              '<div class="demo-step-card" data-in="rise" data-delay="170">' +
                '<div class="demo-step-num" style="color:var(--coral);">02</div>' +
                '<h2 class="demo-step-title">' + t('5人データ &amp; Mio ミュート', '5-Person Data &amp; Mute Mio') + '</h2>' +
                '<p class="demo-step-desc">' + t('Aki→Ren の重み2、入次数サイズ化。Mio を一時ミュートすると島が 1→2 に分断される！', 'Inspect Aki→Ren weight 2 and in-degree sizing. Mute Mio and watch components split 1→2.') + '</p>' +
                '<div style="margin-top:auto;padding:12px 16px;border-radius:14px;background:var(--t-coral-bg);color:var(--t-coral-ink);font-family:var(--font-mono);font-size:18px;font-weight:700;">◌ Mute Mio → Comp. 1 → 2</div>' +
              '</div>' +
              '<div class="demo-step-card" data-in="rise" data-delay="240">' +
                '<div class="demo-step-num" style="color:var(--green);">03</div>' +
                '<h2 class="demo-step-title">' + t('GEXF 書き出し → Gephi Lite', 'Export GEXF → Gephi Lite') + '</h2>' +
                '<p class="demo-step-desc">' + t('そのまま .gexf を保存し、Gephi Lite にドロップ。座標・色・重みがそのまま再現される。', 'Save .gexf and drop it straight into Gephi Lite with positions, colors, and weights intact.') + '</p>' +
                '<div style="margin-top:auto;padding:12px 16px;border-radius:14px;background:var(--t-green-bg);color:var(--t-green-ink);font-family:var(--font-mono);font-size:18px;font-weight:700;">network.gexf → lite.gephi.org</div>' +
              '</div>' +
            '</div>' +
            '<div class="s-cta-row" data-in="rise" data-delay="300">' +
              '<button type="button" class="s-cta" id="s08-go-mentions">' + t('ツールで 5人データを開く →', 'Open 5-Person Sample →') + '</button>' +
              '<button type="button" class="s-cta is-tonal" id="s08-go-flavor">' + t('食材ペアリングを開く →', 'Open Flavor Pairing →') + '</button>' +
              '<button type="button" class="s-cta is-blue" id="s08-go-blank">' + t('空白から作る →', 'Start Blank →') + '</button>' +
              '<a class="s-cta is-blue" href="https://lite.gephi.org/" target="_blank" rel="noopener">Gephi Lite ↗</a>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        frameEl.querySelector('#s08-go-mentions').addEventListener('click', function () { jumpToToolWithPreset('mentions'); });
        frameEl.querySelector('#s08-go-flavor').addEventListener('click', function () { jumpToToolWithPreset('flavor'); });
        frameEl.querySelector('#s08-go-blank').addEventListener('click', function () { jumpToToolWithPreset('blank'); });
      }
    },

    /* 09 — Try It Yourself & Auto QR */
    {
      id: 's09',
      num: '09',
      title: function () { return t('みんなで試してみよう！＋宿題ヒント', 'Try It Now + Homework Checklist'); },
      render: function () {
        var displayUrl = (global.location && /^https?:/.test(global.location.protocol))
          ? (global.location.origin + global.location.pathname)
          : DEFAULT_PUBLIC_URL;

        return (
          '<div class="sf-pad">' +
            '<div class="sf-head">' +
              '<div>' +
                '<div class="sf-kicker" data-k="kicker-top">08 · HANDS-ON &amp; STUDIO BRIDGE</div>' +
                '<h1 class="sf-h1" data-k="hero-title" data-in="rise" data-delay="50">' +
                  t('自分のPCで開いて、<span class="hl hl-g">1枚つくってみよう</span>。', 'Open it on your laptop &amp; <span class="hl hl-g">build your first view</span>.') +
                '</h1>' +
              '</div>' +
            '</div>' +
            '<div class="s09-grid">' +
              '<div class="s09-list">' +
                '<div class="s09-item" data-in="rise" data-delay="100">' +
                  '<span class="s09-badge">1</span>' +
                  '<div><h3>' + t('Activity 1：5人データで試す', 'Activity 1: Test the 5-account sample') + '</h3><p>' + t('Mio を一時ミュートして孤立を確認し、GEXF を Gephi Lite で開いてみよう。', 'Mute Mio to test isolation, then export GEXF and open in Gephi Lite.') + '</p></div>' +
                '</div>' +
                '<div class="s09-item" data-in="rise" data-delay="170">' +
                  '<span class="s09-badge" style="background:var(--t-blue-bg);color:var(--t-blue-ink);">2</span>' +
                  '<div><h3>' + t('Studio：班のデータから3組を入れてみる', 'Studio: Try 3 real pairs from your group data') + '</h3><p>' + t('「一覧編集」タブにペアを貼るか、CSV をドロップするだけで即ネットワーク化。', 'Paste pairs into the Pairs tab or drop your CSV straight onto the canvas.') + '</p></div>' +
                '</div>' +
                '<div class="s09-item" data-in="rise" data-delay="240">' +
                  '<span class="s09-badge" style="background:var(--t-coral-bg);color:var(--t-coral-ink);">3</span>' +
                  '<div><h3>' + t('宿題：図1枚（凡例付）＋ 説明2文', 'Homework: 1 graphic (with legend) + 2 sentences') + '</h3><p>' + t('左下の「点の意味・線の意味」を書き換えて PNG 書出すれば、そのまま提出画像に！', 'Edit the node/edge legend bottom-left and export 2x PNG ready to submit.') + '</p></div>' +
                '</div>' +
              '</div>' +

              '<div class="qr-panel" data-in="pop" data-delay="180">' +
                '<div class="qr-box" id="s09-qr"></div>' +
                '<div class="qr-url" id="s09-url">' + displayUrl + '</div>' +
                '<button type="button" class="s-cta" id="s09-enter-tool" style="width:100%;justify-content:center;">' + t('スライドを閉じてツールを使う →', 'Close Slides &amp; Use Tool →') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        var qrEl = frameEl.querySelector('#s09-qr');
        var urlText = frameEl.querySelector('#s09-url').textContent;
        if (qrEl && typeof global.QRCode === 'function') {
          qrEl.innerHTML = '';
          new global.QRCode(qrEl, {
            text: urlText,
            width: 244,
            height: 244,
            colorDark: '#1a1b18',
            colorLight: '#ffffff',
            correctLevel: global.QRCode.CorrectLevel.M
          });
        }
        frameEl.querySelector('#s09-enter-tool').addEventListener('click', function () {
          close();
        });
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
        ? [{ opacity: 0, transform: 'scale(0.86)' }, { opacity: 1, transform: 'scale(1)' }]
        : [{ opacity: 0 }, { opacity: 1 }];
    el.animate(kf, { duration: kind === 'fade' ? 360 : 460, delay: delay, easing: FLIP_EASING, fill: 'backwards' });
  }

  function goTo(nextIdx, opts) {
    opts = opts || {};
    var target = Math.max(0, Math.min(FRAMES.length - 1, nextIdx));
    if (target === curIndex && !opts.force && stageEl.children.length) return;

    if (s04AutoTimer) { clearInterval(s04AutoTimer); s04AutoTimer = null; }

    var reduced = isReducedMotion() || Boolean(opts.instant);
    stageEl.querySelectorAll('.sframe.is-leaving').forEach(function (el) { el.remove(); });
    var oldFrame = stageEl.querySelector('.sframe:not(.is-leaving)');
    var oldSnap = snapshotKeys(oldFrame);

    var spec = FRAMES[target];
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
        goTo(Number(btn.getAttribute('data-ov')));
      });
    });
  }

  function toggleOverview(force) {
    var openState = force != null ? Boolean(force) : !ovEl.classList.contains('is-open');
    ovEl.classList.toggle('is-open', openState);
    ovEl.setAttribute('aria-hidden', openState ? 'false' : 'true');
    if (openState) renderOverview();
  }

  /* ========================================================================
     Seamless FLIP Expand / Collapse from Top-Right Mini Thumbnail
     ======================================================================== */

  function open(startIndex, opts) {
    opts = opts || {};
    if (startIndex != null) curIndex = Math.max(0, Math.min(FRAMES.length - 1, startIndex));
    isOpen = true;
    fitStage();
    overlayEl.classList.add('is-open');
    overlayEl.setAttribute('aria-hidden', 'false');
    goTo(curIndex, { instant: true, force: true });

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
    if (!isOpen) return;
    if (s04AutoTimer) { clearInterval(s04AutoTimer); s04AutoTimer = null; }
    toggleOverview(false);

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }

    function finishClose() {
      isOpen = false;
      overlayEl.classList.remove('is-open');
      overlayEl.setAttribute('aria-hidden', 'true');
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
        easing: FLIP_EASING
      });
      anim.onfinish = finishClose;
    } else {
      finishClose();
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

  /* ========================================================================
     Wiring & Hash Support (#slide=N for direct preview / QA)
     ======================================================================== */

  function initSlides() {
    triggerBtn.addEventListener('click', function () { open(curIndex); });
    shPrev.addEventListener('click', function () { goTo(curIndex - 1); });
    shNext.addEventListener('click', function () { goTo(curIndex + 1); });
    shCounter.addEventListener('click', function () { toggleOverview(); });
    shOverview.addEventListener('click', function () { toggleOverview(); });
    shFs.addEventListener('click', toggleFullscreen);
    shLang.addEventListener('click', function () {
      if (global.NetGraphApp) global.NetGraphApp.toggleLang();
    });
    shClose.addEventListener('click', function () { close(); });
    ovClose.addEventListener('click', function () { toggleOverview(false); });
    ovEl.addEventListener('click', function (e) { if (e.target === ovEl) toggleOverview(false); });

    if (global.NetGraphApp && global.NetGraphApp.onLangChange) {
      global.NetGraphApp.onLangChange(function () {
        if (isOpen) goTo(curIndex, { instant: true, force: true });
      });
    }

    global.addEventListener('resize', fitStage);
    document.addEventListener('fullscreenchange', fitStage);

    document.addEventListener('keydown', function (e) {
      if (!isOpen) return;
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
        if (k === ' ' && e.target && e.target.tagName === 'BUTTON') return;
        e.preventDefault();
        goTo(curIndex + 1);
      } else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') {
        e.preventDefault();
        goTo(curIndex - 1);
      } else if (k === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (k === 'End') {
        e.preventDefault();
        goTo(FRAMES.length - 1);
      }
    });

    /* Check URL hash (#slide=1 .. #slide=9) for instant slide open */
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
