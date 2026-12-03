(function () {
'use strict';

/* ============================================================
   NCLEX Trivia — Question Bank Admin Panel
   ============================================================ */

const BANK_KEY = 'nclexCustomQuestions_v1';
const WIKI_BASE = 'https://en.wikipedia.org/wiki/';
const CATEGORY_WIKI = {
  'Fundamentals': 'Nursing',
  'Pharmacology': 'Pharmacology',
  'Medical-Surgical': 'Surgery',
  'Maternal-Newborn': 'Obstetrics',
  'Pediatrics': 'Pediatrics',
  'Mental Health': 'Mental_health',
  'Critical Care': 'Intensive_care_medicine',
  'Emergency Care': 'Emergency_medicine',
  'Fluids & Electrolytes': 'Electrolyte',
  'Oncology': 'Oncology',
  'Gerontology': 'Gerontology'
};

const $ = id => document.getElementById(id);

const COVERAGE_SCALE = 25; /* % of exam shown across the coverage bar */
const TESTPLANS = (typeof TESTPLAN_TARGETS !== 'undefined') ? TESTPLAN_TARGETS : [];

function testplanOf(q) {
  if (q.testplan) return q.testplan;
  if (typeof TESTPLAN_MAP !== 'undefined' && TESTPLAN_MAP[q.id]) return TESTPLAN_MAP[q.id];
  return 'Management of Care';
}

function testplanWiki(name) {
  return (typeof TESTPLAN_WIKI !== 'undefined' && TESTPLAN_WIKI[name]) || 'National_Council_Licensure_Examination';
}

function escapeHtml(str) {
  return String(str === undefined || str === null ? '' : str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function wikiUrl(title) {
  return WIKI_BASE + encodeURIComponent(String(title || '').trim().replace(/ /g, '_'));
}

function wikiLink(title, label) {
  if (!title) return '—';
  return `<a class="wiki-link" href="${escapeHtml(wikiUrl(title))}" target="_blank" rel="noopener noreferrer">${escapeHtml(label || 'Wikipedia')} ↗</a>`;
}

function catWiki(cat) { return CATEGORY_WIKI[cat] || 'Nursing'; }

function correctIndices(q) {
  if (Array.isArray(q.answers)) return q.answers;
  if (typeof q.answer === 'number') return [q.answer];
  return [];
}

function isSata(q) {
  return q.type === 'sata' || (Array.isArray(q.answers) && q.answers.length > 1);
}

/* ---------- Bank persistence ---------- */
function loadBank() {
  try {
    const raw = localStorage.getItem(BANK_KEY);
    if (raw !== null) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return arr;
    }
  } catch (e) { /* corrupt data — use built-in bank */ }
  return QUESTION_BANK.map(q => Object.assign({}, q));
}

let bank = loadBank();
let editingId = null;

function saveBank() {
  try {
    localStorage.setItem(BANK_KEY, JSON.stringify(bank));
  } catch (e) {
    alert('Could not save to browser storage. Changes will be lost on reload.');
  }
}

function nextId() {
  return bank.reduce((max, q) => Math.max(max, Number(q.id) || 0), 0) + 1;
}

/* ---------- Overview ---------- */
function coverageRows() {
  return TESTPLANS.map(target => {
    const count = bank.filter(q => testplanOf(q) === target.name).length;
    const pct = bank.length ? count / bank.length * 100 : 0;
    const status = pct < target.min ? 'under' : (pct > target.max ? 'over' : 'ok');
    return { ...target, count, pct, status };
  });
}

function renderOverview() {
  const categories = new Set(bank.map(q => q.category));
  const sataCount = bank.filter(isSata).length;
  const missingRationale = bank.filter(q => !q.rationale || !String(q.rationale).trim()).length;
  const avgOptions = bank.length
    ? (bank.reduce((sum, q) => sum + (q.options ? q.options.length : 0), 0) / bank.length).toFixed(1)
    : '0.0';
  const approvedCount = bank.filter(q => (q.status || 'approved') === 'approved').length;
  const pendingCount = bank.filter(q => q.status === 'pending').length;
  const rows = coverageRows();
  const inRange = rows.filter(r => r.status === 'ok').length;

  const cards = [
    [bank.length, 'Total Questions'],
    [categories.size, 'Categories'],
    [sataCount, 'Select-All Questions'],
    [`${inRange}/${rows.length}`, 'Areas In Target Range'],
    [`${approvedCount}/${bank.length}`, 'Approved Items'],
    [pendingCount, 'Pending Review'],
    [missingRationale, 'Missing Rationales'],
    [avgOptions, 'Avg. Options']
  ];
  $('overview-grid').innerHTML = cards.map(([v, l]) =>
    `<div class="overview-card"><div class="v">${escapeHtml(v)}</div><div class="l">${l}</div></div>`).join('');
}

function renderCoverage() {
  const rows = coverageRows();
  $('coverage-rows').innerHTML = rows.map(r => {
    const bandLeft = r.min / COVERAGE_SCALE * 100;
    const bandWidth = (r.max - r.min) / COVERAGE_SCALE * 100;
    const marker = Math.min(100, r.pct / COVERAGE_SCALE * 100);
    const label = r.status === 'ok' ? 'In range' : (r.status === 'under' ? 'Under target' : 'Over target');
    return `
      <div class="cov-row">
        <a class="cov-name" href="${escapeHtml(wikiUrl(testplanWiki(r.name)))}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.name)} ↗</a>
        <div class="cov-bar">
          <div class="cov-band" style="left:${bandLeft}%;width:${bandWidth}%"></div>
          <div class="cov-marker ${r.status}" style="left:${marker}%"></div>
        </div>
        <div class="cov-nums">${r.count} · ${r.pct.toFixed(1)}%</div>
        <div class="cov-target">${r.min}–${r.max}%</div>
        <div class="cov-status ${r.status}">${label}</div>
      </div>`;
  }).join('') + `
      <div class="cov-row cov-total">
        <div class="cov-name">All categories</div>
        <div class="cov-bar"></div>
        <div class="cov-nums">${bank.length} · 100%</div>
        <div class="cov-target">—</div>
        <div class="cov-status ok">${rows.filter(r => r.status === 'ok').length} in range</div>
      </div>`;
}

function renderBars() {
  const counts = {};
  bank.forEach(q => { counts[q.category] = (counts[q.category] || 0) + 1; });
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...entries.map(e => e[1]));
  $('category-bars').innerHTML = entries.length ? entries.map(([cat, n]) => `
    <div class="bar-row">
      <a class="bar-label" href="${escapeHtml(wikiUrl(catWiki(cat)))}" target="_blank" rel="noopener noreferrer">${escapeHtml(cat)} ↗</a>
      <div class="bar-track"><div class="bar-fill" style="width:${(n / max) * 100}%"></div></div>
      <div class="bar-count">${n}</div>
    </div>`).join('') : '<p class="empty-state">No questions in the bank.</p>';
}

/* ---------- Question table ---------- */
function renderTable() {
  const term = $('search-input').value.trim().toLowerCase();
  const cat = $('filter-category').value;
  const type = $('filter-type').value;
  const statusFilter = $('filter-status').value;

  const rows = bank.map((q, i) => ({ q, i })).filter(({ q }) => {
    if (cat !== 'All' && q.category !== cat) return false;
    if (type !== 'All' && (isSata(q) ? 'sata' : 'single') !== type) return false;
    if (statusFilter !== 'All' && (q.status || 'approved') !== statusFilter) return false;
    if (!term) return true;
    const haystack = [q.question, q.rationale, q.category, testplanOf(q), q.wiki, ...(q.options || [])].join(' ').toLowerCase();
    return haystack.includes(term);
  });

  $('result-count').textContent = `Showing ${rows.length} of ${bank.length}`;
  const body = $('questions-body');

  if (!rows.length) {
    body.innerHTML = `<tr><td colspan="9" class="empty-state">No questions match your filters.</td></tr>`;
    return;
  }

  body.innerHTML = rows.map(({ q, i }) => {
    const answers = correctIndices(q);
    const status = ['approved', 'pending', 'rejected'].includes(q.status) ? q.status : 'approved';
    const flagLabel = status === 'approved' ? 'Flag' : 'Approve';
    const answerText = answers.length
      ? answers.map(a => `<strong>${String.fromCharCode(65 + a)}</strong> ${escapeHtml(q.options[a] || '')}`).join('<br>')
      : '<span style="color:var(--red)">No answer set</span>';
    return `
      <tr>
        <td class="cell-num" data-label="#">${i + 1}</td>
        <td data-label="Category">${wikiLink(catWiki(q.category), q.category)}</td>
        <td class="cell-question" data-label="Question">
          <span class="q-main">${escapeHtml(q.question)}</span>
          <span class="q-meta" title="${escapeHtml(q.rationale)}">${escapeHtml(q.rationale || 'No rationale')}</span>
        </td>
        <td data-label="Type"><span class="type-badge ${isSata(q) ? 'sata' : 'single'}">${isSata(q) ? 'Select all' : 'Single'}</span></td>
        <td data-label="Status"><span class="status-badge ${status}">${status}</span></td>
        <td class="answer-cell" data-label="Correct">${answerText}</td>
        <td class="answer-cell" data-label="NCLEX area">${wikiLink(testplanWiki(testplanOf(q)), testplanOf(q))}</td>
        <td data-label="Reference">${wikiLink(q.wiki, q.wiki ? q.wiki.replace(/_/g, ' ') : '')}</td>
        <td data-label="Actions">
          <div class="row-actions">
            <button class="mini-btn" data-action="edit" data-index="${i}">Edit</button>
            <button class="mini-btn" data-action="flag" data-index="${i}">${flagLabel}</button>
            <button class="mini-btn danger" data-action="delete" data-index="${i}">Delete</button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

function refreshCategoryFilter() {
  const current = $('filter-category').value || 'All';
  const cats = Array.from(new Set(bank.map(q => q.category))).sort();
  $('filter-category').innerHTML = '<option value="All">All categories</option>' +
    cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
  $('filter-category').value = cats.includes(current) ? current : 'All';
  $('category-list').innerHTML = cats.map(c => `<option value="${escapeHtml(c)}"></option>`).join('');

  const currentPlan = $('f-testplan').value;
  $('f-testplan').innerHTML = TESTPLANS.map(t =>
    `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)} (${t.min}–${t.max}%)</option>`).join('');
  if (currentPlan) $('f-testplan').value = currentPlan;
}

function renderAll() {
  renderOverview();
  renderCoverage();
  renderBars();
  refreshCategoryFilter();
  renderTable();
}

/* ---------- Editor ---------- */
function buildOptionInputs(selected = []) {
  const wrap = $('f-options');
  wrap.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const row = document.createElement('div');
    row.className = 'option-edit';
    row.innerHTML = `
      <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
      <input type="text" class="opt-text" placeholder="Option ${String.fromCharCode(65 + i)}">
      <label class="correct-hint" title="Mark as correct answer"><input type="checkbox" class="opt-correct"></label>`;
    wrap.appendChild(row);
  }
  selected.forEach(i => {
    if (wrap.children[i]) wrap.children[i].querySelector('.opt-correct').checked = true;
  });
  syncOptionStyles();
}

function syncOptionStyles() {
  [...$('f-options').children].forEach(row => {
    row.classList.toggle('correct', row.querySelector('.opt-correct').checked);
  });
}

function enforceSingleAnswer(changedIndex) {
  if ($('f-sata').checked) return;
  [...$('f-options').children].forEach((row, i) => {
    if (i !== changedIndex) row.querySelector('.opt-correct').checked = false;
  });
  syncOptionStyles();
}

function openEditor(question) {
  editingId = question ? question.id : null;
  $('editor-title').textContent = question ? 'Edit Question' : 'Add Question';
  $('f-category').value = question ? question.category : '';
  $('f-testplan').value = question ? testplanOf(question) : (TESTPLANS[0] && TESTPLANS[0].name);
  $('f-status').value = question ? (question.status || 'approved') : 'approved';
  $('f-wiki').value = question ? (question.wiki || '') : '';
  $('f-question').value = question ? question.question : '';
  $('f-rationale').value = question ? (question.rationale || '') : '';
  const sata = question ? isSata(question) : false;
  $('f-sata').checked = sata;
  buildOptionInputs(question ? correctIndices(question) : []);
  if (question) {
    (question.options || []).slice(0, 4).forEach((text, i) => {
      const input = $('f-options').children[i] && $('f-options').children[i].querySelector('.opt-text');
      if (input) input.value = text;
    });
  }
  $('editor-modal').style.display = 'grid';
  $('f-question').focus();
}

function closeEditor() {
  $('editor-modal').style.display = 'none';
  editingId = null;
}

function saveEditor(e) {
  e.preventDefault();
  const options = [...$('f-options').children].map(row => row.querySelector('.opt-text').value.trim());
  const answers = [...$('f-options').children]
    .map((row, i) => row.querySelector('.opt-correct').checked ? i : -1)
    .filter(i => i >= 0);

  if (options.some(o => !o)) { alert('Please fill in all four answer options.'); return; }
  if (!answers.length) { alert('Please mark at least one correct answer.'); return; }
  if (!$('f-sata').checked && answers.length > 1) { alert('Single-answer questions must have exactly one correct answer.'); return; }

  const existing = editingId === null ? null : bank.find(item => item.id === editingId);
  const q = Object.assign({}, existing || {}, {
    id: editingId === null ? nextId() : editingId,
    status: $('f-status').value || 'approved',
    category: $('f-category').value.trim() || 'Uncategorized',
    testplan: $('f-testplan').value || (TESTPLANS[0] && TESTPLANS[0].name),
    question: $('f-question').value.trim(),
    options,
    answers,
    rationale: $('f-rationale').value.trim(),
    wiki: $('f-wiki').value.trim()
  });
  if ($('f-sata').checked) q.type = 'sata';
  else delete q.type;

  if (editingId === null) bank.push(q);
  else {
    const idx = bank.findIndex(item => item.id === editingId);
    if (idx >= 0) bank[idx] = q;
    else bank.push(q);
  }

  saveBank();
  if (typeof window.refreshQuestionBank === 'function') window.refreshQuestionBank();
  closeEditor();
  renderAll();
}

/* ---------- Wiring ---------- */
$('add-question').addEventListener('click', () => openEditor(null));
$('editor-cancel').addEventListener('click', closeEditor);
$('editor-form').addEventListener('submit', saveEditor);
$('f-sata').addEventListener('change', syncOptionStyles);
$('f-options').addEventListener('change', e => {
  if (!e.target.classList.contains('opt-correct')) return;
  const rows = [...$('f-options').children];
  const idx = rows.indexOf(e.target.closest('.option-edit'));
  if (e.target.checked) enforceSingleAnswer(idx);
  else syncOptionStyles();
});

$('search-input').addEventListener('input', renderTable);
$('filter-category').addEventListener('change', renderTable);
$('filter-type').addEventListener('change', renderTable);
$('filter-status').addEventListener('change', renderTable);

$('questions-body').addEventListener('click', e => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const q = bank[Number(btn.dataset.index)];
  if (!q) return;
  if (btn.dataset.action === 'edit') openEditor(q);
  if (btn.dataset.action === 'flag') {
    q.status = (q.status || 'approved') === 'approved' ? 'pending' : 'approved';
    saveBank();
    if (typeof window.refreshQuestionBank === 'function') window.refreshQuestionBank();
    renderAll();
  }
  if (btn.dataset.action === 'delete') {
    if (confirm(`Delete this question?\n\n"${q.question}"`)) {
      bank = bank.filter(item => item.id !== q.id);
      saveBank();
      if (typeof window.refreshQuestionBank === 'function') window.refreshQuestionBank();
      renderAll();
    }
  }
});

$('export-bank').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(bank, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nclex-question-bank.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

$('reset-bank').addEventListener('click', () => {
  if (confirm('Restore the original built-in question bank? Your added/edited questions will be removed.')) {
    localStorage.removeItem(BANK_KEY);
    location.reload();
  }
});

/* ---------- Init ---------- */
renderAll();

})();
