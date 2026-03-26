// ===== DEMO DATA =====

const TEAM = [
  { id: 1, name: 'Tomáš Dvořák', role: 'Frontend vývojář', avatar: 'Tomas', points: 1340, penalties: 0 },
  { id: 2, name: 'Lucie Marková', role: 'Backend vývojářka', avatar: 'Lucie', points: 1210, penalties: 0 },
  { id: 3, name: 'Karel Svoboda', role: 'Full-stack vývojář', avatar: 'Karel', points: 890, penalties: -40 },
  { id: 4, name: 'Petra Veselá', role: 'Designérka', avatar: 'Petra', points: 1050, penalties: 0 },
  { id: 5, name: 'Jakub Černý', role: 'DevOps inženýr', avatar: 'Jakub', points: 760, penalties: -15 },
  { id: 6, name: 'Eva Horáková', role: 'QA inženýrka', avatar: 'Eva', points: 980, penalties: 0 },
  { id: 7, name: 'Martin Procházka', role: 'Projektový manažer', avatar: 'Martin', points: 670, penalties: 0 },
  { id: 8, name: 'Ondřej Kučera', role: 'Backend vývojář', avatar: 'Ondrej', points: 540, penalties: -60 },
];

const PROJECTS = [
  { id: 'p1', name: 'Redesign mobilní aplikace', client: 'FinTech s.r.o.', health: 'green', progress: 72, tasks: 34, done: 24, blocked: 1, budgetPlanned: 45000, budgetUsed: 31500 },
  { id: 'p2', name: 'E-shop platforma', client: 'ShopMax s.r.o.', health: 'orange', progress: 55, tasks: 28, done: 15, blocked: 2, budgetPlanned: 60000, budgetUsed: 51000 },
  { id: 'p3', name: 'Integrace CRM', client: 'SalesForward', health: 'green', progress: 88, tasks: 20, done: 17, blocked: 0, budgetPlanned: 25000, budgetUsed: 19500 },
  { id: 'p4', name: 'Datový pipeline v2', client: 'DataFlow Labs', health: 'red', progress: 35, tasks: 22, done: 7, blocked: 2, budgetPlanned: 30000, budgetUsed: 27600 },
  { id: 'p5', name: 'Analytický dashboard', client: 'InsightMetrics', health: 'green', progress: 60, tasks: 18, done: 11, blocked: 0, budgetPlanned: 20000, budgetUsed: 11000 },
  { id: 'p6', name: 'API Gateway', client: 'CloudNet', health: 'orange', progress: 42, tasks: 12, done: 5, blocked: 0, budgetPlanned: 15000, budgetUsed: 12600 },
  { id: 'p7', name: 'Auth Microservice', client: 'SecureID', health: 'green', progress: 90, tasks: 8, done: 7, blocked: 0, budgetPlanned: 10000, budgetUsed: 7200 },
];

const BLOCKERS = [
  { id: 'TSK-042', title: 'Integrace platební brány stojí — čekáme na API klíče od klienta', project: 'E-shop platforma', projectId: 'p2', assignee: TEAM[2], daysBlocked: 4, priority: 'Vysoká',
    description: 'Potřebujeme produkční API klíče od ShopMax pro dokončení integrace platební brány. Testování v sandboxu je hotové, ale bez živých přístupů nemůžeme pokračovat.',
    criteria: [
      { text: 'Obdržet produkční API klíče od klienta', done: false },
      { text: 'Nakonfigurovat platební endpointy v produkčním prostředí', done: false },
      { text: 'Spustit end-to-end test platebního toku', done: false },
      { text: 'Aktualizovat zpracování chyb pro produkční odpovědi', done: true },
    ],
  },
  { id: 'TSK-067', title: 'Migrační skript selhává na stagingu', project: 'Datový pipeline v2', projectId: 'p4', assignee: TEAM[1], daysBlocked: 3, priority: 'Kritická',
    description: 'Migrační skript pro nové změny schématu vyvolává chyby na stagingové databázi. Vypadá to na problém s cizími klíči u starých dat.',
    criteria: [
      { text: 'Identifikovat všechny konfliktní cizí klíče', done: true },
      { text: 'Vytvořit cleanup skript pro zastaralé záznamy', done: false },
      { text: 'Úspěšně spustit migraci na stagingu', done: false },
      { text: 'Ověřit integritu dat po migraci', done: false },
    ],
  },
  { id: 'TSK-089', title: 'iOS build selhává po aktualizaci Xcode 16', project: 'Redesign mobilní aplikace', projectId: 'p1', assignee: TEAM[0], daysBlocked: 2, priority: 'Vysoká',
    description: 'Po aktualizaci na Xcode 16 je iOS build pipeline rozbitý. Několik deprecovaných API varování se změnilo na chyby.',
    criteria: [
      { text: 'Provést audit všech deprecovaných API volání', done: true },
      { text: 'Nahradit deprecovaná API novými ekvivalenty', done: false },
      { text: 'Úspěšně sestavit na Xcode 16', done: false },
      { text: 'Projít všechny stávající UI testy', done: false },
    ],
  },
  { id: 'TSK-103', title: 'Třetí strana auth provider občasně vrací chyby 500', project: 'E-shop platforma', projectId: 'p2', assignee: TEAM[4], daysBlocked: 1, priority: 'Střední',
    description: 'OAuth provider občasně vrací chyby 500 ve špičkách. Potřebujeme implementovat mechanismus opakování a zvážit záložní řešení.',
    criteria: [
      { text: 'Zalogovat a analyzovat vzory chyb', done: true },
      { text: 'Implementovat exponenciální backoff retry', done: false },
      { text: 'Přidat záložní metodu autentizace', done: false },
      { text: 'Nastavit monitorovací alerty', done: false },
    ],
  },
  { id: 'TSK-115', title: 'ETL job datového pipeline timeoutuje na velkých datasetech', project: 'Datový pipeline v2', projectId: 'p4', assignee: TEAM[7], daysBlocked: 5, priority: 'Kritická',
    description: 'ETL pipeline timeoutuje při zpracování datasetů větších než 2 GB. Potřebujeme optimalizovat transformační krok nebo implementovat zpracování po částech.',
    criteria: [
      { text: 'Profilovat aktuální ETL bottleneck', done: true },
      { text: 'Implementovat zpracování po částech pro velké soubory', done: false },
      { text: 'Optimalizovat SQL transformační dotazy', done: false },
      { text: 'Otestovat s 5GB datasetem úspěšně', done: false },
    ],
  },
];

const DEADLINES = [
  { title: 'Beta release mobilní aplikace', project: 'Redesign mobilní aplikace', date: '28. 3. 2026', urgency: 'urgent' },
  { title: 'E-shop Sprint 4 Demo', project: 'E-shop platforma', date: '29. 3. 2026', urgency: 'urgent' },
  { title: 'Finální dodávka CRM', project: 'Integrace CRM', date: '2. 4. 2026', urgency: 'soon' },
  { title: 'Staging sign-off datového pipeline', project: 'Datový pipeline v2', date: '5. 4. 2026', urgency: 'soon' },
  { title: 'Revize analytického dashboardu v1', project: 'Analytický dashboard', date: '10. 4. 2026', urgency: 'normal' },
  { title: 'Bezpečnostní audit API Gateway', project: 'API Gateway', date: '15. 4. 2026', urgency: 'normal' },
];

// Penalizační pravidla (pro zobrazení v Zóně pozornosti)
const PENALTIES = [
  { member: TEAM[7], points: -60, reasons: [
    { text: 'Pozdní nahlášení blokeru TSK-115 (5 dní bez změny stavu)', points: -30 },
    { text: 'Překročení termínu TSK-112 o 3 dny', points: -30 },
  ]},
  { member: TEAM[2], points: -40, reasons: [
    { text: 'Pozdní nahlášení blokeru TSK-042 (stav nezměněn 4 dny)', points: -25 },
    { text: 'Překročení termínu TSK-039 o 1 den', points: -15 },
  ]},
  { member: TEAM[4], points: -15, reasons: [
    { text: 'Bloker TSK-103 nahlášen těsně před deadlinem', points: -15 },
  ]},
];

const HELPING_HAND = [
  { member: TEAM[2], tasks: [
    { id: 'TSK-042', title: 'Integrace platební brány stojí' },
    { id: 'TSK-044', title: 'Checkout flow — edge cases validace' },
  ]},
  { member: TEAM[7], tasks: [
    { id: 'TSK-115', title: 'ETL job timeoutuje na velkých datasetech' },
    { id: 'TSK-118', title: 'Revize logiky deduplikace dat' },
    { id: 'TSK-120', title: 'Nastavení monitoringu pipeline' },
  ]},
];

// ===== AVATAR HELPER =====
function avatarUrl(seed) {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
}

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
});

// ===== VIEW SWITCHING =====
document.querySelectorAll('[data-view]').forEach(btn => {
  btn.addEventListener('click', () => {
    const view = btn.getAttribute('data-view');
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(`view-${view}`).classList.add('active');
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.nav-tab[data-view="${view}"]`)?.classList.add('active');
  });
});

// ===== RENDER BLOCKERS =====
function renderBlockers() {
  const list = document.getElementById('blockersList');
  list.innerHTML = BLOCKERS.map(b => `
    <div class="blocker-item" data-task-id="${b.id}">
      <img class="blocker-avatar" src="${avatarUrl(b.assignee.avatar)}" alt="${b.assignee.name}">
      <div class="blocker-info">
        <div class="blocker-title">${b.title}</div>
        <div class="blocker-meta">
          <span class="blocker-project">${b.project}</span>
          <span class="blocker-days">${b.daysBlocked} d. blokováno</span>
        </div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.blocker-item').forEach(item => {
    item.addEventListener('click', () => openTaskPanel(item.dataset.taskId));
  });
}

// ===== RENDER BUDGET =====
function renderBudget() {
  const list = document.getElementById('budgetList');
  list.innerHTML = PROJECTS.map(p => {
    const pct = Math.round((p.budgetUsed / p.budgetPlanned) * 100);
    const cls = pct >= 90 ? 'danger' : pct >= 80 ? 'warning' : 'ok';
    return `
      <div class="budget-item">
        <div class="budget-top">
          <span class="budget-name">${p.name}</span>
          <span class="budget-amount">${(p.budgetUsed / 1000).toFixed(1)}k / ${(p.budgetPlanned / 1000).toFixed(0)}k Kč</span>
        </div>
        <div class="budget-bar-bg">
          <div class="budget-bar-fill ${cls}" style="width: ${pct}%"></div>
        </div>
        <div class="budget-percent ${cls}">${pct}%${pct >= 80 ? ' ⚠️' : ''}</div>
      </div>
    `;
  }).join('');
}

// ===== RENDER TIMELINE =====
function renderTimeline() {
  const list = document.getElementById('timelineList');
  list.innerHTML = DEADLINES.map(d => `
    <div class="timeline-item">
      <div class="timeline-dot ${d.urgency}"></div>
      <div class="timeline-info">
        <div class="timeline-title">${d.title}</div>
        <div class="timeline-date">${d.date}</div>
        <span class="timeline-project-tag">${d.project}</span>
      </div>
    </div>
  `).join('');
}

// ===== RENDER PROJECTS =====
function renderProjects() {
  const list = document.getElementById('projectsList');
  list.innerHTML = `<div class="projects-grid">${PROJECTS.map(p => `
    <div class="project-card health-${p.health}">
      <div class="project-name"><span class="project-health-dot health-dot-${p.health}"></span>${p.name}</div>
      <div class="project-client">${p.client}</div>
      <div class="project-stats">
        <span class="project-stat">&#9989; ${p.done}/${p.tasks}</span>
        ${p.blocked > 0 ? `<span class="project-stat" style="color:var(--accent-red)">&#128721; ${p.blocked}</span>` : ''}
        <span class="project-stat">${p.progress}%</span>
      </div>
      <div class="project-progress-bar"><div class="project-progress-fill" style="width:${p.progress}%"></div></div>
    </div>
  `).join('')}</div>`;
}

// ===== BURN-DOWN CHART =====
function drawBurndown() {
  const canvas = document.getElementById('burndownCanvas');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;

  canvas.width = canvas.offsetWidth * dpr;
  canvas.height = canvas.offsetHeight * dpr;
  ctx.scale(dpr, dpr);

  const w = canvas.offsetWidth;
  const h = canvas.offsetHeight;
  const pad = { top: 20, right: 20, bottom: 35, left: 45 };
  const chartW = w - pad.left - pad.right;
  const chartH = h - pad.top - pad.bottom;

  ctx.clearRect(0, 0, w, h);

  const totalTasks = 142;
  const days = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne', 'Po', 'Út', 'St'];
  const ideal = [142, 128, 114, 99, 85, 71, 57, 43, 28, 14];
  const actual = [142, 135, 125, 118, 105, 98, 88, 79, 72, null];

  const style = getComputedStyle(document.documentElement);
  const gridColor = style.getPropertyValue('--chart-grid').trim();
  const textColor = style.getPropertyValue('--text-muted').trim();

  // Y-axis grid
  for (let i = 0; i <= 5; i++) {
    const y = pad.top + (chartH / 5) * i;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();

    ctx.fillStyle = textColor;
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(totalTasks - (totalTasks / 5) * i), pad.left - 8, y + 4);
  }

  // X-axis labels
  ctx.textAlign = 'center';
  days.forEach((d, i) => {
    const x = pad.left + (chartW / (days.length - 1)) * i;
    ctx.fillStyle = textColor;
    ctx.fillText(d, x, h - 8);
  });

  // Ideal line (dashed)
  ctx.setLineDash([6, 4]);
  ctx.strokeStyle = style.getPropertyValue('--text-muted').trim();
  ctx.lineWidth = 2;
  ctx.beginPath();
  ideal.forEach((v, i) => {
    const x = pad.left + (chartW / (days.length - 1)) * i;
    const y = pad.top + chartH - (v / totalTasks) * chartH;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  // Actual line
  const actualFiltered = actual.filter(v => v !== null);
  const gradient = ctx.createLinearGradient(pad.left, 0, w - pad.right, 0);
  gradient.addColorStop(0, '#3b82f6');
  gradient.addColorStop(1, '#a855f7');

  ctx.strokeStyle = gradient;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  actualFiltered.forEach((v, i) => {
    const x = pad.left + (chartW / (days.length - 1)) * i;
    const y = pad.top + chartH - (v / totalTasks) * chartH;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Area fill under actual
  ctx.beginPath();
  actualFiltered.forEach((v, i) => {
    const x = pad.left + (chartW / (days.length - 1)) * i;
    const y = pad.top + chartH - (v / totalTasks) * chartH;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  const lastX = pad.left + (chartW / (days.length - 1)) * (actualFiltered.length - 1);
  ctx.lineTo(lastX, pad.top + chartH);
  ctx.lineTo(pad.left, pad.top + chartH);
  ctx.closePath();
  const areaGrad = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH);
  areaGrad.addColorStop(0, 'rgba(59,130,246,0.15)');
  areaGrad.addColorStop(1, 'rgba(59,130,246,0.02)');
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Dots on actual
  actualFiltered.forEach((v, i) => {
    const x = pad.left + (chartW / (days.length - 1)) * i;
    const y = pad.top + chartH - (v / totalTasks) * chartH;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#a855f7';
    ctx.fill();
    ctx.strokeStyle = style.getPropertyValue('--bg-card').trim();
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Legend
  ctx.font = '11px Inter, sans-serif';
  ctx.setLineDash([6, 4]);
  ctx.strokeStyle = textColor;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(w - 180, 12); ctx.lineTo(w - 160, 12); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = textColor;
  ctx.textAlign = 'left';
  ctx.fillText('Ideální', w - 155, 15);

  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(w - 100, 12); ctx.lineTo(w - 80, 12); ctx.stroke();
  ctx.fillStyle = '#a855f7';
  ctx.fillText('Skutečný', w - 75, 15);
}

// ===== POPULATE BURNDOWN FILTER =====
function populateBurndownFilter() {
  const sel = document.getElementById('burndownFilter');
  PROJECTS.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    sel.appendChild(opt);
  });
}

// ===== RENDER GAMIFICATION MINI (Dashboard) =====
function renderGamificationMini() {
  // Show top 3 from leaderboard instead of "Jumper of the Week"
  const sorted = [...TEAM].sort((a, b) => (b.points + b.penalties) - (a.points + a.penalties));
  const top3 = sorted.slice(0, 3);

  document.getElementById('miniLeaderboardPreview').innerHTML = `
    <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:6px;font-weight:600;">TOP 3 žebříčku</div>
    ${top3.map((m, i) => `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
        <span style="font-weight:800;color:${i === 0 ? 'var(--accent-gold)' : i === 1 ? 'var(--text-secondary)' : 'var(--accent-orange)'};width:18px;">${i + 1}.</span>
        <img class="mini-help-avatar" src="${avatarUrl(m.avatar)}" alt="${m.name}">
        <span style="font-weight:600;font-size:0.85rem;flex:1;">${m.name}</span>
        <span style="font-weight:700;font-size:0.8rem;color:var(--accent-purple);">${(m.points + m.penalties).toLocaleString()} b.</span>
      </div>
    `).join('')}
  `;

  document.getElementById('miniHelp').innerHTML = HELPING_HAND.map(h => `
    <div class="mini-help-item" data-view="gamification">
      <img class="mini-help-avatar" src="${avatarUrl(h.member.avatar)}" alt="${h.member.name}">
      <span class="mini-help-name">${h.member.name}</span>
      <span class="mini-help-count">${h.tasks.length} blokováno</span>
    </div>
  `).join('');

  document.querySelectorAll('.mini-help-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      document.getElementById('view-gamification').classList.add('active');
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      document.querySelector('.nav-tab[data-view="gamification"]')?.classList.add('active');
    });
  });
}

// ===== RENDER LEADERBOARD =====
function renderLeaderboard() {
  const sorted = [...TEAM].sort((a, b) => (b.points + b.penalties) - (a.points + a.penalties));
  const container = document.getElementById('leaderboard');
  container.innerHTML = sorted.map((m, i) => {
    const netPoints = m.points + m.penalties;
    const rankClass = i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : 'rank-other';
    const hasPenalty = m.penalties < 0;
    return `
      <div class="leaderboard-item ${hasPenalty ? 'has-penalty' : ''}">
        <div class="leaderboard-rank ${rankClass}">${i + 1}</div>
        <img class="leaderboard-avatar" src="${avatarUrl(m.avatar)}" alt="${m.name}">
        <div class="leaderboard-info">
          <div class="leaderboard-name">${m.name}</div>
          <div class="leaderboard-role">${m.role}</div>
        </div>
        <div class="leaderboard-badges">
          ${hasPenalty ? `<span class="penalty-tag">${m.penalties} b.</span>` : '<span class="clean-tag">bez penalizace</span>'}
        </div>
        <div class="leaderboard-points">${netPoints.toLocaleString()} b.</div>
      </div>
    `;
  }).join('');
}

// ===== RENDER HELPING HAND =====
function renderHelpingHand() {
  const container = document.getElementById('helpingList');
  container.innerHTML = HELPING_HAND.map((h, idx) => `
    <div class="helping-item" data-helping-idx="${idx}">
      <div class="helping-top">
        <img class="helping-avatar" src="${avatarUrl(h.member.avatar)}" alt="${h.member.name}">
        <div>
          <div class="helping-name">${h.member.name} <span class="badge badge-orange">${h.tasks.length} úkolů</span></div>
          <div class="helping-hint">Kdo dnes pomůže ${h.member.name.split(' ')[0]}ovi? Klikni pro zobrazení úkolů</div>
        </div>
      </div>
      <div class="helping-tasks" id="helpTasks-${idx}">
        ${h.tasks.map(t => `
          <div class="helping-task" data-task-id="${t.id}">
            <span class="helping-task-icon">🔴</span>
            <span>${t.id}: ${t.title}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.helping-item').forEach(item => {
    item.addEventListener('click', (e) => {
      const idx = item.dataset.helpingIdx;
      const tasks = document.getElementById(`helpTasks-${idx}`);
      tasks.classList.toggle('expanded');
    });
  });

  container.querySelectorAll('.helping-task').forEach(task => {
    task.addEventListener('click', (e) => {
      e.stopPropagation();
      openTaskPanel(task.dataset.taskId);
    });
  });
}

// ===== RENDER PENALIZED ZONE =====
function renderPenalized() {
  const container = document.getElementById('penalizedList');
  container.innerHTML = PENALTIES.map(p => `
    <div class="penalized-item">
      <div class="penalized-top">
        <img class="helping-avatar" src="${avatarUrl(p.member.avatar)}" alt="${p.member.name}">
        <div class="penalized-info">
          <div class="penalized-name">${p.member.name}</div>
          <div class="penalized-total">${p.points} bodů celkem</div>
        </div>
      </div>
      <ul class="penalized-reasons">
        ${p.reasons.map(r => `
          <li class="penalized-reason">
            <span class="penalized-reason-text">${r.text}</span>
            <span class="penalized-reason-pts">${r.points} b.</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');
}

// ===== TASK SIDE PANEL =====
const overlay = document.getElementById('overlay');
const sidePanel = document.getElementById('sidePanel');
const panelClose = document.getElementById('panelClose');

function openTaskPanel(taskId) {
  const task = BLOCKERS.find(b => b.id === taskId);
  if (!task) return;

  document.getElementById('panelTaskId').textContent = task.id;
  document.getElementById('panelTitle').textContent = task.title;
  document.getElementById('panelProject').textContent = task.project;
  document.getElementById('panelDeadline').textContent = DEADLINES.find(d => d.project === task.project)?.date || '—';
  document.getElementById('panelPriority').innerHTML = `<span style="color:${task.priority === 'Kritická' ? 'var(--accent-red)' : 'var(--accent-orange)'};font-weight:700">${task.priority}</span>`;

  const assigneeEl = document.getElementById('panelAssignee');
  assigneeEl.innerHTML = `<img class="avatar-sm" src="${avatarUrl(task.assignee.avatar)}" alt="${task.assignee.name}"> <span>${task.assignee.name}</span>`;

  document.getElementById('panelDescription').textContent = task.description;

  // Status buttons
  document.querySelectorAll('.status-btn').forEach(btn => {
    btn.classList.remove('active-status');
    if (btn.dataset.status === 'blocked') btn.classList.add('active-status');
  });

  // Criteria
  const criteriaList = document.getElementById('panelCriteria');
  criteriaList.innerHTML = task.criteria.map((c, i) => `
    <li class="criteria-item">
      <div class="criteria-checkbox ${c.done ? 'checked' : ''}" data-idx="${i}">✓</div>
      <span class="criteria-text ${c.done ? 'done' : ''}">${c.text}</span>
    </li>
  `).join('');

  criteriaList.querySelectorAll('.criteria-checkbox').forEach(cb => {
    cb.addEventListener('click', () => {
      const idx = parseInt(cb.dataset.idx);
      task.criteria[idx].done = !task.criteria[idx].done;
      cb.classList.toggle('checked');
      cb.nextElementSibling.classList.toggle('done');

      if (task.criteria.every(c => c.done)) {
        showToast('+10 bodů! Všechna kritéria splněna!');
      }
    });
  });

  overlay.classList.add('active');
  sidePanel.classList.add('open');
}

function closeSidePanel() {
  overlay.classList.remove('active');
  sidePanel.classList.remove('open');
}

panelClose.addEventListener('click', closeSidePanel);
overlay.addEventListener('click', closeSidePanel);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSidePanel(); });

// Status button switching
document.querySelectorAll('.status-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.status-btn').forEach(b => b.classList.remove('active-status'));
    btn.classList.add('active-status');

    if (btn.dataset.status === 'done') {
      showToast('+10 bodů! Úkol dokončen!');
    }
  });
});

// Nahlásit bloker button
document.getElementById('btnAskHelp').addEventListener('click', () => {
  document.querySelectorAll('.status-btn').forEach(b => b.classList.remove('active-status'));
  document.querySelector('.status-btn[data-status="blocked"]').classList.add('active-status');
  showToast('Bloker nahlášen. Zobrazí se na PM Control Center dashboardu.');
});

// ===== TOAST =====
function showToast(text) {
  const toast = document.getElementById('pointsToast');
  toast.querySelector('.toast-text').textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== INIT =====
function init() {
  renderBlockers();
  renderBudget();
  renderTimeline();
  renderProjects();
  populateBurndownFilter();
  drawBurndown();
  renderGamificationMini();
  renderLeaderboard();
  renderHelpingHand();
  renderPenalized();

  // Redraw chart on resize
  window.addEventListener('resize', drawBurndown);
}

init();
