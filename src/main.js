import { applications } from './apps/index.js';
import { AppRegistry } from './core/registry.js';
import { createPreferences } from './core/preferences.js';
import { createWindowManager } from './core/window-manager.js';
import { createLauncher } from './ui/launcher.js';
import { initialiseDesktop } from './ui/desktop.js';
import { startBackground } from './background/background-manager.js';

const desktop = document.querySelector('#desktop');
const registry = new AppRegistry(applications);
const preferences = createPreferences(desktop);
const launcher = createLauncher(document.querySelector('#icons'), document.querySelector('#active-count'), registry, (...args) => manager.open(...args));
const manager = createWindowManager({ desktop, layer: document.querySelector('#windows'), launcher: document.querySelector('.launcher'), registry, preferences, onOpen: launcher.onOpen, onChange: state => launcher.update(state), onClose: id => launcher.focus(id) });
desktop.addEventListener('click', e => {
  const button = e.target.closest('[data-open]');
  if (button) manager.open(button.dataset.open, e.detail === 0);
});
function route() {
  const id = location.hash.slice(1).toLowerCase();
  manager.open(registry.has(id) ? id : 'home');
}
route();
window.addEventListener('hashchange', route);
initialiseDesktop(preferences);
startBackground(desktop, preferences);