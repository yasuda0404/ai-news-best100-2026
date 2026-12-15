/*
 * 用語集 表示エンジン
 * Markdown コンテンツを読み込み（または build 時に埋め込まれたものを使い）、ページを描画する。
 */
(function () {
  'use strict';

  const { buildModel, parseSite, escapeHtml, inlineMd } = window.GlossaryParser;
  const { vizBadgeName, renderDiagramSVG } = window.GlossaryDiagrams;
  const CONTENT_BASE = 'content/';

  let M = null; // { site, categories, terms, termMap, warnings }
  const state = {
    activeCat: 'all',
    activeContext: 'all',
    typeFilter: 'all',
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
    const embedded = $('glossary-sources');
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
    $('glossary-container').innerHTML = `<div class="empty-state">
      <h3>コンテンツを読み込めませんでした</h3>
      <p>ブラウザはファイルを直接開いた状態（file://）では Markdown を読み込めません。<br>
      フォルダで <code>python3 tools/serve.py</code> を実行してローカルサーバー経由で開くか、
      <code>python3 tools/build.py</code> で1ファイル版（dist/）を作成して開いてください。</p>
      <p><small>${esc(err && err.message || err)}</small></p>
    </div>`;
    $('results-status').textContent = '読み込みエラー';
  }

  // ---------- 補助 ----------

  function typeInfo(type) {
    return M.site.types.find(t => t.id === type) || { id: type, label: type || '—', filterLabel: type };
  }

  function paras(list, cls) {
    return list.map(p => `<p${cls ? ` class="${cls}"` : ''}>${inlineMd(p)}</p>`).join('');
  }

  function refButton(t) {
    return `<button type="button" class="ref-link" data-action="jump" data-id="${attr(t.id)}">${esc(t.name)}</button>`;
  }

  function setOpenKpi() { $('kpi-open').textContent = String(state.openIds.size); }

  // ---------- 静的部分（ヘッダー・ツールバー・フッター） ----------

  function renderChrome() {
    const s = M.site;
    const catCount = M.categories.length;
    document.title = s.title.replace(/\*/g, '');
    $('masthead-kicker').innerHTML =
      (s.edition ? `<span class="pill">${esc(s.edition)}</span>` : '') + `<span>${esc(s.kicker)}</span>`;
    $('masthead-title').innerHTML = inlineMd(s.title);
    $('masthead-lead').innerHTML = s.lead.map(inlineMd).join('<br>');
    $('kpi-total-sub').textContent = `${catCount}カテゴリ収録（重複なし）`;

    const featured = M.categories.find(c => c.isNew);
    const featTile = $('kpi-featured');
    if (featured) {
      featTile.hidden = false;
      $('kpi-featured-label').textContent = `NEW CATEGORY ${featured.num}`;
      $('kpi-math').textContent = String(M.terms.filter(t => t.cat === featured.id).length);
      $('kpi-featured-sub').textContent = featured.highlight || featured.name;
    } else {
      featTile.hidden = true;
    }

    $('toc-heading').textContent = `目次ナビゲーション (${catCount}カテゴリ)`;

    $('type-filter').innerHTML = `<option value="all">すべて表示</option>` +
      s.types.map(t => `<option value="${attr(t.id)}">${esc(t.filterLabel)}</option>`).join('');

    let aux = '';
    if (s.cautions) aux += `<li><button type="button" class="toc-btn" data-action="section" data-id="usage-cautions">
        <span class="toc-label">${esc(s.cautions.title)}（${s.cautions.items.length}つの視点）</span><span class="toc-num">NOTE</span></button></li>`;
    if (s.matrix) aux += `<li><button type="button" class="toc-btn" data-action="section" data-id="context-matrix">
        <span class="toc-label">${esc(s.matrix.title)}</span><span class="toc-num">MAP</span></button></li>`;
    $('aux-toc').innerHTML = aux;
    $('aux-panel').hidden = !aux;

    $('footer-left').textContent = s.footerLeft;
    $('footer-right').textContent = s.footerRight;

    if (M.warnings.length) {
      const w = $('data-warnings');
      w.hidden = false;
      w.innerHTML = `<strong>データの確認が必要な箇所（${M.warnings.length}件）</strong><ul>` +
        M.warnings.map(x => `<li>${esc(x)}</li>`).join('') + `</ul>`;
      M.warnings.forEach(x => console.warn('[glossary]', x));
    }
  }

  // ---------- 絞り込み ----------

  function getFilteredTerms() {
    const q = state.search.trim().toLowerCase();
    return M.terms.filter(t => {
      if (state.activeCat !== 'all' && t.cat !== state.activeCat) return false;
      if (state.activeContext !== 'all' && !t.tags.includes(state.activeContext)) return false;
      if (state.typeFilter !== 'all' && t.type !== state.typeFilter) return false;
      if (q && !t.searchText.includes(q)) return false;
      return true;
    });
  }

  function renderSidebarAndSelect() {
    const counts = {};
    M.terms.forEach(t => { counts[t.cat] = (counts[t.cat] || 0) + 1; });
    const total = M.terms.length;

    let tocHtml = `<li><button type="button" class="toc-btn ${state.activeCat === 'all' ? 'active' : ''}" data-action="cat" data-id="all">
      <span class="toc-label">すべてのカテゴリ</span><span class="toc-num">${total}</span></button></li>`;
    let selHtml = `<option value="all">すべてのカテゴリ (${total})</option>`;

    M.categories.forEach(c => {
      const cnt = counts[c.id] || 0;
      const label = `${c.num ? c.num + '. ' : ''}${c.name}`;
      tocHtml += `<li><button type="button" class="toc-btn ${state.activeCat === c.id ? 'active' : ''} ${c.isNew ? 'is-new-cat' : ''}" data-action="cat" data-id="${attr(c.id)}">
        <span class="toc-label">${esc(label)}</span><span class="toc-num">${cnt}</span></button></li>`;
      selHtml += `<option value="${attr(c.id)}" ${state.activeCat === c.id ? 'selected' : ''}>${esc(label)} (${cnt})</option>`;
    });
    $('sidebar-toc').innerHTML = tocHtml;
    $('mobile-cat-select').innerHTML = selHtml;
  }

  function renderQuickContexts() {
    let html = `<span class="field-label">文脈クイック選択：</span>`;
    M.site.contexts.forEach(ctx => {
      html += `<button type="button" class="context-chip ${state.activeContext === ctx.id ? 'active' : ''}" data-action="context" data-id="${attr(ctx.id)}">${esc(ctx.label)}</button>`;
    });
    $('quick-tags').innerHTML = html;
  }

  // ---------- 用語 ----------

  function buildTermBodyHtml(term) {
    const refs = term.refs.map(id => M.termMap[id]).filter(Boolean);
    const refsHtml = refs.length
      ? `<div class="term-refs"><span class="term-refs-label">関連項目：</span>${refs.map(refButton).join('')}</div>`
      : '';
    const diagram = term.viz ? `<aside class="diagram-card">
        <div class="diagram-header"><span>VISUAL MODEL</span><span>${esc(vizBadgeName(term.viz))}</span></div>
        <div class="diagram-svg-wrap">${renderDiagramSVG(term)}</div>
        <p class="diagram-caption">${inlineMd(term.vizCap)}</p>
      </aside>` : '';
    return `<div class="term-body">
      <div>
        ${term.who ? `<div class="term-proposer-box"><strong>提唱者・出典：</strong>${inlineMd(term.who)}</div>` : ''}
        ${paras(term.descParas, 'term-prose')}
        ${refsHtml}
      </div>
      ${diagram}
    </div>`;
  }

  function termEl(id) {
    return document.querySelector(`article.term-item[data-term-id="${CSS.escape(id)}"]`);
  }

  function setTermOpen(id, open) {
    const el = termEl(id);
    if (!el) return;
    if (open) {
      const inner = el.querySelector('.term-panel-inner');
      if (inner && inner.dataset.loaded !== '1') {
        inner.innerHTML = buildTermBodyHtml(M.termMap[id]);
        inner.dataset.loaded = '1';
      }
    }
    el.classList.toggle('is-open', open);
    el.querySelector('.term-trigger').setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function renderGlossary() {
    const container = $('glossary-container');
    const filtered = getFilteredTerms();
    const total = M.terms.length;

    $('kpi-total').textContent = String(total);
    $('kpi-visible').textContent = String(filtered.length);
    setOpenKpi();
    $('kpi-filter-note').textContent = filtered.length === total
      ? `全${M.categories.length}カテゴリ・全項目を表示中`
      : '絞り込み条件に一致した項目';
    $('results-status').innerHTML = `該当項目：<strong>${filtered.length}</strong> / ${total} 件`;

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">
        <h3>一致する項目が見つかりませんでした</h3>
        <p>検索キーワードやカテゴリフィルターの条件を変更するか、リセットして全項目を表示してください。</p>
        <button type="button" class="btn btn-primary" data-action="reset">フィルターをリセット</button>
      </div>`;
      return;
    }

    const byCat = {};
    filtered.forEach(t => { (byCat[t.cat] = byCat[t.cat] || []).push(t); });

    let html = '';
    M.categories.forEach(cat => {
      const list = byCat[cat.id];
      if (!list || !list.length) return;
      html += `<section class="category-section" id="${attr(cat.id)}">
        <div class="category-header">
          <h2 class="category-title">
            <span>${esc(cat.num ? cat.num + '. ' : '')}${esc(cat.name)}</span>
            <span class="category-badge">${list.length} 項目</span>
          </h2>
          <p class="category-desc">${inlineMd(cat.desc)}</p>
        </div>
        <div class="term-list">`;

      list.forEach(term => {
        const isOpen = state.openIds.has(term.id);
        const ty = typeInfo(term.type);
        html += `<article class="term-item ${isOpen ? 'is-open' : ''}" data-term-id="${attr(term.id)}">
          <button type="button" class="term-trigger" aria-expanded="${isOpen}" data-action="toggle" data-id="${attr(term.id)}">
            <div class="term-head-main">
              <div class="term-title-row">
                <span class="term-name">${esc(term.name)}</span>
                <span class="term-en">${esc(term.en)}</span>
              </div>
              <div class="term-meta-row">
                <span class="type-tag ${term.type === 'theorem' ? 'is-theorem' : ''}">${esc(ty.label)}</span>
                <span>${esc(term.who.replace(/[*`]/g, ''))}</span>
              </div>
            </div>
            <span class="term-chevron" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </span>
          </button>
          <div class="term-panel">
            <div class="term-panel-inner" data-loaded="${isOpen ? '1' : '0'}">${isOpen ? buildTermBodyHtml(term) : ''}</div>
          </div>
        </article>`;
      });
      html += `</div></section>`;
    });
    container.innerHTML = html;
  }

  function renderEditorialSections() {
    const s = M.site;
    const cau = $('usage-cautions');
    if (s.cautions) {
      cau.hidden = false;
      $('cautions-title').textContent = s.cautions.title;
      $('cautions-desc').innerHTML = inlineMd(s.cautions.desc);
      $('cautions-grid').innerHTML = s.cautions.items.map(c =>
        `<div class="caution-card"><h3>${inlineMd(c.title)}</h3>${paras(c.body)}</div>`).join('');
    } else cau.hidden = true;

    const mx = $('context-matrix');
    if (s.matrix) {
      mx.hidden = false;
      $('matrix-title').textContent = s.matrix.title;
      $('matrix-badge').textContent = `${s.matrix.rows.length} CONTEXTS`;
      $('matrix-desc').innerHTML = inlineMd(s.matrix.desc);
      $('matrix-tbody').innerHTML = s.matrix.rows.map(row => `<tr>
          <td class="matrix-context">${esc(row.context)}</td>
          <td><div class="matrix-links">${row.items.map(id => refButton(M.termMap[id])).join('')}</div></td>
        </tr>`).join('');
    } else mx.hidden = true;
  }

  // ---------- 操作 ----------

  function rerenderAll() {
    renderSidebarAndSelect();
    renderQuickContexts();
    renderGlossary();
  }

  function scrollTo(el, block) {
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block });
  }

  function toggleTerm(id) {
    const open = !state.openIds.has(id);
    if (open) state.openIds.add(id); else state.openIds.delete(id);
    setTermOpen(id, open);
    setOpenKpi();
  }

  function selectCategory(catId) {
    state.activeCat = catId;
    state.activeContext = 'all';
    rerenderAll();
    if (catId !== 'all') scrollTo($(catId), 'start');
  }

  function selectContext(ctxId) {
    const ctx = M.site.contexts.find(c => c.id === ctxId);
    state.activeContext = ctxId;
    state.activeCat = (ctx && ctx.cat) ? ctx.cat : 'all';
    rerenderAll();
  }

  function clearFilters() {
    state.activeCat = 'all';
    state.activeContext = 'all';
    state.typeFilter = 'all';
    state.search = '';
    $('search-input').value = '';
    $('type-filter').value = 'all';
  }

  function resetFilters() {
    clearFilters();
    rerenderAll();
  }

  function expandAllVisible() {
    getFilteredTerms().forEach(t => { state.openIds.add(t.id); setTermOpen(t.id, true); });
    setOpenKpi();
  }

  function collapseAll() {
    state.openIds.forEach(id => setTermOpen(id, false));
    state.openIds.clear();
    setOpenKpi();
  }

  function jumpToTerm(id) {
    const needsReset = state.activeCat !== 'all' || state.activeContext !== 'all' || state.typeFilter !== 'all' || state.search !== '';
    state.openIds.add(id);
    if (needsReset) { clearFilters(); rerenderAll(); }
    else { setTermOpen(id, true); setOpenKpi(); }
    scrollTo(termEl(id), 'center');
  }

  function bindEvents() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      switch (btn.dataset.action) {
        case 'toggle': toggleTerm(id); break;
        case 'jump': jumpToTerm(id); break;
        case 'cat': selectCategory(id); break;
        case 'context': selectContext(id); break;
        case 'section': scrollTo($(id), 'start'); break;
        case 'reset': resetFilters(); break;
        case 'expand-all': expandAllVisible(); break;
        case 'collapse-all': collapseAll(); break;
      }
    });
    $('search-input').addEventListener('input', e => { state.search = e.target.value; renderGlossary(); });
    $('type-filter').addEventListener('change', e => { state.typeFilter = e.target.value; renderGlossary(); });
    $('mobile-cat-select').addEventListener('change', e => selectCategory(e.target.value));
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
    M.site.defaultOpen.forEach(id => state.openIds.add(id));
    window.GLOSSARY = M; // デバッグ用
    renderChrome();
    rerenderAll();
    renderEditorialSections();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
