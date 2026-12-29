// build_tasks.py が作るファイル。直接書きかえない
window.TASKS = [
 {
  "n": 1,
  "file": "t01_hajime.py",
  "c": "requests",
  "t": "ページを1つ取ってくる",
  "goal": "練習サイトのトップページを取って、返事の番号とページの題名を出す。",
  "expect": "返事の番号: 200 / ページの題名: 練習サイト",
  "hint": "requests.get(アドレス, timeout=10) で取り、BeautifulSoup の soup.title で題名",
  "code": "# 課題1: ページを1つ取ってくる\nimport requests\nfrom bs4 import BeautifulSoup\n\nurl = \"http://127.0.0.1:8765/\"\nr = requests.get(url, timeout=10)\nprint(\"返事の番号:\", r.status_code)        # 200 なら成功\nsoup = BeautifulSoup(r.text, \"lxml\")\nprint(\"ページの題名:\", soup.title.get_text())\n"
 },
 {
  "n": 2,
  "file": "t02_robots.py",
  "c": "rules",
  "t": "robots.txt で「来ていいか」を確かめる",
  "goal": "3つの場所について、取ってよいかと、あける間隔を出す。",
  "expect": "/secret/index.html だけ「取ってはダメ」、間隔は 2 秒",
  "hint": "urllib.robotparser の RobotFileParser。can_fetch と crawl_delay",
  "code": "# 課題2: robots.txt で「来ていいか」を確かめる\nfrom urllib.robotparser import RobotFileParser\n\nrp = RobotFileParser()\nrp.set_url(\"http://127.0.0.1:8765/robots.txt\")\nrp.read()\n\nfor path in [\"/shop/page1.html\", \"/api/items.json\", \"/secret/index.html\"]:\n    ok = rp.can_fetch(\"*\", \"http://127.0.0.1:8765\" + path)\n    print(path, \"→\", \"取ってOK\" if ok else \"取ってはダメ\")\n\nprint(\"あける間隔(Crawl-delay):\", rp.crawl_delay(\"*\"), \"秒\")\n"
 },
 {
  "n": 3,
  "file": "t03_names.py",
  "c": "bs4",
  "t": "商品名を全部出す",
  "goal": "グッズ一覧の1ページ目から、商品名を4つ出す。",
  "expect": "ねこまる ぬいぐるみ(Lサイズ) など4行",
  "hint": "セレクタは .item .name",
  "code": "# 課題3: 1ページ目の商品名を全部出す\nimport requests\nfrom bs4 import BeautifulSoup\n\nr = requests.get(\"http://127.0.0.1:8765/shop/page1.html\", timeout=10)\nsoup = BeautifulSoup(r.text, \"lxml\")\n\nfor a in soup.select(\".item .name\"):\n    print(a.get_text(strip=True))\n"
 },
 {
  "n": 4,
  "file": "t04_table.py",
  "c": "bs4",
  "t": "名前・値段・在庫・NEWを1件ずつまとめる",
  "goal": "1件ずつ辞書にまとめる。値段は数字に、非売品は None に。",
  "expect": "{'id': '101', 'name': ..., 'price': 3800, 'stock': '在庫あり', 'new': True}",
  "hint": "カード(div.item)ごとに select_one。値段は re.sub で数字だけ残す",
  "code": "# 課題4: 名前・値段・在庫・NEWかどうかを1件ずつまとめる\nimport re\nimport requests\nfrom bs4 import BeautifulSoup\n\nr = requests.get(\"http://127.0.0.1:8765/shop/page1.html\", timeout=10)\nsoup = BeautifulSoup(r.text, \"lxml\")\n\ndef to_yen(text):\n    \"\"\"「¥3,800」→ 3800。数字がなければ None(非売品など)\"\"\"\n    digits = re.sub(r\"[^0-9]\", \"\", text)\n    return int(digits) if digits else None\n\nitems = []\nfor div in soup.select(\"div.item\"):\n    items.append({\n        \"id\": div.get(\"data-id\"),\n        \"name\": div.select_one(\".name\").get_text(strip=True),\n        \"price\": to_yen(div.select_one(\".price\").get_text()),\n        \"stock\": div.select_one(\".stock\").get_text(strip=True),\n        \"new\": div.select_one(\".badge.new\") is not None,\n    })\n\nfor it in items:\n    print(it)\n"
 },
 {
  "n": 5,
  "file": "t05_pages.py",
  "c": "pages",
  "t": "全部のページを回る",
  "goal": "「次へ」をたどって3ページ全部回り、11件の商品名を出す。",
  "expect": "3 ページ回って 11 件見つけました",
  "hint": "a.next が無くなるまで。urljoin と time.sleep(2) を忘れずに",
  "code": "# 課題5: 「次へ」をたどって全部のページを回る\nimport time\nfrom urllib.parse import urljoin\nimport requests\nfrom bs4 import BeautifulSoup\n\nurl = \"http://127.0.0.1:8765/shop/page1.html\"\nnames = []\npages = 0\nwhile url and pages < 20:          # 念のため、20ページで必ず止める\n    r = requests.get(url, timeout=10)\n    r.raise_for_status()\n    soup = BeautifulSoup(r.text, \"lxml\")\n    names += [a.get_text(strip=True) for a in soup.select(\".item .name\")]\n    pages += 1\n    nxt = soup.select_one(\"a.next\")\n    url = urljoin(url, nxt[\"href\"]) if nxt else None\n    if url:\n        time.sleep(2)               # robots.txt の Crawl-delay: 2 を守る\n\nprint(pages, \"ページ回って\", len(names), \"件見つけました\")\nfor n in names:\n    print(\"-\", n)\n"
 },
 {
  "n": 6,
  "file": "t06_detail.py",
  "c": "pages",
  "t": "詳しいページから発売日・予約開始・買い方を取る",
  "goal": "1ページ目の4商品の詳しいページに入って、発売日・予約開始・買い方を出す。",
  "expect": "発売日: 2026-12-20 / 予約開始: 2026-11-28 12:00 など",
  "hint": "td.release / td.reserve / td.how",
  "code": "# 課題6: 詳しいページに入って、発売日・予約開始・買い方を取る\nimport time\nfrom urllib.parse import urljoin\nimport requests\nfrom bs4 import BeautifulSoup\n\nbase = \"http://127.0.0.1:8765/shop/page1.html\"\nsoup = BeautifulSoup(requests.get(base, timeout=10).text, \"lxml\")\nlinks = [urljoin(base, a[\"href\"]) for a in soup.select(\".item a.name\")]\n\ndef cell(s, cls):\n    td = s.select_one(\"td.\" + cls)\n    return td.get_text(strip=True) if td else \"\"   # 見つからなくても止まらない\n\nfor link in links:\n    time.sleep(2)\n    d = BeautifulSoup(requests.get(link, timeout=10).text, \"lxml\")\n    print(d.select_one(\"h1.title\").get_text(strip=True))\n    print(\"  発売日:\", cell(d, \"release\"), \"/ 予約開始:\", cell(d, \"reserve\"))\n    print(\"  買い方:\", cell(d, \"how\"))\n"
 },
 {
  "n": 7,
  "file": "t07_csv.py",
  "c": "save",
  "t": "CSVに保存してExcelで開く",
  "goal": "1ページ目の商品を items.csv に保存する。保存できたら my_code フォルダの items.csv をダブルクリックしてExcelで開いてみる。",
  "expect": "4 件を items.csv に保存しました(Excelで化けない)",
  "hint": "encoding=\"utf-8-sig\", newline=\"\"",
  "code": "# 課題7: 取ったデータをCSVに保存して、Excelで開けるようにする\nimport csv\nimport re\nimport requests\nfrom bs4 import BeautifulSoup\n\nsoup = BeautifulSoup(requests.get(\"http://127.0.0.1:8765/shop/page1.html\", timeout=10).text, \"lxml\")\nrows = []\nfor div in soup.select(\"div.item\"):\n    price = re.sub(r\"[^0-9]\", \"\", div.select_one(\".price\").get_text())\n    rows.append({\"id\": div[\"data-id\"],\n                 \"name\": div.select_one(\".name\").get_text(strip=True),\n                 \"price\": int(price) if price else \"\",\n                 \"stock\": div.select_one(\".stock\").get_text(strip=True)})\n\n# utf-8-sig にすると、Excelで開いても文字化けしない\nwith open(\"items.csv\", \"w\", encoding=\"utf-8-sig\", newline=\"\") as f:\n    w = csv.DictWriter(f, fieldnames=[\"id\", \"name\", \"price\", \"stock\"])\n    w.writeheader()\n    w.writerows(rows)\nprint(len(rows), \"件を items.csv に保存しました\")\n"
 },
 {
  "n": 8,
  "file": "t08_schedule.py",
  "c": "bs4",
  "t": "表(table)を読む",
  "goal": "発売スケジュール表から、12月発売の物だけを出す。",
  "expect": "2026-12-01 星くずアイドル ライブTシャツ (衣類・¥4,500) など7行",
  "hint": "#schedule tbody tr の中の td",
  "code": "# 課題8: 表(table)を読む\nimport requests\nfrom bs4 import BeautifulSoup\n\nsoup = BeautifulSoup(requests.get(\"http://127.0.0.1:8765/schedule.html\", timeout=10).text, \"lxml\")\nfor tr in soup.select(\"#schedule tbody tr\"):\n    tds = [td.get_text(strip=True) for td in tr.select(\"td\")]\n    date, name, kind, price = tds\n    if date.startswith(\"2026-12\"):          # 12月発売のものだけ\n        print(date, name, f\"({kind}・{price})\")\n\n# おまけ: pandas を使うと表がそのまま読める\n# import pandas as pd; from io import StringIO\n# df = pd.read_html(StringIO(requests.get(\"http://127.0.0.1:8765/schedule.html\").text))[0]\n# print(df)\n"
 },
 {
  "n": 9,
  "file": "t09_json.py",
  "c": "json",
  "t": "隠れたJSONから取る",
  "goal": "/api/items.json から、NEWで売り切れでない物を出す。先にブラウザで練習サイトの「JavaScriptで中身が出るページ」を開き、F12のネットワークで items.json を見つけてみる。",
  "expect": "NEW: ... が5行",
  "hint": "requests.get(...).json()[\"items\"]",
  "code": "# 課題9: 隠れたJSONから取る(HTMLを読むより簡単で壊れにくい)\nimport requests\n\ndata = requests.get(\"http://127.0.0.1:8765/api/items.json\", timeout=10).json()\nprint(\"全部で\", data[\"count\"], \"件\")\nfor it in data[\"items\"]:\n    if it[\"new\"] and it[\"stock\"] != \"売り切れ\":\n        print(\"NEW:\", it[\"name\"], it[\"price\"], \"円\", \"発売日\", it[\"release\"])\n"
 },
 {
  "n": 10,
  "file": "t10_playwright.py",
  "c": "browser",
  "t": "JavaScriptのページをブラウザごと読む",
  "goal": "requests では「読み込み中...」しか見えないページを、Playwrightで読んで11件出す。",
  "expect": "requests で見えた中身: 読み込み中... → ブラウザで見えた商品: 11 件",
  "hint": "wait_for_selector(\".js-item\") で待つ。初めての時は python -m playwright install chromium が必要なことがある",
  "code": "# 課題10: JavaScriptで中身が出るページを、ブラウザごと動かして読む\nimport requests\nfrom bs4 import BeautifulSoup\nfrom playwright.sync_api import sync_playwright\n\nurl = \"http://127.0.0.1:8765/js_page.html\"\n\n# まず requests で読むと…\nsoup = BeautifulSoup(requests.get(url, timeout=10).text, \"lxml\")\nprint(\"requests で見えた中身:\", soup.select_one(\"#app\").get_text(strip=True))\n\n# ブラウザを動かすと、JavaScriptが動いたあとの中身が見える\nwith sync_playwright() as p:\n    browser = p.chromium.launch()          # 画面を出さずに動く\n    page = browser.new_page()\n    page.goto(url)\n    page.wait_for_selector(\".js-item\")     # 商品が出るまで待つ\n    names = page.locator(\".js-item .name\").all_inner_texts()\n    browser.close()\n\nprint(\"ブラウザで見えた商品:\", len(names), \"件\")\nfor n in names:\n    print(\"-\", n)\n"
 },
 {
  "n": 11,
  "file": "t11_mojibake.py",
  "c": "text",
  "t": "文字化けを直す",
  "goal": "古いお店(Shift_JIS)のページを、化けた状態から直して読む。値段の全角数字も半角にする。",
  "expect": "ISO-8859-1 で化ける → SHIFT_JIS に直して読める",
  "hint": "r.encoding = r.apparent_encoding と unicodedata.normalize(\"NFKC\", ...)",
  "code": "# 課題11: 文字化けを直す\nimport unicodedata\nimport requests\nfrom bs4 import BeautifulSoup\n\nr = requests.get(\"http://127.0.0.1:8765/old_shop.html\", timeout=10)\nprint(\"requests が思った文字の種類:\", r.encoding)\nsoup = BeautifulSoup(r.text, \"lxml\")\nprint(\"そのまま読むと:\", soup.select_one(\".notice\").get_text(strip=True)[:20])\n\nr.encoding = r.apparent_encoding           # 中身から本当の文字の種類を当てる\nprint(\"当て直した文字の種類:\", r.encoding)\n\nsoup = BeautifulSoup(r.text, \"lxml\")\nprint(soup.select_one(\".notice\").get_text(strip=True))\nfor li in soup.select(\"li.goods\"):\n    text = unicodedata.normalize(\"NFKC\", li.get_text(strip=True))   # 全角の数字→半角\n    print(text)\n"
 },
 {
  "n": 12,
  "file": "t12_rss.py",
  "c": "rss",
  "t": "RSSを読む",
  "goal": "feed.xml から、日付・題名・リンクを出す。",
  "expect": "3行",
  "hint": "BeautifulSoup(r.content, \"xml\")",
  "code": "# 課題12: RSS(更新のお知らせ用のデータ)を読む\nimport requests\nfrom bs4 import BeautifulSoup\n\nr = requests.get(\"http://127.0.0.1:8765/feed.xml\", timeout=10)\nsoup = BeautifulSoup(r.content, \"xml\")     # RSSは \"xml\" で読む\nfor item in soup.select(\"item\"):\n    print(item.pubDate.get_text(), \"|\", item.title.get_text(), \"|\", item.link.get_text())\n"
 },
 {
  "n": 13,
  "file": "t13_diff_json.py",
  "c": "diff",
  "t": "新しいお知らせだけ見つける(ファイルで覚える)",
  "goal": "1回動かす(覚えるだけ)→ practice\\news.html をメモ帳で開き、<ul class=\"news\"> のすぐ下に li を1行足して保存(data-id は 4 に)→ もう1回動かすと、足した行だけ「★新着」と出る。",
  "expect": "1回目: 3件を「見た」ことにしました / 2回目: ★新着: (足した題名)",
  "hint": "前に見たIDを seen_news13.json に保存。1回目は知らせない",
  "code": "# 課題13: 新しいお知らせだけを見つける(前に見た物はファイルに覚えておく)\nimport json\nimport os\nimport requests\nfrom bs4 import BeautifulSoup\n\nSEEN_FILE = \"seen_news13.json\"\nseen = None\nif os.path.exists(SEEN_FILE):\n    with open(SEEN_FILE, encoding=\"utf-8\") as f:\n        seen = set(json.load(f))\n\nsoup = BeautifulSoup(requests.get(\"http://127.0.0.1:8765/news.html\", timeout=10).text, \"lxml\")\nnow = {}\nfor li in soup.select(\"li.news-item\"):\n    now[li[\"data-id\"]] = li.select_one(\"a\").get_text(strip=True)\n\nif seen is None:\n    print(\"1回目なので、今ある\", len(now), \"件を「見た」ことにしました(知らせない)\")\nelse:\n    new_ids = [i for i in now if i not in seen]\n    if new_ids:\n        for i in new_ids:\n            print(\"★新着:\", now[i])\n    else:\n        print(\"新着はありません\")\n\nwith open(SEEN_FILE, \"w\", encoding=\"utf-8\") as f:\n    json.dump(sorted(set(now) | (seen or set())), f, ensure_ascii=False)\n"
 },
 {
  "n": 14,
  "file": "t14_diff_sqlite.py",
  "c": "diff",
  "t": "SQLiteで覚えて、増えるお知らせを見張る",
  "goal": "/api/news.json は練習サイトを動かしてから2分ごとに1件増える。1分おきに3回見て、新着だけ出す。(2分ほどかかる)",
  "expect": "1回目: 覚えただけ → 2・3回目のどこかで ★新着",
  "hint": "INSERT OR IGNORE と cur.rowcount == 1",
  "code": "# 課題14: SQLite に覚えさせて、2分ごとに増えるお知らせを見張る\nimport sqlite3\nimport time\nimport requests\n\ndb = sqlite3.connect(\"news.db\")\ndb.execute(\"CREATE TABLE IF NOT EXISTS news (id INTEGER PRIMARY KEY, title TEXT, found_at TEXT)\")\nfirst_time = db.execute(\"SELECT COUNT(*) FROM news\").fetchone()[0] == 0\n\nfor round_no in range(1, 4):                       # 練習なので3回だけ\n    items = requests.get(\"http://127.0.0.1:8765/api/news.json\", timeout=10).json()[\"items\"]\n    new = []\n    for n in items:\n        cur = db.execute(\"INSERT OR IGNORE INTO news VALUES (?, ?, datetime('now','localtime'))\",\n                         (n[\"id\"], n[\"title\"]))\n        if cur.rowcount == 1:                      # 1 = 今回はじめて入った = 新着\n            new.append(n[\"title\"])\n    db.commit()\n    if first_time:\n        print(f\"{round_no}回目: はじめてなので {len(new)} 件を覚えただけ(知らせない)\")\n        first_time = False\n    else:\n        print(f\"{round_no}回目: 新着 {len(new)} 件\")\n        for t in new:\n            print(\"  ★\", t)\n    if round_no < 3:\n        time.sleep(60)                             # 1分あける\ndb.close()\n"
 },
 {
  "n": 15,
  "file": "t15_discord.py",
  "c": "notify",
  "t": "Discordに知らせる",
  "goal": "NEWの商品をまとめて1通にする。ウェブフックを設定していなければ画面に出すだけ。本当に送ってみたい時は、自分用のテストチャンネルのウェブフックで。",
  "expect": "【新着グッズ】・ねこまる ぬいぐるみ... ",
  "hint": "URLは環境変数 DISCORD_WEBHOOK_URL から読む。2000文字まで",
  "code": "# 課題15: 新着を Discord に知らせる\nimport os\nimport requests\n\n# Webhook のURLはプログラムに直接書かず、「環境変数」から読む(人に見せてしまう事故を防ぐ)\nWEBHOOK = os.environ.get(\"DISCORD_WEBHOOK_URL\")\n\ndef notify(text):\n    text = text[:1900]                     # Discord は1回2000文字まで\n    if not WEBHOOK:\n        print(\"(練習モード: Webhook が設定されていないので、送る代わりに表示します)\\n\" + text)\n        return\n    r = requests.post(WEBHOOK, json={\"content\": text}, timeout=10)\n    r.raise_for_status()                   # 204 が返れば成功\n    print(\"Discord に送りました\")\n\nitems = requests.get(\"http://127.0.0.1:8765/api/items.json\", timeout=10).json()[\"items\"]\nnew_items = [it for it in items if it[\"new\"]]\nmsg = \"【新着グッズ】\\n\" + \"\\n\".join(f\"・{it['name']}(発売 {it['release']})\" for it in new_items)\nnotify(msg)\n"
 },
 {
  "n": 16,
  "file": "t16_timeout.py",
  "c": "robust",
  "t": "返事が遅い所で固まらない",
  "goal": "5秒かかる /api/slow.json を、3秒で見切る。",
  "expect": "3秒待っても返事がないので、あきらめました",
  "hint": "timeout=3 と except requests.Timeout",
  "code": "# 課題16: 返事が遅いサイトで固まらないようにする\nimport requests\n\ntry:\n    r = requests.get(\"http://127.0.0.1:8765/api/slow.json\", timeout=3)   # 3秒で見切る\n    print(r.json())\nexcept requests.Timeout:\n    print(\"3秒待っても返事がないので、あきらめました(固まらずに次へ進めます)\")\n"
 },
 {
  "n": 17,
  "file": "t17_stop_429.py",
  "c": "rules",
  "t": "429・403 と言われたらすぐやめる",
  "goal": "間をあければ成功、あけないと 429 で止まることを確かめる。",
  "expect": "2回成功 → 429 が返ってきました…ここで終わります",
  "hint": "status_code が 403/429 なら sys.exit。やり直さない",
  "code": "# 課題17: 「来すぎ」(429)や「断る」(403)と言われたら、すぐやめる\nimport sys\nimport time\nimport requests\n\ndef get(url):\n    r = requests.get(url, timeout=10)\n    if r.status_code in (403, 429):\n        print(f\"{r.status_code} が返ってきました。相手に止められたので、ここで終わります。\")\n        print(\"  Retry-After:\", r.headers.get(\"Retry-After\"))\n        sys.exit(1)                       # やり直さずに、プログラムごと止める\n    r.raise_for_status()\n    return r\n\nprint(get(\"http://127.0.0.1:8765/api/limited.json\").json())\ntime.sleep(3)                             # 2秒以上あければ大丈夫\nprint(get(\"http://127.0.0.1:8765/api/limited.json\").json())\nprint(\"わざと間をあけずにもう1回…\")\nprint(get(\"http://127.0.0.1:8765/api/limited.json\").json())   # ここで 429 → 止まる\n"
 },
 {
  "n": 18,
  "file": "t18_retry.py",
  "c": "robust",
  "t": "一時的なエラーは回数を決めてやり直す",
  "goal": "半分の確率で 503 になる /api/flaky.json を、3回までやり直す。",
  "expect": "503。2秒待ってやり直します… など(毎回ちがう)",
  "hint": "待ち時間はだんだん長く。403/429はやり直さない",
  "code": "# 課題18: 一時的なエラー(503など)は、少し待ってやり直す(回数は決めておく)\nimport time\nimport requests\n\ndef get_with_retry(url, tries=3):\n    wait = 2\n    for i in range(1, tries + 1):\n        r = requests.get(url, timeout=10)\n        if r.status_code in (403, 429):\n            raise SystemExit(f\"{r.status_code}: 止められたのでやめます\")      # これはやり直さない\n        if r.status_code < 500:\n            return r\n        if i == tries:\n            break\n        print(f\"  {i}回目: {r.status_code}。{wait}秒待ってやり直します\")\n        time.sleep(wait)\n        wait *= 2                                                          # 2秒→4秒と長くする\n    raise RuntimeError(f\"{tries}回やってもだめでした\")\n\nfor k in range(3):\n    try:\n        print(get_with_retry(\"http://127.0.0.1:8765/api/flaky.json\").json())\n    except RuntimeError as e:\n        print(e)\n    time.sleep(1)\n"
 },
 {
  "n": 19,
  "file": "t19_login.py",
  "c": "login",
  "t": "ログインが必要なページ",
  "goal": "練習用ID(renshu / dojo1234)でログインして、マイページの注文を出す。Sessionなしだと戻されることも確かめる。",
  "expect": "ようこそ、renshu さん / 注文2件 / Session なしだと login.html に戻される",
  "hint": "requests.Session() で post してから get",
  "code": "# 課題19: ログインが必要なページ(自分のアカウントだけ!)\nimport requests\nfrom bs4 import BeautifulSoup\n\ns = requests.Session()                     # Session はクッキー(ログインの印)を覚えてくれる\nr = s.post(\"http://127.0.0.1:8765/login\",\n           data={\"user\": \"renshu\", \"password\": \"dojo1234\"}, timeout=10)\nprint(\"ログイン後のページ:\", r.url)\n\nsoup = BeautifulSoup(s.get(\"http://127.0.0.1:8765/mypage.html\", timeout=10).text, \"lxml\")\nprint(soup.select_one(\".user\").get_text(strip=True))\nfor li in soup.select(\"li.order\"):\n    print(\"-\", li.contents[0].strip(), \"→\", li.select_one(\".status\").get_text())\n\n# Session を使わないと…\nr2 = requests.get(\"http://127.0.0.1:8765/mypage.html\", timeout=10)\nprint(\"Session なしだと:\", r2.url, \"に戻される\")\n"
 },
 {
  "n": 20,
  "file": "t20_log.py",
  "c": "robust",
  "t": "ログを残す・0件で気づく",
  "goal": "正しいセレクタ・まちがったセレクタ・500のページを試して、ログに INFO / WARNING / ERROR が残るのを見る。",
  "expect": "INFO 4件 / WARNING 0件でした / ERROR 500",
  "hint": "logging.basicConfig(filename=...)",
  "code": "# 課題20: 記録(ログ)を残す・0件ならおかしいと気づく\nimport logging\nimport requests\nfrom bs4 import BeautifulSoup\n\nlogging.basicConfig(filename=\"mihari.log\", level=logging.INFO, encoding=\"utf-8\",\n                    format=\"%(asctime)s %(levelname)s %(message)s\")\n\ndef check(url, selector):\n    try:\n        r = requests.get(url, timeout=10)\n        r.raise_for_status()\n    except requests.RequestException as e:\n        logging.error(\"取れませんでした %s %s\", url, e)\n        return\n    found = BeautifulSoup(r.text, \"lxml\").select(selector)\n    if not found:\n        # 0件 = サイトの作りが変わった合図のことが多い\n        logging.warning(\"0件でした。サイトの作りが変わったかも: %s %s\", url, selector)\n    else:\n        logging.info(\"%d件 %s\", len(found), url)\n\ncheck(\"http://127.0.0.1:8765/shop/page1.html\", \".item .name\")\ncheck(\"http://127.0.0.1:8765/shop/page1.html\", \".product-title\")   # わざと間違えたセレクタ\ncheck(\"http://127.0.0.1:8765/status/500\", \".item\")\nwith open(\"mihari.log\", encoding=\"utf-8\") as f:\n    print(f.read())\n"
 },
 {
  "n": 21,
  "file": "t21_mihari.py",
  "c": "newsite",
  "t": "まとめ: グッズ見張りプログラム",
  "goal": "robots.txt確認・全ページ・新着/値段/在庫の変化・ログ・403/429で中止、を全部入れた完成形。1回目は覚えるだけ。practice\\shop\\page2.html の値段を書きかえてもう1回動かすと、変化が出る。(終わったら値段を元に戻す)",
  "expect": "1回目: 11 件を覚えました → 2回目: 値段が変わった: ...",
  "hint": "本物のサイト用に作る時は、これをひな形にしてアドレスとセレクタを変える",
  "code": "# 課題21: まとめ ― グッズの見張りプログラム(新着・値段の変化・在庫の変化を知らせる)\nimport logging\nimport re\nimport sqlite3\nimport sys\nimport time\nfrom urllib.parse import urljoin\nfrom urllib.robotparser import RobotFileParser\nimport requests\nfrom bs4 import BeautifulSoup\n\nBASE = \"http://127.0.0.1:8765\"\nSTART = BASE + \"/shop/page1.html\"\nUA = \"ScrapingDojo-practice/1.0\"          # 正直に名乗る\nlogging.basicConfig(filename=\"mihari.log\", level=logging.INFO, encoding=\"utf-8\",\n                    format=\"%(asctime)s %(levelname)s %(message)s\")\n\nrp = RobotFileParser(BASE + \"/robots.txt\")\nrp.read()\nDELAY = max(rp.crawl_delay(UA) or 0, 2)\ns = requests.Session()\ns.headers[\"User-Agent\"] = UA\n\n\ndef get(url):\n    if not rp.can_fetch(UA, url):\n        logging.info(\"robots.txt で禁止なので取りません: %s\", url)\n        return None\n    r = s.get(url, timeout=10)\n    if r.status_code in (403, 429):\n        logging.error(\"%s が返ってきたので中止します\", r.status_code)\n        sys.exit(1)\n    r.raise_for_status()\n    time.sleep(DELAY)\n    return r\n\n\ndef scrape():\n    url, items, pages = START, {}, 0\n    while url and pages < 20:\n        r = get(url)\n        if r is None:\n            break\n        soup = BeautifulSoup(r.text, \"lxml\")\n        pages += 1\n        for div in soup.select(\"div.item\"):\n            p = re.sub(r\"[^0-9]\", \"\", div.select_one(\".price\").get_text())\n            items[div[\"data-id\"]] = (div.select_one(\".name\").get_text(strip=True),\n                                     int(p) if p else None,\n                                     div.select_one(\".stock\").get_text(strip=True))\n        nxt = soup.select_one(\"a.next\")\n        url = urljoin(url, nxt[\"href\"]) if nxt else None\n    return items\n\n\ndef notify(lines):\n    print(\"\\n\".join(lines))                  # ここを Discord に送る関数に変えれば完成\n\n\ndb = sqlite3.connect(\"mihari21.db\")\ndb.execute(\"CREATE TABLE IF NOT EXISTS goods (id TEXT PRIMARY KEY, name TEXT, price INTEGER, stock TEXT)\")\nknown = {row[0]: row[1:] for row in db.execute(\"SELECT id, name, price, stock FROM goods\")}\n\nnow = scrape()\nif not now:\n    logging.warning(\"0件。サイトの作りが変わったかも\")\n    sys.exit(1)\n\nmsgs = []\nfor gid, (name, price, stock) in now.items():\n    if gid not in known:\n        if known:\n            msgs.append(f\"★新着: {name} {price}円 {stock}\")\n    else:\n        _, old_price, old_stock = known[gid]\n        if old_price != price:\n            msgs.append(f\"値段が変わった: {name} {old_price}→{price}円\")\n        if old_stock != stock:\n            msgs.append(f\"在庫が変わった: {name} {old_stock}→{stock}\")\n    db.execute(\"INSERT OR REPLACE INTO goods VALUES (?,?,?,?)\", (gid, name, price, stock))\ndb.commit()\n\nif not known:\n    print(f\"1回目なので {len(now)} 件を覚えました。次から変化だけ知らせます。\")\nelif msgs:\n    notify(msgs)\nelse:\n    print(\"変化はありませんでした\")\nlogging.info(\"見張りおわり: %d件, 知らせ %d件\", len(now), len(msgs))\n"
 }
];
