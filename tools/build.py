#!/usr/bin/env python3
"""
1ファイル版 HTML を作るビルドスクリプト（外部ライブラリ不要）。

  python3 tools/build.py            → dist/<フォルダ名>.html
  python3 tools/build.py 出力先.html

index.html に engine/ の CSS・JS と content/ の Markdown をすべて埋め込むので、
できたファイルはダブルクリック（file://）で開いても、メール添付や共有でも動きます。
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"


def listed_files(site_text: str) -> list[str]:
    """site.md の「## 収録ファイル」の箇条書きを返す。"""
    text = re.sub(r"<!--.*?-->", "", site_text, flags=re.S)
    m = re.search(r"^##\s*収録ファイル\s*$(.*?)(?=^#{1,2}\s|\Z)", text, flags=re.M | re.S)
    if not m:
        return []
    return [x.strip() for x in re.findall(r"^\s*[-*]\s+(.+)$", m.group(1), flags=re.M)]


def site_title(site_text: str) -> str:
    m = re.search(r"^#\s+(.+)$", site_text, flags=re.M)
    return m.group(1).replace("*", "").strip() if m else "用語集"


def main() -> int:
    site_text = (CONTENT / "site.md").read_text(encoding="utf-8")
    files = {}
    missing = []
    for rel in listed_files(site_text):
        p = CONTENT / rel
        if p.is_file():
            files[rel] = p.read_text(encoding="utf-8")
        else:
            missing.append(rel)
    for rel in missing:
        print(f"警告: 収録ファイルが見つかりません: content/{rel}", file=sys.stderr)

    html = (ROOT / "index.html").read_text(encoding="utf-8")

    css = (ROOT / "engine" / "style.css").read_text(encoding="utf-8")
    html = html.replace('<link rel="stylesheet" href="engine/style.css">',
                        "<style>\n" + css + "\n</style>")

    def inline_script(m: re.Match) -> str:
        js = (ROOT / m.group(1)).read_text(encoding="utf-8")
        js = js.replace("</script", "<\\/script")
        return "<script>\n" + js + "\n</script>"

    html = re.sub(r'<script src="(engine/[^"]+)"></script>', inline_script, html)

    payload = json.dumps({"site": site_text, "files": files}, ensure_ascii=False)
    payload = payload.replace("</", "<\\/")
    html = html.replace("<!--GLOSSARY_SOURCES-->",
                        f'<script id="glossary-sources" type="application/json">{payload}</script>')

    title = site_title(site_text)
    html = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", html, count=1)

    out = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "dist" / f"{ROOT.name}.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print(f"作成しました: {out}  （カテゴリファイル {len(files)} 件）")
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
