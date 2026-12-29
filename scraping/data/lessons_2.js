// 新しい章: 公式APIとAPIキー(api)/ Excelに出す(excel)/ 画像やファイルを保存する(files)
window.LESSONS = (window.LESSONS || []).concat([

{ id:'api', t:'公式APIとAPIキー', s:'いちばん行儀がよい取り方。カギは合言葉と同じ扱い', after:'json', b:[
 ['h','この章でできるようになること'],
 ['list',['スクレイピングの前に「公式API」を探す理由が分かる','JSONのページ送り(`next` をたどる)を、最大ページ数つきで書ける','APIキー(使うための合言葉)をヘッダー `X-API-Key` で送れる','APIキーを `.env` に置き、コードに書かない・人に見せない','401・403・429 の時に止まるコードが書ける']],
 ['p','**API**(エーピーアイ)は、サイトが「機械はここから取ってね」と用意してくれた入り口です。返事はたいていJSONなので、HTMLを読むより簡単で、見た目が変わっても壊れません。使い方と回数の決まりも書いてあるので、**いちばん行儀がよい取り方** です。「サイト名 API」「developers」「開発者向け」で探し、見つかったら **使い方と回数の決まり** を先に読みます。'],

 ['h','ページ送りのあるAPI'],
 ['p','たくさんのデータは、何ページかに分けて返ってきます。練習サイトの `/api/items?page=1` の返事はこうです(一部)。'],
 ['code', String.raw`{"page": 1, "pages": 3, "count": 11,
 "items": [{"id": 101, "name": "ねこまる ぬいぐるみ(Lサイズ)", "price": 3800}, ...],
 "next": "/api/items?page=2"}`],
 ['p','`next` が次のページのアドレスです。最後のページでは `null`(Pythonでは `None`)になります。これをたどって全部取ります。'],
 ['code', String.raw`import time
import requests

BASE = "http://127.0.0.1:8765"
MAX_PAGES = 10          # 多くてもここまで(終わらない事故を防ぐ)

url = BASE + "/api/items?page=1"
all_items = []
for i in range(MAX_PAGES):
    r = requests.get(url, timeout=10)
    if r.status_code != 200:
        print("止まります:", r.status_code)
        break
    data = r.json()
    print(data["page"], "ページ目:", len(data["items"]), "件")
    all_items.extend(data["items"])
    if data["next"] is None:        # 最後のページ
        break
    url = BASE + data["next"]
    time.sleep(2)                   # Crawl-delay の2秒
print("合計", len(all_items), "件")`],
 ['code', String.raw`1 ページ目: 4 件
2 ページ目: 4 件
3 ページ目: 3 件
合計 11 件`],
 ['list',['`range(MAX_PAGES)` … next をたどるだけだと、相手の不具合で永久に続くことがある。上限を決めておく','`all_items.extend(...)` … リストの中身をまとめて後ろに足す','`time.sleep(2)` … APIでも間隔はあける。「1分に60回まで」などと書いてあれば、それを守る']],

 ['h','APIキーをヘッダーで送る'],
 ['p','多くの公式APIは、使う人ごとに **APIキー**(長い合言葉)を発行します。キーなしで `/api/secure/items.json` に行くと **401** と `{"error": "APIキーがありません"}` が返ります。キーは説明に書いてある場所で送ります。練習サイトはヘッダー `X-API-Key`、練習用のキーは `renshu-key-123` です。'],
 ['code', String.raw`import requests

headers = {"X-API-Key": "renshu-key-123"}
r = requests.get("http://127.0.0.1:8765/api/secure/items.json",
                 headers=headers, timeout=10)
print(r.status_code)
data = r.json()
print(data["count"], "件", data["items"][0]["name"])`],
 ['code', String.raw`200
11 件 ねこまる ぬいぐるみ(Lサイズ)`],

 ['h','キーはコードの外(.env)に置く'],
 ['p','キーをコードに書くと、コードを見せた時・GitHubに上げた時に一緒に出ていき、知った人が **あなたのふりをして** 使えてしまいます。そこで `.env` という別のファイルに置きます。'],
 ['list',['`renshu.py` と同じフォルダに、メモ帳で `.env` を作る(保存の時「ファイルの種類」を「すべてのファイル」に)','中身は1行 `RENSHU_API_KEY=renshu-key-123`(`=` の前後にスペースなし)','黒い画面で `pip install python-dotenv` を1回だけ']],
 ['code', String.raw`import os
import requests
from dotenv import load_dotenv

load_dotenv()                          # 同じフォルダの .env を読みこむ
API_KEY = os.getenv("RENSHU_API_KEY")
if not API_KEY:
    print(".env に RENSHU_API_KEY がありません")
    raise SystemExit

def get_api(url):
    r = requests.get(url, headers={"X-API-Key": API_KEY}, timeout=10)
    if r.status_code == 401:
        print("401: カギが無いか、まちがっています。.env を確かめてください")
        return None
    if r.status_code in (403, 429):
        print(r.status_code, ": 断られました。今日はここで止まります")
        return None
    r.raise_for_status()               # それ以外の失敗(500など)もここで止める
    return r.json()

data = get_api("http://127.0.0.1:8765/api/secure/items.json")
if data:
    for it in data["items"][:3]:
        print(it["id"], it["name"], f'{it["price"]:,}円')`],
 ['code', String.raw`101 ねこまる ぬいぐるみ(Lサイズ) 3,800円
102 星くずアイドル 缶バッジ(全8種) 550円
103 劇場版 ほしぞら列車 入場者特典 色紙 0円`],
 ['table',[['番号','意味','すること'],
  ['401','だれか分からない(キーが無い・ちがう)','キーを確かめる。何度もためさない'],
  ['403','あなたには見せない','止まる。決まりを読み直す'],
  ['429','速すぎる・回数の上限','止まる。次の回にまわす']]],
 ['warn','GitHubに上げるフォルダでは、`.gitignore` に `.env` と1行書いて上げないようにします。一度上げたキーは消しても記録に残るので、発行元で **作り直す** しかありません。キーを何個も作って上限をこえる・他人のキーを使う、は規約違反です。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['ずっと401','ヘッダーの名前ちがい/キーの前後に空白','説明の通りの名前にする。.env の空白を消す'],
  ['`os.getenv` が None','`.env` の場所ちがい/名前が `.env.txt`','エクスプローラーの「表示」で拡張子を見えるようにして確かめる'],
  ['`No module named \x27dotenv\x27`','道具を入れていない','`pip install python-dotenv`'],
  ['終わらない','next だけで止めている','`range(MAX_PAGES)` で上限を付ける']]],

 ['h','やってみよう'],
 ['list',['ページ送りのコードで `MAX_PAGES = 2` にして、8件で止まるのを見る','キーを `renshu-key-999` にして、401「APIキーがちがいます」を見る','`/api/limited.json` を0.5秒おきに3回取り、2回目の 429 で止まるようにする']],
 ['task',[9,17]],

 ['h','まとめ'],
 ['list',['スクレイピングの前に、公式API・RSSが無いか探す','ページ送りは `next` をたどり、`MAX_PAGES` で上限を付ける','キーは説明の通りの場所(練習サイトはヘッダー `X-API-Key`)で送る','キーは `.env` に置き、書かない・見せない・GitHubに上げない','401はキーを確かめる、403・429はその日は止まる']]
]},

{ id:'excel', t:'Excelに出す(openpyxl)', s:'見やすい表で、値段は数字のまま', after:'save', b:[
 ['h','この章でできるようになること'],
 ['list',['openpyxl(Excelのファイルを作る道具)で .xlsx を作れる','見出し行を太字にし、列の幅を決められる','値段を **数字のまま**、日付を **日付のまま** 入れられる','前に作ったファイルに行を足せる','Excelで開いている時の PermissionError に対応できる']],
 ['p','CSVでもExcelで開けますが、列の幅や太字は保存できません。**openpyxl** を使うと、最初から見やすい表を作れ、毎日の記録を1つのファイルにためるのにも向いています。入っていない時は `pip install openpyxl` を1回だけ動かします。'],

 ['h','いちばん小さい例'],
 ['code', String.raw`from openpyxl import Workbook

wb = Workbook()                 # 新しいExcelの本(ブック)
ws = wb.active                  # 最初のシート
ws.title = "商品"
ws.append(["ID", "商品名", "値段"])          # 1行目 = 見出し
ws.append([101, "ねこまる ぬいぐるみ", 3800])
ws.append([102, "星くずアイドル 缶バッジ", 550])
wb.save("test.xlsx")
print("保存しました:", ws.max_row, "行")`],
 ['code', String.raw`保存しました: 3 行`],
 ['list',['`ws.append([...])` … 一番下に1行足す。リストの順に A列・B列・C列に入る','`ws.max_row` … 何行目まで使っているか','`wb.save()` … ここで初めてファイルになる。読む時は `load_workbook("test.xlsx")`']],

 ['h','練習サイトの商品を、見やすい表にする'],
 ['code', String.raw`import datetime
import requests
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill

items = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10).json()["items"]

wb = Workbook()
ws = wb.active
ws.title = "商品"
ws.append(["ID", "商品名", "値段", "在庫", "発売日"])
for it in items:
    release = datetime.date.fromisoformat(it["release"])   # "2026-12-20" → 日付
    ws.append([it["id"], it["name"], it["price"], it["stock"], release])

for cell in ws[1]:                       # 見出し行を太字・色つきに
    cell.font = Font(bold=True)
    cell.fill = PatternFill("solid", fgColor="DDEEFF")
for col, w in zip("ABCDE", [6, 36, 9, 10, 12]):
    ws.column_dimensions[col].width = w  # 列の幅
for row in ws.iter_rows(min_row=2):
    row[2].number_format = "#,##0"       # 3,800 のように見せる(中身は数字)
    row[4].number_format = "yyyy/mm/dd"

ws.freeze_panes = "A2"                   # 見出しを固定
ws.auto_filter.ref = ws.dimensions       # 絞りこみボタン
wb.save("goods.xlsx")
print(len(items), "件を goods.xlsx に保存しました")`],
 ['code', String.raw`11 件を goods.xlsx に保存しました`],
 ['p','goods.xlsx を開いて値段の列を選ぶと、右下に **合計** が出ます。数字のまま入っているしるしです。'],
 ['list',['`ws[1]` … 1行目のマス全部','`column_dimensions["B"].width` … B列の幅(だいたい半角の文字数)','`number_format` … **見え方だけ** を変える。中身は 3800 のまま','`date.fromisoformat()` … 「2026-12-20」という文字を日付にする']],
 ['warn','値段を `"3,800円"` のような **文字のまま** 入れると、合計も並べかえもできません。数字にしてから入れます。日付も文字のままだと「発売日の近い順」に並びません。'],

 ['h','前のファイルに行を足す(毎日の記録)'],
 ['code', String.raw`import os
import datetime
import requests
from openpyxl import Workbook, load_workbook

FILE = "kiroku.xlsx"
if os.path.exists(FILE):
    wb = load_workbook(FILE)          # ある → 開いて続きに足す
    ws = wb["記録"]
else:
    wb = Workbook()                   # 無い → 新しく作って見出しを書く
    ws = wb.active
    ws.title = "記録"
    ws.append(["日時", "ID", "商品名", "値段", "在庫"])

before = ws.max_row
now = datetime.datetime.now().replace(microsecond=0)
items = requests.get("http://127.0.0.1:8765/api/items.json", timeout=10).json()["items"]
for it in items[:3]:                  # 練習なので3件だけ
    ws.append([now, it["id"], it["name"], it["price"], it["stock"]])
    ws.cell(row=ws.max_row, column=1).number_format = "yyyy/mm/dd hh:mm"
wb.save(FILE)
print(before, "行 →", ws.max_row, "行になりました")`],
 ['code', String.raw`(1回目)
1 行 → 4 行になりました
(2回目)
4 行 → 7 行になりました`],
 ['tip','同じIDを2回書きたくない時は、先に `ws.iter_rows(min_row=2, max_col=1, values_only=True)` でA列のIDを集めてセットに入れ、`if item_id in seen: continue` でとばします。'],

 ['h','Excelで開いたままだと保存できない'],
 ['p','Excelで開いている間、そのファイルは「使用中」です。その間に `wb.save()` すると **PermissionError**(書きこむ許可がない)で止まります。'],
 ['code', String.raw`from openpyxl import load_workbook

FILE = "kiroku.xlsx"
wb = load_workbook(FILE)
wb["記録"].append(["テスト"])
try:
    wb.save(FILE)
    print("保存しました")
except PermissionError:
    print(FILE, "を保存できませんでした。Excelで開いていたら閉じてください。")`],
 ['code', String.raw`(Excelで開いている時)
kiroku.xlsx を保存できませんでした。Excelで開いていたら閉じてください。`],
 ['tip','自動で動かすなら、見る時はファイルをコピーしてから開くと、開きっぱなしでも記録が止まりません。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['値段に緑の三角・合計が0','値段を文字で入れた','数字にしてから append'],
  ['`KeyError: \x27Worksheet 記録 does not exist.\x27`','シート名がちがう','`print(wb.sheetnames)` で確かめる'],
  ['前の記録が消えた','毎回 `Workbook()` で作っていた','あれば `load_workbook()`'],
  ['`PermissionError: [Errno 13]`','Excelで開いている','閉じてから動かす']]],

 ['h','やってみよう'],
 ['list',['goods.xlsx を開き、値段の合計が右下に出るか見る','「発売日」で並べかえて、いちばん近い商品を見つける','kiroku.xlsx をExcelで開いたまま動かして、メッセージを見る']],
 ['task',[7]],

 ['h','まとめ'],
 ['list',['`Workbook()` で作り、`ws.append()` で足し、`wb.save()` で保存','見出しは太字、列の幅と `freeze_panes` で見やすく','値段は数字・日付は日付のまま。見え方は `number_format`','続きに足す時は `load_workbook()`','Excelで開いている時は保存できない(PermissionError)']]
]},

{ id:'files', t:'画像やファイルを保存する(マナーつき)', s:'1枚ずつ休む・持っている物は取らない・人に配らない', after:'excel', b:[
 ['h','この章でできるようになること'],
 ['list',['ページの `img` から画像のアドレスを集め、`urljoin` で完全なアドレスにできる','`r.content` を `"wb"` で保存できる','安全なファイル名を作れる','持っている物は取りに行かず、1枚ごとに休める','画像の著作権の考え方が分かる']],
 ['p','画像はHTMLより **大きく、相手の負担が大きい** ので、文字のデータよりもっと控えめに取ります。この章では、練習サイトの `/gallery.html`(自由に保存してよい練習用の画像)を使います。'],

 ['h','img のアドレスを集める'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin

PAGE = "http://127.0.0.1:8765/gallery.html"
soup = BeautifulSoup(requests.get(PAGE, timeout=10).text, "html.parser")
for img in soup.select("ul.gallery img")[:2]:
    print(img.get("src"), "→", urljoin(PAGE, img.get("src")), "|", img.get("alt"))`],
 ['code', String.raw`/images/goods1.png → http://127.0.0.1:8765/images/goods1.png | ねこまる ぬいぐるみ(Lサイズ)
/images/goods2.png → http://127.0.0.1:8765/images/goods2.png | 星くずアイドル 缶バッジ(全8種)`],
 ['p','`src` には `/images/...` や `img/a.png` のような **相対アドレス**(今の場所から見た住所)がよく入っています。`urljoin(今のページ, src)` で完全なアドレスに直します。`"http://..." + src` と自分でつなぐと、`img/a.png` や `../` の時にまちがえます。`alt` は画像の説明文で、商品名が入っていることが多いです。'],

 ['h','1枚保存する: r.content と "wb"'],
 ['code', String.raw`import requests

r = requests.get("http://127.0.0.1:8765/images/goods1.png", timeout=10)
print(r.status_code, r.headers.get("Content-Type"), len(r.content), "バイト")
with open("goods1.png", "wb") as f:   # "wb" = バイトのまま書く
    f.write(r.content)`],
 ['code', String.raw`200 image/png 1019 バイト`],
 ['list',['`r.content` … 中身を **バイト** のまま。画像・PDF・zipはこれ(`r.text` は文字に直した物なので画像が壊れる)','`"wb"` … 書く+バイトのまま。encoding は付けない','`Content-Type` … 相手が「これは何か」を教えてくれる。`image/png` なら画像']],

 ['h','ファイル名の作り方'],
 ['code', String.raw`import os
import re
from urllib.parse import urlparse

def name_from_url(url):
    return os.path.basename(urlparse(url).path)     # アドレスの最後の部分

def safe_name(text):
    text = re.sub(r'[\\/:*?"<>|]', "_", text)       # Windowsで使えない記号を _ に
    return text.strip()[:50]                         # 長すぎる名前は50文字で切る

print(name_from_url("http://127.0.0.1:8765/images/goods1.png?v=2"))
print(safe_name("A/B賞: 色紙?"))`],
 ['code', String.raw`goods1.png
A_B賞_ 色紙_`],
 ['p','別の商品で同じ名前になりそうな時は、`"101_" + 名前` のようにIDを前に付けると重なりません。'],

 ['h','全部保存する(マナーつき)'],
 ['code', String.raw`import os
import time
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse

PAGE = "http://127.0.0.1:8765/gallery.html"
FOLDER = "images"
WAIT = 2                                  # 1枚ごとに休む秒数(Crawl-delay)
MAX_FILES = 20                            # 多くてもここまで

os.makedirs(FOLDER, exist_ok=True)        # フォルダが無ければ作る
r = requests.get(PAGE, timeout=10)
r.raise_for_status()
imgs = BeautifulSoup(r.text, "html.parser").select("ul.gallery img")[:MAX_FILES]
print(len(imgs), "枚見つかりました")

for img in imgs:
    url = urljoin(PAGE, img.get("src"))
    path = os.path.join(FOLDER, os.path.basename(urlparse(url).path))
    if os.path.exists(path):              # もう持っている → 取りに行かない
        print("とばす(もうある):", path)
        continue
    time.sleep(WAIT)                      # 取りに行く前に休む
    res = requests.get(url, timeout=10)
    if res.status_code in (403, 429):
        print(res.status_code, "断られたので止まります")
        break
    if res.status_code != 200 or not res.headers.get("Content-Type", "").startswith("image/"):
        print("とばす(取れない・画像でない):", res.status_code, url)
        continue
    with open(path, "wb") as f:
        f.write(res.content)
    print("保存:", path, len(res.content), "バイト")`],
 ['code', String.raw`(1回目: 2秒ずつ休むので10秒ほど)
5 枚見つかりました
保存: images\goods1.png 1019 バイト
保存: images\goods2.png 1186 バイト
  …(goods5.png まで)
(2回目)
5 枚見つかりました
とばす(もうある): images\goods1.png
  …(全部とばす)`],
 ['list',['`os.path.exists(path)` … 持っている画像は **アクセスそのものをしない**','`time.sleep(WAIT)` … 1枚ずつ休む。何枚も同時に取る(並列)はしない','403・429 は break で全部やめる。404 はその1枚だけとばす','`Content-Type` が画像でなければ保存しない(エラーのページを .png にする事故を防ぐ)']],
 ['tip','本物のサイトでは、画像の置き場所(`/images/` など)が robots.txt で禁止されていないかも `urllib.robotparser` で確かめます。'],

 ['h','画像の著作権(大事)'],
 ['p','商品の写真やイラストには、ふつう **著作権** があります。保存して **自分で見る・比べる** のは個人で使う範囲ですが、**人に見せる・配る・SNSや出品ページに上げる・売る** のは別の話で、権利を持つ人の許しが必要です。「保存・転載禁止」と書いてあるサイトや、規約で自動の取得が禁止されているサイトでは、画像も取りません。'],
 ['warn','画像を大量に取ると、相手のサーバーに大きな負担がかかります。「新しい商品の1枚目だけ」のように、**本当にいる物だけ** にしぼりましょう。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`TypeError: write() argument must be str, not bytes`','`"w"` で開いた','`"wb"` で開く'],
  ['画像が壊れている','`r.text` を保存した/エラーのページを保存した','`r.content` を使い、`Content-Type` を確かめる'],
  ['`MissingSchema: Invalid URL`','相対アドレスのまま get した','`urljoin(PAGE, src)`'],
  ['`OSError: [Errno 22]`','ファイル名に `:` や `?` が入っている','`safe_name()` で置きかえる']]],

 ['h','やってみよう'],
 ['list',['全部保存するコードを2回動かし、2回目は全部「とばす」になるのを見る(終わったら images フォルダは消してかまいません)','ファイル名を alt から作るように変える(`safe_name(img.get("alt")) + ".png"`)','`/images/goods9.png`(無い画像)を取って、404 でとばされるのを見る']],
 ['task',[2,17]],

 ['h','まとめ'],
 ['list',['img の src は `urljoin` で完全なアドレスにする','画像は `r.content` を `"wb"` で保存','持っている物は取らない・1枚ごとに休む・403と429は止まる','保存した画像は自分で見るだけ。配らない・上げない']]
]}

]);
