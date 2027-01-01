'use strict';
const $ = selector => document.querySelector(selector);
const params = new URLSearchParams(location.search);
const questionId = params.get('question') || 'simple';
const locked = ['without', 'with'].includes(params.get('condition'));
const state = { withSpecs: params.get('condition') !== 'without', scenario: 'overview',
    device: '', pinned: null, trace: null, patch: null };
const inspector = $('#inspector');
const config = $('.config-content');
const labels = { overview: 'Overview', normal: 'No Link Failure' };

function loadFile(name) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `questions/${questionId}/${name}.js`;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
    });
}

function icon(type) {
    const path = {
        overview: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
        normal: 'M5 12l5 5 9-10',
        failed: 'M7 7l10 10M17 7 7 17',
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true" class="${type}" width="16" height="16"
        fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
        <path d="${path[type]}"/></svg>`;
}

function renderLegend() {
    const arrow = (tone, label) => `<span><svg class="link-active-${tone}" width="24" height="12"
        viewBox="0 0 42 16" aria-hidden="true" fill="none" stroke="var(--route-color)" stroke-width="3.5"
        stroke-linecap="round" stroke-linejoin="round"><path class="topo-link-active" d="M2 8H39"/>
        <path d="${tone === 'policy' ? 'M25 2L32 8L25 14 M39 1V15' : 'M32 2L39 8L32 14'}"/></svg>${label}</span>`;
    $('#link-legend').innerHTML = arrow('blue', 'Advertised') + arrow('policy', 'Filtered') +
        `<span>${icon('failed')}Failed link</span>`;
}

function renderConditions() {
    $('#conditions').innerHTML = ['Without Subspecs', 'With Subspecs'].map((label, i) => {
        const active = state.withSpecs === Boolean(i);
        if (locked) return active ? `<span class="progress-text">${label}</span>` : '';
        return `<button class="condition-btn ${active ? 'active' : ''}" aria-pressed="${active}"
            data-condition="${i}">${label}</button>`;
    }).join('');
}

function annotationAt(index) {
    return state.withSpecs && index != null ? window.subspecs[state.device][index] : null;
}

function updateNetwork() {
    renderNetwork(question, state.scenario, state.device, state.trace, annotationAt(state.pinned));
}

function setScenario(id) {
    state.scenario = id;
    state.trace = null;
    $('#scenarios').querySelectorAll('button').forEach(b => {
        b.setAttribute('aria-pressed', b.dataset.scenario === id);
    });
    $('.routes').scrollTop = 0;
    if (state.pinned !== null) showInspector(state.pinned, true);
    else {
        inspector.hidden = true;
        updateNetwork();
    }
}

function renderConfiguration() {
    const task = question;
    const cat = categorizeTerms(task.highlights);
    const legend = (type, label) => `<span class="legend-item"><span class="legend-color ${type}"></span>${label}</span>`;
    $('.legend-items').innerHTML = legend('route-map', 'route-maps') +
        (cat.prefixLists.length ? legend('prefix-list', 'prefix-lists') : '') +
        (cat.communityLists.length ? legend('community-list', 'community-lists') : '') +
        (state.withSpecs ? legend('line-level', 'line-level subspecs') + legend('config-level', 'field-level subspecs') +
            '<span class="hint">Hover to preview · Click to pin</span>' : '');
    const entries = state.withSpecs ? window.subspecs[state.device] : [];
    const highlight = text => highlightSyntaxOutsideSpans(escapeHtml(text), cat);
    // Verification-style command and value anchors, kept out of the control DOM.
    function lineHTML(text, number) {
        let cursor = 0, html = '';
        entries.forEach((entry, index) => {
            if (entry.line !== number) return;
            const start = text.indexOf(entry.token, cursor);
            if (start < 0) throw Error('Invalid annotation on line ' + number);
            html += highlight(text.slice(cursor, start)) +
                `<button class="config-field ${entry.level}-level" data-index="${index}"
                    aria-label="${entry.level} subspec for ${escapeHtml(entry.token)}" aria-pressed="false"
                    >${escapeHtml(entry.token)}</button>`;
            cursor = start + entry.token.length;
        });
        return html + highlight(text.slice(cursor));
    }
    config.setAttribute('aria-label', state.device + ' configuration');
    config.innerHTML = task.devices[state.device].config.map((text, i) =>
        `<span class="config-line" data-line="${i+1}"><span class="config-line-number">${String(i+1).padStart(2)}</span>  ${lineHTML(text, i+1)}</span>`
    ).join('');
    $('.config-router-tabs').querySelectorAll('button').forEach(btn => {
        const selected = btn.dataset.router === state.device;
        btn.classList.toggle('expanded', selected);
        btn.setAttribute('aria-pressed', selected);
    });
    markPatch();
}

function markPatch() {
    document.querySelectorAll('.option-item').forEach(item => {
        item.classList.toggle('option-preview-active', item === state.patch?.closest('.option-item'));
    });
    if (!state.patch) return;
    const [first, last = first] = state.patch.dataset.lines.split(',').map(Number);
    config.querySelectorAll('.config-line').forEach(line => {
        line.classList.toggle('location', +line.dataset.line >= first && +line.dataset.line <= last);
    });
}

const scrollPositions = new Map();
function openDevice(name, patch = null) {
    scrollPositions.set(state.device, [config.scrollLeft, config.scrollTop]);
    clearInspector();
    state.device = name;
    state.trace = null;
    state.patch = patch;
    renderConfiguration();
    config.scrollTo(...(scrollPositions.get(name) || [0, 0]));
    if (patch) {
        const first = patch.dataset.lines.split(',')[0];
        const target = config.querySelector(`[data-line="${first}"]`);
        config.scrollTo(0, target.offsetTop - config.clientHeight / 3);
    }
    updateNetwork();
    const row = $('#rib tr[data-router="' + CSS.escape(name) + '"].best:not(.removed)');
    if (row) {
        const table = $('.routes');
        const bounds = row.getBoundingClientRect();
        const area = table.getBoundingClientRect();
        if (bounds.top < area.top + $('#rib thead').offsetHeight || bounds.bottom > area.bottom) {
            table.scrollTop += bounds.top - area.top - area.height / 2;
        }
    }
    if (matchMedia('(max-width: 980px)').matches) $('.panel-config').scrollIntoView();
}

function clearInspector() {
    state.pinned = null;
    inspector.hidden = true;
    inspector.replaceChildren();
    config.querySelectorAll('.config-field-pinned').forEach(el => {
        el.classList.remove('config-field-pinned');
        el.setAttribute('aria-pressed', 'false');
    });
}

function showInspector(index, pin) {
    const item = annotationAt(index);
    const anchor = config.querySelector(`[data-index="${index}"]`);
    const global = state.scenario === 'overview';
    if (pin) {
        clearInspector();
        state.trace = null;
        state.pinned = index;
        anchor.classList.add('config-field-pinned');
        anchor.setAttribute('aria-pressed', 'true');
        updateNetwork();
    }
    const rule = global ? item.aggregate : item.rules[state.scenario];
    const title = global ? 'Global Subspec' : labels[state.scenario] + ' · Subspec';
    const scenarios = Object.entries(item.rules).map(([key, constraint]) =>
        `<button data-scenario="${key}"><span>${labels[key]}</span><code>${escapeHtml(constraint)}</code></button>`
    ).join('');
    inspector.className = pin ? 'pinned' : '';
    const scenario = question.scenarios[state.scenario];
    const edges = item.edges || [item.edge];
    let explanation = item.explanation;
    if (scenario) {
        const best = scenario.rows.find(r => r.router === state.device && r.best);
        if (edges.every(([src, dst]) => scenario.failed?.includes(src) && scenario.failed.includes(dst))) {
            const [src, dst] = edges[0];
            explanation = `The ${src}–${dst} link is down. This policy receives no route.`;
        } else if (best) {
            const path = [best.router, ...best.path].reverse().join(' → ');
            const filtered = scenario.filtered.filter(([a, b]) =>
                edges.some(([src, dst]) => a === src && b === dst)).map(([, dst]) => dst);
            const reason = item.contributing.includes(state.scenario)
                ? item.explanation : 'This scenario adds no restriction on the selected ' + item.level + '.';
            explanation = `Selected path · ${path} (LP ${best.lp}). ${filtered.length ? 'Export blocked toward ' + filtered.join(', ') + '.' : reason}`;
        }
    }
    inspector.innerHTML = `<div class="tip-title">${title}
        ${pin ? `<button aria-label="Close subspec" id="close">${icon('failed')}</button>` : ''}</div>
        <div class="tip-meta">${state.device} · Line ${item.line} · ${item.level === 'field' ? 'Field' : 'Line'} constraint</div>
        <code class="formula">${escapeHtml(rule)}</code>
        <p>${escapeHtml(explanation)} ${escapeHtml(item.domain)}</p>
        ${!pin ? '<div class="tip-meta">Click to pin and trace routes</div>' : global
            ? `<div class="contributions"><strong>Intersection of scenario constraints</strong>${scenarios}</div>`
            : '<button class="back" data-scenario="overview">View Global Subspec</button>'}`;
    inspector.hidden = false;
    const rect = anchor.getBoundingClientRect();
    const panel = $('.panel-config').getBoundingClientRect();
    const left = Math.max(rect.right + 18, panel.right - inspector.offsetWidth - 18);
    const top = pin ? panel.top + 50 : rect.top - 35;
    positionInspector(pin && moved ? moved : { left, top });
}

let moved = null;
function positionInspector({left, top}) {
    inspector.style.left = Math.max(8, Math.min(left, innerWidth - inspector.offsetWidth - 10)) + 'px';
    inspector.style.top = Math.max(8, Math.min(top, innerHeight - inspector.offsetHeight - 10)) + 'px';
}

function enableDragging() {
    inspector.onpointerdown = e => {
        if (!e.target.matches('.tip-title')) return;
        const dx = e.clientX - inspector.offsetLeft;
        const dy = e.clientY - inspector.offsetTop;
        inspector.setPointerCapture(e.pointerId);
        inspector.onpointermove = event => {
            moved = {left: event.clientX - dx, top: event.clientY - dy};
            positionInspector(moved);
        };
        inspector.onlostpointercapture = () => { inspector.onpointermove = null; };
    };
}

function updateCount() {
    $('#count').textContent = document.querySelectorAll('.option-item input:checked').length + ' selected';
}

function downloadAnswers() {
    const choices = Array.from(document.querySelectorAll('.option-item input:checked'), el => Number(el.value));
    const data = { question: questionId, condition: state.withSpecs ? 'with' : 'without', choices };
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    link.download = `${questionId}-answers.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function listen() {
    $('#conditions').onclick = async e => {
        const button = e.target.closest('button');
        if (!button || button.getAttribute('aria-pressed') === 'true') return;
        if (!window.subspecs) await loadFile('subspecs');
        clearInspector();
        state.withSpecs = button.dataset.condition === '1';
        if (!state.withSpecs) delete window.subspecs;
        renderConditions();
        renderConfiguration();
        updateNetwork();
    };
    $('#scenarios').onclick = e => {
        const btn = e.target.closest('button');
        if (btn) setScenario(btn.dataset.scenario);
    };
    $('.config-router-tabs').onclick = e => {
        const btn = e.target.closest('button');
        if (btn) openDevice(btn.dataset.router);
    };
    $('#topology').onclick = e => {
        const node = e.target.closest('[data-node]');
        if (node) openDevice(node.dataset.node);
    };
    $('#rib').onclick = e => {
        const row = e.target.closest('tr[data-route]');
        if (!row) return;
        clearInspector();
        state.trace = state.trace === row.dataset.route ? null : row.dataset.route;
        updateNetwork();
        $('#rib [aria-selected=true]')?.scrollIntoView({block: 'nearest'});
    };
    $('#reset-trace').onclick = () => { state.trace = null; updateNetwork(); };
    config.onmouseover = e => {
        const field = e.target.closest('.config-field');
        if (field && state.pinned === null) showInspector(field.dataset.index, false);
    };
    config.onmouseout = e => {
        if (state.pinned === null && e.target.closest('.config-field')) inspector.hidden = true;
    };
    config.onclick = e => {
        const field = e.target.closest('.config-field');
        if (!field) return;
        if (field.dataset.index === state.pinned) {
            clearInspector();
            updateNetwork();
        } else showInspector(field.dataset.index, true);
    };
    inspector.onclick = e => {
        const btn = e.target.closest('button');
        if (btn?.dataset.scenario) setScenario(btn.dataset.scenario);
        else if (btn) { clearInspector(); updateNetwork(); }
    };
    window.onresize = () => {
        if (state.pinned !== null) showInspector(state.pinned, true);
    };
    document.onkeydown = e => {
        if (e.key === 'Escape') {
            clearInspector();
            state.trace = null;
            updateNetwork();
        }
        if (['Enter', ' '].includes(e.key) && e.target.matches('[data-node], tr[data-route]')) {
            e.preventDefault();
            e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        }
    };
    $('.question-options').onclick = e => {
        const ref = e.target.closest('.config-reference');
        if (ref) openDevice(ref.dataset.router, ref);
        else if (!e.target.matches('input')) e.target.closest('.option-item')?.querySelector('input').click();
    };
    $('.question-options').onchange = updateCount;
    $('#download').onclick = downloadAnswers;
}

async function start() {
    if (!/^[a-z0-9_-]+$/i.test(questionId)) throw Error('Invalid question id');
    await loadFile('question');
    if (state.withSpecs) await loadFile('subspecs');
    document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', PANEL_ICONS[el.dataset.icon]));
    $('#title').textContent = question.title;
    $('#status').textContent = question.status;
    $('#requirements').innerHTML = question.requirements.map(([key, text]) =>
        `<tr><td class="spec-prop-pfxs">${escapeHtml(key)}</td><td class="spec-prop-desc">${escapeHtml(text)}</td></tr>`
    ).join('');
    $('#notes').innerHTML = question.notes.map(note => `<p>${escapeHtml(note)}</p>`).join('');
    for (const [key, scenario] of Object.entries(question.scenarios)) {
        if (scenario.failed) labels[key] = scenario.failed.join('–');
    }
    $('#scenarios').innerHTML = Object.entries(labels).map(([id, label]) =>
        `<button data-scenario="${id}">${icon(question.scenarios[id]?.failed ? 'failed' : id)}${label}</button>`
    ).join('');
    const devices = Object.keys(question.devices);
    state.device = devices[0];
    $('.config-router-tabs').innerHTML = devices.map(name =>
        `<button class="config-router-tab" data-router="${name}">${name}</button>`).join('');
    $('.question-options').innerHTML = question.patches.map((diff, i) =>
        `<div class="option-item">
            <input type="checkbox" value="${i+1}" aria-label="Select change ${i+1}">
            <div class="option-content-wrapper"><div class="option-diff-content">${renderDiffOption(diff, question)}</div></div>
        </div>`).join('');
    enableDragging();
    renderLegend();
    renderConditions();
    renderConfiguration();
    setScenario('overview');
    updateCount();
    listen();
}

start().catch(error => {
    console.error(error);
    $('main').textContent = 'Unable to load this exercise. Check the question name and its data files.';
});
