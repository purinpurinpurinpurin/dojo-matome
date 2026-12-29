// セレクタ練習場: html の中から、ans と同じ物を選べたら正解
window.SAMPLES = {
shop: `<div id="items">
  <div class="item" data-id="101" data-category="ぬいぐるみ">
    <a class="name" href="/shop/item101.html">ねこまる ぬいぐるみ</a>
    <span class="price">¥3,800</span>
    <span class="stock in">在庫あり</span>
    <span class="badge new">NEW</span>
  </div>
  <div class="item" data-id="102" data-category="缶バッジ">
    <a class="name" href="/shop/item102.html">星くずアイドル 缶バッジ</a>
    <span class="price">¥550</span>
    <span class="stock in">在庫あり</span>
    <span class="badge new">NEW</span>
  </div>
  <div class="item sold" data-id="103" data-category="映画特典">
    <a class="name" href="/shop/item103.html">ほしぞら列車 入場者特典</a>
    <span class="price">非売品</span>
    <span class="stock out">売り切れ</span>
  </div>
  <div class="item" data-id="104" data-category="アクスタ">
    <a class="name" href="https://other.example.com/goods/104">ねこまる アクスタ</a>
    <span class="price">¥1,650</span>
    <span class="stock few">残りわずか</span>
  </div>
</div>
<nav class="pager">
  <a class="prev" href="/shop/page1.html">前へ</a>
  <span class="current">2</span>
  <a class="next" href="/shop/page3.html">次へ</a>
</nav>`,

news: `<h1>お知らせ</h1>
<ul class="news">
  <li class="news-item important" data-id="5"><time datetime="2026-11-24">11/24</time> <a href="/news/5">缶バッジ 予約開始</a></li>
  <li class="news-item" data-id="4"><time datetime="2026-11-22">11/22</time> <a href="/news/4">ポップアップストア開催</a></li>
  <li class="news-item" data-id="3"><time datetime="2026-11-20">11/20</time> <a href="/news/3">入場者特典 第3弾</a></li>
</ul>
<ul class="links">
  <li><a href="/files/list.pdf">商品一覧(PDF)</a></li>
  <li><a href="/files/guide.pdf">買い方ガイド(PDF)</a></li>
  <li><a href="/contact.html">お問い合わせ</a></li>
</ul>`,

spec: `<h1 class="title">ねこまる ぬいぐるみ(Lサイズ)</h1>
<table class="spec">
 <tbody>
  <tr><th>価格</th><td class="price">¥3,800(税込)</td></tr>
  <tr><th>発売日</th><td class="release">2026-12-20</td></tr>
  <tr><th>予約開始</th><td class="reserve">2026-11-28 12:00</td></tr>
  <tr><th>買い方</th><td class="how">公式オンラインストアで抽選</td></tr>
 </tbody>
</table>
<div class="share">
  <h2>シェア</h2>
  <p>この商品をシェアする</p>
  <h2>関連商品</h2>
  <p>ねこまる アクスタ</p>
</div>`
};

window.SEL_TASKS = [
 {s:'shop', q:'商品カード(div.item)を全部', ans:'div.item', hint:'タグ名とclassをつなげる: タグ.class'},
 {s:'shop', q:'商品名のリンクを全部', ans:'.item .name', hint:'.item の中の .name。スペースで「中にある」'},
 {s:'shop', q:'値段を全部', ans:'.price', hint:'class は . で始める'},
 {s:'shop', q:'idが items の入れ物', ans:'#items', hint:'id は # で始める'},
 {s:'shop', q:'「NEW」のしるしを全部', ans:'.badge.new', hint:'classを2つとも持っている物は、すき間なしでつなげる'},
 {s:'shop', q:'売り切れの在庫表示だけ', ans:'.stock.out', hint:'stock と out の両方を持つ物'},
 {s:'shop', q:'data-id が 102 の商品カード', ans:'[data-id="102"]', hint:'[属性="値"]'},
 {s:'shop', q:'data-category を持つ物を全部', ans:'[data-category]', hint:'[属性名] だけで「その属性を持つ物」'},
 {s:'shop', q:'このサイトの中の商品ページへのリンクだけ(hrefが /shop/ で始まる .name)', ans:'.name[href^="/shop/"]', hint:'^= は「始まる」'},
 {s:'shop', q:'売り切れ(class に sold)ではない商品カード', ans:'.item:not(.sold)', hint:':not(...) で除外'},
 {s:'shop', q:'「次へ」のリンク', ans:'a.next', hint:'pager の中の next'},
 {s:'shop', q:'ページ送りの中のリンクを全部(前へ・次へ)', ans:'.pager a', hint:'.pager の中の a'},
 {s:'shop', q:'2番目の商品カード', ans:'.item:nth-of-type(2)', hint:':nth-of-type(番号)'},
 {s:'news', q:'お知らせの行(li)を全部', ans:'.news li', hint:'.news の中の li'},
 {s:'news', q:'お知らせの題名リンクだけ(下の「links」のリンクは入れない)', ans:'.news a', hint:'.news の中の a'},
 {s:'news', q:'大事なお知らせ(important)の行', ans:'.news-item.important', hint:'news-item と important の両方'},
 {s:'news', q:'日付(time)を全部', ans:'time', hint:'タグ名だけでもよい'},
 {s:'news', q:'PDFへのリンクを全部', ans:'a[href$=".pdf"]', hint:'$= は「終わる」'},
 {s:'news', q:'いちばん新しいお知らせの行(最初のli)', ans:'.news li:first-of-type', hint:':first-of-type'},
 {s:'news', q:'ul のすぐ下の li だけを全部(両方のリスト)', ans:'ul > li', hint:'> は「すぐ下の子」'},
 {s:'spec', q:'商品の題名', ans:'h1.title', hint:'タグ.class'},
 {s:'spec', q:'表の中の値(td)を全部', ans:'table.spec td', hint:'table.spec の中の td'},
 {s:'spec', q:'発売日の値', ans:'td.release', hint:'class が release の td'},
 {s:'spec', q:'表の見出し(th)を全部', ans:'.spec th', hint:'.spec の中の th'},
 {s:'spec', q:'h2 のすぐ次にある p を全部', ans:'h2 + p', hint:'+ は「すぐとなり(次)」'},
 {s:'spec', q:'見出し h1 と h2 を全部いっしょに', ans:'h1, h2', hint:'カンマは「または」'},
];
