import test from 'node:test';
import assert from 'node:assert/strict';
import { AppRegistry } from '../src/core/registry.js';
import { applications } from '../src/apps/index.js';
import example from '../examples/experience.js';

test('all eight original applications render', () => {
  const registry = new AppRegistry(applications);
  assert.equal(registry.list().filter(app => app.showInLauncher !== false).length, 8);
  for (const app of registry.list()) assert.ok(app.render().length > 0);
});
test('new application requires no changes to core', () => {
  const registry = new AppRegistry([...applications, example]);
  assert.equal(registry.list().length, applications.length + 1);
  assert.match(registry.get('experience').render(), /Experience/);
});
test('reject invalid and duplicate modules', () => {
  const registry = new AppRegistry(applications);
  assert.throws(() => registry.register(applications[0]), /Duplicate/);
  assert.throws(() => registry.register({id:'bad id'}), /Invalid/);
});

test('project windows are launched from the Projects folder', () => {
  const registry = new AppRegistry(applications);
  assert.ok(registry.get('projects').folder);
  for (const id of ['watchnet', 'ndos', 'annealing']) {
    assert.equal(registry.get(id).parent, 'projects');
    assert.equal(registry.get(id).showInLauncher, false);
  }
  assert.match(registry.get('annealing').render(), /annealing-lab\/index.html/);
});
