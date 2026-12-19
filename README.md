# NetGraph Studio · Moriumi's Corner (Week 12)

2026–2 Data Visualization（Week 12: Networks and Multi-View）のワークショップ「Moriumi's Corner」で使う、ネットワークグラフの作図ツールです。ブラウザだけで動き、インストールもログインも要りません。ワークショップ用のスライド 7 枚も入っています。

**▶ 開く：https://novelsavage.github.io/network-graph-studio/**

関連デモ（AUDIOGRAPH）：https://audiograph-data-visualization.vercel.app/

![作業画面。中央にグラフ、右に点の一覧（データ表）、下に編集ツール](docs/screenshots/01-workbench.png)

上の画面の各部分は次のとおりです。

| 場所 | できること |
|---|---|
| 左上 | グラフの切り替え・名前の変更・新しいキャンバス |
| 右上の小さなスライド | クリックか <kbd>P</kbd> でワークショップのスライドを再生 |
| 右の列（上の段） | アップロード・ダウンロード・データ表 |
| 右の列（下の段） | 使い方・不具合報告・表示言語（JP / EN） |
| データ表 | 点と線の一覧。グラフを動かすと表も同時に変わり、表を直すとグラフも変わる |
| 下のツールバー | 元に戻す／やり直す、選択・点追加・線を引く、配置（力学・円形・格子）、全体表示、詳細設定 |

## 使い方

### 点と線をつくる

| 操作 | やり方 |
|---|---|
| 点を足す | 何もない所をダブルクリック、または「点追加」（<kbd>A</kbd>）を選んでクリック |
| 線を引く | 「線を引く」（<kbd>C</kbd>）で 2 つの点を順にクリック、または <kbd>Shift</kbd> を押しながら点から点へドラッグ |
| 動かす | 「選択」（<kbd>V</kbd>）で点をドラッグ |
| 消す | 点か線をクリックして <kbd>Delete</kbd> |
| 元に戻す | <kbd>Ctrl</kbd>+<kbd>Z</kbd>（Mac は <kbd>⌘</kbd>+<kbd>Z</kbd>）。やり直しは <kbd>Ctrl</kbd>+<kbd>Y</kbd> |

ツールバーのボタンの下には、それぞれのキーが小さく出ています。

### 色とグループを付ける

<img src="docs/screenshots/02-edit-color.png" alt="点を選ぶと下に編集欄が出て、色を12色とマイカラーから選べる" width="760">

点をクリックすると、下に名前・グループ・色の欄が出ます。

- 基本の色は 12 色（黒と白を含む）です。好きな色を「マイカラー」として足すこともでき、作った色はそのブラウザに残ります。
- 新しく足した点は、最後に使った色とグループを引き継ぎます。同じグループの点を続けて作るときに、毎回選び直さなくて済みます。
- 「一時ミュート」を押すと、その点を消さずに外した状態を見られます。中心の人や種がいなくなったとき、ネットワークがどう分かれるかを確かめられます。

### 間違えて消しても戻せる

<img src="docs/screenshots/03-undo-toast.png" alt="点を消すと上に「元に戻す」付きのお知らせが出る" width="760">

点を消すと、上に「元に戻す」ボタン付きのお知らせが出ます。<kbd>Ctrl</kbd>+<kbd>Z</kbd> でも戻せます。

作ったグラフは、そのブラウザの中に自動で保存されます。サーバーには送られません。別のパソコンやブラウザで続けるときは、ダウンロードしたファイルを読み込んでください。

## ほかのツールとのやりとり

<img src="docs/screenshots/04-export.png" alt="ダウンロード画面。GEXF・CSV・GraphML・JSON・PNG・SVG を選べる" width="760">

右の列の「ダウンロード」から、ほかのツールで開ける形式で保存できます。ファイル名は「グラフ名_日付-時刻」になります。

| 形式 | 読み込み | 書き出し | 開けるツール |
|---|:---:|:---:|---|
| **GEXF 1.2** (`.gexf`) | ✅ | ✅ | Gephi Lite / Gephi Desktop / NetworkX / Cytoscape（座標・色・重み・グループも残る） |
| **CSV 2 枚組** (`nodes.csv` + `edges.csv`) | ✅ | ✅ | Gephi Desktop / Flourish / Excel / Google Sheets / Cosmograph |
| **GraphML** (`.graphml`) | ✅ | ✅ | Cytoscape / NetworkX / igraph / yEd / Gephi Lite |
| **Graphology / D3 / AUDIOGRAPH JSON** | ✅ | ✅ | Gephi Lite（読み込み）/ Sigma.js / D3.js / AUDIOGRAPH |
| **PNG（2 倍）/ SVG（凡例・タイトル付き）** | — | ✅ | Week 12 の宿題提出、発表資料 |

```mermaid
flowchart LR
  A["Excel / Google Sheets<br>nodes.csv + edges.csv"] --> S["NetGraph Studio"]
  B["Gephi / Cytoscape<br>.gexf / .graphml"] --> S
  C["D3 / AUDIOGRAPH<br>.json"] --> S
  S --> D["Gephi Lite で分析<br>.gexf"]
  S --> E["宿題・スライド<br>PNG / SVG"]
  S --> F["表計算で集計<br>CSV"]
```

ファイルはキャンバスにドラッグ＆ドロップしても読み込めます。読み込めなかったときは理由が日本語で出て、そこから不具合報告も送れます。CSV に書き出すとき、`=` などで始まる値には先頭に `'` を付け、Excel で数式として動かないようにしています。

## ワークショップのスライド

![スライド「つくるための5つの要素」。左のグラフが右の項目に合わせて変わる](docs/screenshots/05-slides.png)

右上の小さなスライドをクリックするか <kbd>P</kbd> を押すと、1920×1080 のスライド 7 枚を再生します。<kbd>←</kbd> <kbd>→</kbd> で進み、<kbd>Esc</kbd> でツールに戻ります。「一覧」（<kbd>O</kbd>）・「全画面」（<kbd>F</kbd>）・JP / EN の切り替えは、右下のバーから使えます。

## 英語表示とスマートフォン

<table>
<tr>
<td width="68%"><img src="docs/screenshots/06-english.png" alt="英語表示の作業画面。右の列で EN が選ばれている"></td>
<td><img src="docs/screenshots/07-phone.png" alt="スマートフォンの縦画面。右の列はアイコンだけになる"></td>
</tr>
<tr>
<td>右の列の JP / EN で、画面・ヘルプ・スライドがまとめて切り替わります。選んだ言語は次に開いたときも残ります。</td>
<td>スマートフォンでは右の列がアイコンだけになり、ボタンは指で押しやすい大きさになります。</td>
</tr>
</table>

キーボードだけでも操作できます。ウィンドウを開くと中にフォーカスが移り、<kbd>Esc</kbd> で閉じると元のボタンに戻ります。

## 困ったとき

- 使い方は、右の列の「使い方」か <kbd>?</kbd> キーで開きます。
- おかしな動きを見つけたら、右の列の「不具合報告」を押してください。Google フォームが開き、ブラウザや画面の大きさなどが最初から入っています。グラフの中身は送られません。
- 画面が古いままに見えるときは、<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>（Mac は <kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>）で再読み込みしてください。

## 入っているサンプルと出典

1. **5人メンション（授業共通例）**：`yohman/26-2-Dataviz` Week 12 Activity 1（`week12-mentions.gexf` / `week12-nodes.csv` / `week12-edges.csv`）と同じ点・線・重みです。色・グループ・配置はこのツールで見やすくするために付けたもので、配布ファイル（`samples/`）を読み込んだときとは見た目が異なります。
2. **AUDIOGRAPH 実測抜粋**：自作アプリ [AUDIOGRAPH](https://audiograph-data-visualization.vercel.app/) の Spotify featuring 実測データ（Wiz Khalifa 周辺 10 アーティスト）
3. **サッカー・パスネットワーク**：Javier M. Buldú et al. (2019), *"Defining a historic football team: Using Network Science to analyze Guardiola's F.C. Barcelona"*, *Scientific Reports* 9:13602
4. **潮間帯の食物網（キーストーン種）**：Robert T. Paine (1966), *"Food Web Complexity and Species Diversity"*, *The American Naturalist* 100(910):65–75

## 手元で動かす

ビルドは要りません。リポジトリのフォルダで簡単なサーバーを立てて、ブラウザで開きます。

```bash
python3 -m http.server 8000
```

http://localhost:8000/ を開きます。`main` ブランチに push すると GitHub Pages に反映されます。

| ファイル | 中身 |
|---|---|
| `index.html` / `styles.css` | 画面の骨組みと見た目 |
| `app.js` | 作業画面の動き（編集・保存・元に戻す・言語） |
| `io.js` | 各形式の読み込みと書き出し、色の一覧 |
| `presets.js` | 入っているサンプルのデータ |
| `slides.js` | ワークショップのスライド |
| `help.js` | 使い方（日本語・英語） |
| `vendor/` | D3.js v7 |

---

## English Overview

**NetGraph Studio** is a zero-install, browser-based network graph workbench with a built-in 7-slide workshop deck, made for Week 12 (*Moriumi's Corner*) of **2026–2 Data Visualization**.

- **Draw**: double-click to add a point, press <kbd>C</kbd> or <kbd>Shift</kbd>-drag to connect, <kbd>Delete</kbd> to remove, and <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> to undo and redo. The data table stays in sync with the canvas.
- **Style**: 12 base colors (including black and white) plus your own colors. New points take the last color and group you used.
- **Exchange**: import and export GEXF, GraphML, two-file CSV and JSON; export PNG (2x) and SVG with a legend. You can also drop files onto the canvas.
- **Present**: click the mini slide preview in the top-right corner (or press <kbd>P</kbd>) to play the deck.
- **Language and access**: switch JP / EN from the right rail; the choice is remembered. The tool works with a keyboard alone and on phones.
- **Privacy**: graphs are saved only in your browser. The "Report a bug" button opens a Google Form with your browser and screen details filled in; graph contents are not sent.
