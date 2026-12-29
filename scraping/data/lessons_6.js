// 書き直した章: auto, robust, text, rss, login, newsite(同じidなので、元の位置のまま置きかわる)
window.LESSONS = (window.LESSONS || []).concat([

{ id:'auto', t:'自動で回す', s:'1回で終わる見張りを作り、タスクスケジューラやGitHub Actionsに起こしてもらう', b:[
 ['h','この章でできるようになること'],
 ['list',['「1回動いたら終わる」見張りプログラムの形が分かる','日本語の場所でも一瞬で閉じない起動用のbatを作れる','Windowsのタスクスケジューラに、画面で1つずつ登録できる','GitHub Actions のしくみと、向き・不向きが分かる']],
 ['p','見張りを毎日手で動かすのは大変です。そこで、プログラムは **1回動いたら終わる** 形にしておき、決まった時間に「時計係」に起こしてもらいます。`while True:` でずっと動かし続けるより、止まっても次の回でまた動くので、こわれにくくなります。'],
 ['table',[['時計係','よい所','困る所'],
  ['Windowsのタスクスケジューラ','PCの中のファイルをそのまま使える。練習サイトも見られる','PCが消えている・寝ている時は動かない'],
  ['GitHub Actions','PCを消していても動く(ちいかわ見張り・リマインダーがこれ)','時間がずれる。自分のPCの中は見えない。覚えたデータを残す工夫がいる']]],

 ['h','1回で終わる見張りを作る'],
 ['p','練習サイトのお知らせ(`/api/news.json`)を見て、新しいIDだけ出すプログラムです。`my_code\\見張り練習\\mihari.py` のように、日本語の入ったフォルダに置いても動きます(日本語のフォルダでためしました)。'],
 ['code', String.raw`import json
import logging
import sys
from pathlib import Path
import requests

HERE = Path(__file__).resolve().parent          # このファイルがあるフォルダ
SEEN = HERE / "seen.json"                      # 見たお知らせのIDを覚えるファイル
logging.basicConfig(filename=HERE / "mihari.log", level=logging.INFO, encoding="utf-8",
                    format="%(asctime)s %(levelname)s %(message)s")

r = requests.get("http://127.0.0.1:8765/api/news.json", timeout=10)
if r.status_code in (403, 429):
    logging.error("%s が返ってきたので中止します", r.status_code)
    sys.exit(1)
r.raise_for_status()

items = r.json()["items"]
seen = set(json.loads(SEEN.read_text(encoding="utf-8"))) if SEEN.exists() else set()
new = [n for n in items if n["id"] not in seen]
if seen:                                       # 1回目は知らせない
    for n in new:
        print("新着:", n["title"])
logging.info("%d件中 新着%d件", len(items), len(new))
SEEN.write_text(json.dumps(sorted(seen | {n["id"] for n in items})), encoding="utf-8")`],
 ['p','2回動かした後の `mihari.log` です(1回目は覚えるだけ、2回目は新着0件)。'],
 ['code', String.raw`2026-11-25 01:59:17,900 INFO 10件中 新着10件
2026-11-25 01:59:18,111 INFO 10件中 新着0件`],
 ['list',['`HERE` … **いちばん大事な行**。タスクスケジューラから動くと「今いるフォルダ」が別の場所になるので、ファイルの場所は「このファイルのとなり」と決めておく','`403・429` … 止められたら、その回はすぐ終わる(次の回まで待つ)','`if seen:` … 1回目は全部が「新着」に見えるので、知らせずに覚えるだけにする(「新着だけ見つける」の章と同じ考え方)']],

 ['h','起動用のbatを作る'],
 ['p','タスクスケジューラには、Pythonのファイルではなく **bat**(ダブルクリックで動く命令の束)を登録します。mihari.py と同じフォルダに `run.bat` を作ります。'],
 ['code', String.raw`@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PYTHONIOENCODING=utf-8
echo %date% %time% start >> run.log
python mihari.py >> run.log 2>&1
echo exit=%errorlevel% >> run.log`],
 ['p','このbatを、ちがうフォルダから呼んでためした時の `run.log` です。seen.json から1つ消しておいたので、新着が1件出ました。'],
 ['code', String.raw`2026/11/25  1:59:26.03 start
新着: ねこまる 冬限定パッケージ 発売決定
exit=0`],
 ['list',['`chcp 65001` … 黒い画面をUTF-8(日本語が化けない文字の種類)にする','`cd /d "%~dp0"` … 「このbatがあるフォルダ」に移る','`>> run.log 2>&1` … 画面に出る文字とエラーを、全部 run.log に足していく(見ていない間に何が起きたか後で読める)','`exit=0` なら成功、`exit=1` なら途中で止まった印']],
 ['warn','日本語の入った場所を使うbatは、**`chcp 65001` を入れる** ことと、**改行をCRLF(Windowsの改行)で保存する** ことが必要です。忘れると、ダブルクリックしても一瞬で閉じます。メモ帳で保存すればCRLFになります。VS Codeなら右下の「LF」を押して「CRLF」に変えます。'],

 ['h','タスクスケジューラに登録する(画面で)'],
 ['p','1つずつ進めましょう。まちがえても、後から直したり消したりできます。'],
 ['list',['スタートボタンを押して「タスク スケジューラ」と打ち、出てきたアプリを開く','右の「操作」の中の「**基本タスクの作成**」を押す','名前に「グッズ見張り」と入れて「次へ」','「毎日」を選んで「次へ」。開始の時刻を決めて「次へ」','「プログラムの開始」を選んで「次へ」','「参照」を押して `run.bat` を選び「次へ」→「完了」','30分ごとにしたい時: 左の「タスク スケジューラ ライブラリ」で作ったタスクをダブルクリック →「トリガー」タブ →「編集」→「繰り返し間隔」にチェックして「30分」、継続時間を「1日」→「OK」','「設定」タブの「タスクが既に実行中の場合」は「新しいインスタンスを開始しない」にする(2つ同時に動かないように)']],
 ['p','動いたかどうかは、タスクの一覧の「前回の実行結果」で分かります。「この操作を正しく終了しました。(0x0)」なら成功、`0x1` ならプログラムの中で止まっています。その時は run.log を読みます。'],
 ['h','コマンドで登録する方法(参考)'],
 ['code', String.raw`schtasks /create /tn "グッズ見張り" /tr "C:\AI_projects\mihari\run.bat" /sc minute /mo 30
schtasks /query /tn "グッズ見張り"
schtasks /run /tn "グッズ見張り"
schtasks /delete /tn "グッズ見張り" /f`],
 ['p','上から「30分ごとに登録」「確かめる」「今すぐ1回動かす」「消す」です。この練習では登録しなくて大丈夫です。'],

 ['h','GitHub Actions(PCを消していても動く)'],
 ['code', String.raw`# .github/workflows/mihari.yml
name: mihari
on:
  schedule:
    - cron: "0 * * * *"        # 1時間ごと。時刻は世界標準時(UTC)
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
 ['list',['cronの時刻は **UTC**(日本時間 − 9時間)。日本の朝9時は `0 0 * * *`','混んでいると数分〜数十分おくれる。「ぴったりの時間」が大事な見張りには向かない','公開リポジトリで60日間なにも更新が無いと、自動で止まる','覚えたID(seen.json)は、動くたびに消えてしまう。リポジトリにcommitして残すなどの工夫がいる','秘密(Webhookのアドレスなど)はコードに書かず、リポジトリの「Secrets」に入れる']],
 ['src',[['GitHub Actions 公式','https://docs.github.com/ja/actions']]],
 ['warn','GitHub Actions は **GitHubのコンピューター** で動くので、自分のPCの練習サイト(127.0.0.1)は見えません。練習はタスクスケジューラで行い、Actionsは規約を確かめた本物のサイト用に使います。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['batが一瞬で閉じる','`chcp 65001` が無い/改行がLF','2行目に `chcp 65001 >nul`、CRLFで保存'],
  ['seen.json が知らない場所にできる','「今いるフォルダ」がちがう','batに `cd /d "%~dp0"`、Pythonは `HERE` を使う'],
  ['「python は見つかりません」','タスクからはPythonの場所が分からない','黒い画面で `where python` と打ち、出た場所(例 `C:\\Users\\(名前)\\AppData\\Local\\Programs\\Python\\Python310\\python.exe`)をbatに書く'],
  ['夜の間に動いていない','PCがスリープしていた','「条件」タブ →「スリープを解除して…」にチェック。または昼だけ動かすと決める'],
  ['Actionsの時間が9時間ずれる','cronはUTC','日本時間から9を引く']]],
 ['tip','間隔は **30分〜1時間** を基本にしましょう。速くしても見つかる早さはほとんど変わらず、相手のサーバーの負担だけが増えます。'],

 ['h','やってみよう'],
 ['list',['mihari.py と run.bat を `my_code` の中の新しいフォルダに作り、run.bat をダブルクリックする','もう一度ダブルクリックして、run.log に「新着0件」が増えたのを確かめる','seen.json を開いて最後の数字を1つ消し、保存してから run.bat → 新着が1件出る']],
 ['task',[14,21]],
 ['h','まとめ'],
 ['list',['見張りは「1回で終わる」形にして、時計係に起こしてもらう','ファイルの場所は「このファイルのとなり」(`HERE` と `%~dp0`)','日本語の場所のbatは `chcp 65001` とCRLF','うまく動いたかは run.log と「前回の実行結果」で確かめる','GitHub Actions はPCを消しても動くが、時間のずれと自分のPCが見えない点に注意']]
]},

{ id:'robust', t:'失敗に強くする', s:'固まらない・暴走しない・止まらない・気づける', b:[
 ['h','この章でできるようになること'],
 ['list',['`timeout` で、返事が来ないサイトに固まらないようにできる','403・429 が来たら、やり直さずに止まれる','一時的なエラー(5xx)だけ、回数を決めてやり直せる','1件おかしくても全体が止まらないようにできる','ログと「0件警告」で、こわれた事に気づける']],
 ['p','見張りは、人が見ていない夜中にも動きます。失敗した時に **固まらない・暴走しない・止まらない・気づける** の4つができていれば、安心してまかせられます。1つずつ練習サイトでためしましょう。'],
 ['table',[['守り','やり方','練習する場所'],
  ['固まらない','`timeout=` を必ず付ける','/api/slow.json(5秒かかる)'],
  ['暴走しない','403・429 は止まる。やり直しは5xxだけ、回数を決めて','/status/403・/api/limited.json・/api/flaky.json'],
  ['止まらない','1件ずつ `try/except`。None に気をつける','/shop/page1.html'],
  ['気づける','`logging` で記録。**0件なら警告**','/shop/page1.html']]],

 ['h','1. 固まらない(timeout)'],
 ['code', String.raw`import requests
try:
    r = requests.get("http://127.0.0.1:8765/api/slow.json", timeout=3)
    print(r.json())
except requests.Timeout:
    print("3秒待っても返事がないので、今回はあきらめます")
print("プログラムは固まらずに、ここまで来ました")`],
 ['code', String.raw`3秒待っても返事がないので、今回はあきらめます
プログラムは固まらずに、ここまで来ました`],
 ['p','`timeout` が無いと、返事が来るまでいつまでも待ちつづけます。タスクスケジューラの次の回とぶつかることもあるので、**全部の get に timeout=10 くらい** を付けます。'],

 ['h','2. 暴走しない(403・429で止まる)'],
 ['p','403は「あなたは来ないで」、429は「来すぎです」という返事です。どちらも相手からの **はっきりした「やめて」** なので、やり直さずにその回は終わります。'],
 ['code', String.raw`import sys
import time
import requests

URL = "http://127.0.0.1:8765/api/limited.json"
for i in range(3):
    r = requests.get(URL, timeout=10)
    print(i + 1, "回目:", r.status_code, r.json())
    if r.status_code in (403, 429):
        print("止められました。Retry-After =", r.headers.get("Retry-After"), "→ 今日はここで終わります")
        sys.exit(1)
    if i == 0:
        time.sleep(3)      # 1回目と2回目の間は3秒あける`],
 ['code', String.raw`1 回目: 200 {'ok': True, 'time': '02:00:11'}
2 回目: 200 {'ok': True, 'time': '02:00:15'}
3 回目: 429 {'error': 'アクセスが速すぎます。2秒以上あけてください'}
止められました。Retry-After = 2 → 今日はここで終わります`],
 ['list',['3秒あけた2回目は 200、間をあけなかった3回目で 429 になった','`Retry-After` は「この秒数は待って」という相手からの合図','`sys.exit(1)` でプログラムごと終わる。数字の1は「失敗で終わった」印で、batの `exit=1` に出る']],
 ['warn','429 が来た時に「間隔をちょっと短くしてすぐ再挑戦」「ほかの名前(User-Agent)やIPに変えて続ける」のは、相手の「やめて」を無視するすり抜けです。してはいけません。止まって、間隔を **長く** 見直します。'],

 ['h','3. 一時的なエラーだけ、回数を決めてやり直す'],
 ['p','500番台(5xx)は「サーバーの中で問題」です。少し待てば直ることがあるので、**回数を決めて、待ち時間をだんだん長く** してやり直します。'],
 ['code', String.raw`import time
import requests

def get_with_retry(url, tries=3):
    wait = 2
    for i in range(1, tries + 1):
        r = requests.get(url, timeout=10)
        if r.status_code in (403, 429):
            raise SystemExit(f"{r.status_code}: 止められたのでやめます")
        if r.status_code < 500:
            return r
        if i == tries:
            break
        print(f"  {i}回目: {r.status_code}。{wait}秒待ってやり直します")
        time.sleep(wait)
        wait *= 2
    raise RuntimeError(f"{tries}回やってもだめでした")

for k in range(3):
    try:
        print(get_with_retry("http://127.0.0.1:8765/api/flaky.json").json())
    except RuntimeError as e:
        print(e)
    time.sleep(2)`],
 ['code', String.raw`  1回目: 503。2秒待ってやり直します
  2回目: 503。4秒待ってやり直します
3回やってもだめでした
{'ok': True}
{'ok': True}`],
 ['p','flaky は半分の確率で 503 を返すので、動かすたびに結果が変わります。大事なのは、**3回でかならずあきらめる** ことと、**403・429 は1回目で止まる** ことです。'],

 ['h','4. 1件おかしくても全体を止めない'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10)
soup = BeautifulSoup(r.text, "lxml")
for div in soup.select("div.item"):
    try:
        name = div.select_one(".name").get_text(strip=True)
        price = int(div.select_one(".price").get_text().replace("¥", "").replace(",", ""))
        print(name, price)
    except (AttributeError, ValueError) as e:
        print("  この1件は飛ばします:", div.get("data-id"), type(e).__name__)
print("最後まで読みました")`],
 ['code', String.raw`ねこまる ぬいぐるみ(Lサイズ) 3800
星くずアイドル 缶バッジ(全8種) 550
  この1件は飛ばします: 103 ValueError
ねこまる アクリルスタンド(冬) 1650
最後まで読みました`],
 ['list',['103番は値段が「非売品」なので数字にできず `ValueError`。その1件だけ飛ばして次へ進む','`AttributeError` … `select_one` が見つからずに **None**(なにもない)を返し、そこに `.get_text()` した時のエラー','`except` には、起きると分かっているエラーだけを書く。何でも飲みこむと、本当の失敗に気づけない']],

 ['h','5. 気づける(ログと0件警告)'],
 ['code', String.raw`import logging
import requests
from bs4 import BeautifulSoup

logging.basicConfig(filename="mihari.log", level=logging.INFO, encoding="utf-8",
                    format="%(asctime)s %(levelname)s %(message)s")

def count(url, selector):
    r = requests.get(url, timeout=10)
    r.raise_for_status()
    found = BeautifulSoup(r.text, "lxml").select(selector)
    if found:
        logging.info("%d件 %s", len(found), url)
    else:
        logging.warning("0件でした。サイトの作りが変わったかも: %s", selector)
    return len(found)

count("http://127.0.0.1:8765/shop/page1.html", ".item .name")
count("http://127.0.0.1:8765/shop/page1.html", ".product-title")   # わざとまちがえた目印
print(open("mihari.log", encoding="utf-8").read())`],
 ['code', String.raw`2026-11-25 02:00:03,523 INFO 4件 http://127.0.0.1:8765/shop/page1.html
2026-11-25 02:00:03,526 WARNING 0件でした。サイトの作りが変わったかも: .product-title`],
 ['p','サイトの見た目が変わると、目印(セレクタ)が合わなくなって **エラーも出ずに0件** になります。これがいちばん気づきにくい失敗です。0件の時は警告を残し、できれば通知も送りましょう。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['朝見たら黒い画面が固まったまま','timeout が無い','全部の get に `timeout=10`'],
  ['429 が何十回も並んでいる','やり直しの中で429もやり直した','403・429 は1回目で止める'],
  ['何も通知が来ないのに、実はこわれていた','0件でも静かに終わった','0件なら WARNING を残す'],
  ['`except:` だけ書いたら原因が分からない','全部のエラーを飲みこんだ','起きるエラーの名前を書き、ログに残す']]],
 ['h','やってみよう'],
 ['list',['1の `timeout=3` を `timeout=8` に変えて、今度は結果が出るのを確かめる','3を何回か動かして、成功する時と3回であきらめる時の両方を見る','5の2つ目の目印を `.item .price` に直して、WARNING が出なくなるのを確かめる']],
 ['task',[16,17,18,20]],
 ['h','まとめ'],
 ['list',['全部の get に `timeout`','403・429 は止まる。やり直すのは5xxだけ、回数を決めて、待ちは長く','1件ずつ try/except、None に注意','ログを残し、0件なら警告。商品の新着チェックにも同じ守りが入っている']]
]},

{ id:'text', t:'文字化け・日本語の文字コード', s:'化けた文字の直し方と、保存・表示で化けない書き方', b:[
 ['h','この章でできるようになること'],
 ['list',['文字化けが起きるしくみ(文字コード)が分かる','`r.encoding` を直して、Shift_JIS のページを読める','ファイルの保存・読みこみで化けない書き方ができる','黒い画面に出す時の `UnicodeEncodeError` を直せる']],
 ['p','コンピューターの中では、文字はぜんぶ **数字の列(バイト)** です。「どの数字をどの文字にするか」の表を **文字コード**(エンコーディング)と言います。日本語のページでよく使われるのは次の3つです。書いた側と読む側で表がちがうと、**文字化け** になります。'],
 ['table',[['名前','よく見る所','Pythonでの書き方'],
  ['UTF-8','今のほとんどのサイト・この道場','`"utf-8"`'],
  ['Shift_JIS','古いお店・個人サイト・Windowsの古いファイル','`"cp932"`(Shift_JISのWindows版)'],
  ['EUC-JP','かなり古いサイト','`"euc-jp"`']]],

 ['h','化けた所を見てみる'],
 ['p','練習サイトの「古いお店」(`/old_shop.html`)は、Shift_JIS で書かれているのに、サーバーが文字の種類を伝えてこない、古いサイトによくある形です。'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8765/old_shop.html", timeout=10)
print("Content-Type:", r.headers["Content-Type"])
print("requests の思いこみ:", r.encoding)
print("化けた文字:", BeautifulSoup(r.text, "lxml").h1.get_text())
print("中身から当てると:", r.apparent_encoding)
r.encoding = r.apparent_encoding
print("直した文字:", BeautifulSoup(r.text, "lxml").h1.get_text())`],
 ['code', String.raw`Content-Type: text/html
requests の思いこみ: ISO-8859-1
化けた文字: ÌÈªçÌ¨X
中身から当てると: SHIFT_JIS
直した文字: 昔ながらのお店`],
 ['list',['`Content-Type` に `charset=` が無いと、requests は「ISO-8859-1」(英語圏の表)だと思いこむ','`r.text` は、その思いこみで文字にした物なので化ける','`r.apparent_encoding` … 中身の数字の並びから、文字コードを当ててくれる','`r.encoding = ...` と入れ直してから `r.text` を読むと、正しい文字になる']],

 ['h','分かっている時は cp932 と書く'],
 ['p','Shift_JIS と分かっているなら、当てずに `"cp932"` と書くのが確実です。「①」「～」のような、Windowsで増えた文字も読めるからです。'],
 ['code', String.raw`data = "①特典".encode("cp932")
print(data)
print(data.decode("cp932"))
print(data.decode("shift_jis", errors="replace"))`],
 ['code', String.raw`b'\x87@\x93\xc1\x93T'
①特典
�@特典`],
 ['list',['`b\x27...\x27` … 文字にする前のバイト。`.encode()` で文字→バイト、`.decode()` でバイト→文字','`"shift_jis"` だと「①」が読めず、`�`(読めない印)になった','`errors="replace"` … 読めない所を `�` にして先へ進む。付けないとエラーで止まる']],
 ['tip','BeautifulSoup に `r.content`(文字にする前の中身)を渡すと、HTMLの中の `<meta charset="Shift_JIS">` を見て、自分で判断してくれます。`soup.original_encoding` で何と判断したか分かります。'],
 ['code', String.raw`soup = BeautifulSoup(r.content, "lxml")
print(soup.original_encoding)
print(soup.select_one(".notice").get_text())`],
 ['code', String.raw`shift_jis
年末の営業日のお知らせ:12月30日から1月3日までお休みです。`],

 ['h','「¥」が「\\」になる・全角の数字'],
 ['code', String.raw`import unicodedata
r = requests.get("http://127.0.0.1:8765/old_shop.html", timeout=10)
r.encoding = "cp932"
for li in BeautifulSoup(r.text, "lxml").select("li.goods"):
    raw = li.get_text(strip=True)
    print(raw, "→", unicodedata.normalize("NFKC", raw))`],
 ['code', String.raw`ねこまる 手ぬぐい \１，２００ → ねこまる 手ぬぐい \1,200
ほしぞら列車 湯のみ \２，５００ → ほしぞら列車 湯のみ \2,500`],
 ['list',['Shift_JIS では、円の記号とバックスラッシュ(`\\`)が同じ数字です。化けたのではなく昔からのくせなので、そのままで大丈夫','`unicodedata.normalize("NFKC", ...)` で全角の数字・カンマが半角になる','ここから値段を数字にする・日付をそろえるやり方は、「正規表現」と「データの整え方」の章でくわしく練習します']],

 ['h','保存と読みこみで化けない書き方'],
 ['p','Windowsでは、`encoding=` を書かずにファイルを開くと **cp932 で読もうとします**。UTF-8で保存したファイルを読むと、エラーになります。'],
 ['code', String.raw`with open("memo.txt", "w", encoding="utf-8") as f:
    f.write("ねこまる")
print(open("memo.txt").read())        # encoding を書き忘れた`],
 ['code', String.raw`UnicodeDecodeError: 'cp932' codec can't decode byte 0x8b in position 11: incomplete multibyte sequence`],
 ['p','直し方は、**読む時も書く時も `encoding="utf-8"` を書く** ことです。Excelで開くCSVだけは `"utf-8-sig"` にします。ファイルの頭に「UTF-8です」という印(BOM)が付き、Excelが化けずに開けます。'],
 ['code', String.raw`import csv
rows = [["商品名", "値段"], ["ねこまる ぬいぐるみ", 3800]]
with open("goods_bad.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerows(rows)
with open("goods_ok.csv", "w", newline="", encoding="utf-8-sig") as f:
    csv.writer(f).writerows(rows)
print(open("goods_bad.csv", "rb").read()[:12])
print(open("goods_ok.csv", "rb").read()[:12])`],
 ['code', String.raw`b'\xe5\x95\x86\xe5\x93\x81\xe5\x90\x8d,\xe5\x80'
b'\xef\xbb\xbf\xe5\x95\x86\xe5\x93\x81\xe5\x90\x8d'`],
 ['p','2行目の頭の `\xef\xbb\xbf` がBOMです。goods_bad.csv をExcelでダブルクリックすると化け、goods_ok.csv は化けません。'],

 ['h','黒い画面に出す時のエラー'],
 ['code', String.raw`print("星くずアイドル ♡ ライブ")`],
 ['code', String.raw`UnicodeEncodeError: 'cp932' codec can't encode character '\u2661' in position 8: illegal multibyte sequence`],
 ['p','黒い画面が cp932 のままだと、「♡」や絵文字を出せずに止まります。道場の **動かす.bat** には `chcp 65001` と `set PYTHONIOENCODING=utf-8` が入っているので、このエラーは出ません。自分でbatを作る時も、この2行を入れましょう。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`æ—¥æœ¬` `ÌÈªç` のような字','UTF-8やShift_JISを別の表で読んだ','`r.encoding = r.apparent_encoding` か、正しい名前を入れる'],
  ['`UnicodeDecodeError: \x27cp932\x27`','ファイルを encoding なしで開いた','`open(..., encoding="utf-8")`'],
  ['ExcelでCSVが化ける','BOMが無い','`encoding="utf-8-sig"` で保存'],
  ['`UnicodeEncodeError` で print が止まる','黒い画面が cp932','`chcp 65001` と `PYTHONIOENCODING=utf-8`']]],
 ['h','やってみよう'],
 ['list',['最初のコードの `r.encoding = r.apparent_encoding` を `r.encoding = "cp932"` に変えて、同じ結果になるのを確かめる','わざと `r.encoding = "euc-jp"` にすると、どう化けるか見てみる','goods_bad.csv と goods_ok.csv をExcelで開いてくらべる']],
 ['task',[11]],
 ['h','まとめ'],
 ['list',['文字化けは「書いた表」と「読んだ表」のちがい','requests では `r.encoding` を直してから `r.text`。Shift_JISなら `"cp932"`','ファイルは読む時も書く時も `encoding="utf-8"`、Excel用CSVは `"utf-8-sig"`','黒い画面は `chcp 65001` と `PYTHONIOENCODING=utf-8`']]
]},

{ id:'rss', t:'RSSと公式APIを先に探す', s:'いちばん楽で、いちばん行儀がよい「お知らせ」の受け取り方', b:[
 ['h','この章でできるようになること'],
 ['list',['RSS(更新のお知らせを機械向けにまとめたデータ)が何か分かる','サイトの中からRSSを、少ない回数で探せる','RSSを読んで、新しい記事だけ見つけられる','RSS・公式API・sitemap・HTMLの使い分けが分かる']],
 ['p','ブログ・ニュース・公式サイトの「お知らせ」には、**RSS** が用意されていることがよくあります。お知らせの題・アドレス・日時だけを並べた軽いデータなので、ページを読むより相手の負担が小さく、見た目が変わってもこわれません。HTMLを読む前に、**まずRSSか公式APIが無いか** を探しましょう。'],
 ['table',[['取り方','向いている物','くわしい章'],
  ['RSS・Atom','お知らせ・ブログの新着','この章'],
  ['公式API','商品・在庫などのデータ','「公式APIとAPIキー」'],
  ['sitemap.xml','サイトのページ全体の目次と更新日','「sitemap.xmlで新しいページを見つける」'],
  ['HTMLを読む','上のどれも無い時','「BeautifulSoupで読む」']]],

 ['h','RSSを読む'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8765/feed.xml", timeout=10)
soup = BeautifulSoup(r.content, "xml")
print("フィードの名前:", soup.channel.title.get_text())
for item in soup.select("item"):
    print("-", item.title.get_text())
    print("  ", item.link.get_text())
    print("  ", item.pubDate.get_text())`],
 ['code', String.raw`フィードの名前: 練習サイトのお知らせ
- ねこまる ぬいぐるみ 抽選受付のお知らせ
   http://127.0.0.1:8765/shop/item101.html
   Sun, 22 Nov 2026 12:00:00 +0900
- 星くずアイドル 缶バッジ 予約開始日決定
   http://127.0.0.1:8765/shop/item102.html
   Sat, 21 Nov 2026 10:00:00 +0900
- 劇場版 ほしぞら列車 入場者特典 配布終了
   http://127.0.0.1:8765/shop/item103.html
   Fri, 20 Nov 2026 09:00:00 +0900`],
 ['list',['`BeautifulSoup(r.content, "xml")` … RSSは「xml」で読む。`r.content`(バイト)を渡すと、文字コードもXMLの頭の書きから判断してくれる','`<item>` 1つが記事1つ。中の `<title>` `<link>` `<pubDate>` を取り出す','`pubDate` はタグの大文字・小文字もそのまま書く(xmlで読むと区別される)']],
 ['p','`pubDate` は英語の書き方なので、日本の日時に直します。Python に付いている道具で直せます。'],
 ['code', String.raw`from email.utils import parsedate_to_datetime
d = parsedate_to_datetime("Sun, 22 Nov 2026 12:00:00 +0900")
print(d)
print(d.strftime("%Y-%m-%d %H:%M"))`],
 ['code', String.raw`2026-11-22 12:00:00+09:00
2026-11-22 12:00`],

 ['h','新しい記事だけ見つける'],
 ['p','記事の目印には `<guid>`(記事ごとに決まった番号)を使い、無ければ `<link>` を使います。「新着だけ見つける」の章と同じく、1回目は覚えるだけにします。'],
 ['code', String.raw`import json
from pathlib import Path
import requests
from bs4 import BeautifulSoup

SEEN = Path("seen_rss.json")
r = requests.get("http://127.0.0.1:8765/feed.xml", timeout=10)
r.raise_for_status()
soup = BeautifulSoup(r.content, "xml")
seen = set(json.loads(SEEN.read_text(encoding="utf-8"))) if SEEN.exists() else set()
first = not SEEN.exists()

for item in soup.select("item"):
    key = item.guid.get_text() if item.guid else item.link.get_text()   # 目印はguid、無ければlink
    if key not in seen and not first:
        print("新着:", item.title.get_text())
    seen.add(key)

SEEN.write_text(json.dumps(sorted(seen), ensure_ascii=False), encoding="utf-8")
print("1回目なので覚えただけです" if first else "見終わりました")`],
 ['p','1回目、2回目、そして seen_rss.json から1つ消してからの3回目の結果です。'],
 ['code', String.raw`1回目なので覚えただけです
見終わりました
新着: ねこまる ぬいぐるみ 抽選受付のお知らせ
見終わりました`],

 ['h','RSSの探し方(少ない回数で)'],
 ['list',['ページのどこかにRSSマーク(オレンジ色の電波の形)や「RSS」「フィード」の字がないか','F12 →「要素」で `application/rss+xml` を探す(下のコード)','それでも無ければ、よくある場所を **数か所だけ、間をあけて** ためす']],
 ['code', String.raw`from bs4 import BeautifulSoup
html = """<html><head>
<link rel="alternate" type="application/rss+xml" title="お知らせ" href="/feed.xml">
</head><body>...</body></html>"""
soup = BeautifulSoup(html, "lxml")
for link in soup.select('link[type="application/rss+xml"], link[type="application/atom+xml"]'):
    print(link.get("title"), link.get("href"))`],
 ['code', String.raw`お知らせ /feed.xml`],
 ['p','よくある場所をためす時も、robots.txt を守り、1つずつ休み、見つかったらそこでやめます。'],
 ['code', String.raw`import time
from urllib.robotparser import RobotFileParser
import requests

BASE = "http://127.0.0.1:8765"
rp = RobotFileParser(BASE + "/robots.txt")
rp.read()
for path in ["/feed", "/rss", "/rss.xml", "/feed.xml", "/atom.xml"]:
    if not rp.can_fetch("*", BASE + path):
        print(path, "robots.txt で禁止なので見ません")
        continue
    r = requests.get(BASE + path, timeout=10)
    print(path, r.status_code)
    if r.status_code in (403, 429):
        print("止められたので、さがすのをやめます")
        break
    if r.status_code == 200 and "xml" in r.headers.get("Content-Type", ""):
        print("見つかりました:", BASE + path)
        break
    time.sleep(2)                     # 1つずつ間をあける`],
 ['code', String.raw`/feed 404
/rss 404
/rss.xml 404
/feed.xml 200
見つかりました: http://127.0.0.1:8765/feed.xml`],

 ['h','Atom(RSSのなかま)'],
 ['p','`<feed>` で始まるのは **Atom** という形です。記事は `<entry>`、アドレスは `<link href="...">` の属性に入っている所がRSSとちがいます。'],
 ['code', String.raw`atom = """<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <title>ねこまる くじ 第2弾 ラインナップ公開</title>
    <link href="http://127.0.0.1:8765/news/1006"/>
    <updated>2026-11-25T10:00:00+09:00</updated>
  </entry>
</feed>"""
soup = BeautifulSoup(atom, "xml")
for e in soup.select("entry"):
    print(e.title.get_text(), e.link["href"], e.updated.get_text())`],
 ['code', String.raw`ねこまる くじ 第2弾 ラインナップ公開 http://127.0.0.1:8765/news/1006 2026-11-25T10:00:00+09:00`],

 ['h','公式APIも先に探す'],
 ['list',['「API」「開発者向け」「developers」のページがあれば、使い方と **回数の決まり** を読む','カギ(APIキー)が必要なことが多い。カギは合言葉と同じ扱い(くわしくは「公式APIとAPIキー」の章)','X(旧Twitter)の公式APIは有料。公式SNSは、公式サイトのお知らせやRSSで代わりにならないか先に考える']],
 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`item.pubdate` が None','xmlで読むと大文字・小文字を区別する','`item.pubDate` と書く'],
  ['`<item>` が0件','"lxml"(HTML用)で読んだ/Atomだった','`"xml"` で読む。Atomなら `entry`'],
  ['毎回全部が新着になる','目印を覚えていない/題を目印にした','guid か link を覚える'],
  ['RSSをさがして何十回もアクセス','候補を広げすぎ','数か所だけ、間をあけて、見つかったら終わる']]],
 ['h','やってみよう'],
 ['list',['RSSを読むコードで、日時を `parsedate_to_datetime` で「2026-11-22 12:00」の形にして出す','新しい記事だけ見つけるコードを2回動かし、seen_rss.json の中身をメモ帳で見る','練習サイトのトップページ(`/`)のHTMLに `application/rss+xml` があるか、F12でさがしてみる(無いのが正解です)']],
 ['task',[12]],
 ['h','まとめ'],
 ['list',['HTMLを読む前に、RSS・公式APIを探す','RSSは `"xml"` で読み、`item` の title・link・pubDate を使う','新着の目印は guid か link。1回目は覚えるだけ','探す時も robots.txt を守り、数か所だけ・間をあけて']]
]},

{ id:'login', t:'ログインが必要なページ', s:'自分のアカウントだけ・規約を先に・requests.Sessionで', b:[
 ['h','この章でできるようになること'],
 ['list',['ログインのしくみ(クッキー=ログインの印)が分かる','ログイン画面のフォームから、送る項目の名前を調べられる','`requests.Session` でログインして、マイページを読める','失敗やログイン切れに気づいて、止まれる','パスワードをコードに書かずに使える']],
 ['warn','ログインが必要なページを自動で見るのは、**自分のアカウントで、利用規約で自動ログイン・自動アクセスが禁止されていない時だけ** です。多くのサイトは規約で禁止しています。禁止なら使いません。他人のIDを使う・ログインをすり抜けるのは不正アクセス禁止法の違反になります。'],
 ['p','ログインに成功すると、サイトは **クッキー**(ブラウザに預ける小さな印)を渡してきます。次からのアクセスでその印を見せると「さっきログインした人だ」と分かってもらえます。`requests.Session` は、この印を覚えて自動で見せてくれる道具です。'],

 ['h','1. フォームを調べる'],
 ['p','まずログイン画面(`/login.html`)を1回取って、「どこに」「何という名前で」送るのかを調べます。F12の「要素」で見ても同じことが分かります。'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8765/login.html", timeout=10)
form = BeautifulSoup(r.text, "lxml").select_one("form")
print("送り先:", form.get("action"), " 送り方:", form.get("method"))
for inp in form.select("input"):
    print("  入力欄:", inp.get("name"), inp.get("type", "text"))`],
 ['code', String.raw`送り先: /login  送り方: post
  入力欄: user text
  入力欄: password password`],
 ['list',['`action` … 送り先のアドレス','`method="post"` … `requests.post` で送る','`name` … 送る時の項目名。この名前に合わせて `data={"user": ..., "password": ...}` を作る']],

 ['h','2. Sessionでログインして、マイページを読む'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

BASE = "http://127.0.0.1:8765"
s = requests.Session()
r = s.post(BASE + "/login", data={"user": "renshu", "password": "dojo1234"}, timeout=10)
print("返事:", r.status_code, "最後に着いた所:", r.url)
print("途中の返事:", [h.status_code for h in r.history])
print("覚えたクッキー:", s.cookies.get_dict())

r = s.get(BASE + "/mypage.html", timeout=10)
soup = BeautifulSoup(r.text, "lxml")
print(soup.select_one(".user").get_text(strip=True))
for li in soup.select("li.order"):
    print("-", li.contents[0].strip(), "→", li.select_one(".status").get_text())`],
 ['code', String.raw`返事: 200 最後に着いた所: http://127.0.0.1:8765/mypage.html
途中の返事: [302]
覚えたクッキー: {'session': 'renshu-ok'}
ようこそ、renshu さん
- ねこまる ぬいぐるみ → 発送済み
- 星くずアイドル 缶バッジ → 予約中`],
 ['list',['`s = requests.Session()` … クッキーを覚える入れ物を作る。この後は `requests.get` ではなく **`s.get`** を使う','`r.history` の `302` … 「マイページへ移ってください」という返事。requests が自動でついて行った','`li.contents[0]` … `<li>` の中の最初の文字の部分(商品名)だけを取る']],
 ['p','Sessionを使わずに `requests.get` でマイページを開くと、印が無いのでログイン画面に戻されます。'],
 ['code', String.raw`import requests
r = requests.get("http://127.0.0.1:8765/mypage.html", timeout=10)
print("Sessionなし:", r.status_code, r.url)`],
 ['code', String.raw`Sessionなし: 200 http://127.0.0.1:8765/login.html`],
 ['tip','返事は200(成功)でも、着いた所がログイン画面です。**番号だけでなく、着いたアドレス(`r.url`)や中身も確かめる** のがコツです。'],

 ['h','3. 失敗に気づいて止まる'],
 ['code', String.raw`import requests
s = requests.Session()
r = s.post("http://127.0.0.1:8765/login", data={"user": "renshu", "password": "machigai"}, timeout=10)
print(r.status_code, r.url)
if r.status_code != 200 or not r.url.endswith("/mypage.html"):
    print("ログインできませんでした。何回もためさずに、ここで止めます")`],
 ['code', String.raw`401 http://127.0.0.1:8765/login
ログインできませんでした。何回もためさずに、ここで止めます`],
 ['warn','ログインの失敗をくり返すと、アカウントがロックされることがあります。パスワードを何通りもためすのは、自分のアカウントでも不正アクセスとまちがわれる行動です。**1回失敗したら止まって、人が確かめます。**'],

 ['h','4. パスワードをコードに書かない・ログイン切れ・ログアウト'],
 ['p','パスワードは **環境変数**(PCに覚えさせておく名前つきの値)に置きます。黒い画面で1回だけ `setx DOJO_USER renshu` と `setx DOJO_PASS dojo1234` と打ち、黒い画面を開き直すと使えます。'],
 ['code', String.raw`import os
import sys
import requests

BASE = "http://127.0.0.1:8765"
user = os.environ.get("DOJO_USER")
password = os.environ.get("DOJO_PASS")
if not user or not password:
    sys.exit("DOJO_USER と DOJO_PASS が設定されていません")

def login(s):
    r = s.post(BASE + "/login", data={"user": user, "password": password}, timeout=10)
    if not r.url.endswith("/mypage.html"):
        sys.exit("ログインできませんでした。ここで止めます")

def get_mypage(s):
    r = s.get(BASE + "/mypage.html", timeout=10)
    if r.status_code in (403, 429):
        sys.exit(f"{r.status_code} が返ってきたので止めます")
    if r.url.endswith("/login.html"):          # ログインが切れて戻された
        return None
    return r

s = requests.Session()
login(s)
print("1回目:", "見られた" if get_mypage(s) else "切れていた")
s.get(BASE + "/logout", timeout=10)            # ログアウト(クッキーが消える)
print("ログアウト後:", "見られた" if get_mypage(s) else "切れていた")`],
 ['p','環境変数が無い時と、ある時の結果です。'],
 ['code', String.raw`DOJO_USER と DOJO_PASS が設定されていません`],
 ['code', String.raw`1回目: 見られた
ログアウト後: 切れていた`],
 ['list',['ログイン切れ(None)になったら、**もう一度だけ** ログインし直す。それでもだめなら止める','見終わったら `/logout` でログアウトしておくと行儀がよい','練習サイトのパスワードは練習用なのでこの章に書いていますが、本物のパスワードはコード・GitHub・人に見せる画面に書きません']],

 ['h','見えない項目(hidden)があるフォーム'],
 ['p','サイトによっては、フォームの中に `<input type="hidden">`(画面に出ない項目)があり、それも一緒に送らないとログインできません。フォームを取って、その値をそのまま足します。'],
 ['code', String.raw`from bs4 import BeautifulSoup
html = """<form method="post" action="/login">
<input type="hidden" name="token" value="a1b2c3">
<input name="user"><input name="password" type="password">
</form>"""
form = BeautifulSoup(html, "lxml").select_one("form")
data = {i["name"]: i.get("value", "") for i in form.select('input[type="hidden"]')}
data.update({"user": "renshu", "password": "dojo1234"})
print(data)`],
 ['code', String.raw`{'token': 'a1b2c3', 'user': 'renshu', 'password': 'dojo1234'}`],
 ['warn','画像認証(ゆがんだ文字を読ませる物)や2段階認証があるサイトは、「機械では入らないで」という意味です。突破しようとせず、自動化の対象から外します。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['ログインしたのにマイページが見られない','`requests.get` を使った','全部 `s.get` `s.post` にする'],
  ['200なのにログイン画面の中身','ログインが切れていた/失敗していた','`r.url` と中身で確かめる'],
  ['ログインできない','項目名がちがう/hiddenを送っていない','フォームの `name` を調べ直す'],
  ['パスワードが GitHub に出てしまった','コードに直接書いた','環境変数に置き、パスワードを変える']]],
 ['h','やってみよう'],
 ['list',['2のコードで、マイページの注文を「商品名: 状態」の形で出す','パスワードをわざとまちがえて、止まるのを確かめる','4のコードを `setx` の後で動かし、「見られた」「切れていた」が出るのを確かめる']],
 ['task',[19]],
 ['h','まとめ'],
 ['list',['自分のアカウントだけ、規約で禁止なら使わない','フォームの action・method・name を調べてから送る','`requests.Session` がクッキー(ログインの印)を覚えてくれる','成功は `r.url` と中身で確かめ、失敗したらくり返さずに止まる','パスワードは環境変数に。画像認証・2段階認証は突破しない']]
]},

{ id:'newsite', t:'新しいサイトを見張る手順(まとめ)', s:'下調べ→少ない回数で試す→ゆっくり本番。この順番でやれば迷わない', b:[
 ['h','この章でできるようになること'],
 ['list',['新しいサイトを見張る前に、何をどの順で確かめるか分かる','robots.txt・RSS・sitemap・API を、少ない回数で下調べできる','1ページだけ取って、目で確かめてから本番にできる','止まる条件と間隔を、先に決めておける']],
 ['p','ここまでの章で、道具はそろいました。この章は「新しいサイトを見張りたい」と思った時の **手順書** です。いちばん大事なのは、**いきなりたくさん取りに行かない** ことです。下調べ → 1回だけ試す → ゆっくり本番、の順に進みます。'],

 ['h','手順の一覧'],
 ['table',[['順番','やること','見る章'],
  ['1','何を知りたいか決める(新着? 値段? 在庫? 予約開始?)','全体の地図'],
  ['2','robots.txt・利用規約を確かめる(規約チェック係に頼む)','決まりと法律'],
  ['3','RSS・公式API・sitemap.xml がないか探す','RSSと公式APIを先に探す・公式APIとAPIキー・sitemap.xml'],
  ['4','F12のネットワークで隠れたJSONを探す','隠れたJSON(API)を見つける'],
  ['5','無ければHTMLの目印(セレクタ)を決める','CSSセレクタ・BeautifulSoupで読む'],
  ['6','1ページだけ取って、結果を目で確かめる','この章'],
  ['7','目印(ID)を決めて新着だけ見つける。1回目は知らせない','新着だけ見つける(差分検知)'],
  ['8','知らせる・ログ・0件警告・403/429で止まる、を付ける','知らせる・失敗に強くする'],
  ['9','間隔を決めて自動で回す。最初は長めに','自動で回す'],
  ['10','1週間ほど様子を見る。ログで0件やエラーが無いか確かめる','失敗に強くする']]],

 ['h','下調べ: 規約と robots.txt'],
 ['list',['利用規約で「自動でのアクセス」「スクレイピング」「クローリング」などが禁止されていないか読む。禁止なら、そのサイトは見張らない','robots.txt で見たい場所が Disallow(来ないで)になっていないか、Crawl-delay(間隔の指定)があるか','規約は変わることがあるので、確かめた日をメモしておく','迷ったら、自分で決めずに相談する(この道場では規約チェック係)']],
 ['p','robots.txt と、RSS・sitemap・API があるかを、**全部で4回だけ** のアクセスで調べるコードです。'],
 ['code', String.raw`# 新しいサイトの下調べ(全部で4回だけアクセスする)
import sys
import time
from urllib.robotparser import RobotFileParser
import requests

BASE = "http://127.0.0.1:8765"
WANT = ["/shop/page1.html", "/news.html", "/secret/index.html"]   # 見たい場所

rp = RobotFileParser(BASE + "/robots.txt")
rp.read()                                                         # 1回目
delay = max(rp.crawl_delay("*") or 0, 5)                          # 決まりが無くても5秒はあける
print("あける間隔:", delay, "秒")
for path in WANT:
    print(path, "OK" if rp.can_fetch("*", BASE + path) else "robots.txt で禁止 → 見ない")

for path in ["/feed.xml", "/sitemap.xml", "/api/items.json"]:      # 2〜4回目
    time.sleep(delay)
    r = requests.get(BASE + path, timeout=10)
    if r.status_code in (403, 429):
        sys.exit(f"{r.status_code} が返ってきたので下調べをやめます")
    print(path, r.status_code, "← あります" if r.status_code == 200 else "")`],
 ['code', String.raw`あける間隔: 5 秒
/shop/page1.html OK
/news.html OK
/secret/index.html robots.txt で禁止 → 見ない
/feed.xml 200 ← あります
/sitemap.xml 200 ← あります
/api/items.json 200 ← あります`],
 ['list',['`can_fetch` は、robots.txt を読んだだけで判断するので、見たい場所そのものにはアクセスしていない','練習サイトの Crawl-delay は2秒。`max(..., 5)` で、それより長い5秒をあけている','RSSやAPIが見つかったら、HTMLを読むよりそちらを使う']],

 ['h','1ページだけ試す'],
 ['p','目印(セレクタ)が決まったら、**1ページだけ** 取って、件数と中身を目で確かめます。いきなり全ページを回らないのがコツです。'],
 ['code', String.raw`import requests
from bs4 import BeautifulSoup

r = requests.get("http://127.0.0.1:8765/shop/page1.html", timeout=10)
print("返事:", r.status_code, r.encoding)
items = BeautifulSoup(r.text, "lxml").select("div.item")
print("見つかった数:", len(items))
for div in items[:2]:
    print(div["data-id"], div.select_one(".name").get_text(strip=True),
          div.select_one(".price").get_text(strip=True))`],
 ['code', String.raw`返事: 200 utf-8
見つかった数: 4
101 ねこまる ぬいぐるみ(Lサイズ) ¥3,800
102 星くずアイドル 缶バッジ(全8種) ¥550`],
 ['list',['返事の番号と文字コードを見る(化けていたら「文字化け・日本語の文字コード」の章)','ブラウザで見た数と、見つかった数が同じか','`data-id` のような、変わらない目印(ID)があるか。新着を見分けるのに使う']],

 ['h','止まる条件と間隔を先に決める'],
 ['table',[['決めること','おすすめ'],
  ['アクセスの間隔','robots.txt の Crawl-delay 以上。決まりが無くても数秒〜数十秒あける'],
  ['見張る間隔','30分〜1時間ごと。夜中は止めてもよい'],
  ['1回に取るページ数','上限を決める(例: 20ページまで)'],
  ['止まる条件','403・429 が来たら、その回はすぐ終わる。0件なら警告'],
  ['名のり','User-Agent に自分のツールだと分かる名前を付ける。ほかのブラウザのふりはしない']]],
 ['warn','止められた時に、名前やIPを変えてすり抜けるのは絶対にしません。相手の「やめて」を守るのが、長く見張りを続けるいちばんの近道です。'],

 ['h','本番は小さく始める'],
 ['list',['最初の1日は、長めの間隔(1〜2時間ごと)で動かす','ログを見て、件数・エラー・かかった時間を確かめる','1週間ほど問題がなければ、必要な分だけ間隔を短くする(短くしすぎない)','サイトの作りが変わって0件になったら、目印を直す前に、規約や robots.txt も見直す']],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['いきなり全ページ回ってエラーだらけ','試さずに本番にした','1ページだけ試してから'],
  ['HTMLを読むコードを苦労して書いた後でRSSを見つけた','下調べを飛ばした','手順3を先にやる'],
  ['しばらくして403が来るようになった','間隔が短すぎた','止まって、間隔を長く見直す'],
  ['規約が変わっていたのに気づかなかった','確かめた日を残していない','確かめた日をメモし、時々見直す']]],
 ['h','やってみよう'],
 ['list',['下調べのコードの `WANT` に、練習サイトのほかの場所(`/schedule.html` など)を足して動かす','1ページだけ試すコードを、`/shop/page2.html` に変えて件数を確かめる','課題21のグッズ見張りを開き、上の手順のどれがどこに入っているか探してみる']],
 ['tip','課題21(グッズ見張り)が、この手順を全部入れた完成形です。新しいサイト用に作る時は、課題21をひな形にして、アドレスと目印を変えるところから始めると早いです。'],
 ['task',[2,21]],
 ['h','まとめ'],
 ['list',['規約・robots.txt を先に。禁止なら見張らない','RSS・公式API・sitemap を先に探す。HTMLは最後','下調べも本番も、少ない回数・間隔をあけて','1ページだけ試して目で確かめてから本番','403・429 で止まる、0件で警告、を必ず付ける']]
]}

]);
