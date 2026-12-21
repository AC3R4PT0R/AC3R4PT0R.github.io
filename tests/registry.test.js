import test from 'node:test';
import assert from 'node:assert/strict';
import { AppRegistry } from '../src/core/registry.js';
import { applications } from '../src/apps/index.js';
import example from '../examples/experience.js';

test('all eight original applications render', () => {
  const registry = new AppRegistry(applications);
  assert.equal(registry.list().length, 8);
  for (const app of registry.list()) assert.ok(app.render().length > 0);
});
test('new application requires no changes to core', () => {
  const registry = new AppRegistry([...applications, example]);
  assert.equal(registry.list().length, 9);
  assert.match(registry.get('experience').render(), /Experience/);
});
test('reject invalid and duplicate modules', () => {
  const registry = new AppRegistry(applications);
  assert.throws(() => registry.register(applications[0]), /Duplicate/);
  assert.throws(() => registry.register({id:'bad id'}), /Invalid/);
});
