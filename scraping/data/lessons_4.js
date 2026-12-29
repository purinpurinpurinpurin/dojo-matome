// 書き直した章: start, map, rules, http, html, css, requests(同じidなので、元の章と同じ位置で置きかわる)
window.LESSONS = (window.LESSONS || []).concat([

{ id:'start', t:'はじめに・練習サイトの動かし方', s:'この道場の使い方と、自分のPCだけで動く練習サイトの準備', b:[
 ['h','この章でできるようになること'],
 ['list',['スクレイピングが「何をすること」なのか、ひとことで言える','練習サイトを動かして、ブラウザで開ける','自分のプログラム(renshu.py)を書いて、動かす.bat で動かせる','「練習サイトが動いているか」をPythonで確かめられる']],
 ['p','スクレイピングは「**Webページから、ほしい情報だけをプログラムで取り出すこと**」です。商品の新着チェック、映画館の空席見張り、ちいかわ見張りなど、今まで作ってきた見張りツールは、全部この技でできています。この道場では、その中身を自分で読めて、自分で直せるようになることを目指します。'],
 ['p','この道場では、**自分のPCの中だけで動く練習サイト**を使います。本物のサイトで練習すると、相手のサーバー(ページを配っているコンピューター)に負担をかけたり、規約に違反したりする危険があります。練習サイトなら、何回アクセスしても、だれにも迷惑はかかりません。安心してたくさん失敗してください。'],

 ['h','練習サイトの動かし方'],
 ['list',['デスクトップの **スクレイピング練習サイト** をダブルクリック','黒い画面が出て、ブラウザで練習サイトが開けば成功(アドレスは `http://127.0.0.1:8765/`)','練習している間は、黒い画面を閉じない。閉じると練習サイトが止まる','黒い画面には、アクセスがあるたびに1行ずつ記録が出る。自分のプログラムが何回アクセスしたかが目で見える']],
 ['tip','`127.0.0.1` は「このPC自身」という意味の特別な住所(アドレス)です。`:8765` は、このPCの中の「8765番の窓口」という意味です。外のインターネットには一切出ていきません。'],

 ['h','自分のプログラムの動かし方'],
 ['list',['`C:\\AI_projects\\scraping_dojo\\my_code` を開く','`renshu.py` をメモ帳で開いて、講座のコードを貼りつけて保存(上書き)','同じフォルダの **動かす.bat** をダブルクリック → 結果が黒い画面に出る','まちがえても、PCが壊れることはありません。直して保存して、もう一度ダブルクリックするだけです']],

 ['h','最初の1本: 練習サイトが動いているか確かめる'],
 ['p','まずは、練習サイトに「こんにちは」とあいさつするだけのプログラムを動かしてみましょう。中身はまだ分からなくて大丈夫です。「Python超入門」と「requests」の章で1行ずつ分かるようになります。'],
 ['code', String.raw`import requests

r = requests.get("http://127.0.0.1:8765/", timeout=10)
print("返事の番号:", r.status_code)
print("練習サイトは動いています" if r.ok else "なにかおかしいです")`],
 ['p','練習サイトが動いていれば、こう出ます。'],
 ['code', String.raw`返事の番号: 200
練習サイトは動いています`],
 ['list',['1行目: `requests`(ページを取ってくる道具)を使えるようにする','3行目: 練習サイトのトップページを「ください」と頼む。10秒待っても返事がなければあきらめる','4行目: 返事の番号を出す。**200 は「成功」** の意味','5行目: 成功なら「動いています」と出す']],
 ['p','同時に、練習サイトの黒い画面に `"GET / HTTP/1.1" 200` のような1行が増えているはずです。これが「あなたのプログラムが1回アクセスした」記録です。'],

 ['h','道具がそろっているか確かめる'],
 ['p','この道場で使う道具(ライブラリ)が入っているかも確かめておきましょう。'],
 ['code', String.raw`import sys
print("Pythonのバージョン:", sys.version.split()[0])
import requests, bs4
print("requests:", requests.__version__)
print("BeautifulSoup:", bs4.__version__)`],
 ['code', String.raw`Pythonのバージョン: 3.10.6
requests: 2.32.5
BeautifulSoup: 4.14.2`],
 ['p','数字は少しちがっていても大丈夫です。`ModuleNotFoundError` と出たら、その道具が入っていないので、黒い画面(コマンドプロンプト)で `pip install requests beautifulsoup4` を打ちます。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`ConnectionError` ... `[WinError 10061] 対象のコンピューターによって拒否されたため、接続できませんでした`','練習サイトが動いていない','デスクトップの **スクレイピング練習サイト** をダブルクリックしてから、もう一度'],
  ['黒い画面が一瞬で消える','動かす.bat ではなく renshu.py を直接ダブルクリックした','**動かす.bat** の方をダブルクリックする'],
  ['ブラウザで「このサイトにアクセスできません」','練習サイトの黒い画面を閉じた','もう一度ダブルクリックして動かす'],
  ['`SyntaxError`','貼りつける時に1行欠けた・全角の記号が混ざった','講座のコードをもう一度まるごとコピーして貼り直す']]],
 ['p','練習サイトを止めた状態で動かすと、長いエラーの最後にこう出ます。こわく見えますが「相手が見つからない」と言っているだけです。'],
 ['code', String.raw`requests.exceptions.ConnectionError: HTTPConnectionPool(host='127.0.0.1', port=8765): Max retries exceeded with url: / (Caused by NewConnectionError(... [WinError 10061] 対象のコンピューターによって拒否されたため、接続できませんでした。"))`],

 ['h','この道場の進め方'],
 ['table',[['順番','章','身につくこと'],
  ['1','はじめに・全体の地図・決まりと法律','何を作るのか、何をしてはいけないのか'],
  ['2','Python超入門(5章)','コードを読む・直すための土台'],
  ['3','Webのしくみ・HTMLの読み方・CSSセレクタ・requests','ページを取って、ほしい所を指さす'],
  ['4','BeautifulSoup からあと','読む・ためる・比べる・知らせる・自動で回す']]],
 ['list',['講座を1章読む → その章の問題を解く → 実践課題を1つやる','「HTMLの読み方」と「CSSセレクタ」の2章がいちばん大事。セレクタ練習場で手を動かすと早く身につく','困ったら「困った時」の表を見る','1日1章で十分です。続けることがいちばんの近道です']],
 ['warn','練習は **練習サイトだけ** で行います。講座のコードのアドレスを本物のサイトに書きかえて試すのはやめましょう。本物のサイトを見張りたくなったら、先に「決まりと法律」の章の手順で確認します。'],

 ['h','やってみよう'],
 ['list',['上の「最初の1本」を renshu.py に貼って動かし、`返事の番号: 200` を出す','練習サイトの黒い画面で、アクセスの記録が1行増えたのを確かめる','わざと練習サイトを止めてから動かし、`ConnectionError` が出るのを見てみる(見たら、また動かしておく)']],

 ['h','まとめ'],
 ['list',['スクレイピング = ページからほしい情報だけをプログラムで取り出すこと','練習は自分のPCの練習サイト `http://127.0.0.1:8765/` だけで行う','コードは renshu.py に貼って、動かす.bat で動かす','`ConnectionError` は「練習サイトが動いていない」合図']]
]},

{ id:'map', t:'全体の地図', s:'取る→読む→ためる→比べる→知らせる→自動で回す', b:[
 ['h','この章でできるようになること'],
 ['list',['見張りツールが6つの部品でできていることが分かる','それぞれの部品を、どの章で学ぶか分かる','データの取り方4種類と、探す順番が分かる','30行ほどの「小さな見張りツール」を動かして、全体の流れを体で感じる']],
 ['p','これから学ぶことはたくさんありますが、見張りツールはどれも **同じ6つの部品** の組み合わせです。最初に地図を持っておくと、「今どこを学んでいるのか」で迷わなくなります。'],

 ['h','6つの部品'],
 ['table',[['順番','やること','使う道具','学ぶ章'],
  ['①取る','ページやデータをもらってくる','requests / Playwright','「Webのしくみ」「requests」「Playwright」'],
  ['②読む','ほしい所だけ取り出す','HTML・CSSセレクタ・BeautifulSoup','「HTMLの読み方」「CSSセレクタ」「BeautifulSoup」'],
  ['③ためる','取った物を保存する','CSV / JSON / SQLite / Excel','「保存する」「Excelに出す」'],
  ['④比べる','前回とくらべて新しい物だけ見つける','ID・SQLite','「新着だけ見つける」'],
  ['⑤知らせる','新着をスマホに届ける','Discord / メール','「知らせる」'],
  ['⑥自動で回す','決まった時間に勝手に動かす','タスクスケジューラ / GitHub Actions','「自動で回す」']]],
 ['p','そのほかの章(ページ送り・文字化け・正規表現・データの整え方・失敗に強くする など)は、この6つの部品を「じょうぶに」「正確に」するための技です。'],

 ['h','講座の並び'],
 ['list',['**土台**: はじめに → 全体の地図 → 決まりと法律 → Python超入門(5章)','**取る・読む**: Webのしくみ → HTMLの読み方 → CSSセレクタ → requests → BeautifulSoup → ページ送り','**データの入口いろいろ**: 隠れたJSON → 公式API → Playwright','**ためる**: 保存する → Excelに出す → 画像やファイルを保存する','**見張る**: 新着だけ見つける → 知らせる → 自動で回す → 失敗に強くする','**整える**: 文字化け → 正規表現 → データの整え方','**見つけ方の工夫と仕上げ**: RSS → sitemap.xml → ログイン → 新しいサイトを見張る手順']],

 ['h','小さな見張りツールを動かしてみる'],
 ['p','6つの部品のうち①〜⑤を、30行ほどにつめこんだ見本です。今は1行ずつ分からなくて大丈夫。「こんな流れなんだ」と眺めて、動かしてみてください。'],
 ['code', String.raw`import json, os
import requests
from bs4 import BeautifulSoup

URL = "http://127.0.0.1:8765/shop/page1.html"
SEEN = "seen.json"

# ① 取る
r = requests.get(URL, timeout=10)
if r.status_code in (403, 429):
    print("断られたので止めます:", r.status_code)
    raise SystemExit
# ② 読む
soup = BeautifulSoup(r.text, "html.parser")
items = []
for card in soup.select("div.item"):
    items.append({"id": card["data-id"],
                  "name": card.select_one(".name").get_text(strip=True),
                  "price": card.select_one(".price").get_text(strip=True)})
# ③ ためる(前回の分を読む)
seen = []
if os.path.exists(SEEN):
    with open(SEEN, encoding="utf-8") as f:
        seen = json.load(f)
# ④ 比べる
new = [it for it in items if it["id"] not in seen]
# ⑤ 知らせる(今は画面に出すだけ)
for it in new:
    print("新着:", it["name"], it["price"])
print(f"{len(items)}件中 新着{len(new)}件")
with open(SEEN, "w", encoding="utf-8") as f:
    json.dump([it["id"] for it in items], f)`],
 ['p','1回目は、全部が「初めて見た物」なので、全部が新着になります。'],
 ['code', String.raw`新着: ねこまる ぬいぐるみ(Lサイズ) ¥3,800
新着: 星くずアイドル 缶バッジ(全8種) ¥550
新着: 劇場版 ほしぞら列車 入場者特典 色紙 非売品
新着: ねこまる アクリルスタンド(冬) ¥1,650
4件中 新着4件`],
 ['p','もう一度動かすと、`seen.json` に前回の分が残っているので、新着は0件になります。'],
 ['code', String.raw`4件中 新着0件`],
 ['tip','この「**2回目は何も言わない**」ことこそが見張りツールの大事な所です。毎回全部を知らせていたら、本当に新しい物が埋もれてしまいます。'],

 ['h','データの取り方は4種類(上から順に探す)'],
 ['table',[['取り方','向いている時','手間','壊れにくさ'],
  ['公式API・RSS','サイトが「どうぞ使って」と出している','いちばん楽','いちばん強い'],
  ['隠れたJSON','画面の裏でデータを読み込んでいる','楽','強い'],
  ['HTMLを読む','ふつうのページ','ふつう','見た目が変わると壊れる'],
  ['ブラウザを動かす','JavaScriptで中身が出るページ','重い・遅い','ふつう']]],
 ['tip','いきなりHTMLを読みにいかず、まず **RSS・公式API → 隠れたJSON → HTML → ブラウザ** の順に探すと、楽で壊れにくく、相手のサーバーにもやさしい見張りになります。'],

 ['h','いちばん大事な考え方'],
 ['p','商品の新着チェックの決まりにもあるとおり、大事なのは「**情報が初めて出た瞬間に気づく**」ことです。発売日ではありません。そのためには ④比べる(差分検知=前回との差だけを見つけること)がいちばん大事な部品になります。'],
 ['p','「早く気づきたいから1分ごとに見に行く」は、相手に負担をかけるうえ、ブロックされる原因にもなります。何度も取りに行くことより、**ちょうどよい間隔で、新しい物だけを確実に見つける** ことを目指します。'],

 ['h','よくあるまちがい'],
 ['table',[['まちがい','どうなる','こうする'],
  ['最初から全部の機能を作ろうとする','どこで動かないのか分からなくなる','①取る→②読む だけ動かしてから、1つずつ足す'],
  ['毎回全部を知らせる','通知が多すぎて見なくなる','④比べる で新しい物だけにする'],
  ['いきなりHTMLを読む','サイトの見た目が変わるたびに壊れる','先にRSS・API・隠れたJSONを探す'],
  ['高い頻度で取りに行く','相手の負担・ブロックの原因','間隔をあける。多くは10分〜1時間ごとで足りる']]],

 ['h','やってみよう'],
 ['list',['上の見本を renshu.py に貼って2回動かし、1回目と2回目の出力のちがいを確かめる','`my_code` フォルダにできた `seen.json` をメモ帳で開いて、中身を見てみる','`seen.json` から `"101",` だけを消して保存し、もう一度動かす。1件だけ新着になれば、差分検知のしくみが分かったことになります']],

 ['h','まとめ'],
 ['list',['見張りツールは ①取る ②読む ③ためる ④比べる ⑤知らせる ⑥自動で回す の6部品','データの入口は RSS・公式API → 隠れたJSON → HTML → ブラウザ の順に探す','いちばん大事なのは ④比べる。2回目は何も言わないのが正しい','頻度より「新しい物を確実に見つける」ことを目指す']]
]},

{ id:'rules', t:'決まりと法律(最初に必ず読む)', s:'robots.txt・利用規約・アクセス間隔・止まる合図・日本の法律', b:[
 ['h','この章でできるようになること'],
 ['list',['新しいサイトを見張る前に、何を確かめるか言える','robots.txt を読んで、Pythonで「来ていいか」を確かめられる','アクセスの間隔をあけ、403・429 で止まるプログラムが書ける','関係する日本の法律と「やってはいけないこと」が分かる']],
 ['warn','スクレイピングは、やり方を間違えると相手のサイトを重くしたり止めたりしてしまい、規約違反や法律の問題になることがあります。技術より先に、この章を必ず読んでください。'],

 ['h','新しいサイトを見張る前の3つの確認'],
 ['list',['**robots.txt**: `サイトのアドレス/robots.txt` を開く。`Disallow:` に書かれた場所はプログラムで取りに行かない','**利用規約**: 「自動」「スクレイピング」「クローラ」「ロボット」「プログラム」「複製」などの言葉を探す。禁止と書いてあれば見張らない','**公式APIやRSSがあるか**: あればそれを使う。SNSは公式APIか、許された方法だけを使う']],
 ['tip','Claudeには「規約チェック係」がいます。新しいサイトを見張りたい時は「〇〇を見張っていいか、規約チェック係に頼んで」と言えば、robots.txtと規約を読んで判定します。規約は変わることがあるので、追加する前に毎回確かめます。'],

 ['h','robots.txt の読み方'],
 ['p','練習サイトの robots.txt(`http://127.0.0.1:8765/robots.txt`)はこうなっています。'],
 ['code', String.raw`# 練習サイトのrobots.txt
User-agent: *
Disallow: /secret/
Crawl-delay: 2`],
 ['table',[['行','意味'],
  ['`User-agent: *`','すべてのプログラムへのお願い'],
  ['`Disallow: /secret/`','/secret/ から始まる場所には来ないで'],
  ['`Disallow: /*?sort=`(ほかのサイトの例)','?sort= が付いたアドレスには来ないで。`*` は「なんでも」'],
  ['`Crawl-delay: 2`','1回ごとに2秒以上あけて'],
  ['`Allow: /`','それ以外はOK']]],
 ['p','robots.txt は法律そのものではなく「お願い」ですが、守るのが常識です。守らないと、相手から「わざと嫌がることをした」と見られる材料になります。'],

 ['h','Pythonで「来ていいか」を確かめる'],
 ['p','Pythonには `urllib.robotparser`(robots.txt を読む道具)が最初から入っています。'],
 ['warn','この道具は、途中の `*` や最後の `$` が入った行を正しく読めないことがあります。また、長い行ではなく先に書いてある行を使います。`*` や `$` がある時や、Allow と Disallow が重なる時は、自分の目でも確かめます。'],
 ['code', String.raw`from urllib import robotparser

rp = robotparser.RobotFileParser()
rp.set_url("http://127.0.0.1:8765/robots.txt")
rp.read()

for path in ["/shop/page1.html", "/secret/index.html", "/news.html"]:
    ok = rp.can_fetch("*", "http://127.0.0.1:8765" + path)
    print(path, "→", "来てOK" if ok else "来ないで")
print("Crawl-delay:", rp.crawl_delay("*"), "秒")`],
 ['code', String.raw`/shop/page1.html → 来てOK
/secret/index.html → 来ないで
/news.html → 来てOK
Crawl-delay: 2 秒`],
 ['list',['`rp.read()`: robots.txt を1回だけ取ってきて覚える','`rp.can_fetch("*", アドレス)`: そのアドレスに行ってよいか(True / False)','`rp.crawl_delay("*")`: 何秒あけてほしいか(書いていなければ None)']],

 ['h','間隔をあけて、断られたら止まる'],
 ['p','いちばん大事な2つの決まりを、1つの関数(処理をまとめた物)にしておくと、毎回わすれずに守れます。'],
 ['code', String.raw`import time
import requests

def polite_get(url, wait=3):
    """間隔をあけて取る。403・429 なら止める"""
    time.sleep(wait)
    r = requests.get(url, timeout=10)
    if r.status_code in (403, 429):
        print("止まります:", r.status_code, url)
        raise SystemExit(1)
    return r

for url in ["http://127.0.0.1:8765/shop/page1.html",
            "http://127.0.0.1:8765/status/403",
            "http://127.0.0.1:8765/shop/page2.html"]:
    r = polite_get(url)
    print(r.status_code, url)
print("ここまで来たら最後まで取れました")`],
 ['code', String.raw`200 http://127.0.0.1:8765/shop/page1.html
止まります: 403 http://127.0.0.1:8765/status/403`],
 ['p','2つ目で 403(断ります)が返ったので、3つ目には行かずにそこで終わりました。これが正しい動きです。`raise SystemExit(1)` は「ここでプログラムを終える」という意味です。'],
 ['p','練習サイトの `/api/limited.json` は、2秒以内に続けて来ると 429(来すぎ)を返します。わざと続けて2回取ると、こうなります。'],
 ['code', String.raw`1 回目: 200 None {'ok': True, 'time': '01:59:53'}
2 回目: 429 2 {'error': 'アクセスが速すぎます。2秒以上あけてください'}`],
 ['p','2回目の `2` は `Retry-After`(何秒後なら来てよいか)です。本物のサイトで429が来たら、**その回はそこで止めて**、次の見張りの間隔そのものを長くします。何度も続くなら、そのサイトの見張りをやめます。'],

 ['h','アクセスの間隔の目安'],
 ['list',['1回ごとに **最低でも数秒** あける。`Crawl-delay` があればそれより長く','同時にたくさん取りに行かない(1本ずつ順番に)','見張りの回数は「本当に必要な回数」だけ。1分ごとより、10分〜1時間ごとで足りることが多い','前に取った物で足りる時は、取りに行かない']],

 ['h','日本の法律で知っておくこと(一般的な話)'],
 ['table',[['法律','どんな時に関係するか'],
  ['著作権法','取った文章・写真をそのまま公開したり売ったりすると違反になりうる。自分で情報を分析するための利用は30条の4で認められやすいが、権利者の利益を不当に害する使い方は対象外。値段や発売日のような事実そのものは著作物になりにくい'],
  ['刑法の業務妨害','アクセスが多すぎて相手のサイトを重くしたり止めたりすると、疑われることがある'],
  ['不正アクセス禁止法','他人のIDとパスワードでログインする、ログインの仕組みをすり抜ける、は違反'],
  ['個人情報保護法','人の名前・連絡先などを集めて使う時は注意が必要'],
  ['利用規約(契約)','規約で禁止されているのに続けると、アカウント停止や損害賠償を求められることがある。サイトによっては、robots.txtで許されていても規約で複製を禁止していることがある']]],
 ['p','2010年には、岡崎市立中央図書館のサイトから、1秒に1回くらいの間隔で新しい本の情報を自動で取っていた人が、サイトが見づらくなったことで業務妨害の疑いで逮捕される事件がありました(のちに起訴猶予)。図書館側のシステムに不具合があったことが後で分かったのですが、**相手のサーバーは思ったより弱いことがある** という大事な教訓になっています。'],
 ['tip','この道場の考え方は「**個人で使う分析だけに使う・再配布しない・相手に負担をかけない・断られたら止める**」です。商品の新着チェックの決まりも同じ考え方でできています。'],

 ['h','やってはいけないこと(と、その理由)'],
 ['table',[['やってはいけないこと','理由'],
  ['画像認証(CAPTCHA)をすり抜ける','「人だけ通して」という相手の意思をわざと破ることになる'],
  ['ブロックされたのに、IPアドレスや名乗り(User-Agent)を変えて続ける','「来ないで」と言われたのに続けるのは、業務妨害や規約違反を疑われる'],
  ['他人のアカウントでログインする','不正アクセス禁止法の違反になる'],
  ['取った文章・画像を、そのまま自分のサイトやSNSに載せる・売る','著作権の問題になりうる'],
  ['規約で禁止されているサイトを「バレないように」見張る','規約違反。見つからなくても、してはいけない'],
  ['規約で自動アクセスを禁止しているフリマを見張る','フリマの相場は、手で書き写して記録する']]],
 ['warn','「どうやったらブロックされないか」は考えない、が鉄則です。ブロックは「来ないで」という意思表示なので、そこで止めるのが正解です。'],

 ['h','よくあるまちがい'],
 ['list',['`time.sleep()` を入れわすれる → `polite_get` のような関数を作って、必ずそれを通す','403 を「たまたま」と思ってやり直す → 403・429 はやり直さない。止める','robots.txt だけ見て規約を見ない → 両方見る。規約で禁止なら見張らない']],

 ['h','やってみよう'],
 ['list',['robots.txt のコードで、`/secret/` が「来ないで」になるのを確かめる','`polite_get` のコードを動かし、403 で止まるのを確かめる','実践課題2(robots.txt)と実践課題17(429・403で止まる)をやる']],
 ['task',[2,17]],

 ['h','まとめ'],
 ['list',['見張る前に robots.txt・利用規約・公式APIの3つを確かめる','間隔をあける(Crawl-delay 以上)。1本ずつ順番に','403・429 は「やめて」の合図。やり直さず止める','取った物は自分の分析だけに使い、そのまま公開・販売しない','すり抜けの工夫はしない。止めるのが正解']],
 ['src',[['robots.txt の決まり(RFC 9309・英語)','https://www.rfc-editor.org/rfc/rfc9309'],['Python urllib.robotparser','https://docs.python.org/ja/3/library/urllib.robotparser.html'],['文化庁 AIと著作権','https://www.bunka.go.jp/seisaku/chosakuken/aiandcopyright.html'],['総務省 不正アクセス禁止法','https://www.soumu.go.jp/main_sosiki/cybersecurity/kokumin/basic/legal/09/'],['岡崎市立中央図書館事件の報道','https://internet.watch.impress.co.jp/docs/news/388862.html']]]
]},

{ id:'http', t:'Webのしくみ(HTTP)', s:'アドレスの読み方・頼み方・返事の番号・ヘッダー', b:[
 ['h','この章でできるようになること'],
 ['list',['アドレス(URL)を「決まり・サイト・場所・条件」に分けて読める','GET と POST のちがいが分かる','返事の番号(ステータスコード)を見て、次にどうするか決められる','ヘッダー(返事に付いてくる情報)を見られる']],
 ['p','ブラウザでページを開く時、裏では「このページください」(**リクエスト**=お願い)と「はいどうぞ」(**レスポンス**=返事)のやりとりをしています。この決まりを **HTTP** といいます。スクレイピングは、ブラウザの代わりにプログラムがこのやりとりをすることです。'],

 ['h','アドレス(URL)の読み方'],
 ['code', String.raw`http://127.0.0.1:8765/api/items?page=2&sort=new
└┬─┘   └─────┬──────┘└───┬────┘ └──────┬──────┘
決まり     サイト          場所        おまけの条件(クエリ)`],
 ['p','Pythonの `urllib.parse` を使うと、アドレスを部品に分けられます。'],
 ['code', String.raw`from urllib.parse import urlparse, parse_qs, urlencode

u = urlparse("http://127.0.0.1:8765/api/items?page=2&sort=new")
print("決まり  :", u.scheme)
print("サイト  :", u.netloc)
print("場所    :", u.path)
print("条件    :", u.query)
print("条件を辞書に:", parse_qs(u.query))
print("組み立て:", urlencode({"q": "缶バッジ", "page": 2}))`],
 ['code', String.raw`決まり  : http
サイト  : 127.0.0.1:8765
場所    : /api/items
条件    : page=2&sort=new
条件を辞書に: {'page': ['2'], 'sort': ['new']}
組み立て: q=%E7%BC%B6%E3%83%90%E3%83%83%E3%82%B8&page=2`],
 ['list',['`?` から後ろは「条件」。`&` で区切って何個も付けられる','`page=2` を `page=3` に変えると次のページ、のようになっていることが多い','日本語は `%E7%BC%B6...` のような形に変えて送られる(これを **URLエンコード** という)。`urlencode` や requests が自動でやってくれる','robots.txt で「この条件は付けないで」と言われていることもある(例: `?sort=`)。その時は付けない']],

 ['h','頼み方(メソッド)'],
 ['table',[['名前','意味','例'],['GET','ください(見るだけ)','ページを開く・検索する。スクレイピングはほぼこれ'],['POST','これを送ります','ログイン・フォームの送信']]],
 ['p','練習サイトのログインにまちがったパスワードを POST すると、こうなります(ログインは「ログイン」の章でくわしくやります)。'],
 ['code', String.raw`POST 401`],

 ['h','返事の番号(ステータスコード)'],
 ['code', String.raw`import time
import requests

base = "http://127.0.0.1:8765"
for path in ["/shop/page1.html", "/shop/nai.html", "/status/403", "/status/500"]:
    r = requests.get(base + path, timeout=10)
    print(r.status_code, r.reason, path)
    time.sleep(2)`],
 ['code', String.raw`200 OK /shop/page1.html
404 File not found /shop/nai.html
403 Forbidden /status/403
500 Internal Server Error /status/500`],
 ['p','`r.reason` は番号の短い説明です。番号ごとに、プログラムがどうするかを決めておきます。'],
 ['table',[['番号','意味','プログラムはどうする？'],
  ['200','成功','読む'],
  ['301 / 302','引っ越しました(別の場所へ)','requestsは自動でついて行く'],
  ['304','前と変わっていません','前に取った物を使う'],
  ['400','頼み方がおかしい','自分のコードを見直す'],
  ['401','ログインやカギが必要','「ログイン」「公式API」の章へ'],
  ['403','断ります','**すぐやめる**'],
  ['404','ありません','アドレスを確かめる。消えた商品のことも'],
  ['429','来すぎです','**すぐやめる**。次から間隔を長くする'],
  ['500','サーバーの中で問題','時間をおいて1〜2回だけやり直す'],
  ['502 / 503 / 504','混んでいる・一時的に止まっている','時間をおいて1〜2回だけやり直す']]],
 ['tip','覚え方: **2で始まる=成功、3=引っ越し、4=こっちが悪い(または断られた)、5=相手が悪い。**'],

 ['h','引っ越し(リダイレクト)を見る'],
 ['p','練習サイトの `/mypage.html` は、ログインしていないとログインページへ引っ越しさせます。'],
 ['code', String.raw`import requests

r = requests.get("http://127.0.0.1:8765/mypage.html", timeout=10)
print("最後の番号:", r.status_code)
print("最後の場所:", r.url)
for old in r.history:
    print("とちゅう  :", old.status_code, old.url, "→", old.headers["Location"])`],
 ['code', String.raw`最後の番号: 200
最後の場所: http://127.0.0.1:8765/login.html
とちゅう  : 302 http://127.0.0.1:8765/mypage.html → /login.html`],
 ['p','最後は 200(成功)ですが、取れたのはマイページではなくログインページです。**「200だから欲しいページが取れた」とは限らない** ので、`r.url` も見るくせを付けましょう。'],

 ['h','ヘッダー(手紙の封筒に書くこと)'],
 ['code', String.raw`import requests

r = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10)
print("Content-Type :", r.headers["Content-Type"])
print("Content-Length:", r.headers["Content-Length"])
print("Server       :", r.headers.get("Server"))
print("自分の名乗り :", r.request.headers["User-Agent"])`],
 ['code', String.raw`Content-Type : text/html; charset=utf-8
Content-Length: 1580
Server       : SimpleHTTP/0.6 Python/3.10.6
自分の名乗り : python-requests/2.32.5`],
 ['list',['**Content-Type**: 中身の種類と文字の種類。`charset=utf-8` なら UTF-8 の文字','**Content-Length**: 中身の大きさ(バイト数)','**User-Agent**: 「だれが来たか」の名乗り。何もしないと `python-requests/…` と正直に名乗る','**Retry-After**: 429や503の時に「何秒後に来て」と書いてあることがある','**Cookie**: ログインしている印など']],

 ['h','よくあるまちがい'],
 ['table',[['まちがい','どうなる','こうする'],
  ['200 なら成功と思いこむ','ログインページなど別のページを読んでしまう','`r.url` も確かめる'],
  ['403・429 をやり直す','相手をもっと怒らせる','やり直さず止める'],
  ['500 を何十回もやり直す','こわれかけのサーバーにとどめをさす','やり直すのは1〜2回、間をあけて'],
  ['条件の日本語を自分で `%E7…` に直す','まちがえやすい','`urlencode` か requests の `params` に任せる']]],

 ['h','やってみよう'],
 ['list',['ブラウザで `http://127.0.0.1:8765/api/items?page=2` を開き、`page=` の数字を 3 や 9 や abc に変えて、返事のちがいを見る','返事の番号のコードに `/api/flaky.json` を足して何回か動かし、200 と 503 がまざるのを見る','実践課題1をやる']],
 ['task',[1]],

 ['h','まとめ'],
 ['list',['HTTP = お願い(リクエスト)と返事(レスポンス)のやりとり','アドレスは 決まり・サイト・場所・条件(? の後ろ) に分けて読む','2=成功 3=引っ越し 4=こっちの問題 5=相手の問題。403・429は止まる','200でも `r.url` を見て、欲しいページか確かめる']],
 ['src',[['MDN HTTPレスポンスステータスコード','https://developer.mozilla.org/ja/docs/Web/HTTP/Status'],['Python urllib.parse','https://docs.python.org/ja/3/library/urllib.parse.html']]]
]},

{ id:'html', t:'HTMLの読み方とF12', s:'タグ・class・id・属性・親子、開発者ツールの使い方', b:[
 ['h','この章でできるようになること'],
 ['list',['HTMLの「タグ・class・id・属性・文字」を見分けられる','入れ子(親子)の形を読んで、「商品カード1枚」の範囲が分かる','F12(開発者ツール)で、ほしい所のHTMLを見つけられる','「ソースを表示」とF12の画面のちがいが分かる']],
 ['p','Webページの中身は **HTML** という形の文字で書かれています。スクレイピングは、HTMLの中から「ほしい部分の目印」を見つける作業です。この章と次の「CSSセレクタ」の章が、道場でいちばん大事な所です。'],

 ['h','HTMLの形'],
 ['p','練習サイトの商品一覧(`/shop/page1.html`)の、商品1つ分はこうなっています。'],
 ['code', String.raw`<div class="item" data-id="101" data-category="ぬいぐるみ">
  <a class="name" href="/shop/item101.html">ねこまる ぬいぐるみ(Lサイズ)</a>
  <span class="price">¥3,800</span>
  <span class="stock in">在庫あり</span><span class="badge new">NEW</span>
</div>`],
 ['table',[['部品','この例では','意味'],
  ['タグ','`div` `a` `span`','入れ物の種類。`<div>` で始まり `</div>` で終わる。`a` はリンク'],
  ['class','`item` `name` `price`','目印。同じclassを何個にも付けられる。スペース区切りで2つ以上付けられる(`stock in` は stock と in の2つ)'],
  ['id','(この例には無い。`<div id="items">` が外側にある)','ページに1つだけの目印'],
  ['属性','`href` `data-id` `data-category`','おまけの情報。`href` はリンク先。`data-` で始まるのはデータ用の目印'],
  ['文字','`ねこまる ぬいぐるみ(Lサイズ)`','タグにはさまれた中身']]],

 ['h','入れ子(親子)の形'],
 ['code', String.raw`div#items                    ← いちばん外の入れ物(親)
 ├ div.item  (101)           ← 商品カード1枚目(子)
 │  ├ a.name    ねこまる ぬいぐるみ(Lサイズ)   ← 孫
 │  ├ span.price ¥3,800
 │  └ span.stock in  在庫あり
 ├ div.item  (102)           ← 商品カード2枚目
 └ …`],
 ['p','`div.item` の中に `a.name` が入っている、のように **入れ子** になっています。「商品カード1枚ずつ」を見つけてから、その中の名前・値段を取るのが基本の形です。こうすると、名前と値段の組み合わせがずれません。'],

 ['h','プログラムでHTMLをのぞいてみる'],
 ['p','プログラムが受け取るのは、この「HTMLの文字」そのものです。本当にそうなっているか見てみましょう。'],
 ['code', String.raw`import requests

r = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10)
html = r.text
start = html.find('<div class="item"')
print(html[start:start + 260])`],
 ['code', String.raw`<div class="item" data-id="101" data-category="ぬいぐるみ">
  <a class="name" href="/shop/item101.html">ねこまる ぬいぐるみ(Lサイズ)</a>
  <span class="price">¥3,800</span>
  <span class="stock in">在庫あり</span><span class="badge new">NEW</span>
</div>
<div class="item" data-id=`],
 ['list',['`r.text`: 受け取ったHTMLの文字全部','`html.find(...)`: その文字が何文字目にあるか','`html[start:start + 260]`: そこから260文字だけ切り取る']],
 ['p','目印の数を数えることもできます。'],
 ['code', String.raw`import requests

html = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10).text
print("商品カード :", html.count('class="item"'))
print("在庫あり   :", html.count('class="stock in"'))
print("売り切れ   :", html.count('class="stock out"'))
print("NEW        :", html.count('class="badge new"'))`],
 ['code', String.raw`商品カード : 4
在庫あり   : 3
売り切れ   : 1
NEW        : 2`],
 ['tip','文字で数えるのは「目印が本当にあるか」の確認に便利です。ただし、取り出すのは次の章からの **CSSセレクタ** と **BeautifulSoup** を使う方が、ずっと正確です。'],

 ['h','F12(開発者ツール)の使い方'],
 ['list',['ブラウザで練習サイトの商品一覧を開いて **F12** を押す(右か下に画面が出る)','左上の矢印のボタン(または **Ctrl+Shift+C**)を押してから、ページの商品名をクリック','その部分のHTMLが青く光る。タグ・class・idを読む','青い所の少し上を見て、商品カード(`div.item`)の始まりを見つける','青い所を右クリック →「コピー」→「セレクターをコピー」で、目印の書き方をコピーできる(長すぎる時は自分で短くする)']],

 ['h','「ソースを表示」とF12はちがう'],
 ['p','「ページのソースを表示」(**Ctrl+U**)は、**最初に届いたHTML**。F12の「要素」は、**JavaScript(ページの中で動くプログラム)が動いた後** のHTMLです。requests が受け取るのは前の方です。'],
 ['code', String.raw`import requests

html = requests.get("http://127.0.0.1:8765/js_page.html", timeout=10).text
print("「ねこまる」が入っている？", "ねこまる" in html)
s = html.find('<div id="app">')
print(html[s:s + 28])`],
 ['code', String.raw`「ねこまる」が入っている？ False
<div id="app">読み込み中...</div>`],
 ['p','ブラウザで開くと商品が並んで見えるのに、プログラムには「読み込み中...」しか届いていません。こういうページは、裏で読み込んでいるデータ(「隠れたJSON」の章)か、ブラウザごと動かす方法(「Playwright」の章)で取ります。'],

 ['h','よい目印・わるい目印'],
 ['table',[['よい','わるい'],
  ['`.item .name`(意味のある名前)','`div > div:nth-child(3) > span`(位置だけ。並びが変わると壊れる)'],
  ['`[data-id]`(データ用の目印)','`.css-1x2y3z`(自動で作られた意味のない名前。すぐ変わる)']]],

 ['h','よくあるまちがい'],
 ['list',['F12で見えるのにプログラムで取れない → JavaScriptで後から出ている。Ctrl+U のソースにあるか確かめる','`class="stock in"` を1つの名前だと思う → スペースで区切られた2つの名前','ページ全体から値段を集めて、名前と別々に並べる → 数がずれることがある。カード1枚ずつ取る']],

 ['h','やってみよう'],
 ['list',['練習サイトの商品一覧でF12を押し、「売り切れ」の商品カードのHTMLを見つける。class は何と付いているか','商品の詳しいページ(`/shop/item101.html`)でF12を押し、発売日がどのタグ・どのclassに入っているか探す','`/js_page.html` で Ctrl+U と F12 の両方を見て、ちがいを確かめる']],

 ['h','まとめ'],
 ['list',['HTMLは タグ・class・id・属性・文字 でできている','入れ子になっているので「カード1枚 → その中」の順に見る','F12の矢印ボタンで、ほしい所のHTMLがすぐ見つかる','requests が受け取るのは Ctrl+U のHTML。F12とちがう時はJavaScriptのページ','意味のある名前や `data-` の目印を選ぶと壊れにくい']],
 ['src',[['MDN HTMLの基本','https://developer.mozilla.org/ja/docs/Learn/Getting_started_with_the_web/HTML_basics'],['Microsoft Edge 開発者ツール','https://learn.microsoft.com/ja-jp/microsoft-edge/devtools-guide-chromium/overview']]]
]},

{ id:'css', t:'CSSセレクタ(目印の書き方)', s:'.class #id [属性] 親 子 の組み合わせで、ほしい所を指さす', b:[
 ['h','この章でできるようになること'],
 ['list',['class・id・属性・親子を使ったセレクタを書ける','「カードを選ぶ → その中で探す」の2段の取り方ができる','セレクタで取れない時に、原因を順番に調べられる','文字(「発売日」など)を手がかりに探す方法が分かる']],
 ['p','CSSセレクタは「HTMLのどこを取るか」を書く言葉です。BeautifulSoupでもPlaywrightでも同じ書き方が使えるので、これを覚えるのがいちばん効きます。この章のコードでは、次の「BeautifulSoup」の章の道具を少し先取りして使います。`soup.select("セレクタ")` で「当てはまる物を全部」取る、とだけ覚えておけば大丈夫です。'],

 ['h','セレクタの書き方一覧'],
 ['table',[['書き方','意味','例'],
  ['`a`','そのタグ全部','`a` → リンク全部'],
  ['`.price`','classが price','`<span class="price">`'],
  ['`#items`','idが items','`<div id="items">`'],
  ['`div.item`','divで、classが item','タグとclassを両方指定'],
  ['`.stock.out`','classに stock と out の両方','間にスペースを入れない'],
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

 ['h','練習サイトで試す'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

html = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10).text
soup = BeautifulSoup(html, "html.parser")

def show(sel):
    found = soup.select(sel)
    print(f"{sel}  → {len(found)}個:", [x.get_text(strip=True) for x in found])

show(".price")
show(".stock.out")
show('[data-id="102"] .name')
show('a[href^="/shop/item"]')
show(".item:nth-of-type(2) .name")
show("#items > .item .badge")
show(".pager a.next")`],
 ['code', String.raw`.price  → 4個: ['¥3,800', '¥550', '非売品', '¥1,650']
.stock.out  → 1個: ['売り切れ']
[data-id="102"] .name  → 1個: ['星くずアイドル 缶バッジ(全8種)']
a[href^="/shop/item"]  → 4個: ['ねこまる ぬいぐるみ(Lサイズ)', '星くずアイドル 缶バッジ(全8種)', '劇場版 ほしぞら列車 入場者特典 色紙', 'ねこまる アクリルスタンド(冬)']
.item:nth-of-type(2) .name  → 1個: ['星くずアイドル 缶バッジ(全8種)']
#items > .item .badge  → 2個: ['NEW', 'NEW']
.pager a.next  → 1個: ['次へ']`],
 ['list',['`show` は「セレクタを入れると、見つかった数と中身の文字を出す」自分用の関数','`get_text(strip=True)`: タグの中の文字を、前後の空白なしで取り出す','`#items > .item .badge`: id が items のすぐ下の .item の、中のどこかにある .badge']],
 ['tip','セレクタの中に `"` を使う時は、Pythonの文字の外側を `\x27`(シングルクォート)にします。`show(\x27[data-id="102"] .name\x27)` のようにです。'],

 ['h','基本の形: カードを選ぶ → その中で探す'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

html = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10).text
soup = BeautifulSoup(html, "html.parser")

for card in soup.select("div.item"):
    name = card.select_one(".name").get_text(strip=True)
    price = card.select_one(".price").get_text(strip=True)
    new = "NEW" if card.select_one(".badge.new") else ""
    print(card["data-id"], name, price, new)`],
 ['code', String.raw`101 ねこまる ぬいぐるみ(Lサイズ) ¥3,800 NEW
102 星くずアイドル 缶バッジ(全8種) ¥550 NEW
103 劇場版 ほしぞら列車 入場者特典 色紙 非売品
104 ねこまる アクリルスタンド(冬) ¥1,650`],
 ['list',['`soup.select("div.item")`: カードを全部','`card.select_one(".name")`: **そのカードの中だけ** で最初の1個','`card["data-id"]`: カードの属性 data-id の値','NEW の無いカードでは `select_one` が None(なし)になるので、`if` で分ける']],
 ['tip','迷ったら「**カードを選ぶ → その中で探す**」の2段にすると、名前と値段がずれません。'],

 ['h','文字を手がかりに探す'],
 ['p','詳しいページの表(`/shop/item101.html`)のように、「発売日」という見出しのとなりに値がある時は、文字で探す方が壊れにくいです。'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

html = requests.get("http://127.0.0.1:8765/shop/item101.html", timeout=10).text
soup = BeautifulSoup(html, "html.parser")
th = soup.find("th", string="発売日")
print(th.find_next_sibling("td").get_text())
print(soup.select_one("tr:nth-of-type(3) td").get_text())`],
 ['code', String.raw`2026-12-20
2026-12-20`],
 ['p','どちらも同じ値が取れましたが、2行目の「3番目の行」という書き方は、表の行が1つ増えると別の値を取ってしまいます。1行目の「発売日 と書いてある見出しのとなり」の方が安心です。Playwrightなら `page.get_by_text("発売日")` が同じ考え方です。'],

 ['h','よくあるまちがいと直し方'],
 ['p','まちがったセレクタは、エラーにならずに **0個(空っぽ)** になります。'],
 ['code', String.raw`# soup は上の「練習サイトで試す」のコードと同じ物を使う
print(soup.select(".Price"))        # 大文字小文字がちがう
print(soup.select("price"))         # . をわすれた(タグ名 price を探してしまう)
print(soup.select(".stock .in"))    # スペースを入れた(「中にある」の意味になる)
print(len(soup.select(".stock.in")))`],
 ['code', String.raw`[]
[]
[]
3`],
 ['list',['F12の「要素」で、本当にそのclassが付いているか確かめる(1文字ちがい・大文字小文字)','`.stock.in`(両方を持つ)と `.stock .in`(中にある)はスペース1つで別物','F12で見えるのにプログラムで取れない → JavaScriptで出しているページ(「Playwright」の章)','classの名前が `sc-a1b2c3` のようなら、毎回変わるかもしれない。`data-` で始まる属性や、文字で探す方法を考える']],

 ['h','やってみよう'],
 ['list',['`show()` のコードに、`.stock.in` と `[data-category="アクスタ"] .price` を足して動かしてみる','`show(".item:not(:has(.stock.out)) .name")` を足すと、売り切れではない商品の名前が3つ出るか確かめる','セレクタ練習場で、問題を5問以上解いてみる']],
 ['sel'],

 ['h','まとめ'],
 ['list',['`.` はclass、`#` はid、`[ ]` は属性、スペースは「中にある」、`>` は「すぐ下」','カードを選んでから、その中を `select_one` で探す','まちがったセレクタはエラーではなく「0個」になる。F12で目印を見直す','位置(何番目)より、意味のある名前・`data-`・見出しの文字を手がかりにする']],
 ['src',[['MDN CSSセレクター','https://developer.mozilla.org/ja/docs/Web/CSS/CSS_selectors'],['Beautiful Soup 公式(英語)','https://www.crummy.com/software/BeautifulSoup/bs4/doc/']]]
]},

{ id:'requests', t:'requestsでページを取る', s:'get・timeout・status_code・params・Session・止まる仕組み', b:[
 ['h','この章でできるようになること'],
 ['list',['`requests.get()` でページやJSONを取り、中身を見られる','`timeout` を付けて、固まらないプログラムにできる','`params` で条件を付け、`raise_for_status()` でエラーに気づける','Session と `time.sleep` で、間隔をあけて何ページも取れる']],
 ['p','`requests` は、Pythonでページを取ってくるための道具です。このPCには入っています(入っていない時は `pip install requests`)。これまでの章でも何度も使ってきましたが、この章で1つずつきちんと見ていきます。'],

 ['h','いちばん小さい形'],
 ['code', String.raw`import requests

r = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10)
print(r.status_code)
print(r.encoding)
print(len(r.text), "文字")
print(r.text[:60])`],
 ['code', String.raw`200
utf-8
1285 文字
<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8`],
 ['list',['`requests.get(アドレス, timeout=10)`: 「ください」と頼む。返事が `r` に入る','`r.status_code`: 返事の番号。200 は成功','`r.encoding`: 文字の種類。文字化けしたらここを直す(「文字化け」の章)','`r.text`: 中身を文字として。`[:60]` で最初の60文字だけ']],
 ['table',[['書き方','意味'],
  ['`timeout=10`','10秒待って返事がなければあきらめる。**必ず付ける**(付けないと永遠に待つことがある)'],
  ['`r.status_code`','返事の番号'],
  ['`r.ok`','番号が400より小さければ True'],
  ['`r.text`','中身を文字として'],
  ['`r.content`','中身をそのまま(画像・XMLなど)'],
  ['`r.json()`','中身がJSONの時、Pythonの辞書にする'],
  ['`r.url`','最後にたどり着いたアドレス(引っ越し後)'],
  ['`r.headers`','返事のヘッダー'],
  ['`r.raise_for_status()`','4xx・5xxならエラーにして止める']]],

 ['h','条件(params)を付けて、JSONを受け取る'],
 ['p','`?page=2` のような条件は、自分で文字をつなげず `params` に辞書で渡します。日本語も自動で変換してくれます。'],
 ['code', String.raw`import requests

r = requests.get("http://127.0.0.1:8765/api/items", params={"page": 2}, timeout=10)
print(r.url)
data = r.json()
print("ページ:", data["page"], "/", data["pages"], " 次:", data["next"])
for it in data["items"]:
    print(it["id"], it["name"], it["price"])`],
 ['code', String.raw`http://127.0.0.1:8765/api/items?page=2
ページ: 2 / 3  次: /api/items?page=3
105 星くずアイドル ライブTシャツ 4500
106 ほしぞら列車 × カフェ コースター 0
107 ねこまる くじ 第2弾(1回) 850
108 イベント限定 アクリルスタンド 2200`],
 ['p','`r.json()` で、JSONがPythonの辞書とリストになります(「Python超入門2 リストと辞書」の章の形です)。おかしな条件を送ると、練習サイトはこう返します。'],
 ['code', String.raw`400 {'error': 'page は数字にしてください(例: /api/items?page=1)'}
404 {'error': 'そのページはありません(1〜3 ページです)'}`],

 ['h','timeout で固まらない'],
 ['p','練習サイトの `/api/slow.json` は、返事に5秒かかります。2秒しか待たないようにすると、こうなります。'],
 ['code', String.raw`import requests

try:
    r = requests.get("http://127.0.0.1:8765/api/slow.json", timeout=2)
    print(r.json())
except requests.exceptions.Timeout:
    print("2秒待っても返事がないので、あきらめました")`],
 ['code', String.raw`2秒待っても返事がないので、あきらめました`],
 ['p','`try:` の中でエラーが起きると、`except` の所に飛びます。見張りツールは自動で動かすので、1か所で固まると次の回も動かなくなります。**timeout は必ず付ける** と覚えてください。'],

 ['h','raise_for_status でエラーに気づく'],
 ['code', String.raw`import requests

r = requests.get("http://127.0.0.1:8765/shop/nai.html", timeout=10)
try:
    r.raise_for_status()
    print("成功")
except requests.exceptions.HTTPError as e:
    print("エラー:", e)`],
 ['code', String.raw`エラー: 404 Client Error: File not found for url: http://127.0.0.1:8765/shop/nai.html`],
 ['p','requests は 404 や 500 でも「エラー」にはせず、ふつうに返事を返します。`raise_for_status()` を書いておくと、失敗した時にちゃんと止まってくれます。'],

 ['h','名乗り(User-Agent)と Session'],
 ['p','何ページも取る時は `Session`(つながりを使い回す入れ物)を使います。名乗りやクッキーを覚えたままにでき、少し速くなります。'],
 ['code', String.raw`import time
import requests

s = requests.Session()
s.headers["User-Agent"] = "RenshuBot/1.0 (personal practice)"

for n in [1, 2, 3]:
    url = f"http://127.0.0.1:8765/shop/page{n}.html"
    r = s.get(url, timeout=10)
    if r.status_code in (403, 429):
        print("断られたので止めます:", r.status_code)
        break
    r.raise_for_status()
    print(n, "ページ目:", r.status_code, len(r.text), "文字")
    time.sleep(2)   # robots.txt の Crawl-delay: 2 を守る
print("名乗り:", r.request.headers["User-Agent"])`],
 ['code', String.raw`1 ページ目: 200 1285 文字
2 ページ目: 200 1329 文字
3 ページ目: 200 1047 文字
名乗り: RenshuBot/1.0 (personal practice)`],
 ['list',['403・429 なら `break` で、くり返しをすぐ終える','`time.sleep(2)`: 2秒待ってから次へ。練習サイトの Crawl-delay に合わせている','名乗りは正直に。自分の道具だと分かる名前にする']],
 ['warn','User-Agent はブラウザのふりをしてブロックをすり抜けるためのものではありません。ブロックされたら名乗りを変えずに止める、が決まりです(「決まりと法律」の章)。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['プログラムが止まったまま動かない','timeout を付けていない','`timeout=10` を必ず付ける'],
  ['`requests.exceptions.JSONDecodeError: Expecting value`','HTMLのページに `r.json()` を使った','JSONのアドレスか確かめる。HTMLなら `r.text`'],
  ['`ConnectionError`','練習サイトが動いていない・アドレスのまちがい','練習サイトを動かす。`127.0.0.1:8765` を確かめる'],
  ['404 なのに先へ進んでしまう','番号を見ていない','`raise_for_status()` か `status_code` を見る'],
  ['アクセスの記録が一気に何十行も出る','`time.sleep` を入れわすれた','くり返しの中に必ず sleep を入れる']]],

 ['h','やってみよう'],
 ['list',['params のコードで page を 1 と 3 に変えて、`next` が最後に None になるのを確かめる','Session のコードを動かしながら、練習サイトの黒い画面の記録が2秒おきに増えるのを見る','実践課題1と実践課題16(返事が遅い所で固まらない)をやる']],
 ['task',[1,16]],

 ['h','まとめ'],
 ['list',['`requests.get(アドレス, timeout=10)` が基本。timeout は必ず','条件は `params={...}`、JSONは `r.json()` で辞書にする','`raise_for_status()` で失敗に気づく。403・429 は止まる','何ページも取る時は Session と `time.sleep`、名乗りは正直に']],
 ['src',[['requests 公式(英語)','https://requests.readthedocs.io/en/latest/']]]
]}

]);
