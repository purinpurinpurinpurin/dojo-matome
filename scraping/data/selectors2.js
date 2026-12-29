// セレクタ練習場 その2(selectors.js の後に読み込む。SAMPLES と SEL_TASKS に後ろから足す)
// 題材はすべて架空のお店・サイトです
Object.assign(window.SAMPLES, {
cafe: `<div class="menu">
  <section class="group" id="drink">
    <h2>ドリンク</h2>
    <ul>
      <li class="m" data-price="450" data-hot="yes">ほうじ茶ラテ</li>
      <li class="m" data-price="380" data-hot="no">アイスコーヒー</li>
      <li class="m limited" data-price="620" data-hot="no">いちごミルク(冬限定)</li>
    </ul>
  </section>
  <section class="group" id="food">
    <h2>フード</h2>
    <ul>
      <li class="m" data-price="550">たまごサンド</li>
      <li class="m soldout" data-price="680">ナポリタン</li>
      <li class="m limited" data-price="720">ゆず香るグラタン(冬限定)</li>
    </ul>
    <p class="note">※ <span>売り切れ</span>の時はごめんなさい</p>
  </section>
</div>`,

blog: `<main class="posts">
  <article class="post" data-cat="おしらせ">
    <h3><a href="/blog/31">年末年始の営業について</a></h3>
    <p class="meta">2026-12-20 <span class="tag">おしらせ</span></p>
  </article>
  <article class="post pinned" data-cat="新商品">
    <h3><a href="/blog/30">冬の新作ケーキ 3種</a></h3>
    <p class="meta">2026-12-18 <span class="tag">新商品</span> <span class="tag">スイーツ</span></p>
  </article>
  <article class="post" data-cat="イベント">
    <h3><a href="https://event.example.net/xmas">クリスマス会のご案内</a></h3>
    <p class="meta">2026-12-10 <span class="tag">イベント</span></p>
  </article>
  <aside class="side">
    <h3>人気の記事</h3>
    <a href="/blog/12">ラテアートのひみつ</a>
  </aside>
</main>`,

rank: `<table class="rank">
 <thead>
  <tr><th>順位</th><th>商品名</th><th>価格</th><th>在庫</th></tr>
 </thead>
 <tbody>
  <tr class="row"><td>1</td><td class="name">もこもこ手ぶくろ</td><td class="yen">1,980</td><td>あり</td></tr>
  <tr class="row"><td>2</td><td class="name">しろくま湯たんぽ</td><td class="yen">2,480</td><td>なし</td></tr>
  <tr class="row"><td>3</td><td class="name">みかん柄マグ</td><td class="yen">1,320</td><td>あり</td></tr>
  <tr class="row"><td>4</td><td class="name">ねこ耳ニット帽</td><td class="yen">2,200</td><td>あり</td></tr>
  <tr class="row ad"><td>PR</td><td class="name">ポイント2倍キャンペーン</td><td class="yen">-</td><td>-</td></tr>
 </tbody>
</table>`,

pager: `<div class="result">
  <p class="count">全 48 件</p>
  <ol class="pages">
    <li><a href="?page=1" rel="prev">&lt; 前</a></li>
    <li><a href="?page=1">1</a></li>
    <li class="now"><span>2</span></li>
    <li><a href="?page=3">3</a></li>
    <li><a href="?page=4">4</a></li>
    <li><a href="?page=3" rel="next">次 &gt;</a></li>
  </ol>
</div>`
});

window.SEL_TASKS.push(
 // --- カフェのメニュー(子と子孫・属性) ---
 {s:'cafe', q:'カフェ: メニューの品物(li)を全部', ans:'li.m', hint:'li に class の m がついた物です。タグ.class の形で書いてみましょう'},
 {s:'cafe', q:'カフェ: ドリンクの品物だけ', ans:'#drink li', hint:'id は # で始めます。#drink の中の li を、スペースでつなげてみてください'},
 {s:'cafe', q:'カフェ: 冬限定(limited)の品物を全部', ans:'.m.limited', hint:'class を2つ持つ物は、. を続けて書けば選べます(すき間は入れません)'},
 {s:'cafe', q:'カフェ: 温かい飲み物(data-hot が yes)', ans:'[data-hot="yes"]', hint:'属性は [ ] で囲みます。[名前="値"] の形です'},
 {s:'cafe', q:'カフェ: data-hot という属性を持っている品物を全部(yes も no も)', ans:'li[data-hot]', hint:'値を書かずに [名前] だけにすると「その属性があればOK」になります'},
 {s:'cafe', q:'カフェ: section のすぐ下(子)にある見出し h2 を全部', ans:'section > h2', hint:'> は「すぐ下の子だけ」。子どもの子ども(孫)は入りません'},
 {s:'cafe', q:'カフェ: 「.note のすぐ下の子」の span(この中にある1つ)', ans:'.note > span', hint:'.note と span の間に > を入れてみましょう'},
 {s:'cafe', q:'カフェ: 売り切れ(soldout)ではない品物を全部', ans:'li.m:not(.soldout)', hint:':not( ) の中に書いた物は「のぞく」になります。li.m のうしろにつけてみてください'},
 {s:'cafe', q:'カフェ: 各リストの最後の品物', ans:'li:last-child', hint:':last-child は「親から見て最後の子」です'},

 // --- ブログ一覧(属性の一部一致・子孫) ---
 {s:'blog', q:'ブログ: 記事(article)を全部', ans:'article.post', hint:'タグ名 article と class の post をつなげます'},
 {s:'blog', q:'ブログ: 記事の題名リンクだけ(横の「人気の記事」は入れない)', ans:'.post h3 a', hint:'.post の中の h3 の中の a。スペースで3つつなげて大丈夫です'},
 {s:'blog', q:'ブログ: 外のサイト(https で始まる)へのリンク', ans:'a[href^="https"]', hint:'^= は「〜で始まる」です'},
 {s:'blog', q:'ブログ: アドレスに /blog/ を含むリンクを全部', ans:'a[href*="/blog/"]', hint:'*= は「どこかに含む」です'},
 {s:'blog', q:'ブログ: カテゴリ(data-cat)が「新商品」の記事', ans:'article[data-cat="新商品"]', hint:'日本語の値も " " で囲めばそのまま書けます'},
 {s:'blog', q:'ブログ: ピン留め(pinned)されていない記事', ans:'article.post:not(.pinned)', hint:'article.post に :not(.pinned) をくっつけてみましょう'},
 {s:'blog', q:'ブログ: 各記事の1つ目のタグ(span.tag)', ans:'.meta .tag:first-of-type', hint:'同じ種類のタグの中で1つ目なら :first-of-type が使えます'},

 // --- ランキング表(nth-child) ---
 {s:'rank', q:'表: 本文の行(tbody の tr)を全部', ans:'tbody tr', hint:'見出しは thead、中身は tbody に入っています'},
 {s:'rank', q:'表: 広告(ad)の行をのぞいた商品名を全部', ans:'tr.row:not(.ad) .name', hint:':not(.ad) で広告の行をはずしてから、その中の .name を選びます'},
 {s:'rank', q:'表: 3列目(価格)のセルを本文から全部', ans:'tbody td:nth-child(3)', hint:':nth-child(3) は「親から見て3番目の子」。td は左から数えます'},
 {s:'rank', q:'表: 本文の奇数行(1位・3位・PR)', ans:'tbody tr:nth-child(odd)', hint:'odd は奇数、even は偶数です。:nth-child(odd) を試してみましょう'},
 {s:'rank', q:'表: 本文の上から3行(1〜3位)', ans:'tbody tr:nth-child(-n+3)', hint:'-n+3 は「3番目まで」という意味です。ちょっと変わった書き方なので、答えを見ても大丈夫です'},

 // --- ページ送り(兄弟セレクタ・rel) ---
 {s:'pager', q:'ページ送り: 「次」のリンク', ans:'a[rel="next"]', hint:'rel という属性に next と書かれています'},
 {s:'pager', q:'ページ送り: 今いるページ(li.now)より後ろの li を全部', ans:'li.now ~ li', hint:'~ は「うしろにいる兄弟を全部」。+ は「すぐ次の1つだけ」です'},
 {s:'pager', q:'ページ送り: 番号のリンクだけ(前・次は入れない)', ans:'.pages a:not([rel])', hint:':not( ) の中には属性も書けます。rel を持たない a を選びましょう'}
);
