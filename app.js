(() => {
  const STATE = {
    lang: localStorage.getItem('cs2027_lang') || 'en',
    tab: 'learn',
    subtab: 'ports',
    selectedModule: 'all',
    search: '',
    cheatSearch: '',
    activeLessonId: null,
    completed: JSON.parse(localStorage.getItem('cs2027_completed') || '[]'),
    quizModule: 'all',
    quizQuestions: [],
    quizAnswers: {}
  };

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return APP_DATA.ui[STATE.lang][key] || key;
  }

  function saveCompleted() {
    localStorage.setItem('cs2027_completed', JSON.stringify(STATE.completed));
  }

  function updateUI() {
    document.documentElement.lang = STATE.lang;
    $('appTitle').textContent = t('appTitle');
    $('appSubtitle').textContent = t('appSubtitle');
    $('langFlag').textContent = t('langFlag');
    $('langLabel').textContent = t('langLabel');

    $('tabLearn').textContent = t('tabLearn');
    $('tabCheats').textContent = t('tabCheats');
    $('tabPractice').textContent = t('tabPractice');

    $('progressLabel').textContent = t('progressLabel');
    $('searchInput').placeholder = t('searchPlaceholder');
    $('backToLessonsBtn').textContent = t('backBtn');

    $('cheatSearchInput').placeholder = t('cheatSearchPlaceholder');
    $('subPorts').textContent = t('subPorts');
    $('subCommands').textContent = t('subCommands');

    $('quizTitle').textContent = t('quizTitle');
    $('quizDesc').textContent = t('quizDesc');
    $('startQuizBtn').textContent = t('startQuizBtn');

    renderProgress();
    populateModuleSelects();
    renderModules();
    if (STATE.activeLessonId) renderLessonDetail(STATE.activeLessonId);
    renderCheats();
    renderQuiz();
  }

  function renderProgress() {
    const readyLessons = APP_DATA.lessons.filter(l => l.ready);
    const doneReady = readyLessons.filter(l => STATE.completed.includes(l.id)).length;
    const total = APP_DATA.lessons.length;
    $('progressStats').textContent = `${doneReady} / ${readyLessons.length} (${total} total)`;
    const pct = readyLessons.length ? Math.round((doneReady / readyLessons.length) * 100) : 0;
    $('progressFill').style.width = `${pct}%`;
  }

  function populateModuleSelects() {
    const modSel = $('moduleFilter');
    const quizSel = $('quizModuleSelect');
    const prevMod = STATE.selectedModule;
    const prevQuiz = STATE.quizModule;

    modSel.innerHTML = `<option value="all">${t('allModules')}</option>` +
      APP_DATA.modules.map(m => `<option value="${m.id}">${m[STATE.lang]}</option>`).join('');
    modSel.value = prevMod;

    const qModIds = [...new Set(APP_DATA.questions.map(q => q.moduleId))];
    quizSel.innerHTML = `<option value="all">${t('quizAll')}</option>` +
      APP_DATA.modules
        .filter(m => qModIds.includes(m.id))
        .map(m => `<option value="${m.id}">${m[STATE.lang]}</option>`).join('');
    quizSel.value = prevQuiz;
  }

  function renderModules() {
    const container = $('modulesContainer');
    const q = STATE.search.trim().toLowerCase();

    const html = APP_DATA.modules.map(mod => {
      if (STATE.selectedModule !== 'all' && String(mod.id) !== String(STATE.selectedModule)) return '';
      const modLessons = APP_DATA.lessons.filter(l => {
        if (l.moduleId !== mod.id) return false;
        if (!q) return true;
        const loc = l[STATE.lang];
        const blob = (loc.title + ' ' + loc.summary + ' ' + JSON.stringify(loc.sections || [])).toLowerCase();
        return blob.includes(q);
      });
      if (!modLessons.length) return '';

      const itemsHtml = modLessons.map(l => {
        const loc = l[STATE.lang];
        const isDone = STATE.completed.includes(l.id);
        let badge = `<span class="status-pill status-soon">${t('soonBadge')}</span>`;
        if (l.ready) {
          badge = isDone
            ? `<span class="status-pill status-done">${t('doneBadge')}</span>`
            : `<span class="status-pill status-ready">${t('readyBadge')}</span>`;
        }
        return `
          <div class="lesson-item ${l.ready ? '' : 'planned'}" data-id="${l.id}">
            <div style="display:flex;gap:10px;align-items:flex-start;">
              <span class="lesson-num">#${l.id}</span>
              <div class="lesson-meta">
                <h3>${loc.title}</h3>
                <p>${loc.summary}</p>
              </div>
            </div>
            ${badge}
          </div>
        `;
      }).join('');

      return `
        <div class="module-block">
          <div class="module-head">
            <h2>${mod[STATE.lang]}</h2>
            <span class="module-badge">${modLessons.length}</span>
          </div>
          ${itemsHtml}
        </div>
      `;
    }).join('');

    container.innerHTML = html || `<p style="color:var(--muted);padding:12px;">No matching topics found.</p>`;

    container.querySelectorAll('.lesson-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = Number(el.dataset.id);
        const lesson = APP_DATA.lessons.find(x => x.id === id);
        if (!lesson || !lesson.ready) return;
        STATE.activeLessonId = id;
        renderLessonDetail(id);
      });
    });
  }

  function renderLessonDetail(id) {
    const lesson = APP_DATA.lessons.find(x => x.id === id);
    if (!lesson) return;
    const mod = APP_DATA.modules.find(m => m.id === lesson.moduleId);
    const loc = lesson[STATE.lang];
    const isDone = STATE.completed.includes(id);

    const sectionsHtml = (loc.sections || []).map(sec => `
      <div class="detail-section">
        <h3>${sec.heading}</h3>
        ${(sec.paragraphs || []).map(p => `<p>${p}</p>`).join('')}
        ${sec.bullets ? `<ul>${sec.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
        ${sec.code ? `<pre class="code-box">${escapeHtml(sec.code)}</pre>` : ''}
      </div>
    `).join('');

    $('lessonDetailContent').innerHTML = `
      <div class="detail-module">${mod ? mod[STATE.lang] : ''}</div>
      <h2 class="detail-title">#${lesson.id}. ${loc.title}</h2>
      <p class="detail-summary">${loc.summary}</p>
      ${sectionsHtml}
      ${loc.warning ? `<div class="callout callout-warn"><strong>⚠️ ${t('warningLabel')}:</strong> ${loc.warning}</div>` : ''}
      ${loc.tip ? `<div class="callout callout-tip"><strong>💡 ${t('tipLabel')}:</strong> ${loc.tip}</div>` : ''}
      <button id="toggleDoneBtn" class="complete-btn ${isDone ? 'completed' : ''}">
        ${isDone ? t('markedDone') : t('markDone')}
      </button>
    `;

    $('lessonListView').classList.add('hidden');
    $('lessonDetailView').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    $('toggleDoneBtn').addEventListener('click', () => {
      if (STATE.completed.includes(id)) {
        STATE.completed = STATE.completed.filter(x => x !== id);
      } else {
        STATE.completed.push(id);
      }
      saveCompleted();
      renderProgress();
      renderModules();
      renderLessonDetail(id);
    });
  }

  function renderCheats() {
    const q = STATE.cheatSearch.trim().toLowerCase();

    const portsHtml = APP_DATA.ports.filter(p => {
      if (!q) return true;
      const loc = p[STATE.lang];
      return (p.port + ' ' + p.proto + ' ' + p.service + ' ' + loc.desc + ' ' + loc.sec).toLowerCase().includes(q);
    }).map(p => {
      const loc = p[STATE.lang];
      return `
        <div class="ref-card">
          <div class="ref-top">
            <span class="port-badge">Port ${p.port}</span>
            <span class="proto-tag">${p.proto}</span>
          </div>
          <h4>${p.service}</h4>
          <p>${loc.desc}</p>
          <div class="ref-sec"><strong>🛡️ ${t('secNoteLabel')}</strong> ${loc.sec}</div>
        </div>
      `;
    }).join('');
    $('portsContainer').innerHTML = portsHtml;

    const cmdsHtml = APP_DATA.commands.filter(c => {
      if (!q) return true;
      const loc = c[STATE.lang];
      return (c.cmd + ' ' + c.cat + ' ' + loc.desc + ' ' + loc.sec).toLowerCase().includes(q);
    }).map(c => {
      const loc = c[STATE.lang];
      return `
        <div class="ref-card">
          <div class="ref-top">
            <span class="proto-tag">${c.cat}</span>
          </div>
          <pre class="code-box">${escapeHtml(c.cmd)}</pre>
          <p>${loc.desc}</p>
          <div class="ref-sec"><strong>🛡️ ${t('secNoteLabel')}</strong> ${loc.sec}</div>
        </div>
      `;
    }).join('');
    $('commandsContainer').innerHTML = cmdsHtml;
  }

  function startQuizSession() {
    const pool = STATE.quizModule === 'all'
      ? [...APP_DATA.questions]
      : APP_DATA.questions.filter(q => String(q.moduleId) === String(STATE.quizModule));

    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    STATE.quizQuestions = pool.slice(0, 20);
    STATE.quizAnswers = {};
    renderQuiz();
  }

  function renderQuiz() {
    const container = $('quizContainer');
    if (!STATE.quizQuestions.length) {
      startQuizSession();
      return;
    }

    let correctCount = 0;
    Object.entries(STATE.quizAnswers).forEach(([qId, chosen]) => {
      const qObj = STATE.quizQuestions.find(x => String(x.id) === String(qId));
      if (qObj && Number(chosen) === qObj[STATE.lang].ans) correctCount++;
    });

    const answeredCount = Object.keys(STATE.quizAnswers).length;
    const scoreBanner = `
      <div class="progress-card">
        <div class="progress-row">
          <span>${t('scoreLabel')}</span>
          <strong>${correctCount} / ${STATE.quizQuestions.length} (${answeredCount} answered)</strong>
        </div>
      </div>
    `;

    const cardsHtml = STATE.quizQuestions.map((qObj, idx) => {
      const loc = qObj[STATE.lang];
      const chosen = STATE.quizAnswers[qObj.id];
      const hasAnswered = chosen !== undefined;

      const optsHtml = loc.opts.map((optText, optIdx) => {
        let cls = 'q-opt';
        if (hasAnswered) {
          if (optIdx === loc.ans) cls += ' correct';
          else if (optIdx === Number(chosen)) cls += ' wrong';
        }
        return `<button class="${cls}" data-qid="${qObj.id}" data-idx="${optIdx}" ${hasAnswered ? 'disabled' : ''}>${String.fromCharCode(65 + optIdx)}. ${optText}</button>`;
      }).join('');

      return `
        <div class="quiz-q-card">
          <strong>${idx + 1}. ${loc.q}</strong>
          <div>${optsHtml}</div>
          ${hasAnswered ? `<div class="q-exp">💡 ${loc.exp}</div>` : ''}
        </div>
      `;
    }).join('');

    container.innerHTML = scoreBanner + cardsHtml;

    container.querySelectorAll('.q-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.qid;
        const idx = Number(btn.dataset.idx);
        STATE.quizAnswers[qId] = idx;
        renderQuiz();
      });
    });
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Event listeners
  $('langToggle').addEventListener('click', () => {
    STATE.lang = STATE.lang === 'en' ? 'pl' : 'en';
    localStorage.setItem('cs2027_lang', STATE.lang);
    updateUI();
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      STATE.tab = btn.dataset.tab;
      $('viewLearn').classList.toggle('hidden', STATE.tab !== 'learn');
      $('viewCheats').classList.toggle('hidden', STATE.tab !== 'cheats');
      $('viewPractice').classList.toggle('hidden', STATE.tab !== 'practice');
    });
  });

  document.querySelectorAll('.subtab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      STATE.subtab = btn.dataset.sub;
      $('portsContainer').classList.toggle('hidden', STATE.subtab !== 'ports');
      $('commandsContainer').classList.toggle('hidden', STATE.subtab !== 'commands');
    });
  });

  $('searchInput').addEventListener('input', (e) => {
    STATE.search = e.target.value;
    renderModules();
  });

  $('moduleFilter').addEventListener('change', (e) => {
    STATE.selectedModule = e.target.value;
    renderModules();
  });

  $('backToLessonsBtn').addEventListener('click', () => {
    STATE.activeLessonId = null;
    $('lessonDetailView').classList.add('hidden');
    $('lessonListView').classList.remove('hidden');
  });

  $('cheatSearchInput').addEventListener('input', (e) => {
    STATE.cheatSearch = e.target.value;
    renderCheats();
  });

  $('quizModuleSelect').addEventListener('change', (e) => {
    STATE.quizModule = e.target.value;
    startQuizSession();
  });

  $('startQuizBtn').addEventListener('click', () => {
    startQuizSession();
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  updateUI();
})();
