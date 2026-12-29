// 新しい章: Python超入門(py1〜py5)。「決まりと法律」の後ろに入る
window.LESSONS = (window.LESSONS || []).concat([

{ id:'py1', t:'Python超入門1 変数・文字・数字・print', s:'プログラムの「箱」と「表示」から始めよう', after:'rules', b:[
 ['h','この章でできるようになること'],
 ['list',['`print()` で画面に文字や数字を出せる','変数(値を入れておく名前つきの箱)を作って使える','文字(str)と数字(int・float)のちがいが分かり、変換できる','値段の「¥1,980」から数字だけを取り出す下ごしらえができる']],
 ['p','スクレイピングのプログラムは、むずかしそうに見えても、中身は「ページを取る → 文字を取り出す → 整える → 保存する」のくり返しです。その土台になるのが、この章の **変数** と **文字・数字** です。ここが分かると、後の章のコードが「読める」ようになります。あせらず、1つずつ動かしてみましょう。'],

 ['h','動かし方のおさらい'],
 ['list',['`C:\\AI_projects\\scraping_dojo\\my_code\\renshu.py` をメモ帳で開く','この章のコードを貼りつけて保存(上書き)','同じフォルダの **動かす.bat** をダブルクリック','黒い画面に結果が出る。まちがえても、PCが壊れることはありません']],
 ['tip','コードの行の先頭にある `#` から後ろは **コメント**(メモ書き)です。Pythonは読み飛ばすので、日本語で自由に書いて大丈夫です。'],

 ['h','print で画面に出す'],
 ['p','`print()` は「かっこの中身を画面に出して」という命令です。文字は `"` (ダブルクォート)ではさみます。数字はそのまま書きます。'],
 ['code', String.raw`print("こんにちは")
print(3800)
print("値段は", 3800, "円です")   # カンマで区切ると、間にスペースが入る`],
 ['p','動かすと、こう出ます。'],
 ['code', String.raw`こんにちは
3800
値段は 3800 円です`],

 ['h','変数 = 名前のついた箱'],
 ['p','**変数** は、値を入れておく箱です。`名前 = 値` と書くと、右の値が左の名前の箱に入ります。数学の「イコール」ではなく、「右を左に入れる」という意味なので注意しましょう。'],
 ['code', String.raw`name = "ねこまる ぬいぐるみ"
price = 3800
print(name)
print(price)
print(name, price)`],
 ['code', String.raw`ねこまる ぬいぐるみ
3800
ねこまる ぬいぐるみ 3800`],
 ['list',['1行目: `name` という箱に、文字「ねこまる ぬいぐるみ」を入れる','2行目: `price` という箱に、数字 3800 を入れる','3〜5行目: 箱の中身を画面に出す。`print(name)` と書くと、「name」という字ではなく **中身** が出る']],
 ['tip','変数の名前は、英語の小文字と `_` (アンダーバー)で付けるのがふつうです。`item_price`、`shop_url` のように、中身が分かる名前にすると、後で読み返した時に助かります。'],

 ['h','文字(str)と数字(int・float)'],
 ['p','Pythonの値には **型**(しゅるい)があります。スクレイピングでいちばん出てくるのは次の3つです。'],
 ['table',[['型','読み方','例','できること'],
  ['str','ストリング(文字)','"在庫あり" "1980"','つなげる・切り取る・置きかえる'],
  ['int','イント(整数)','3800 0 -5','足し算・引き算・くらべる'],
  ['float','フロート(小数)','4180.0 0.5','小数の計算']]],
 ['code', String.raw`price = 3800
tax = price * 1.1        # * はかけ算
print(tax)
print(int(tax))          # int() で小数点より下を切り捨てて整数にする
print(type(price), type("ねこ"), type(tax))
print(10 / 3, 10 // 3, 10 % 3)   # わり算 / 切り捨てのわり算 / あまり`],
 ['code', String.raw`4180.0
4180
<class 'int'> <class 'str'> <class 'float'>
3.3333333333333335 3 1`],
 ['p','`type()` は「この値は何の型？」を教えてくれます。困った時に `print(type(x))` を入れると、原因が分かることが多いです。'],

 ['h','いちばん大事: 「1980」は文字かもしれない'],
 ['p','Webページから取り出した物は、**見た目が数字でも全部「文字」** です。文字どうしの `+` は「つなげる」になるので、計算したい時は `int()` で数字に変えます。'],
 ['code', String.raw`print("1980" + "100")        # 文字どうし → つながる
print(int("1980") + 100)     # 数字に変えてから足す`],
 ['code', String.raw`1980100
2080`],
 ['warn','`int("1,980")` のように **カンマや ¥ が入った文字** は、そのままでは数字にできずエラーになります。先に取りのぞきます(下の「文字の便利な道具」)。'],

 ['h','f文字列で、きれいに表示する'],
 ['p','文字の前に `f` を付けると、`{ }` の中に変数を書けます。`:,` を付けると3けたごとのカンマが入ります。通知の文面を作る時によく使います。'],
 ['code', String.raw`name = "ねこまる ぬいぐるみ"
price = 3800
print(f"{name} は {price:,} 円")`],
 ['code', String.raw`ねこまる ぬいぐるみ は 3,800 円`],

 ['h','文字の便利な道具'],
 ['table',[['書き方','すること','例 → 結果'],
  ['`len(s)`','文字の数','`len("ねこまる ぬいぐるみ")` → 10(スペースも1文字)'],
  ['`s.strip()`','前後の空白・改行を消す','`"  在庫あり \\n".strip()` → `在庫あり`'],
  ['`s.replace(a, b)`','a を b に置きかえる','`"¥1,980".replace("¥", "")` → `1,980`'],
  ['`a in s`','s の中に a があるか','`"在庫" in "在庫あり"` → True'],
  ['`s[0]` `s[-1]` `s[0:3]`','1文字目・最後の1文字・最初の3文字','`"ねこまる"[0:3]` → `ねこま`']]],
 ['code', String.raw`raw = "¥1,980"
clean = raw.replace("¥", "").replace(",", "")   # ¥ とカンマを消す
print(clean)
print(int(clean) + 100)`],
 ['code', String.raw`1980
2080`],
 ['tip','`.replace()` は何個でもつなげられます。左から順に1つずつ置きかえていきます。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`NameError: name ... is not defined`','変数を作る前に使った/名前の打ちまちがい','上の行で作っているか、つづりが同じか確かめる'],
  ['`TypeError: can only concatenate str (not "int") to str`','文字と数字を `+` でつないだ','`str(数字)` で文字にするか、f文字列を使う'],
  ['`1980100` のように変な数字になる','文字どうしを足してつないだ','`int()` で数字にしてから足す'],
  ['`ValueError: invalid literal for int()`','カンマや ¥ が入った文字を `int()` した','`.replace()` で取りのぞいてから'],
  ['`"` が全角の `”` になっている','日本語入力のまま打った','半角に直す(コードは記号もぜんぶ半角)']]],

 ['h','やってみよう'],
 ['list',['自分の好きな商品名と値段を変数に入れて、f文字列で「○○ は ○,○○○ 円」と出してみる','`"税込 2,178円"` から数字の 2178 を取り出して、100円引きの値段を出してみる(ヒント: `.replace()` を3回)','`len()` で「星くずアイドル 新曲CD 初回限定盤」が何文字か数えてみる']],
 ['p','答えが合わなくても大丈夫です。エラーが出たら、5番目の「エラーの読み方」の章でくわしく読み方を練習します。'],

 ['h','まとめ'],
 ['list',['`print()` で画面に出す。困ったら print で中身を見るのが基本','`名前 = 値` で変数(箱)に入れる','ページから取った物は見た目が数字でも **文字**。計算する前に `int()`','¥ やカンマは `.replace()` で消してから数字にする','f文字列 `f"{price:,}円"` で読みやすく表示できる']]
]},

{ id:'py2', t:'Python超入門2 リストと辞書', s:'たくさんの商品をまとめて持つ入れ物', after:'py1', b:[
 ['h','この章でできるようになること'],
 ['list',['リスト(順番に並んだ入れ物)を作って、取り出し・追加ができる','辞書(名前つきの入れ物)で「商品名・値段・在庫」を1つにまとめられる','「辞書のリスト」= スクレイピングの結果の形が読める','セット(重なりなしの入れ物)で「もう見た商品か」を調べられる']],
 ['p','1つのページには、商品がたくさん並んでいます。1個ずつ変数を作っていたらきりがありません。そこで使うのが **リスト** と **辞書** です。スクレイピングで取ったデータは、ほとんどが「辞書のリスト」の形になります。この形が読めると、JSONやAPIの章もすっと入ってきます。'],

 ['h','リスト = 順番に並んだ入れ物'],
 ['p','`[ ]` (角かっこ)の中に、カンマで区切って並べます。何番目かを指定して取り出します。**数え方は0から** なので注意しましょう。'],
 ['code', String.raw`items = ["ぬいぐるみ", "アクスタ", "缶バッジ"]
print(items[0])        # 1番目(0から数える)
print(len(items))      # いくつ入っているか
items.append("Tシャツ")  # 後ろに足す
print(items)
print(items[-1])       # 最後の1つ`],
 ['code', String.raw`ぬいぐるみ
3
['ぬいぐるみ', 'アクスタ', '缶バッジ', 'Tシャツ']
Tシャツ`],
 ['table',[['書き方','すること'],
  ['`items[0]`','1番目を取り出す(0から数える)'],
  ['`items[-1]`','最後を取り出す'],
  ['`items.append(x)`','後ろに x を足す'],
  ['`len(items)`','いくつ入っているか'],
  ['`x in items`','x が入っているか(True/False)'],
  ['`sorted(nums)` `max(nums)` `min(nums)`','小さい順に並べる・いちばん大きい・いちばん小さい']]],
 ['code', String.raw`prices = [3800, 1200, 2420]
print(sorted(prices))
print(max(prices))`],
 ['code', String.raw`[1200, 2420, 3800]
3800`],

 ['h','辞書 = 名前(キー)つきの入れ物'],
 ['p','`{ }` (波かっこ)の中に `"キー": 値` を並べます。リストが「何番目」で取り出すのに対して、辞書は **名前で取り出す** ので、「この商品の値段」のような持ち方にぴったりです。'],
 ['code', String.raw`item = {"id": 101, "name": "ぬいぐるみ", "price": 3800}
print(item["name"])
item["stock"] = "在庫あり"    # 新しいキーを足す(あれば上書き)
print(item)
print(list(item.keys()))     # キーの一覧`],
 ['code', String.raw`ぬいぐるみ
{'id': 101, 'name': 'ぬいぐるみ', 'price': 3800, 'stock': '在庫あり'}
['id', 'name', 'price', 'stock']`],

 ['h','無いかもしれないキーは .get() で'],
 ['p','`item["color"]` のように **無いキー** を角かっこで取ろうとするとエラー(KeyError)で止まります。Webのデータは「ある商品には色があるが、別の商品には無い」ことがよくあるので、`.get()` を使うと安全です。'],
 ['code', String.raw`item = {"id": 101, "name": "ぬいぐるみ"}
print(item.get("color"))            # 無ければ None(なにもない、という印)
print(item.get("color", "なし"))     # 無い時に使う値を決められる`],
 ['code', String.raw`None
なし`],

 ['h','辞書のリスト = スクレイピングの結果の形'],
 ['p','商品1つを辞書にして、それをリストに並べたのが「辞書のリスト」です。練習サイトの `/api/items.json` もこの形をしています。'],
 ['code', String.raw`shop = [
    {"id": 101, "name": "ぬいぐるみ", "price": 3800},
    {"id": 102, "name": "アクスタ", "price": 1200},
]
print(shop[1]["price"])     # 2番目の商品の、値段
print(shop[0]["name"])      # 1番目の商品の、名前`],
 ['code', String.raw`1200
ぬいぐるみ`],
 ['p','`shop[1]["price"]` は「左から読む」と分かりやすいです。shop の → 1番(2つ目)の → price。'],

 ['h','文字とリストの行き来: split と join'],
 ['code', String.raw`print("a,b,c".split(","))                 # 文字をカンマで切ってリストに
items = ["ぬいぐるみ", "アクスタ", "缶バッジ"]
print(" / ".join(items))                  # リストを「 / 」でつないで1つの文字に`],
 ['code', String.raw`['a', 'b', 'c']
ぬいぐるみ / アクスタ / 缶バッジ`],
 ['tip','通知の文面に商品名を並べる時は `"\\n".join(names)` (改行でつなぐ)がよく使われます。'],

 ['h','セット = 重なりなしの入れ物(見た商品を覚える)'],
 ['p','「新着だけ知らせる」ためには、**もう見た商品のID** を覚えておく必要があります。その時に便利なのが **セット** です。同じ物を2回入れても1つだけになり、「入っているか」を調べるのがとても速いです。'],
 ['code', String.raw`seen = {101, 102}
print(103 in seen)   # 103 はもう見た？
seen.add(103)
seen.add(103)        # 2回足しても1つだけ
print(len(seen))`],
 ['code', String.raw`False
3`],
 ['warn','空のセットは `{}` ではなく `set()` と書きます。`{}` は空の **辞書** になってしまいます。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`IndexError: list index out of range`','リストに無い番号を取ろうとした(3個しか無いのに items[3])','`len()` で数を確かめる。0から数えるので最後は len-1'],
  ['`KeyError: \x27color\x27`','辞書に無いキーを角かっこで取った','`.get("color")` を使う。キーのつづり(大文字小文字)を確かめる'],
  ['1番目を取りたいのに2番目が出る','`items[1]` と書いた','1番目は `items[0]`'],
  ['セットのつもりが辞書になる','空を `{}` で作った','`set()` で作る']]],

 ['h','やってみよう'],
 ['list',['自分のほしいグッズを3つ、リストに入れて、`len()` と `items[-1]` を出してみる','「名前・値段・発売日」を持つ辞書を2つ作り、リストに入れて、2つ目の発売日を出してみる','`seen = set()` から始めて、101, 102, 101 の順に add し、最後に `len(seen)` が 2 になることを確かめる']],

 ['h','まとめ'],
 ['list',['リスト `[ ]` は順番、取り出しは0から','辞書 `{ }` は名前で取り出す。無いかもしれないキーは `.get()`','スクレイピングの結果は「辞書のリスト」になることが多い','「もう見た?」を調べるのはセット。空は `set()`']]
]},

{ id:'py3', t:'Python超入門3 ifとfor', s:'「もし〜なら」と「くり返し」', after:'py2', b:[
 ['h','この章でできるようになること'],
 ['list',['`if` で「値段が3000円以上なら」のように場合分けできる','`for` でリストの中身を1つずつ取り出して処理できる','合計・数え上げ・しぼりこみ(安い物だけ)ができる','字下げ(行の先頭のスペース)のルールが分かる']],
 ['p','スクレイピングでは、「ページの商品を **1つずつ**(for)見て、**新しい物なら**(if)知らせる」という形がいつも出てきます。この2つが使えると、自分で見張りの決まりを書けるようになります。'],

 ['h','if = もし〜なら'],
 ['code', String.raw`price = 1200
if price >= 3000:
    print("高い")
elif price >= 1000:
    print("ふつう")
else:
    print("安い")`],
 ['code', String.raw`ふつう`],
 ['list',['`if 条件:` の **コロン** を忘れない','その下の行は **スペース4つ** 下げる(字下げ)。字下げされた所だけが「もし〜なら」の中身','`elif` は「そうでなくて、もし〜なら」、`else` は「どれでもなければ」']],
 ['table',[['書き方','意味'],['`a == b`','同じ(イコール2つ)'],['`a != b`','ちがう'],['`a >= b` `a <= b`','以上・以下'],['`a > b` `a < b`','より大きい・より小さい'],['`"在庫" in text`','text の中に「在庫」がある'],['`条件1 and 条件2`','両方そう'],['`条件1 or 条件2`','どちらかそう'],['`not 条件`','そうではない']]],
 ['warn','`=` が1つは「箱に入れる」、`==` が2つは「同じか調べる」です。`if price = 3000:` はエラーになります。'],

 ['h','for = 1つずつ取り出してくり返す'],
 ['code', String.raw`items = ["ぬいぐるみ", "アクスタ", "缶バッジ"]
for x in items:
    print("-", x)`],
 ['code', String.raw`- ぬいぐるみ
- アクスタ
- 缶バッジ`],
 ['p','`for x in items:` は「items から1つずつ取り出して x に入れ、字下げした所をくり返す」という意味です。x の名前は自由ですが、`item`、`name` など中身が分かる名前がおすすめです。'],
 ['p','番号も一緒にほしい時は `enumerate()` を使います。'],
 ['code', String.raw`for i, x in enumerate(items, start=1):
    print(i, x)`],
 ['code', String.raw`1 ぬいぐるみ
2 アクスタ
3 缶バッジ`],

 ['h','for と if を組み合わせる'],
 ['code', String.raw`for p in [3800, 1200, 980]:
    if p >= 3000:
        print(p, "高い")
    elif p >= 1000:
        print(p, "ふつう")
    else:
        print(p, "安い")`],
 ['code', String.raw`3800 高い
1200 ふつう
980 安い`],
 ['p','for の中に if を入れると、字下げが2段(スペース8つ)になります。字下げの深さで「どこまでが中身か」を表すのがPythonの決まりです。'],

 ['h','合計・数え上げ・しぼりこみ'],
 ['code', String.raw`prices = [3800, 1200, 980]
total = 0
for p in prices:
    total += p          # total = total + p と同じ
print(total)

cheap = []
for p in prices:
    if p < 2000:
        cheap.append(p)
print(cheap)`],
 ['code', String.raw`5980
[1200, 980]`],
 ['tip','慣れてきたら、しぼりこみは `cheap = [p for p in prices if p < 2000]` と1行でも書けます(リスト内包表記)。最初は上の長い書き方で十分です。'],

 ['h','とばす(continue)・やめる(break)'],
 ['code', String.raw`for p in [3800, 0, 1200]:
    if p == 0:
        continue      # 0円(値段が取れなかった)はとばして次へ
    print(p)`],
 ['code', String.raw`3800
1200`],
 ['p','`break` は「くり返しをそこでやめる」です。後の章で「403が返ってきたら、そこで止まる」という大事な決まりを書く時に使います。'],
 ['code', String.raw`import time
import requests

for path in ["/robots.txt", "/status/403", "/news.html"]:
    r = requests.get("http://127.0.0.1:8765" + path, timeout=10)
    print(path, r.status_code)
    if r.status_code in (403, 429):
        print("アクセスを断られたので止まります")
        break
    time.sleep(2)     # 練習サイトの Crawl-delay は2秒`],
 ['code', String.raw`/robots.txt 200
/status/403 403
アクセスを断られたので止まります`],
 ['p','3つ目の `/news.html` には行かずに止まっています。本物のサイトでも、**断られたらそれ以上アクセスしない** のが守るべきマナーです。'],

 ['h','range と while'],
 ['code', String.raw`for i in range(3):     # 0, 1, 2 の3回
    print(i)`],
 ['code', String.raw`0
1
2`],
 ['p','`while 条件:` は「条件がそうである間ずっとくり返す」です。止まる条件を書きわすれると永久に終わらないので、スクレイピングでは **for を使う** ほうが安全です(ページ送りも「最大10ページまで」のように for で書きます)。'],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['`IndentationError: expected an indented block`','if や for の次の行を字下げしていない','スペース4つ下げる'],
  ['`SyntaxError: invalid syntax`(ifの行)','コロン `:` を忘れた/`=` を1つにした','`if price >= 3000:` の形に直す'],
  ['最後の1つだけしか print されない','print の字下げが浅く、for の外に出ている','print を for の中(1段下げ)に入れる'],
  ['合計が毎回0にもどる','`total = 0` を for の中に書いた','for の前に1回だけ書く'],
  ['終わらない','while の止まる条件が来ない','Ctrl+C で止める。for に書きかえる']]],

 ['h','やってみよう'],
 ['list',['`[3800, 1200, 980, 2420]` の中で 2000円以上の物だけ数えて「2個」と出す','名前のリストを for で回し、「アクスタ」が入っている時だけ「見つけた！」と出す','上の「403で止まる」コードを練習サイトで動かし、3つ目に行かないことを確かめる(黒い画面の記録も見てみよう)']],

 ['h','まとめ'],
 ['list',['`if 条件:` + 字下げ で場合分け。`==` は2つ','`for x in リスト:` で1つずつ処理','合計は for の前に `total = 0`','403・429が来たら `break` で止まる','くり返しは while より for のほうが安全']]
]},

{ id:'py4', t:'Python超入門4 関数とファイルの読み書き', s:'同じ処理をまとめる・結果を残す', after:'py3', b:[
 ['h','この章でできるようになること'],
 ['list',['`def` で自分の関数(処理のまとまり)を作れる','引数(関数にわたす値)と return(返す値)が分かる','テキストファイルの書きこみ・読みこみ・追記ができる','JSONファイルで「見た商品のID」を保存して、次の回に読み出せる','`import` で道具(モジュール)を使える']],
 ['p','見張りのプログラムは、同じ処理(値段を数字にする、1ページ取る…)を何回も使います。**関数** にまとめておくと、1か所直すだけで全部に効くようになります。そして、前の回の結果を **ファイル** に残しておけば、「前回とくらべて新しい物だけ」が分かります。'],

 ['h','関数を作る'],
 ['code', String.raw`def with_tax(price):
    return int(price * 1.1)

print(with_tax(1000))
print(with_tax(3800))`],
 ['code', String.raw`1100
4180`],
 ['list',['`def 名前(引数):` で関数を作り始める。中身は字下げ','`price` は **引数**。呼ぶ時にわたした値(1000 や 3800)が入る','`return` で答えを返す。呼んだ所 `with_tax(1000)` が、その答えに置きかわる','def を書いただけでは動かない。`with_tax(1000)` と **呼んだ時** に動く']],

 ['h','いろいろな引数'],
 ['code', String.raw`def label(name, price, unit="円"):
    return f"{name}: {price:,}{unit}"

print(label("アクスタ", 1200))
print(label("CD", 2420, unit=" yen"))`],
 ['code', String.raw`アクスタ: 1,200円
CD: 2,420 yen`],
 ['p','`unit="円"` のように書くと、わたさなかった時に使う値(初期値)を決められます。'],

 ['h','実用: 値段の文字を数字にする関数'],
 ['p','この関数は、後の章でもそのまま使えます。数字の文字だけを集めてつなぎ、1つも無ければ `None` を返します。'],
 ['code', String.raw`def to_number(text):
    digits = "".join(ch for ch in text if ch.isdigit())
    if digits == "":
        return None          # 「価格未定」など、数字が無い時
    return int(digits)

print(to_number("¥1,980"))
print(to_number("価格未定"))`],
 ['code', String.raw`1980
None`],
 ['warn','この関数は「数字だけを全部つなぐ」ので、「税込 2,178円(本体 1,980円)」のように数字が2つある文字だと 21781980 になってしまいます。そういう時は「正規表現」の章の方法を使います。'],

 ['h','ファイルに書く・読む'],
 ['p','`open()` でファイルを開き、`with` を使うと、終わった時に自動で閉じてくれます。日本語を扱うので **`encoding="utf-8"` を必ず付けます**。'],
 ['table',[['open の2つ目','意味'],['`"w"`','書きこみ(前の中身は **消える**)'],['`"a"`','追記(後ろに足す)'],['書かない','読みこみ']]],
 ['code', String.raw`with open("memo.txt", "w", encoding="utf-8") as f:
    f.write("ぬいぐるみ\n")       # \n は改行
    f.write("アクスタ\n")

with open("memo.txt", encoding="utf-8") as f:
    for line in f:                  # 1行ずつ読む
        print("[" + line.strip() + "]")`],
 ['code', String.raw`[ぬいぐるみ]
[アクスタ]`],
 ['p','ファイルは、`renshu.py` と同じ `my_code` フォルダにできます(動かす.bat がそのフォルダで動かすため)。メモ帳で開いて中身を見てみましょう。'],
 ['code', String.raw`with open("memo.txt", "a", encoding="utf-8") as f:
    f.write("缶バッジ\n")          # 追記なので前の2行は残る

with open("memo.txt", encoding="utf-8") as f:
    print(f.read().splitlines())    # 全部読んで、行ごとのリストに`],
 ['code', String.raw`['ぬいぐるみ', 'アクスタ', '缶バッジ']`],

 ['h','import で道具を使う'],
 ['p','Pythonには、最初から入っている道具(モジュール)がたくさんあります。`import 名前` と書くと使えるようになります。'],
 ['table',[['モジュール','使いみち'],['`time`','`time.sleep(2)` で2秒休む(アクセスの間をあける)'],['`json`','JSONファイルの読み書き'],['`os`','ファイルがあるか調べる'],['`csv`','CSVファイル(Excelで開ける表)'],['`datetime`','今の日時'],['`re`','正規表現(文字のパターン探し)'],['`requests`','Webページを取る(あとから入れた道具)']]],

 ['h','実用: 見た商品のIDをJSONで残す'],
 ['p','これが「新着だけ知らせる」の土台です。プログラムが終わってもIDがファイルに残るので、次に動かした時に読み出せます。'],
 ['code', String.raw`import json
import os

FILE = "seen_py4.json"

def load_seen():
    if not os.path.exists(FILE):      # 1回目はファイルが無い
        return set()
    with open(FILE, encoding="utf-8") as f:
        return set(json.load(f))

def save_seen(seen):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(sorted(seen), f, ensure_ascii=False, indent=2)

seen = load_seen()
print("前に見たID:", sorted(seen))
for item_id in [101, 102, 103]:
    if item_id not in seen:
        print("新しい!", item_id)
        seen.add(item_id)
save_seen(seen)`],
 ['p','1回目と2回目で、出る物が変わります。'],
 ['code', String.raw`(1回目)
前に見たID: []
新しい! 101
新しい! 102
新しい! 103

(2回目)
前に見たID: [101, 102, 103]`],
 ['tip','セットはそのままではJSONにできないので、`sorted(seen)` でリストにしてから保存し、読む時に `set()` でもどしています。'],

 ['h','やってみよう(練習サイト)'],
 ['p','練習サイトを動かしてから、robots.txt を取ってファイルに保存してみましょう。'],
 ['code', String.raw`import requests

r = requests.get("http://127.0.0.1:8765/robots.txt", timeout=10)
print(r.status_code)
with open("robots_copy.txt", "w", encoding="utf-8") as f:
    f.write(r.text)
print("保存しました")`],
 ['code', String.raw`200
保存しました`],
 ['list',['`my_code` フォルダに robots_copy.txt ができているか確かめる','上の seen_py4.json のコードを2回動かし、2回目は「新しい!」が出ないことを確かめる','seen.json を消してもう一度動かすと、また全部「新しい!」になることを確かめる']],

 ['h','よくあるまちがいと直し方'],
 ['table',[['こうなった','原因','直し方'],
  ['関数を書いたのに何も出ない','def だけで、呼んでいない','`with_tax(1000)` のように呼ぶ。print も忘れずに'],
  ['答えが `None` になる','関数に return を書いていない','`return 答え` を書く'],
  ['`FileNotFoundError`','そのファイルが無い/置き場所がちがう','`os.path.exists()` で先に調べる。フォルダを確かめる'],
  ['ファイルの中身が文字化け','encoding を付けていない','`encoding="utf-8"` を付ける'],
  ['前の中身が消えた','`"w"` で開いた','足したい時は `"a"`']]],

 ['h','まとめ'],
 ['list',['`def 名前(引数):` で作り、`return` で答えを返す。呼ばないと動かない','ファイルは `with open(..., encoding="utf-8")` で開く','`"w"` は上書き、`"a"` は追記','見たIDはJSONに保存しておけば、次の回に読み出せる']]
]},

{ id:'py5', t:'Python超入門5 エラーの読み方と調べ方', s:'赤い文字はこわくない。下から読めばいい', after:'py4', b:[
 ['h','この章でできるようになること'],
 ['list',['Traceback(エラーの報告)のどこを読めばいいか分かる','よく出る12個のエラーの意味と直し方が分かる','`try` / `except` で、エラーが出ても止まらないようにできる','調べる時・人(AI)に聞く時に、何を伝えればいいか分かる']],
 ['p','プログラムを書いていると、エラーは毎日のように出ます。プロでも同じです。エラーは「ここがおかしいよ」とPythonが教えてくれる **ヒント** なので、読み方さえ分かれば、こわがる必要はありません。'],

 ['h','Traceback は「下から」読む'],
 ['code', String.raw`Traceback (most recent call last):
  File "C:\AI_projects\scraping_dojo\my_code\renshu.py", line 3, in <module>
    print(int(price) + 100)
ValueError: invalid literal for int() with base 10: '1,980'`],
 ['list',['**いちばん下の行** がいちばん大事。`ValueError`(エラーの名前)と、その理由','その上の `line 3` が「何行目でおきたか」','`print(int(price) + 100)` が、その行の中身','長いTracebackでも、まず **いちばん下** → 次に **自分のファイル名(renshu.py)が出ている行** を探す']],
 ['p','上の例なら「3行目で、`1,980` という文字を int にしようとして失敗した」と分かります。カンマを取ればいいですね。'],
 ['tip','requests の中でおきたエラーは、Tracebackが何十行にもなります。途中の `site-packages\\requests\\...` という行は道具の中の話なので、読み飛ばしてかまいません。'],

 ['h','よく出るエラー12個'],
 ['table',[['エラーの名前','意味','よくある原因と直し方'],
  ['`SyntaxError`','書き方がおかしい','かっこやクォートの閉じわすれ、コロンわすれ、全角の記号'],
  ['`IndentationError`','字下げがおかしい','if/for/def の次の行を下げる。スペースとタブを混ぜない'],
  ['`NameError`','その名前を知らない','打ちまちがい・作る前に使った・import わすれ'],
  ['`TypeError`','型が合わない','文字と数字を足した → `int()` か `str()`'],
  ['`ValueError`','値の中身がだめ','`int("1,980")` → カンマを取る'],
  ['`IndexError`','リストに無い番号','`len()` を確かめる。0件の時に `[0]` を取った'],
  ['`KeyError`','辞書に無いキー','`.get()` を使う。つづりを確かめる'],
  ['`AttributeError: \x27NoneType\x27 ...`','None に対して操作した','select_one が何も見つけられなかった → セレクタを確かめ、`if el:` で守る'],
  ['`FileNotFoundError`','ファイルが無い','置き場所・名前を確かめる'],
  ['`ModuleNotFoundError`','道具が入っていない/名前ちがい','`pip install 名前`。つづり(requests を reqests 等)'],
  ['`requests.exceptions.ConnectionError`','相手につながらない','練習サイトを動かしていない・アドレスちがい'],
  ['`requests.exceptions.ReadTimeout`','返事がおそくて時間切れ','少し待ってやり直す。何度も続くなら今日はやめる']]],

 ['h','実物を見てみよう'],
 ['p','わざとエラーを出してみます。1つずつ renshu.py に貼って動かし、いちばん下の行を読んでみましょう。'],
 ['code', String.raw`items = ["ぬいぐるみ"]
print(items[3])`],
 ['code', String.raw`IndexError: list index out of range`],
 ['code', String.raw`d = {"name": "アクスタ"}
print(d["price"])`],
 ['code', String.raw`KeyError: 'price'`],
 ['code', String.raw`print("a"`],
 ['code', String.raw`SyntaxError: '(' was never closed`],
 ['p','次は、練習サイトを **止めた状態で** 動かしてみてください。'],
 ['code', String.raw`import requests
requests.get("http://127.0.0.1:8765/", timeout=10)`],
 ['code', String.raw`requests.exceptions.ConnectionError: HTTPConnectionPool(host='127.0.0.1', port=8765): Max retries exceeded ... 対象のコンピューターによって拒否されたため、接続できませんでした。`],
 ['p','「拒否された」とありますが、こわいことではなく「その住所で待っている相手がいない」という意味です。練習サイトを動かせば直ります。'],

 ['h','エラーになる返事(403など)は、自分で調べる'],
 ['p','requests は、相手が 403 や 404 を返しても **エラーにはなりません**(返事は返事として受け取る)。`r.raise_for_status()` を呼ぶと、400番台・500番台の時だけエラーにしてくれます。'],
 ['code', String.raw`import requests
r = requests.get("http://127.0.0.1:8765/status/403", timeout=10)
print(r.status_code)
r.raise_for_status()`],
 ['code', String.raw`403
requests.exceptions.HTTPError: 403 Client Error: Forbidden for url: http://127.0.0.1:8765/status/403`],

 ['h','try / except = エラーが出た時の動きを決める'],
 ['p','見張りのプログラムは、1つ失敗しただけで全部止まると困ります。`try:` の中でエラーが出たら、`except` の中に飛んで、決めておいた動きをします。'],
 ['code', String.raw`def to_int(text):
    try:
        return int(text.replace(",", ""))
    except ValueError:
        print("数字にできませんでした:", text)
        return None

print(to_int("1,980"))
print(to_int("価格未定"))`],
 ['code', String.raw`1980
数字にできませんでした: 価格未定
None`],
 ['code', String.raw`import requests

try:
    r = requests.get("http://127.0.0.1:8765/api/slow.json", timeout=1)
    print(r.status_code)
except requests.exceptions.Timeout:
    print("時間切れでした。今回はあきらめて、次の回にまかせます")`],
 ['code', String.raw`時間切れでした。今回はあきらめて、次の回にまかせます`],
 ['warn','`except:` だけ(エラーの名前なし)で全部にぎりつぶすと、本当のまちがいに気づけなくなります。**予想できるエラーだけ** 名前を書いてつかまえ、それ以外は止まるようにしておきます。'],
 ['warn','try/except は「403や429をくぐりぬけるため」の物ではありません。断られた時は、except の中で **止まる** のが正しい使い方です。'],

 ['h','調べ方・聞き方'],
 ['list',['いちばん下の行(エラーの名前+理由)をそのままコピーして検索する','自分のファイル名・自分の変数名は検索から外す(他の人には関係ないので)','AIや人に聞く時は ①やりたいこと ②コード ③Tracebackの全部 ④何を試したか の4つを伝える','`print()` で途中の値を出してみる。「思っていた値か」を1つずつ確かめるのがいちばん早い']],

 ['h','やってみよう'],
 ['list',['上の「わざとエラー」を3つ動かして、いちばん下の行を声に出して読む','練習サイトを止めて requests.get を動かし、ConnectionError を見る。動かしてもう一度ためす','`/status/403` を取って、403 の時だけ「止まります」と出して終わるコードを、try を使わずに if で書いてみる']],

 ['h','まとめ'],
 ['list',['Tracebackは **いちばん下** と **自分のファイルの行番号** を見る','エラーの名前で原因の見当がつく(表を見返そう)','403・404は requests ではエラーにならない。`status_code` を自分で見る','try/except は予想できるエラーだけ。断られたら止まる','聞く時は「やりたいこと・コード・Traceback全部・試したこと」']]
]}

]);
