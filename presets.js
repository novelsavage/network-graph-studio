/* ==========================================================================
   presets.js — Curated Bilingual Network Presets for Week 12 Workshop
   ========================================================================== */

(function (global) {
  'use strict';

  var PRESETS = {
    mentions: {
      id: 'mentions',
      badge: { ja: '授業共通例', en: 'Class Sample' },
      title: { ja: '5人メンション（授業データ）', en: '5-Account Mentions (Class)' },
      desc: {
        ja: 'Aki→Ren は2回呼びかけ（重み2）。Mio を一時ミュートすると Sora が孤立します。',
        en: 'Aki mentions Ren twice (weight 2). Mute Mio to watch Sora become isolated.'
      },
      directed: true,
      sizeBy: 'inDegree',
      legend: {
        node: { ja: '点：アカウント（サイズ＝入次数）', en: 'Node: Account (size = in-degree)' },
        edge: { ja: '矢印：@メンション（太さ＝回数）', en: 'Arrow: @mention (width = count)' }
      },
      nodes: [
        { id: '0', label: 'Aki',  group: 'Sender', color: '#2b62a0', x: 180, y: 310, muted: false },
        { id: '1', label: 'Ren',  group: 'Relay',  color: '#2f7d4a', x: 400, y: 180, muted: false },
        { id: '2', label: 'Yui',  group: 'Relay',  color: '#2f7d4a', x: 400, y: 440, muted: false },
        { id: '3', label: 'Mio',  group: 'Bridge', color: '#b03f2b', x: 630, y: 310, muted: false },
        { id: '4', label: 'Sora', group: 'Target', color: '#8a4f9e', x: 860, y: 310, muted: false }
      ],
      edges: [
        { id: 'e0', source: '0', target: '1', weight: 2, label: '2x' },
        { id: 'e1', source: '0', target: '2', weight: 1, label: '' },
        { id: 'e2', source: '1', target: '3', weight: 1, label: '' },
        { id: 'e3', source: '2', target: '3', weight: 1, label: '' },
        { id: 'e4', source: '3', target: '4', weight: 1, label: '' }
      ]
    },

    flavor: {
      id: 'flavor',
      badge: { ja: '独自事例', en: 'Culinary' },
      title: { ja: '食材ペアリング（和食 vs 洋食）', en: 'Flavor Pairing (East Asia vs West)' },
      desc: {
        ja: 'Ahn et al. (2011) 着想。サイズを「媒介中心性」にすると橋渡し食材（玉ねぎ・にんにく・卵）が浮かびます。',
        en: 'Inspired by Ahn et al. (2011). Switch size to Betweenness to highlight bridge ingredients.'
      },
      directed: false,
      sizeBy: 'betweenness',
      legend: {
        node: { ja: '点：食材（緑＝和食系 / 青＝洋食系 / 紫＝橋渡し）', en: 'Node: Ingredient (Green=East Asian / Blue=Western / Purple=Bridge)' },
        edge: { ja: '線：レシピでの組み合わせ（太さ＝頻度）', en: 'Edge: Recipe co-occurrence (width = strength)' }
      },
      nodes: [
        { id: 'soy',    label: '醤油 / Soy',     group: 'East Asia', color: '#2f7d4a', x: 250, y: 240, muted: false },
        { id: 'miso',   label: '味噌 / Miso',    group: 'East Asia', color: '#2f7d4a', x: 180, y: 360, muted: false },
        { id: 'dashi',  label: 'だし / Dashi',   group: 'East Asia', color: '#2f7d4a', x: 290, y: 450, muted: false },
        { id: 'tofu',   label: '豆腐 / Tofu',    group: 'East Asia', color: '#2f7d4a', x: 140, y: 220, muted: false },
        { id: 'ginger', label: 'しょうが / Ginger', group: 'East Asia', color: '#2f7d4a', x: 350, y: 170, muted: false },
        { id: 'sesame', label: 'ごま油 / Sesame', group: 'East Asia', color: '#2f7d4a', x: 360, y: 330, muted: false },

        { id: 'onion',  label: '玉ねぎ / Onion',  group: 'Bridge',    color: '#8a4f9e', x: 520, y: 230, muted: false },
        { id: 'garlic', label: 'にんにく / Garlic', group: 'Bridge',  color: '#8a4f9e', x: 530, y: 360, muted: false },
        { id: 'egg',    label: '卵 / Egg',       group: 'Bridge',    color: '#8a4f9e', x: 510, y: 470, muted: false },

        { id: 'butter', label: 'バター / Butter', group: 'Western',  color: '#2b62a0', x: 720, y: 210, muted: false },
        { id: 'cheese', label: 'チーズ / Cheese', group: 'Western',  color: '#2b62a0', x: 840, y: 270, muted: false },
        { id: 'tomato', label: 'トマト / Tomato', group: 'Western',  color: '#2b62a0', x: 740, y: 370, muted: false },
        { id: 'olive',  label: 'オリーブ油 / Olive', group: 'Western', color: '#2b62a0', x: 860, y: 410, muted: false },
        { id: 'basil',  label: 'バジル / Basil',  group: 'Western',  color: '#2b62a0', x: 730, y: 490, muted: false }
      ],
      edges: [
        { id: 'f0',  source: 'soy',    target: 'dashi',  weight: 5, label: '' },
        { id: 'f1',  source: 'soy',    target: 'miso',   weight: 3, label: '' },
        { id: 'f2',  source: 'soy',    target: 'tofu',   weight: 4, label: '' },
        { id: 'f3',  source: 'soy',    target: 'ginger', weight: 4, label: '' },
        { id: 'f4',  source: 'soy',    target: 'sesame', weight: 4, label: '' },
        { id: 'f5',  source: 'miso',   target: 'dashi',  weight: 5, label: '' },
        { id: 'f6',  source: 'miso',   target: 'tofu',   weight: 4, label: '' },
        { id: 'f7',  source: 'ginger', target: 'sesame', weight: 3, label: '' },

        { id: 'f8',  source: 'soy',    target: 'onion',  weight: 3, label: '' },
        { id: 'f9',  source: 'ginger', target: 'garlic', weight: 4, label: '' },
        { id: 'f10', source: 'sesame', target: 'garlic', weight: 4, label: '' },
        { id: 'f11', source: 'dashi',  target: 'egg',    weight: 4, label: '' },

        { id: 'f12', source: 'onion',  target: 'butter', weight: 4, label: '' },
        { id: 'f13', source: 'onion',  target: 'tomato', weight: 4, label: '' },
        { id: 'f14', source: 'garlic', target: 'tomato', weight: 5, label: '' },
        { id: 'f15', source: 'garlic', target: 'olive',  weight: 5, label: '' },
        { id: 'f16', source: 'egg',    target: 'butter', weight: 4, label: '' },
        { id: 'f17', source: 'egg',    target: 'cheese', weight: 3, label: '' },

        { id: 'f18', source: 'butter', target: 'cheese', weight: 5, label: '' },
        { id: 'f19', source: 'cheese', target: 'tomato', weight: 4, label: '' },
        { id: 'f20', source: 'tomato', target: 'olive',  weight: 5, label: '' },
        { id: 'f21', source: 'tomato', target: 'basil',  weight: 5, label: '' },
        { id: 'f22', source: 'olive',  target: 'basil',  weight: 4, label: '' },
        { id: 'f23', source: 'cheese', target: 'basil',  weight: 3, label: '' }
      ]
    },

    audiograph: {
      id: 'audiograph',
      badge: { ja: '実測データ', en: 'AUDIOGRAPH' },
      title: { ja: 'AUDIOGRAPH 実測抜粋（Spotify共演）', en: 'AUDIOGRAPH Excerpt (Spotify)' },
      desc: {
        ja: '自作アプリ AUDIOGRAPH の実測データ（Wiz Khalifa 周辺10名）。Spotify の featuring 回数を重みにしています。',
        en: 'Real excerpt from AUDIOGRAPH (10 artists around Wiz Khalifa). Edge weight = featuring track count.'
      },
      directed: true,
      sizeBy: 'degree',
      legend: {
        node: { ja: '点：Spotify アーティスト（色＝主要ジャンル）', en: 'Node: Spotify Artist (color = genre)' },
        edge: { ja: '矢印：featuring 共演（太さ＝曲数）', en: 'Arrow: featuring track (width = count)' }
      },
      nodes: [
        { id: 'Wiz Khalifa',  label: 'Wiz Khalifa',  group: 'Hip-Hop',     color: '#2f7d4a', x: 470, y: 310, muted: false },
        { id: 'Ty Dolla $ign', label: 'Ty Dolla $ign', group: 'R&B',       color: '#2b62a0', x: 670, y: 240, muted: false },
        { id: 'Snoop Dogg',   label: 'Snoop Dogg',   group: 'Hip-Hop',     color: '#2f7d4a', x: 620, y: 460, muted: false },
        { id: 'Juicy J',      label: 'Juicy J',      group: 'Hip-Hop',     color: '#2f7d4a', x: 280, y: 390, muted: false },
        { id: 'Berner',       label: 'Berner',       group: 'Hip-Hop',     color: '#2f7d4a', x: 310, y: 180, muted: false },
        { id: 'Problem',      label: 'Problem',      group: 'Hip-Hop',     color: '#2f7d4a', x: 250, y: 290, muted: false },
        { id: 'Chevy Woods',  label: 'Chevy Woods',  group: 'Hip-Hop',     color: '#2f7d4a', x: 390, y: 470, muted: false },
        { id: '24hrs',        label: '24hrs',        group: 'R&B',         color: '#2b62a0', x: 540, y: 150, muted: false },
        { id: 'THEY.',        label: 'THEY.',        group: 'Alternative', color: '#8a4f9e', x: 690, y: 130, muted: false },
        { id: 'Jason Derulo', label: 'Jason Derulo', group: 'Dance',       color: '#9e6714', x: 820, y: 370, muted: false }
      ],
      edges: [
        { id: 'a0',  source: 'Ty Dolla $ign', target: 'Wiz Khalifa',   weight: 18, label: '' },
        { id: 'a1',  source: 'Wiz Khalifa',   target: 'Ty Dolla $ign', weight: 11, label: '' },
        { id: 'a2',  source: '24hrs',         target: 'Wiz Khalifa',   weight: 8,  label: '' },
        { id: 'a3',  source: 'Berner',        target: 'Wiz Khalifa',   weight: 8,  label: '' },
        { id: 'a4',  source: 'Wiz Khalifa',   target: 'Juicy J',       weight: 7,  label: '' },
        { id: 'a5',  source: 'Juicy J',       target: 'Wiz Khalifa',   weight: 5,  label: '' },
        { id: 'a6',  source: 'THEY.',         target: 'Wiz Khalifa',   weight: 7,  label: '' },
        { id: 'a7',  source: '24hrs',         target: 'Ty Dolla $ign', weight: 7,  label: '' },
        { id: 'a8',  source: 'Wiz Khalifa',   target: 'Problem',       weight: 6,  label: '' },
        { id: 'a9',  source: 'Wiz Khalifa',   target: 'Snoop Dogg',    weight: 6,  label: '' },
        { id: 'a10', source: 'THEY.',         target: 'Ty Dolla $ign', weight: 6,  label: '' },
        { id: 'a11', source: 'Wiz Khalifa',   target: 'Chevy Woods',   weight: 5,  label: '' },
        { id: 'a12', source: 'Jason Derulo',  target: 'Snoop Dogg',    weight: 5,  label: '' },
        { id: 'a13', source: 'Jason Derulo',  target: 'Ty Dolla $ign', weight: 5,  label: '' }
      ]
    },

    football: {
      id: 'football',
      badge: { ja: '戦術解析', en: 'Sports' },
      title: { ja: 'サッカー・パスネットワーク', en: 'Football Passing Network' },
      desc: {
        ja: 'Buldú et al. (2019) 着想。司令塔（#5 守備的MF）をミュートすると前線への供給が止まる様子が見えます。',
        en: 'Inspired by Buldú et al. (2019). Mute #5 Pivot to see the forward supply collapse.'
      },
      directed: true,
      sizeBy: 'betweenness',
      legend: {
        node: { ja: '点：選手（色＝ポジション）', en: 'Node: Player (color = role)' },
        edge: { ja: '矢印：パス（太さ＝成功本数）', en: 'Arrow: Completed passes (width = count)' }
      },
      nodes: [
        { id: 'GK',  label: '#1 GK',      group: 'Defense', color: '#9e6714', x: 160, y: 310, muted: false },
        { id: 'CB',  label: '#4 CB',      group: 'Defense', color: '#2b62a0', x: 310, y: 220, muted: false },
        { id: 'LB',  label: '#3 LB',      group: 'Defense', color: '#2b62a0', x: 320, y: 420, muted: false },
        { id: 'CDM', label: '#5 Pivot',   group: 'Midfield', color: '#b03f2b', x: 510, y: 310, muted: false },
        { id: 'CM',  label: '#8 Playmaker', group: 'Midfield', color: '#2f7d4a', x: 670, y: 210, muted: false },
        { id: 'LW',  label: '#11 Wing',   group: 'Attack',  color: '#8a4f9e', x: 700, y: 420, muted: false },
        { id: 'ST',  label: '#9 Striker', group: 'Attack',  color: '#8a4f9e', x: 860, y: 300, muted: false }
      ],
      edges: [
        { id: 'p0', source: 'GK',  target: 'CB',  weight: 10, label: '10' },
        { id: 'p1', source: 'GK',  target: 'LB',  weight: 6,  label: '6' },
        { id: 'p2', source: 'CB',  target: 'CDM', weight: 16, label: '16' },
        { id: 'p3', source: 'LB',  target: 'CDM', weight: 12, label: '12' },
        { id: 'p4', source: 'CB',  target: 'LB',  weight: 8,  label: '8' },
        { id: 'p5', source: 'CDM', target: 'CM',  weight: 18, label: '18' },
        { id: 'p6', source: 'CDM', target: 'LW',  weight: 11, label: '11' },
        { id: 'p7', source: 'CM',  target: 'CDM', weight: 9,  label: '9' },
        { id: 'p8', source: 'CM',  target: 'ST',  weight: 12, label: '12' },
        { id: 'p9', source: 'CM',  target: 'LW',  weight: 7,  label: '7' },
        { id: 'p10', source: 'LW', target: 'ST',  weight: 9,  label: '9' }
      ]
    },

    foodweb: {
      id: 'foodweb',
      badge: { ja: '生態系', en: 'Ecology' },
      title: { ja: '潮間帯の食物網（キーストーン種）', en: 'Intertidal Food Web (Keystone)' },
      desc: {
        ja: 'Paine (1966) 着想。頂点捕食者（ヒトデ）が複数種を制御する構造。誰が消えると均衡が崩れる？',
        en: 'Inspired by Paine (1966). See how one keystone predator connects and balances multiple prey.'
      },
      directed: true,
      sizeBy: 'outDegree',
      legend: {
        node: { ja: '点：生物種（色＝栄養段階）', en: 'Node: Species (color = trophic level)' },
        edge: { ja: '矢印：捕食関係（食べる → 食べられる）', en: 'Arrow: Predation (predator → prey)' }
      },
      nodes: [
        { id: 'starfish', label: 'ヒトデ / Pisaster',  group: 'Keystone',  color: '#b03f2b', x: 500, y: 120, muted: false },
        { id: 'whelk',    label: 'イボニシ / Whelk',   group: 'Predator',  color: '#9e6714', x: 740, y: 220, muted: false },
        { id: 'mussel',   label: 'ムール貝 / Mussel',  group: 'Herbivore', color: '#2b62a0', x: 300, y: 290, muted: false },
        { id: 'barnacle', label: 'フジツボ / Barnacle', group: 'Herbivore', color: '#2b62a0', x: 520, y: 310, muted: false },
        { id: 'chiton',   label: 'ヒザラガイ / Chiton', group: 'Herbivore', color: '#2b62a0', x: 740, y: 350, muted: false },
        { id: 'limpet',   label: 'カサガイ / Limpet',  group: 'Herbivore', color: '#2b62a0', x: 180, y: 400, muted: false },
        { id: 'algae',    label: '海藻 / Benthic Algae', group: 'Producer', color: '#2f7d4a', x: 640, y: 490, muted: false },
        { id: 'plankton', label: 'プランクトン / Plankton', group: 'Producer', color: '#2f7d4a', x: 360, y: 490, muted: false }
      ],
      edges: [
        { id: 'w0', source: 'starfish', target: 'mussel',   weight: 5, label: '主食' },
        { id: 'w1', source: 'starfish', target: 'barnacle', weight: 3, label: '' },
        { id: 'w2', source: 'starfish', target: 'chiton',   weight: 2, label: '' },
        { id: 'w3', source: 'starfish', target: 'limpet',   weight: 2, label: '' },
        { id: 'w4', source: 'whelk',    target: 'barnacle', weight: 3, label: '' },
        { id: 'w5', source: 'whelk',    target: 'mussel',   weight: 2, label: '' },
        { id: 'w6', source: 'mussel',   target: 'plankton', weight: 4, label: '' },
        { id: 'w7', source: 'barnacle', target: 'plankton', weight: 3, label: '' },
        { id: 'w8', source: 'chiton',   target: 'algae',    weight: 3, label: '' },
        { id: 'w9', source: 'limpet',   target: 'algae',    weight: 3, label: '' }
      ]
    },

    blank: {
      id: 'blank',
      badge: { ja: '空白', en: 'Blank' },
      title: { ja: 'ゼロから作る', en: 'Start from Scratch' },
      desc: {
        ja: 'キャンバスをダブルクリックして点を追加し、「線を引く」モードでつないでみましょう。',
        en: 'Double-click the canvas to add nodes, then switch to Connect mode to draw edges.'
      },
      directed: true,
      sizeBy: 'degree',
      legend: {
        node: { ja: '点：人物・要素（クリックして編集）', en: 'Node: Entity (click to edit)' },
        edge: { ja: '線：つながり（クリックして編集）', en: 'Edge: Relationship (click to edit)' }
      },
      nodes: [],
      edges: []
    }
  };

  function clonePreset(id) {
    var p = PRESETS[id] || PRESETS.mentions;
    return JSON.parse(JSON.stringify(p));
  }

  global.GraphPresets = {
    LIST: ['mentions', 'flavor', 'audiograph', 'football', 'foodweb', 'blank'],
    PRESETS: PRESETS,
    clone: clonePreset
  };
})(window);
