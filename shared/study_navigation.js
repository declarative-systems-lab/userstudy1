// Shared navigation for the study and the original question workspace.
window.StudyNavigation = (() => {
  const topics = Object.fromEntries(Object.values(window.StudyQuestions).map(q => [q.id, q.topic]));
  const base = new URL('../', document.currentScript.src);
  const studyUrl = id => 'q2_guard.html?q=' + id;
  const previewUrl = id => 'q2_guard.html?view=guard&q=' + id;
  function mount({ study, active, formal = false, onColumnsChange, closeTip }) {
    const layout = document.getElementById('studyLayout');
    const nav = document.getElementById('questionNav');
    const mode = document.getElementById('toggleQuestions');
    const columns = mode.cloneNode(true);
    document.querySelector('header').prepend(mode);
    mode.removeAttribute('aria-controls');
    mode.removeAttribute('aria-expanded');
    mode.title = formal ? 'Open question workspace' : 'Return to Q1–Q3';
    mode.setAttribute('aria-label', mode.title);
    let current = '1';
    try { current = sessionStorage.getItem('speclens.currentQuestion') || current; } catch {}
    if (Object.hasOwn(topics, active)) current = active;
    if (!Object.hasOwn(topics, current)) current = '1';
    try { sessionStorage.setItem('speclens.currentQuestion', current); } catch {}
    mode.addEventListener('click', () => {
      location.href = new URL(formal ? previewUrl(current) : studyUrl(current), base);
    });
    if (formal) return;

    layout.classList.add('question-workspace');
    columns.id = 'toggleColumns';
    columns.removeAttribute('aria-expanded');
    columns.setAttribute('aria-controls', layout.id);
    columns.querySelector('path').setAttribute('d','M7.5 3v14M12.5 3v14');
    document.querySelector('.sidebar-heading').append(columns);
    const desktop = matchMedia('(min-width:1160px)');
    let three = false;
    try { three = sessionStorage.getItem('speclens.workspace.columns') === '3'; } catch {}
    function updateColumns() {
      const enabled = desktop.matches && three;
      layout.classList.toggle('columns-view', enabled);
      columns.setAttribute('aria-pressed', String(enabled));
      columns.title = enabled ? 'Use two columns' : 'Use three columns';
      columns.setAttribute('aria-label', columns.title);
      onColumnsChange?.();
    }
    columns.addEventListener('click', () => {
      closeTip();
      three = !three;
      try { sessionStorage.setItem('speclens.workspace.columns', three ? '3' : '2'); } catch {}
      updateColumns();
    });
    desktop.addEventListener('change', updateColumns);
    updateColumns();

    function add(id, href, label, title) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.textContent = label;
      const description = document.createElement('b');
      description.textContent = title;
      tab.append(description);
      if (id === active) {
        tab.className = 'active';
        tab.setAttribute('aria-current', 'page');
      } else tab.dataset.href = href;
      nav.append(tab);
    }
    for (const [id, title] of Object.entries(topics)) add(id, previewUrl(id), 'Q' + id, title);
    const separator = document.createElement('span');
    separator.className = 'candidate-label';
    separator.textContent = 'Candidates';
    nav.append(separator);
    add('guard','q2_guard.html?view=guard','Q2_Guard_V2','Route protection');
    add('switch','switch.html','switch','Path Switching');
    add('switch2','switch2.html','switch 2','Multi-device switching');
    for (const id of study.visibleCases || ['q3','q4']) {
      if (['q1','q2','q2_trafficflow'].includes(id)) continue;
      if (id === 'q3') add('q3_f1','index.html#q3_f1','Q3_F1','F1 Reachability & Link Load');
      const item = study.cases[id];
      add(id,'index.html#' + id,id === 'q3' ? 'Q3_F1F2' : 'Question ' + item.number,item.title);
    }
  }
  return { topics, mount };
})();
