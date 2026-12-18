/* ==========================================================================
   presets.js — Concise Curated Bilingual Network Presets (Week 12 Workshop)
   ========================================================================== */

(function (global) {
  'use strict';

  var PRESETS = {
    mentions: {
      id: 'mentions',
      title: { ja: '5人メンション', en: '5-Account Mentions' },
      meta: { ja: '5人', en: '5 nodes' },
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

    audiograph: {
      id: 'audiograph',
      title: { ja: 'AUDIOGRAPH（Spotify共演）', en: 'AUDIOGRAPH (Spotify)' },
      meta: { ja: '10名', en: '10 nodes' },
      directed: true,
      sizeBy: 'degree',
      legend: {
        node: { ja: '点：Spotify アーティスト（色＝ジャンル）', en: 'Node: Spotify Artist (color = genre)' },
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

    /* Actual FC Barcelona 11-player passing network (Buldú et al., 2019 Fig. 1) */
    football: {
      id: 'football',
      title: { ja: 'FCバルセロナ・パス回し', en: 'FC Barcelona Passing' },
      meta: { ja: '11選手', en: '11 players' },
      directed: true,
      sizeBy: 'degree',
      legend: {
        node: { ja: '点：FCバルセロナ選手（色＝ポジション）', en: 'Node: FC Barcelona player (color = role)' },
        edge: { ja: '矢印：パス（太さ＝本数）', en: 'Arrow: Passes (width = volume)' }
      },
      nodes: [
        { id: 'Valdes',   label: 'Valdés',   group: 'GK', color: '#9e6714', x: 80,  y: 340, muted: false },
        { id: 'Puyol',    label: 'Puyol',    group: 'DF', color: '#2b62a0', x: 260, y: 245, muted: false },
        { id: 'Pique',    label: 'Piqué',    group: 'DF', color: '#2b62a0', x: 285, y: 455, muted: false },
        { id: 'Abidal',   label: 'Abidal',   group: 'DF', color: '#2b62a0', x: 470, y: 80,  muted: false },
        { id: 'Alves',    label: 'Alves',    group: 'DF', color: '#2b62a0', x: 580, y: 600, muted: false },
        { id: 'Busquets', label: 'Busquets', group: 'MF', color: '#b03f2b', x: 475, y: 345, muted: false },
        { id: 'Keita',    label: 'Keita',    group: 'MF', color: '#2f7d4a', x: 545, y: 200, muted: false },
        { id: 'Xavi',     label: 'Xavi',     group: 'MF', color: '#b03f2b', x: 675, y: 365, muted: false },
        { id: 'Iniesta',  label: 'Iniesta',  group: 'MF', color: '#2f7d4a', x: 725, y: 185, muted: false },
        { id: 'Henry',    label: 'Henry',    group: 'FW', color: '#8a4f9e', x: 920, y: 125, muted: false },
        { id: 'Messi',    label: 'Messi',    group: 'FW', color: '#8a4f9e', x: 910, y: 365, muted: false }
      ],
      edges: [
        { id: 'b0',  source: 'Valdes',   target: 'Puyol',    weight: 6,  label: '' },
        { id: 'b1',  source: 'Valdes',   target: 'Pique',    weight: 6,  label: '' },
        { id: 'b2',  source: 'Valdes',   target: 'Abidal',   weight: 5,  label: '' },
        { id: 'b3',  source: 'Puyol',    target: 'Pique',    weight: 8,  label: '' },
        { id: 'b4',  source: 'Puyol',    target: 'Abidal',   weight: 9,  label: '' },
        { id: 'b5',  source: 'Puyol',    target: 'Busquets', weight: 9,  label: '' },
        { id: 'b6',  source: 'Pique',    target: 'Busquets', weight: 12, label: '' },
        { id: 'b7',  source: 'Pique',    target: 'Xavi',     weight: 10, label: '' },
        { id: 'b8',  source: 'Pique',    target: 'Alves',    weight: 11, label: '' },
        { id: 'b9',  source: 'Abidal',   target: 'Keita',    weight: 10, label: '' },
        { id: 'b10', source: 'Abidal',   target: 'Iniesta',  weight: 11, label: '' },
        { id: 'b11', source: 'Abidal',   target: 'Henry',    weight: 6,  label: '' },
        { id: 'b12', source: 'Busquets', target: 'Xavi',     weight: 18, label: '' },
        { id: 'b13', source: 'Xavi',     target: 'Busquets', weight: 14, label: '' },
        { id: 'b14', source: 'Busquets', target: 'Keita',    weight: 9,  label: '' },
        { id: 'b15', source: 'Busquets', target: 'Iniesta',  weight: 10, label: '' },
        { id: 'b16', source: 'Busquets', target: 'Alves',    weight: 10, label: '' },
        { id: 'b17', source: 'Keita',    target: 'Iniesta',  weight: 8,  label: '' },
        { id: 'b18', source: 'Keita',    target: 'Xavi',     weight: 9,  label: '' },
        { id: 'b19', source: 'Xavi',     target: 'Alves',    weight: 17, label: '' },
        { id: 'b20', source: 'Alves',    target: 'Xavi',     weight: 15, label: '' },
        { id: 'b21', source: 'Xavi',     target: 'Iniesta',  weight: 15, label: '' },
        { id: 'b22', source: 'Xavi',     target: 'Messi',    weight: 16, label: '' },
        { id: 'b23', source: 'Messi',    target: 'Xavi',     weight: 11, label: '' },
        { id: 'b24', source: 'Alves',    target: 'Messi',    weight: 14, label: '' },
        { id: 'b25', source: 'Iniesta',  target: 'Messi',    weight: 11, label: '' },
        { id: 'b26', source: 'Iniesta',  target: 'Henry',    weight: 8,  label: '' },
        { id: 'b27', source: 'Messi',    target: 'Henry',    weight: 6,  label: '' }
      ]
    },

    foodweb: {
      id: 'foodweb',
      title: { ja: '潮間帯の食物網', en: 'Intertidal Food Web' },
      meta: { ja: '8種', en: '8 species' },
      directed: true,
      sizeBy: 'inDegree',
      legend: {
        node: { ja: '点：生物種（色＝栄養段階）', en: 'Node: Species (color = trophic level)' },
        edge: { ja: '矢印：エネルギーの流れ（食われる → 食う）', en: 'Arrow: Energy flow (prey → predator)' }
      },
      nodes: [
        { id: 'starfish', label: 'ヒトデ / Pisaster',       group: 'Keystone',  color: '#b03f2b', x: 420, y: 80,  muted: false },
        { id: 'whelk',    label: 'イボニシ / Whelk',        group: 'Predator',  color: '#9e6714', x: 760, y: 120, muted: false },
        { id: 'mussel',   label: 'ムール貝 / Mussel',       group: 'Herbivore', color: '#2b62a0', x: 180, y: 290, muted: false },
        { id: 'barnacle', label: 'フジツボ / Barnacle',     group: 'Herbivore', color: '#2b62a0', x: 440, y: 310, muted: false },
        { id: 'limpet',   label: 'カサガイ / Limpet',       group: 'Herbivore', color: '#2b62a0', x: 690, y: 310, muted: false },
        { id: 'chiton',   label: 'ヒザラガイ / Chiton',     group: 'Herbivore', color: '#2b62a0', x: 920, y: 290, muted: false },
        { id: 'plankton', label: 'プランクトン / Plankton', group: 'Producer',  color: '#2f7d4a', x: 310, y: 520, muted: false },
        { id: 'algae',    label: '海藻 / Algae',            group: 'Producer',  color: '#2f7d4a', x: 780, y: 520, muted: false }
      ],
      edges: [
        { id: 'w0', source: 'mussel',   target: 'starfish', weight: 5, label: '' },
        { id: 'w1', source: 'barnacle', target: 'starfish', weight: 3, label: '' },
        { id: 'w2', source: 'chiton',   target: 'starfish', weight: 2, label: '' },
        { id: 'w3', source: 'limpet',   target: 'starfish', weight: 2, label: '' },
        { id: 'w4', source: 'barnacle', target: 'whelk',    weight: 3, label: '' },
        { id: 'w5', source: 'mussel',   target: 'whelk',    weight: 2, label: '' },
        { id: 'w6', source: 'plankton', target: 'mussel',   weight: 4, label: '' },
        { id: 'w7', source: 'plankton', target: 'barnacle', weight: 3, label: '' },
        { id: 'w8', source: 'algae',    target: 'chiton',   weight: 3, label: '' },
        { id: 'w9', source: 'algae',    target: 'limpet',   weight: 3, label: '' }
      ]
    },

    blank: {
      id: 'blank',
      title: { ja: '無題のグラフ', en: 'Untitled Graph' },
      meta: { ja: '空のキャンバス', en: 'Empty canvas' },
      directed: true,
      sizeBy: 'degree',
      legend: {
        node: { ja: '点：人物・要素', en: 'Node: Entity' },
        edge: { ja: '線：つながり', en: 'Edge: Relationship' }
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
    SAMPLES: ['mentions', 'audiograph', 'football', 'foodweb'],
    LIST: ['mentions', 'audiograph', 'football', 'foodweb', 'blank'],
    PRESETS: PRESETS,
    clone: clonePreset
  };
})(window);
