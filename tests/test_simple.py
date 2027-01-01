"""Consistency checks for the example, not an independent BGP implementation."""
import json
import re
import unittest

from questions.simple import build as q


def read_data(filename):
    script = (q.HERE / filename).read_text()
    return json.loads(script.split(' = ', 1)[1].removesuffix(';\n'))


class SimpleTest(unittest.TestCase):
    def test_scenarios(self):
        scenarios = read_data('question.js')['scenarios']
        self.assertEqual(set(scenarios), set(q.SCENARIOS))
        self.assertEqual(set(q.INTERNAL), {pair for pair in q.LINKS
                                         if all(q.NODES[n][1] == 'core' for n in pair)})
        for key, failed in q.SCENARIOS.items():
            snapshot = scenarios[key]
            self.assertEqual(snapshot, json.loads(json.dumps(q.snapshot(failed))))
            self.assertTrue(q.preserves(failed))
            selected = {r['router']: r for r in snapshot['rows'] if r['best']}
            self.assertEqual(set(selected), set(q.NODES))
            self.assertEqual(len(selected), sum(r['best'] for r in snapshot['rows']))
            for row in snapshot['rows']:
                path = [row['router'], *row['path']]
                self.assertEqual(len(set(path)), len(path))
                for a, b in zip(path, path[1:]):
                    self.assertIn({a, b}, [set(link) for link in q.LINKS if link != failed])
                if row['path']:
                    sender = selected[row['path'][0]]
                    self.assertEqual(sender['path'], row['path'][1:])
                    self.assertNotIn([sender['router'], row['router']], snapshot['filtered'])

    def test_topology_and_export_policies(self):
        data = read_data('question.js')
        self.assertEqual(q.INTERNAL, [('R1', 'R2'), ('R1', 'R3'), ('R2', 'R3'),
                                      ('R2', 'R4'), ('R3', 'R4')])
        for router, device in data['devices'].items():
            peers = {line.split()[1] for line in device['config'] if ' remote-as ' in line}
            self.assertEqual(peers, {n for pair in q.LINKS if router in pair for n in pair if n != router})
        for (router, peer), policy in q.BLOCKS.items():
            lines = data['devices'][router]['config']
            self.assertEqual(lines.count(f'route-map {policy} deny 10'), 1)
            self.assertIn(f' neighbor {peer} route-map {policy} out', lines)
            for scenario in data['scenarios'].values():
                self.assertFalse(any(row['path'][:1] == [router] and row['router'] == peer
                                     for row in scenario['rows']))
        self.assertIn(' neighbor R2 route-map R4_IN_FROM_R2 in', data['devices']['R4']['config'])
        self.assertCountEqual(q.snapshot(None)['filtered'], [['R3', 'ISP2'], ['R4', 'R3']])
        self.assertEqual(q.snapshot(('R1', 'R3'))['filtered'], [['R4', 'R3']])
        routes, _ = q.converge(None, blocks=q.BLOCKS.keys() - set(q.EXPORT_POLICIES['BLOCK_TO_CORE']))
        self.assertTrue(any(path[0] == 'R4' for path, _, _ in routes['R3']))

    def test_constraints(self):
        devices, specs, terms, patches = q.configs()
        self.assertEqual(read_data('subspecs.js'), json.loads(json.dumps(specs)))
        public = read_data('question.js')
        self.assertEqual(public['devices'], devices)
        self.assertEqual(public['patches'], patches)
        self.assertEqual(public['highlights'], terms)
        for router, annotations in specs.items():
            for a in annotations:
                self.assertIn(a['token'], devices[router]['config'][a['line'] - 1])
                self.assertEqual(set(a['rules']), set(q.SCENARIOS))
                edge = tuple(a['edges'][0])
                if a['level'] != 'field' or edge not in q.LP:
                    continue
                for value in [0, 99, 100, 101, 119, 120, 121, 149, 150, 151, 159, 160, 161, 2**32 - 1]:
                    def accepts(rule):
                        if rule == 'Any LP':
                            return True
                        op, bound = re.fullmatch(r'LP ([≥≤]) (\d+)', rule).groups()
                        return value >= int(bound) if op == '≥' else value <= int(bound)
                    for key, failed in q.SCENARIOS.items():
                        self.assertEqual(accepts(a['rules'][key]),
                                         q.preserves(failed, prefs=q.LP | {edge: value}))
                    self.assertEqual(accepts(a['aggregate']), all(map(accepts, a['rules'].values())))


if __name__ == '__main__':
    unittest.main()
