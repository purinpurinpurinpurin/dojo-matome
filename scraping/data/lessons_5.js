// 書き直した章: bs4, pages, json, browser, save, diff, notify(同じidなので、元の位置のまま置きかわる)
window.LESSONS = (window.LESSONS || []).concat([

{ id:'bs4', t:'BeautifulSoupで読む', s:'select・select_one・get_text・属性・相対アドレス', b:[
 ['h','この章でできるようになること'],
 ['list',['取ってきたHTMLを `BeautifulSoup` に読ませられる','`select`(全部)と `select_one`(1つ目)を使い分けられる','中の文字(`get_text`)と属性(`href` `data-id` など)を取り出せる','`/shop/item101.html` のような相対アドレスを、本当のアドレスに直せる','None のエラーを起こさない書き方ができる']],
 ['p','「requestsでページを取る」の章で取ってきた `r.text` は、ただの長い文字です。**BeautifulSoup**(ビューティフルスープ)は、その文字をHTMLの形として読みこみ、「CSSセレクタ(目印の書き方)」の章で覚えた目印で、ほしい所だけを取り出してくれる道具です。'],
 ['h','まずは読みこんで、数を数える'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10)
soup = BeautifulSoup(r.text, "lxml")

print(soup.title.get_text())
cards = soup.select("div.item")
print(len(cards), "件")
first = soup.select_one("div.item .name")
print(first.get_text(strip=True))`],
 ['p','動かすと、こう出ます。'],
 ['code', String.raw`グッズ一覧 1ページ目
4 件
ねこまる ぬいぐるみ(Lサイズ)`],
 ['list',['`BeautifulSoup(r.text, "lxml")`: HTMLを読みこむ。`"lxml"` は速い読み方(無い時は `"html.parser"`)','`soup.select("div.item")`: 目印に合う物を **全部** リストで返す','`soup.select_one(...)`: 最初の **1つだけ** 返す','`.get_text(strip=True)`: 中の文字。`strip=True` で前後の空白・改行を取る']],
 ['h','1件ずつ、名前・値段・リンクを取る'],
 ['p','商品のカード(div.item)を1つずつ取り出し、**カードの中から** さらに選ぶのが基本の形です。こうすると、名前と値段の組み合わせがずれません。'],
 ['code', String.raw`for card in soup.select("div.item"):
    item_id = card.get("data-id")                      # 属性(無ければ None)
    name = card.select_one(".name").get_text(strip=True)
    price = card.select_one(".price").get_text(strip=True)
    link = card.select_one("a.name")["href"]           # 属性(無いとエラー)
    print(item_id, name, price, link)`],
 ['code', String.raw`101 ねこまる ぬいぐるみ(Lサイズ) ¥3,800 /shop/item101.html
102 星くずアイドル 缶バッジ(全8種) ¥550 /shop/item102.html
103 劇場版 ほしぞら列車 入場者特典 色紙 非売品 /shop/item103.html
104 ねこまる アクリルスタンド(冬) ¥1,650 /shop/item104.html`],
 ['table',[['書き方','返る物','見つからない時'],
  ['`select("セレクタ")`','全部(リスト)','空のリスト `[]`'],
  ['`select_one("セレクタ")`','最初の1つ','**None**'],
  ['`tag["href"]`','属性の値','エラー(KeyError)'],
  ['`tag.get("href")`','属性の値','None'],
  ['`tag["class"]`','classのリスト(例 `[\x27stock\x27, \x27in\x27]`)','エラー']]],
 ['h','get_text の strip のちがい'],
 ['code', String.raw`card = soup.select_one("div.item")
print(repr(card.get_text()))
print(repr(card.get_text(strip=True)))
print(repr(card.get_text(" ", strip=True)))`],
 ['code', String.raw`'\nねこまる ぬいぐるみ(Lサイズ)\n¥3,800\n在庫ありNEW\n'
'ねこまる ぬいぐるみ(Lサイズ)¥3,800在庫ありNEW'
'ねこまる ぬいぐるみ(Lサイズ) ¥3,800 在庫あり NEW'`],
 ['p','`repr()` は、改行などの見えない文字も見える形で出してくれます。中に部品がいくつもある所は、`get_text(" ", strip=True)` のように **間に入れる文字** を決めると読みやすくなります。'],
 ['h','None に気をつける'],
 ['p','3番目の商品には「NEW」のしるし(.badge)がありません。気にせず `.get_text()` すると止まります。'],
 ['code', String.raw`AttributeError: 'NoneType' object has no attribute 'get_text'`],
 ['p','「無いかもしれない物」は、あるかどうか確かめてから使います。'],
 ['code', String.raw`for card in soup.select("div.item"):
    name = card.select_one(".name").get_text(strip=True)
    badge = card.select_one(".badge")          # NEW が無い商品もある
    mark = badge.get_text(strip=True) if badge else "-"
    print(mark, name)`],
 ['code', String.raw`NEW ねこまる ぬいぐるみ(Lサイズ)
NEW 星くずアイドル 缶バッジ(全8種)
- 劇場版 ほしぞら列車 入場者特典 色紙
- ねこまる アクリルスタンド(冬)`],
 ['h','相対アドレスを本当のアドレスにする'],
 ['code', String.raw`from urllib.parse import urljoin

page = "http://127.0.0.1:8765/shop/page1.html"
print(urljoin(page, "/shop/item101.html"))
print(urljoin(page, "page2.html"))
print(urljoin(page, "http://127.0.0.1:8765/news.html"))`],
 ['code', String.raw`http://127.0.0.1:8765/shop/item101.html
http://127.0.0.1:8765/shop/page2.html
http://127.0.0.1:8765/news.html`],
 ['p','`urljoin(今いるページ, href)` と書けば、`/` で始まる物・ファイル名だけの物・最初から全部書いてある物、どれでも正しいアドレスになります。'],
 ['h','表(table)を辞書にする'],
 ['p','詳しいページの「発売日」「予約開始」は、`<tr><th>見出し</th><td>値</td></tr>` の形の表に入っていることが多いです。'],
 ['code', String.raw`r = requests.get("http://127.0.0.1:8765/shop/item101.html", timeout=10)
soup = BeautifulSoup(r.text, "lxml")

spec = {}
for tr in soup.select("table.spec tr"):
    th = tr.select_one("th")
    td = tr.select_one("td")
    if th and td:
        spec[th.get_text(strip=True)] = td.get_text(strip=True)

for k, v in spec.items():
    print(k, ":", v)
print(spec.get("発売日"), spec.get("ポイント", "(書いてない)"))`],
 ['code', String.raw`カテゴリ : ぬいぐるみ
価格 : ¥3,800(税込)
発売日 : 2026-12-20
予約開始 : 2026-11-28 12:00
買い方 : 公式オンラインストアで抽選
在庫 : 在庫あり
2026-12-20 (書いてない)`],
 ['p','見出しの文字で探す書き方もあります。`soup.find("th", string="予約開始")` で文字がぴったり「予約開始」のthを見つけ、`.find_next("td")` でその次のtdを取ると `2026-11-28 12:00` が出ます。'],
 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`[]` や None しか返らない','目印の打ちまちがい(`.itme` など)','F12でclass名を見直す。まず `print(len(...))` で数を見る'],
  ['`NoneType` のエラー','その商品だけ部品が無い','`if el else ""` で確かめてから使う'],
  ['名前と値段がずれる','`soup.select(".name")` と `soup.select(".price")` を別々に取った','カードごとに取り出してから中を選ぶ'],
  ['¥ の所で `UnicodeEncodeError` が出る','黒い画面の文字コードが日本語用(cp932)','**動かす.bat** から動かす(UTF-8にしてある)']]],
 ['tip','XPath という別の書き方もありますが、CSSセレクタで9割は足ります。セレクタに自信が無い時は、セレクタ練習場で練習してから使いましょう。'],
 ['sel',[0,1,6,21,22]],
 ['h','やってみよう'],
 ['list',['page1.html の商品から「在庫」の文字(.stock)も出してみる','`soup.select(".stock.out")` で売り切れの物だけ数えてみる','item104.html の表を辞書にして、「買い方」だけ出してみる']],
 ['task',[3,4,8]],
 ['h','まとめ'],
 ['list',['`BeautifulSoup(r.text, "lxml")` で読み、`select` / `select_one` で選ぶ','文字は `get_text(strip=True)`、属性は `["href"]` か `.get("href")`','カードごとに取り出してから中を選ぶと、ずれない','None になるかもしれない所は確かめてから使う','相対アドレスは `urljoin` で本当のアドレスに']],
 ['src',[['Beautiful Soup 公式(英語)','https://www.crummy.com/software/BeautifulSoup/bs4/doc/']]]
]},

{ id:'pages', t:'ページ送り・詳しいページ', s:'「次へ」をたどる・一覧から詳しいページへ', b:[
 ['h','この章でできるようになること'],
 ['list',['「次へ」のリンクをたどって、全部のページを回れる','ページ番号を数える形でも回れる','一覧から、**新しい物だけ** 詳しいページを取りに行ける','回る時に、上限・休み・403/429で止まる、を必ず入れられる']],
 ['p','お店の一覧は、たいてい何ページにも分かれています。また、一覧には名前と値段しかなく、発売日・予約開始・買い方は **詳しいページ** にある、というのがよくある形です。この章では、そこを順番にたどります。何回もアクセスするので、**行儀(マナー)** がいちばん大事になる章です。'],
 ['h','「次へ」をたどる形'],
 ['code', String.raw`import sys
import time
from urllib.parse import urljoin
import requests
from bs4 import BeautifulSoup

START = "http://127.0.0.1:8765/shop/page1.html"
s = requests.Session()
s.headers["User-Agent"] = "ScrapingDojo-practice/1.0"

url, pages, items = START, 0, []
while url and pages < 20:                     # 上限を必ず決める
    r = s.get(url, timeout=10)
    if r.status_code in (403, 429):           # 断られたらすぐやめる
        print(r.status_code, "が返ってきたので中止します")
        sys.exit(1)
    r.raise_for_status()
    soup = BeautifulSoup(r.text, "lxml")
    pages += 1
    found = soup.select("div.item")
    print(pages, "ページ目:", url, len(found), "件")
    for card in found:
        items.append(card.select_one(".name").get_text(strip=True))
    nxt = soup.select_one("a.next")
    url = urljoin(url, nxt["href"]) if nxt else None
    if url:
        time.sleep(2)                         # 次のページの前に休む

print("合計", len(items), "件")`],
 ['code', String.raw`1 ページ目: http://127.0.0.1:8765/shop/page1.html 4 件
2 ページ目: http://127.0.0.1:8765/shop/page2.html 4 件
3 ページ目: http://127.0.0.1:8765/shop/page3.html 3 件
合計 11 件`],
 ['list',['`while url and pages < 20`: 次のページがある間くり返す。ただし **20ページで必ず止まる**(サイトのまちがいで無限に回らないように)','`s.headers["User-Agent"]`: 自分がだれかを正直に名乗る','`status_code in (403, 429)`: 403は「来ないで」、429は「速すぎ」。どちらも **その場でやめる**','`a.next` が無ければ `url = None` になり、くり返しが終わる','`time.sleep(2)`: 練習サイトの robots.txt の Crawl-delay(待つ秒数)が2なので2秒。本物のサイトでは、もっと長めに']],
 ['h','ページ番号を数える形'],
 ['p','アドレスに番号が入っている時は、番号を1つずつ増やす形でも回れます。「無いページ(404)」か「0件」になったら終わりにします。'],
 ['code', String.raw`for n in range(1, 11):                        # 多くても10ページまで
    url = f"http://127.0.0.1:8765/shop/page{n}.html"
    r = s.get(url, timeout=10)
    if r.status_code == 404:                  # そのページが無い = 終わり
        print(n, "ページ目は無いので終わります")
        break
    r.raise_for_status()
    cards = BeautifulSoup(r.text, "lxml").select("div.item")
    if not cards:                             # 0件でも終わり
        break
    print(n, "ページ目:", len(cards), "件")
    time.sleep(2)`],
 ['code', String.raw`1 ページ目: 4 件
2 ページ目: 4 件
3 ページ目: 3 件
4 ページ目は無いので終わります`],
 ['tip','「次へ」をたどる形の方が、ページ数が変わっても気にしなくてよいのでおすすめです。番号の形は、「次へ」リンクが無いサイトで使います。'],
 ['h','一覧 → 新しい物だけ詳しいページへ'],
 ['p','詳しいページを毎回 **全部** 取りに行くと、アクセスが何十倍にもなります。前に見た商品は飛ばし、**新しい商品の詳しいページだけ** 取りに行くのが、節度のあるやり方です。'],
 ['code', String.raw`LIST_URL = "http://127.0.0.1:8765/shop/page1.html"
known = {"101", "103", "104"}                 # 前に見たID(本当はファイルやSQLiteから読む)

s = requests.Session()
soup = BeautifulSoup(s.get(LIST_URL, timeout=10).text, "lxml")

for card in soup.select("div.item"):
    item_id = card["data-id"]
    if item_id in known:
        continue                              # 前に見た物は詳しいページを取らない
    detail_url = urljoin(LIST_URL, card.select_one("a.name")["href"])
    time.sleep(2)
    d = BeautifulSoup(s.get(detail_url, timeout=10).text, "lxml")
    spec = {}
    for tr in d.select("table.spec tr"):
        spec[tr.th.get_text(strip=True)] = tr.td.get_text(strip=True)
    print("新しい商品:", d.select_one("h1.title").get_text(strip=True))
    print("  発売日:", spec.get("発売日"), "/ 予約開始:", spec.get("予約開始"), "/ 買い方:", spec.get("買い方"))`],
 ['code', String.raw`新しい商品: 星くずアイドル 缶バッジ(全8種)
  発売日: 2026-12-10 / 予約開始: 2026-11-25 10:00 / 買い方: アニメショップ各店で予約`],
 ['p','4件のうち3件は「前に見た」ので、詳しいページを取ったのは1回だけです。`known` を本当に覚えておく方法は「新着だけ見つける(差分検知)」の章でやります。'],
 ['h','取る前に robots.txt で確かめる'],
 ['code', String.raw`from urllib.robotparser import RobotFileParser

UA = "ScrapingDojo-practice/1.0"
rp = RobotFileParser("http://127.0.0.1:8765/robots.txt")
rp.read()
print("待つ秒数:", rp.crawl_delay(UA))
for u in ["http://127.0.0.1:8765/shop/page2.html", "http://127.0.0.1:8765/secret/a.html"]:
    print(u, "→", rp.can_fetch(UA, u))`],
 ['code', String.raw`待つ秒数: 2
http://127.0.0.1:8765/shop/page2.html → True
http://127.0.0.1:8765/secret/a.html → False`],
 ['p','ページをたどると、思わぬアドレスに行くことがあります。`can_fetch` が False のアドレスは取りません。'],
 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['いつまでも終わらない','上限が無い/「次へ」が同じページを指している','`pages < 20` の上限を入れる'],
  ['同じページを何回も取る','「次へ」の相対アドレスをそのまま使った','`urljoin(url, href)` で直す'],
  ['相手に止められた(429)','休みが短すぎる','`time.sleep` を長く。429が出たらその日はやめる'],
  ['詳しいページで止まる','その商品だけ表の形がちがう','`if th and td:` で確かめる(「BeautifulSoupで読む」の章)']]],
 ['warn','止められた時に、待ち時間をちぢめたり、別のやり方ですり抜けたりしてはいけません。断られたら **やめる** が決まりです(「決まりと法律」の章)。'],
 ['h','やってみよう'],
 ['list',['「次へ」をたどる形で、全部のページの **値段** も集めてみる','`known` を空の `set()` にすると、詳しいページを何回取りに行くか数えてみる(アクセスが増えるのを実感する)','`s.get("http://127.0.0.1:8765/status/403")` を足して、ちゃんと止まるか確かめる']],
 ['task',[5,6]],
 ['h','まとめ'],
 ['list',['「次へ」の `a.next` をたどり、無くなったら終わり','くり返しには **上限** と **休み** を必ず入れる','403・429 が来たら、その場でやめる','詳しいページは **新しい物だけ** 取りに行く']]
]},

{ id:'json', t:'隠れたJSON(API)を見つける', s:'F12のネットワークで、画面の裏のデータを見つける', b:[
 ['h','この章でできるようになること'],
 ['list',['F12の「ネットワーク」で、画面の裏で読まれているJSONを見つけられる','`r.json()` でJSONをPythonの辞書・リストにできる','`data["items"][0]["name"]` のように、ほしい所まで降りていける','JSONではない物を読んだ時のエラーが分かる']],
 ['p','最近のサイトは、ページを出した後で、JavaScriptが裏で **JSON**(ジェイソン。データを決まった形で書いた文字)を読みこんで並べていることが多いです。そのJSONを直接もらえれば、HTMLを読むより **簡単で、見た目が変わっても壊れにくい** 見張りになります。'],
 ['h','まず「requestsでは見えない」を確かめる'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

html = requests.get("http://127.0.0.1:8765/js_page.html", timeout=10).text
print(BeautifulSoup(html, "lxml").select_one("#app").get_text(strip=True))
data = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10).json()
print(len(data["items"]), "件。1件目:", data["items"][0]["name"])`],
 ['code', String.raw`読み込み中...
11 件。1件目: ねこまる ぬいぐるみ(Lサイズ)`],
 ['p','HTMLには「読み込み中...」しかありません。でも、裏で読まれているJSONを直接もらえば、11件全部が手に入ります。'],
 ['h','F12で見つける手順'],
 ['list',['ブラウザで http://127.0.0.1:8765/js_page.html を開いて **F12**','「**ネットワーク**」タブを押す','「**Fetch/XHR**」を押して、データのやりとりだけ見えるようにする','**F5** でページを読みこみ直す','出てきた行(`items.json`)をクリック →「プレビュー」で中身を見る。商品名が入っている物が当たり','「ヘッダー」の「要求URL」をメモする']],
 ['h','JSONを読む'],
 ['code', String.raw`r = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10)
print(r.status_code, r.headers["Content-Type"])
data = r.json()                       # JSON → Pythonの辞書とリストに
print(type(data), data["count"])
print(data["items"][0]["name"])
for it in data["items"][:3]:
    print(it["id"], it["name"], it["price"], it["release"])`],
 ['code', String.raw`200 application/json; charset=utf-8
<class 'dict'> 11
ねこまる ぬいぐるみ(Lサイズ)
101 ねこまる ぬいぐるみ(Lサイズ) 3800 2026-12-20
102 星くずアイドル 缶バッジ(全8種) 550 2026-12-10
103 劇場版 ほしぞら列車 入場者特典 色紙 0 2026-11-21`],
 ['list',['`r.json()`: JSONの文字を、Pythonの辞書(`{}`)とリスト(`[]`)に変える','`data["count"]`: 辞書から「count」の中身を出す','`data["items"][0]`: items のリストの **1つ目**(0から数える)','`[:3]`: 最初の3つだけ']],
 ['h','形が分からない時は、きれいに表示する'],
 ['code', String.raw`import json
print(json.dumps(data["items"][0], ensure_ascii=False, indent=2))
print(list(data["items"][0].keys()))`],
 ['code', String.raw`{
  "id": 101,
  "name": "ねこまる ぬいぐるみ(Lサイズ)",
  "price": 3800,
  "stock": "在庫あり",
  "new": true,
  "category": "ぬいぐるみ",
  "release": "2026-12-20",
  "url": "/shop/item101.html"
}
['id', 'name', 'price', 'stock', 'new', 'category', 'release', 'url']`],
 ['p','`indent=2` で字下げして見やすくし、`.keys()` で「どんな項目があるか」を一覧にできます。値段が最初から **数字**(3800)なのもJSONのよい所です。HTMLの「¥3,800」のように、数字に直す手間がありません。'],
 ['h','条件で選ぶ・無いかもしれない項目'],
 ['code', String.raw`for it in data["items"]:
    if it["new"] and it["stock"] != "売り切れ":
        price = f"{it['price']:,}円" if it["price"] else "非売品"
        print(it["name"], price, "発売", it["release"])
print(data["items"][0].get("maker", "(メーカーは書いてない)"))`],
 ['code', String.raw`ねこまる ぬいぐるみ(Lサイズ) 3,800円 発売 2026-12-20
星くずアイドル 缶バッジ(全8種) 550円 発売 2026-12-10
星くずアイドル ライブTシャツ 4,500円 発売 2026-12-01
ねこまる くじ 第2弾(1回) 850円 発売 2026-12-12
星くずアイドル 新曲CD 初回限定盤 2,420円 発売 2026-12-24
(メーカーは書いてない)`],
 ['p','`it["maker"]` と書くと、無い項目なので `KeyError: \x27maker\x27` で止まります。無いかもしれない項目は `.get("maker", 代わりの値)` で取ります。'],
 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`JSONDecodeError: Expecting value`','JSONではない物(HTMLやエラーページ)を `r.json()` した','`r.status_code` と `r.headers["Content-Type"]` を先に見る'],
  ['`KeyError`','項目の名前ちがい/その項目が無い','`json.dumps(..., indent=2)` で形を見る。`.get()` を使う'],
  ['`TypeError: list indices must be integers`','リストに `["name"]` と書いた','リストは `[0]` で1つ取り出してから'],
  ['日本語が `\\u306d` のようになる','`json.dumps` の `ensure_ascii` を忘れた','`ensure_ascii=False` を付ける']]],
 ['tip','行を右クリック →「コピー」→「cURL としてコピー (bash)」で、そのやりとりをコピーできます。curlconverter.com に貼るとPythonのコードに直せますが、ログイン中のクッキーも一緒にコピーされるので、**貼る前に Cookie の行を消し、ログイン中のページの物は貼らない・人に見せない** ようにしてください。'],
 ['p','ページ分けされたAPI(`?page=2` など)や、APIキーが要るAPIは「公式APIとAPIキー」の章でくわしくやります。'],
 ['warn','隠れたJSONも、そのサイトの持ち物です。robots.txt・利用規約の確認と、アクセス間隔、403・429で止まる決まりは、HTMLの時と同じように守ります。'],
 ['h','やってみよう'],
 ['list',['js_page.html でF12を開き、`items.json` の行を見つけてみる','`/api/items.json` から、値段が 3000円以上の物だけ出してみる','`/api/news.json` を読んで、お知らせの題名(title)を全部出してみる']],
 ['task',[9]],
 ['h','まとめ'],
 ['list',['F12 →「ネットワーク」→「Fetch/XHR」→ F5 で、裏のJSONを探す','`r.json()` で辞書とリストになる。`[0]` や `["name"]` で降りていく','形が分からない時は `json.dumps(..., ensure_ascii=False, indent=2)`','無いかもしれない項目は `.get()`','JSONでも、規約・間隔・403/429のマナーは同じ']]
]},

{ id:'browser', t:'JavaScriptで出るページ(Playwright)', s:'ブラウザごと動かして読む', b:[
 ['h','この章でできるようになること'],
 ['list',['requests では中身が見えないページを見分けられる','Playwright(プレイライト)でブラウザを動かし、出てきた商品を読める','動いた後のHTMLを BeautifulSoup に渡せる','待ちすぎない・止まったら画面を保存する、ができる','相手の負担を小さくする使い方が分かる']],
 ['p','requests で取ると「読み込み中...」しか入っていないのに、ブラウザでは商品が見える。そんなページは、JavaScriptが後から中身を出しています。**Playwright** は、本物のブラウザ(Chromium)をプログラムから動かす道具です。ただ、重くて相手への負担も大きいので、**最後の手段** です。'],
 ['h','まず考えること'],
 ['list',['「隠れたJSON(API)を見つける」の章の方法で、裏のJSONが見つからないか探す(見つかればそれがいちばん)','どうしても無い時だけ、Playwright を使う']],
 ['h','準備(1回だけ)'],
 ['code', String.raw`pip install playwright
python -m playwright install chromium`],
 ['h','基本の形'],
 ['code', String.raw`from playwright.sync_api import sync_playwright

URL = "http://127.0.0.1:8765/js_page.html"
with sync_playwright() as p:
    browser = p.chromium.launch()                 # 画面を出さずに動く
    page = browser.new_page()
    page.goto(URL, timeout=30000)
    print("開いた直後:", page.locator("#app").inner_text())
    page.wait_for_selector(".js-item", timeout=10000)   # 商品が出るまで待つ(最大10秒)
    names = page.locator(".js-item .name").all_inner_texts()
    print("待った後:", len(names), "件")
    for n in names[:3]:
        print("-", n)
    browser.close()`],
 ['code', String.raw`開いた直後: 読み込み中...
待った後: 11 件
- ねこまる ぬいぐるみ(Lサイズ)
- 星くずアイドル 缶バッジ(全8種)
- 劇場版 ほしぞら列車 入場者特典 色紙`],
 ['list',['`with sync_playwright() as p:`: Playwrightを使う区切り。ここを出ると後片付けされる','`p.chromium.launch()`: ブラウザを起動。動きを見たい時は `launch(headless=False)` で画面が出る','`page.goto(URL)`: ページを開く(timeoutはミリ秒。30000 = 30秒)','`wait_for_selector`: 目印の物が出るまで待つ。**開いた直後はまだ「読み込み中...」** なのが分かります','`all_inner_texts()`: 当てはまる物の文字を全部リストで']],
 ['h','動いた後のHTMLを BeautifulSoup で読む'],
 ['p','`page.content()` で、JavaScriptが動いた **後** のHTMLがもらえます。そこからは「BeautifulSoupで読む」の章と同じ書き方ができます。'],
 ['code', String.raw`from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto("http://127.0.0.1:8765/js_page.html")
    page.wait_for_selector(".js-item")
    html = page.content()                         # JavaScriptが動いた後のHTML
    browser.close()

soup = BeautifulSoup(html, "lxml")                # ここからは、いつものBeautifulSoup
for div in soup.select(".js-item")[:4]:
    print(div["data-id"], div.select_one(".name").get_text(strip=True),
          div.select_one(".price").get_text(strip=True))`],
 ['code', String.raw`101 ねこまる ぬいぐるみ(Lサイズ) ¥3,800
102 星くずアイドル 缶バッジ(全8種) ¥550
103 劇場版 ほしぞら列車 入場者特典 色紙 非売品
104 ねこまる アクリルスタンド(冬) ¥1,650`],
 ['tip','ブラウザはすぐ閉じて、読むのは BeautifulSoup に任せる形にすると、ブラウザを開いている時間が短くなります。'],
 ['h','よく使う書き方'],
 ['table',[['書き方','意味'],
  ['`page.locator(".x")`','.x を選ぶ'],
  ['`.count()`','いくつあるか'],
  ['`.first` / `.nth(2)`','1つ目 / 3つ目(0から数える)'],
  ['`.inner_text()`','1つの文字'],
  ['`.get_attribute("data-id")`','属性'],
  ['`page.click("text=次へ")`','クリック'],
  ['`page.fill("input[name=q]", "缶バッジ")`','入力'],
  ['`page.screenshot(path="a.png")`','画面を画像で保存']]],
 ['h','出てこない時は、待ちすぎずに画面を残す'],
 ['code', String.raw`from playwright.sync_api import sync_playwright, TimeoutError as PWTimeout

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto("http://127.0.0.1:8765/js_page.html")
    try:
        page.wait_for_selector(".js-itme", timeout=3000)   # わざと打ちまちがい
    except PWTimeout:
        print("3秒待っても出てこなかったので、あきらめます")
        page.screenshot(path="kakunin.png")              # どう見えていたか画像に残す
        print("kakunin.png に画面を保存しました")
    browser.close()`],
 ['code', String.raw`3秒待っても出てこなかったので、あきらめます
kakunin.png に画面を保存しました`],
 ['h','裏のJSONをPlaywrightで見つける'],
 ['p','`page.on("response", ...)` で、ページが裏でどこと話したかをメモできます。F12の「ネットワーク」と同じことです。'],
 ['code', String.raw`seen = []
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.on("response", lambda res: seen.append((res.status, res.url)))   # やりとりをメモ
    page.goto("http://127.0.0.1:8765/js_page.html")
    page.wait_for_selector(".js-item")
    browser.close()

for status, url in seen:
    print(status, url)`],
 ['code', String.raw`200 http://127.0.0.1:8765/js_page.html
200 http://127.0.0.1:8765/style.css
200 http://127.0.0.1:8765/api/items.json`],
 ['p','`/api/items.json` が見つかりました。次からは Playwright を使わず、requests でこのJSONを読めば済みます。'],
 ['h','負担を小さくする・断られたら止まる'],
 ['code', String.raw`import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.route("**/*.{png,jpg,jpeg,gif,webp}", lambda route: route.abort())   # 画像は読まない
    for url in ["http://127.0.0.1:8765/gallery.html", "http://127.0.0.1:8765/status/403"]:
        res = page.goto(url)
        print(res.status, page.title())
        if res.status in (403, 429):
            print("断られたので止めます")
            browser.close()
            sys.exit(1)
        page.wait_for_timeout(2000)            # 次のページの前に2秒休む
    browser.close()`],
 ['code', String.raw`200 グッズの写真
403 403
断られたので止めます`],
 ['warn','Playwrightは本物のブラウザなので、画像なども全部読みこみ、相手のサーバーへの負担が大きくなります。回数はrequestsの時よりさらに少なくしてください。また、画像認証(ロボットでないか確かめる画面)を自動で通る・人のふりをして見張りの検知をすり抜ける、といった使い方は **してはいけません**。そういう画面が出たら、そのサイトは自動で見ない、が答えです。'],
 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`Executable doesn\x27t exist`','ブラウザ本体を入れていない','`python -m playwright install chromium`'],
  ['0件になる','出る前に読んだ','`wait_for_selector` で待ってから'],
  ['30秒待って `TimeoutError`','目印がちがう','`timeout` を短くし、`screenshot` で見え方を確かめる'],
  ['ファイル名を `playwright.py` にした','道具と同じ名前で、自分を読んでしまう','別の名前(`js_yomu.py` など)にする']]],
 ['h','やってみよう'],
 ['list',['`launch(headless=False)` にして、ブラウザが動く様子を見てみる','js_page.html で、値段(.price)を全部 `all_inner_texts()` で出してみる','`page.screenshot(path="js.png")` で、商品が出た後の画面を保存してみる']],
 ['task',[10]],
 ['h','まとめ'],
 ['list',['まず裏のJSONを探す。無い時だけ Playwright','`goto` → `wait_for_selector` → 読む、の順番','`page.content()` を BeautifulSoup に渡せる','待つ時間は短めに、出なければ `screenshot` で確かめる','負担が大きいので回数を少なく、403・429で止まる']],
 ['src',[['Playwright for Python(英語)','https://playwright.dev/python/docs/intro']]]
]},

{ id:'save', t:'保存する(CSV・JSON・SQLite)', s:'Excelで開けるCSV・覚えておくためのSQLite', b:[
 ['h','この章でできるようになること'],
 ['list',['集めた商品を、Excelで開けるCSVに保存できる','前に見たIDなどの覚え書きを、JSONで保存・読みこみできる','SQLite(エスキューライト)に入れて、同じ物が2回入らないようにできる','SQLiteから、条件で選んで取り出せる']],
 ['p','プログラムは、終わると中身を全部忘れます。見張りで「前と比べる」には、結果を **ファイルに残す** 必要があります。目的によって、向いている保存の形がちがいます。'],
 ['table',[['形','向いている時','苦手なこと'],
  ['CSV','Excelで見たい。表の形。値段の記録を毎日足す','あとから1行だけ直す'],
  ['JSON','ちょっとした覚え書き(前に見たIDの一覧など)','件数が多い時'],
  ['SQLite','件数が多い・何回も比べる・あとで探したい。見張りにはこれがいちばん','中を見るのにソフトが要る']]],
 ['h','CSV(Excelで開ける)'],
 ['code', String.raw`import csv
import requests

items = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10).json()["items"]
rows = [{"id": it["id"], "name": it["name"], "price": it["price"], "stock": it["stock"]} for it in items]

with open("items.csv", "w", encoding="utf-8-sig", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["id", "name", "price", "stock"])
    w.writeheader()
    w.writerows(rows)
print(len(rows), "行を items.csv に書きました")

with open("items.csv", encoding="utf-8-sig", newline="") as f:
    for row in list(csv.DictReader(f))[:3]:
        print(row)`],
 ['code', String.raw`11 行を items.csv に書きました
{'id': '101', 'name': 'ねこまる ぬいぐるみ(Lサイズ)', 'price': '3800', 'stock': '在庫あり'}
{'id': '102', 'name': '星くずアイドル 缶バッジ(全8種)', 'price': '550', 'stock': '在庫あり'}
{'id': '103', 'name': '劇場版 ほしぞら列車 入場者特典 色紙', 'price': '0', 'stock': '売り切れ'}`],
 ['list',['`encoding="utf-8-sig"`: Excelで開いても日本語が化けない書き方','`newline=""`: これが無いと、Windowsで1行おきに空の行が入る','`DictWriter`: 辞書のリストを、見出しつきの表にして書く','読みもどすと、数字も **文字**(`\x273800\x27`)になる。計算する時は `int()`']],
 ['h','毎日1行ずつ足していく(値段の記録)'],
 ['code', String.raw`import csv
import datetime
import os

FILE = "price_log.csv"
new_file = not os.path.exists(FILE)
row = {"date": datetime.date.today().isoformat(), "id": 101, "price": 3800}

with open(FILE, "a", encoding="utf-8-sig", newline="") as f:   # "a" = 後ろに足す
    w = csv.DictWriter(f, fieldnames=["date", "id", "price"])
    if new_file:
        w.writeheader()                  # 見出しは最初の1回だけ
    w.writerow(row)

with open(FILE, encoding="utf-8-sig") as f:
    print(f.read())`],
 ['p','2回動かすと、こうなります。`"w"` だと毎回まっさらになりますが、`"a"` だと後ろに足されていきます。'],
 ['code', String.raw`date,id,price
2026-11-25,101,3800
2026-11-25,101,3800`],
 ['h','JSON(ちょっとした覚え書き)'],
 ['code', String.raw`import json
import os

FILE = "seen_memo.json"
if os.path.exists(FILE):
    with open(FILE, encoding="utf-8") as f:
        seen = json.load(f)
else:
    seen = {"memo": "前に見た商品ID", "ids": []}
print("読んだ:", seen)

for new_id in [101, 102]:
    if new_id not in seen["ids"]:        # 同じIDを2回入れない
        seen["ids"].append(new_id)

with open(FILE, "w", encoding="utf-8") as f:
    json.dump(seen, f, ensure_ascii=False, indent=1)
print("保存した:", seen)`],
 ['p','1回目と2回目で、こう変わります。2回目は前の中身を読んでから始まっているのが分かります。'],
 ['code', String.raw`読んだ: {'memo': '前に見た商品ID', 'ids': []}
保存した: {'memo': '前に見た商品ID', 'ids': [101, 102]}
読んだ: {'memo': '前に見た商品ID', 'ids': [101, 102]}
保存した: {'memo': '前に見た商品ID', 'ids': [101, 102]}`],
 ['h','SQLite(Pythonに最初から入っているデータベース)'],
 ['p','**データベース** は、たくさんのデータを表の形でしまい、すばやく探せる入れ物です。SQLiteは1つのファイル(goods.db)だけで動くので、入れる物はありません。'],
 ['code', String.raw`import sqlite3
import requests

items = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10).json()["items"]

db = sqlite3.connect("goods.db")              # ファイルが無ければ作られる
db.execute("""CREATE TABLE IF NOT EXISTS goods (
    id INTEGER PRIMARY KEY,
    name TEXT,
    price INTEGER,
    found_at TEXT)""")

added = 0
for it in items:
    cur = db.execute(
        "INSERT OR IGNORE INTO goods VALUES (?, ?, ?, datetime('now','localtime'))",
        (it["id"], it["name"], it["price"]))
    added += cur.rowcount                     # 新しく入った時だけ 1
db.commit()                                   # 忘れると保存されない
print("新しく入った:", added, "件")
print("全部で:", db.execute("SELECT COUNT(*) FROM goods").fetchone()[0], "件")
db.close()`],
 ['code', String.raw`(1回目)
新しく入った: 11 件
全部で: 11 件
(2回目)
新しく入った: 0 件
全部で: 11 件`],
 ['list',['`CREATE TABLE IF NOT EXISTS`: 表が無ければ作る(あれば何もしない)','`id INTEGER PRIMARY KEY`: id は **同じ物が2つ入らない** 目印','`INSERT OR IGNORE`: もう同じidがあれば、だまって入れない','`?`: 値を入れる場所。値はかっこの組 `(…)` で渡す','`db.commit()`: ここで本当にファイルに書かれる']],
 ['h','SQLiteから取り出す・書きかえる'],
 ['code', String.raw`db = sqlite3.connect("goods.db")
rows = db.execute("SELECT id, name, price FROM goods WHERE price >= ? ORDER BY price DESC LIMIT 3", (3000,))
for row in rows:
    print(row)
name = db.execute("SELECT name FROM goods WHERE id = ?", (102,)).fetchone()[0]
print("102番:", name)

db.execute("UPDATE goods SET price = ? WHERE id = ?", (3500, 101))   # 値段を書きかえる
db.commit()
print(db.execute("SELECT id, price FROM goods WHERE id = 101").fetchone())
db.close()`],
 ['code', String.raw`(111, 'ほしぞら列車 複製原画セット', 8800)
(105, '星くずアイドル ライブTシャツ', 4500)
(101, 'ねこまる ぬいぐるみ(Lサイズ)', 3800)
102番: 星くずアイドル 缶バッジ(全8種)
(101, 3500)`],
 ['p','`WHERE` は条件、`ORDER BY price DESC` は値段の高い順、`LIMIT 3` は3件だけ、という意味です。値が1つだけでも `(3000,)` のように **カンマを付けた組** で渡します。'],
 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['Excelで日本語が化ける','`utf-8` で書いた','`utf-8-sig` で書く'],
  ['1行おきに空の行','`newline=""` を忘れた','`open(..., newline="")`'],
  ['SQLiteに入れたのに空','`db.commit()` を忘れた','書いた後に必ず `commit()`'],
  ['`ValueError: parameters are of unsupported type`','`(102)` と書いた(組になっていない)','`(102,)` とカンマを付ける'],
  ['`database is locked`','DB Browserなどで開いたまま','ソフトを閉じてから動かす']]],
 ['warn','SQLの文に値を `"…" + name + "…"` のように **文字でつなげて入れない** でください。名前に `\x27` などが入っているとこわれます。値は必ず `?` で渡します。'],
 ['tip','SQLiteの中身は「DB Browser for SQLite」という無料ソフトで、Excelのように見られます。Excelのファイル(.xlsx)に直接出したい時は「Excelに出す」の章、画像やPDFを保存したい時は「画像やファイルを保存する」の章を見てください。'],
 ['h','やってみよう'],
 ['list',['items.csv を Excel で開いて、日本語が化けないか確かめる','price_log.csv を作るプログラムを3回動かして、行が増えるのを見る','goods.db から「在庫あり」でない物を探す……と思ったら stock の列が無い。表に stock を足して作り直してみる(goods.db を消してから)']],
 ['task',[7]],
 ['h','まとめ'],
 ['list',['Excelで見るならCSV(`utf-8-sig` と `newline=""`)','小さな覚え書きはJSON(`ensure_ascii=False`)','見張りには SQLite。`PRIMARY KEY` と `INSERT OR IGNORE` で重ならない','値は `?` で渡し、最後に `commit()`']]
]},

{ id:'diff', t:'新着だけ見つける(差分検知)', s:'ID・初回は知らせない・値段や在庫の変化', b:[
 ['h','この章でできるようになること'],
 ['list',['「前に見た物」と「今見た物」を比べて、新しい物だけ取り出せる','1回目は知らせずに覚えるだけ、ができる','JSONファイル・SQLiteのどちらでも覚えておける','値段の変化・再入荷・ページの一部の変化を見つけられる']],
 ['p','見張りツールでいちばん大事な部品です。前に見た物を覚えておき、**今回はじめて見た物だけ** を知らせます。これができないと、毎回同じお知らせが何十件も届いてしまいます。'],
 ['h','3つの決まり'],
 ['list',['**目印(キー)を決める**: 商品ID・お知らせのID・詳しいページのアドレスなど、変わらない物。名前は「(Lサイズ)」が付いたり消えたり、表記がゆれるので向かない','**1回目は知らせない**: 最初は全部が「新しい」ので、覚えるだけにする','**覚えたら保存する**: プログラムが止まっても忘れないよう、ファイルかSQLiteに残す']],
 ['h','考え方: 集まり(set)の引き算'],
 ['code', String.raw`known = {"1", "2"}                        # 前に見たID
now = {"1": "缶バッジ 予約開始日決定",
       "2": "入場者特典 配布終了",
       "3": "ねこまる ぬいぐるみ 抽選受付"}   # 今回見たID: 題名

new_ids = [i for i in now if i not in known]
gone_ids = [i for i in known if i not in now]
print("新しいID:", new_ids)
print("消えたID:", gone_ids)
for i in new_ids:
    print("★新着:", now[i])
known = known | set(now)                  # 覚えている物に足す
print("覚えているID:", sorted(known))`],
 ['code', String.raw`新しいID: ['3']
消えたID: []
★新着: ねこまる ぬいぐるみ 抽選受付
覚えているID: ['1', '2', '3']`],
 ['list',['`i not in known`: 前に見た中に無い = 新しい','`known | set(now)`: 2つの集まりを合わせる(`|` は「または」)','消えたID は、「販売終了」に気づきたい時に使える']],
 ['h','JSONファイルで覚える形'],
 ['code', String.raw`import json
import os
import requests

FILE = "seen_news.json"
first_time = not os.path.exists(FILE)
seen = set()
if not first_time:
    with open(FILE, encoding="utf-8") as f:
        seen = set(json.load(f))

r = requests.get("http://127.0.0.1:8765/api/news.json", timeout=10)
if r.status_code in (403, 429):
    raise SystemExit(f"{r.status_code} なので中止します")
items = r.json()["items"]
new = [n for n in items if n["id"] not in seen]

if first_time:
    print(f"1回目なので {len(items)} 件を覚えただけです(知らせません)")
elif new:
    for n in new:
        print("★新着:", n["date"], n["title"])
else:
    print("新着はありません")

with open(FILE, "w", encoding="utf-8") as f:
    json.dump(sorted(seen | {n["id"] for n in items}), f)`],
 ['code', String.raw`(1回目)
1回目なので 10 件を覚えただけです(知らせません)
(2回目)
新着はありません
(seen_news.json から 1010 を消してから3回目)
★新着: 2026-11-29 ねこまる 冬限定パッケージ 発売決定`],
 ['p','練習サイトの `/api/news.json` は、練習サイトを動かしてから **2分ごとに1件ずつ** 増えます(10件で止まります)。もう10件になっている時は、seen_news.json をメモ帳で開いて、いちばん後ろの数字を1つ消してから動かすと「新着」の練習ができます。'],
 ['h','SQLiteで覚える形(おすすめ)'],
 ['p','「保存する(CSV・JSON・SQLite)」の章の `INSERT OR IGNORE` を使うと、**入ったかどうか** で新着が分かります。'],
 ['code', String.raw`import sqlite3
import requests

db = sqlite3.connect("news.db")
db.execute("CREATE TABLE IF NOT EXISTS news (id INTEGER PRIMARY KEY, title TEXT, found_at TEXT)")
first_time = db.execute("SELECT COUNT(*) FROM news").fetchone()[0] == 0

items = requests.get("http://127.0.0.1:8765/api/news.json", timeout=10).json()["items"]
new = []
for n in items:
    cur = db.execute("INSERT OR IGNORE INTO news VALUES (?, ?, datetime('now','localtime'))",
                     (n["id"], n["title"]))
    if cur.rowcount == 1:                  # 1 = 今はじめて入った
        new.append(n["title"])
db.commit()

if first_time:
    print(f"1回目: {len(new)} 件を覚えただけ")
else:
    print(f"新着 {len(new)} 件")
    for t in new:
        print("  ★", t)
db.close()`],
 ['code', String.raw`(1回目)
1回目: 10 件を覚えただけ
(2回目)
新着 0 件
(1010 の行を消してから3回目)
新着 1 件
  ★ ねこまる 冬限定パッケージ 発売決定`],
 ['h','値段の変化・再入荷を見つける'],
 ['code', String.raw`import json
import os
import requests

FILE = "state.json"
before = {}
if os.path.exists(FILE):
    with open(FILE, encoding="utf-8") as f:
        before = json.load(f)

items = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10).json()["items"]
now = {str(it["id"]): {"name": it["name"], "price": it["price"], "stock": it["stock"]} for it in items}

for gid, cur in now.items():
    old = before.get(gid)
    if old is None:
        continue                                   # 新着は別の所で知らせる
    if old["price"] != cur["price"]:
        print(f"値段が変わった: {cur['name']} {old['price']:,}円 → {cur['price']:,}円")
    if old["stock"] == "売り切れ" and cur["stock"] != "売り切れ":
        print(f"再入荷: {cur['name']}({cur['stock']})")

with open(FILE, "w", encoding="utf-8") as f:
    json.dump(now, f, ensure_ascii=False, indent=1)
print("比べおわり:", len(now), "件")`],
 ['p','1回目は「比べおわり: 11 件」だけ出ます。state.json の 101 の price を 3000 に、102 の stock を「売り切れ」に書きかえてから動かすと、こうなります。'],
 ['code', String.raw`値段が変わった: ねこまる ぬいぐるみ(Lサイズ) 3,000円 → 3,800円
再入荷: 星くずアイドル 缶バッジ(全8種)(在庫あり)
比べおわり: 11 件`],
 ['p','JSONのキー(目印)は必ず文字になるので、`str(it["id"])` で文字にそろえています。ここをそろえないと、毎回全部が「新しい」と判定されてしまいます。'],
 ['h','ページの一部が変わったかを見る(ハッシュ)'],
 ['p','IDが無いお知らせページなどは、見たい所の文字を **ハッシュ**(中身から作る短い記号。1文字でも変わると全く別の記号になる)にして比べます。'],
 ['code', String.raw`import hashlib
import os
import requests
from bs4 import BeautifulSoup

FILE = "news_hash.txt"
soup = BeautifulSoup(requests.get("http://127.0.0.1:8765/news.html", timeout=10).text, "lxml")
part = soup.select_one("ul.news").get_text("\n", strip=True)    # 見たい所だけ
h = hashlib.sha256(part.encode("utf-8")).hexdigest()
print("今の記号:", h[:16], "…")

old = open(FILE, encoding="utf-8").read() if os.path.exists(FILE) else None
if old is None:
    print("1回目なので覚えるだけ")
elif old != h:
    print("★お知らせの所が変わりました")
else:
    print("変化なし")
with open(FILE, "w", encoding="utf-8") as f:
    f.write(h)`],
 ['code', String.raw`(1回目)
今の記号: ecaf51b013bfd353 …
1回目なので覚えるだけ
(2回目)
今の記号: ecaf51b013bfd353 …
変化なし`],
 ['warn','ページ全体のハッシュは、日付や広告など関係ない所が変わっても「変化あり」になります。できるだけ「お知らせの一覧」など、見たい所だけを取り出してから比べます。'],
 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['毎回全部が「新着」','覚えた物を保存していない/IDの型(数字と文字)がちがう','保存を確かめる。`str()` でそろえる'],
  ['1回目に通知が何十件も来た','1回目を特別あつかいしていない','`first_time` なら覚えるだけ'],
  ['同じ物が名前ちがいで2回来た','名前を目印にした','IDやアドレスを目印にする'],
  ['0件の時に「全部消えた」と出た','取るのに失敗したのに比べた','0件なら比べずに止める(「失敗に強くする」の章)']]],
 ['h','やってみよう'],
 ['list',['news.db を使う形を動かし、1回目と2回目の出力のちがいを見る','state.json を書きかえて、値段の変化と再入荷を出してみる','「消えたID」を見つけて「販売終了かも」と出す形を、SQLite版に足してみる']],
 ['task',[13,14,21]],
 ['h','まとめ'],
 ['list',['目印はIDやアドレス。名前は使わない','1回目は覚えるだけ。知らせない','覚えた物は必ず保存する(SQLiteの `INSERT OR IGNORE` が楽)','値段・在庫は「前の値」と比べる。ページの一部はハッシュで比べる']]
]},

{ id:'notify', t:'知らせる(Discord・メール)', s:'Webhook・アプリパスワード・秘密の置き場所', b:[
 ['h','この章でできるようになること'],
 ['list',['見つけた新着から、知らせる文面を作れる','Discordの Webhook(ウェブフック)で、チャンネルに送る形が分かる','Gmailの **アプリパスワード** でメールを送る形が分かる','合言葉(秘密の値)をコードに書かず、外に置ける','送りすぎない・長すぎない工夫ができる']],
 ['p','見張りで新着を見つけても、自分が気づかなければ意味がありません。この章では、スマホに届く形で知らせます。ただし本物のDiscordやGmailに送る所は、ここでは **動かして確かめられません**。そこで、**送る直前まで** を練習サイトで確かめ、送る部分は形だけ覚えます。'],
 ['h','1. 知らせる文面を作る(ここまでは練習サイトで動く)'],
 ['code', String.raw`import requests

items = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10).json()["items"]
new_items = [it for it in items if it["new"]]

lines = [f"【新着グッズ {len(new_items)}件】"]
for it in new_items:
    price = f"{it['price']:,}円" if it["price"] else "非売品"
    lines.append(f"・{it['name']} {price}(発売 {it['release']})")
text = "\n".join(lines)
print(text)
print("文字数:", len(text))`],
 ['code', String.raw`【新着グッズ 5件】
・ねこまる ぬいぐるみ(Lサイズ) 3,800円(発売 2026-12-20)
・星くずアイドル 缶バッジ(全8種) 550円(発売 2026-12-10)
・星くずアイドル ライブTシャツ 4,500円(発売 2026-12-01)
・ねこまる くじ 第2弾(1回) 850円(発売 2026-12-12)
・星くずアイドル 新曲CD 初回限定盤 2,420円(発売 2026-12-24)
文字数: 207`],
 ['p','新着が何件あっても **1通にまとめる** のがコツです。1件ずつ送ると、短い時間にたくさん送ることになり、Discordに止められます。'],
 ['h','2. 長すぎる時は分ける'],
 ['p','Discordは1回に **2000文字まで** です。少し余裕を持って1900文字ずつ、行の切れ目で分けます。'],
 ['code', String.raw`def split_message(text, limit=1900):
    """長い文を、行の切れ目で limit 文字以内のかたまりに分ける"""
    parts, cur = [], ""
    for line in text.split("\n"):
        line = line[:limit]                      # 1行だけで長すぎる時は切る
        if cur and len(cur) + 1 + len(line) > limit:
            parts.append(cur)
            cur = line
        else:
            cur = cur + "\n" + line if cur else line
    if cur:
        parts.append(cur)
    return parts

long_text = "\n".join(f"・お知らせ その{i} " + "あ" * 50 for i in range(1, 81))
parts = split_message(long_text)
print("元の文字数:", len(long_text))
print("分けた数:", len(parts), [len(p) for p in parts])`],
 ['code', String.raw`元の文字数: 4950
分けた数: 3 [1850, 1859, 1239]`],
 ['h','3. 秘密(合言葉)は外に置く'],
 ['p','Webhookのアドレスやアプリパスワードは **合言葉と同じ** です。知った人はだれでもあなたのチャンネルに書きこめたり、メールを送れたりします。だから **コードの中に直接書きません**(コードを人に見せた時・GitHubに上げた時に漏れます)。'],
 ['list',['PCなら **環境変数**(PCに覚えさせておく名前つきの値)か、**OneDriveの外** の別ファイル','GitHub Actionsなら **Secrets**(「自動で回す」の章)','画面やログに中身を出さない。出すなら「設定あり」「長さ」だけ']],
 ['code', String.raw`import os

url = os.environ.get("DISCORD_WEBHOOK_URL")
if url:
    print("Webhookの設定あり(中身は表示しない)。長さ:", len(url))
else:
    print("DISCORD_WEBHOOK_URL が設定されていません → 練習モードで動かします")`],
 ['code', String.raw`DISCORD_WEBHOOK_URL が設定されていません → 練習モードで動かします`],
 ['p','別ファイルに置く時は、たとえば `C:\\AI_projects\\secrets\\mihari.json` のようにOneDriveの外に作り、プログラムからは読むだけにします。'],
 ['code', String.raw`import json

SECRET_FILE = r"C:\AI_projects\secrets\mihari.json"
with open(SECRET_FILE, encoding="utf-8") as f:
    secret = json.load(f)
print("読めた項目:", list(secret.keys()))
print("アドレス:", secret["gmail_address"])
print("パスワード:", "*" * len(secret["gmail_app_password"]))`],
 ['code', String.raw`読めた項目: ['discord_webhook_url', 'gmail_address', 'gmail_app_password']
アドレス: you@example.com
パスワード: ****************`],
 ['h','4. Discordに送る(形だけ)'],
 ['list',['Discordで、知らせたいチャンネルの歯車 →「連携サービス」→「ウェブフック」→「新しいウェブフック」','「ウェブフックURLをコピー」して、上の環境変数か秘密のファイルに入れる(コードには貼らない)']],
 ['code', String.raw`import os
import sys
import requests

WEBHOOK = os.environ.get("DISCORD_WEBHOOK_URL")

def notify_discord(text):
    if not WEBHOOK:
        print("(練習モード: 送る代わりに表示します)\n" + text)
        return
    r = requests.post(WEBHOOK, json={"content": text[:1900]}, timeout=10)
    if r.status_code == 429:                      # 送りすぎ。続けて送らない
        print("Discordに「送りすぎ」と言われたので、今回はやめます")
        sys.exit(1)
    r.raise_for_status()                          # 成功は 204
    print("送りました:", r.status_code)

notify_discord("【テスト】見張りプログラムからのお知らせです")`],
 ['p','Webhookが設定されていない間は、練習モードで画面に出るだけです。'],
 ['code', String.raw`(練習モード: 送る代わりに表示します)
【テスト】見張りプログラムからのお知らせです`],
 ['p','本物のWebhookを設定すると、成功した時は `送りました: 204` と出ます(204は「受け取った。返す中身は無い」という意味)。分けた文を続けて送る時は、1通ごとに `time.sleep(2)` ほど休みます。'],
 ['h','5. メールで送る(Gmail・形だけ)'],
 ['p','Gmailは、ふだんのパスワードではなく **アプリパスワード** を使います。Googleアカウントで2段階認証をオンにすると作れる16文字の合言葉で、このプログラム専用です。漏れた時は、それだけ消して作り直せます。'],
 ['p','メールの中身を作る所までは、送らずに確かめられます。'],
 ['code', String.raw`from email.message import EmailMessage
import requests

items = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10).json()["items"]
body = "\n".join(f"・{it['name']}(発売 {it['release']})" for it in items if it["new"])

msg = EmailMessage()
msg["Subject"] = "【見張り】新着グッズがあります"
msg["From"] = "you@example.com"
msg["To"] = "you@example.com"
msg.set_content(body)
print("件名:", msg["Subject"])
print("あて先:", msg["To"])
print("本文:")
print(msg.get_content())`],
 ['code', String.raw`件名: 【見張り】新着グッズがあります
あて先: you@example.com
本文:
・ねこまる ぬいぐるみ(Lサイズ)(発売 2026-12-20)
・星くずアイドル 缶バッジ(全8種)(発売 2026-12-10)
・星くずアイドル ライブTシャツ(発売 2026-12-01)
・ねこまる くじ 第2弾(1回)(発売 2026-12-12)
・星くずアイドル 新曲CD 初回限定盤(発売 2026-12-24)`],
 ['p','送る部分は、この形です。アドレスとアプリパスワードは秘密のファイルから読みます。'],
 ['code', String.raw`import smtplib

with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=20) as s:
    s.login(secret["gmail_address"], secret["gmail_app_password"])
    s.send_message(msg)`],
 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`KeyError: \x27DISCORD_WEBHOOK_URL\x27`','環境変数が無いのに `os.environ[...]` で読んだ','`os.environ.get(...)` にして、無い時は練習モード'],
  ['Discordで 400','2000文字をこえた/中身が空','`split_message` で分ける。空なら送らない'],
  ['Discordで 429','短い時間に送りすぎ','1通にまとめる。その回はやめる'],
  ['Gmailで `535` のエラー','ふだんのパスワードを使った/アプリパスワードの打ちまちがい','アプリパスワードを作り直して入れ直す'],
  ['Webhookのアドレスを人に見せてしまった','画面やコードに出した','Discordでそのウェブフックを消して、作り直す']]],
 ['h','やってみよう'],
 ['list',['文面を作るコードを、`/api/news.json` のお知らせ用に変えてみる','`split_message` で、5000文字くらいの文がいくつに分かれるか見てみる','「新着だけ見つける(差分検知)」の章のSQLite版で、`print` の代わりに `notify_discord` を呼ぶ形にしてみる(練習モードのままでOK)']],
 ['task',[15]],
 ['h','まとめ'],
 ['list',['新着は **1通にまとめて** 送る。2000文字をこえたら分ける','Webhookのアドレスとアプリパスワードは合言葉。コードに書かず、環境変数かOneDriveの外のファイルへ','設定が無い時は練習モード(画面に出すだけ)にしておくと安心','429が返ったら、その回は送るのをやめる']],
 ['src',[['Discord Webhook(英語)','https://discord.com/developers/docs/resources/webhook']]]
]}

]);
