# NetGraph Studio · Moriumi's Corner (Week 12)

2026–2 Data Visualization（Week 12: Networks and Multi-View）のワークショップ「Moriumi’s Corner」向けに作成した、**ブラウザ完結・マルチフォーマット互換のネットワークグラフ可視化ワークベンチ**（＋内蔵プレゼンテーションスライド）です。

- **公開 URL（GitHub Pages）**: https://novelsavage.github.io/network-graph-studio/
- **関連ライブデモ（AUDIOGRAPH）**: https://audiograph-data-visualization.vercel.app/

## 主な特徴

- **直感的なネットワーク作成＆表のリアルタイム同期**：キャンバス上でダブルクリック（点追加）・Shift+ドラッグまたは「線を引く」モード（エッジ追加・重み増加）を操作すると、右側の `Nodes` / `Edges` テーブルが即座に更新されます。
- **構造の実験機能**：ノードを一時ミュート（非破壊で除外）して、媒介中心性の高いノードやキーストーン種が消えたときの連結成分の分断をその場で確認できます。
- **主要ツールとの双方向互換（Import / Export）**：
  | フォーマット | Import | Export | 主な互換ツール |
  |---|:---:|:---:|---|
  | **GEXF 1.2** (`.gexf`) | ✅ | ✅ | Gephi Lite / Gephi Desktop / NetworkX / Cytoscape（座標・色・重み・グループ保持） |
  | **CSV 2枚組** (`nodes.csv` + `edges.csv`) | ✅ | ✅ | Gephi Desktop / Flourish / Excel / Google Sheets / Cosmograph |
  | **GraphML** (`.graphml`) | ✅ | ✅ | Cytoscape / NetworkX / igraph / yEd / Gephi Lite |
  | **Graphology / D3 / AUDIOGRAPH JSON** | ✅ | ✅ | Gephi Lite (Import) / Sigma.js / D3.js / AUDIOGRAPH |
  | **PNG (2x) / SVG（凡例・タイトル付）** | — | ✅ | Week 12 宿題提出（点と線の意味を自動明記）・発表資料 |
- **内蔵プレゼンテーション（右上ミニサムネから再生）**：画面右上の小さなサムネイル＆再生ボタン（または `P` キー）から、全 9 フレームの 1920×1080 ワークショップスライド（JP / EN 切替対応）をシームレスに再生できます。

## 同梱プリセット＆一次出典

1. **5人メンション（授業共通例）**：`yohman/26-2-Dataviz` Week 12 Activity 1（`week12-mentions.gexf` / `week12-nodes.csv` / `week12-edges.csv`）と完全同一構成
2. **食材ペアリング（和食 vs 洋食）**：Yong-Yeol Ahn, Sebastian E. Ahnert, James P. Bagrow & Albert-László Barabási (2011), *"Flavor network and the principles of food pairing"*, *Scientific Reports* 1:196
3. **AUDIOGRAPH 実測抜粋**：自作アプリ [AUDIOGRAPH](https://audiograph-data-visualization.vercel.app/) の Spotify featuring 実測データ（Wiz Khalifa 周辺 10 アーティスト）
4. **サッカー・パスネットワーク**：Javier M. Buldú et al. (2019), *"Defining a historic football team: Using Network Science to analyze Guardiola’s F.C. Barcelona"*, *Scientific Reports* 9:13602
5. **潮間帯の食物網（キーストーン種）**：Robert T. Paine (1966), *"Food Web Complexity and Species Diversity"*, *The American Naturalist* 100(910):65–75

---

## English Overview

**NetGraph Studio** is a zero-install, browser-based network graph workbench and embedded 9-frame workshop deck built for Week 12 (*Moriumi's Corner*) of **2026–2 Data Visualization**. Click the mini slide preview in the top-right corner (or press `P`) to launch the bilingual (`JP / EN`) presentation, or drop any `.gexf`, `.graphml`, `.csv`, or `.json` file directly onto the canvas.
