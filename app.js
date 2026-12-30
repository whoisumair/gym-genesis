'use strict';

const PLAN_NAMES = { 3000: 'Monthly', 8000: 'Quarterly', 15000: 'Half-year', 25000: 'Yearly' };
const STORAGE_KEY = 'gym-genesis-v1';
const SEED = [
  { id: 'sample-1', name: 'Sample: Ahmed Raza', plan: 8000, goal: 'Build muscle', checkIns: 14, joined: '2026-11-02' },
  { id: 'sample-2', name: 'Sample: Fatima Noor', plan: 3000, goal: 'Lose weight', checkIns: 9, joined: '2026-12-01' },
  { id: 'sample-3', name: 'Sample: Usman Tariq', plan: 25000, goal: 'Strength', checkIns: 41, joined: '2026-08-15' },
  { id: 'sample-4', name: 'Sample: Zainab Ali', plan: 15000, goal: 'General fitness', checkIns: 22, joined: '2026-10-10' },
];

function summarise(members) {
  return {
    totalMembers: members.length,
    revenue: members.reduce((sum, m) => sum + Number(m.plan), 0),
    totalCheckIns: members.reduce((sum, m) => sum + m.checkIns, 0),
    avgCheckIns: members.length
      ? Math.round(members.reduce((sum, m) => sum + m.checkIns, 0) / members.length)
      : 0,
  };
}

if (typeof module !== 'undefined') module.exports = { summarise, PLAN_NAMES };

if (typeof document !== 'undefined') {
  const load = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [...SEED]; }
    catch { return [...SEED]; }
  };
  let members = load();
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rs = (n) => 'Rs ' + n.toLocaleString('en-PK');

  function render() {
    const s = summarise(members);
    document.getElementById('stats').innerHTML = `
      <div><strong>${s.totalMembers}</strong><span>members</span></div>
      <div><strong>${rs(s.revenue)}</strong><span>plan revenue</span></div>
      <div><strong>${s.totalCheckIns}</strong><span>total check-ins</span></div>
      <div><strong>${s.avgCheckIns}</strong><span>avg check-ins / member</span></div>`;

    const query = document.getElementById('search').value.toLowerCase();
    const shown = members.filter((m) => m.name.toLowerCase().includes(query) || m.goal.toLowerCase().includes(query));
    document.getElementById('list').innerHTML = shown.map((m) => `
      <li>
        <div class="row"><strong>${esc(m.name)}</strong><span class="plan">${PLAN_NAMES[m.plan]}</span></div>
        <p>${esc(m.goal)} · ${rs(Number(m.plan))} · joined ${esc(m.joined)} · ${m.checkIns} check-ins</p>
        <button class="btn small" data-checkin="${m.id}">Check in</button>
      </li>`).join('') || '<li>No members match your search.</li>';

    document.querySelectorAll('[data-checkin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        members = members.map((m) => (m.id === btn.dataset.checkin ? { ...m, checkIns: m.checkIns + 1 } : m));
        save(); render();
      });
    });
  }

  document.getElementById('search').addEventListener('input', render);
  document.getElementById('memberForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target).entries());
    if (!data.name || data.name.trim().length < 2) return;
    members = [{
      id: `m-${Date.now()}`, name: data.name.trim(), plan: Number(data.plan),
      goal: data.goal, checkIns: 0, joined: new Date().toISOString().slice(0, 10),
    }, ...members];
    save(); render(); event.target.reset();
    document.getElementById('feedback').textContent = 'Member added — see them at the top of the list.';
  });

  render();
}
