/*
 * ランキング Markdown パーサー
 * content/site.md と、そこに列挙したランキングファイル（content/ranking.md など）を読み、
 * 表示エンジンが使うデータモデルに変換する。書式の説明は README.md を参照。
 *
 * 順位はファイル内の並び順（複数ファイルなら「収録ファイル」の順につなげた並び）で自動的に決まる。
 * 項目を入れ替える・追加する・削除するだけで、順位は振り直される。
 */
(function (global) {
  'use strict';

  // ---------- 小さなユーティリティ ----------

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // インライン Markdown（**太字**、*斜体*、`コード`、[リンク](URL)）を安全に HTML 化
  function inlineMd(text) {
    let s = escapeHtml(text);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }

  // 検索用にインライン記法を取り除いたプレーンテキスト
  function plainText(text) {
    return String(text || '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*`]/g, '');
  }

  // 段落内の改行をつなぐ（日本語はそのまま、英単語どうしは空白を入れる）
  function joinLines(buf) {
    return buf.reduce((acc, l) => acc + (/[\x21-\x7e]$/.test(acc) && /^[\x21-\x7e]/.test(l) ? ' ' : '') + l, '');
  }

  // 本文（複数段落可）→ 段落配列
  function paragraphs(lines) {
    const paras = [];
    let buf = [];
    lines.forEach(l => {
      if (l.trim() === '') {
        if (buf.length) { paras.push(joinLines(buf)); buf = []; }
      } else {
        buf.push(l.trim());
      }
    });
    if (buf.length) paras.push(joinLines(buf));
    return paras;
  }

  function splitList(v) {
    return String(v || '').split(/[,、，]/).map(s => s.trim()).filter(Boolean);
  }

  // ---------- ブロック分解 ----------

  function stripComments(text) {
    return text.replace(/\r\n?/g, '\n').replace(/<!--[\s\S]*?-->/g, '');
  }

  // 先頭の --- で囲まれた「キー: 値」部分
  function frontMatter(text) {
    const m = text.match(/^﻿?---\n([\s\S]*?)\n---\n?/);
    if (!m) return { meta: {}, body: text };
    const meta = {};
    m[1].split('\n').forEach(line => {
      const kv = line.match(/^\s*([^:：#][^:：]*?)\s*[:：]\s*(.*)$/);
      if (kv) meta[kv[1].trim()] = kv[2].trim();
    });
    return { meta, body: text.slice(m[0].length) };
  }

  // 見出しレベルで区切る： [{title, lines}]
  function sections(lines, level) {
    const re = new RegExp('^#{' + level + '}\\s+(.*)$');
    const out = [];
    let cur = { title: null, lines: [] };
    lines.forEach(l => {
      const m = l.match(re);
      if (m) { out.push(cur); cur = { title: m[1].trim(), lines: [] }; }
      else cur.lines.push(l);
    });
    out.push(cur);
    return out;
  }

  function parseTable(lines) {
    const rows = lines
      .filter(l => /^\s*\|/.test(l))
      .map(l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim()));
    if (rows.length < 2) return [];
    return rows.slice(2); // ヘッダー行と区切り行を除く
  }

  function parseList(lines) {
    return lines.map(l => l.match(/^\s*[-*]\s+(.*)$/)).filter(Boolean).map(m => m[1].trim());
  }

  // 項目ブロック： 先頭の「- キー: 値」がフィールド、それ以外が本文
  function parseFields(lines) {
    const fields = {};
    const rest = [];
    let inFields = true;
    lines.forEach(l => {
      const m = inFields && l.match(/^\s*[-*]\s+([^:：\[\]]+?)\s*[:：]\s*(.*)$/);
      if (m) { fields[m[1].trim()] = m[2].trim(); return; }
      if (l.trim() !== '') inFields = false;
      rest.push(l);
    });
    return { fields, rest };
  }

  // フィールド名の別名（日本語・英語のどちらでも書ける）
  const FIELD_ALIASES = {
    id: ['ID', 'id'],
    cat: ['カテゴリー', 'カテゴリ', '分類', 'category'],
    when: ['時期', '日付', 'date'],
    prev: ['旧順位', '前回', 'prev'],
    sources: ['出典', 'sources'],
    reason: ['選定理由', '理由', 'reason'],
  };
  function pick(fields, key) {
    for (const k of FIELD_ALIASES[key] || [key]) {
      if (fields[k] != null) return fields[k];
    }
    return '';
  }

  // ---------- site.md ----------

  function parseSite(text) {
    const { meta, body } = frontMatter(stripComments(text));
    const lines = body.split('\n');
    const top = sections(lines, 1);
    const titleSec = top.find(s => s.title) || { title: '', lines: [] };
    const h2 = sections(titleSec.lines, 2);
    const lead = paragraphs(h2[0].lines);
    const find = name => h2.find(s => s.title && s.title.replace(/\s/g, '') === name);

    const site = {
      edition: meta['版'] || '',
      kicker: meta['キッカー'] || '',
      bandSize: parseInt(meta['区切り'] || '10', 10) || 0,
      footerLeft: meta['フッター左'] || '',
      footerRight: meta['フッター右'] || '',
      title: titleSec.title,
      lead,
      files: [],
      categories: [],
      highlights: null,
      notes: null,
    };

    const filesSec = find('収録ファイル');
    if (filesSec) site.files = parseList(filesSec.lines);

    const catSec = find('カテゴリー') || find('カテゴリ');
    if (catSec) {
      site.categories = parseTable(catSec.lines).map(r => ({
        id: r[0], name: r[1] || r[0], color: r[2] || '', desc: r[3] || '',
      }));
    }

    // 「読みどころ」：表の1列目がテーマ、2列目が順位（カンマ区切り）
    const hlSec = h2.find(s => s.title && s.title.includes('読みどころ'));
    if (hlSec) {
      site.highlights = {
        title: hlSec.title,
        desc: paragraphs(hlSec.lines.filter(l => !/^\s*\|/.test(l))).join(' '),
        // タイトルに「、」を含むことがあるので、半角・全角のカンマだけで区切る
        rows: parseTable(hlSec.lines).map(r => ({ theme: r[0], keys: String(r[1] || '').split(/[,，]/).map(x => x.trim()).filter(Boolean), note: r[2] || '' })),
      };
    }

    // 「編集ノート」：### ごとにカード
    const noteSec = h2.find(s => s.title && s.title.startsWith('編集ノート'));
    if (noteSec) {
      const parts = sections(noteSec.lines, 3);
      site.notes = {
        title: noteSec.title,
        desc: paragraphs(parts[0].lines).join(' '),
        items: parts.slice(1).map(p => ({ title: p.title, body: paragraphs(p.lines) })),
      };
    }
    return site;
  }

  // ---------- ランキングファイル ----------

  function parseRankingFile(text, fileName) {
    const { body } = frontMatter(stripComments(text));
    const parts = sections(body.split('\n'), 2);
    return parts.slice(1).map(p => {
      const { fields, rest } = parseFields(p.lines);
      const descParas = paragraphs(rest);
      const reason = pick(fields, 'reason');
      const sources = pick(fields, 'sources');
      return {
        id: pick(fields, 'id') || p.title,
        title: p.title,
        catRaw: pick(fields, 'cat'),
        when: pick(fields, 'when'),
        prev: pick(fields, 'prev'),
        sources,
        reason,
        descParas,
        searchText: plainText([p.title, pick(fields, 'when'), reason, descParas.join(' '), sources].join(' ')).toLowerCase(),
        file: fileName,
      };
    });
  }

  // ---------- 全体を組み立てて参照を解決 ----------

  function buildModel(siteText, fileTexts) {
    const site = parseSite(siteText);
    const warnings = [];
    const items = [];

    site.files.forEach(f => {
      if (fileTexts[f] == null) { warnings.push(`ファイルが読み込めません: ${f}`); return; }
      parseRankingFile(fileTexts[f], f).forEach(it => items.push(it));
    });

    // 順位 = 並び順
    items.forEach((it, i) => { it.rank = i + 1; });

    const catKey = {};
    site.categories.forEach(c => { catKey[c.id] = c.id; catKey[c.name] = c.id; });

    const itemMap = {};
    const byKey = {};
    items.forEach(it => {
      if (itemMap[it.id]) warnings.push(`IDが重複しています: ${it.id}（${it.rank}位）`);
      itemMap[it.id] = it;
      byKey[it.id] = it;
      byKey[it.title] = it;
      byKey[String(it.rank)] = it;
      it.cat = catKey[it.catRaw] || '';
      if (!it.catRaw) warnings.push(`カテゴリーが未指定です（${it.rank}位 ${it.title}）`);
      else if (!it.cat) warnings.push(`未定義のカテゴリー「${it.catRaw}」（${it.rank}位 ${it.title}）`);
    });

    if (site.highlights) {
      site.highlights.rows.forEach(row => {
        row.items = row.keys.map(k => {
          const it = byKey[k.replace(/位$/, '')];
          if (!it) warnings.push(`見つからない参照「${k}」（読みどころ: ${row.theme}）`);
          return it ? it.id : null;
        }).filter(Boolean);
      });
    }

    return { site, items, itemMap, warnings };
  }

  global.RankingParser = { buildModel, parseSite, escapeHtml, inlineMd };
})(window);
