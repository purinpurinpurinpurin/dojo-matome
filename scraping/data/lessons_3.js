// 新しい章: 正規表現(regex)・データの整え方(clean)・sitemap.xml(sitemap)
window.LESSONS = (window.LESSONS || []).concat([

{ id:'regex', t:'正規表現で値段や日付を抜き出す', s:'文字の「形」を書いて、ほしい所だけ取り出す', after:'text', b:[
 ['h','この章でできるようになること'],
 ['list',['正規表現(文字の形を表す書き方)の基本の記号が読める','`re.search` で最初の1つ、`re.findall` で全部を取り出せる','かっこ `( )`(グループ)で「この部分だけほしい」を取り出せる','「税込 2,178円(本体 1,980円)」から税込の値段だけ取れる','見つからない時(None)にエラーで止まらないように書ける']],
 ['p','`.replace()` で「¥」やカンマを消すやり方は、数字が1つしか無い時は便利です。でも「税込 2,178円(本体 1,980円)」のように数字が2つあると、どちらがほしいのかを伝えられません。そこで使うのが **正規表現** です。「数字が続いて、その後に円」のように **文字の形** を書いておくと、Pythonがその形の所を探してくれます。'],

 ['h','いちばん小さい例'],
 ['code', String.raw`import re

text = "ねこまる ぬいぐるみ ¥3,800 在庫あり"
m = re.search(r"\d+", text)
print(m)
print(m.group())`],
 ['code', String.raw`<re.Match object; span=(12, 13), match='3'>
3`],
 ['list',['`import re` で正規表現の道具を使えるようにする','`r"\\d+"` が形。`\\d` は「数字1文字」、`+` は「前のものが1回以上続く」','`re.search(形, 文字)` は、形に合う **最初の1か所** を探して、見つかった印(Match)を返す','`m.group()` で、見つかった文字そのものを取り出す']],
 ['p','あれ、3800 ではなく **3** だけになりました。`\\d+` は「数字が続く所」なので、カンマで止まってしまったのです。正規表現は書いた通りにしか動かないので、こういう時は形を直します(下の `[,\\d]+`)。'],
 ['tip','形の前の `r` は「バックスラッシュをそのまま使う」という印です。正規表現では **いつも `r"..."` と書く** くせを付けておくと、ふしぎなまちがいが起きません。'],

 ['h','よく使う記号'],
 ['table',[['記号','意味','例 → 合う文字'],
  ['`\\d`','数字1文字','`\\d\\d` → 12'],
  ['`+`','前のものが1回以上','`\\d+` → 3800'],
  ['`{4}` `{1,2}`','ちょうど4回・1〜2回','`\\d{4}` → 2026'],
  ['`[ ]`','中のどれか1文字','`[,\\d]` → 数字かカンマ'],
  ['`\\s`','空白1文字(スペース・改行など)','`\\s*` → 空白が有っても無くても'],
  ['`.`','どんな文字でも1文字','`\\.` と書くと「点そのもの」'],
  ['`( )`','グループ(ここだけ取り出したい)','`(\\d+)円` → 550']]],

 ['h','全部取り出す: re.findall'],
 ['code', String.raw`print(re.findall(r"\d+", "缶バッジ 550円、アクスタ 1650円、CD 2420円"))
print(re.findall(r"[,\d]+", "¥3,800 と ¥12,100"))
print(re.findall(r"(\d+)円", "550円と1650円"))`],
 ['code', String.raw`['550', '1650', '2420']
['3,800', '12,100']
['550', '1650']`],
 ['p','`re.findall` は、合う所を **全部** リストで返します。3つ目のようにかっこがあると、「円」をふくめずに **かっこの中だけ** を返してくれます。どれも結果は **文字** なので、計算する時は `int()` にします。'],

 ['h','グループ: 税込の値段だけ取る'],
 ['code', String.raw`text = "税込 2,178円(本体 1,980円)"
m = re.search(r"税込\s*([,\d]+)円", text)
print(m.group(0))     # 合った所ぜんぶ
print(m.group(1))     # 1つ目のかっこの中だけ
print(int(m.group(1).replace(",", "")))`],
 ['code', String.raw`税込 2,178円
2,178
2178`],
 ['list',['`税込` … まず「税込」という字を探す','`\\s*` … その後に空白が有っても無くてもよい','`([,\\d]+)` … 数字とカンマが続く所。かっこで囲んだので後で取り出せる','`円` … 最後に「円」が来る所だけ','`group(0)` は合った所ぜんぶ、`group(1)` は1つ目のかっこ']],

 ['h','日付を取り出す'],
 ['code', String.raw`m = re.search(r"(\d{4})[/-](\d{1,2})[/-](\d{1,2})", "発売日: 2026/12/5 予定")
print(m.groups())
y, mo, d = m.groups()
print(f"{int(y)}-{int(mo):02d}-{int(d):02d}")`],
 ['code', String.raw`('2026', '12', '5')
2026-12-05`],
 ['p','`(\\d{4})` は4けたの年、`[/-]` は「/」か「-」、`(\\d{1,2})` は1〜2けたの月・日です。`m.groups()` でかっこ3つ分をまとめて取り出し、`:02d` で2けたにそろえます(5 → 05)。'],

 ['h','見つからない時は None'],
 ['p','`re.search` は、見つからないと `None`(なにもない、という印)を返します。そのまま `m.group()` と書くと `AttributeError` で止まってしまうので、**先に `if m is None:` で調べます**。'],
 ['code', String.raw`def find_date(text):
    m = re.search(r"(\d{4})[/-](\d{1,2})[/-](\d{1,2})", text)
    if m is None:
        return None
    y, mo, d = m.groups()
    return f"{int(y)}-{int(mo):02d}-{int(d):02d}"

for t in ["2026/12/5", "予約 2026-11-28 12:00", "12月5日(土)", "近日発売"]:
    print(t, "→", find_date(t))`],
 ['code', String.raw`2026/12/5 → 2026-12-05
予約 2026-11-28 12:00 → 2026-11-28
12月5日(土) → None
近日発売 → None`],
 ['p','「12月5日(土)」は年が無いので、この形には合いません。こういうバラバラな書き方をそろえる方法は、次の「データの整え方」の章でくわしくやります。'],

 ['h','練習サイトでためす'],
 ['code', String.raw`import re
import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8765/shop/item101.html", timeout=10)
soup = BeautifulSoup(r.text, "html.parser")
price_text = soup.select_one("td.price").get_text(strip=True)
reserve_text = soup.select_one("td.reserve").get_text(strip=True)
print(price_text, "/", reserve_text)

m = re.search(r"([,\d]+)", price_text)
price = int(m.group(1).replace(",", "")) if m else None

m = re.search(r"(\d{4})-(\d{1,2})-(\d{1,2})\s+(\d{1,2}):(\d{2})", reserve_text)
if m:
    y, mo, d, hh, mm = m.groups()
    print("値段:", price, "円")
    print(f"予約開始: {y}年{int(mo)}月{int(d)}日 {hh}時{mm}分")`],
 ['code', String.raw`¥3,800(税込) / 2026-11-28 12:00
値段: 3800 円
予約開始: 2026年11月28日 12時00分`],
 ['p','まず BeautifulSoup で **場所** をしぼってから、正規表現で **中身** を取り出す。この2段がまえが、いちばんまちがいが少ない使い方です。ページ全体の文字に正規表現をかけると、思わぬ所の数字をひろってしまいます。'],

 ['h','正規表現をためすコツ'],
 ['list',['いきなりページで使わず、**短い文字** で `print(re.findall(形, 文字))` をして、思った物が取れるか見る','合わない時は形を短くして(例: `税込` だけ)、どこまでなら合うかを1つずつ足していく','全角の数字(１，５００)も `\\d` に合ってしまう。先に `unicodedata.normalize("NFKC", text)` で半角にしてから使う','`.*` は「できるだけ長く」取る。かっこの中だけほしい時は `.*?`(できるだけ短く)']],
 ['code', String.raw`print(re.findall(r"\d+", "１，５００円"))
print(re.findall(r"\(.*\)", "アクスタ(冬)と缶バッジ(全8種)"))
print(re.findall(r"\(.*?\)", "アクスタ(冬)と缶バッジ(全8種)"))`],
 ['code', String.raw`['１', '５００']
['(冬)と缶バッジ(全8種)']
['(冬)', '(全8種)']`],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['3800 が 3 になる','`\\d+` はカンマで止まる','`[,\\d]+` にして、後でカンマを消す'],
  ['`AttributeError: \x27NoneType\x27 object has no attribute \x27group\x27`','見つからなかったのに `.group()` した','`if m is None:` で先に調べる'],
  ['`2026.11` のように点で区切った物も合ってしまう','`.` は「どんな文字でも」','点そのものは `\\.` と書く'],
  ['全角の数字がそのまま出てくる','`\\d` は全角の数字にも合う','先に NFKC で半角にする']]],

 ['h','やってみよう'],
 ['list',['「税込 2,178円(本体 1,980円)」から **本体** の値段 1980 を数字で取り出す','`re.findall` で「予約 2026-11-28 / 発売 2026/12/20」から日付を2つとも取り出す(結果は年・月・日の組が2つ並ぶ)','練習サイトの `/shop/item105.html` で、上の「練習サイトでためす」を動かしてみる(アドレスだけ変える)']],

 ['h','まとめ'],
 ['list',['形は `r"..."` で書く。`\\d` は数字、`+` は続く、`[ ]` はどれか1文字','最初の1つは `re.search`、全部は `re.findall`','ほしい所をかっこ `( )` で囲み、`group(1)` で取り出す','見つからないと None。`.group()` の前に必ず調べる','まず BeautifulSoup で場所をしぼり、正規表現は中身だけに使う']]
]},

{ id:'clean', t:'データの整え方', s:'バラバラな値段・日付・空白をそろえる', after:'regex', b:[
 ['h','この章でできるようになること'],
 ['list',['`unicodedata.normalize("NFKC")` で全角・半角をそろえられる','前後や途中のよけいな空白を整理できる','いろいろな値段の書き方を数字(int)にそろえ、「価格未定」は None にできる','日付を `2026-12-05` の形にそろえられる(年が無い・「近日発売」もあつかえる)','整えた結果を表にして、重なり(同じ商品)も見つけられる']],
 ['p','いろいろなお店から集めた情報は、書き方がバラバラです。「¥3,800」「3,800円」「４，５００円」…人の目には同じに見えても、プログラムには別の文字です。このままだと、くらべる・並べる・新着を見つける、がうまくいきません。集めたら **まず整える**。これがデータあつかいの基本です。'],

 ['h','練習サイトのバラバラな表'],
 ['p','練習サイトの `http://127.0.0.1:8765/messy.html` を開いてみましょう。こんな行が13行あります。'],
 ['code', String.raw`<table class="messy">
<tr class="row"><td class="name">ねこまる　アクリルスタンド（冬）</td><td class="price">税込 1,650円</td><td class="date">12月5日(土)</td></tr>
<tr class="row"><td class="name">ほしぞら列車 × カフェ コースター</td><td class="price">価格未定</td><td class="date">近日発売</td></tr>
...`],

 ['h','1. 全角・半角をそろえる(NFKC)'],
 ['code', String.raw`import unicodedata

for s in ["ねこまる　アクリルスタンド（冬）", "４，５００円", "￥2,420(税込)", "ライブＴシャツ", "ｱｸｽﾀ"]:
    print(s, "→", unicodedata.normalize("NFKC", s))`],
 ['code', String.raw`ねこまる　アクリルスタンド（冬） → ねこまる アクリルスタンド(冬)
４，５００円 → 4,500円
￥2,420(税込) → ¥2,420(税込)
ライブＴシャツ → ライブTシャツ
ｱｸｽﾀ → アクスタ`],
 ['p','NFKC は「見た目が同じ仲間の文字を、ふつうの形に1つにそろえる」決まりです。全角の英数字・記号は半角に、半角カタカナは全角に、全角スペースは半角スペースになります。**整える時は、いつもこれを最初にかける** と覚えておきましょう。'],

 ['h','2. 空白を整理する'],
 ['code', String.raw`import re
import unicodedata

def clean_text(text):
    text = unicodedata.normalize("NFKC", text)   # 全角→半角など
    text = re.sub(r"\s+", " ", text)             # 空白・改行のかたまりを1つに
    return text.strip()                          # 前後の空白を消す

for s in ["  星くずアイドル 缶バッジ(全8種)  ", "\n    ねこまる マグカップ\n  "]:
    print(repr(s), "→", repr(clean_text(s)))`],
 ['code', String.raw`'  星くずアイドル 缶バッジ(全8種)  ' → '星くずアイドル 缶バッジ(全8種)'
'\n    ねこまる マグカップ\n  ' → 'ねこまる マグカップ'`],
 ['list',['`re.sub(形, 置きかえ, 文字)` は、形に合う所を全部置きかえる','`\\s+` は「空白・改行が1つ以上続く所」。それを半角スペース1つにする','`repr()` は、見えない空白や改行(`\\n`)も見える形で出してくれる。整える前後をくらべる時に便利']],

 ['h','3. 値段を数字にする'],
 ['p','決まりを先に言葉で決めておくと、コードが書きやすくなります。①「→」があれば値下げ後(右側)を使う ②「税込 ○」があればそれ ③なければ「○円」 ④なければ「¥○」 ⑤どれも無ければ None。'],
 ['code', String.raw`def to_price(text):
    text = clean_text(text)
    if "→" in text:                          # 「1,200円 → 980円」は値下げ後を使う
        text = text.split("→")[-1]
    m = re.search(r"税込\s*([,\d]+)", text)  # 「税込 ○円」があれば最優先
    if m is None:
        m = re.search(r"([,\d]+)\s*円", text)    # 「○円」
    if m is None:
        m = re.search(r"¥\s*([,\d]+)", text)     # 「¥○」
    if m is None:
        return None                           # 「価格未定」「非売品」など
    return int(m.group(1).replace(",", ""))`],
 ['warn','「価格未定」を **0円にしてはいけません**。0にすると「いちばん安い商品」として並んだり、平均の値段がおかしくなったりします。分からない物は None(分からない)のまま持っておきます。'],

 ['h','4. 日付をそろえる'],
 ['p','年・月・日がそろっている形をまず探し、無ければ「月と日だけ」の形を探して **今年** として扱います。どちらも無い「近日発売」「1月下旬」は None です。'],
 ['code', String.raw`from datetime import date

THIS_YEAR = date.today().year      # 年が書いていない日付に使う年

def to_date(text):
    text = clean_text(text)
    m = re.search(r"(\d{4})\s*[/.年-]\s*(\d{1,2})\s*[/.月-]\s*(\d{1,2})", text)
    if m:
        y, mo, d = m.groups()
    else:
        m = re.search(r"(\d{1,2})\s*[/月]\s*(\d{1,2})", text)   # 年が無い形
        if m is None:
            return None                       # 「近日発売」「1月下旬」など
        y = THIS_YEAR
        mo, d = m.groups()
    return f"{int(y)}-{int(mo):02d}-{int(d):02d}"`],
 ['tip','年が無い日付を「今年」とするのは、12月に「1/9発売」と書いてあると去年(来年のつもり)になってしまう弱点があります。気になる時は「今日より3か月以上前になったら来年にする」のような決まりを足します。まずはシンプルな形で十分です。'],

 ['h','5. 全部まとめて、表のページを整える'],
 ['p','上の `clean_text`・`to_price`・`to_date` を同じファイルに書き、その下にこれを足して動かします。'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8765/messy.html", timeout=10)
r.raise_for_status()
soup = BeautifulSoup(r.text, "html.parser")

rows = []
for tr in soup.select("table.messy tr.row"):
    rows.append({
        "name": clean_text(tr.select_one("td.name").get_text()),
        "price": to_price(tr.select_one("td.price").get_text()),
        "date": to_date(tr.select_one("td.date").get_text()),
    })

for row in rows:
    print(f"{row['name']} | {row['price']} | {row['date']}")`],
 ['p','動かした結果を、元の書き方と並べるとこうなります(2026年に動かした場合)。'],
 ['table',[['元の値段','→','元の日付','→'],
  ['¥3,800','3800','2026/12/20','2026-12-20'],
  ['税込 1,650円','1650','12月5日(土)','2026-12-05'],
  ['４，５００円','4500','2026年12月1日','2026-12-01'],
  ['1,200円 → 980円(値下げ)','980','12/15','2026-12-15'],
  ['8800円','8800','2027年1月下旬','None'],
  ['非売品','None','2026-11-21','2026-11-21'],
  ['価格未定','None','近日発売','None'],
  ['(前後に空白) 1,320 円','1320','2027/1/9','2027-01-09']]],

 ['h','6. 重なりを見つける'],
 ['p','1行目の「ぬいぐるみ(Lサイズ)」と、最後の行の「ぬいぐるみ（Ｌサイズ）」は、整える前は別の文字でした。整えた後なら同じ名前になるので、重なりを見つけられます。'],
 ['code', String.raw`seen = set()
unique = []
for row in rows:
    if row["name"] in seen:
        print("重なり:", row["name"])
        continue
    seen.add(row["name"])
    unique.append(row)
print(len(rows), "行 →", len(unique), "行")
print("日付なし:", [row["name"] for row in unique if row["date"] is None])`],
 ['code', String.raw`重なり: ねこまる ぬいぐるみ(Lサイズ)
13 行 → 12 行
日付なし: ['ほしぞら列車 複製原画セット', 'ほしぞら列車 × カフェ コースター']`],
 ['tip','「日付なし」の物は、捨てずに **後で人が見る** リストにしておくと安心です。「近日発売」は、そのうち日付が出る、いちばん大事な情報かもしれません。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['同じ商品が2つに分かれる','全角と半角がまざっている','名前にも NFKC と空白の整理をかける'],
  ['値段が 1200 になる(値下げ後は980)','最初の数字を取った','「→」の右側を使う、のように決まりを足す'],
  ['2026-02-30 のような、ありえない日付ができる','形だけ見て、日付として正しいかは見ていない','`date(int(y), int(mo), int(d))` を try で囲み、ValueError なら None にする'],
  ['元の文字が分からなくなった','整えた値で上書きした','元の文字も別のキー(例: raw_price)に残しておく']]],

 ['h','やってみよう'],
 ['list',['上の3つの関数と「全部まとめて」を1つのファイルにして動かし、13行の結果を見る','`to_price` に「¥ 2,000(税別)」を入れると何が出るか、ためしてみる','整えた `unique` を、「発売日の早い順」に並べて出す(ヒント: 日付が None の物は先に外す。`sorted(..., key=lambda row: row["date"])`)']],

 ['h','まとめ'],
 ['list',['整える時は、まず `unicodedata.normalize("NFKC", text)`','空白は `re.sub(r"\\s+", " ", text).strip()`','値段は決まりを言葉にしてから正規表現に。分からない物は 0 でなく None','日付は `2026-12-05` の形に。年が無ければ今年、「近日発売」は None','整えた後なら、重なりも見つけられる']]
]},

{ id:'sitemap', t:'sitemap.xmlで新しいページを見つける', s:'サイトの「ページの目次」を見て、変わった所だけ取りに行く', after:'rss', b:[
 ['h','この章でできるようになること'],
 ['list',['sitemap.xml(サイトのページの目次)が何か分かる','robots.txt の `Sitemap:` 行から sitemap の場所を見つけられる','`loc`(ページのアドレス)と `lastmod`(最後に変わった日)を読み出せる','前回の lastmod とくらべて、新しい・更新されたページだけを取りに行ける','全部のページを毎回取らない理由が説明できる']],
 ['p','**sitemap.xml** は、サイトが検索エンジン向けに用意している「ページの目次」です。どんなページがあって、いつ変わったかが、機械が読みやすい形で並んでいます。RSSが無いサイトでも sitemap はあることが多く、**「新しいページが増えたこと」を、1回のアクセスで知る** ことができます。'],

 ['h','sitemap.xml の中身'],
 ['code', String.raw`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>http://127.0.0.1:8765/shop/item101.html</loc>
    <lastmod>2026-11-22</lastmod>
  </url>
  ...
</urlset>`],
 ['list',['`<url>` 1つが、ページ1つ','`<loc>` がページのアドレス','`<lastmod>` が、そのページが最後に変わった日(書いていないサイトもある)']],

 ['h','sitemap の場所を探す'],
 ['p','多くのサイトは robots.txt に `Sitemap: https://〜/sitemap.xml` と書いています。書いていなければ、サイトのいちばん上に `/sitemap.xml` を付けた場所にあることが多いです。'],
 ['code', String.raw`import requests

BASE = "http://127.0.0.1:8765"
r = requests.get(BASE + "/robots.txt", timeout=10)
sitemaps = []
for line in r.text.splitlines():
    if line.lower().startswith("sitemap:"):
        sitemaps.append(line.split(":", 1)[1].strip())

if sitemaps:
    print("robots.txt に書いてあった:", sitemaps)
else:
    print("robots.txt に Sitemap 行はありませんでした")
    sitemaps = [BASE + "/sitemap.xml"]
print("使う sitemap:", sitemaps[0])`],
 ['code', String.raw`robots.txt に Sitemap 行はありませんでした
使う sitemap: http://127.0.0.1:8765/sitemap.xml`],
 ['p','`split(":", 1)` は「最初の `:` で1回だけ切る」です。アドレスの `https:` の所で切れないようにしています。練習サイトの robots.txt には Sitemap 行が無いので、`/sitemap.xml` を使っています。'],

 ['h','loc と lastmod を読む'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8765/sitemap.xml", timeout=10)
r.raise_for_status()
soup = BeautifulSoup(r.content, "xml")     # XMLとして読む(lxml が必要)

pages = {}
for url in soup.find_all("url"):
    loc = url.find("loc").get_text(strip=True)
    lastmod_tag = url.find("lastmod")
    lastmod = lastmod_tag.get_text(strip=True) if lastmod_tag else None
    pages[loc] = lastmod

print(len(pages), "ページ")
for loc, lastmod in list(pages.items())[:3]:
    print(lastmod, loc)`],
 ['code', String.raw`11 ページ
2026-11-22 http://127.0.0.1:8765/shop/item101.html
2026-11-21 http://127.0.0.1:8765/shop/item102.html
2026-11-10 http://127.0.0.1:8765/shop/item103.html`],
 ['tip','`pages` は「アドレス → 変わった日」の辞書です。lxml が入っていない時は、`"xml"` の代わりに `"html.parser"` でも読めます(「XMLをHTMLとして読んでいます」という注意が出ますが、結果は同じです)。または、Pythonに最初から入っている `xml.etree` を使います。'],
 ['code', String.raw`import xml.etree.ElementTree as ET
import requests

r = requests.get("http://127.0.0.1:8765/sitemap.xml", timeout=10)
root = ET.fromstring(r.content)
ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
for url in root.findall("sm:url", ns)[:2]:
    print(url.findtext("sm:lastmod", namespaces=ns), url.findtext("sm:loc", namespaces=ns))`],
 ['code', String.raw`2026-11-22 http://127.0.0.1:8765/shop/item101.html
2026-11-21 http://127.0.0.1:8765/shop/item102.html`],
 ['warn','xml.etree では、`root.findall("url")` と書くと **0件** になります。sitemap には `xmlns=...`(名前空間、タグの名字のような物)が付いているので、上のように `ns` を一緒にわたします。'],

 ['h','前回とくらべて、変わったページだけ取りに行く'],
 ['p','ここが本番です。前回の「アドレス → lastmod」をJSONに残しておき、今回とくらべます。**前回に無いアドレス** は新しいページ、**lastmod が変わった** ものは更新されたページです。それ以外は取りに行きません。1回目は「覚えるだけ」にします(差分検知の章と同じ考え方)。'],
 ['code', String.raw`import json
import os
import time

import requests
from bs4 import BeautifulSoup

SITEMAP = "http://127.0.0.1:8765/sitemap.xml"
FILE = "sitemap_last.json"          # 前回の loc と lastmod を残すファイル
WAIT = 2                            # 練習サイトの Crawl-delay

def load_last():
    if not os.path.exists(FILE):
        return None                 # 1回目
    with open(FILE, encoding="utf-8") as f:
        return json.load(f)

def save_last(pages):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(pages, f, ensure_ascii=False, indent=2)

def read_sitemap():
    r = requests.get(SITEMAP, timeout=10)
    r.raise_for_status()
    soup = BeautifulSoup(r.content, "xml")
    pages = {}
    for url in soup.find_all("url"):
        lastmod = url.find("lastmod")
        pages[url.find("loc").get_text(strip=True)] = lastmod.get_text(strip=True) if lastmod else ""
    return pages

now = read_sitemap()
last = load_last()

if last is None:
    print("1回目なので、今の状態を覚えるだけにします:", len(now), "ページ")
    save_last(now)
else:
    todo = []
    for loc, lastmod in now.items():
        if loc not in last:
            todo.append(("新しい", loc))
        elif lastmod != last[loc]:
            todo.append(("更新", loc))
    print("取りに行くページ:", len(todo), "/", len(now))

    for kind, loc in todo:
        time.sleep(WAIT)
        r = requests.get(loc, timeout=10)
        if r.status_code in (403, 429):
            print("アクセスを断られたので止まります:", r.status_code)
            break
        if r.status_code != 200:
            print("取れませんでした:", r.status_code, loc)
            continue
        soup = BeautifulSoup(r.text, "html.parser")
        title = soup.select_one("h1.title").get_text(strip=True)
        price = soup.select_one("td.price").get_text(strip=True)
        print(f"[{kind}] {title} {price}")
        last[loc] = now[loc]            # 取れたページだけ「見た」にする
    save_last(last)`],
 ['p','1回目と2回目は、こうなります。2回目は sitemap が変わっていないので、商品ページには **1回も** アクセスしません。'],
 ['code', String.raw`(1回目)
1回目なので、今の状態を覚えるだけにします: 11 ページ

(2回目)
取りに行くページ: 0 / 11`],
 ['p','変わった時の動きも見てみましょう。`my_code` にできた `sitemap_last.json` をメモ帳で開き、item109 の1行(`"http://127.0.0.1:8765/shop/item109.html": "2026-11-23",`)を消し、item111 の日付を `2026-11-01` に書きかえて保存してから、もう一度動かします。'],
 ['code', String.raw`(3回目)
取りに行くページ: 2 / 11
[新しい] 星くずアイドル 新曲CD 初回限定盤 ¥2,420(税込)
[更新] ほしぞら列車 複製原画セット ¥8,800(税込)`],
 ['list',['前回に無かった item109 は「新しい」、日付がちがう item111 は「更新」として、この2ページだけ取りに行った','ページを取る前に毎回 `time.sleep(WAIT)` で2秒あけている','403・429 なら `break` で止まる。止まった後のページは「見た」にしないので、次の回にもう一度ためされる','もう一度動かすと、また「0 / 11」にもどる']],

 ['h','全部のページを毎回取らない理由'],
 ['table',[['','毎回全部取る','sitemap で変わった所だけ'],
  ['1回のアクセス数(11ページのサイト)','12回(sitemap+11ページ)','ふだんは1回(sitemapだけ)'],
  ['相手のサーバー','毎回同じ重さがかかる','ほとんどかからない'],
  ['ページが1000あったら','1回まわるのに30分以上','変わった数だけ']]],
 ['p','見張りのプログラムは、何日も何か月も動かし続けます。1回ごとの差は小さくても、積み重なると大きな負担になります。**相手に負担をかけないこと** は、ルールを守ることそのものです。そして、軽いプログラムは止められにくく、長く使えます。'],
 ['warn','sitemap に載っていても、robots.txt で `Disallow` のページは取りません。`RobotFileParser` の `can_fetch` で確かめてから取りに行きます(「決まりと法律」の章)。lastmod は、サイトによっては正しく更新されないこともあるので、大事なページは「たまに(週に1回など)全体を見直す」と組み合わせると安心です。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`find_all("url")` が0件','`"xml"` で読むのに lxml が無い/ xml.etree で名前空間を付けていない','`pip install lxml` するか `"html.parser"`、xml.etree なら `ns` をわたす'],
  ['毎回全部「新しい」になる','JSONを保存していない/ファイルの場所がちがう','`save_last()` を呼んでいるか、`my_code` に sitemap_last.json があるか確かめる'],
  ['`AttributeError: \x27NoneType\x27 ...`(lastmod)','lastmod が無いページがあった','`if lastmod else ""` のように守る']]],

 ['h','やってみよう'],
 ['list',['上の「前回とくらべて」のコードを2回動かし、2回目は「0 / 11」になることを確かめる','sitemap_last.json を書きかえて、「新しい」と「更新」が出ることを確かめる','lastmod がいちばん新しい3ページだけを、日付の新しい順に出してみる(ヒント: `sorted(pages.items(), key=lambda x: x[1], reverse=True)[:3]`)']],

 ['h','まとめ'],
 ['list',['sitemap.xml はサイトの「ページの目次」。場所は robots.txt の `Sitemap:` 行か `/sitemap.xml`','`<url>` ごとに `<loc>`(アドレス)と `<lastmod>`(変わった日)を読む','前回とくらべて、新しい・更新されたページだけを取りに行く。1回目は覚えるだけ','ふだんは sitemap 1回だけのアクセスですむ。相手にも自分にもやさしい','間隔をあける・403/429で止まる・Disallow は取らない、はここでも同じ']]
]}

]);
