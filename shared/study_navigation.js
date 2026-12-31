// Shared navigation for the study and the original question workspace.
window.StudyNavigation = (() => {
  const topics = {
    '0': 'Configuration comprehension',
    ...Object.fromEntries(Object.values(window.StudyQuestions || {}).map(q => [q.id, q.topic])),
    '3': 'No-Transit + P1 Reach (k ≤ 1)',
  };
  const dcTopics = {
    'dc-0': 'Configuration comprehension',
    'dc-1': 'Double-Link Failure · Scenario 1',
    'dc-2': 'Global Fault Tolerance',
    'dc-3': 'No-Transit + P1 Reach (k ≤ 1)',
  };
  const base = new URL('../', document.currentScript.src);
  const studyUrl = id => id === '3' ? 'transit_p.html?formal=1' : id === 'dc-3' ? 'transit_p.html?formal=1&set=dc' : id.startsWith('dc-') ? 'q_dc_k1.html?q=' + id.slice(3) : 'q2_guard.html?q=' + id;
  const previewUrl = id => id === '3' ? 'transit_p.html' : id === 'dc-3' ? 'transit_p.html?set=dc' : id.startsWith('dc-') ? 'q_dc_k1.html?view=guard&q=' + id.slice(3) : 'q2_guard.html?view=guard&q=' + id;
  function mount({ study, active, formal = false, onColumnsChange, closeTip }) {
    const layout = document.getElementById('studyLayout');
    const nav = document.getElementById('questionNav');
    const mode = document.getElementById('toggleQuestions');
    const columns = mode.cloneNode(true);
    document.querySelector('header').prepend(mode);
    mode.removeAttribute('aria-controls');
    mode.removeAttribute('aria-expanded');
    const allFormal = { ...topics, ...dcTopics };
    mode.title = formal ? 'Open question workspace' : (String(active).startsWith('dc-') ? 'Return to Q-0–Q-3' : 'Return to Q0–Q3');
    mode.setAttribute('aria-label', mode.title);
    let current = '0';
    try { current = sessionStorage.getItem('speclens.currentQuestion') || current; } catch {}
    if (Object.hasOwn(allFormal, active)) current = active;
    if (!Object.hasOwn(allFormal, current)) current = '0';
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
    for (const [id, title] of Object.entries(dcTopics)) add(id, previewUrl(id), 'Q-' + id.slice(3), title);
    const separator = document.createElement('span');
    separator.className = 'candidate-label';
    separator.textContent = 'Candidates';
    nav.append(separator);
    add('guard','q2_guard.html?view=guard','Q2_Guard_V2','Route protection');
    add('new1','new1.html','New 1','DC1 Route Protection (k ≤ 1)');
    add('new2','new2.html','New 2','DC1 Route Protection (k ≤ 2)');
    add('dc_hard_k1','dc_hard_k1.html','DC Hard (k≤1)','Multi-Hop DC1 Protection (k ≤ 1)');
    add('switch','switch.html','switch','Path Switching');
    add('switch2','switch2.html','switch 2','Multi-device switching');
    add('no_transit','no_transit.html','Q_No Transit','No-Transit (k ≤ 1)');
    add('no_transit2','no_transit2.html','Q No Transit 2','No-Transit + P1 Reach (k ≤ 1, Trimmed)');
    for (const id of study.visibleCases || ['q3','q4']) {
      if (['q1','q2','q2_trafficflow'].includes(id)) continue;
      if (id === 'q3') add('q3_f1','index.html#q3_f1','Q3_F1','F1 Reachability & Link Load');
      const item = study.cases[id];
      add(id,'index.html#' + id,id === 'q3' ? 'Q3_F1F2' : 'Question ' + item.number,item.title);
    }
  }
  return { topics, mount };
})();
