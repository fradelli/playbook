import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dependencyGraph } from '../viewer/src/graph/dependencies.ts';

const task = (id, dependsOn = [], project = 'p', epic = 'E1') => ({ id, dependsOn, project, epic });
const tasks = [task('A'), task('B', ['A']), task('C', ['A']), task('D', ['B', 'C'], 'other', 'E2'), task('E', ['D'])];
test('directed edges go from prerequisite to dependent and deeper context is explicit', () => {
  const graph = dependencyGraph(tasks, 'B', 1);
  assert.deepEqual(graph.nodes.map(t => t.id), ['A', 'B', 'D']);
  assert.deepEqual(graph.edges, [{ from: 'A', to: 'B' }, { from: 'B', to: 'D' }]);
  assert.ok(graph.positions.get('A').x < graph.positions.get('B').x);
  assert.ok(graph.positions.get('B').x < graph.positions.get('D').x);
  assert.equal(graph.omitted, 3);
  assert.deepEqual(dependencyGraph(tasks, 'B', 2).nodes.map(t => t.id), ['A', 'B', 'C', 'D', 'E']);
});
test('project and epic scope limit expansion while preserving focus and omitted counts', () => {
  assert.deepEqual(dependencyGraph(tasks, 'B', 6, 'p').nodes.map(t => t.id), ['A', 'B', 'C']);
  assert.deepEqual(dependencyGraph(tasks, 'B', 6, 'all', 'E1').nodes.map(t => t.id), ['A', 'B', 'C']);
  assert.deepEqual(dependencyGraph(tasks, 'D', 1, 'p').nodes.map(t => t.id), ['B', 'C', 'D', 'E']);
});
test('cycles and missing prerequisites are diagnosed without recursion failure', () => {
  assert.equal(dependencyGraph([task('A', ['B']), task('B', ['A'])], 'A', 1).cycle, true);
  assert.equal(dependencyGraph([task('A', ['A'])], 'A', 1).cycle, true);
  assert.deepEqual(dependencyGraph([task('A', ['missing'])], 'A', 1).missing, ['missing']);
});
test('absent selection yields no fabricated nodes and layout stays deterministic across snapshots', () => {
  assert.deepEqual(dependencyGraph(tasks, 'removed', 1).nodes, []);
  assert.deepEqual(dependencyGraph(tasks, '', 1).nodes, []);
  assert.deepEqual(dependencyGraph(tasks, 'B', 2).positions, dependencyGraph([...tasks].reverse(), 'B', 2).positions);
});
