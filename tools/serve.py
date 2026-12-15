#!/usr/bin/env python3
"""
編集中の確認用ローカルサーバー（外部ライブラリ不要）。

  python3 tools/serve.py        → http://localhost:8000/ をブラウザで開く
  python3 tools/serve.py 8080   → ポート指定

content/ の Markdown を保存してブラウザを再読み込みすれば、すぐ反映されます。
"""
import functools
import http.server
import sys
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000

Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
Handler.extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                          ".md": "text/markdown; charset=utf-8"}

with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as httpd:
    url = f"http://localhost:{PORT}/"
    print(f"{url} で公開中（Ctrl+C で終了）")
    try:
        webbrowser.open(url)
    except Exception:
        pass
    httpd.serve_forever()
