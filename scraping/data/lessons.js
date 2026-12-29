// スクレイピング道場 講座
// ブロックの種類: ['h',見出し] ['p',文] ['code',コード] ['list',[..]] ['tip',文] ['warn',文]
//   ['table',[[見出し..],[行..]..]] ['src',[[名前,URL]..]] ['task',[課題番号..]] ['sel'](セレクタ練習場へ)
// 文の中は **太字** と `コード` が使える
window.LESSONS = [
{id:'start', t:'はじめに・練習サイトの動かし方', s:'この道場の使い方と、練習用サイトの動かし方', b:[
 ['p','スクレイピングは「Webページから、ほしい情報だけをプログラムで取り出すこと」です。商品の新着チェック、映画館の空席見張り、ちいかわ見張りなど、今まで作ってきた見張りツールは全部これでできています。'],
 ['p','この道場では、**自分のPCの中だけで動く練習サイト**を使います。本物のサイトで練習すると、相手に迷惑をかけたり規約に違反したりする危険がありますが、練習サイトなら何回アクセスしても大丈夫です。'],
 ['h','練習サイトの動かし方'],
 ['list',['デスクトップの **スクレイピング練習サイト** をダブルクリック','黒い画面が出て、ブラウザで練習サイトが開けば成功(アドレスは `http://127.0.0.1:8765/`)','練習している間は、黒い画面を閉じない。閉じると練習サイトが止まる','黒い画面には、アクセスがあるたびに1行ずつ記録が出る。自分のプログラムが何回アクセスしたかが見える']],
 ['h','自分のプログラムの動かし方'],
 ['list',['`C:\\AI_projects\\scraping_dojo\\my_code` を開く','`renshu.py` をメモ帳で開いて、課題のコードを貼りつけて保存','同じフォルダの **動かす.bat** をダブルクリック → 結果が黒い画面に出る']],
 ['tip','`127.0.0.1` は「このPC自身」という意味の特別な住所です。外のインターネットには一切出ていきません。'],
 ['h','おすすめの進め方'],
 ['list',['講座を1章読む → その章の問題を解く → 実践課題を1つやる','「HTMLの読み方」と「CSSセレクタ」の2章がいちばん大事。セレクタ練習場で手を動かすと早く身につく','困ったら「困った時」の表を見る']],
]},

{id:'map', t:'全体の地図', s:'取る→読む→ためる→比べる→知らせる→自動で回す', b:[
 ['p','スクレイピングの見張りツールは、どれも同じ6つの部品でできています。'],
 ['table',[['順番','やること','使う道具','章'],
  ['①取る','ページやデータをもらってくる','requests / Playwright','6・10'],
  ['②読む','ほしい所だけ取り出す','BeautifulSoup・CSSセレクタ','4・5・7'],
  ['③ためる','取った物を保存する','CSV / JSON / SQLite','11'],
  ['④比べる','前回とくらべて新しい物だけ見つける','SQLite・ID','12'],
  ['⑤知らせる','新着をスマホに届ける','Discord / メール','13'],
  ['⑥自動で回す','決まった時間に勝手に動かす','タスクスケジューラ / GitHub Actions','14']]],
 ['h','データの取り方は4種類(上から順に探す)'],
 ['table',[['取り方','向いている時','手間','壊れにくさ'],
  ['公式API・RSS','サイトが「どうぞ使って」と出している','いちばん楽','いちばん強い'],
  ['隠れたJSON','画面の裏でデータを読み込んでいる','楽','強い'],
  ['HTMLを読む','ふつうのページ','ふつう','見た目が変わると壊れる'],
  ['ブラウザを動かす','JavaScriptで中身が出るページ','重い・遅い','ふつう']]],
 ['tip','いきなりHTMLを読みにいかず、まず **RSS・公式API → 隠れたJSON → HTML → ブラウザ** の順に探すと、楽で壊れにくい見張りになります。'],
 ['h','いちばん大事な考え方'],
 ['p','商品の新着チェックの決まりにもあるとおり、大事なのは「**情報が初めて出た瞬間に気づく**」ことです。そのためには ④比べる(差分検知)がいちばん大事な部品になります。何度も取りに行くことより、新しい物だけを確実に見つけることを目指します。'],
]},

{id:'rules', t:'決まりと法律(最初に必ず読む)', s:'robots.txt・利用規約・アクセス間隔・日本の法律', b:[
 ['warn','スクレイピングは、やり方を間違えると相手のサイトを止めてしまったり、規約違反・法律違反になったりします。技術より先に、この章を必ず読んでください。'],
 ['h','新しいサイトを見張る前の3つの確認'],
 ['list',['**robots.txt**: `サイトのアドレス/robots.txt` を開く。`Disallow:` に書かれた場所はプログラムで取りに行かない','**利用規約**: 「自動」「スクレイピング」「クローラ」「ロボット」「プログラム」「複製」などの言葉を探す。禁止と書いてあれば見張らない','**公式APIやRSSがあるか**: あればそれを使う']],
 ['tip','Claudeには「規約チェック係」がいます。新しいサイトを見張りたい時は「〇〇を見張っていいか、規約チェック係に頼んで」と言えば、robots.txtと規約を読んで判定します。'],
 ['h','robots.txt の読み方'],
 ['code',String.raw`User-agent: *          ← すべてのプログラムへのお願い
Disallow: /secret/     ← /secret/ から始まる場所には来ないで
Disallow: /*?sort=     ← ?sort= が付いたアドレスには来ないで
Crawl-delay: 10        ← 1回ごとに10秒あけて
Allow: /               ← それ以外はOK`],
 ['p','robots.txt は法律ではなく「お願い」ですが、守るのが常識です。守らないと、規約違反や業務妨害の疑いをかけられる材料になります。Pythonなら `urllib.robotparser` で自動で確かめられます(課題2)。'],
 ['h','アクセスの間隔'],
 ['list',['1回ごとに **最低でも数秒** あける。`Crawl-delay` があればそれより長く','同時にたくさん取りに行かない(1本ずつ順番に)','見張りの回数は「本当に必要な回数」だけ。1分ごとより、10分〜1時間ごとで足りることが多い','夜中など、相手が混んでいない時間を選ぶのもよい']],
 ['h','止められたら、すぐやめる'],
 ['p','`403`(断る)や `429`(来すぎ)が返ってきたら、相手が「やめて」と言っている合図です。**やり直さずに、その回はすぐ止めます。** 何度も続くなら、そのサイトの見張り自体をやめます(課題17)。'],
 ['h','日本の法律で知っておくこと(一般的な話)'],
 ['table',[['法律','どんな時に関係するか'],
  ['著作権法','取った文章・写真をそのまま公開したり売ったりすると違反になりうる。自分だけで情報を分析するのは認められやすい(30条の4)'],
  ['業務妨害','アクセスが多すぎて相手のサイトを重くしたり止めたりすると、疑われることがある'],
  ['不正アクセス禁止法','他人のIDとパスワードでログインする、ログインの仕組みをすり抜ける、は違反'],
  ['個人情報保護法','人の名前・連絡先などを集めて使う時は注意が必要'],
  ['利用規約(契約)','規約で禁止されているのに続けると、アカウント停止や損害賠償を求められることがある']]],
 ['p','2010年には、図書館のサイトから1秒に1回くらいの速さで情報を取っていた人が、サイトが止まったことで業務妨害の疑いで逮捕された事件がありました(岡崎市立中央図書館事件。のちに起訴猶予)。サイト側に不具合があったのですが、**相手のサーバーは思ったより弱いことがある**という教訓になっています。'],
 ['h','やってはいけないこと'],
 ['list',['画像認証(CAPTCHA)をすり抜ける','ブロックされたのに、IPアドレスや名乗り(User-Agent)を変えて続ける','他人のアカウントでログインする・パスワードを使い回す','取った文章・画像を、そのまま自分のサイトやSNSに載せる・売る','規約で禁止されているサイトを「バレないように」見張る','メルカリなど、規約で自動アクセスを禁止しているフリマを見張る']],
 ['warn','「どうやったらブロックされないか」は考えない、が鉄則です。ブロックは「来ないで」という意思表示なので、そこで止めるのが正解です。'],
 ['src',[['robots.txt の決まり(RFC 9309・英語)','https://www.rfc-editor.org/rfc/rfc9309'],['Python urllib.robotparser','https://docs.python.org/ja/3/library/urllib.robotparser.html'],['文化庁 著作権','https://www.bunka.go.jp/seisaku/chosakuken/']]],
 ['task',[2]],
]},

{id:'http', t:'Webのしくみ(HTTP)', s:'アドレスの読み方・返事の番号・ヘッダー', b:[
 ['p','ブラウザでページを開く時は、裏で「このページください」(リクエスト)と「はいどうぞ」(レスポンス)のやりとりをしています。この決まりを **HTTP** といいます。'],
 ['h','アドレス(URL)の読み方'],
 ['code',String.raw`https://shop.example.com/goods/list?category=badge&page=2
└─┬─┘   └──────┬──────┘└────┬───┘ └──────────┬─────────┘
決まり      サイトの名前      場所          おまけの条件(クエリ)`],
 ['list',['`?` から後ろは「条件」。`&` で区切って何個も付けられる','`page=2` を `page=3` に変えると次のページ、のようになっていることが多い','robots.txt で「この条件は付けないで」と言われていることもある(例: `?sort=`)']],
 ['h','頼み方(メソッド)'],
 ['table',[['名前','意味','例'],['GET','ください(見るだけ)','ページを開く・検索する'],['POST','これを送ります','ログイン・フォームの送信']]],
 ['h','返事の番号(ステータスコード)'],
 ['table',[['番号','意味','プログラムはどうする？'],
  ['200','成功','読む'],
  ['301 / 302','引っ越しました(別の場所へ)','requestsは自動でついて行く'],
  ['304','前と変わっていません','前に取った物を使う'],
  ['400','頼み方がおかしい','自分のコードを見直す'],
  ['401','ログインが必要','ログインの章へ'],
  ['403','断ります','**すぐやめる**'],
  ['404','ありません','アドレスを確かめる。消えた商品のことも'],
  ['429','来すぎです','**すぐやめる**。間隔を長くする'],
  ['500','サーバーの中で問題','時間をおいて1〜2回だけやり直す'],
  ['502 / 503 / 504','混んでいる・一時的に止まっている','時間をおいて1〜2回だけやり直す']]],
 ['tip','覚え方: **2で始まる=成功、3=引っ越し、4=こっちが悪い(または断られた)、5=相手が悪い。**'],
 ['h','ヘッダー(手紙の封筒に書くこと)'],
 ['list',['**User-Agent**: 「だれが来たか」の名乗り。正直に名乗るのがマナー','**Cookie**: ログインしている印など。ブラウザが覚えている','**Content-Type**: 中身の種類と文字の種類(例: `text/html; charset=utf-8`)','**Retry-After**: 429や503の時に「何秒後に来て」と書いてあることがある']],
 ['src',[['MDN HTTPレスポンスステータスコード','https://developer.mozilla.org/ja/docs/Web/HTTP/Status']]],
 ['task',[1]],
]},

{id:'html', t:'HTMLの読み方とF12', s:'タグ・class・id・親子、開発者ツールの使い方', b:[
 ['p','Webページの中身は **HTML** という形で書かれています。スクレイピングは、HTMLの中から「ほしい部分の目印」を見つける作業です。'],
 ['h','HTMLの形'],
 ['code',String.raw`<div class="item" data-id="101">
  <a class="name" href="/shop/item101.html">ねこまる ぬいぐるみ</a>
  <span class="price">¥3,800</span>
  <span class="stock in">在庫あり</span>
</div>`],
 ['table',[['部品','この例では','意味'],
  ['タグ','`div` `a` `span`','入れ物の種類。`a` はリンク'],
  ['class','`item` `name` `price`','目印。同じclassを何個にも付けられる。スペース区切りで2つ以上付けられる(`stock in`)'],
  ['id','(この例には無い)','ページに1つだけの目印'],
  ['属性','`href` `data-id`','おまけの情報。`href` はリンク先'],
  ['文字','`ねこまる ぬいぐるみ`','タグにはさまれた中身']]],
 ['p','`div.item` の中に `a.name` が入っている、のように **入れ子(親子)** になっています。「商品カード1枚ずつ」を見つけてから、その中の名前・値段を取るのが基本の形です。'],
 ['h','F12(開発者ツール)の使い方'],
 ['list',['ブラウザでページを開いて **F12** を押す(右か下に画面が出る)','左上の矢印のボタン(または **Ctrl+Shift+C**)を押してから、ページの商品名をクリック','その部分のHTMLが青く光る。タグ・class・idを読む','青い所を右クリック →「コピー」→「セレクターをコピー」で、目印の書き方をコピーできる(長すぎる時は自分で短くする)']],
 ['tip','「ページのソースを表示」(Ctrl+U)は、**最初に届いたHTML**。F12の「要素」は、**JavaScriptが動いた後**のHTML。2つがちがう時は、JavaScriptで中身を出しているページです(「Playwright」の章)。'],
 ['h','よい目印・わるい目印'],
 ['table',[['よい','わるい'],
  ['`.item .name`(意味のある名前)','`div > div:nth-child(3) > span`(位置だけ)'],
  ['`[data-id]`(データ用の目印)','`.css-1x2y3z`(自動で作られた意味のない名前。すぐ変わる)']]],
 ['src',[['MDN HTMLの基本','https://developer.mozilla.org/ja/docs/Learn/Getting_started_with_the_web/HTML_basics'],['Microsoft Edge 開発者ツール','https://learn.microsoft.com/ja-jp/microsoft-edge/devtools-guide-chromium/overview']]],
]},

{id:'css', t:'CSSセレクタ(目印の書き方)', s:'.class #id [属性] 親 子 の組み合わせ', b:[
 ['p','CSSセレクタは「HTMLのどこを取るか」を書く言葉です。BeautifulSoupでもPlaywrightでも同じ書き方が使えるので、これを覚えるのがいちばん効きます。'],
 ['table',[['書き方','意味','例'],
  ['`a`','そのタグ全部','`a` → リンク全部'],
  ['`.price`','classが price','`<span class="price">`'],
  ['`#items`','idが items','`<div id="items">`'],
  ['`div.item`','divで、classが item','タグとclassを両方指定'],
  ['`.stock.out`','classに stock と out の両方','`<span class="stock out">`'],
  ['`.item .name`','.item の中のどこかにある .name','スペース = 中にある(孫でもOK)'],
  ['`ul > li`','ulのすぐ下のli','`>` = すぐ下の子だけ'],
  ['`[data-id]`','data-id という属性を持つ','属性があるかどうか'],
  ['`[data-id="101"]`','data-id が 101','属性の値が一致'],
  ['`a[href^="/shop/"]`','hrefが /shop/ で始まる','`^=` 始まる'],
  ['`a[href$=".pdf"]`','hrefが .pdf で終わる','`$=` 終わる'],
  ['`a[href*="item"]`','hrefに item を含む','`*=` 含む'],
  ['`li:nth-of-type(2)`','2番目のli','順番で選ぶ'],
  ['`li:first-of-type`','最初のli',''],
  ['`.item:not(.sold)`','.item だけど .sold ではない','除外'],
  ['`h1, h2`','h1 または h2','カンマ = または'],
  ['`h2 + p`','h2 のすぐ次のp','となり']]],
 ['tip','迷ったら「**カードを選ぶ → その中で探す**」の2段にすると、名前と値段がずれません。'],
 ['h','セレクタで取れない時'],
 ['list',['F12の「要素」で、本当にそのclassが付いているか確かめる(1文字ちがい・大文字小文字)','F12で見えるのにプログラムで取れない → JavaScriptで出しているページ(「Playwright」の章)','classの名前が `sc-a1b2c3` のようなら、毎回変わるかもしれない。`data-` で始まる属性や、文字で探す方法を考える']],
 ['p','文字で探したい時は、BeautifulSoupなら `soup.find("th", string="発売日")` のようにできます。Playwrightなら `page.get_by_text("発売日")` です。'],
 ['sel'],
 ['src',[['MDN CSSセレクター','https://developer.mozilla.org/ja/docs/Web/CSS/CSS_selectors']]],
]},

{id:'requests', t:'requestsでページを取る', s:'get・timeout・status_code・Session', b:[
 ['p','`requests` は、Pythonでページを取ってくるための道具です。このPCには入っています(入っていない時は `pip install requests`)。'],
 ['code',String.raw`import requests

r = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10)
print(r.status_code)   # 返事の番号 (200 なら成功)
print(r.text[:300])    # 中身(文字)の最初の300文字`],
 ['table',[['書き方','意味'],
  ['`timeout=10`','10秒待って返事がなければあきらめる。**必ず付ける**(付けないと永遠に待つことがある)'],
  ['`r.status_code`','返事の番号'],
  ['`r.text`','中身を文字として'],
  ['`r.content`','中身をそのまま(画像・XMLなど)'],
  ['`r.json()`','中身がJSONの時、Pythonの辞書にする'],
  ['`r.url`','最後にたどり着いたアドレス(引っ越し後)'],
  ['`r.headers`','返事のヘッダー'],
  ['`r.raise_for_status()`','4xx・5xxならエラーにして止める'],
  ['`r.encoding`','文字の種類。文字化けしたらここを直す(「文字化け」の章)']]],
 ['h','条件(クエリ)を付ける'],
 ['code',String.raw`r = requests.get("https://example.com/search",
                 params={"q": "缶バッジ", "page": 2}, timeout=10)
# → https://example.com/search?q=%E7%BC%B6...&page=2 のように自動で組み立ててくれる`],
 ['h','名乗る(User-Agent)'],
 ['code',String.raw`headers = {"User-Agent": "MyResearchBot/1.0 (personal use)"}
r = requests.get(url, headers=headers, timeout=10)`],
 ['p','名乗りは正直に。ブラウザのふりをして、ブロックをすり抜けるために使うものではありません。'],
 ['h','Session(何回も取る時)'],
 ['code',String.raw`s = requests.Session()
s.headers["User-Agent"] = "MyResearchBot/1.0"
r1 = s.get(url1, timeout=10)
r2 = s.get(url2, timeout=10)   # 名乗り・クッキーを覚えたまま。つながりも使い回すので速い`],
 ['src',[['requests 公式(英語)','https://requests.readthedocs.io/en/latest/']]],
 ['task',[1,16]],
]},

{id:'bs4', t:'BeautifulSoupで読む', s:'select・select_one・get_text・属性・相対アドレス', b:[
 ['p','`BeautifulSoup` は、取ってきたHTMLからセレクタで部分を取り出す道具です。'],
 ['code',String.raw`from bs4 import BeautifulSoup

soup = BeautifulSoup(r.text, "lxml")      # "lxml" は速い読み方。無ければ "html.parser"

cards = soup.select("div.item")           # 当てはまる物を全部(リスト)
first = soup.select_one("div.item")       # 最初の1つだけ(無ければ None)

for card in cards:
    name  = card.select_one(".name").get_text(strip=True)   # 中の文字(前後の空白を取る)
    link  = card.select_one("a.name")["href"]               # 属性
    item_id = card.get("data-id")                           # 属性(無くてもエラーにならない)
    print(item_id, name, link)`],
 ['table',[['書き方','意味'],
  ['`select("セレクタ")`','全部(リスト)。0件なら空のリスト'],
  ['`select_one("セレクタ")`','最初の1つ。無ければ **None**'],
  ['`.get_text(strip=True)`','中の文字。`strip=True` で前後の空白・改行を取る'],
  ['`tag["href"]`','属性。無いとエラー'],
  ['`tag.get("href")`','属性。無ければ None'],
  ['`soup.find("th", string="発売日")`','文字がぴったり「発売日」のth'],
  ['`th.find_next("td")`','その後ろにある次のtd']]],
 ['h','相対アドレスを本当のアドレスにする'],
 ['code',String.raw`from urllib.parse import urljoin
urljoin("http://127.0.0.1:8765/shop/page1.html", "/shop/item101.html")
# → http://127.0.0.1:8765/shop/item101.html`],
 ['h','None に気をつける'],
 ['p','`select_one` が見つけられないと None が返り、そのまま `.get_text()` すると `AttributeError: \'NoneType\' object has no attribute \'get_text\'` というエラーになります。サイトの作りが変わった時によく起きます。'],
 ['code',String.raw`el = card.select_one(".price")
price = el.get_text(strip=True) if el else ""   # 無くても止まらない`],
 ['h','表(table)のよくある形'],
 ['code',String.raw`# <tr><th>発売日</th><td>2026-12-20</td></tr> の形
spec = {}
for tr in soup.select("table.spec tr"):
    th, td = tr.select_one("th"), tr.select_one("td")
    if th and td:
        spec[th.get_text(strip=True)] = td.get_text(strip=True)
print(spec.get("発売日"))`],
 ['tip','XPath という別の書き方もありますが、CSSセレクタで9割は足ります。'],
 ['src',[['Beautiful Soup 公式(英語)','https://www.crummy.com/software/BeautifulSoup/bs4/doc/']]],
 ['task',[3,4,8]],
]},

{id:'pages', t:'ページ送り・詳しいページ', s:'「次へ」をたどる・一覧から詳しいページへ', b:[
 ['h','「次へ」をたどる形'],
 ['code',String.raw`url, pages = START_URL, 0
while url and pages < 20:            # 上限を必ず決める(無限に回らないように)
    soup = BeautifulSoup(s.get(url, timeout=10).text, "lxml")
    pages += 1
    ... # このページの商品を取る
    nxt = soup.select_one("a.next")
    url = urljoin(url, nxt["href"]) if nxt else None
    time.sleep(3)                    # 1ページごとに休む`],
 ['h','ページ番号を数える形'],
 ['code',String.raw`for page in range(1, 6):             # 1〜5ページ
    r = s.get(BASE, params={"page": page}, timeout=10)
    items = BeautifulSoup(r.text, "lxml").select(".item")
    if not items:                    # 空になったら終わり
        break
    time.sleep(3)`],
 ['h','一覧 → 詳しいページ'],
 ['p','一覧には名前と値段しかなく、発売日・予約開始・買い方は詳しいページにある、というのがよくある形です。'],
 ['list',['一覧から詳しいページのアドレスを集める','**新しい物の詳しいページだけ**取りに行く(全部を毎回取りに行かない。「差分検知」の章と組み合わせる)','1ページごとに休む']],
 ['warn','詳しいページを毎回全部取りに行くと、アクセスの回数が何十倍にもなります。「新着だけ詳しく見る」が節度のあるやり方です。'],
 ['task',[5,6]],
]},

{id:'json', t:'隠れたJSON(API)を見つける', s:'F12のネットワークで、画面の裏のデータを見つける', b:[
 ['p','最近のサイトは、画面を出した後でJavaScriptが裏でデータ(JSON)を読みこんで並べていることが多いです。そのJSONを直接もらえれば、HTMLを読むより **簡単で、見た目が変わっても壊れにくい** 見張りになります。'],
 ['h','見つけ方'],
 ['list',['ページを開いて **F12** →「**ネットワーク**」タブ','「**Fetch/XHR**」を押して、データのやりとりだけ見えるようにする','**F5** でページを読みこみ直す','出てきた行を1つずつクリック →「プレビュー」で中身を見る。商品名が入っている物が当たり','当たりの行の「ヘッダー」に書いてあるアドレス(要求URL)をメモする']],
 ['code',String.raw`import requests
data = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10).json()
for it in data["items"]:
    print(it["name"], it["price"], it["release"])`],
 ['h','JSONの読み方'],
 ['code',String.raw`{"count": 11, "items": [ {"id": 101, "name": "ねこまる", "price": 3800}, ... ]}
  ↓ Pythonでは
data["count"]            → 11
data["items"][0]["name"] → "ねこまる"     ([0] は1つ目)`],
 ['tip','行を右クリック →「コピー」→「cURL としてコピー (bash)」でコピーし、curlconverter.com に貼ると、Pythonのコードに直してくれます。ただし、ログイン中のクッキーも一緒にコピーされるので、**人に見せない・どこにも貼らない**ように気をつけてください(curlconverterはブラウザの中で変換しますが、念のため)。'],
 ['warn','隠れたJSONも、そのサイトの持ち物です。robots.txt・利用規約の確認と、アクセス間隔の決まりは同じように守ります。'],
 ['task',[9]],
]},

{id:'browser', t:'JavaScriptで出るページ(Playwright)', s:'ブラウザごと動かして読む', b:[
 ['p','requests で取ると「読み込み中...」しか入っていないのに、ブラウザでは商品が見える。そんなページは、JavaScriptが後から中身を出しています。'],
 ['h','まず考えること'],
 ['list',['「隠れたJSON」の章の方法で **隠れたJSON** が見つからないか探す(見つかればそれがいちばん)','どうしても無い時だけ、ブラウザを動かす **Playwright** を使う']],
 ['h','準備(1回だけ)'],
 ['code',String.raw`pip install playwright
python -m playwright install chromium`],
 ['h','基本の形'],
 ['code',String.raw`from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()            # 画面を出さずに動く(見たい時は headless=False)
    page = browser.new_page()
    page.goto("http://127.0.0.1:8765/js_page.html")
    page.wait_for_selector(".js-item")       # 商品が出るまで待つ(最大30秒)
    names = page.locator(".js-item .name").all_inner_texts()
    html = page.content()                    # 動いた後のHTML(BeautifulSoupにも渡せる)
    browser.close()`],
 ['table',[['書き方','意味'],
  ['`page.goto(url)`','ページを開く'],
  ['`page.wait_for_selector(".x")`','.x が出るまで待つ'],
  ['`page.locator(".x")`','.x を選ぶ'],
  ['`.all_inner_texts()`','全部の文字をリストで'],
  ['`.inner_text()`','1つの文字'],
  ['`.get_attribute("href")`','属性'],
  ['`page.click("text=次へ")`','クリック'],
  ['`page.fill("input[name=q]", "缶バッジ")`','入力'],
  ['`page.screenshot(path="a.png")`','画面を保存(うまく動かない時の確認に便利)']]],
 ['warn','Playwrightは本物のブラウザを動かすので、画像なども全部読みこみ、相手のサーバーへの負担が大きくなります。回数はrequestsの時よりさらに少なくしてください。'],
 ['src',[['Playwright for Python(英語)','https://playwright.dev/python/docs/intro']]],
 ['task',[10]],
]},

{id:'save', t:'保存する(CSV・JSON・SQLite)', s:'Excelで開けるCSV・覚えておくためのSQLite', b:[
 ['table',[['形','向いている時'],['CSV','Excelで見たい。表の形'],['JSON','ちょっとした覚え書き(前に見たIDの一覧など)'],['SQLite','件数が多い・何回も比べる・あとで検索したい。見張りにはこれがいちばん']]],
 ['h','CSV(Excelで開ける)'],
 ['code',String.raw`import csv
with open("items.csv", "w", encoding="utf-8-sig", newline="") as f:   # utf-8-sig = Excelで化けない
    w = csv.DictWriter(f, fieldnames=["id", "name", "price"])
    w.writeheader()
    w.writerows(rows)        # rows は [{"id":..,"name":..,"price":..}, ...]`],
 ['h','JSON'],
 ['code',String.raw`import json
with open("seen.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)   # ensure_ascii=False で日本語のまま
with open("seen.json", encoding="utf-8") as f:
    data = json.load(f)`],
 ['h','SQLite(Pythonに最初から入っているデータベース)'],
 ['code',String.raw`import sqlite3
db = sqlite3.connect("goods.db")      # ファイルが無ければ作られる
db.execute("""CREATE TABLE IF NOT EXISTS goods (
    id TEXT PRIMARY KEY,               -- 同じidは2回入らない
    name TEXT, price INTEGER, found_at TEXT)""")
db.execute("INSERT OR IGNORE INTO goods VALUES (?,?,?,datetime('now','localtime'))",
           (item_id, name, price))     # ? に値を入れる(文字を直接つなげない)
db.commit()                            # これを忘れると保存されない
for row in db.execute("SELECT name, price FROM goods ORDER BY found_at DESC LIMIT 10"):
    print(row)`],
 ['tip','SQLiteの中身は「DB Browser for SQLite」という無料ソフトで、Excelのように見られます。'],
 ['task',[7]],
]},

{id:'diff', t:'新着だけ見つける(差分検知)', s:'ID・初回は知らせない・値段や在庫の変化', b:[
 ['p','見張りツールでいちばん大事な部品です。前に見た物を覚えておき、**今回はじめて見た物だけ** を知らせます。'],
 ['h','3つの決まり'],
 ['list',['**目印(キー)を決める**: 商品ID・詳しいページのアドレスなど、変わらない物。名前は表記がゆれるので向かない','**1回目は知らせない**: 最初は全部が「新しい」ので、覚えるだけにする(しないと何十件も通知が来る)','**覚えたら保存する**: プログラムが止まっても忘れないよう、ファイルかSQLiteに残す']],
 ['code',String.raw`known = load_known_ids()          # 前に見たID(set)
now   = scrape()                  # {id: 名前}
first_time = len(known) == 0

new_ids = [i for i in now if i not in known]
if not first_time:
    for i in new_ids:
        notify("新着: " + now[i])
save_known_ids(known | set(now))`],
 ['h','SQLiteなら「入ったかどうか」で分かる'],
 ['code',String.raw`cur = db.execute("INSERT OR IGNORE INTO news VALUES (?, ?)", (n["id"], n["title"]))
if cur.rowcount == 1:     # 1 = 今はじめて入った = 新着
    new.append(n["title"])`],
 ['h','変化を見つける'],
 ['list',['値段: 前の値段と今の値段がちがう','在庫: 「売り切れ」→「在庫あり」になった(再入荷)','ページ全体の変化: 中身を `hashlib.sha256(文字.encode()).hexdigest()` で短い記号にして、前と比べる(お知らせページが1つだけの時など)']],
 ['warn','ページ全体のハッシュは、日付や広告など関係ない所が変わっても「変化あり」になります。できるだけ「お知らせの一覧」など、見たい所だけを取り出してから比べます。'],
 ['task',[13,14,21]],
]},

{id:'notify', t:'知らせる(Discord・メール)', s:'Webhook・アプリパスワード・秘密の置き場所', b:[
 ['h','Discord(いつも使っている方法)'],
 ['list',['Discordのサーバーで、知らせたいチャンネルの歯車 →「連携サービス」→「ウェブフック」→「新しいウェブフック」','「ウェブフックURLをコピー」','このURLは **合言葉と同じ**。知った人はだれでもそのチャンネルに書きこめるので、人に見せない']],
 ['code',String.raw`import os, requests
WEBHOOK = os.environ["DISCORD_WEBHOOK_URL"]      # 環境変数から読む
r = requests.post(WEBHOOK, json={"content": "新着: ねこまる ぬいぐるみ"}, timeout=10)
r.raise_for_status()                              # 成功すると 204 が返る`],
 ['list',['1回に送れるのは **2000文字まで**。長い時は分けるか、切る','短い時間にたくさん送ると、Discordに止められる。まとめて1通にする']],
 ['h','メール(Gmail)'],
 ['code',String.raw`import os, smtplib
from email.message import EmailMessage
msg = EmailMessage()
msg["Subject"] = "新着がありました"
msg["From"] = msg["To"] = os.environ["GMAIL_ADDRESS"]
msg.set_content("ねこまる ぬいぐるみ が出ました")
with smtplib.SMTP_SSL("smtp.gmail.com", 465) as s:
    s.login(os.environ["GMAIL_ADDRESS"], os.environ["GMAIL_APP_PASSWORD"])
    s.send_message(msg)`],
 ['p','Gmailは、ふだんのパスワードではなく **アプリパスワード**(2段階認証をオンにすると作れる16文字)を使います。'],
 ['h','秘密(合言葉)の置き場所'],
 ['list',['コードの中に直接書かない(コードを人に見せた時・GitHubに上げた時に漏れる)','PCなら **環境変数** か、OneDriveの外の別ファイル','GitHub Actionsなら **Secrets**']],
 ['src',[['Discord Webhook(英語)','https://discord.com/developers/docs/resources/webhook']]],
 ['task',[15]],
]},

{id:'auto', t:'自動で回す', s:'タスクスケジューラ・GitHub Actions', b:[
 ['table',[['方法','よい所','困る所'],
  ['Windowsのタスクスケジューラ','PCの中のファイルをそのまま使える','PCが消えている・寝ている時は動かない'],
  ['GitHub Actions','PCを消していても動く(ちいかわ見張り・リマインダーがこれ)','時間がずれる。最短5分おき。ファイルを残すのに工夫がいる']]],
 ['h','タスクスケジューラ'],
 ['p','まず、プログラムを動かすbatを作ります。日本語の場所を使う時は `chcp 65001` を入れ、改行をCRLFで保存します(忘れると一瞬で閉じる)。'],
 ['code',String.raw`@echo off
chcp 65001 >nul
cd /d "C:\AI_projects\mihari"
python mihari.py >> run.log 2>&1`],
 ['p','30分ごとに動かす登録(黒い画面で1回だけ打つ):'],
 ['code',String.raw`schtasks /create /tn "グッズ見張り" /tr "C:\AI_projects\mihari\run.bat" /sc minute /mo 30`],
 ['list',['確かめる: `schtasks /query /tn "グッズ見張り"`','消す: `schtasks /delete /tn "グッズ見張り" /f`','画面で設定するなら「タスク スケジューラ」アプリ →「タスクの作成」。「スリープを解除してこのタスクを実行する」にチェックすると、寝ているPCも起こせる']],
 ['h','GitHub Actions'],
 ['code',String.raw`# .github/workflows/mihari.yml
name: mihari
on:
  schedule:
    - cron: "*/30 * * * *"     # 30分ごと。時刻は日本より9時間遅い世界標準時(UTC)
  workflow_dispatch:           # 手でも動かせるように
jobs:
  run:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.11" }
      - run: pip install requests beautifulsoup4 lxml
      - run: python mihari.py
        env:
          DISCORD_WEBHOOK_URL: ` + '${{ secrets.DISCORD_WEBHOOK_URL }}'],
 ['list',['cronの時刻は **UTC**(日本時間 − 9時間)。日本の朝9時は `0 0 * * *`','混んでいると、数分〜数十分遅れることがある。「ぴったりの時間」が大事な見張りには向かない','公開リポジトリで60日間なにも更新が無いと、自動で止まる','覚えたID(差分)は、リポジトリにcommitするか、キャッシュなどで残す工夫がいる']],
 ['src',[['GitHub Actions 公式','https://docs.github.com/ja/actions']]],
]},

{id:'robust', t:'失敗に強くする', s:'タイムアウト・やり直し・ログ・0件警告', b:[
 ['p','見張りは毎日、人が見ていない所で動きます。失敗した時に **固まらない・暴走しない・気づける** ようにしておくことが大事です。'],
 ['h','5つの守り'],
 ['table',[['守り','やり方'],
  ['固まらない','`timeout=10` を必ず付ける'],
  ['暴走しない','403・429はやり直さずに止める。やり直しは5xxだけ、回数を決めて、待ち時間をだんだん長く'],
  ['止まらない','1件おかしくても全体が止まらないよう `try/except`。`select_one` の None に気をつける'],
  ['気づける','`logging` でファイルに記録。エラーと件数を残す'],
  ['壊れたと分かる','**0件なら警告**。サイトの作りが変わった合図のことが多い']]],
 ['code',String.raw`import logging
logging.basicConfig(filename="mihari.log", level=logging.INFO, encoding="utf-8",
                    format="%(asctime)s %(levelname)s %(message)s")
logging.info("12件見つけました")
logging.warning("0件でした。サイトの作りが変わったかも")
logging.error("403 が返ってきたので中止します")`],
 ['h','やり直しの形'],
 ['code',String.raw`def get_with_retry(url, tries=3):
    wait = 5
    for i in range(1, tries + 1):
        r = s.get(url, timeout=10)
        if r.status_code in (403, 429):
            raise SystemExit("止められたのでやめます")   # やり直さない
        if r.status_code < 500:
            return r
        if i == tries:
            break
        time.sleep(wait)
        wait *= 2                                         # 5秒→10秒
    raise RuntimeError("何回やってもだめでした")`],
 ['tip','商品の新着チェックにも「403等で中断」「0件警告」「ログ」が入っています。この章の内容そのものです。'],
 ['task',[16,17,18,20]],
]},

{id:'text', t:'文字化け・日本語・値段と日付', s:'Shift_JIS・全角・値段を数字に・日付をそろえる', b:[
 ['h','文字化けの直し方'],
 ['p','requests は、サイトが文字の種類を伝えてこないと「ISO-8859-1」だと思いこみ、日本語が `æ—¥æœ¬` のように化けます。'],
 ['code',String.raw`r = requests.get(url, timeout=10)
r.encoding = r.apparent_encoding      # 中身から当て直す
# または、分かっている時は r.encoding = "cp932" (Shift_JISの仲間) / "utf-8" / "euc-jp"
soup = BeautifulSoup(r.text, "lxml")`],
 ['p','BeautifulSoupに `r.content`(文字にする前の中身)を渡すと、HTMLの中の `<meta charset>` を見て自分で判断してくれることもあります。'],
 ['tip','Shift_JISのページでは「¥」が「\\」(バックスラッシュ)に化けることがあります。これは昔からのくせなので、値段を数字にする時は記号ごと捨てれば大丈夫です。'],
 ['h','全角・半角をそろえる'],
 ['code',String.raw`import unicodedata
unicodedata.normalize("NFKC", "￥１，２００（税込）")   # → "¥1,200(税込)"`],
 ['h','値段を数字にする'],
 ['code',String.raw`import re
def to_yen(text):
    text = unicodedata.normalize("NFKC", text)
    m = re.search(r"([0-9][0-9,]*)\s*円|¥\s*([0-9][0-9,]*)", text)
    if not m:
        return None                       # 「非売品」「価格未定」など
    return int((m.group(1) or m.group(2)).replace(",", ""))`],
 ['h','日付をそろえる'],
 ['code',String.raw`import re
from datetime import date
def to_date(text, year_default=2026):
    text = unicodedata.normalize("NFKC", text)
    m = re.search(r"(?:(\d{4})[年/.-])?(\d{1,2})[月/.-](\d{1,2})", text)
    if not m:
        return None                       # 「12月下旬」「未定」など
    y = int(m.group(1) or year_default)
    return date(y, int(m.group(2)), int(m.group(3)))
to_date("2026年12月20日(日)発売")   # → 2026-12-20`],
 ['warn','「12月下旬」「2027年春」のような書き方は日付にできません。無理に日付にせず、文字のまま残しておきます。'],
 ['task',[11]],
]},

{id:'rss', t:'RSSと公式APIを先に探す', s:'いちばん楽で、いちばん行儀がよい取り方', b:[
 ['p','RSSは「更新のお知らせ」を機械向けにまとめたデータです。ブログ・ニュース・公式サイトのお知らせによくあります。RSSがあれば、ページを読むより軽くて、作りが変わっても壊れません。'],
 ['h','RSSの探し方'],
 ['list',['ページのどこかにオレンジ色のRSSマークがないか','アドレスの後ろに `/feed` `/rss` `/rss.xml` `/atom.xml` `/index.rdf` を付けて開いてみる','F12 → 要素 で `application/rss+xml` を探す']],
 ['code',String.raw`soup = BeautifulSoup(r.content, "xml")      # RSSは "xml" で読む(lxml が必要)
for item in soup.select("item"):
    print(item.title.get_text(), item.link.get_text(), item.pubDate.get_text())`],
 ['h','公式API'],
 ['list',['「API」「開発者向け」「developers」のページがあれば、使い方と回数の決まりを読む','カギ(APIキー)が必要なことが多い。カギは合言葉と同じ扱い','X(旧Twitter)は公式APIが有料。公式SNSは、公式サイトのお知らせやRSSで代わりにならないか先に考える']],
 ['task',[12]],
]},

{id:'login', t:'ログインが必要なページ', s:'自分のアカウントだけ・Session・規約を先に', b:[
 ['warn','ログインが必要なページは、**自分のアカウントで、規約で自動アクセスが禁止されていない時だけ**。他人のIDを使う・ログインをすり抜けるのは不正アクセス禁止法の違反です。多くのサイトは、ログイン後の自動アクセスを規約で禁止しています。'],
 ['code',String.raw`s = requests.Session()                                  # クッキー(ログインの印)を覚える
s.post("https://example.com/login",
       data={"user": os.environ["SITE_USER"], "password": os.environ["SITE_PASS"]}, timeout=10)
r = s.get("https://example.com/mypage", timeout=10)    # ログインしたまま見られる`],
 ['list',['フォームの項目名(`user` `password` など)は、F12でログイン画面の `<input name="...">` を見て合わせる','「見えないトークン」(`<input type="hidden">`)が必要なサイトもある。その時はまずログイン画面を取って、その値も一緒に送る','パスワードはコードに書かず、環境変数などに置く','2段階認証があるサイトは、自動ログインに向かない(無理にすり抜けない)']],
 ['task',[19]],
]},

{id:'newsite', t:'新しいサイトを見張る手順(まとめ)', s:'この順番でやれば迷わない', b:[
 ['table',[['順番','やること','見る章'],
  ['1','何を知りたいか決める(新着? 値段? 在庫? 予約開始?)','1'],
  ['2','robots.txt・利用規約を確かめる(規約チェック係に頼む)','2'],
  ['3','RSS・公式APIがないか探す','17'],
  ['4','F12のネットワークで隠れたJSONを探す','9'],
  ['5','無ければHTMLの目印(セレクタ)を決める。F12とセレクタ練習場で確かめる','4・5'],
  ['6','1回だけ取って、結果を目で確かめる','6・7'],
  ['7','目印(ID)を決めて、新着だけ見つける形にする。1回目は知らせない','12'],
  ['8','知らせる・ログ・0件警告・403/429で止まる、を付ける','13・15'],
  ['9','間隔を決めて自動で回す。最初は長めの間隔で','14'],
  ['10','1週間ほど様子を見る。ログを見て、0件やエラーが無いか確かめる','15']]],
 ['tip','この道場の課題21(グッズ見張り)が、この手順を全部入れた完成形です。新しいサイト用に作る時は、課題21をひな形にして、アドレスとセレクタを変えるところから始めると早いです。'],
 ['task',[21]],
]},
];

// 早見表
window.CHEAT = [
 ['ページを取る', String.raw`r = requests.get(url, timeout=10)`],
 ['返事の番号', String.raw`r.status_code`],
 ['JSONを取る', String.raw`data = requests.get(url, timeout=10).json()`],
 ['HTMLを読む', String.raw`soup = BeautifulSoup(r.text, "lxml")`],
 ['全部さがす', String.raw`soup.select(".item .name")`],
 ['1つさがす', String.raw`soup.select_one("h1.title")`],
 ['中の文字', String.raw`el.get_text(strip=True)`],
 ['属性', String.raw`el.get("href")`],
 ['本当のアドレスに', String.raw`urljoin(page_url, el["href"])`],
 ['休む', String.raw`time.sleep(3)`],
 ['robots.txt', String.raw`rp = RobotFileParser(base + "/robots.txt"); rp.read(); rp.can_fetch("*", url)`],
 ['文字化けを直す', String.raw`r.encoding = r.apparent_encoding`],
 ['全角→半角', String.raw`unicodedata.normalize("NFKC", text)`],
 ['数字だけ残す', String.raw`re.sub(r"[^0-9]", "", text)`],
 ['CSVに保存', String.raw`open("a.csv", "w", encoding="utf-8-sig", newline="")`],
 ['SQLiteに入れる', String.raw`db.execute("INSERT OR IGNORE INTO t VALUES (?,?)", (a, b)); db.commit()`],
 ['新着かどうか', String.raw`cur.rowcount == 1`],
 ['Discordに送る', String.raw`requests.post(WEBHOOK, json={"content": text}, timeout=10)`],
 ['ログ', String.raw`logging.basicConfig(filename="a.log", level=logging.INFO, encoding="utf-8")`],
 ['ブラウザを動かす', String.raw`page.goto(url); page.wait_for_selector(".x"); page.locator(".x").all_inner_texts()`],
 ['ログインを覚える', String.raw`s = requests.Session(); s.post(login_url, data={...})`],
 ['30分ごとに動かす', String.raw`schtasks /create /tn "名前" /tr "C:\...\run.bat" /sc minute /mo 30`],
];

// 困った時
window.TROUBLE = [
 ['select の結果が空っぽ [] になる', ['F12でclass名を確かめる(1文字ちがい・全角スペース)','Ctrl+Uのソースに商品が無い → JavaScriptで出している(「隠れたJSON」か「Playwright」の章)','ログイン後のページなのに、ログインしていない(「ログイン」の章)','r.status_code が 200 か確かめる(403や404のページを読んでいるかも)']],
 ["AttributeError: 'NoneType' object has no attribute ...", ['select_one が何も見つけられなかった','セレクタを確かめる。無い時もある物は `if el:` で守る(「BeautifulSoup」の章)']],
 ['日本語が æ—¥ や ï¿½ のように化ける', ['`r.encoding = r.apparent_encoding` を入れる(「文字化け」の章)','CSVをExcelで開くと化ける → `encoding="utf-8-sig"` で保存']],
 ['403 が返ってくる', ['相手が断っている。**やめる**','robots.txt・規約をもう一度確かめる。名乗りを変えてすり抜けようとしない']],
 ['429 が返ってくる', ['来すぎ。その回はやめて、間隔を長くする(Retry-After を見る)']],
 ['いつまでも終わらない・固まる', ['`timeout=10` が付いているか','while に上限(pages < 20 など)があるか']],
 ['ModuleNotFoundError: No module named ...', ['道具が入っていない。黒い画面で `pip install requests beautifulsoup4 lxml`(名前に合わせて)']],
 ['昨日まで動いていたのに急に0件', ['サイトの作りが変わった。F12でセレクタを確かめ直す','ログの0件警告で気づけるようにしておく(「失敗に強くする」の章)']],
 ['同じ新着が毎回通知される', ['覚えたIDを保存できていない(SQLiteなら commit 忘れ)','目印に毎回変わる物(日時・並び順)を使っている']],
 ['1回目に何十件も通知が来た', ['1回目は覚えるだけにする(「差分検知」の章)']],
 ['タスクスケジューラで動かない', ['batに `cd /d` があるか(場所が違うとファイルが見つからない)','日本語の場所なら `chcp 65001` とCRLF','PCがスリープしていないか','ログをファイルに出して、何が起きたか見る']],
 ['Playwright で Executable doesn\'t exist と出る', ['`python -m playwright install chromium` を1回動かす']],
 ['UnicodeEncodeError(黒い画面に出せない)', ['`set PYTHONIOENCODING=utf-8` してから動かす(動かす.bat には入っています)']],
];
