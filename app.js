(function () {
  'use strict';

  const STORAGE_KEY = 'santa_teresa_ti_2026_state_v1';
  const DATA = window.CONCURSO_DATA;

  const defaultState = () => ({
    theme: 'dark',
    activeTab: 'dashboard',
    selectedWeek: null,
    milestones: {},
    blocks: {},
    dayMinutes: {},
    topics: {},
    simulados: JSON.parse(JSON.stringify(DATA.defaultSimulados)),
    errors: [
      {
        id: 'err-sample-1',
        subject: 'pt',
        topic: 'Crase (exemplo)',
        note: 'Não ocorre crase antes de verbo, palavra masculina ou pronome indefinido (clique no X para apagar este exemplo).',
        date: '09/12/2026',
        reviewed: false
      },
      {
        id: 'err-sample-2',
        subject: 'rlm',
        topic: 'Negação de P → Q (exemplo)',
        note: 'Negação da condicional: mantém a 1ª e nega a 2ª → P ∧ ~Q ("Mané").',
        date: '09/12/2026',
        reviewed: false
      }
    ],
    examChecklist: {},
    titles: { esp: 0, mes: 0, doc: 0 }
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState(skipCloud) {
    try {
      if (!skipCloud) {
        state._updatedAt = Date.now();
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!skipCloud && window.CLOUD_SYNC) {
        window.CLOUD_SYNC.schedulePush(state);
      }
    } catch (err) {
      console.error('Erro ao salvar no localStorage:', err);
    }
  }

  window.__GET_STUDY_STATE = () => state;
  window.__APPLY_REMOTE_STATE = remotePayload => {
    if (!remotePayload || typeof remotePayload !== 'object') return;
    const prevTab = state.activeTab;
    state = Object.assign(defaultState(), remotePayload);
    if (prevTab) state.activeTab = prevTab;
    saveState(true);
    applyTheme();
    renderAll();
  };

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // Date helpers
  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function findFocusDay() {
    const today = getTodayISO();
    const allDays = DATA.weeks.flatMap(w => w.days.map(d => ({ ...d, weekId: w.id, weekLabel: w.label })));
    const exact = allDays.find(d => d.id === today);
    if (exact) return exact;
    const nextPending = allDays.find(d => d.id >= today && d.blocks.some(b => !state.blocks[b.id]));
    if (nextPending) return nextPending;
    const anyPending = allDays.find(d => d.blocks.some(b => !state.blocks[b.id]));
    return anyPending || allDays[0];
  }

  function getCurrentWeekId() {
    const focus = findFocusDay();
    return focus ? focus.weekId : DATA.weeks[0].id;
  }

  // Theme
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme === 'light' ? 'light' : 'dark');
    document.getElementById('btn-theme').textContent = state.theme === 'light' ? '🌙 Escuro' : '☀ Claro';
  }

  // Countdown
  function updateCountdown() {
    const target = new Date(DATA.meta.provaISO).getTime();
    const diff = target - Date.now();
    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '0';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent = '00';
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    document.getElementById('cd-days').textContent = String(days);
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  }

  // Stats computation
  function getTopicState(id) {
    return state.topics[id] || { teoria: false, questoes: false, revisao: false, done: 0, correct: 0 };
  }

  function isTopicCompleted(tState) {
    return Boolean(tState.teoria && tState.questoes);
  }

  function computeStats() {
    const totalTopics = DATA.topics.length;
    let doneTopics = 0;
    let p1Total = 0;
    let p1Done = 0;
    let qDoneTotal = 0;
    let qCorrectTotal = 0;

    const bySubject = {};
    DATA.subjects.forEach(s => {
      bySubject[s.id] = { total: 0, done: 0, qDone: 0, qCorrect: 0 };
    });

    DATA.topics.forEach(t => {
      const ts = getTopicState(t.id);
      const completed = isTopicCompleted(ts);
      bySubject[t.subject].total += 1;
      if (completed) {
        doneTopics += 1;
        bySubject[t.subject].done += 1;
      }
      if (t.priority === 'P1') {
        p1Total += 1;
        if (completed) p1Done += 1;
      }
      const qd = Number(ts.done) || 0;
      const qc = Math.min(qd, Number(ts.correct) || 0);
      qDoneTotal += qd;
      qCorrectTotal += qc;
      bySubject[t.subject].qDone += qd;
      bySubject[t.subject].qCorrect += qc;
    });

    let totalBlocks = 0;
    let doneBlocks = 0;
    let totalMinutes = 0;

    DATA.weeks.forEach(w => {
      w.days.forEach(d => {
        const dayDoneCount = d.blocks.filter(b => state.blocks[b.id]).length;
        totalBlocks += d.blocks.length;
        doneBlocks += dayDoneCount;

        if (state.dayMinutes[d.id] !== undefined && state.dayMinutes[d.id] !== '') {
          totalMinutes += Number(state.dayMinutes[d.id]) || 0;
        } else if (dayDoneCount > 0 && d.blocks.length > 0) {
          totalMinutes += Math.round((d.defaultMinutes / d.blocks.length) * dayDoneCount);
        }
      });
    });

    return {
      totalTopics,
      doneTopics,
      editalPct: totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0,
      p1Pct: p1Total ? Math.round((p1Done / p1Total) * 100) : 0,
      totalBlocks,
      doneBlocks,
      blocksPct: totalBlocks ? Math.round((doneBlocks / totalBlocks) * 100) : 0,
      totalHours: totalMinutes / 60,
      qDoneTotal,
      qCorrectTotal,
      accuracyPct: qDoneTotal > 0 ? Math.round((qCorrectTotal / qDoneTotal) * 100) : null,
      bySubject
    };
  }

  // Render Dashboard
  function renderDashboard() {
    const stats = computeStats();

    document.getElementById('kpi-edital').textContent = `${stats.editalPct}%`;
    document.getElementById('kpi-edital-bar').style.width = `${stats.editalPct}%`;
    document.getElementById('kpi-edital-sub').textContent = `${stats.doneTopics}/${stats.totalTopics} tópicos · P1: ${stats.p1Pct}%`;

    document.getElementById('kpi-blocks').textContent = `${stats.blocksPct}%`;
    document.getElementById('kpi-blocks-bar').style.width = `${stats.blocksPct}%`;
    document.getElementById('kpi-blocks-sub').textContent = `${stats.doneBlocks} de ${stats.totalBlocks} blocos concluídos`;

    const hoursRounded = stats.totalHours.toFixed(1).replace('.', ',');
    const hoursPct = Math.min(100, Math.round((stats.totalHours / DATA.meta.metaHoras) * 100));
    document.getElementById('kpi-hours').textContent = `${hoursRounded}h`;
    document.getElementById('kpi-hours-bar').style.width = `${hoursPct}%`;
    document.getElementById('kpi-hours-sub').textContent = `${hoursPct}% da meta (${DATA.meta.metaHoras}h até a prova)`;

    if (stats.accuracyPct === null) {
      document.getElementById('kpi-accuracy').textContent = '—';
      document.getElementById('kpi-accuracy-bar').style.width = '0%';
      document.getElementById('kpi-accuracy-sub').textContent = 'Lance questões no Edital Verticalizado';
    } else {
      document.getElementById('kpi-accuracy').textContent = `${stats.accuracyPct}%`;
      document.getElementById('kpi-accuracy-bar').style.width = `${stats.accuracyPct}%`;
      document.getElementById('kpi-accuracy-sub').textContent = `${stats.qCorrectTotal}/${stats.qDoneTotal} acertos · Meta: ≥ 75%`;
    }

    // Today / Focus Day
    const focus = findFocusDay();
    const isExactToday = focus.id === getTodayISO();
    document.getElementById('today-card-title').textContent = isExactToday
      ? `Hoje · ${focus.dateLabel} (${focus.weekLabel})`
      : `Próximo Dia de Estudo · ${focus.dateLabel} (${focus.weekLabel})`;
    document.getElementById('today-card-sub').textContent = focus.milestone
      ? `Marco do dia: ${focus.milestone}`
      : 'Regra 25m teoria + 25m questões + 5m Caderno de Erros por bloco';

    const todayContainer = document.getElementById('today-blocks-container');
    todayContainer.innerHTML = focus.blocks.map(b => {
      const checked = Boolean(state.blocks[b.id]);
      return `
        <label class="study-block ${checked ? 'done' : ''}">
          <input type="checkbox" data-block-id="${b.id}" ${checked ? 'checked' : ''} />
          <div>
            <div class="block-meta">
              <span class="block-tag">${escapeHTML(b.tag)}</span>
              <span class="badge badge-info">55 min</span>
            </div>
            <div class="block-text">${escapeHTML(b.text)}</div>
          </div>
        </label>
      `;
    }).join('');

    // Subject progress
    const subjList = document.getElementById('subject-progress-list');
    subjList.innerHTML = DATA.subjects.map(s => {
      const st = stats.bySubject[s.id];
      const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
      const acc = st.qDone > 0 ? `${Math.round((st.qCorrect / st.qDone) * 100)}% acertos (${st.qCorrect}/${st.qDone})` : 'sem questões lançadas';
      return `
        <div class="subject-row">
          <div class="subject-row-top">
            <strong>${escapeHTML(s.name)}</strong>
            <span class="mono" style="font-size:12.5px;">${st.done}/${st.total} (${pct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%; background:${s.color};"></div>
          </div>
          <div class="card-subtitle">${s.questions} questões na prova · ${acc}</div>
        </div>
      `;
    }).join('');

    // Milestones
    const msList = document.getElementById('milestones-list');
    msList.innerHTML = DATA.milestones.map(m => {
      const done = Boolean(state.milestones[m.id]);
      return `
        <label class="milestone-item ${done ? 'done' : ''}">
          <input type="checkbox" data-ms-id="${m.id}" ${done ? 'checked' : ''} />
          <div>
            <div class="ms-date">${escapeHTML(m.date)}</div>
            <div class="ms-title">${escapeHTML(m.title)}</div>
            <div class="ms-desc">${escapeHTML(m.desc)}</div>
          </div>
        </label>
      `;
    }).join('');
  }

  // Render Cronograma
  function renderCronograma() {
    if (!state.selectedWeek) {
      state.selectedWeek = getCurrentWeekId();
    }

    const pillsEl = document.getElementById('week-pills');
    pillsEl.innerHTML = DATA.weeks.map(w => {
      const totalB = w.days.reduce((acc, d) => acc + d.blocks.length, 0);
      const doneB = w.days.reduce((acc, d) => acc + d.blocks.filter(b => state.blocks[b.id]).length, 0);
      const active = w.id === state.selectedWeek;
      return `
        <button class="week-pill ${active ? 'active' : ''}" data-week-id="${w.id}">
          ${w.id} (${doneB}/${totalB})
        </button>
      `;
    }).join('');

    const week = DATA.weeks.find(w => w.id === state.selectedWeek) || DATA.weeks[0];
    const totalB = week.days.reduce((acc, d) => acc + d.blocks.length, 0);
    const doneB = week.days.reduce((acc, d) => acc + d.blocks.filter(b => state.blocks[b.id]).length, 0);
    const pct = totalB ? Math.round((doneB / totalB) * 100) : 0;

    document.getElementById('week-summary-bar').innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
        <div>
          <strong>${escapeHTML(week.label)} — ${escapeHTML(week.title)}</strong>
          <span class="card-subtitle"> · ${escapeHTML(week.range)} · Meta: ${week.targetHours}h</span>
        </div>
        <span class="badge ${pct === 100 ? 'badge-ok' : 'badge-info'}">${doneB}/${totalB} blocos (${pct}%)</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    `;

    const onlyPending = document.getElementById('filter-only-pending-days').checked;
    const today = getTodayISO();
    const daysToShow = onlyPending
      ? week.days.filter(d => d.blocks.some(b => !state.blocks[b.id]))
      : week.days;

    const container = document.getElementById('schedule-days-container');
    if (daysToShow.length === 0) {
      container.innerHTML = `<div class="card"><div class="card-title">🎉 Todos os blocos desta semana foram concluídos!</div></div>`;
      return;
    }

    container.innerHTML = daysToShow.map(d => {
      const isToday = d.id === today;
      const customMin = state.dayMinutes[d.id] !== undefined ? state.dayMinutes[d.id] : '';
      return `
        <div class="day-card ${isToday ? 'is-today' : ''}">
          <div class="day-card-header">
            <div class="day-title">
              <span>${escapeHTML(d.dateLabel)}</span>
              ${isToday ? '<span class="badge badge-ok">HOJE</span>' : ''}
              ${d.milestone ? `<span class="badge badge-p2">📌 ${escapeHTML(d.milestone)}</span>` : ''}
            </div>
            <div class="day-hours">
              <label for="min-${d.id}">Minutos reais:</label>
              <input type="number" min="0" max="600" step="5" id="min-${d.id}"
                class="input input-sm" data-day-minutes="${d.id}"
                value="${escapeHTML(String(customMin))}" placeholder="${d.defaultMinutes}" />
            </div>
          </div>
          ${d.blocks.map(b => {
            const checked = Boolean(state.blocks[b.id]);
            return `
              <label class="study-block ${checked ? 'done' : ''}">
                <input type="checkbox" data-block-id="${b.id}" ${checked ? 'checked' : ''} />
                <div>
                  <div class="block-meta">
                    <span class="block-tag">${escapeHTML(b.tag)}</span>
                  </div>
                  <div class="block-text">${escapeHTML(b.text)}</div>
                </div>
              </label>
            `;
          }).join('')}
        </div>
      `;
    }).join('');
  }

  // Render Edital Verticalizado
  function renderEdital() {
    const subj = document.getElementById('edital-filter-subject').value;
    const prio = document.getElementById('edital-filter-priority').value;
    const status = document.getElementById('edital-filter-status').value;
    const query = document.getElementById('edital-search').value.trim().toLowerCase();

    const filtered = DATA.topics.filter(t => {
      if (subj !== 'all' && t.subject !== subj) return false;
      if (prio !== 'all' && t.priority !== prio) return false;
      const ts = getTopicState(t.id);
      const completed = isTopicCompleted(ts);
      if (status === 'pending' && completed) return false;
      if (status === 'done' && !completed) return false;
      if (query && !(`${t.title} ${t.group}`.toLowerCase().includes(query))) return false;
      return true;
    });

    document.getElementById('edital-count-badge').textContent = `${filtered.length} de ${DATA.topics.length} tópicos`;

    const tbody = document.getElementById('edital-tbody');
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" class="center" style="padding:24px; color:var(--text-muted);">Nenhum tópico encontrado com esses filtros.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(t => {
      const ts = getTopicState(t.id);
      const done = Number(ts.done) || 0;
      const correct = Math.min(done, Number(ts.correct) || 0);
      let pctHtml = '<span class="pct-pill pct-empty">—</span>';
      if (done > 0) {
        const pct = Math.round((correct / done) * 100);
        const cls = pct >= 75 ? 'pct-high' : pct >= 60 ? 'pct-mid' : 'pct-low';
        pctHtml = `<span class="pct-pill ${cls}">${pct}%</span>`;
      }
      const pCls = t.priority === 'P1' ? 'badge-p1' : t.priority === 'P2' ? 'badge-p2' : 'badge-p3';
      return `
        <tr>
          <td><span class="badge ${pCls}">${t.priority}</span></td>
          <td>
            <div style="font-size:11.5px; color:var(--text-muted); font-weight:600;">${escapeHTML(t.group)}</div>
            <div>${escapeHTML(t.title)}</div>
          </td>
          <td class="center check-cell"><input type="checkbox" data-topic-check="${t.id}" data-field="teoria" ${ts.teoria ? 'checked' : ''} /></td>
          <td class="center check-cell"><input type="checkbox" data-topic-check="${t.id}" data-field="questoes" ${ts.questoes ? 'checked' : ''} /></td>
          <td class="center check-cell"><input type="checkbox" data-topic-check="${t.id}" data-field="revisao" ${ts.revisao ? 'checked' : ''} /></td>
          <td class="center"><input type="number" min="0" max="999" class="input input-sm" data-topic-num="${t.id}" data-field="done" value="${done || ''}" placeholder="0" /></td>
          <td class="center"><input type="number" min="0" max="999" class="input input-sm" data-topic-num="${t.id}" data-field="correct" value="${correct || ''}" placeholder="0" /></td>
          <td class="center">${pctHtml}</td>
        </tr>
      `;
    }).join('');
  }

  // Render Simulados & Chart
  function calcSimulado(sim) {
    const fields = sim.hasCG ? ['pt', 'rlm', 'cg', 'esp'] : ['pt', 'rlm', 'esp'];
    const filled = fields.every(f => sim[f] !== '' && sim[f] !== null && sim[f] !== undefined);
    if (!filled) return { filled: false };
    const vals = fields.map(f => Math.max(0, Math.min(10, Number(sim[f]) || 0)));
    const total = vals.reduce((a, b) => a + b, 0);
    const maxTotal = fields.length * 10;
    const pct = Math.round((total / maxTotal) * 100);
    const hasZero = vals.some(v => v === 0);
    const approved = pct >= 50 && !hasZero;
    return { filled: true, total, maxTotal, pct, hasZero, approved };
  }

  function renderSimulados() {
    const tbody = document.getElementById('simulados-tbody');
    tbody.innerHTML = state.simulados.map((sim, idx) => {
      const res = calcSimulado(sim);
      let statusHtml = '<span class="badge badge-info">Pendente</span>';
      if (res.filled) {
        if (res.approved && res.pct >= 75) statusHtml = '<span class="badge badge-ok">Competitivo</span>';
        else if (res.approved) statusHtml = '<span class="badge badge-p2">Aprovado</span>';
        else statusHtml = `<span class="badge badge-p1">${res.hasZero ? 'Zerou matéria' : '< 50%'}</span>`;
      }
      return `
        <tr>
          <td><input class="input" style="width:100%; min-width:170px;" data-sim-idx="${idx}" data-sim-field="name" value="${escapeHTML(sim.name)}" /></td>
          <td><input type="date" class="input" style="padding:6px 8px; font-size:12.5px;" data-sim-idx="${idx}" data-sim-field="date" value="${escapeHTML(sim.date || '')}" /></td>
          <td class="center"><input type="number" min="0" max="10" class="input input-sm" data-sim-idx="${idx}" data-sim-field="pt" value="${sim.pt}" placeholder="—" /></td>
          <td class="center"><input type="number" min="0" max="10" class="input input-sm" data-sim-idx="${idx}" data-sim-field="rlm" value="${sim.rlm}" placeholder="—" /></td>
          <td class="center">${sim.hasCG ? `<input type="number" min="0" max="10" class="input input-sm" data-sim-idx="${idx}" data-sim-field="cg" value="${sim.cg}" placeholder="—" />` : '<span class="pct-empty">N/A</span>'}</td>
          <td class="center"><input type="number" min="0" max="10" class="input input-sm" data-sim-idx="${idx}" data-sim-field="esp" value="${sim.esp}" placeholder="—" /></td>
          <td class="center mono"><strong>${res.filled ? `${res.total}/${res.maxTotal}` : '—'}</strong></td>
          <td class="center mono">${res.filled ? `${res.pct}%` : '—'}</td>
          <td class="center">${statusHtml}</td>
          <td class="center">${idx >= 4 ? `<button class="btn btn-ghost btn-sm" data-sim-del="${idx}" title="Remover">✕</button>` : ''}</td>
        </tr>
      `;
    }).join('');

    renderSimuladoChart();
    renderErrors();
  }

  function renderSimuladoChart() {
    const box = document.getElementById('simulado-chart');
    const points = state.simulados
      .map((s, i) => ({ label: s.name.split(' ')[0] + (i > 0 ? ` ${i}` : ''), res: calcSimulado(s) }))
      .filter(p => p.res.filled);

    if (points.length === 0) {
      box.innerHTML = `<div class="card-subtitle" style="text-align:center;">Preencha as notas do Mini-Diagnóstico ou dos Simulados abaixo para visualizar o gráfico de evolução.</div>`;
      return;
    }

    const W = 480;
    const H = 175;
    const padL = 36;
    const padR = 24;
    const padT = 18;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const yFor = pct => padT + plotH - (pct / 100) * plotH;
    const xFor = i => points.length === 1 ? padL + plotW / 2 : padL + (i / (points.length - 1)) * plotW;

    const polyPoints = points.map((p, i) => `${xFor(i)},${yFor(p.res.pct)}`).join(' ');

    box.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%; max-width:520px; height:auto;" role="img" aria-label="Gráfico de evolução nos simulados">
        <line x1="${padL}" y1="${yFor(75)}" x2="${W - padR}" y2="${yFor(75)}" stroke="#34d399" stroke-dasharray="4 4" stroke-width="1.2" opacity="0.7" />
        <text x="4" y="${yFor(75) + 4}" fill="#34d399" font-size="10" font-family="JetBrains Mono, monospace">75%</text>
        <line x1="${padL}" y1="${yFor(50)}" x2="${W - padR}" y2="${yFor(50)}" stroke="#f87171" stroke-dasharray="4 4" stroke-width="1.2" opacity="0.7" />
        <text x="4" y="${yFor(50) + 4}" fill="#f87171" font-size="10" font-family="JetBrains Mono, monospace">50%</text>
        <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="currentColor" opacity="0.2" />
        ${points.length > 1 ? `<polyline fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${polyPoints}" />` : ''}
        ${points.map((p, i) => {
          const cx = xFor(i);
          const cy = yFor(p.res.pct);
          return `
            <circle cx="${cx}" cy="${cy}" r="5" fill="#38bdf8" stroke="#0b1020" stroke-width="2" />
            <text x="${cx}" y="${cy - 10}" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">${p.res.pct}%</text>
            <text x="${cx}" y="${H - 8}" text-anchor="middle" fill="#94a3b8" font-size="10.5">${escapeHTML(p.label)}</text>
          `;
        }).join('')}
      </svg>
    `;
  }

  // Render Error Notebook
  function renderErrors() {
    const subj = document.getElementById('error-filter-subject').value;
    const onlyUnrev = document.getElementById('error-filter-unreviewed').checked;

    const list = state.errors.filter(e => {
      if (subj !== 'all' && e.subject !== subj) return false;
      if (onlyUnrev && e.reviewed) return false;
      return true;
    });

    const container = document.getElementById('errors-list');
    if (list.length === 0) {
      container.innerHTML = `<div class="card-subtitle" style="padding:12px 0;">Nenhum erro registrado com esse filtro.</div>`;
      return;
    }

    const subjMap = { pt: 'Português', rlm: 'RLM', cg: 'Gerais', esp: 'Específicos' };
    container.innerHTML = list.map(e => `
      <div class="error-item ${e.reviewed ? 'reviewed' : ''}">
        <label class="error-left">
          <input type="checkbox" data-err-toggle="${e.id}" ${e.reviewed ? 'checked' : ''} />
          <div>
            <div class="block-meta">
              <span class="badge badge-info">${subjMap[e.subject] || e.subject}</span>
              <strong>${escapeHTML(e.topic)}</strong>
              <span class="card-subtitle">${escapeHTML(e.date || '')}</span>
            </div>
            <div class="error-note">${escapeHTML(e.note)}</div>
          </div>
        </label>
        <button class="btn btn-ghost btn-sm" data-err-del="${e.id}" title="Excluir anotação">✕</button>
      </div>
    `).join('');
  }

  // Render Guide (Titles & Exam Checklist)
  function renderGuide() {
    document.getElementById('title-esp').value = String(state.titles.esp || 0);
    document.getElementById('title-mes').value = String(state.titles.mes || 0);
    document.getElementById('title-doc').value = String(state.titles.doc || 0);

    const espPts = Math.min(1, (Number(state.titles.esp) || 0) * 0.5);
    const mesPts = Number(state.titles.mes) ? 1.0 : 0;
    const docPts = Number(state.titles.doc) ? 2.0 : 0;
    const total = Math.min(4.0, espPts + mesPts + docPts);
    document.getElementById('titles-total').textContent = `${total.toFixed(1).replace('.', ',')} / 4,0 pts`;

    const ckEl = document.getElementById('exam-checklist');
    ckEl.innerHTML = DATA.examChecklist.map(item => {
      const done = Boolean(state.examChecklist[item.id]);
      return `
        <label class="milestone-item ${done ? 'done' : ''}">
          <input type="checkbox" data-exam-ck="${item.id}" ${done ? 'checked' : ''} />
          <span class="ms-title" style="font-weight:500;">${escapeHTML(item.text)}</span>
        </label>
      `;
    }).join('');
  }

  // Tabs
  function switchTab(tabId) {
    state.activeTab = tabId;
    saveState();
    document.querySelectorAll('.tab-btn').forEach(btn => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.toggle('active', p.id === `tab-${tabId}`);
    });
    renderAll();
  }

  function renderAll() {
    renderDashboard();
    renderCronograma();
    renderEdital();
    renderSimulados();
    renderGuide();
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Study Timer (55 min / 25 min / 10 min / 5 min)
  let timerDuration = 55 * 60;
  let timerRemaining = timerDuration;
  let timerInterval = null;

  function renderTimerDisplay() {
    const m = Math.floor(timerRemaining / 60);
    const s = timerRemaining % 60;
    document.getElementById('timer-display').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    document.getElementById('btn-timer-toggle').textContent = timerInterval ? '⏸ Pausar' : '▶ Iniciar';
  }

  function beepTimer() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 660;
      gain.gain.value = 0.12;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 450);
    } catch { /* ignore */ }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    renderTimerDisplay();
  }

  function toggleTimer() {
    if (timerInterval) {
      stopTimer();
      return;
    }
    timerInterval = setInterval(() => {
      if (timerRemaining > 0) {
        timerRemaining -= 1;
        renderTimerDisplay();
      } else {
        stopTimer();
        beepTimer();
        showToast('⏰ Tempo concluído! Registre seu progresso.');
      }
    }, 1000);
    renderTimerDisplay();
  }

  // Event bindings
  document.addEventListener('click', e => {
    const tabBtn = e.target.closest('.tab-btn');
    if (tabBtn) {
      switchTab(tabBtn.dataset.tab);
      return;
    }

    const weekBtn = e.target.closest('.week-pill');
    if (weekBtn) {
      state.selectedWeek = weekBtn.dataset.weekId;
      saveState();
      renderCronograma();
      return;
    }

    const simDel = e.target.closest('[data-sim-del]');
    if (simDel) {
      const idx = Number(simDel.dataset.simDel);
      state.simulados.splice(idx, 1);
      saveState();
      renderSimulados();
      showToast('Simulado removido.');
      return;
    }

    const errDel = e.target.closest('[data-err-del]');
    if (errDel) {
      state.errors = state.errors.filter(x => x.id !== errDel.dataset.errDel);
      saveState();
      renderErrors();
      return;
    }

    const presetBtn = e.target.closest('[data-preset]');
    if (presetBtn) {
      stopTimer();
      timerDuration = Number(presetBtn.dataset.preset) * 60;
      timerRemaining = timerDuration;
      document.getElementById('timer-phase-label').textContent = presetBtn.dataset.label;
      renderTimerDisplay();
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;

    if (t.dataset.blockId) {
      state.blocks[t.dataset.blockId] = t.checked;
      saveState();
      renderDashboard();
      renderCronograma();
      return;
    }

    if (t.dataset.msId) {
      state.milestones[t.dataset.msId] = t.checked;
      saveState();
      renderDashboard();
      return;
    }

    if (t.dataset.dayMinutes) {
      state.dayMinutes[t.dataset.dayMinutes] = t.value === '' ? '' : Math.max(0, Number(t.value));
      saveState();
      renderDashboard();
      return;
    }

    if (t.dataset.topicCheck) {
      const id = t.dataset.topicCheck;
      const ts = getTopicState(id);
      ts[t.dataset.field] = t.checked;
      state.topics[id] = ts;
      saveState();
      renderDashboard();
      return;
    }

    if (t.dataset.topicNum) {
      const id = t.dataset.topicNum;
      const ts = getTopicState(id);
      const val = Math.max(0, Number(t.value) || 0);
      ts[t.dataset.field] = val;
      if (ts.correct > ts.done) ts.done = ts.correct;
      state.topics[id] = ts;
      saveState();
      renderDashboard();
      renderEdital();
      return;
    }

    if (t.dataset.simIdx !== undefined) {
      const idx = Number(t.dataset.simIdx);
      const field = t.dataset.simField;
      if (['pt', 'rlm', 'cg', 'esp'].includes(field)) {
        state.simulados[idx][field] = t.value === '' ? '' : Math.max(0, Math.min(10, Number(t.value)));
      } else {
        state.simulados[idx][field] = t.value;
      }
      saveState();
      renderSimulados();
      return;
    }

    if (t.dataset.errToggle) {
      const err = state.errors.find(x => x.id === t.dataset.errToggle);
      if (err) {
        err.reviewed = t.checked;
        saveState();
        renderErrors();
      }
      return;
    }

    if (t.dataset.examCk) {
      state.examChecklist[t.dataset.examCk] = t.checked;
      saveState();
      renderGuide();
      return;
    }

    if (['title-esp', 'title-mes', 'title-doc'].includes(t.id)) {
      state.titles = {
        esp: Number(document.getElementById('title-esp').value) || 0,
        mes: Number(document.getElementById('title-mes').value) || 0,
        doc: Number(document.getElementById('title-doc').value) || 0
      };
      saveState();
      renderGuide();
      return;
    }

    if (t.id === 'filter-only-pending-days') {
      renderCronograma();
      return;
    }

    if (['edital-filter-subject', 'edital-filter-priority', 'edital-filter-status'].includes(t.id)) {
      renderEdital();
      return;
    }

    if (['error-filter-subject', 'error-filter-unreviewed'].includes(t.id)) {
      renderErrors();
    }
  });

  document.getElementById('edital-search').addEventListener('input', renderEdital);

  document.getElementById('btn-jump-current-week').addEventListener('click', () => {
    state.selectedWeek = getCurrentWeekId();
    saveState();
    renderCronograma();
  });

  document.getElementById('btn-add-simulado').addEventListener('click', () => {
    const n = state.simulados.length;
    state.simulados.push({
      id: `sim-extra-${Date.now()}`,
      name: `Simulado Extra ${n}`,
      date: getTodayISO(),
      maxPerSubject: 10,
      hasCG: true,
      pt: '', rlm: '', cg: '', esp: '', minutes: ''
    });
    saveState();
    renderSimulados();
    showToast('Novo simulado adicionado!');
  });

  document.getElementById('error-form').addEventListener('submit', e => {
    e.preventDefault();
    const subject = document.getElementById('error-subject').value;
    const topic = document.getElementById('error-topic').value.trim();
    const note = document.getElementById('error-note').value.trim();
    if (!topic || !note) return;
    const today = new Date().toLocaleDateString('pt-BR');
    state.errors.unshift({
      id: `err-${Date.now()}`,
      subject,
      topic,
      note,
      date: today,
      reviewed: false
    });
    saveState();
    document.getElementById('error-topic').value = '';
    document.getElementById('error-note').value = '';
    renderErrors();
    showToast('Erro salvo no Caderno de Erros.');
  });

  // Topbar actions
  document.getElementById('btn-theme').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
    applyTheme();
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-santa-teresa-ti-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON exportado!');
  });

  document.getElementById('input-import').addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (!imported || typeof imported !== 'object') throw new Error('Formato inválido');
        state = Object.assign(defaultState(), imported);
        saveState();
        applyTheme();
        renderAll();
        showToast('Backup restaurado com sucesso!');
      } catch {
        showToast('Erro: arquivo JSON inválido.');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (!confirm('Tem certeza que deseja zerar todo o seu progresso salvo neste navegador?')) return;
    state = defaultState();
    saveState();
    applyTheme();
    switchTab('dashboard');
    showToast('Progresso reiniciado.');
  });

  // Timer modal controls
  const modal = document.getElementById('timer-modal');
  const openTimer = () => modal.classList.add('open');
  const closeTimer = () => modal.classList.remove('open');

  document.getElementById('btn-open-timer').addEventListener('click', openTimer);
  document.getElementById('btn-today-timer').addEventListener('click', openTimer);
  document.getElementById('btn-close-timer').addEventListener('click', closeTimer);
  modal.addEventListener('click', e => { if (e.target === modal) closeTimer(); });
  document.getElementById('btn-timer-toggle').addEventListener('click', toggleTimer);
  document.getElementById('btn-timer-reset').addEventListener('click', () => {
    stopTimer();
    timerRemaining = timerDuration;
    renderTimerDisplay();
  });

  // Cloud Auth UI & Firebase Setup Modal
  const fbModal = document.getElementById('fb-modal');
  const openFbModal = () => fbModal && fbModal.classList.add('open');
  const closeFbModal = () => fbModal && fbModal.classList.remove('open');

  function parseFirebaseConfigInput(rawText) {
    const trimmed = rawText.trim();
    if (!trimmed) return null;
    try {
      return JSON.parse(trimmed);
    } catch {
      const match = trimmed.match(/\{[\s\S]*\}/);
      if (!match) return null;
      const jsonLike = match[0]
        .replace(/(['"])?([a-zA-Z0-9_]+)(['"])?\s*:/g, '"$2":')
        .replace(/'/g, '"')
        .replace(/,\s*}/g, '}');
      return JSON.parse(jsonLike);
    }
  }

  function renderAuthArea(status, detail, user) {
    const area = document.getElementById('auth-area');
    if (!area) return;

    if (user) {
      const firstName = (user.displayName || user.email || 'Usuário').split(' ')[0];
      const dotClass = status === 'synced' ? 'synced' : (status === 'saving' || status === 'syncing') ? 'saving' : status === 'error' ? 'error' : '';
      const label = status === 'synced' ? 'Sincronizado' : (status === 'saving' || status === 'syncing') ? 'Salvando...' : status === 'error' ? 'Erro sync' : 'Online';
      area.innerHTML = `
        <span class="auth-chip" title="${escapeHTML(detail || user.email || '')}">
          ${user.photoURL ? `<img class="auth-avatar" src="${escapeHTML(user.photoURL)}" alt="" referrerpolicy="no-referrer" />` : ''}
          <span>${escapeHTML(firstName)}</span>
          <span class="sync-dot ${dotClass}"></span>
          <span style="font-size:11.5px; color:var(--text-muted);">${label}</span>
        </span>
        <button class="btn btn-sm" id="btn-google-logout" title="Desconectar conta Google">Sair</button>
      `;
      const logoutBtn = document.getElementById('btn-google-logout');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
          if (window.CLOUD_SYNC) {
            await window.CLOUD_SYNC.logout();
            showToast('Desconectado. Modo local ativo.');
          }
        });
      }
      return;
    }

    area.innerHTML = `<button class="btn btn-primary" id="btn-google-login" title="Entrar com Google para sincronizar automaticamente entre PC e celular">☁ Entrar com Google</button>`;
    const loginBtn = document.getElementById('btn-google-login');
    if (loginBtn) {
      loginBtn.addEventListener('click', async () => {
        if (!window.CLOUD_SYNC) {
          showToast('Abra via GitHub Pages ou servidor HTTP local para usar Login Google.');
          return;
        }
        if (!window.CLOUD_SYNC.isConfigured()) {
          openFbModal();
          return;
        }
        const res = await window.CLOUD_SYNC.loginWithGoogle();
        if (!res.ok) {
          if (res.reason === 'unconfigured') openFbModal();
          else if (res.reason !== 'auth/popup-closed-by-user') {
            showToast(`Não foi possível entrar (${res.reason}).`);
          }
        }
      });
    }
  }

  window.addEventListener('cloud-sync-status', e => {
    const { status, detail, user } = e.detail || {};
    renderAuthArea(status, detail, user);
  });

  const btnOpenFb = document.getElementById('btn-open-fb-setup');
  const btnCloseFb = document.getElementById('btn-close-fb');
  const btnFbSave = document.getElementById('btn-fb-save');
  const btnFbClear = document.getElementById('btn-fb-clear');

  if (btnOpenFb) btnOpenFb.addEventListener('click', openFbModal);
  if (btnCloseFb) btnCloseFb.addEventListener('click', closeFbModal);
  if (fbModal) fbModal.addEventListener('click', e => { if (e.target === fbModal) closeFbModal(); });
  if (btnFbSave) {
    btnFbSave.addEventListener('click', () => {
      try {
        const cfg = parseFirebaseConfigInput(document.getElementById('fb-config-input').value);
        if (!cfg || !cfg.apiKey || !cfg.authDomain || !cfg.projectId) {
          showToast('Cole um firebaseConfig válido com apiKey, authDomain e projectId.');
          return;
        }
        if (window.CLOUD_SYNC) window.CLOUD_SYNC.saveRuntimeConfig(cfg);
      } catch {
        showToast('Formato inválido. Copie o bloco { apiKey: ... } do Firebase Console.');
      }
    });
  }
  if (btnFbClear) {
    btnFbClear.addEventListener('click', () => {
      if (window.CLOUD_SYNC) window.CLOUD_SYNC.clearRuntimeConfig();
    });
  }

  // Init
  applyTheme();
  renderAuthArea('signed-out', '', null);
  updateCountdown();
  setInterval(updateCountdown, 30000);
  renderTimerDisplay();
  switchTab(state.activeTab || 'dashboard');
})();
