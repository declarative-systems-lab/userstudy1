"""Build the illustrative single-prefix exercise. Run with Python 3.10+."""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
PREFIX = '10.1.0.0/24'
TAG = '100:1'
# ASN, role, fixed SVG coordinates
NODES = {
    'R1': (100, 'core', 199, 32), 'R2': (200, 'core', 372, 32),
    'R3': (300, 'core', 199, 131), 'R4': (400, 'core', 372, 131),
    'ISP1': (500, 'provider', 47, 32), 'ISP2': (600, 'provider', 47, 131),
    'C1': (700, 'customer', 524, 131),
}
INTERNAL = [('R1', 'R2'), ('R1', 'R3'), ('R2', 'R3'), ('R2', 'R4'), ('R3', 'R4')]
LINKS = INTERNAL + [('ISP1', 'R1'), ('ISP2', 'R3'), ('R4', 'C1')]
SCENARIOS = {'normal': None, **{'-'.join(pair): pair for pair in INTERNAL}}
# Import policies are indexed by the direction of the advertisement.
LP = {('R1', 'R2'): 150, ('R1', 'R3'): 160, ('ISP2', 'R3'): 120, ('R2', 'R4'): 110}
MARK = ('ISP1', 'R1')
# One outbound policy can be bound to several peers on the same router.
EXPORT_POLICIES = {
    'BLOCK_TO_ISP1': [('R1', 'ISP1')],
    'BLOCK_TO_ISP2': [('R3', 'ISP2')],
    'BLOCK_TO_CORE': [('R4', 'R2'), ('R4', 'R3')],
}
BLOCKS = {edge: policy for policy, edges in EXPORT_POLICIES.items() for edge in edges}
# Explain the tie breaks underlying the nontrivial one-field constraints.
REASONS = {
    ('R1', 'R2'): 'When R1–R3 fails, R2 sees equal-length paths from R1 and R3. A tie favors R1 by neighbor AS.',
    ('R1', 'R3'): 'R3 supplies the ISP1 path when R1–R2 or R2–R4 fails. A tie at R3 favors the shorter ISP2 path.',
    ('ISP2', 'R3'): 'When R1–R2 or R2–R4 fails, the route from R1 must outrank the shorter ISP2 path at R3.',
    ('R2', 'R4'): 'When R1–R3 fails, the ISP2 path from R3 is shorter. R4 needs a higher LP on the route from R2.',
}


def converge(failed, prefs=LP, tag=TAG, blocks=BLOCKS):
    """Sequential best-path iteration. Path is ordered from next hop to source."""
    sources = {r: ([], 100, '') for r, (_, role, *_) in NODES.items() if role == 'provider'}
    best = sources.copy()
    for _ in range(32):
        received = {r: [] for r in NODES}
        blocked = []
        for pair in LINKS:
            if pair == failed:
                continue
            for a, b in (pair, pair[::-1]):
                if a not in best or a == 'C1':
                    continue
                path, _, community = best[a]
                if b in path:  # AS-loop suppression
                    continue
                if (a, b) in blocks:
                    blocked.append([a, b])
                    continue
                if (a, b) == MARK:
                    community = tag
                received[b].append(([a, *path], prefs.get((a, b), 100), community))
        selected = sources.copy()
        for router, choices in received.items():
            if choices and router not in sources:
                choices.sort(key=lambda c: (-c[1], len(c[0]), NODES[c[0][0]][0]))
                selected[router] = choices[0]
        for router in NODES:
            if best.get(router) != selected.get(router):
                if router in selected:
                    best[router] = selected[router]
                else:
                    best.pop(router)
                break
        else:
            return received, blocked
    raise RuntimeError(f'No convergence for {failed}, {prefs}')


def snapshot(failed):
    received, blocked = converge(failed)
    rows = []
    for router, routes in received.items():
        if NODES[router][1] == 'provider':
            routes = [([], 100, ''), *routes]
        for i, (path, lp, community) in enumerate(routes):
            rows.append(dict(router=router, prefix=PREFIX, path=path, lp=lp, community=community,
                             best=i == 0, asPath=' '.join(str(NODES[n][0]) for n in path)))
    return dict(failed=failed, rows=rows, filtered=blocked)


def preserves(failed, **kwargs):
    routes, _ = converge(failed, **kwargs)
    customer = routes['C1']
    return bool(customer and customer[0][0][-1] == 'ISP1' and customer[0][2] == TAG
                and not routes['ISP2'])


def lp_constraint(edge, failed):
    # With one varied LP, comparisons can only change at another import LP on that device.
    thresholds = {100} | {lp for (src, dst), lp in LP.items() if dst == edge[1] and src != edge[0]}
    cuts = sorted({0} | thresholds | {t + 1 for t in thresholds})
    ranges = []
    for start, stop in zip(cuts, cuts[1:] + [2**32]):
        if preserves(failed, prefs=LP | {edge: start}):
            if ranges and ranges[-1][1] == start:
                ranges[-1][1] = stop
            else:
                ranges.append([start, stop])
    def describe(lo, hi):
        if hi == 2**32:
            return f'LP ≥ {lo}' if lo else 'Any LP'
        return f'LP ≤ {hi-1}' if not lo else f'{lo} ≤ LP ≤ {hi-1}'
    return ' or '.join(describe(*r) for r in ranges)


def annotations(edges, line, command, value):
    edge = edges[0]
    def constraint(failed):
        if edge == MARK:
            return f'Community = {TAG}'
        if edge in BLOCKS:
            return 'Any action' if preserves(failed, blocks=BLOCKS.keys() - set(edges)) else 'Action = deny'
        return lp_constraint(edge, failed)

    values = {key: constraint(failed) for key, failed in SCENARIOS.items()}
    if edge in BLOCKS:
        explanation = {
            'BLOCK_TO_ISP1': 'R1 learns this prefix from ISP1. AS-loop suppression already prevents its return.',
            'BLOCK_TO_ISP2': 'R3 must block exports when its selected path comes from ISP1.',
            'BLOCK_TO_CORE': 'R4 advertises to C1 but does not relay routes between its two upstream peers.',
        }[BLOCKS[edge]]
        default = 'permit'
    elif edge == MARK:
        explanation = 'R1 tags the route from ISP1. The community travels with it to C1.'
        default = 'no tag'
    else:
        explanation = REASONS[edge]
        default = 'LP 100'
    # Field constraints vary one value. Line constraints also consider omission.
    def line_rule(key, rule):
        if edge in BLOCKS:
            # A removed map with no remaining clauses is outside the exercise domain.
            return rule.replace('Action = deny', 'Block export').replace('Any action', 'Permit or deny')
        if edge == MARK:
            keep = False
        else:
            keep = preserves(SCENARIOS[key], prefs=LP | {edge: 100})
        return f'{rule} or omit' if keep else f'Required · {rule}'
    result = []
    for level, token in [('line', command), ('field', value)]:
        rules = values if level == 'field' else {k: line_rule(k, v) for k, v in values.items()}
        # Each policy in this exercise has at most one distinct nontrivial constraint.
        active = {rule for rule in rules.values() if not rule.startswith(('Any ', 'Permit or deny'))}
        assert len(active) <= 1
        result.append(dict(level=level, line=line, token=token, edges=edges, explanation=explanation,
                           domain='' if level == 'field' or edge in BLOCKS else f'Omitting this statement gives {default}.',
                           rules=rules, aggregate=next(iter(active), rules['normal']),
                           contributing=[key for key, rule in rules.items() if rule in active]))
    return result


def configs():
    routers, subspecs, names, locations = {}, {}, [], {}
    for r, (asn, role, *_) in NODES.items():
        lines = [f'hostname {r}', '!']
        bindings = {}
        subspecs[r] = []
        for edges in ([[MARK]] + [[e] for e in LP] + list(EXPORT_POLICIES.values())):
            edge = edges[0]
            src, dst = edge
            outbound = edge in BLOCKS
            if r != (src if outbound else dst):
                continue
            peer = dst if outbound else src
            direction = 'out' if outbound else 'in'
            name = BLOCKS[edge] if outbound else f'{r}_IN_FROM_{peer}'
            names.append(name)
            for source, target in edges:
                neighbor = target if outbound else source
                bindings.setdefault(neighbor, []).append(f' neighbor {neighbor} route-map {name} {direction}')
            if outbound:
                command, value = f'route-map {name}', 'deny'
                lines.append(f'{command} {value} 10')
            else:
                command, value = ('set community', TAG) if edge == MARK else ('set local-preference', str(LP[edge]))
                lines.extend([f'route-map {name} permit 10', f' {command} {value}'])
            locations[edge] = len(lines)
            subspecs[r].extend(annotations(edges, len(lines), command, value))
            lines.append('!')
        lines.append(f'router bgp {asn}')
        if role == 'provider':
            lines.append(f' network {PREFIX}')
        for pair in LINKS:
            if r in pair:
                peer = next(n for n in pair if n != r)
                lines.append(f' neighbor {peer} remote-as {NODES[peer][0]}')
                lines.extend(bindings.get(peer, []))
                lines.append(f' neighbor {peer} send-community')
        routers[r] = dict(asn=asn, role=role, x=NODES[r][2], y=NODES[r][3], config=lines)
    patches = []
    for edge, new in [(('R1', 'R2'), 90), (('R1', 'R3'), 140), (('R2', 'R4'), 95), (('ISP2', 'R3'), 135)]:
        r, line = edge[1], locations[edge]
        context, old = routers[r]['config'][line-2:line]
        patches.append(f'@@ {r} Configuration {line-1},{line} @@\n  {context}\n- {old}\n+  set local-preference {new}')
    return routers, subspecs, names, patches


def write(filename, variable, data):
    (HERE / filename).write_text('// Generated by build.py\nwindow.' + variable + ' = ' +
                                 json.dumps(data, ensure_ascii=False, indent=2) + ';\n')


if __name__ == '__main__':
    assert all(preserves(failure) for failure in SCENARIOS.values())
    routers, subspecs, highlights, patches = configs()
    write('question.js', 'question', dict(
        title='Simple Question 1', status='Illustrative data · simplified BGP model pending independent validation',
        devices=routers, links=LINKS, viewBox='0 0 571 163', highlights=highlights, patches=patches,
        scenarios={key: snapshot(pair) for key, pair in SCENARIOS.items()},
        requirements=[
            ['C1', f'Learn {PREFIX} via ISP1 with community {TAG}.'],
            ['ISP2', f'Never receive {PREFIX} from the core.'],
        ],
        notes=[
            f'ISP1 and ISP2 originate {PREFIX} without communities. Each link is an eBGP session. Only one internal link can fail at a time.',
            'Routers prefer higher local preference (LP), then shorter AS paths, then lower neighbor AS numbers. LP defaults to 100 and stays local.',
            'Routers export only their best route, subject to AS-loop checks and outbound policies. Communities propagate with routes. Configurations use neighbor names in place of IP addresses.',
        ]))
    write('subspecs.js', 'subspecs', subspecs)
