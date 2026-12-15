/*
 * 用語集 Markdown パーサー
 * content/site.md と content/categories/*.md を読み、表示エンジンが使うデータモデルに変換する。
 * 書式の説明は README.md を参照。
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

  const TRUE_WORDS = ['はい', 'yes', 'true', '1', 'on', '◯', '○'];
  function truthy(v) { return TRUE_WORDS.includes(String(v || '').trim().toLowerCase()); }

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

  // 用語ブロック： 先頭の「- キー: 値」がフィールド、それ以外が本文
  function parseFields(lines) {
    const fields = {};
    const rest = [];
    let inFields = true;
    lines.forEach(l => {
      const m = inFields && l.match(/^\s*[-*]\s+([^:：]+?)\s*[:：]\s*(.*)$/);
      if (m) { fields[m[1].trim()] = m[2].trim(); return; }
      if (l.trim() !== '') inFields = false;
      rest.push(l);
    });
    return { fields, rest };
  }

  // フィールド名の別名（日本語・英語のどちらでも書ける）
  const FIELD_ALIASES = {
    id: ['ID', 'id'],
    en: ['英語', '英語表記', 'en', 'English'],
    who: ['提唱者', '出典', '提唱者・出典', 'who'],
    type: ['分類', '性質', 'type'],
    tags: ['文脈', 'タグ', 'tags'],
    viz: ['図解', 'viz'],
    vizCap: ['図解説明', '図解キャプション', 'caption'],
    refs: ['関連', '関連項目', 'refs'],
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
      defaultOpen: splitList(meta['初期展開']),
      footerLeft: meta['フッター左'] || '',
      footerRight: meta['フッター右'] || '',
      title: titleSec.title,
      lead,
      files: [],
      types: [],
      contexts: [],
      cautions: null,
      matrix: null,
    };

    const filesSec = find('収録ファイル');
    if (filesSec) site.files = parseList(filesSec.lines);

    const typeSec = find('分類');
    if (typeSec) site.types = parseTable(typeSec.lines).map(r => ({ id: r[0], label: r[1] || r[0], filterLabel: r[2] || r[1] || r[0] }));

    const ctxSec = find('文脈タグ');
    if (ctxSec) site.contexts = parseTable(ctxSec.lines).map(r => ({ id: r[0], label: r[1] || r[0], cat: r[2] || '' }));

    // 「利用上の注意」：### ごとにカード
    const cauSec = h2.find(s => s.title && s.title.startsWith('利用上の注意'));
    if (cauSec) {
      const parts = sections(cauSec.lines, 3);
      site.cautions = {
        title: cauSec.title,
        desc: paragraphs(parts[0].lines).join(' '),
        items: parts.slice(1).map(p => ({ title: p.title, body: paragraphs(p.lines) })),
      };
    }

    // 「早見表」：表の1列目が文脈、2列目が項目（カンマ区切り）
    const mxSec = h2.find(s => s.title && s.title.includes('早見表'));
    if (mxSec) {
      const desc = paragraphs(mxSec.lines.filter(l => !/^\s*\|/.test(l))).join(' ');
      site.matrix = {
        title: mxSec.title,
        desc,
        rows: parseTable(mxSec.lines).map(r => ({ context: r[0], items: splitList(r[1]) })),
      };
    }
    return site;
  }

  // ---------- カテゴリファイル ----------

  function parseCategory(text, fileName, index) {
    const { meta, body } = frontMatter(stripComments(text));
    const lines = body.split('\n');
    const top = sections(lines, 1);
    const catSec = top.find(s => s.title) || { title: fileName, lines: top[0].lines };
    const parts = sections(catSec.lines, 2);
    const cat = {
      id: meta['ID'] || meta['id'] || ('cat-' + (index + 1)),
      num: meta['番号'] || '',
      name: catSec.title,
      desc: paragraphs(parts[0].lines).join(' '),
      isNew: truthy(meta['新規']),
      highlight: meta['注目表示'] || '',
      file: fileName,
    };
    const terms = parts.slice(1).map(p => {
      const { fields, rest } = parseFields(p.lines);
      const descParas = paragraphs(rest);
      return {
        id: pick(fields, 'id') || p.title,
        cat: cat.id,
        name: p.title,
        en: pick(fields, 'en'),
        who: pick(fields, 'who'),
        typeRaw: pick(fields, 'type'),
        tagsRaw: splitList(pick(fields, 'tags')),
        viz: pick(fields, 'viz'),
        vizCap: pick(fields, 'vizCap'),
        refsRaw: splitList(pick(fields, 'refs')),
        descParas,
        searchText: plainText([p.title, pick(fields, 'en'), pick(fields, 'who'), descParas.join(' ')].join(' ')).toLowerCase(),
        file: fileName,
      };
    });
    return { cat, terms };
  }

  // ---------- 全体を組み立てて参照を解決 ----------

  function buildModel(siteText, fileTexts) {
    const site = parseSite(siteText);
    const warnings = [];
    const categories = [];
    const terms = [];

    site.files.forEach((f, i) => {
      if (fileTexts[f] == null) { warnings.push(`ファイルが読み込めません: ${f}`); return; }
      const { cat, terms: ts } = parseCategory(fileTexts[f], f, i);
      categories.push(cat);
      ts.forEach(t => terms.push(t));
    });

    // ID・名前のどちらでも引けるように
    const byKey = {};
    const termMap = {};
    terms.forEach(t => {
      if (termMap[t.id]) warnings.push(`IDが重複しています: ${t.id}（${t.file}）`);
      termMap[t.id] = t;
      byKey[t.id] = t;
      byKey[t.name] = t;
    });
    const resolve = (key, where) => {
      const t = byKey[key];
      if (!t) warnings.push(`見つからない参照「${key}」（${where}）`);
      return t ? t.id : null;
    };

    const typeKey = {};
    site.types.forEach(ty => { typeKey[ty.id] = ty.id; typeKey[ty.label] = ty.id; typeKey[ty.filterLabel] = ty.id; });
    const ctxKey = {};
    site.contexts.forEach(c => { ctxKey[c.id] = c.id; ctxKey[c.label] = c.id; });

    // 「経験則」のような略記も、該当する分類が1つだけなら受け付ける
    site.types.forEach(ty => [ty.label, ty.filterLabel].forEach(lbl => lbl.split(/[・\/]/).forEach(part => {
      if (!part) return;
      if (typeKey[part] === undefined) typeKey[part] = ty.id;
      else if (typeKey[part] !== ty.id && !site.types.some(x => x.id === part)) typeKey[part] = null;
    })));

    terms.forEach(t => {
      t.type = typeKey[t.typeRaw] || t.typeRaw;
      if (t.typeRaw && !typeKey[t.typeRaw]) warnings.push(`未定義の分類「${t.typeRaw}」（${t.name}）`);
      t.tags = t.tagsRaw.map(x => {
        if (!ctxKey[x]) warnings.push(`未定義の文脈タグ「${x}」（${t.name}）`);
        return ctxKey[x] || x;
      });
      t.refs = t.refsRaw.map(r => resolve(r, t.name)).filter(Boolean);
    });

    if (site.matrix) {
      site.matrix.rows.forEach(row => {
        row.items = row.items.map(k => resolve(k, '早見表: ' + row.context)).filter(Boolean);
      });
    }
    site.defaultOpen = site.defaultOpen.map(k => resolve(k, '初期展開')).filter(Boolean);

    return { site, categories, terms, termMap, warnings };
  }

  global.GlossaryParser = { buildModel, parseSite, escapeHtml, inlineMd };
})(window);
