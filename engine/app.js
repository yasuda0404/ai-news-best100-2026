/*
 * ランキング 表示エンジン
 * Markdown コンテンツを読み込み（または build 時に埋め込まれたものを使い）、ページを描画する。
 */
(function () {
  'use strict';

  const { buildModel, parseSite, escapeHtml, inlineMd } = window.RankingParser;
  const CONTENT_BASE = 'content/';

  let M = null; // { site, items, itemMap, warnings }
  const state = {
    cats: new Set(),   // 空 = すべてのカテゴリー
    search: '',
    openIds: new Set(),
  };

  const $ = id => document.getElementById(id);
  const esc = escapeHtml;
  const attr = escapeHtml;

  // ---------- 読み込み ----------

  async function fetchText(path) {
    const url = CONTENT_BASE + path.split('/').map(encodeURIComponent).join('/');
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
    return res.text();
  }

  async function loadSources() {
    // build.py が埋め込んだデータがあればそれを使う（file:// で開いても動く）
    const embedded = $('ranking-sources');
    if (embedded) return JSON.parse(embedded.textContent);

    const siteText = await fetchText('site.md');
    const files = {};
    const list = parseSite(siteText).files;
    await Promise.all(list.map(async f => {
      try { files[f] = await fetchText(f); } catch (e) { /* buildModel が警告を出す */ }
    }));
    return { site: siteText, files };
  }

  function showLoadError(err) {
    $('ranking-container').innerHTML = `<div class="empty-state">
      <h3>コンテンツを読み込めませんでした</h3>
      <p>ブラウザはファイルを直接開いた状態（file://）では Markdown を読み込めません。<br>
      フォルダで <code>python3 tools/serve.py</code> を実行してローカルサーバー経由で開くか、
      <code>python3 tools/build.py</code> で1ファイル版（dist/）を作成して開いてください。</p>
      <p><small>${esc(err && err.message || err)}</small></p>
    </div>`;
    $('results-status').textContent = '読み込みエラー';
  }

  // ---------- 補助 ----------

  function catInfo(id) {
    return M.site.categories.find(c => c.id === id) || { id: '', name: '未分類', color: '' };
  }
  function catStyle(id) {
    const c = catInfo(id);
    return c.color ? ` style="--cat-color:${attr(c.color)}"` : '';
  }

  function paras(list, cls) {
    return list.map(p => `<p${cls ? ` class="${cls}"` : ''}>${inlineMd(p)}</p>`).join('');
  }

  function refButton(it) {
    return `<button type="button" class="ref-link" data-action="jump" data-id="${attr(it.id)}"><span class="ref-rank">${it.rank}位</span>${esc(it.title)}</button>`;
  }

  function setOpenKpi() { $('kpi-open').textContent = String(state.openIds.size); }

  function catCounts() {
    const counts = {};
    M.items.forEach(it => { counts[it.cat] = (counts[it.cat] || 0) + 1; });
    return counts;
  }

  // ---------- URL（#cat=tech,law / #rank=12） ----------

  function readHash() {
    const h = decodeURIComponent(location.hash.replace(/^#/, ''));
    const params = new URLSearchParams(h);
    const cats = (params.get('cat') || '').split(',').filter(id => M.site.categories.some(c => c.id === id));
    state.cats = new Set(cats);
    const rank = parseInt(params.get('rank') || '', 10);
    return M.items.find(it => it.rank === rank) || null;
  }

  function writeHash() {
    const h = state.cats.size ? '#cat=' + [...state.cats].join(',') : '';
    if (h !== location.hash) history.replaceState(null, '', h || location.pathname + location.search);
  }

  // ---------- 静的部分（ヘッダー・フッター） ----------

  function renderChrome() {
    const s = M.site;
    document.title = s.title.replace(/\*/g, '');
    $('masthead-kicker').innerHTML =
      (s.edition ? `<span class="pill">${esc(s.edition)}</span>` : '') + `<span>${esc(s.kicker)}</span>`;
    $('masthead-title').innerHTML = inlineMd(s.title);
    $('masthead-lead').innerHTML = s.lead.map(inlineMd).join('<br>');
    $('kpi-total').textContent = String(M.items.length);
    $('kpi-total-sub').textContent = `${s.categories.length}カテゴリー`;

    // カテゴリー構成バー
    const counts = catCounts();
    const total = M.items.length || 1;
    $('kpi-mix').innerHTML = s.categories.map(c =>
      `<span class="mix-seg" title="${attr(c.name)} ${counts[c.id] || 0}件" style="flex:${counts[c.id] || 0};background:${attr(c.color || 'var(--outline)')}"></span>`).join('');
    $('kpi-mix-legend').textContent = s.categories.map(c => `${c.name} ${counts[c.id] || 0}`).join(' ／ ');
    void total;

    let aux = '';
    if (s.highlights) aux += `<li><button type="button" class="toc-btn" data-action="section" data-id="highlights">
        <span class="toc-label">${esc(s.highlights.title)}</span><span class="toc-num">TOP</span></button></li>`;
    if (s.notes) aux += `<li><button type="button" class="toc-btn" data-action="section" data-id="editorial-notes">
        <span class="toc-label">${esc(s.notes.title)}</span><span class="toc-num">NOTE</span></button></li>`;
    $('aux-toc').innerHTML = aux;
    $('aux-panel').hidden = !aux;

    $('footer-left').textContent = s.footerLeft;
    $('footer-right').textContent = s.footerRight;

    if (M.warnings.length) {
      const w = $('data-warnings');
      w.hidden = false;
      w.innerHTML = `<strong>データの確認が必要な箇所（${M.warnings.length}件）</strong><ul>` +
        M.warnings.map(x => `<li>${esc(x)}</li>`).join('') + `</ul>`;
      M.warnings.forEach(x => console.warn('[ranking]', x));
    }
  }

  // ---------- 絞り込み ----------

  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    return M.items.filter(it => {
      if (state.cats.size && !state.cats.has(it.cat)) return false;
      if (q && !it.searchText.includes(q)) return false;
      return true;
    });
  }

  function renderFilters() {
    const counts = catCounts();
    const total = M.items.length;
    const all = state.cats.size === 0;

    // サイドバー
    let toc = `<li><button type="button" class="toc-btn ${all ? 'active' : ''}" data-action="cat-all">
      <span class="toc-label">すべてのカテゴリー</span><span class="toc-num">${total}</span></button></li>`;
    M.site.categories.forEach(c => {
      const on = state.cats.has(c.id);
      toc += `<li><button type="button" class="toc-btn cat-toc ${on ? 'active' : ''}" data-action="cat" data-id="${attr(c.id)}" aria-pressed="${on}"${catStyle(c.id)}>
        <span class="toc-label"><span class="cat-dot" aria-hidden="true"></span>${esc(c.name)}</span><span class="toc-num">${counts[c.id] || 0}</span></button></li>`;
    });
    $('sidebar-cats').innerHTML = toc;

    // ツールバーのチップ
    let chips = `<button type="button" class="context-chip ${all ? 'active' : ''}" data-action="cat-all">すべて</button>`;
    M.site.categories.forEach(c => {
      const on = state.cats.has(c.id);
      chips += `<button type="button" class="context-chip cat-chip ${on ? 'active' : ''}" data-action="cat" data-id="${attr(c.id)}" aria-pressed="${on}"${catStyle(c.id)}>
        <span class="cat-dot" aria-hidden="true"></span>${esc(c.name)}<span class="chip-count">${counts[c.id] || 0}</span></button>`;
    });
    $('cat-chips').innerHTML = chips;

    // モバイル用セレクト（1つだけ選ぶ簡易版）
    let sel = `<option value="all">すべてのカテゴリー (${total})</option>`;
    M.site.categories.forEach(c => {
      const only = state.cats.size === 1 && state.cats.has(c.id);
      sel += `<option value="${attr(c.id)}" ${only ? 'selected' : ''}>${esc(c.name)} (${counts[c.id] || 0})</option>`;
    });
    if (state.cats.size > 1) sel += `<option value="" selected>複数のカテゴリーを選択中</option>`;
    $('mobile-cat-select').innerHTML = sel;
  }

  function renderBandNav(filtered) {
    const size = M.site.bandSize;
    if (!size) { $('band-panel').hidden = true; return; }
    $('band-panel').hidden = false;
    const bands = {};
    filtered.forEach(it => { const b = Math.floor((it.rank - 1) / size); bands[b] = (bands[b] || 0) + 1; });
    const nBands = Math.ceil(M.items.length / size);
    let html = '';
    for (let b = 0; b < nBands; b++) {
      const from = b * size + 1, to = Math.min((b + 1) * size, M.items.length);
      const n = bands[b] || 0;
      html += `<li><button type="button" class="toc-btn" data-action="section" data-id="band-${b}" ${n ? '' : 'disabled'}>
        <span class="toc-label">${from}〜${to}位</span><span class="toc-num">${n}</span></button></li>`;
    }
    $('band-toc').innerHTML = html;
  }

  // ---------- 項目 ----------

  function buildItemBodyHtml(it) {
    const c = catInfo(it.cat);
    const meta = [
      `<span class="type-tag cat-tag"${catStyle(it.cat)}><span class="cat-dot" aria-hidden="true"></span>${esc(c.name)}</span>`,
      it.when ? `<span class="meta-item"><span class="meta-label">時期</span>${esc(it.when)}</span>` : '',
      it.prev ? `<span class="meta-item"><span class="meta-label">旧版</span>${esc(it.prev)}</span>` : '',
    ].join('');
    return `<div class="item-body">
      <div class="item-meta">${meta}</div>
      ${paras(it.descParas, 'term-prose')}
      ${it.reason ? `<div class="reason-box"><span class="reason-label">選定理由</span><p>${inlineMd(it.reason)}</p></div>` : ''}
      ${it.sources ? `<div class="sources"><span class="meta-label">出典</span><span>${inlineMd(it.sources)}</span></div>` : ''}
    </div>`;
  }

  function itemEl(id) {
    return document.querySelector(`article.term-item[data-item-id="${CSS.escape(id)}"]`);
  }

  function setItemOpen(id, open) {
    const el = itemEl(id);
    if (!el) return;
    if (open) {
      const inner = el.querySelector('.term-panel-inner');
      if (inner && inner.dataset.loaded !== '1') {
        inner.innerHTML = buildItemBodyHtml(M.itemMap[id]);
        inner.dataset.loaded = '1';
      }
    }
    el.classList.toggle('is-open', open);
    el.querySelector('.term-trigger').setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function itemHtml(it) {
    const isOpen = state.openIds.has(it.id);
    return `<article class="term-item ${isOpen ? 'is-open' : ''} ${it.rank <= 10 ? 'is-top' : ''}" data-item-id="${attr(it.id)}"${catStyle(it.cat)}>
      <button type="button" class="term-trigger" aria-expanded="${isOpen}" data-action="toggle" data-id="${attr(it.id)}">
        <span class="rank-badge"><span class="rank-num">${it.rank}</span><span class="rank-unit">位</span></span>
        <span class="term-name">${esc(it.title)}</span>
        <span class="term-chevron" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </span>
      </button>
      <div class="term-panel">
        <div class="term-panel-inner" data-loaded="${isOpen ? '1' : '0'}">${isOpen ? buildItemBodyHtml(it) : ''}</div>
      </div>
    </article>`;
  }

  function renderRanking() {
    const container = $('ranking-container');
    const filtered = getFilteredItems();
    const total = M.items.length;

    $('kpi-visible').textContent = String(filtered.length);
    setOpenKpi();
    const catNames = [...state.cats].map(id => catInfo(id).name);
    $('kpi-filter-note').textContent = catNames.length ? catNames.join('・') : (state.search ? 'キーワードで絞り込み中' : '全項目を表示中');
    $('results-status').innerHTML = `該当項目：<strong>${filtered.length}</strong> / ${total} 件`;
    renderBandNav(filtered);

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">
        <h3>一致する項目が見つかりませんでした</h3>
        <p>検索キーワードやカテゴリーの条件を変更するか、リセットして全項目を表示してください。</p>
        <button type="button" class="btn btn-primary" data-action="reset">フィルターをリセット</button>
      </div>`;
      return;
    }

    const size = M.site.bandSize;
    if (!size) {
      container.innerHTML = `<div class="term-list">${filtered.map(itemHtml).join('')}</div>`;
      return;
    }
    const bands = [];
    filtered.forEach(it => {
      const b = Math.floor((it.rank - 1) / size);
      if (!bands.length || bands[bands.length - 1].b !== b) bands.push({ b, list: [] });
      bands[bands.length - 1].list.push(it);
    });
    container.innerHTML = bands.map(({ b, list }) => {
      const from = b * size + 1, to = Math.min((b + 1) * size, total);
      return `<section class="category-section band-section" id="band-${b}">
        <div class="category-header">
          <h2 class="category-title"><span>${from}〜${to}位</span>
            <span class="category-badge">${list.length} 項目</span></h2>
        </div>
        <div class="term-list">${list.map(itemHtml).join('')}</div>
      </section>`;
    }).join('');
  }

  function renderEditorialSections() {
    const s = M.site;
    const hl = $('highlights');
    if (s.highlights) {
      hl.hidden = false;
      $('highlights-title').textContent = s.highlights.title;
      $('highlights-desc').innerHTML = inlineMd(s.highlights.desc);
      $('highlights-tbody').innerHTML = s.highlights.rows.map(row => `<tr>
          <td class="matrix-context">${esc(row.theme)}${row.note ? `<div class="matrix-note">${inlineMd(row.note)}</div>` : ''}</td>
          <td><div class="matrix-links">${row.items.map(id => refButton(M.itemMap[id])).join('')}</div></td>
        </tr>`).join('');
    } else hl.hidden = true;

    const nt = $('editorial-notes');
    if (s.notes) {
      nt.hidden = false;
      $('notes-title').textContent = s.notes.title;
      $('notes-desc').innerHTML = inlineMd(s.notes.desc);
      $('notes-grid').innerHTML = s.notes.items.map(c =>
        `<div class="caution-card"><h3>${inlineMd(c.title)}</h3>${paras(c.body)}</div>`).join('');
    } else nt.hidden = true;
  }

  // ---------- 操作 ----------

  function rerenderAll() {
    renderFilters();
    renderRanking();
    writeHash();
  }

  function scrollTo(el, block) {
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block });
  }

  function toggleItem(id) {
    const open = !state.openIds.has(id);
    if (open) state.openIds.add(id); else state.openIds.delete(id);
    setItemOpen(id, open);
    setOpenKpi();
  }

  function toggleCategory(catId) {
    if (state.cats.has(catId)) state.cats.delete(catId); else state.cats.add(catId);
    if (state.cats.size === M.site.categories.length) state.cats.clear();
    rerenderAll();
  }

  function selectOnlyCategory(catId) {
    state.cats = new Set(catId && catId !== 'all' ? [catId] : []);
    rerenderAll();
  }

  function clearFilters() {
    state.cats.clear();
    state.search = '';
    $('search-input').value = '';
  }

  function resetFilters() {
    clearFilters();
    rerenderAll();
  }

  function expandAllVisible() {
    getFilteredItems().forEach(it => { state.openIds.add(it.id); setItemOpen(it.id, true); });
    setOpenKpi();
  }

  function collapseAll() {
    state.openIds.forEach(id => setItemOpen(id, false));
    state.openIds.clear();
    setOpenKpi();
  }

  function jumpToItem(id) {
    const it = M.itemMap[id];
    const hidden = !getFilteredItems().includes(it);
    state.openIds.add(id);
    if (hidden) { clearFilters(); rerenderAll(); }
    else { setItemOpen(id, true); setOpenKpi(); }
    scrollTo(itemEl(id), 'center');
  }

  function bindEvents() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn || btn.disabled) return;
      const id = btn.dataset.id;
      switch (btn.dataset.action) {
        case 'toggle': toggleItem(id); break;
        case 'jump': jumpToItem(id); break;
        case 'cat': toggleCategory(id); break;
        case 'cat-all': selectOnlyCategory('all'); break;
        case 'section': scrollTo($(id), 'start'); break;
        case 'reset': resetFilters(); break;
        case 'expand-all': expandAllVisible(); break;
        case 'collapse-all': collapseAll(); break;
      }
    });
    $('search-input').addEventListener('input', e => { state.search = e.target.value; renderRanking(); });
    $('mobile-cat-select').addEventListener('change', e => { if (e.target.value) selectOnlyCategory(e.target.value); });
  }

  // ---------- 起動 ----------

  async function boot() {
    bindEvents();
    let sources;
    try {
      sources = await loadSources();
    } catch (err) {
      showLoadError(err);
      return;
    }
    M = buildModel(sources.site, sources.files);
    window.RANKING = M; // デバッグ用
    const target = readHash();
    if (target) state.openIds.add(target.id);
    renderChrome();
    rerenderAll();
    renderEditorialSections();
    if (target) scrollTo(itemEl(target.id), 'center');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
