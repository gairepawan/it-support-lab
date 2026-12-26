/* IT Support Lab — Enterprise App Shell, State Store & All 13 Interactive Views */
(function () {
  const { EMPLOYEES, ALL_AD_GROUPS, SCENARIOS, BADGES, KB_ARTICLES } = window.ITLabData;
  const Engine = window.ITLabEngine;

  const STORAGE_KEY = 'it_support_lab_state_v1';
  const NAV_GROUPS = [
    {
      label: 'Service Desk',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: 'home' },
        { id: 'my-tickets', label: 'My Tickets', icon: 'user-check' },
        { id: 'ticket-queue', label: 'Ticket Queue', icon: 'inbox' },
      ],
    },
    {
      label: 'Virtual IT Lab',
      items: [
        { id: 'virtual-lab', label: 'Virtual IT Lab', icon: 'terminal' },
        { id: 'active-directory', label: 'Active Directory', icon: 'users' },
        { id: 'windows-sim', label: 'Windows Simulator', icon: 'monitor' },
        { id: 'network-lab', label: 'Network Lab', icon: 'network' },
        { id: 'm365-lab', label: 'Microsoft 365 Lab', icon: 'cloud' },
        { id: 'remote-support', label: 'Remote Support', icon: 'screen-share' },
      ],
    },
    {
      label: 'Training & Docs',
      items: [
        { id: 'scenarios', label: 'Training Scenarios', icon: 'layers' },
        { id: 'knowledge-base', label: 'Knowledge Base', icon: 'book' },
        { id: 'performance', label: 'Performance & Badges', icon: 'award' },
      ],
    },
    {
      label: 'System',
      items: [{ id: 'settings', label: 'Settings', icon: 'settings' }],
    },
  ];

  const ICONS = {
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    'user-check': '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4"/><path d="m16 11 2 2 4-4"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><line x1="12" y1="12" x2="12" y2="8"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    'screen-share': '<path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m17 8 5-5"/><path d="M17 3h5v5"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09c-.74.02-1.25.4-1.51 1z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  };

  function icon(name, cls = 'w-4 h-4') {
    return `<svg class="${cls} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.layers}</svg>`;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function createTicketFromScenario(scenarioId, ticketNumber, opts = {}) {
    const scn = Engine.getScenario(scenarioId);
    const emp = Engine.getEmployee(scn.employeeId);
    const now = Date.now() - (opts.ageMinutes || 4) * 60000;
    return {
      id: `t-${ticketNumber}-${Math.random().toString(36).slice(2, 6)}`,
      ticketNumber,
      scenarioId: scn.id,
      employeeId: emp.id,
      employeeName: emp.fullName,
      employeeEmail: emp.email,
      department: emp.department,
      deviceName: emp.deviceName,
      location: emp.location,
      title: scn.title,
      description: scn.complaint,
      category: scn.category,
      priority: scn.priority,
      status: opts.status || 'Open',
      assignedTo: opts.assignedTo !== undefined ? opts.assignedTo : null,
      createdAt: now,
      slaMinutes: scn.slaMinutes,
      trainingMode: opts.trainingMode || 'guided',
      messages: [
        { id: 'm1', sender: 'employee', senderName: emp.fullName, body: scn.complaint, timestamp: new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ],
      notes: [],
      activity: [
        { id: 'a1', actor: 'Service Desk System', action: 'Ticket Created', detail: `Submitted by ${emp.fullName} (${emp.deviceName})`, timestamp: new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ],
      labState: Engine.buildInitialLabState(scn.id),
    };
  }

  function defaultState() {
    const seeded = [
      createTicketFromScenario('scn-02', 'INC-1001', { assignedTo: 'Alex Morgan', status: 'In Progress', ageMinutes: 6, trainingMode: 'guided' }),
      createTicketFromScenario('scn-11', 'INC-1002', { assignedTo: 'Alex Morgan', status: 'Open', ageMinutes: 12, trainingMode: 'practice' }),
      createTicketFromScenario('scn-03', 'INC-1003', { assignedTo: null, status: 'New', ageMinutes: 3, trainingMode: 'guided' }),
      createTicketFromScenario('scn-04', 'INC-1004', { assignedTo: null, status: 'New', ageMinutes: 15, trainingMode: 'guided' }),
      createTicketFromScenario('scn-12', 'INC-1005', { assignedTo: null, status: 'Open', ageMinutes: 9, trainingMode: 'practice' }),
      createTicketFromScenario('scn-05', 'INC-1006', { assignedTo: 'Alex Morgan', status: 'Open', ageMinutes: 18, trainingMode: 'guided' }),
      createTicketFromScenario('scn-13', 'INC-1007', { assignedTo: null, status: 'New', ageMinutes: 22, trainingMode: 'practice' }),
      createTicketFromScenario('scn-14', 'INC-1008', { assignedTo: null, status: 'Open', ageMinutes: 7, trainingMode: 'practice' }),
      createTicketFromScenario('scn-17', 'INC-1009', { assignedTo: null, status: 'New', ageMinutes: 5, trainingMode: 'challenge' }),
      createTicketFromScenario('scn-22', 'INC-1010', { assignedTo: null, status: 'Open', ageMinutes: 2, trainingMode: 'challenge' }),
      createTicketFromScenario('scn-25', 'INC-1011', { assignedTo: null, status: 'New', ageMinutes: 1, trainingMode: 'challenge' }),
    ];

    return {
      profile: { name: 'Alex Morgan', role: 'L1 Support Technician', department: 'IT Service Desk', email: 'amorgan@meridiancorp.com', xp: 240 },
      settings: { theme: 'light', defaultMode: 'guided', showToasts: true },
      nextTicketSeq: 1012,
      tickets: seeded,
      activeTicketId: seeded[0].id,
      attempts: [
        { scenarioId: 'scn-01', title: 'Employee Forgot Windows Password', category: 'Account & Access', difficulty: 'Beginner', score: 92, xpAwarded: 110, elapsedSeconds: 185, docsScore: 90, commsScore: 95, mode: 'guided', completedAt: 'Dec 25, 04:10 PM' },
        { scenarioId: 'scn-08', title: 'External Monitor Displays No Signal', category: 'Hardware', difficulty: 'Beginner', score: 88, xpAwarded: 130, elapsedSeconds: 210, docsScore: 84, commsScore: 86, mode: 'practice', completedAt: 'Dec 25, 05:35 PM' },
      ],
      earnedBadges: ['first-ticket'],
      kbBookmarks: ['kb-01', 'kb-02'],
      activityFeed: [
        { id: 'f1', text: 'Critical ticket INC-1011 logged — Floor 4 multi-user outage', time: '1m ago', type: 'alert' },
        { id: 'f2', text: 'Security alert INC-1010 queued for Claire Miller (MFA prompts)', time: '2m ago', type: 'alert' },
        { id: 'f3', text: 'Alex Morgan picked up INC-1001 (AD Account Lockout)', time: '6m ago', type: 'info' },
        { id: 'f4', text: 'Badge unlocked: First Ticket Resolved (+110 XP)', time: 'Yesterday', type: 'success' },
      ],
      examSession: null,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.tickets) && parsed.tickets.length) return parsed;
      }
    } catch (e) { /* ignore storage errors */ }
    return defaultState();
  }

  let state = loadState();
  let ui = {
    view: 'dashboard',
    mobileMenu: false,
    modalTicketId: null,
    modalTicketTab: 'overview',
    feedbackResult: null,
    searchModalOpen: false,
    newTicketModalOpen: false,
    globalQuery: '',
    // Queue filters
    qSearch: '', qStatus: 'ALL', qPriority: 'ALL', qCategory: 'ALL', qSort: 'newest', qPage: 1,
    // Lab state
    labRightTab: 'assistant',
    cmdHistory: [],
    cmdHistIdx: -1,
    cmdLogs: {},
    // AD view
    adSearch: '', adOu: 'ALL', adSelectedUser: null,
    // Windows Sim
    winSection: 'network',
    // Network Lab
    netSelectedNode: 'workstation',
    // M365 Lab
    m365Search: '', m365SelectedUser: null,
    // Remote Support
    remoteApp: null,
    // Scenarios
    scnFilterDiff: 'ALL', scnFilterCat: 'ALL', scnMode: 'guided',
    // KB
    kbSearch: '', kbCat: 'ALL', kbSelectedId: KB_ARTICLES[0].id,
    // Toasts
    toasts: [],
  };

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  function getActiveTicket() {
    return state.tickets.find(t => t.id === state.activeTicketId) || state.tickets[0];
  }

  function getModalTicket() {
    return state.tickets.find(t => t.id === ui.modalTicketId) || null;
  }

  function toast(msg, kind = 'info') {
    if (!state.settings.showToasts) return;
    const id = Math.random().toString(36).slice(2);
    ui.toasts.push({ id, msg, kind });
    renderToasts();
    setTimeout(() => {
      ui.toasts = ui.toasts.filter(t => t.id !== id);
      renderToasts();
    }, 3600);
  }

  function pushFeed(text, type = 'info') {
    state.activityFeed.unshift({ id: 'f' + Date.now(), text, time: 'Just now', type });
    if (state.activityFeed.length > 20) state.activityFeed.pop();
  }

  function logTicketActivity(ticket, action, detail) {
    ticket.activity.unshift({
      id: 'a' + Date.now() + Math.random().toString(36).slice(2, 4),
      actor: state.profile.name,
      action, detail,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  }

  function checkAndAwardBadges() {
    const earnedNow = [];
    const grant = id => {
      if (!state.earnedBadges.includes(id)) {
        state.earnedBadges.push(id);
        earnedNow.push(id);
      }
    };
    const atts = state.attempts;
    if (atts.length >= 1) grant('first-ticket');
    if (atts.filter(a => a.category === 'Network').length >= 2) grant('network-pro');
    if (atts.filter(a => ['Windows OS', 'Software'].includes(a.category)).length >= 2) grant('windows-spec');
    if (atts.filter(a => a.category === 'Account & Access').length >= 2) grant('ad-tech');
    if (atts.filter(a => a.category === 'Microsoft 365').length >= 2) grant('m365-spec');
    if (atts.some(a => a.score >= 90)) grant('sla-champ');
    if (atts.some(a => a.scenarioId === 'scn-22' && a.score >= 70)) grant('sec-responder');
    if (state.profile.xp >= 1000) grant('master-tech');
    return earnedNow;
  }

  function getLevel(xp) {
    const level = Math.floor(xp / 300) + 1;
    const titles = ['Trainee Tech', 'L1 Support Technician', 'L1 Senior Technician', 'L2 Desktop Engineer', 'L2 Infrastructure Tech', 'Lead Help Desk Analyst'];
    return { level, title: titles[Math.min(level - 1, titles.length - 1)], pct: Math.round(((xp % 300) / 300) * 100), nextXp: level * 300 };
  }

  function formatSla(ticket) {
    if (['Resolved', 'Closed'].includes(ticket.status)) return { text: 'Met', cls: 'text-emerald-600 dark:text-emerald-400', breached: false };
    const elapsedMin = (Date.now() - ticket.createdAt) / 60000;
    const remSec = Math.round((ticket.slaMinutes - elapsedMin) * 60);
    if (remSec <= 0) return { text: 'BREACHED', cls: 'text-rose-600 dark:text-rose-400 font-semibold', breached: true };
    const h = Math.floor(remSec / 3600);
    const m = Math.floor((remSec % 3600) / 60);
    const s = remSec % 60;
    const str = h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    const cls = remSec < 600 ? 'text-rose-600 dark:text-rose-400 font-semibold' : remSec < 1800 ? 'text-amber-600 dark:text-amber-400 font-medium' : 'text-[var(--muted-foreground)]';
    return { text: str, cls, breached: false };
  }

  function priorityBadge(p) {
    const map = {
      Critical: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
      High: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
      Medium: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
      Low: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30',
    };
    return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${map[p] || map.Low}">${esc(p)}</span>`;
  }

  function statusBadge(s) {
    const map = {
      New: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
      Open: 'bg-blue-500/15 text-blue-700 dark:text-blue-300',
      'In Progress': 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
      Pending: 'bg-slate-500/15 text-slate-700 dark:text-slate-300',
      Escalated: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
      Resolved: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      Closed: 'bg-emerald-600/15 text-emerald-800 dark:text-emerald-300',
    };
    return `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${map[s] || map.Open}">${esc(s)}</span>`;
  }

  function stepIsDone(step, ticket) {
    return (step.completedBy || []).some(tag => {
      if (tag === 'chat:sent') return ticket.messages.some(m => m.sender === 'technician');
      if (tag === 'ticket:escalated') return ticket.status === 'Escalated';
      return ticket.labState.actionsPerformed.includes(tag);
    });
  }

  // --- SVG Charts ---
  function renderCategoryChart() {
    const counts = {};
    state.tickets.forEach(t => { counts[t.category] = (counts[t.category] || 0) + 1; });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const max = Math.max(1, ...entries.map(e => e[1]));
    return `<div class="space-y-2.5">${entries.map(([cat, count]) => `
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="font-medium text-[var(--foreground)]">${esc(cat)}</span>
          <span class="font-mono text-[var(--muted-foreground)]">${count}</span>
        </div>
        <div class="h-2 rounded-full bg-[var(--border)] overflow-hidden">
          <div class="h-full rounded-full bg-blue-600" style="width:${Math.round((count / max) * 100)}%"></div>
        </div>
      </div>`).join('')}</div>`;
  }

  function renderSlaTrendSvg() {
    const vals = [91, 94, 89, 96, 95, 98, 94];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const w = 360, h = 150, pad = 26;
    const pts = vals.map((v, i) => {
      const x = pad + (i * (w - pad * 2)) / (vals.length - 1);
      const y = h - pad - ((v - 80) / 20) * (h - pad * 2);
      return { x, y, v, d: days[i] };
    });
    const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const area = `${line} L${pts[pts.length - 1].x},${h - pad} L${pts[0].x},${h - pad} Z`;
    return `<svg viewBox="0 0 ${w} ${h}" class="w-full h-36">
      <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="currentColor" stroke-opacity="0.15"/>
      <line x1="${pad}" y1="${pad}" x2="${w - pad}" y2="${pad}" stroke="currentColor" stroke-opacity="0.08" stroke-dasharray="3 3"/>
      <path d="${area}" fill="#2563eb" fill-opacity="0.12"/>
      <path d="${line}" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
      ${pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#2563eb"/><text x="${p.x}" y="${h - 8}" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.65">${p.d}</text><text x="${p.x}" y="${p.y - 8}" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">${p.v}%</text>`).join('')}
    </svg>`;
  }

  // --- View Renderers ---
  function renderDashboard() {
    const open = state.tickets.filter(t => !['Resolved', 'Closed'].includes(t.status));
    const assigned = open.filter(t => t.assignedTo === state.profile.name);
    const high = open.filter(t => ['High', 'Critical'].includes(t.priority));
    const resolved = state.tickets.filter(t => ['Resolved', 'Closed'].includes(t.status)).length + state.attempts.length;
    const avgScore = state.attempts.length ? Math.round(state.attempts.reduce((a, b) => a + b.score, 0) / state.attempts.length) : 0;
    const avgMin = state.attempts.length ? Math.round(state.attempts.reduce((a, b) => a + b.elapsedSeconds, 0) / state.attempts.length / 60) : 0;
    const lvl = getLevel(state.profile.xp);

    const kpis = [
      { label: 'Open Tickets', val: open.length, sub: `${high.length} high/critical`, icon: 'inbox', tone: 'text-blue-600' },
      { label: 'Assigned to Me', val: assigned.length, sub: 'Active workbench', icon: 'user-check', tone: 'text-sky-600' },
      { label: 'High Priority', val: high.length, sub: 'Immediate triage', icon: 'alert', tone: 'text-rose-600' },
      { label: 'Resolved Total', val: resolved, sub: `${state.attempts.length} lab scenarios`, icon: 'check', tone: 'text-emerald-600' },
      { label: 'Avg Resolution', val: `${avgMin}m`, sub: 'Target SLA: 30m', icon: 'zap', tone: 'text-amber-600' },
      { label: 'SLA Compliance', val: `${avgScore ? Math.min(100, Math.max(82, avgScore + 4)) : 100}%`, sub: 'Last 7 days', icon: 'shield', tone: 'text-emerald-600' },
    ];

    return `
      <div class="space-y-5">
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div class="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">Meridian Corp • IT Service Desk</div>
            <h1 class="text-xl font-semibold tracking-tight">Welcome back, ${esc(state.profile.name)}</h1>
            <p class="text-sm text-[var(--muted-foreground)] mt-1">${esc(lvl.title)} (Level ${lvl.level}) • ${state.profile.xp} XP • Performance Score: <span class="font-semibold text-[var(--foreground)]">${avgScore || 90}/100</span></p>
            <div class="mt-3 max-w-sm">
              <div class="flex justify-between text-xs text-[var(--muted-foreground)] mb-1"><span>Training Progress (${state.attempts.length}/25 scenarios)</span><span>${Math.round((state.attempts.length / 25) * 100)}%</span></div>
              <div class="h-2 rounded-full bg-[var(--border)] overflow-hidden"><div class="h-full bg-blue-600 rounded-full" style="width:${Math.max(4, Math.round((state.attempts.length / 25) * 100))}%"></div></div>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button data-nav="virtual-lab" class="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium inline-flex items-center gap-2">${icon('terminal')} Open Virtual Lab</button>
            <button data-nav="scenarios" class="px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--sidebar)] text-sm font-medium inline-flex items-center gap-2">${icon('layers')} Start Scenario</button>
            <button data-action="open-new-ticket" class="px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--sidebar)] text-sm font-medium inline-flex items-center gap-2">${icon('plus')} New Ticket</button>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          ${kpis.map(k => `
            <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-medium text-[var(--muted-foreground)]">${k.label}</span>
                <span class="${k.tone}">${icon(k.icon, 'w-4 h-4')}</span>
              </div>
              <div class="text-2xl font-semibold tabular-nums tracking-tight">${k.val}</div>
              <div class="text-xs text-[var(--muted-foreground)] mt-1">${k.sub}</div>
            </div>`).join('')}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 lg:col-span-2">
            <div class="flex items-center justify-between mb-3">
              <h2 class="text-sm font-semibold">Priority Queue Snapshot</h2>
              <button data-nav="ticket-queue" class="text-xs text-blue-600 dark:text-blue-400 hover:underline">View all tickets →</button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="text-[var(--muted-foreground)] border-b border-[var(--border)]">
                  <tr><th class="py-2 pr-3">ID</th><th class="py-2 pr-3">Issue</th><th class="py-2 pr-3">Employee</th><th class="py-2 pr-3">Priority</th><th class="py-2 pr-3">SLA</th><th class="py-2 text-right">Action</th></tr>
                </thead>
                <tbody class="divide-y divide-[var(--border)]">
                  ${open.slice(0, 5).map(t => {
                    const sla = formatSla(t);
                    return `<tr>
                      <td class="py-2.5 pr-3 font-mono font-medium">${t.ticketNumber}</td>
                      <td class="py-2.5 pr-3 font-medium">${esc(t.title)}</td>
                      <td class="py-2.5 pr-3 text-[var(--muted-foreground)]">${esc(t.employeeName)}</td>
                      <td class="py-2.5 pr-3">${priorityBadge(t.priority)}</td>
                      <td class="py-2.5 pr-3 font-mono ${sla.cls}" data-sla="${t.id}">${sla.text}</td>
                      <td class="py-2.5 text-right"><button data-launch-lab="${t.id}" class="px-2.5 py-1 rounded-md bg-blue-600/10 text-blue-700 dark:text-blue-300 hover:bg-blue-600/20 font-medium">Troubleshoot</button></td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
            <h2 class="text-sm font-semibold mb-3">Live Activity Feed</h2>
            <div class="space-y-3 max-h-60 overflow-y-auto pr-1">
              ${state.activityFeed.slice(0, 7).map(f => `
                <div class="flex items-start gap-2.5 text-xs">
                  <span class="mt-1 w-2 h-2 rounded-full shrink-0 ${f.type === 'alert' ? 'bg-rose-500' : f.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'}"></span>
                  <div class="min-w-0">
                    <div class="text-[var(--foreground)] leading-snug">${esc(f.text)}</div>
                    <div class="text-[var(--muted-foreground)] mt-0.5">${esc(f.time)}</div>
                  </div>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
            <h2 class="text-sm font-semibold mb-3">Weekly SLA Performance Trend</h2>
            ${renderSlaTrendSvg()}
          </div>
          <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
            <h2 class="text-sm font-semibold mb-3">Tickets by Category</h2>
            ${renderCategoryChart()}
          </div>
        </div>
      </div>`;
  }

  function renderTicketTableView(onlyMine) {
    let list = [...state.tickets];
    if (onlyMine) list = list.filter(t => t.assignedTo === state.profile.name);
    if (ui.qSearch.trim()) {
      const q = ui.qSearch.toLowerCase();
      list = list.filter(t => [t.ticketNumber, t.title, t.employeeName, t.deviceName, t.category, t.department].some(x => x.toLowerCase().includes(q)));
    }
    if (ui.qStatus !== 'ALL') list = list.filter(t => t.status === ui.qStatus);
    if (ui.qPriority !== 'ALL') list = list.filter(t => t.priority === ui.qPriority);
    if (ui.qCategory !== 'ALL') list = list.filter(t => t.category === ui.qCategory);

    const pRank = { Critical: 4, High: 3, Medium: 2, Low: 1 };
    if (ui.qSort === 'priority') list.sort((a, b) => pRank[b.priority] - pRank[a.priority]);
    else if (ui.qSort === 'oldest') list.sort((a, b) => a.createdAt - b.createdAt);
    else list.sort((a, b) => b.createdAt - a.createdAt);

    const perPage = 8;
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    ui.qPage = Math.min(ui.qPage, totalPages);
    const pageItems = list.slice((ui.qPage - 1) * perPage, ui.qPage * perPage);
    const cats = [...new Set(SCENARIOS.map(s => s.category))];

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-lg font-semibold">${onlyMine ? 'My Assigned Tickets' : 'Incident Ticket Queue'}</h1>
            <p class="text-xs text-[var(--muted-foreground)]">${list.length} ticket(s) matching current filters • Click a ticket to inspect or launch the Virtual Lab.</p>
          </div>
          <button data-action="open-new-ticket" class="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium inline-flex items-center gap-1.5">${icon('plus', 'w-3.5 h-3.5')} Create Ticket</button>
        </div>

        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 flex flex-wrap gap-2 items-center">
          <input id="q-search" type="text" value="${esc(ui.qSearch)}" placeholder="Search ID, employee, device, title..." class="flex-1 min-w-[200px] px-3 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          <select id="q-status" class="px-2.5 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--background)]">
            <option value="ALL">All Statuses</option>
            ${['New', 'Open', 'In Progress', 'Pending', 'Escalated', 'Resolved', 'Closed'].map(s => `<option ${ui.qStatus === s ? 'selected' : ''} value="${s}">${s}</option>`).join('')}
          </select>
          <select id="q-priority" class="px-2.5 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--background)]">
            <option value="ALL">All Priorities</option>
            ${['Critical', 'High', 'Medium', 'Low'].map(p => `<option ${ui.qPriority === p ? 'selected' : ''} value="${p}">${p}</option>`).join('')}
          </select>
          <select id="q-category" class="px-2.5 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--background)]">
            <option value="ALL">All Categories</option>
            ${cats.map(c => `<option ${ui.qCategory === c ? 'selected' : ''} value="${c}">${c}</option>`).join('')}
          </select>
          <select id="q-sort" class="px-2.5 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--background)]">
            <option value="newest" ${ui.qSort === 'newest' ? 'selected' : ''}>Sort: Newest</option>
            <option value="oldest" ${ui.qSort === 'oldest' ? 'selected' : ''}>Sort: Oldest</option>
            <option value="priority" ${ui.qSort === 'priority' ? 'selected' : ''}>Sort: Priority</option>
          </select>
        </div>

        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[var(--sidebar)] text-[var(--muted-foreground)] border-b border-[var(--border)]">
                <tr>
                  <th class="px-3.5 py-2.5">ID</th><th class="px-3.5 py-2.5">Incident Title</th><th class="px-3.5 py-2.5">Employee / Device</th>
                  <th class="px-3.5 py-2.5">Category</th><th class="px-3.5 py-2.5">Priority</th><th class="px-3.5 py-2.5">Status</th>
                  <th class="px-3.5 py-2.5">SLA</th><th class="px-3.5 py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border)]">
                ${pageItems.length === 0 ? `<tr><td colspan="8" class="px-4 py-10 text-center text-[var(--muted-foreground)]">No tickets match these filters.</td></tr>` : pageItems.map(t => {
                  const sla = formatSla(t);
                  const activeMark = t.id === state.activeTicketId ? 'border-l-2 border-l-blue-600' : '';
                  return `<tr class="hover:bg-[var(--sidebar)]/60 ${activeMark}">
                    <td class="px-3.5 py-3 font-mono font-semibold whitespace-nowrap"><button data-open-ticket="${t.id}" class="text-blue-600 dark:text-blue-400 hover:underline">${t.ticketNumber}</button></td>
                    <td class="px-3.5 py-3"><button data-open-ticket="${t.id}" class="font-medium text-left hover:underline">${esc(t.title)}</button><div class="text-[var(--muted-foreground)] mt-0.5">${esc(t.assignedTo || 'Unassigned')} • ${esc(t.trainingMode)}</div></td>
                    <td class="px-3.5 py-3 whitespace-nowrap"><div>${esc(t.employeeName)}</div><div class="font-mono text-[var(--muted-foreground)]">${esc(t.deviceName)}</div></td>
                    <td class="px-3.5 py-3 whitespace-nowrap">${esc(t.category)}</td>
                    <td class="px-3.5 py-3 whitespace-nowrap">${priorityBadge(t.priority)}</td>
                    <td class="px-3.5 py-3 whitespace-nowrap">${statusBadge(t.status)}</td>
                    <td class="px-3.5 py-3 font-mono whitespace-nowrap ${sla.cls}" data-sla="${t.id}">${sla.text}</td>
                    <td class="px-3.5 py-3 text-right whitespace-nowrap space-x-1">
                      <button data-open-ticket="${t.id}" class="px-2 py-1 rounded border border-[var(--border)] hover:bg-[var(--sidebar)]">Open</button>
                      <button data-launch-lab="${t.id}" class="px-2 py-1 rounded bg-blue-600 text-white hover:bg-blue-700">Lab</button>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div class="px-4 py-2.5 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted-foreground)]">
            <span>Page ${ui.qPage} of ${totalPages}</span>
            <div class="flex gap-1.5">
              <button data-q-page="${Math.max(1, ui.qPage - 1)}" class="px-2.5 py-1 rounded border border-[var(--border)] ${ui.qPage === 1 ? 'opacity-40 pointer-events-none' : ''}">Prev</button>
              <button data-q-page="${Math.min(totalPages, ui.qPage + 1)}" class="px-2.5 py-1 rounded border border-[var(--border)] ${ui.qPage === totalPages ? 'opacity-40 pointer-events-none' : ''}">Next</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderActiveContextBanner(ticket) {
    const scn = Engine.getScenario(ticket.scenarioId);
    const resolved = Engine.checkScenarioResolved(ticket.labState, scn);
    const quickTools = [
      ['virtual-lab', 'CMD'], ['active-directory', 'AD'], ['windows-sim', 'Windows'],
      ['network-lab', 'Network'], ['m365-lab', 'M365'], ['remote-support', 'Remote'],
    ];
    return `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs mb-4">
        <div class="flex flex-wrap items-center gap-2 min-w-0">
          <span class="font-mono font-semibold text-blue-600 dark:text-blue-400">${ticket.ticketNumber}</span>
          <span class="font-medium truncate max-w-[260px]">${esc(ticket.title)}</span>
          <span class="hidden sm:inline text-[var(--muted-foreground)]">• ${esc(ticket.deviceName)} (${esc(ticket.employeeName)})</span>
          ${resolved ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-medium">${icon('check', 'w-3 h-3')} Fix Verified — Ready to Resolve</span>` : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-medium">Troubleshooting</span>`}
        </div>
        <div class="flex flex-wrap items-center gap-1">
          ${quickTools.map(([v, lbl]) => `<button data-nav="${v}" class="px-2 py-1 rounded-md border ${ui.view === v ? 'bg-blue-600 text-white border-blue-600' : 'border-[var(--border)] hover:bg-[var(--sidebar)]'}">${lbl}</button>`).join('')}
          <button data-open-ticket="${ticket.id}" data-tab="resolve" class="ml-1 px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-medium">Resolve Ticket</button>
        </div>
      </div>`;
  }

  function getCmdLogs(ticket) {
    if (!ui.cmdLogs[ticket.id]) {
      ui.cmdLogs[ticket.id] = [
        { cmd: null, out: `Microsoft Windows [Version 10.0.22631.4602]\n(c) Meridian Corp Virtual Workstation — Connected to ${ticket.deviceName}\nType HELP to list all simulated diagnostic commands.` },
      ];
    }
    return ui.cmdLogs[ticket.id];
  }

  function renderVirtualLab() {
    const ticket = getActiveTicket();
    const scn = Engine.getScenario(ticket.scenarioId);
    const logs = getCmdLogs(ticket);
    const quickCmds = ['ipconfig /all', 'ping 8.8.8.8', 'ping google.com', 'nslookup google.com', 'tracert 8.8.8.8', `net user ${ticket.labState.endpoint.username} /domain`, 'net use', 'tasklist', 'sfc /scannow', 'gpupdate /force', 'help'];

    let rightPanel = '';
    if (ui.labRightTab === 'assistant') {
      const showSteps = ticket.trainingMode === 'guided';
      const noHints = ['challenge', 'exam'].includes(ticket.trainingMode);
      rightPanel = `
        <div class="space-y-3 text-xs">
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)]">
            <div class="font-semibold mb-1">Reported Complaint</div>
            <p class="text-[var(--muted-foreground)] leading-relaxed">“${esc(ticket.description)}”</p>
            <div class="mt-2 flex flex-wrap gap-1.5">
              ${scn.symptoms.map(s => `<span class="px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--border)]">${esc(s)}</span>`).join('')}
            </div>
          </div>
          ${noHints ? `<div class="p-3 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300">Hints are disabled in <strong>${ticket.trainingMode.toUpperCase()}</strong> mode. Investigate independently!</div>` : `
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="font-semibold">${showSteps ? 'Guided Troubleshooting Checklist' : 'Practice Mode Hints'}</span>
                <span class="text-[var(--muted-foreground)]">${scn.steps.filter(s => stepIsDone(s, ticket)).length}/${scn.steps.length} done</span>
              </div>
              <div class="space-y-2">
                ${scn.steps.map((s, idx) => {
                  const done = stepIsDone(s, ticket);
                  return `<div class="p-2.5 rounded-lg border ${done ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-[var(--border)] bg-[var(--card)]'}">
                    <div class="flex items-start gap-2">
                      <span class="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px] ${done ? 'bg-emerald-600 text-white' : 'bg-[var(--border)] text-[var(--foreground)]'}">${done ? '✓' : idx + 1}</span>
                      <div class="min-w-0">
                        <div class="font-medium ${done ? 'line-through opacity-75' : ''}">${esc(showSteps ? s.label : `Step ${idx + 1} (${s.tool})`)}</div>
                        ${showSteps ? `<div class="text-[var(--muted-foreground)] mt-0.5">${esc(s.hint)}</div>` : `<button data-reveal-hint="${idx}" class="mt-1 text-blue-600 dark:text-blue-400 hover:underline">${ticket.labState.discoveredClues.includes(s.id) ? esc(s.hint) : 'Reveal hint (-2 pts)'}</button>`}
                      </div>
                    </div>
                  </div>`;
                }).join('')}
              </div>
            </div>`}
        </div>`;
    } else if (ui.labRightTab === 'chat') {
      rightPanel = renderChatWidget(ticket);
    } else {
      rightPanel = `
        <div class="space-y-2 text-xs">
          ${KB_ARTICLES.slice(0, 6).map(a => `
            <div class="p-2.5 rounded-lg border border-[var(--border)] bg-[var(--card)]">
              <div class="font-semibold">${esc(a.title)}</div>
              <p class="text-[var(--muted-foreground)] mt-0.5">${esc(a.summary)}</p>
              ${a.sections.find(s => s.command) ? `<pre class="mt-2 p-2 rounded bg-slate-900 text-slate-100 font-mono text-[11px] overflow-x-auto">${esc(a.sections.find(s => s.command).command)}</pre>` : ''}
            </div>`).join('')}
        </div>`;
    }

    return `
      <div>
        ${renderActiveContextBanner(ticket)}
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div class="xl:col-span-2 flex flex-col rounded-xl overflow-hidden border border-[var(--border)] bg-slate-950 text-slate-100">
            <div class="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs">
              <div class="flex items-center gap-2 font-mono">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                <span class="ml-2 text-slate-300">Administrator: Command Prompt — ${esc(ticket.deviceName)}</span>
              </div>
              <span class="text-slate-400 font-mono">Simulated Shell (Host Safe)</span>
            </div>
            <div id="cmd-output" class="p-4 font-mono text-xs leading-relaxed h-[360px] overflow-y-auto whitespace-pre-wrap">${logs.map(entry => entry.cmd ? `<div class="text-emerald-400">C:\\Users\\${esc(ticket.labState.endpoint.username)}&gt; ${esc(entry.cmd)}</div><div class="text-slate-200 mb-3">${esc(entry.out)}</div>` : `<div class="text-slate-300 mb-3">${esc(entry.out)}</div>`).join('')}</div>
            <form id="cmd-form" class="border-t border-slate-800 px-4 py-2.5 bg-slate-900/80 flex items-center gap-2 font-mono text-xs">
              <span class="text-emerald-400 shrink-0">C:\\Users\\${esc(ticket.labState.endpoint.username)}&gt;</span>
              <input id="cmd-input" type="text" autocomplete="off" placeholder="Enter Windows command (e.g. ipconfig /all, ping 8.8.8.8, help)..." class="flex-1 bg-transparent text-slate-100 focus:outline-none placeholder:text-slate-500"/>
              <button type="submit" class="px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white font-sans font-medium">Run</button>
            </form>
            <div class="px-3 py-2 bg-slate-900 border-t border-slate-800 flex flex-wrap gap-1.5">
              ${quickCmds.map(c => `<button data-quick-cmd="${esc(c)}" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-[11px]">${esc(c)}</button>`).join('')}
            </div>
          </div>

          <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl flex flex-col overflow-hidden">
            <div class="flex border-b border-[var(--border)] text-xs font-medium">
              ${[['assistant', 'Guide / Hints'], ['chat', 'Employee Chat'], ['kb', 'Quick KB']].map(([k, lbl]) => `
                <button data-lab-tab="${k}" class="flex-1 py-2.5 border-b-2 ${ui.labRightTab === k ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent text-[var(--muted-foreground)]'}">${lbl}</button>`).join('')}
            </div>
            <div class="p-3.5 h-[430px] overflow-y-auto">${rightPanel}</div>
          </div>
        </div>
      </div>`;
  }

  function renderChatWidget(ticket) {
    return `
      <div class="flex flex-col h-full">
        <div class="space-y-2.5 flex-1 overflow-y-auto pr-1 mb-3">
          ${ticket.messages.map(m => `
            <div class="flex ${m.sender === 'technician' ? 'justify-end' : 'justify-start'}">
              <div class="max-w-[88%] rounded-xl px-3 py-2 text-xs ${m.sender === 'technician' ? 'bg-blue-600 text-white' : 'bg-[var(--sidebar)] border border-[var(--border)] text-[var(--foreground)]'}">
                <div class="font-semibold text-[11px] opacity-80 mb-0.5">${esc(m.senderName)} • ${esc(m.timestamp)}</div>
                <div class="leading-relaxed">${esc(m.body)}</div>
              </div>
            </div>`).join('')}
        </div>
        <form data-chat-form="${ticket.id}" class="flex gap-2">
          <input name="chatMsg" type="text" placeholder="Ask a diagnostic question or update the employee..." class="flex-1 px-3 py-2 text-xs rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          <button type="submit" class="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium inline-flex items-center gap-1">${icon('send', 'w-3.5 h-3.5')} Send</button>
        </form>
      </div>`;
  }

  function renderActiveDirectory() {
    const ticket = getActiveTicket();
    const lab = ticket.labState;
    const ous = ['ALL', ...new Set(lab.adUsers.map(u => u.department))];
    let users = lab.adUsers;
    if (ui.adOu !== 'ALL') users = users.filter(u => u.department === ui.adOu);
    if (ui.adSearch.trim()) {
      const q = ui.adSearch.toLowerCase();
      users = users.filter(u => [u.fullName, u.username, u.email, u.deviceName, u.department].some(x => x.toLowerCase().includes(q)));
    }
    const selUsername = ui.adSelectedUser || lab.endpoint.username;
    const sel = lab.adUsers.find(u => u.username === selUsername) || users[0] || lab.adUsers[0];
    const availableGroups = ALL_AD_GROUPS.filter(g => !sel.groups.includes(g));

    return `
      <div>
        ${renderActiveContextBanner(ticket)}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3">
            <div class="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] px-2 mb-2">meridiancorp.local</div>
            <div class="space-y-1 text-xs">
              ${ous.map(ou => `<button data-ad-ou="${esc(ou)}" class="w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between ${ui.adOu === ou ? 'bg-blue-600/15 text-blue-700 dark:text-blue-300 font-medium' : 'hover:bg-[var(--sidebar)]'}"><span>${ou === 'ALL' ? 'All Organizational Units' : `OU=${esc(ou)}`}</span><span class="text-[var(--muted-foreground)]">${ou === 'ALL' ? lab.adUsers.length : lab.adUsers.filter(u => u.department === ou).length}</span></button>`).join('')}
            </div>
          </div>

          <div class="lg:col-span-5 bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden flex flex-col">
            <div class="p-3 border-b border-[var(--border)]">
              <input id="ad-search" type="text" value="${esc(ui.adSearch)}" placeholder="Search directory users or workstations..." class="w-full px-3 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--background)]"/>
            </div>
            <div class="divide-y divide-[var(--border)] max-h-[480px] overflow-y-auto">
              ${users.map(u => `
                <button data-ad-select="${u.username}" class="w-full text-left px-3.5 py-2.5 text-xs hover:bg-[var(--sidebar)] flex items-center justify-between ${sel && sel.username === u.username ? 'bg-blue-600/10' : ''}">
                  <div>
                    <div class="font-medium">${esc(u.fullName)} <span class="font-mono text-[var(--muted-foreground)]">(${esc(u.username)})</span></div>
                    <div class="text-[var(--muted-foreground)] mt-0.5">${esc(u.department)} • ${esc(u.deviceName)}</div>
                  </div>
                  <div class="flex flex-wrap gap-1 justify-end">
                    ${u.locked ? '<span class="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-600 font-medium">Locked</span>' : ''}
                    ${!u.enabled ? '<span class="px-1.5 py-0.5 rounded bg-slate-500/20 text-slate-600 dark:text-slate-300 font-medium">Disabled</span>' : ''}
                    ${u.passwordExpired ? '<span class="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 font-medium">Pwd Exp</span>' : ''}
                    ${u.riskFlag === 'high' ? '<span class="px-1.5 py-0.5 rounded bg-rose-600 text-white font-medium">HIGH RISK</span>' : ''}
                  </div>
                </button>`).join('')}
            </div>
          </div>

          <div class="lg:col-span-4 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-4 text-xs">
            <div class="flex items-start justify-between border-b border-[var(--border)] pb-3">
              <div>
                <h2 class="text-base font-semibold">${esc(sel.fullName)}</h2>
                <div class="font-mono text-[var(--muted-foreground)]">${esc(sel.username)}@meridiancorp.com</div>
                <div class="text-[var(--muted-foreground)] mt-1">${esc(sel.title)} • ${esc(sel.ou)}</div>
              </div>
              <span class="px-2 py-0.5 rounded-full text-xs font-medium ${sel.enabled ? (sel.locked ? 'bg-rose-500/15 text-rose-600' : 'bg-emerald-500/15 text-emerald-700') : 'bg-slate-500/20 text-slate-600'}">${sel.locked ? 'Locked Out' : sel.enabled ? 'Active' : 'Disabled'}</span>
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              <div class="p-2.5 rounded-lg bg-[var(--sidebar)]"><div class="text-[var(--muted-foreground)]">Bad Pwd Count</div><div class="font-mono font-semibold text-sm">${sel.badPasswordCount}</div></div>
              <div class="p-2.5 rounded-lg bg-[var(--sidebar)]"><div class="text-[var(--muted-foreground)]">Password Status</div><div class="font-semibold text-sm ${sel.passwordExpired ? 'text-amber-600' : 'text-emerald-600'}">${sel.passwordExpired ? 'Expired' : 'Valid'}</div></div>
              <div class="p-2.5 rounded-lg bg-[var(--sidebar)]"><div class="text-[var(--muted-foreground)]">Risk Flag</div><div class="font-semibold text-sm uppercase ${sel.riskFlag === 'high' ? 'text-rose-600' : ''}">${sel.riskFlag}</div></div>
              <div class="p-2.5 rounded-lg bg-[var(--sidebar)]"><div class="text-[var(--muted-foreground)]">Workstation</div><div class="font-mono font-semibold text-sm">${esc(sel.deviceName)}</div></div>
            </div>

            <div class="space-y-2">
              <div class="font-semibold">Account Actions</div>
              <div class="grid grid-cols-2 gap-2">
                <button data-lab-act="ad:unlock" data-user="${sel.username}" class="px-3 py-2 rounded-lg font-medium border ${sel.locked ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700' : 'border-[var(--border)] hover:bg-[var(--sidebar)]'}">Unlock Account</button>
                <button data-lab-act="ad:resetPassword" data-user="${sel.username}" class="px-3 py-2 rounded-lg font-medium border ${sel.passwordExpired ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700' : 'border-[var(--border)] hover:bg-[var(--sidebar)]'}">Reset Password</button>
                <button data-lab-act="ad:toggleEnable" data-user="${sel.username}" class="col-span-2 px-3 py-2 rounded-lg font-medium border ${sel.enabled ? 'border-rose-500/40 text-rose-600 hover:bg-rose-500/10' : 'bg-emerald-600 text-white border-emerald-600'}">${sel.enabled ? 'Disable Account' : 'Enable Account'}</button>
              </div>
            </div>

            <div class="space-y-2">
              <div class="font-semibold">Group Memberships (${sel.groups.length})</div>
              <div class="flex flex-wrap gap-1.5">
                ${sel.groups.map(g => `<span class="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[var(--sidebar)] border border-[var(--border)]">${esc(g)}<button data-ad-rem-group="${esc(g)}" data-user="${sel.username}" class="text-rose-500 hover:text-rose-700 ml-0.5">×</button></span>`).join('')}
              </div>
              <form id="ad-add-group-form" data-user="${sel.username}" class="flex gap-2 mt-2">
                <select name="group" class="flex-1 px-2 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)]">
                  ${availableGroups.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join('')}
                </select>
                <button type="submit" class="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium">Add</button>
              </form>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderWindowsSim() {
    const ticket = getActiveTicket();
    const ep = ticket.labState.endpoint;
    const sections = [
      ['network', 'Network & Internet'], ['devices', 'Device Manager'], ['update', 'Windows Update'],
      ['apps', 'Installed Apps & Startup'], ['display', 'Display'], ['sound', 'Sound & Microphone'],
      ['printers', 'Printers & Scanners'], ['accounts', 'User Accounts'], ['system', 'System Info'],
    ];

    let body = '';
    if (ui.winSection === 'network') {
      body = `
        <h2 class="text-base font-semibold mb-3">Network &amp; Internet</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--sidebar)] space-y-1">
            <div class="font-semibold">${esc(ep.adapterName)}</div>
            <div>Adapter: <strong class="${ep.adapterEnabled ? 'text-emerald-600' : 'text-rose-600'}">${ep.adapterEnabled ? 'Enabled' : 'Disabled'}</strong></div>
            <div>IPv4: <span class="font-mono">${esc(ep.ip)}</span></div>
            <div>Gateway: <span class="font-mono">${esc(ep.gateway || '(blank)')}</span></div>
            <div>DNS Server: <span class="font-mono ${ep.dns !== '10.20.1.10' ? 'text-rose-600 font-semibold' : ''}">${esc(ep.dns || '(blank)')}</span></div>
            <div>Manual Proxy: <strong class="${ep.proxyEnabled ? 'text-amber-600' : 'text-emerald-600'}">${ep.proxyEnabled ? `Enabled (${ep.proxyServer})` : 'Off'}</strong></div>
            <div>Hosts File: <strong class="${ep.hostsCorrupted ? 'text-rose-600' : 'text-emerald-600'}">${ep.hostsCorrupted ? 'Corrupted Override Detected' : 'Default / Clean'}</strong></div>
            <div>Corporate VPN: <strong class="${ep.vpnConnected ? 'text-emerald-600' : 'text-amber-600'}">${ep.vpnConnected ? 'Connected' : 'Disconnected'}</strong></div>
          </div>
          <div class="p-3.5 rounded-xl border border-[var(--border)] space-y-2">
            <div class="font-semibold mb-1">Troubleshooting Actions</div>
            <button data-lab-act="win:enableAdapter" class="w-full text-left px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)]">Enable Network Adapter</button>
            <button data-lab-act="win:connectWifi" class="w-full text-left px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)]">Connect to Meridian-Corp Wi-Fi</button>
            <button data-lab-act="win:fixDns" class="w-full text-left px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)]">Set DNS to Corporate 10.20.1.10</button>
            <button data-lab-act="win:disableProxy" class="w-full text-left px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)]">Disable Manual Proxy Server</button>
            <button data-lab-act="win:repairHosts" class="w-full text-left px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)]">Reset Local Hosts File</button>
            <button data-lab-act="win:connectVpn" class="w-full text-left px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)]">Reconnect Corporate VPN</button>
          </div>
        </div>`;
    } else if (ui.winSection === 'devices') {
      body = `
        <h2 class="text-base font-semibold mb-3">Device Manager</h2>
        <div class="space-y-2 text-xs">
          ${[
            ['Network Adapters', ep.adapterName, ep.adapterEnabled ? 'Working properly' : 'Disabled — Code 22', ep.adapterEnabled],
            ['Display Adapters', 'Intel Iris Xe / NVIDIA T1000', ep.displayConnected ? 'Working properly' : 'Monitor disconnected', ep.displayConnected],
            ['Audio Inputs & Outputs', 'Realtek Headset Microphone', ep.micPermission ? 'Working properly' : 'Privacy blocked', ep.micPermission],
            ['Print Queues', ep.printerName, ep.printerStatus, ep.printerStatus === 'Ready'],
          ].map(([cat, name, st, ok]) => `<div class="p-3 rounded-lg border border-[var(--border)] flex items-center justify-between"><div><div class="font-semibold">${esc(cat)}</div><div class="text-[var(--muted-foreground)]">${esc(name)}</div></div><span class="px-2 py-0.5 rounded-full font-medium ${ok ? 'bg-emerald-500/15 text-emerald-700' : 'bg-amber-500/15 text-amber-700'}">${esc(st)}</span></div>`).join('')}
        </div>`;
    } else if (ui.winSection === 'update') {
      body = `
        <h2 class="text-base font-semibold mb-3">Windows Update</h2>
        <div class="p-4 rounded-xl border border-[var(--border)] bg-[var(--sidebar)] text-xs space-y-3">
          <div class="flex items-center justify-between"><span class="text-sm font-semibold">Status: ${esc(ep.windowsUpdateStatus)}</span>${ep.corruptSystemFiles ? '<span class="px-2 py-0.5 rounded bg-rose-500/15 text-rose-600 font-medium">System file integrity violations found</span>' : '<span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 font-medium">System files healthy</span>'}</div>
          <p class="text-[var(--muted-foreground)]">Tip: If error 0x80070005 occurs, repair protected OS files using <code class="font-mono bg-[var(--card)] px-1 rounded">sfc /scannow</code> in Command Prompt before retrying.</p>
          <button data-lab-act="win:fixUpdate" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium">Repair &amp; Retry Windows Update</button>
        </div>`;
    } else if (ui.winSection === 'apps') {
      body = `
        <h2 class="text-base font-semibold mb-3">Installed Apps &amp; Startup</h2>
        <div class="space-y-3 text-xs">
          <div class="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--sidebar)] flex flex-wrap items-center justify-between gap-2">
            <div><div class="font-semibold">Startup Impact: ${ep.startupAppsHigh ? '<span class="text-rose-600">High (14 enabled apps)</span>' : '<span class="text-emerald-600">Normal (4 enabled apps)</span>'}</div><div class="text-[var(--muted-foreground)]">CPU: ${ep.cpuUsage}% • RAM: ${ep.ramUsage}% • Disk: ${ep.diskUsage}%</div></div>
            <button data-lab-act="win:disableStartup" class="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium">Disable Unnecessary Startup Apps</button>
          </div>
          <div class="p-3.5 rounded-xl border border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
            <div><div class="font-semibold">Windows Installer (msiexec.exe)</div><div class="text-[var(--muted-foreground)]">${ep.installerLocked ? 'LOCKED — Stuck background install causing MSI Error 1618' : 'Idle / Ready for software installations'}</div></div>
            <button data-lab-act="win:clearInstaller" class="px-3 py-1.5 rounded-lg ${ep.installerLocked ? 'bg-rose-600 text-white' : 'border border-[var(--border)]'} font-medium">Terminate Hung Installer (msiexec)</button>
          </div>
        </div>`;
    } else if (ui.winSection === 'display') {
      body = `
        <h2 class="text-base font-semibold mb-3">Display Settings</h2>
        <div class="p-4 rounded-xl border border-[var(--border)] bg-[var(--sidebar)] text-xs space-y-3">
          <div>Connection: <strong class="${ep.displayConnected ? 'text-emerald-600' : 'text-rose-600'}">${ep.displayConnected ? 'Active — 2560×1440 @ 60Hz' : 'No Signal'}</strong></div>
          <div>Current Monitor Input: <span class="font-mono font-semibold">${esc(ep.displayInput)}</span> (Cable attached to <span class="font-mono font-semibold">${esc(ep.displayExpectedInput)}</span>)</div>
          <button data-lab-act="win:fixDisplay" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium">Switch Input to ${esc(ep.displayExpectedInput)} &amp; Detect</button>
        </div>`;
    } else if (ui.winSection === 'sound') {
      body = `
        <h2 class="text-base font-semibold mb-3">Sound &amp; Microphone Privacy</h2>
        <div class="p-4 rounded-xl border border-[var(--border)] bg-[var(--sidebar)] text-xs space-y-3">
          <div>Allow desktop apps to access microphone: <strong class="${ep.micPermission ? 'text-emerald-600' : 'text-rose-600'}">${ep.micPermission ? 'On' : 'Off (Blocked)'}</strong></div>
          <button data-lab-act="win:enableMic" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium">Enable Microphone Access</button>
        </div>`;
    } else if (ui.winSection === 'printers') {
      body = `
        <h2 class="text-base font-semibold mb-3">Printers &amp; Scanners</h2>
        <div class="p-4 rounded-xl border border-[var(--border)] bg-[var(--sidebar)] text-xs space-y-3">
          <div class="font-semibold text-sm">${esc(ep.printerName)}</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div class="p-2 rounded bg-[var(--card)] border border-[var(--border)]"><div class="text-[var(--muted-foreground)]">Status</div><div class="font-semibold">${esc(ep.printerStatus)}</div></div>
            <div class="p-2 rounded bg-[var(--card)] border border-[var(--border)]"><div class="text-[var(--muted-foreground)]">Spooler</div><div class="font-semibold ${ep.spoolerRunning ? 'text-emerald-600' : 'text-rose-600'}">${ep.spoolerRunning ? 'Running' : 'Stopped'}</div></div>
            <div class="p-2 rounded bg-[var(--card)] border border-[var(--border)]"><div class="text-[var(--muted-foreground)]">Jobs</div><div class="font-mono font-semibold">${ep.printerJobs}</div></div>
            <div class="p-2 rounded bg-[var(--card)] border border-[var(--border)]"><div class="text-[var(--muted-foreground)]">TCP/IP Port</div><div class="font-mono font-semibold ${ep.printerPort !== ep.printerTargetPort ? 'text-rose-600' : ''}">${esc(ep.printerPort)}</div></div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button data-lab-act="win:clearQueue" class="px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--sidebar)] font-medium">Clear Print Queue</button>
            <button data-lab-act="win:restartSpooler" class="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium">Restart Spooler</button>
            <button data-lab-act="win:fixPrinterPort" class="px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--sidebar)] font-medium">Update Printer Port to ${esc(ep.printerTargetPort)}</button>
          </div>
        </div>`;
    } else if (ui.winSection === 'accounts') {
      const u = ticket.labState.adUsers.find(x => x.username === ep.username);
      body = `
        <h2 class="text-base font-semibold mb-3">User Accounts</h2>
        <div class="p-4 rounded-xl border border-[var(--border)] bg-[var(--sidebar)] text-xs space-y-2">
          <div>Signed in user: <span class="font-mono font-semibold">MERIDIANCORP\\${esc(u.username)}</span></div>
          <div>Account Active: <strong>${u.enabled ? 'Yes' : 'No'}</strong> • Locked: <strong class="${u.locked ? 'text-rose-600' : ''}">${u.locked ? 'Yes' : 'No'}</strong></div>
          <div>Password Expired: <strong>${u.passwordExpired ? 'Yes' : 'No'}</strong></div>
          <button data-nav="active-directory" class="mt-2 px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium">Manage in Active Directory →</button>
        </div>`;
    } else {
      body = `
        <h2 class="text-base font-semibold mb-3">System Information</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          ${[
            ['Device Name', ep.hostname], ['OS Edition', ep.osVersion], ['CPU Usage', `${ep.cpuUsage}%`],
            ['Memory Usage', `${ep.ramUsage}% (16 GB)`], ['Disk Usage', `${ep.diskUsage}%`],
            ['Group Policy', ep.gpoOutOfSync ? 'Out of sync' : 'Synced'], ['System Files', ep.corruptSystemFiles ? 'Integrity errors' : 'Healthy'],
            ['Disk Errors', ep.diskErrors ? 'NTFS errors detected' : 'None'],
          ].map(([k, v]) => `<div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)]"><div class="text-[var(--muted-foreground)]">${k}</div><div class="font-mono font-semibold mt-0.5">${esc(v)}</div></div>`).join('')}
        </div>`;
    }

    return `
      <div>
        ${renderActiveContextBanner(ticket)}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-2 space-y-1 text-xs">
            ${sections.map(([id, lbl]) => `<button data-win-sec="${id}" class="w-full text-left px-3 py-2 rounded-lg font-medium ${ui.winSection === id ? 'bg-blue-600 text-white' : 'hover:bg-[var(--sidebar)]'}">${lbl}</button>`).join('')}
          </div>
          <div class="lg:col-span-9 bg-[var(--card)] border border-[var(--border)] rounded-xl p-5">${body}</div>
        </div>
      </div>`;
  }

  function renderNetworkLab() {
    const ticket = getActiveTicket();
    const nodes = ticket.labState.networkNodes;
    const nodeMap = {};
    nodes.forEach(n => { nodeMap[n.id] = n; });
    const sel = nodeMap[ui.netSelectedNode] || nodes[0];
    const color = st => st === 'online' ? '#16a34a' : st === 'degraded' ? '#d97706' : '#dc2626';

    const layout = [
      { id: 'workstation', x: 70, y: 120 }, { id: 'switch', x: 255, y: 120 },
      { id: 'router', x: 440, y: 120 }, { id: 'gateway', x: 625, y: 120 },
      { id: 'dhcp', x: 255, y: 235 }, { id: 'dns', x: 440, y: 235 },
    ];
    const links = [
      ['workstation', 'switch'], ['switch', 'router'], ['router', 'gateway'],
      ['switch', 'dhcp'], ['router', 'dns'],
    ];

    const pos = id => layout.find(l => l.id === id);
    const fixButtons = {
      workstation: `<button data-lab-act="net:enableAdapter" class="w-full px-3 py-2 rounded-lg bg-blue-600 text-white font-medium">Enable Adapter</button><button data-lab-act="net:fixCable" class="w-full px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)] font-medium">Replace Ethernet Cable</button>`,
      switch: `<button data-lab-act="net:fixSwitch" class="w-full px-3 py-2 rounded-lg bg-blue-600 text-white font-medium">Restore Switch Uplink</button><button data-lab-act="net:fixCable" class="w-full px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)] font-medium">Reseat Patch Cable</button>`,
      router: `<button data-lab-act="net:fixGateway" class="w-full px-3 py-2 rounded-lg bg-blue-600 text-white font-medium">Restore Gateway Route</button>`,
      gateway: `<button data-lab-act="net:fixGateway" class="w-full px-3 py-2 rounded-lg bg-blue-600 text-white font-medium">Restore Internet Gateway</button>`,
      dhcp: `<button data-lab-act="net:fixDhcp" class="w-full px-3 py-2 rounded-lg bg-blue-600 text-white font-medium">Restart DHCP Service</button>`,
      dns: `<button data-lab-act="net:fixDns" class="w-full px-3 py-2 rounded-lg bg-blue-600 text-white font-medium">Repair &amp; Set DNS (10.20.1.10)</button>`,
    };

    return `
      <div>
        ${renderActiveContextBanner(ticket)}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-8 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
            <div class="flex items-center justify-between mb-2">
              <h2 class="text-sm font-semibold">Interactive Network Topology</h2>
              <div class="flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
                <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>Online</span>
                <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>Degraded</span>
                <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-rose-600"></span>Offline</span>
              </div>
            </div>
            <div class="overflow-x-auto">
              <svg viewBox="0 0 710 300" class="w-full min-w-[540px] h-72 bg-[var(--sidebar)] rounded-lg border border-[var(--border)]">
                ${links.map(([a, b]) => {
                  const pa = pos(a), pb = pos(b);
                  const bad = nodeMap[a].status !== 'online' || nodeMap[b].status !== 'online';
                  return `<line x1="${pa.x}" y1="${pa.y}" x2="${pb.x}" y2="${pb.y}" stroke="${bad ? '#dc2626' : '#16a34a'}" stroke-width="3" ${bad ? 'stroke-dasharray="6 5"' : ''}/>`;
                }).join('')}
                ${layout.map(l => {
                  const n = nodeMap[l.id];
                  const isSel = sel.id === l.id;
                  return `<g data-net-node="${n.id}" class="cursor-pointer">
                    <rect x="${l.x - 62}" y="${l.y - 30}" width="124" height="60" rx="10" fill="var(--card)" stroke="${isSel ? '#2563eb' : color(n.status)}" stroke-width="${isSel ? '3' : '2'}"/>
                    <circle cx="${l.x - 46}" cy="${l.y - 12}" r="5" fill="${color(n.status)}"/>
                    <text x="${l.x - 36}" y="${l.y - 8}" font-size="11.5" font-weight="600" fill="var(--foreground)">${esc(n.label.slice(0, 14))}</text>
                    <text x="${l.x}" y="${l.y + 13}" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--muted-foreground)">${esc(n.ip.slice(0, 16))}</text>
                  </g>`;
                }).join('')}
              </svg>
            </div>
            <p class="text-xs text-[var(--muted-foreground)] mt-2">Click any infrastructure node above to inspect its health and apply repairs. Changes immediately affect Command Prompt (<code class="font-mono">ping</code>, <code class="font-mono">tracert</code>, <code class="font-mono">nslookup</code>, <code class="font-mono">ipconfig /renew</code>).</p>
          </div>

          <div class="lg:col-span-4 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3 text-xs">
            <div class="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
              <div><div class="font-semibold text-sm">${esc(sel.label)}</div><div class="font-mono text-[var(--muted-foreground)]">${esc(sel.ip)}</div></div>
              <span class="px-2 py-0.5 rounded-full font-medium uppercase ${sel.status === 'online' ? 'bg-emerald-500/15 text-emerald-700' : sel.status === 'degraded' ? 'bg-amber-500/15 text-amber-700' : 'bg-rose-500/15 text-rose-600'}">${sel.status}</span>
            </div>
            <p class="text-[var(--muted-foreground)] leading-relaxed">${esc(sel.details)}</p>
            <div class="space-y-2 pt-1">${fixButtons[sel.id] || ''}</div>
          </div>
        </div>
      </div>`;
  }

  function renderM365Lab() {
    const ticket = getActiveTicket();
    const lab = ticket.labState;
    const entries = Object.entries(lab.m365Users).filter(([u, m]) => !ui.m365Search.trim() || `${u} ${m.displayName} ${m.upn}`.toLowerCase().includes(ui.m365Search.toLowerCase()));
    const selKey = ui.m365SelectedUser || lab.endpoint.username;
    const sel = lab.m365Users[selKey] || entries[0][1];
    const selUsername = Object.keys(lab.m365Users).find(k => lab.m365Users[k] === sel) || selKey;
    const mbPct = Math.min(100, Math.round((sel.mailboxUsedGb / sel.mailboxLimitGb) * 100));

    return `
      <div>
        ${renderActiveContextBanner(ticket)}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-5 bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
            <div class="p-3 border-b border-[var(--border)] flex items-center justify-between gap-2">
              <span class="text-xs font-semibold">Microsoft 365 Active Users</span>
              <input id="m365-search" type="text" value="${esc(ui.m365Search)}" placeholder="Filter..." class="px-2.5 py-1 text-xs rounded-lg border border-[var(--border)] bg-[var(--background)]"/>
            </div>
            <div class="divide-y divide-[var(--border)] max-h-[460px] overflow-y-auto text-xs">
              ${entries.map(([un, m]) => `
                <button data-m365-select="${un}" class="w-full text-left px-3.5 py-2.5 hover:bg-[var(--sidebar)] flex items-center justify-between ${selUsername === un ? 'bg-blue-600/10' : ''}">
                  <div><div class="font-medium">${esc(m.displayName)}</div><div class="text-[var(--muted-foreground)]">${esc(m.upn)}</div></div>
                  <div class="flex flex-wrap gap-1 justify-end">
                    ${m.licenses.length === 0 ? '<span class="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-600">No License</span>' : ''}
                    ${m.mailboxStatus !== 'Healthy' ? `<span class="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700">${esc(m.mailboxStatus)}</span>` : ''}
                    ${m.signInBlocked ? '<span class="px-1.5 py-0.5 rounded bg-rose-600 text-white">Blocked</span>' : ''}
                  </div>
                </button>`).join('')}
            </div>
          </div>

          <div class="lg:col-span-7 bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4 text-xs">
            <div class="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border)] pb-3">
              <div><h2 class="text-base font-semibold">${esc(sel.displayName)}</h2><div class="text-[var(--muted-foreground)]">${esc(sel.upn)}</div></div>
              <span class="px-2.5 py-1 rounded-full font-medium ${sel.signInBlocked ? 'bg-rose-600 text-white' : 'bg-emerald-500/15 text-emerald-700'}">${sel.signInBlocked ? 'Sign-In Blocked' : 'Sign-In Allowed'}</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)]">
                <div class="text-[var(--muted-foreground)]">Assigned Licenses</div>
                <div class="font-semibold mt-1">${sel.licenses.length ? esc(sel.licenses.join(', ')) : '<span class="text-rose-600">Unlicensed</span>'}</div>
              </div>
              <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)]">
                <div class="text-[var(--muted-foreground)]">Outlook / Teams Status</div>
                <div class="font-semibold mt-1">Outlook: <span class="${sel.outlookConnected ? 'text-emerald-600' : 'text-rose-600'}">${sel.outlookConnected ? 'Connected' : 'Disconnected'}</span> • Teams Mic: <span class="${sel.teamsAudioStatus === 'OK' ? 'text-emerald-600' : 'text-amber-600'}">${esc(sel.teamsAudioStatus)}</span></div>
              </div>
              <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)]">
                <div class="flex justify-between mb-1"><span class="text-[var(--muted-foreground)]">Exchange Mailbox (${esc(sel.mailboxStatus)})</span><span class="font-mono">${sel.mailboxUsedGb.toFixed(1)}/${sel.mailboxLimitGb} GB</span></div>
                <div class="h-2 rounded-full bg-[var(--border)] overflow-hidden"><div class="h-full ${mbPct >= 95 ? 'bg-rose-600' : 'bg-blue-600'}" style="width:${mbPct}%"></div></div>
              </div>
              <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)]">
                <div class="flex justify-between mb-1"><span class="text-[var(--muted-foreground)]">OneDrive Storage</span><span class="font-mono">${sel.oneDriveUsedGb}/${sel.oneDriveLimitGb} GB</span></div>
                <div class="h-2 rounded-full bg-[var(--border)] overflow-hidden"><div class="h-full bg-emerald-600" style="width:${Math.round((sel.oneDriveUsedGb / sel.oneDriveLimitGb) * 100)}%"></div></div>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button data-lab-act="m365:assignLicense" data-user="${selUsername}" class="px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)] font-medium">Assign M365 E3 License</button>
              <button data-lab-act="m365:repairMailbox" data-user="${selUsername}" class="px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)] font-medium">Repair Mailbox / Expand Quota</button>
              <button data-lab-act="m365:reconnectOutlook" data-user="${selUsername}" class="px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)] font-medium">Reconnect Outlook Profile</button>
              <button data-lab-act="m365:fixTeams" data-user="${selUsername}" class="px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)] font-medium">Reset Teams Audio</button>
              <button data-lab-act="m365:blockSignIn" data-user="${selUsername}" class="px-3 py-2 rounded-lg border border-rose-500/40 text-rose-600 hover:bg-rose-500/10 font-medium">Block Sign-In / Revoke Sessions</button>
              <button data-lab-act="m365:clearOneDrive" data-user="${selUsername}" class="px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)] font-medium">Verify OneDrive Sync Cache</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderRemoteSupport() {
    const ticket = getActiveTicket();
    const ep = ticket.labState.endpoint;
    const m = ticket.labState.m365Users[ep.username];

    if (!ep.remoteSessionActive) {
      return `
        <div>
          ${renderActiveContextBanner(ticket)}
          <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-8 text-center max-w-xl mx-auto mt-6">
            <div class="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-600 mx-auto flex items-center justify-center mb-3">${icon('screen-share', 'w-6 h-6')}</div>
            <h2 class="text-base font-semibold">Meridian Remote Support Console</h2>
            <p class="text-xs text-[var(--muted-foreground)] mt-1 mb-4">Launch a simulated remote desktop session for <strong>${esc(ticket.deviceName)}</strong> (${esc(ticket.employeeName)}) to inspect open applications and live system conditions.</p>
            <button data-lab-act="remote:connect" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium">Start Remote Session →</button>
          </div>
        </div>`;
    }

    let appContent = '';
    if (ui.remoteApp === 'outlook') {
      appContent = `<div class="space-y-2 text-xs"><div class="font-semibold">Microsoft Outlook Desktop</div><div class="p-3 rounded bg-[var(--sidebar)] border border-[var(--border)]">Connection Status: <strong class="${m.outlookConnected ? 'text-emerald-600' : 'text-rose-600'}">${m.outlookConnected ? 'Connected to Microsoft Exchange' : 'Disconnected / Loading Profile'}</strong><br/>Mailbox: ${m.mailboxUsedGb.toFixed(1)} GB / ${m.mailboxLimitGb} GB (${esc(m.mailboxStatus)})<br/>License: ${m.licenses.length ? esc(m.licenses.join(', ')) : '<span class="text-rose-600">Unlicensed Product</span>'}</div><button data-nav="m365-lab" class="px-3 py-1.5 rounded bg-blue-600 text-white">Open M365 Admin Center</button></div>`;
    } else if (ui.remoteApp === 'browser') {
      const ok = Engine.isDnsUp(ticket.labState) && !ep.hostsCorrupted;
      appContent = `<div class="space-y-2 text-xs"><div class="font-semibold">Microsoft Edge — https://intranet.meridiancorp.local</div><div class="p-3 rounded ${ok ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300' : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'} border border-[var(--border)]">${ep.proxyEnabled ? 'ERR_PROXY_CONNECTION_FAILED: Unable to connect to proxy server ' + esc(ep.proxyServer) : ep.hostsCorrupted ? 'ERR_CONNECTION_REFUSED: intranet.meridiancorp.local resolved to 127.0.0.1' : !Engine.isNetworkUp(ticket.labState) ? 'ERR_INTERNET_DISCONNECTED' : !Engine.isDnsUp(ticket.labState) ? 'DNS_PROBE_FINISHED_BAD_CONFIG' : '200 OK — Meridian Corp Intranet loaded normally.'}</div></div>`;
    } else if (ui.remoteApp === 'explorer') {
      appContent = `<div class="space-y-2 text-xs"><div class="font-semibold">File Explorer — This PC</div><div class="grid grid-cols-2 gap-2"><div class="p-3 rounded bg-[var(--sidebar)] border border-[var(--border)]">Local Disk (C:) — 148 GB free</div><div class="p-3 rounded border ${ep.sharedDriveMapped ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}">${esc(ep.sharedDriveLetter)} ${esc(ep.sharedDrivePath)} — <strong>${ep.sharedDriveMapped ? 'Connected' : 'Disconnected'}</strong></div></div></div>`;
    } else if (ui.remoteApp === 'teams') {
      appContent = `<div class="space-y-2 text-xs"><div class="font-semibold">Microsoft Teams</div><div class="p-3 rounded bg-[var(--sidebar)] border border-[var(--border)]">Microphone Access: <strong class="${ep.micPermission ? 'text-emerald-600' : 'text-rose-600'}">${ep.micPermission ? 'Active & Working' : 'Blocked by Windows Privacy'}</strong><br/>Audio Subsystem: ${esc(m.teamsAudioStatus)}</div></div>`;
    }

    return `
      <div>
        ${renderActiveContextBanner(ticket)}
        <div class="rounded-xl overflow-hidden border border-[var(--border)] bg-slate-900">
          <div class="px-4 py-2 bg-slate-950 border-b border-slate-800 text-xs text-slate-300 flex items-center justify-between font-mono">
            <span>Remote Desktop Connected — ${esc(ep.hostname)} (${esc(ep.ip)})</span>
            <span class="text-emerald-400">● Live Session</span>
          </div>
          <div class="p-6 min-h-[380px] relative" style="background: linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%);">
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-md mb-6">
              ${[['outlook', 'Outlook', 'inbox'], ['browser', 'Edge Browser', 'wifi'], ['explorer', 'File Explorer', 'layers'], ['teams', 'Teams', 'users']].map(([id, lbl, ic]) => `
                <button data-remote-app="${id}" class="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs flex flex-col items-center gap-1.5 backdrop-blur-sm">
                  ${icon(ic, 'w-6 h-6')}<span>${lbl}</span>
                </button>`).join('')}
            </div>
            ${ui.remoteApp ? `<div class="bg-[var(--card)] text-[var(--foreground)] rounded-xl border border-[var(--border)] shadow-xl max-w-xl p-4">${appContent}<div class="mt-3 flex justify-end gap-2"><button data-remote-app="" class="px-2.5 py-1 rounded border border-[var(--border)] text-xs">Close Window</button><button data-nav="windows-sim" class="px-2.5 py-1 rounded bg-blue-600 text-white text-xs">Windows Settings</button></div></div>` : `<div class="text-white/75 text-xs">Click any desktop icon above to inspect application state on <strong>${esc(ep.hostname)}</strong>.</div>`}
          </div>
          <div class="px-4 py-2 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
            <div class="flex gap-2">
              <button data-nav="virtual-lab" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700">Open CMD</button>
              <button data-nav="windows-sim" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700">Settings</button>
            </div>
            <span class="font-mono text-slate-400">CPU ${ep.cpuUsage}% • RAM ${ep.ramUsage}%</span>
          </div>
        </div>
      </div>`;
  }

  function renderScenarios() {
    let list = SCENARIOS;
    if (ui.scnFilterDiff !== 'ALL') list = list.filter(s => s.difficulty === ui.scnFilterDiff);
    if (ui.scnFilterCat !== 'ALL') list = list.filter(s => s.category === ui.scnFilterCat);
    const cats = [...new Set(SCENARIOS.map(s => s.category))];
    const modes = [
      ['guided', 'Guided Mode', 'Step-by-step instructions & full hints'],
      ['practice', 'Practice Mode', 'Realistic tickets, on-demand hints'],
      ['challenge', 'Challenge Mode', 'No hints, timer, 1.3× XP'],
      ['exam', 'Exam Mode', '3 timed tickets, no hints, 1.5× XP'],
    ];

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-lg font-semibold">Scenario-Based Training Library (25 Scenarios)</h1>
            <p class="text-xs text-[var(--muted-foreground)]">Select a training mode, then launch any scenario as a live incident ticket in the Virtual IT Lab.</p>
          </div>
          <button data-action="start-exam" class="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium inline-flex items-center gap-1.5">${icon('trophy', 'w-3.5 h-3.5')} Start 3-Ticket Exam</button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          ${modes.map(([id, title, desc]) => `
            <button data-scn-mode="${id}" class="text-left p-3 rounded-xl border ${ui.scnMode === id ? 'border-blue-600 bg-blue-600/10' : 'border-[var(--border)] bg-[var(--card)] hover:bg-[var(--sidebar)]'}">
              <div class="text-xs font-semibold">${title}</div>
              <div class="text-xs text-[var(--muted-foreground)] mt-0.5">${desc}</div>
            </button>`).join('')}
        </div>

        <div class="flex flex-wrap gap-2 items-center">
          ${['ALL', 'Beginner', 'Intermediate', 'Advanced'].map(d => `<button data-scn-diff="${d}" class="px-3 py-1.5 rounded-lg text-xs font-medium border ${ui.scnFilterDiff === d ? 'bg-blue-600 text-white border-blue-600' : 'border-[var(--border)] bg-[var(--card)]'}">${d === 'ALL' ? 'All Levels (25)' : d}</button>`).join('')}
          <select id="scn-cat" class="px-2.5 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--card)]">
            <option value="ALL">All Categories</option>
            ${cats.map(c => `<option ${ui.scnFilterCat === c ? 'selected' : ''} value="${c}">${c}</option>`).join('')}
          </select>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          ${list.map(s => {
            const best = state.attempts.filter(a => a.scenarioId === s.id).sort((a, b) => b.score - a.score)[0];
            const diffCls = s.difficulty === 'Beginner' ? 'bg-emerald-500/15 text-emerald-700' : s.difficulty === 'Intermediate' ? 'bg-amber-500/15 text-amber-700' : 'bg-rose-500/15 text-rose-600';
            return `<div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 flex flex-col justify-between gap-3">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="font-mono text-xs text-[var(--muted-foreground)]">#${String(s.number).padStart(2, '0')} • ${esc(s.category)}</span>
                  <span class="px-2 py-0.5 rounded-full text-xs font-medium ${diffCls}">${s.difficulty}</span>
                </div>
                <h3 class="text-sm font-semibold leading-snug">${esc(s.title)}</h3>
                <p class="text-xs text-[var(--muted-foreground)] mt-1.5 line-clamp-2">“${esc(s.complaint)}”</p>
                <div class="flex flex-wrap gap-1 mt-2.5">
                  ${s.availableTools.map(tl => `<span class="px-1.5 py-0.5 rounded bg-[var(--sidebar)] border border-[var(--border)] text-[11px]">${esc(tl)}</span>`).join('')}
                </div>
              </div>
              <div class="flex items-center justify-between pt-2 border-t border-[var(--border)] text-xs">
                <span class="font-mono font-medium ${best ? 'text-emerald-600' : 'text-[var(--muted-foreground)]'}">${best ? `Best: ${best.score}%` : `+${s.xpReward} XP`}</span>
                <button data-launch-scenario="${s.id}" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium">Launch Ticket</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function renderKnowledgeBase() {
    const cats = ['ALL', ...new Set(KB_ARTICLES.map(a => a.category))];
    const list = KB_ARTICLES.filter(a => (ui.kbCat === 'ALL' || a.category === ui.kbCat) && (!ui.kbSearch.trim() || `${a.title} ${a.summary} ${a.tags.join(' ')}`.toLowerCase().includes(ui.kbSearch.toLowerCase())));
    const sel = list.find(a => a.id === ui.kbSelectedId) || list[0] || KB_ARTICLES[0];
    const bookmarked = state.kbBookmarks.includes(sel.id);

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-lg font-semibold">IT Knowledge Base</h1>
            <p class="text-xs text-[var(--muted-foreground)]">Search troubleshooting playbooks, commands, documentation templates, and terminology.</p>
          </div>
          <input id="kb-search" type="text" value="${esc(ui.kbSearch)}" placeholder="Search articles, commands, tags..." class="w-full sm:w-72 px-3 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--card)]"/>
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${cats.map(c => `<button data-kb-cat="${esc(c)}" class="px-2.5 py-1 rounded-lg text-xs font-medium border ${ui.kbCat === c ? 'bg-blue-600 text-white border-blue-600' : 'border-[var(--border)] bg-[var(--card)]'}">${c === 'ALL' ? 'All Topics' : esc(c)}</button>`).join('')}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-4 space-y-2">
            ${list.map(a => `
              <button data-kb-select="${a.id}" class="w-full text-left p-3 rounded-xl border ${sel.id === a.id ? 'border-blue-600 bg-blue-600/10' : 'border-[var(--border)] bg-[var(--card)] hover:bg-[var(--sidebar)]'}">
                <div class="flex items-center justify-between text-xs text-[var(--muted-foreground)] mb-1"><span>${esc(a.category)}</span><span>${esc(a.readTime)}</span></div>
                <div class="text-xs font-semibold">${esc(a.title)}</div>
              </button>`).join('')}
          </div>
          <div class="lg:col-span-8 bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4">
            <div class="flex items-start justify-between gap-2 border-b border-[var(--border)] pb-3">
              <div>
                <div class="text-xs font-medium text-blue-600 dark:text-blue-400">${esc(sel.category)} • ${esc(sel.readTime)} read</div>
                <h2 class="text-lg font-semibold mt-0.5">${esc(sel.title)}</h2>
                <p class="text-xs text-[var(--muted-foreground)] mt-1">${esc(sel.summary)}</p>
              </div>
              <button data-kb-bookmark="${sel.id}" class="p-2 rounded-lg border border-[var(--border)] ${bookmarked ? 'bg-amber-500/15 text-amber-600' : 'hover:bg-[var(--sidebar)]'}" title="Bookmark">${icon('bookmark', 'w-4 h-4')}</button>
            </div>
            <div class="space-y-4">
              ${sel.sections.map(sec => `
                <div>
                  <h3 class="text-sm font-semibold mb-1">${esc(sec.heading)}</h3>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${esc(sec.content)}</p>
                  ${sec.command ? `<div class="mt-2 relative"><pre class="p-3 pr-16 rounded-lg bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto">${esc(sec.command)}</pre><button data-copy-cmd="${esc(sec.command)}" class="absolute top-2 right-2 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] inline-flex items-center gap-1">${icon('copy', 'w-3 h-3')} Copy</button></div>` : ''}
                </div>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderPerformance() {
    const lvl = getLevel(state.profile.xp);
    const avgScore = state.attempts.length ? Math.round(state.attempts.reduce((a, b) => a + b.score, 0) / state.attempts.length) : 0;
    const avgDocs = state.attempts.length ? Math.round(state.attempts.reduce((a, b) => a + b.docsScore, 0) / state.attempts.length) : 0;
    const avgComms = state.attempts.length ? Math.round(state.attempts.reduce((a, b) => a + b.commsScore, 0) / state.attempts.length) : 0;

    return `
      <div class="space-y-5">
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 class="text-lg font-semibold">Performance &amp; Achievements</h1>
            <p class="text-xs text-[var(--muted-foreground)]">Level ${lvl.level} • ${esc(lvl.title)} • ${state.profile.xp} XP / ${lvl.nextXp} XP to next level</p>
            <div class="w-64 sm:w-80 h-2.5 rounded-full bg-[var(--border)] mt-2 overflow-hidden"><div class="h-full bg-blue-600 rounded-full" style="width:${lvl.pct}%"></div></div>
          </div>
          <div class="flex gap-4 text-center">
            <div><div class="text-2xl font-semibold tabular-nums">${avgScore}%</div><div class="text-xs text-[var(--muted-foreground)]">Avg Score</div></div>
            <div><div class="text-2xl font-semibold tabular-nums">${avgDocs}%</div><div class="text-xs text-[var(--muted-foreground)]">Docs Quality</div></div>
            <div><div class="text-2xl font-semibold tabular-nums">${avgComms}%</div><div class="text-xs text-[var(--muted-foreground)]">Comms Score</div></div>
          </div>
        </div>

        <div>
          <h2 class="text-sm font-semibold mb-3">Achievement Badges (${state.earnedBadges.length}/${BADGES.length})</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            ${BADGES.map(b => {
              const unlocked = state.earnedBadges.includes(b.id);
              return `<div class="p-4 rounded-xl border ${unlocked ? 'border-emerald-500/40 bg-[var(--card)]' : 'border-[var(--border)] bg-[var(--sidebar)] opacity-65'} flex items-start gap-3">
                <div class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-white" style="background:${unlocked ? b.color : '#64748b'}">${icon(b.icon, 'w-5 h-5')}</div>
                <div><div class="text-xs font-semibold">${esc(b.name)}</div><div class="text-xs text-[var(--muted-foreground)] mt-0.5">${esc(b.description)}</div><div class="text-[11px] font-medium mt-1 ${unlocked ? 'text-emerald-600' : 'text-[var(--muted-foreground)]'}">${unlocked ? 'Unlocked ✓' : 'Locked'}</div></div>
              </div>`;
            }).join('')}
          </div>
        </div>

        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
          <div class="px-4 py-3 border-b border-[var(--border)] text-sm font-semibold">Completed Scenario History</div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-[var(--sidebar)] text-[var(--muted-foreground)] border-b border-[var(--border)]">
                <tr><th class="px-4 py-2.5">Scenario</th><th class="px-4 py-2.5">Difficulty</th><th class="px-4 py-2.5">Mode</th><th class="px-4 py-2.5">Score</th><th class="px-4 py-2.5">XP</th><th class="px-4 py-2.5">Completed</th></tr>
              </thead>
              <tbody class="divide-y divide-[var(--border)]">
                ${state.attempts.map(a => `<tr>
                  <td class="px-4 py-2.5 font-medium">${esc(a.title)}</td>
                  <td class="px-4 py-2.5">${esc(a.difficulty)}</td>
                  <td class="px-4 py-2.5 capitalize">${esc(a.mode)}</td>
                  <td class="px-4 py-2.5 font-mono font-semibold ${a.score >= 85 ? 'text-emerald-600' : 'text-amber-600'}">${a.score}%</td>
                  <td class="px-4 py-2.5 font-mono">+${a.xpAwarded}</td>
                  <td class="px-4 py-2.5 text-[var(--muted-foreground)]">${esc(a.completedAt)}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;
  }

  function renderSettings() {
    return `
      <div class="max-w-3xl space-y-4">
        <h1 class="text-lg font-semibold">Platform Settings</h1>
        <form id="settings-form" class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label class="block"><span class="font-medium">Technician Name</span><input name="name" value="${esc(state.profile.name)}" class="mt-1 w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]"/></label>
            <label class="block"><span class="font-medium">Role Title</span><select name="role" class="mt-1 w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]">${['L1 Support Technician', 'L2 Support Technician', 'Senior Escalation Engineer'].map(r => `<option ${state.profile.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
            <label class="block"><span class="font-medium">Default Training Mode</span><select name="defaultMode" class="mt-1 w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]">${['guided', 'practice', 'challenge', 'exam'].map(m => `<option ${state.settings.defaultMode === m ? 'selected' : ''} value="${m}">${m.toUpperCase()}</option>`).join('')}</select></label>
            <label class="block"><span class="font-medium">Interface Theme</span><select name="theme" class="mt-1 w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]"><option value="light" ${state.settings.theme === 'light' ? 'selected' : ''}>Light (Enterprise)</option><option value="dark" ${state.settings.theme === 'dark' ? 'selected' : ''}>Dark (NOC Slate)</option></select></label>
          </div>
          <button type="submit" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium">Save Preferences</button>
        </form>

        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-2 text-xs">
          <div class="flex items-center justify-between"><h2 class="text-sm font-semibold">Supabase / PostgreSQL Persistence</h2><span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 font-medium">LocalStorage Active</span></div>
          <p class="text-[var(--muted-foreground)] leading-relaxed">All tickets, XP, badges, and progress automatically persist in your browser via <code class="font-mono">localStorage</code>. To connect a live Supabase PostgreSQL backend in the repository, run <code class="font-mono">supabase/migrations/001_initial_schema.sql</code> and configure <code class="font-mono">VITE_SUPABASE_URL</code> and <code class="font-mono">VITE_SUPABASE_ANON_KEY</code> in <code class="font-mono">.env</code>.</p>
        </div>

        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div><div class="font-semibold">Progress Data Management</div><div class="text-[var(--muted-foreground)]">Export your simulation history as JSON or reset to fresh starter tickets.</div></div>
          <div class="flex gap-2">
            <button data-action="export-data" class="px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)] font-medium">Export JSON</button>
            <button data-action="reset-data" class="px-3 py-2 rounded-lg border border-rose-500/40 text-rose-600 hover:bg-rose-500/10 font-medium">Reset Progress</button>
          </div>
        </div>
      </div>`;
  }

  // --- Modals ---
  function renderTicketDetailModal() {
    const t = getModalTicket();
    if (!t) return '';
    const scn = Engine.getScenario(t.scenarioId);
    const sla = formatSla(t);
    const resolved = Engine.checkScenarioResolved(t.labState, scn);

    let tabBody = '';
    if (ui.modalTicketTab === 'overview') {
      tabBody = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)] space-y-1">
            <div><span class="text-[var(--muted-foreground)]">Employee:</span> <strong>${esc(t.employeeName)}</strong> (${esc(t.department)})</div>
            <div><span class="text-[var(--muted-foreground)]">Device:</span> <span class="font-mono">${esc(t.deviceName)}</span></div>
            <div><span class="text-[var(--muted-foreground)]">Location:</span> ${esc(t.location)}</div>
            <div><span class="text-[var(--muted-foreground)]">SLA Remaining:</span> <span class="font-mono ${sla.cls}" data-sla="${t.id}">${sla.text}</span></div>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)] space-y-2">
            <div class="flex items-center justify-between gap-2"><span>Priority</span><select data-t-priority="${t.id}" class="px-2 py-1 rounded border border-[var(--border)] bg-[var(--card)]">${['Low', 'Medium', 'High', 'Critical'].map(p => `<option ${t.priority === p ? 'selected' : ''}>${p}</option>`).join('')}</select></div>
            <div class="flex items-center justify-between gap-2"><span>Status</span><select data-t-status="${t.id}" class="px-2 py-1 rounded border border-[var(--border)] bg-[var(--card)]">${['New', 'Open', 'In Progress', 'Pending', 'Escalated', 'Resolved', 'Closed'].map(s => `<option ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
            <div class="flex items-center justify-between gap-2"><span>Assigned</span><button data-t-assign="${t.id}" class="px-2.5 py-1 rounded bg-blue-600/15 text-blue-700 dark:text-blue-300 font-medium">${t.assignedTo ? esc(t.assignedTo) : 'Assign to Me'}</button></div>
          </div>
        </div>
        <div class="p-3.5 rounded-lg border border-[var(--border)] text-xs mt-3">
          <div class="font-semibold mb-1">Employee Complaint</div>
          <p class="leading-relaxed text-[var(--muted-foreground)]">“${esc(t.description)}”</p>
          <div class="mt-2 font-semibold">Observed Symptoms</div>
          <ul class="list-disc pl-5 mt-1 space-y-0.5 text-[var(--muted-foreground)]">${scn.symptoms.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
        <div class="mt-3 flex flex-wrap justify-between gap-2">
          <button data-launch-lab="${t.id}" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium inline-flex items-center gap-1.5">${icon('terminal', 'w-3.5 h-3.5')} Launch Virtual IT Lab</button>
          <button data-escalate="${t.id}" class="px-3.5 py-2 rounded-lg border border-rose-500/40 text-rose-600 hover:bg-rose-500/10 text-xs font-medium">Escalate to L2 / SecOps</button>
        </div>`;
    } else if (ui.modalTicketTab === 'chat') {
      tabBody = `<div class="h-80">${renderChatWidget(t)}</div>`;
    } else if (ui.modalTicketTab === 'notes') {
      tabBody = `
        <form data-note-form="${t.id}" class="space-y-2 mb-4 text-xs">
          <div class="flex gap-2">
            <select name="noteType" class="px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)]"><option value="internal">Internal Note</option><option value="finding">Troubleshooting Finding</option></select>
            <input name="noteBody" placeholder="Document commands run, observations, or hypotheses..." class="flex-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)]"/>
            <button type="submit" class="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium">Add</button>
          </div>
        </form>
        <div class="space-y-2 max-h-60 overflow-y-auto text-xs">
          ${t.notes.length === 0 ? '<div class="text-[var(--muted-foreground)] text-center py-6">No internal notes or findings attached yet.</div>' : t.notes.map(n => `<div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)]"><div class="flex justify-between font-medium mb-1"><span>${esc(n.author)} • <span class="uppercase text-[11px] text-blue-600">${esc(n.type)}</span></span><span class="text-[var(--muted-foreground)]">${esc(n.timestamp)}</span></div><p>${esc(n.body)}</p></div>`).join('')}
        </div>`;
    } else if (ui.modalTicketTab === 'activity') {
      tabBody = `<div class="space-y-2 max-h-72 overflow-y-auto text-xs">${t.activity.map(a => `<div class="flex justify-between p-2.5 rounded-lg bg-[var(--sidebar)] border border-[var(--border)]"><div><span class="font-semibold">${esc(a.action)}</span> — ${esc(a.detail || '')} <span class="text-[var(--muted-foreground)]">(${esc(a.actor)})</span></div><span class="font-mono text-[var(--muted-foreground)] shrink-0 ml-2">${esc(a.timestamp)}</span></div>`).join('')}</div>`;
    } else {
      tabBody = `
        <form data-resolve-form="${t.id}" class="space-y-3 text-xs">
          <div class="p-3 rounded-lg ${resolved ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300' : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'} border border-[var(--border)]">
            Lab Verification: <strong>${resolved ? 'Underlying issue RESOLVED in Virtual IT Lab ✓' : 'Underlying issue still appears unresolved in the Virtual IT Lab.'}</strong>
          </div>
          <label class="block"><span class="font-semibold">Identified Root Cause</span>
            <select name="rootCause" required class="mt-1 w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]">
              <option value="">-- Select the root cause you discovered --</option>
              ${scn.rootCauseOptions.map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}
            </select>
          </label>
          <label class="block"><span class="font-semibold">Professional Resolution Notes</span>
            <textarea name="resolutionNotes" rows="4" required placeholder="Document: (1) Issue verified, (2) Diagnostic steps taken, (3) Root cause & fix applied, (4) User verification..." class="mt-1 w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]"></textarea>
          </label>
          <label class="flex items-center gap-2"><input type="checkbox" name="escalated" ${t.status === 'Escalated' ? 'checked' : ''} class="accent-blue-600"/><span>Mark as Escalated to L2 / SecOps</span></label>
          <div class="flex justify-end gap-2">
            <button type="submit" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium">Resolve &amp; Score Incident</button>
          </div>
        </form>`;
    }

    return `
      <div class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" data-close-modal="ticket">
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden" onclick="event.stopPropagation()">
          <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-start justify-between gap-3">
            <div>
              <div class="flex items-center gap-2">${priorityBadge(t.priority)}${statusBadge(t.status)}<span class="font-mono text-xs text-[var(--muted-foreground)]">${t.ticketNumber}</span></div>
              <h2 class="text-base font-semibold mt-1">${esc(t.title)}</h2>
            </div>
            <button data-close-modal="ticket" class="p-1.5 rounded-lg hover:bg-[var(--sidebar)]">${icon('x')}</button>
          </div>
          <div class="flex border-b border-[var(--border)] px-5 text-xs font-medium overflow-x-auto">
            ${[['overview', 'Overview'], ['chat', `Employee Chat (${t.messages.length})`], ['notes', `Notes (${t.notes.length})`], ['activity', 'History'], ['resolve', 'Resolve & Close']].map(([id, lbl]) => `
              <button data-modal-tab="${id}" class="py-2.5 px-3 border-b-2 whitespace-nowrap ${ui.modalTicketTab === id ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent text-[var(--muted-foreground)]'}">${lbl}</button>`).join('')}
          </div>
          <div class="p-5 overflow-y-auto">${tabBody}</div>
        </div>
      </div>`;
  }

  function renderFeedbackModal() {
    const r = ui.feedbackResult;
    if (!r) return '';
    return `
      <div class="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4">
          <div class="text-center">
            <div class="text-xs font-semibold uppercase tracking-wider text-blue-600">Incident Evaluation Scorecard</div>
            <div class="text-4xl font-bold mt-1 tabular-nums ${r.score >= 85 ? 'text-emerald-600' : r.score >= 65 ? 'text-amber-600' : 'text-rose-600'}">${r.score}%</div>
            <div class="text-xs text-[var(--muted-foreground)] mt-1">XP Awarded: <strong class="text-[var(--foreground)]">+${r.xpAwarded} XP</strong> • Steps: ${r.correctSteps}/${r.totalSteps} • Docs: ${r.docsScore}% • Comms: ${r.commsScore}%</div>
          </div>
          ${r.badgesEarned.length ? `<div class="p-3 rounded-lg bg-amber-500/15 border border-amber-500/30 text-xs text-center font-medium">New Badge(s) Unlocked: ${r.badgesEarned.map(id => esc((BADGES.find(b => b.id === id) || {}).name)).join(', ')}</div>` : ''}
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <div class="font-semibold text-emerald-700 dark:text-emerald-300 mb-1">What Went Well</div>
              <ul class="list-disc pl-4 space-y-1">${r.strengths.length ? r.strengths.map(s => `<li>${esc(s)}</li>`).join('') : '<li>Ticket logged and attempted</li>'}</ul>
            </div>
            <div class="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <div class="font-semibold text-amber-700 dark:text-amber-300 mb-1">Areas to Improve</div>
              <ul class="list-disc pl-4 space-y-1">${r.missed.length ? r.missed.map(s => `<li>${esc(s)}</li>`).join('') : '<li>Clean, textbook resolution!</li>'}</ul>
            </div>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--border)] text-xs space-y-1.5">
            <div><strong>Correct Solution:</strong> ${esc(r.explanation)}</div>
            <div><strong>Pro Technician Tip:</strong> ${esc(r.proTip)}</div>
          </div>
          <div class="flex justify-end gap-2">
            <button data-close-modal="feedback" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium">Continue to Queue</button>
          </div>
        </div>
      </div>`;
  }

  function renderNewTicketModal() {
    if (!ui.newTicketModalOpen) return '';
    return `
      <div class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" data-close-modal="new-ticket">
        <form id="new-ticket-form" class="bg-[var(--card)] border border-[var(--border)] rounded-2xl w-full max-w-md p-5 space-y-3 shadow-2xl text-xs" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between"><h2 class="text-sm font-semibold">Spawn Incident Ticket</h2><button type="button" data-close-modal="new-ticket" class="p-1 rounded hover:bg-[var(--sidebar)]">${icon('x')}</button></div>
          <label class="block"><span class="font-medium">Scenario</span><select name="scenarioId" class="mt-1 w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]">${SCENARIOS.map(s => `<option value="${s.id}">#${s.number} [${s.difficulty}] ${esc(s.title)}</option>`).join('')}</select></label>
          <label class="block"><span class="font-medium">Training Mode</span><select name="mode" class="mt-1 w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]"><option value="guided">Guided</option><option value="practice">Practice</option><option value="challenge">Challenge</option></select></label>
          <div class="flex justify-end gap-2 pt-2"><button type="button" data-close-modal="new-ticket" class="px-3 py-1.5 rounded-lg border border-[var(--border)]">Cancel</button><button type="submit" class="px-4 py-1.5 rounded-lg bg-blue-600 text-white font-medium">Create &amp; Open</button></div>
        </form>
      </div>`;
  }

  function renderSearchModal() {
    if (!ui.searchModalOpen) return '';
    const q = ui.globalQuery.toLowerCase();
    const tHits = state.tickets.filter(t => !q || `${t.ticketNumber} ${t.title} ${t.employeeName}`.toLowerCase().includes(q)).slice(0, 4);
    const kbHits = KB_ARTICLES.filter(a => !q || `${a.title} ${a.summary}`.toLowerCase().includes(q)).slice(0, 3);
    return `
      <div class="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-20 p-4" data-close-modal="search">
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden" onclick="event.stopPropagation()">
          <div class="p-3 border-b border-[var(--border)] flex items-center gap-2">
            ${icon('search', 'w-4 h-4 text-[var(--muted-foreground)]')}
            <input id="global-search-input" type="text" value="${esc(ui.globalQuery)}" placeholder="Jump to tickets, scenarios, or KB articles..." class="flex-1 text-sm bg-transparent focus:outline-none"/>
            <button data-close-modal="search" class="text-xs px-1.5 py-0.5 rounded border border-[var(--border)]">Esc</button>
          </div>
          <div class="p-2 max-h-80 overflow-y-auto text-xs space-y-2">
            <div class="px-2 text-[11px] font-semibold uppercase text-[var(--muted-foreground)]">Tickets</div>
            ${tHits.map(t => `<button data-open-ticket="${t.id}" class="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--sidebar)] flex justify-between"><span><strong class="font-mono">${t.ticketNumber}</strong> ${esc(t.title)}</span><span class="text-[var(--muted-foreground)]">${esc(t.status)}</span></button>`).join('')}
            <div class="px-2 text-[11px] font-semibold uppercase text-[var(--muted-foreground)] pt-1">Knowledge Base</div>
            ${kbHits.map(a => `<button data-jump-kb="${a.id}" class="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--sidebar)]">${esc(a.title)}</button>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderToasts() {
    const el = document.getElementById('toast-container');
    if (!el) return;
    el.innerHTML = ui.toasts.map(t => `
      <div class="px-3.5 py-2.5 rounded-xl shadow-lg border text-xs font-medium ${t.kind === 'error' ? 'bg-rose-600 text-white border-rose-700' : t.kind === 'success' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-slate-900 text-white border-slate-700'}">${esc(t.msg)}</div>`).join('');
  }

  // --- Main Render ---
  function render() {
    const root = document.getElementById('app-root');
    if (!root) return;
    root.className = state.settings.theme === 'dark' ? 'it-theme-dark dark' : 'it-theme-light';
    const lvl = getLevel(state.profile.xp);
    const activeTicket = getActiveTicket();

    const viewMap = {
      dashboard: renderDashboard,
      'my-tickets': () => renderTicketTableView(true),
      'ticket-queue': () => renderTicketTableView(false),
      'virtual-lab': renderVirtualLab,
      'active-directory': renderActiveDirectory,
      'windows-sim': renderWindowsSim,
      'network-lab': renderNetworkLab,
      'm365-lab': renderM365Lab,
      'remote-support': renderRemoteSupport,
      scenarios: renderScenarios,
      'knowledge-base': renderKnowledgeBase,
      performance: renderPerformance,
      settings: renderSettings,
    };

    const navHtml = NAV_GROUPS.map(g => `
      <div class="mb-4">
        <div class="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">${g.label}</div>
        <div class="space-y-0.5">
          ${g.items.map(it => `<button data-nav="${it.id}" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${ui.view === it.id ? 'bg-blue-600 text-white' : 'text-[var(--foreground)] hover:bg-[var(--sidebar-hover)]'}">${icon(it.icon, 'w-4 h-4')}<span>${it.label}</span></button>`).join('')}
        </div>
      </div>`).join('');

    root.innerHTML = `
      <div class="min-h-screen flex bg-[var(--background)] text-[var(--foreground)] text-sm">
        ${ui.mobileMenu ? `<div class="fixed inset-0 bg-black/40 z-30 lg:hidden" data-action="toggle-menu"></div>` : ''}
        <aside class="fixed lg:sticky top-0 left-0 z-40 h-screen w-60 shrink-0 bg-[var(--sidebar)] border-r border-[var(--border)] flex flex-col transition-transform ${ui.mobileMenu ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}">
          <div class="px-4 h-14 border-b border-[var(--border)] flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <div class="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">IT</div>
              <div><div class="text-xs font-semibold leading-tight">IT Support Lab</div><div class="text-[11px] text-[var(--muted-foreground)]">Meridian Corp</div></div>
            </div>
            <button class="lg:hidden p-1" data-action="toggle-menu">${icon('x')}</button>
          </div>
          <nav class="flex-1 overflow-y-auto p-3">${navHtml}</nav>
          <div class="p-3 border-t border-[var(--border)] text-xs">
            <div class="font-medium truncate">${esc(state.profile.name)}</div>
            <div class="text-[var(--muted-foreground)]">Lv.${lvl.level} • ${state.profile.xp} XP</div>
            <div class="h-1.5 rounded-full bg-[var(--border)] mt-1.5 overflow-hidden"><div class="h-full bg-blue-600 rounded-full" style="width:${lvl.pct}%"></div></div>
          </div>
        </aside>

        <div class="flex-1 flex flex-col min-w-0">
          <header class="sticky top-0 z-20 h-14 bg-[var(--card)] border-b border-[var(--border)] px-4 flex items-center justify-between gap-3">
            <div class="flex items-center gap-2.5 min-w-0">
              <button class="lg:hidden p-1.5 rounded-lg hover:bg-[var(--sidebar)]" data-action="toggle-menu">${icon('menu')}</button>
              <button data-action="open-search" class="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] text-xs text-[var(--muted-foreground)] w-44 sm:w-64">
                ${icon('search', 'w-3.5 h-3.5')}<span class="truncate">Search tickets, KB...</span>
              </button>
            </div>
            <div class="flex items-center gap-2">
              <span class="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[var(--border)] text-xs font-medium"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>${activeTicket.ticketNumber} • ${esc(activeTicket.trainingMode.toUpperCase())}</span>
              <button data-action="toggle-theme" class="p-2 rounded-lg border border-[var(--border)] hover:bg-[var(--sidebar)]" title="Toggle Dark/Light Theme">${icon(state.settings.theme === 'dark' ? 'sun' : 'moon', 'w-4 h-4')}</button>
            </div>
          </header>

          <main class="flex-1 p-4 sm:p-5 max-w-[1440px] w-full mx-auto">
            ${(viewMap[ui.view] || renderDashboard)()}
          </main>
        </div>
      </div>
      ${renderTicketDetailModal()}
      ${renderFeedbackModal()}
      ${renderNewTicketModal()}
      ${renderSearchModal()}
      <div id="toast-container" class="fixed bottom-4 right-4 z-[60] flex flex-col gap-2"></div>`;

    renderToasts();
    const out = document.getElementById('cmd-output');
    if (out) out.scrollTop = out.scrollHeight;
  }

  // --- Event Delegation ---
  document.addEventListener('click', e => {
    const t = e.target.closest('button, [data-net-node], [data-close-modal]');
    if (!t) return;

    if (t.dataset.nav) {
      ui.view = t.dataset.nav; ui.mobileMenu = false; render(); return;
    }
    if (t.dataset.action === 'toggle-menu') { ui.mobileMenu = !ui.mobileMenu; render(); return; }
    if (t.dataset.action === 'toggle-theme') {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      saveState(); render(); return;
    }
    if (t.dataset.action === 'open-search') { ui.searchModalOpen = true; ui.globalQuery = ''; render(); setTimeout(() => document.getElementById('global-search-input')?.focus(), 20); return; }
    if (t.dataset.action === 'open-new-ticket') { ui.newTicketModalOpen = true; render(); return; }
    if (t.dataset.action === 'reset-data') {
      if (confirm('Reset all tickets, XP, badges, and scenario history?')) {
        state = defaultState(); ui.cmdLogs = {}; saveState(); toast('Simulation reset to fresh starter state.', 'success'); render();
      }
      return;
    }
    if (t.dataset.action === 'export-data') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'it-support-lab-progress.json'; a.click();
      toast('Exported progress JSON.', 'success'); return;
    }
    if (t.dataset.action === 'start-exam') {
      const pool = ['scn-02', 'scn-11', 'scn-14'];
      pool.forEach(sid => {
        const tk = createTicketFromScenario(sid, `INC-${state.nextTicketSeq++}`, { assignedTo: state.profile.name, status: 'Open', ageMinutes: 0, trainingMode: 'exam' });
        state.tickets.unshift(tk);
        state.activeTicketId = tk.id;
      });
      pushFeed('Started 3-Ticket Timed Exam Mode (1.5× XP)', 'info');
      ui.view = 'virtual-lab'; saveState(); toast('Exam Mode started: 3 tickets assigned with no hints.', 'info'); render(); return;
    }
    if (t.dataset.closeModal) {
      if (t.dataset.closeModal === 'ticket') ui.modalTicketId = null;
      if (t.dataset.closeModal === 'feedback') { ui.feedbackResult = null; ui.view = 'ticket-queue'; }
      if (t.dataset.closeModal === 'new-ticket') ui.newTicketModalOpen = false;
      if (t.dataset.closeModal === 'search') ui.searchModalOpen = false;
      render(); return;
    }
    if (t.dataset.openTicket) {
      ui.modalTicketId = t.dataset.openTicket; ui.modalTicketTab = t.dataset.tab || 'overview'; ui.searchModalOpen = false; render(); return;
    }
    if (t.dataset.modalTab) { ui.modalTicketTab = t.dataset.modalTab; render(); return; }
    if (t.dataset.launchLab) {
      state.activeTicketId = t.dataset.launchLab;
      const tk = getActiveTicket();
      if (!tk.assignedTo) { tk.assignedTo = state.profile.name; tk.status = 'In Progress'; logTicketActivity(tk, 'Assigned & Started', 'Launched in Virtual IT Lab'); }
      ui.modalTicketId = null; ui.view = 'virtual-lab'; ui.adSelectedUser = null; ui.m365SelectedUser = null; ui.remoteApp = null;
      saveState(); render(); return;
    }
    if (t.dataset.tAssign) {
      const tk = state.tickets.find(x => x.id === t.dataset.tAssign);
      tk.assignedTo = state.profile.name; if (tk.status === 'New') tk.status = 'Open';
      logTicketActivity(tk, 'Assigned', `Assigned to ${state.profile.name}`); saveState(); toast(`Assigned ${tk.ticketNumber} to you.`, 'success'); render(); return;
    }
    if (t.dataset.escalate) {
      const tk = state.tickets.find(x => x.id === t.dataset.escalate);
      tk.status = 'Escalated';
      logTicketActivity(tk, 'Escalated', 'Escalated to L2 Infrastructure / SecOps');
      pushFeed(`${tk.ticketNumber} escalated to SecOps / L2`, 'alert');
      saveState(); toast(`${tk.ticketNumber} escalated to L2 / SecOps.`, 'info'); render(); return;
    }
    if (t.dataset.qPage) { ui.qPage = Number(t.dataset.qPage); render(); return; }
    if (t.dataset.labTab) { ui.labRightTab = t.dataset.labTab; render(); return; }
    if (t.dataset.quickCmd) { runCommand(t.dataset.quickCmd); return; }
    if (t.dataset.revealHint !== undefined) {
      const tk = getActiveTicket(); const scn = Engine.getScenario(tk.scenarioId);
      const step = scn.steps[Number(t.dataset.revealHint)];
      if (step && !tk.labState.discoveredClues.includes(step.id)) {
        tk.labState.discoveredClues.push(step.id); tk.labState.hintsUsed += 1; saveState();
      }
      render(); return;
    }
    if (t.dataset.adOu) { ui.adOu = t.dataset.adOu; render(); return; }
    if (t.dataset.adSelect) {
      ui.adSelectedUser = t.dataset.adSelect;
      const tk = getActiveTicket(); Engine.applyLabAction(tk.labState, 'ad:inspect', { username: ui.adSelectedUser }, Engine.getScenario(tk.scenarioId));
      saveState(); render(); return;
    }
    if (t.dataset.adRemGroup) {
      const tk = getActiveTicket();
      const res = Engine.applyLabAction(tk.labState, 'ad:removeGroup', { username: t.dataset.user, group: t.dataset.adRemGroup }, Engine.getScenario(tk.scenarioId));
      saveState(); toast(res.message, 'info'); render(); return;
    }
    if (t.dataset.winSec) {
      ui.winSection = t.dataset.winSec;
      const tk = getActiveTicket(); Engine.applyLabAction(tk.labState, 'win:section', { section: ui.winSection }, Engine.getScenario(tk.scenarioId));
      saveState(); render(); return;
    }
    if (t.dataset.netNode) {
      ui.netSelectedNode = t.dataset.netNode;
      const tk = getActiveTicket(); Engine.applyLabAction(tk.labState, 'net:inspect', {}, Engine.getScenario(tk.scenarioId));
      saveState(); render(); return;
    }
    if (t.dataset.m365Select) {
      ui.m365SelectedUser = t.dataset.m365Select;
      const tk = getActiveTicket(); Engine.applyLabAction(tk.labState, 'm365:inspect', {}, Engine.getScenario(tk.scenarioId));
      saveState(); render(); return;
    }
    if (t.dataset.remoteApp !== undefined) { ui.remoteApp = t.dataset.remoteApp || null; render(); return; }
    if (t.dataset.labAct) {
      const tk = getActiveTicket(); const scn = Engine.getScenario(tk.scenarioId);
      const res = Engine.applyLabAction(tk.labState, t.dataset.labAct, { username: t.dataset.user || tk.labState.endpoint.username }, scn);
      if (res.message) {
        logTicketActivity(tk, 'Lab Action', res.message);
        toast(res.message, res.error ? 'error' : 'success');
      }
      if (Engine.checkScenarioResolved(tk.labState, scn)) toast('Fix verified in Virtual Lab! You can now Resolve the ticket.', 'success');
      saveState(); render(); return;
    }
    if (t.dataset.scnMode) { ui.scnMode = t.dataset.scnMode; render(); return; }
    if (t.dataset.scnDiff) { ui.scnFilterDiff = t.dataset.scnDiff; render(); return; }
    if (t.dataset.launchScenario) {
      const tk = createTicketFromScenario(t.dataset.launchScenario, `INC-${state.nextTicketSeq++}`, { assignedTo: state.profile.name, status: 'In Progress', ageMinutes: 0, trainingMode: ui.scnMode });
      state.tickets.unshift(tk); state.activeTicketId = tk.id; ui.view = 'virtual-lab';
      ui.adSelectedUser = null; ui.m365SelectedUser = null; ui.remoteApp = null;
      pushFeed(`Launched ${tk.ticketNumber}: ${tk.title} (${tk.trainingMode})`, 'info');
      saveState(); toast(`Created ${tk.ticketNumber} in ${ui.scnMode.toUpperCase()} mode.`, 'success'); render(); return;
    }
    if (t.dataset.kbCat) { ui.kbCat = t.dataset.kbCat; render(); return; }
    if (t.dataset.kbSelect) { ui.kbSelectedId = t.dataset.kbSelect; render(); return; }
    if (t.dataset.kbBookmark) {
      const id = t.dataset.kbBookmark;
      if (state.kbBookmarks.includes(id)) state.kbBookmarks = state.kbBookmarks.filter(x => x !== id);
      else state.kbBookmarks.push(id);
      saveState(); toast('Updated Knowledge Base bookmark.', 'info'); render(); return;
    }
    if (t.dataset.jumpKb) { ui.kbSelectedId = t.dataset.jumpKb; ui.view = 'knowledge-base'; ui.searchModalOpen = false; render(); return; }
    if (t.dataset.copyCmd) {
      navigator.clipboard?.writeText(t.dataset.copyCmd).catch(() => {});
      toast('Command copied to clipboard.', 'success'); return;
    }
  });

  document.addEventListener('change', e => {
    const el = e.target;
    if (el.id === 'q-status') { ui.qStatus = el.value; ui.qPage = 1; render(); }
    if (el.id === 'q-priority') { ui.qPriority = el.value; ui.qPage = 1; render(); }
    if (el.id === 'q-category') { ui.qCategory = el.value; ui.qPage = 1; render(); }
    if (el.id === 'q-sort') { ui.qSort = el.value; render(); }
    if (el.id === 'scn-cat') { ui.scnFilterCat = el.value; render(); }
    if (el.dataset.tPriority) {
      const tk = state.tickets.find(x => x.id === el.dataset.tPriority);
      tk.priority = el.value; logTicketActivity(tk, 'Priority Changed', `Set to ${el.value}`); saveState(); render();
    }
    if (el.dataset.tStatus) {
      const tk = state.tickets.find(x => x.id === el.dataset.tStatus);
      tk.status = el.value; logTicketActivity(tk, 'Status Changed', `Set to ${el.value}`); saveState(); render();
    }
  });

  document.addEventListener('input', e => {
    const el = e.target;
    if (el.id === 'q-search') { ui.qSearch = el.value; ui.qPage = 1; render(); const x = document.getElementById('q-search'); x?.focus(); x?.setSelectionRange(x.value.length, x.value.length); }
    if (el.id === 'ad-search') { ui.adSearch = el.value; render(); const x = document.getElementById('ad-search'); x?.focus(); x?.setSelectionRange(x.value.length, x.value.length); }
    if (el.id === 'm365-search') { ui.m365Search = el.value; render(); const x = document.getElementById('m365-search'); x?.focus(); x?.setSelectionRange(x.value.length, x.value.length); }
    if (el.id === 'kb-search') { ui.kbSearch = el.value; render(); const x = document.getElementById('kb-search'); x?.focus(); x?.setSelectionRange(x.value.length, x.value.length); }
    if (el.id === 'global-search-input') { ui.globalQuery = el.value; render(); const x = document.getElementById('global-search-input'); x?.focus(); x?.setSelectionRange(x.value.length, x.value.length); }
  });

  function runCommand(raw) {
    const tk = getActiveTicket(); const scn = Engine.getScenario(tk.scenarioId);
    const logs = getCmdLogs(tk);
    const res = Engine.executeCommand(raw, tk.labState, scn);
    if (res.clear) ui.cmdLogs[tk.id] = [];
    else logs.push({ cmd: raw, out: res.output });
    ui.cmdHistory.push(raw); ui.cmdHistIdx = ui.cmdHistory.length;
    logTicketActivity(tk, 'Command Executed', raw);
    saveState();
    render();
    setTimeout(() => document.getElementById('cmd-input')?.focus(), 10);
  }

  document.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    if (f.id === 'cmd-form') {
      const val = f.querySelector('#cmd-input').value.trim();
      if (val) runCommand(val);
      return;
    }
    if (f.id === 'ad-add-group-form') {
      const tk = getActiveTicket(); const group = new FormData(f).get('group');
      const res = Engine.applyLabAction(tk.labState, 'ad:addGroup', { username: f.dataset.user, group }, Engine.getScenario(tk.scenarioId));
      saveState(); toast(res.message, 'success'); render(); return;
    }
    if (f.dataset.chatForm) {
      const tk = state.tickets.find(x => x.id === f.dataset.chatForm);
      const body = new FormData(f).get('chatMsg')?.toString().trim();
      if (!body) return;
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const reply = Engine.generateEmployeeReply(tk, body, Engine.getScenario(tk.scenarioId));
      tk.messages.push({ id: 'm' + Date.now(), sender: 'technician', senderName: state.profile.name, body, timestamp: nowStr, qualityScore: reply.qualityScore });
      tk.messages.push({ id: 'r' + (Date.now() + 1), sender: 'employee', senderName: tk.employeeName, body: reply.body, timestamp: nowStr });
      logTicketActivity(tk, 'Employee Reply', `Sent message (comms score: ${reply.qualityScore}%)`);
      saveState(); render(); return;
    }
    if (f.dataset.noteForm) {
      const tk = state.tickets.find(x => x.id === f.dataset.noteForm);
      const fd = new FormData(f); const body = fd.get('noteBody')?.toString().trim();
      if (!body) return;
      tk.notes.unshift({ id: 'n' + Date.now(), author: state.profile.name, type: fd.get('noteType'), body, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
      logTicketActivity(tk, 'Note Added', `${fd.get('noteType')} note recorded`);
      saveState(); toast('Note added to ticket.', 'success'); render(); return;
    }
    if (f.dataset.resolveForm) {
      const tk = state.tickets.find(x => x.id === f.dataset.resolveForm);
      const scn = Engine.getScenario(tk.scenarioId);
      const fd = new FormData(f);
      const evalRes = Engine.evaluateTicketResolution(tk, scn, {
        rootCauseSelected: fd.get('rootCause'),
        resolutionNotes: fd.get('resolutionNotes'),
        elapsedSeconds: Math.max(45, Math.round((Date.now() - tk.createdAt) / 1000)),
        escalated: Boolean(fd.get('escalated')),
      });
      tk.status = fd.get('escalated') ? 'Escalated' : 'Resolved';
      tk.resolutionNotes = fd.get('resolutionNotes');
      tk.rootCauseSelected = fd.get('rootCause');
      logTicketActivity(tk, 'Ticket Resolved', `Scored ${evalRes.score}% (+${evalRes.xpAwarded} XP)`);
      state.profile.xp += evalRes.xpAwarded;
      state.attempts.unshift({
        scenarioId: scn.id, title: scn.title, category: scn.category, difficulty: scn.difficulty,
        score: evalRes.score, xpAwarded: evalRes.xpAwarded, elapsedSeconds: evalRes.elapsedSeconds,
        docsScore: evalRes.docsScore, commsScore: evalRes.commsScore, mode: tk.trainingMode,
        completedAt: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      });
      evalRes.badgesEarned = checkAndAwardBadges();
      pushFeed(`${state.profile.name} resolved ${tk.ticketNumber} (${evalRes.score}%, +${evalRes.xpAwarded} XP)`, 'success');
      ui.modalTicketId = null; ui.feedbackResult = evalRes; saveState(); render(); return;
    }
    if (f.id === 'new-ticket-form') {
      const fd = new FormData(f);
      const tk = createTicketFromScenario(fd.get('scenarioId'), `INC-${state.nextTicketSeq++}`, { assignedTo: state.profile.name, status: 'Open', ageMinutes: 0, trainingMode: fd.get('mode') });
      state.tickets.unshift(tk); state.activeTicketId = tk.id; ui.newTicketModalOpen = false; ui.modalTicketId = tk.id; ui.modalTicketTab = 'overview';
      pushFeed(`Created ${tk.ticketNumber}: ${tk.title}`, 'info'); saveState(); toast(`Created ${tk.ticketNumber}.`, 'success'); render(); return;
    }
    if (f.id === 'settings-form') {
      const fd = new FormData(f);
      state.profile.name = fd.get('name') || 'Alex Morgan';
      state.profile.role = fd.get('role');
      state.settings.defaultMode = fd.get('defaultMode');
      state.settings.theme = fd.get('theme');
      saveState(); toast('Settings saved.', 'success'); render(); return;
    }
  });

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); ui.searchModalOpen = true; ui.globalQuery = ''; render(); setTimeout(() => document.getElementById('global-search-input')?.focus(), 20);
    }
    if (e.key === 'Escape' && (ui.searchModalOpen || ui.modalTicketId || ui.newTicketModalOpen)) {
      ui.searchModalOpen = false; ui.modalTicketId = null; ui.newTicketModalOpen = false; render();
    }
    if (e.target?.id === 'cmd-input' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      if (!ui.cmdHistory.length) return;
      e.preventDefault();
      if (e.key === 'ArrowUp') ui.cmdHistIdx = Math.max(0, ui.cmdHistIdx - 1);
      else ui.cmdHistIdx = Math.min(ui.cmdHistory.length, ui.cmdHistIdx + 1);
      e.target.value = ui.cmdHistory[ui.cmdHistIdx] || '';
    }
  });

  // Live SLA ticker every second (updates DOM nodes directly without re-rendering inputs)
  setInterval(() => {
    document.querySelectorAll('[data-sla]').forEach(el => {
      const tk = state.tickets.find(t => t.id === el.dataset.sla);
      if (!tk) return;
      const sla = formatSla(tk);
      el.textContent = sla.text;
    });
  }, 1000);

  render();
})();
