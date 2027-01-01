// Adapted from the Repair study. The failure viewer has a single persistent topology.
function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function categorizeTerms(terms) {
    const routeMaps = [], prefixLists = [], communityLists = [];
    for (const raw of (terms || [])) {
        const t = raw.trim();
        if (!t) continue;
        if (/^(BLOCK_|\w+_(IN|OUT)_(FROM|TO)_\w+)/i.test(t)) routeMaps.push(t);
        else if (/(_comm|^\d{5,6}$)/i.test(t)) communityLists.push(t);
        else prefixLists.push(t);
    }
    return { routeMaps, prefixLists, communityLists };
}

function highlightSyntaxOutsideSpans(htmlLine, cat) {
    const placeholders = [];
    let s = htmlLine.replace(/<span\b[^>]*>[\s\S]*?<\/span>/g, (m) => {
        const key = `__PH_${placeholders.length}__`;
        placeholders.push(m);
        return key;
    });

    const applyTerms = (list, cls) => {
        for (const term of list) {
            const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            s = s.replace(new RegExp(`\\b${esc}\\b`, 'g'), `<span class="${cls}">${term}</span>`);
        }
    };
    applyTerms(cat.routeMaps, 'highlight-route-map');
    applyTerms(cat.prefixLists, 'highlight-prefix-list');
    applyTerms(cat.communityLists, 'highlight-community-list');

    s = s.replace(/<span\b[^>]*>[\s\S]*?<\/span>/g, (m) => {
        const key = `__PH_${placeholders.length}__`;
        placeholders.push(m);
        return key;
    });

    s = s
        .replace(/\b(local-preference|bgp|remote-as)(\s+)(\d+)\b/g, '$1$2<span class="highlight-number">$3</span>')
        .replace(/\bseq(\s+)(\d+)\b/g, 'seq$1<span class="highlight-number">$2</span>')
        .replace(/\b(ge|le|eq)(\s+)(\d+)\b/g, '$1$2<span class="highlight-number">$3</span>')
        .replace(/\b(\d+\.\d+\.\d+\.\d+)\/(\d+)\b/g, '<span class="highlight-number">$1</span>/<span class="highlight-number">$2</span>')
        .replace(/\b(\d+):(\d+)\b/g, '<span class="highlight-number">$1</span>:<span class="highlight-number">$2</span>')
        .replace(/\b(permit|deny)(\s+)(\d+)\b/g, '$1$2<span class="highlight-number">$3</span>');

    for (let i = placeholders.length - 1; i >= 0; i--) {
        s = s.replace(`__PH_${i}__`, placeholders[i]);
    }
    return s;
}

function renderDiffOption(rawDiff, task) {
    const cat = categorizeTerms(task.highlights);
    return rawDiff.split('\n').map((rawLine) => {
        const trimmed = rawLine.trim();
        if (/^<br\s*\/?>$/i.test(trimmed)) return `<div class="diff-line diff-spacer"><br></div>`;
        const refMatch = trimmed.match(/^@@\s+(\w+)\s+Configuration\s+(\d+(?:,\d+)*)\s+@@$/);
        if (refMatch) {
            const router = refMatch[1];
            const lr = refMatch[2];
            return `<div class="diff-line diff-context">  <button type="button" class="config-reference" data-router="${router}" data-lines="${lr}">@@ ${router} Configuration ${lr} @@</button></div>`;
        }
        let cls = 'diff-line diff-context';
        if (trimmed.startsWith('-')) cls = 'diff-line diff-removed';
        else if (trimmed.startsWith('+')) cls = 'diff-line diff-added';
        return `<div class="${cls}">${highlightSyntaxOutsideSpans(escapeHtml(rawLine), cat)}</div>`;
    }).join('');
}

const PANEL_ICONS = {
    network: '<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/></svg>',
    target: '<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
    code: '<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"/></svg>',
    patch: '<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 12 3 3 5-6"/></svg>'
};

function highlightDevice(topoSvg, hostRouter) {
    topoSvg.querySelectorAll('.topo-node').forEach(el => {
        const selected = el.dataset.node === hostRouter;
        el.classList.toggle('node-host-selected', selected);
        el.setAttribute('aria-pressed', selected);
    });
}
