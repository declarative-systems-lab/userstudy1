// The data contains converged paths ordered from next hop to origin.
// A change of origin AS is a withdrawal and a new advertisement.
function routeKey(row) {
    return [row.router, row.prefix, row.path[0], row.path.at(-1)].join(':');
}

function compareRoutes(snapshot, baseline) {
    const previous = new Map(baseline.rows.map(row => [routeKey(row), row]));
    const rows = snapshot.rows.map(row => {
        const key = routeKey(row);
        const old = previous.get(key);
        previous.delete(key);
        const changed = old && ['best', 'lp', 'asPath', 'community'].filter(k => old[k] !== row[k]);
        return { ...row, old, changed, delta: !old ? 'Added' : changed.length ? 'Changed' : '' };
    });
    return [...rows, ...Array.from(previous.values(), row => ({ ...row, delta: 'Removed' }))];
}

// Keep route positions stable across failures. Sort the complete comparison,
// including withdrawals, in the same device order as the configuration tabs.
function orderRoutes(rows, devices) {
    const rank = new Map(Object.keys(devices).map((name, i) => [name, i]));
    const natural = new Intl.Collator('en', { numeric: true });
    const hop = row => rank.get(row.path[0]) ?? -1;
    return rows.sort((a, b) =>
        rank.get(a.router) - rank.get(b.router) ||
        natural.compare(a.prefix, b.prefix) ||
        hop(a) - hop(b) ||
        Number(b.delta === 'Removed') - Number(a.delta === 'Removed') ||
        natural.compare(a.asPath, b.asPath) ||
        b.lp - a.lp ||
        natural.compare(a.community, b.community)
    );
}

function routeEdges(row) {
    const devices = [row.router, ...row.path];
    return row.path.map((hop, i) => hop + ':' + devices[i]);
}

function drawNode([name, { x, y, role, asn }]) {
    const radius = role === 'core' ? 12 : 6;
    return `<g class="topo-node ${role}" data-node="${name}" transform="translate(${x},${y})"
        role="button" tabindex="0" aria-label="Open ${name} configuration">
        <rect class="topo-node-halo" x="-41" y="-24" width="82" height="48" rx="${radius + 4}"
              fill="none" stroke="none" stroke-width="1.65" stroke-dasharray="4 3"/>
        <rect class="topo-node-body" x="-37" y="-20" width="74" height="40" rx="${radius}"/>
        <text y="-3">${name}</text><text class="asn" y="12">AS ${asn}</text>
    </g>`;
}

// A session has a single centerline. Each end describes traffic toward that peer.
// For unlike states, split the stroke color at the midpoint without moving the line.
function drawLink([a, b], directions, failed, task, active, index) {
    const { devices, links } = task;
    const start = devices[a], end = devices[b];
    const dx = end.x - start.x, dy = end.y - start.y;
    const angle = Math.atan2(dy, dx) * 180 / Math.PI;
    const length = Math.hypot(dx, dy);
    const half = length / 2;
    const edge = a + ':' + b;
    // Separate crossing diagonals and keep their failure marks off the intersection.
    const mx = start.x + dx / 2, my = start.y + dy / 2;
    const crossing = links.findIndex(([u, v], i) => i !== index &&
        devices[u].x + devices[v].x === 2 * mx && devices[u].y + devices[v].y === 2 * my);
    const bridge = crossing >= 0 && crossing < index ? '<circle r="6" fill="white"/>' : '';
    const transform = `translate(${mx},${my}) rotate(${angle})`;
    const line = `M${-half} 0 H${half}`;
    if (failed?.includes(a) && failed.includes(b)) {
        return `<g transform="${transform}" fill="none">
            ${bridge}
            <title>Failed link ${a}–${b}</title>
            <path class="topo-link-base" data-edge="${edge}" d="${line}" stroke="#ce313c" stroke-dasharray="5 4"/>
            <g transform="translate(${crossing < 0 ? 0 : half * 0.3},0) rotate(${-angle})"><circle r="10" fill="white"/>
                <path class="failure" d="M-5 -5 5 5 M5 -5 -5 5" stroke="#ce313c" stroke-width="3" stroke-linecap="round"/>
            </g>
        </g>`;
    }

    const keys = [b + ':' + a, edge];
    const ends = keys.map(key => {
        const info = directions.get(key);
        if (!info) return null;
        const dim = active.size && !active.has(key);
        return { key, ...info, classes: `link-active-${info.tone}${dim ? ' dim' : ''}` };
    });
    const [left, right] = ends;
    const gradient = `edge-${index}`;
    const colors = [left || right, right || left].map(end => end?.classes || 'inactive');
    // Position the chevrons inside the visible span between the router rectangles.
    const inset = Math.min(37 * length / Math.abs(dx), 20 * length / Math.abs(dy));
    const offset = (half - inset) * 0.62;
    const markers = ends.map((end, side) => {
        if (!end) return '';
        return `<g class="topo-link-dir ${end.classes}" data-dir="${end.key}"
                transform="rotate(${side ? 0 : 180}) translate(${offset},0)">
            <title>${end.key.replace(':', ' → ')} · ${end.label}</title>
            <path d="M-5 -5 1 0 -5 5${end.tone === 'policy' ? ' M5 -6 V6' : ''}"/>
        </g>`;
    }).join('');
    return `<g transform="${transform}" fill="none">
        ${bridge}
        <linearGradient id="${gradient}" gradientUnits="userSpaceOnUse" x1="${-half}" x2="${half}">
            <stop offset="50%" class="${colors[0]}"/>
            <stop offset="50%" class="${colors[1]}"/>
        </linearGradient>
        <path class="topo-link-base" data-edge="${edge}" d="${line}" stroke="url(#${gradient})"/>
        ${markers}
    </g>`;
}

function renderNetwork(task, scenario, device, trace, annotation) {
    const baseline = task.scenarios.normal;
    const snapshot = task.scenarios[scenario] || baseline;
    const rows = orderRoutes(compareRoutes(snapshot, baseline), task.devices);
    const svg = document.querySelector('#topology');
    const directions = new Map();
    const tones = { Added: 'green', Removed: 'red', Changed: 'changed', '': 'blue' };
    for (const row of rows) {
        const key = routeEdges(row)[0];
        if (!key || row.delta === 'Removed' && directions.has(key)) continue;
        directions.set(key, { tone: tones[row.delta], label: row.delta || 'Advertised' });
    }
    for (const edge of snapshot.filtered) {
        directions.set(edge.join(':'), { tone: 'policy', label: 'Filtered by policy' });
    }
    const selected = rows.find(row => routeKey(row) === trace);
    const related = new Set();
    const active = new Set();
    if (selected) {
        routeEdges(selected).forEach(key => {
            active.add(key);
            if (selected.delta === 'Removed' && directions.get(key)?.tone === 'green') {
                directions.set(key, { tone: 'red', label: 'Removed' });
            }
        });
        for (const row of rows) {
            if (row.prefix !== selected.prefix) continue;
            const source = selected.path.at(-1) || selected.router;
            if (!row.path.length && row.router === source) related.add(row);
            if (active.has(routeEdges(row)[0]) && row.path.at(-1) === source) related.add(row);
            if (!selected.path.length && row.path.at(-1) === source) {
                related.add(row);
                routeEdges(row).forEach(key => active.add(key));
            }
        }
    } else if (annotation) {
        const edges = (annotation.edges || [annotation.edge]).map(pair => pair.join(':'));
        edges.forEach(edge => active.add(edge));
        for (const row of rows) {
            if (row.delta === 'Removed') continue;
            if (routeEdges(row).some(key => edges.includes(key)) || row.router === device) {
                related.add(row);
                routeEdges(row).forEach(key => active.add(key));
            }
        }
    }

    svg.setAttribute('viewBox', task.viewBox);
    svg.innerHTML = task.links.map((link, i) => drawLink(link, directions, snapshot.failed, task, active, i)).join('') +
        Object.entries(task.devices).map(drawNode).join('');
    highlightDevice(svg, device);
    document.querySelector('#reset-trace').hidden = !selected;
    document.querySelector('.rib-bar').hidden = !selected && !snapshot.failed;
    document.querySelector('#rib-legend').innerHTML = selected
        ? escapeHtml([selected.router, ...selected.path].reverse().join(' → '))
        : snapshot.failed
        ? 'vs. normal <span class="added">Added</span><span class="removed">Removed</span><span class="changed">Changed</span>'
        : 'Original routes';
    const body = document.querySelector('#rib tbody');
    body.innerHTML = rows.map((row, index) => {
        const status = row.delta === 'Removed' ? 'Removed' : row.best ? 'Best' : 'Alt';
        const path = [row.router, ...row.path].reverse().join(' → ');
        const change = row.changed?.map(k => `${k} was ${row.old[k] ?? '—'}`).join(', ');
        const cells = [row.router, row.prefix, row.path[0] || 'Local', row.lp, row.asPath || '—', row.community || '—', status];
        const classes = [row.delta.toLowerCase(), related.has(row) ? 'related' : '', row.best ? 'best' : ''];
        if (rows[index + 1]?.router !== row.router) classes.push('device-end');
        return `<tr tabindex="0" class="${classes.join(' ')}" data-router="${row.router}" data-route="${routeKey(row)}"
            title="${escapeHtml([path, row.delta, change].filter(Boolean).join(' · '))}"
            aria-selected="${selected === row}">${cells.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`;
    }).join('');
}
