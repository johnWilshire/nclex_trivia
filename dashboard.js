/* Progress dashboard: summary, 14-day activity, area accuracy, leaderboards, and data tools. */

function renderDashboard(p, stats) {
  const today = todayKey();

  const totals = Object.values(p.areas).reduce((sum, a) => ({ c: sum.c + a.c, t: sum.t + a.t }), { c: 0, t: 0 });
  const accuracy = totals.t ? Math.round(totals.c / totals.t * 100) + '%' : '—';
  const due = dueIds(p, today).length;
  $('dash-summary').innerHTML = [
    [stats.roundsPlayed, 'Rounds played'],
    [totals.t, 'Questions answered'],
    [accuracy, 'Overall accuracy'],
    [currentStreak(p, today), 'Daily streak'],
    [due, 'Due for review']
  ].map(([v, l]) => `<div class="stat-card"><div class="stat-value">${escapeHtml(v)}</div><div class="stat-label">${l}</div></div>`).join('');

  const days = [];
  for (let i = 13; i >= 0; i--) {
    const key = addDays(today, -i);
    const a = p.activity && p.activity[key] ? p.activity[key] : { c: 0, t: 0 };
    days.push({ key, c: a.c, t: a.t });
  }
  const maxT = Math.max(1, ...days.map(d => d.t));
  $('dash-activity').innerHTML = days.map(d => {
    const height = d.t ? Math.max(6, d.t / maxT * 100) : 2;
    const pct = d.t ? Math.round(d.c / d.t * 100) + '%' : 'no answers';
    const label = d.key.slice(5);
    return `<div class="act-col" title="${label}: ${d.t} answered, ${pct}">
      <div class="act-bar-wrap"><div class="act-bar" style="height:${height}%"></div></div>
      <div class="act-label">${label.slice(3)}</div>
    </div>`;
  }).join('');

  $('dash-areas').innerHTML = TESTPLAN_TARGETS.map(t => {
    const a = p.areas[t.name];
    const pct = a && a.t ? Math.round(a.c / a.t * 100) : null;
    return `
      <div class="area-row">
        <span class="area-name">${escapeHtml(t.name)} — ${a && a.t ? a.c + '/' + a.t : 'no answers yet'}</span>
        <span class="area-score">${pct === null ? '—' : pct + '%'} <span class="muted-small">target ${t.min}–${t.max}% of exam</span></span>
      </div>`;
  }).join('');

  const modes = Object.keys(p.leaderboard || {});
  $('dash-board').innerHTML = modes.length
    ? modes.map(m => `
        <div class="board">
          <div class="board-title">${escapeHtml(m)}</div>
          ${p.leaderboard[m].map((e, i) => `<div class="board-row"><span>${i + 1}. ${e.score} pts</span><span class="muted-small">${e.accuracy}% · ${escapeHtml(e.date)}</span></div>`).join('')}
        </div>`).join('')
    : '<p class="muted-small">Finish a round to start the leaderboards.</p>';
}

function exportProgressFile(stats, p, customBank) {
  const blob = new Blob([JSON.stringify(buildExport(stats, p, customBank), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nclex-trivia-progress.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
