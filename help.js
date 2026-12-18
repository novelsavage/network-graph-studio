/* Help content for NetGraph Studio (JP / EN). Opened from the rail "使い方 / Help" button or the "?" key. */
(function (global) {
  'use strict';

  function keys(rows) {
    return '<table class="help-keys"><tbody>' + rows.map(function (r) {
      return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  function section(title, body) {
    return '<section class="help-sec"><h3>' + title + '</h3>' + body + '</section>';
  }

  function list(items) {
    return '<ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
  }

  var ja =
    section('このツールでできること', list([
      '点（人や物）と線（つながり）で、ネットワークの図を作れます。',
      '作った図は、Gephi で開けるファイルや画像として保存できます。'
    ])) +
    section('点と線をつくる', list([
      '<b>点を足す</b>：何もない所をダブルクリックします。下の「点追加」（<kbd>A</kbd>）を選んでクリックしても足せます。',
      '<b>線を引く</b>：「線を引く」（<kbd>C</kbd>）を選び、2つの点を順にクリックします。<kbd>Shift</kbd> を押しながら、点から点へドラッグしても引けます。',
      '<b>同じ線をもう一度引く</b>と、線の「重み」（つながりの強さ）が1増えます。',
      '<b>動かす</b>：「選択」（<kbd>V</kbd>）にして、点をドラッグします。',
      '<b>名前や色を変える</b>：点をクリックすると、下に編集欄が出ます。',
      '<b>色</b>：編集欄の色ボタンを押すと、黒と白を含む12色から選べます。新しく足す点は、最後に選んだ色とグループになります。「＋ 色をつくる」で作った色は「マイカラー」として、このブラウザに残ります。',
      '<b>消す</b>：点か線をクリックして、<kbd>Delete</kbd> を押します。点を消すと、つながっていた線も消えます。',
      '<b>一時ミュート</b>：点をしばらく隠して、ネットワークがどう分かれるかを試せます。「復帰」で元に戻ります。'
    ])) +
    section('見え方を変える', list([
      '<b>力学</b>：つながる点どうしが引き合い、まとまりが見えてきます。',
      '<b>円形・格子</b>：点を円や格子の形にきれいに並べます。',
      '<b>全体を表示</b>（<kbd>0</kbd>）：図全体が画面に入ります。',
      '<b>拡大・縮小と移動</b>：マウスホイールで拡大・縮小し、背景をドラッグすると画面が動きます。',
      '<b>詳細</b>：線の向き（あり＝有向／なし＝無向）、点の大きさを決める基準、凡例（図の説明文）を変えられます。',
      '<b>点の中の数字</b>は、点の大きさの基準にした値です。たとえば「入次数」なら、その点が受けた矢印の数です。'
    ])) +
    section('データ表', list([
      '右の「データ表」で、点と線を表の形で見たり直したりできます。',
      '「テキスト編集」で <code>A, B</code> や <code>A, B, 重み</code> を1行ずつ書くと、線をまとめて作れます。',
      'マウスを使わずキーボードだけで作るときも、この「テキスト編集」を使うと便利です。'
    ])) +
    section('ファイルを読み込む・保存する', list([
      '<b>アップロード</b>：GEXF・GraphML・CSV・JSON を読み込めます。画面にファイルをドラッグしても読み込めます。',
      '点の CSV と線の CSV は、2つ一緒に選んでください。',
      '線だけの CSV なら、1行目を <code>source, target</code> にします。重みがあれば <code>weight</code> も足します。',
      '<b>ダウンロード</b>：Gephi で続きをするなら GEXF、レポートやスライドに貼るなら PNG が便利です。',
      '一時ミュート中の点は、ダウンロードに含まれません。'
    ])) +
    section('自分のグラフ', list([
      '左上の「＋」で新しいグラフを作れます。名前の横のペンで名前を変えられます。',
      'サンプルを編集すると、「自分のグラフ」に「(編集)」付きのコピーが自動で作られます。元のサンプルは変わりません。',
      '作ったグラフは、このブラウザの中に自動で保存されます。',
      '別の PC、別のブラウザ、シークレットウィンドウでは見えません。大事なグラフはダウンロードしておきましょう。',
      'グラフを消してしまったら、すぐに出る「元に戻す」で戻せます。'
    ])) +
    section('困ったとき', list([
      '<b>ファイルが読み込めない</b>：CSV の1行目が見出しになっているか、区切りがカンマかを確かめてください。',
      '<b>画面が古いまま</b>：<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>（Mac は <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>）で再読み込みしてください。',
      '<b>グラフが見つからない</b>：左上のグラフ名を押して、「自分のグラフ」の一覧を見てください。前と同じブラウザを使っているかも確かめてください。'
    ])) +
    section('キー操作', keys([
      ['<kbd>V</kbd>', '選択'],
      ['<kbd>A</kbd>', '点追加'],
      ['<kbd>C</kbd>', '線を引く'],
      ['<kbd>Shift</kbd>＋ドラッグ', '線を引く'],
      ['<kbd>0</kbd>', '全体を表示'],
      ['<kbd>Delete</kbd>', '選んだ点・線を消す'],
      ['<kbd>Ctrl</kbd>+<kbd>Z</kbd>', '元に戻す'],
      ['<kbd>Ctrl</kbd>+<kbd>Y</kbd>', 'やり直す'],
      ['<kbd>P</kbd>', 'スライドを再生'],
      ['<kbd>?</kbd>', 'この使い方を開く'],
      ['<kbd>Esc</kbd>', '閉じる・選択を外す']
    ]));

  var en =
    section('What you can do', list([
      'Make a network map with points (people or things) and lines (connections).',
      'Save your map as a file for Gephi, or as an image.'
    ])) +
    section('Make points and lines', list([
      '<b>Add a point</b>: Double-click an empty spot. You can also choose “Add Node” (<kbd>A</kbd>) at the bottom and click.',
      '<b>Draw a line</b>: Choose “Connect” (<kbd>C</kbd>), then click two points, one after the other. You can also hold <kbd>Shift</kbd> and drag from one point to another.',
      '<b>Draw the same line again</b> to add 1 to its “weight” (how strong the connection is).',
      '<b>Move</b>: Choose “Select” (<kbd>V</kbd>) and drag a point.',
      '<b>Change the name or color</b>: Click a point. A small editor appears at the bottom.',
      '<b>Color</b>: Click the color button in the editor to choose from 12 colors, including black and white. New points take the color and group you chose last. Colors you make with “+ New color” stay in “My colors” in this browser.',
      '<b>Delete</b>: Click a point or a line, then press <kbd>Delete</kbd>. When you delete a point, its lines are deleted too.',
      '<b>Mute</b>: Hide a point for a while to see how the network breaks apart. Click “Restore” to bring it back.'
    ])) +
    section('Change the view', list([
      '<b>Force</b>: Connected points pull each other, so groups appear.',
      '<b>Circle / Grid</b>: Put points in a neat circle or grid.',
      '<b>Fit</b> (<kbd>0</kbd>): Show the whole map on the screen.',
      '<b>Zoom and move</b>: Use the mouse wheel to zoom. Drag the background to move around.',
      '<b>Settings</b>: Change lines with arrows (Directed) or without arrows (Undirected), what decides the point size, and the legend (the text that explains your map).',
      '<b>The number in each point</b> is the value used for its size. For example, “In-degree” is the number of arrows coming into that point.'
    ])) +
    section('Data Table', list([
      'Click “Data Table” on the right to see and edit points and lines as a table.',
      'In “Text”, write <code>A, B</code> or <code>A, B, weight</code> on each line to make many lines at once.',
      'If you use only a keyboard (no mouse), “Text” is the easiest way to build a graph.'
    ])) +
    section('Open and save files', list([
      '<b>Upload</b>: You can open GEXF, GraphML, CSV, and JSON files. You can also drag a file onto the screen.',
      'If you have a nodes CSV and an edges CSV, choose both files together.',
      'If your CSV has only lines, make the first row <code>source, target</code>. Add <code>weight</code> if you have weights.',
      '<b>Download</b>: Use GEXF to keep working in Gephi. Use PNG for a report or slides.',
      'Muted points are not included in downloads.'
    ])) +
    section('My Graphs', list([
      'Click “+” at the top left to make a new graph. Click the pen next to the name to rename it.',
      'When you edit a sample, a copy with “(edited)” is made in “My Graphs” for you. The original sample does not change.',
      'Your graphs are saved automatically in this browser only.',
      'You cannot see them on another computer, in another browser, or in a private window. Download any graph you want to keep.',
      'If you delete a graph by mistake, click “Undo” right away.'
    ])) +
    section('Having trouble?', list([
      '<b>A file does not open</b>: Check that the first row of your CSV is a header row, and that the values are separated by commas.',
      '<b>The page looks old</b>: Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> (<kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> on Mac) to reload.',
      '<b>You cannot find your graph</b>: Click the graph name at the top left and look at “My Graphs”. Make sure you are using the same browser as before.'
    ])) +
    section('Keys', keys([
      ['<kbd>V</kbd>', 'Select'],
      ['<kbd>A</kbd>', 'Add Node'],
      ['<kbd>C</kbd>', 'Connect'],
      ['<kbd>Shift</kbd> + drag', 'Draw a line'],
      ['<kbd>0</kbd>', 'Fit'],
      ['<kbd>Delete</kbd>', 'Delete the selected point or line'],
      ['<kbd>Ctrl</kbd>+<kbd>Z</kbd>', 'Undo'],
      ['<kbd>Ctrl</kbd>+<kbd>Y</kbd>', 'Redo'],
      ['<kbd>P</kbd>', 'Play slides'],
      ['<kbd>?</kbd>', 'Open this help'],
      ['<kbd>Esc</kbd>', 'Close / Unselect']
    ]));

  global.NetGraphHelp = { ja: ja, en: en };
})(typeof window !== 'undefined' ? window : this);
