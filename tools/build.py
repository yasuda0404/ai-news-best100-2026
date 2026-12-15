#!/usr/bin/env python3
"""
配布用ファイルを作るビルドスクリプト（外部ライブラリ不要）。

  python3 tools/build.py --web      → dist/web/  （アップロード用。データ分離版）
  python3 tools/build.py            → dist/<フォルダ名>.html  （1ファイル版）
  python3 tools/build.py 出力先.html

--web：index.html・engine/・content/ をそのままコピーします。ページは表示時に
content/ の Markdown を読み込むので、公開後のランキング更新は content/ranking.md を
上書きアップロードするだけで済みます（再ビルド不要）。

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
    return m.group(1).replace("*", "").strip() if m else "ランキング"


def build_web(out_dir: Path) -> int:
    """アップロード用：エンジンとデータを別ファイルのまま dist/web/ にコピーする。"""
    import shutil
    site_text = (CONTENT / "site.md").read_text(encoding="utf-8")
    if out_dir.exists():
        shutil.rmtree(out_dir)
    (out_dir / "content").mkdir(parents=True)
    shutil.copy2(ROOT / "index.html", out_dir / "index.html")
    shutil.copytree(ROOT / "engine", out_dir / "engine")
    shutil.copy2(CONTENT / "site.md", out_dir / "content" / "site.md")
    missing = 0
    for rel in listed_files(site_text):
        src = CONTENT / rel
        if not src.is_file():
            print(f"警告: 収録ファイルが見つかりません: content/{rel}", file=sys.stderr)
            missing += 1
            continue
        dst = out_dir / "content" / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
    print(f"作成しました: {out_dir}/  （アップロード用）")
    for f in sorted(x for x in out_dir.rglob("*") if x.is_file()):
        print("  ", f.relative_to(out_dir))
    return 1 if missing else 0


def main() -> int:
    if len(sys.argv) > 1 and sys.argv[1] == "--web":
        out = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / "dist" / "web"
        return build_web(out)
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
    html = html.replace("<!--RANKING_SOURCES-->",
                        f'<script id="ranking-sources" type="application/json">{payload}</script>')

    title = site_title(site_text)
    html = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", html, count=1)

    out = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "dist" / f"{ROOT.name}.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print(f"作成しました: {out}  （ランキングファイル {len(files)} 件）")
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
