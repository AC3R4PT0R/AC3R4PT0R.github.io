import { esc } from './components.js';
export function createLauncher(element, count, registry, open) {
  for (const app of registry.list()) {
    if (app.showInLauncher === false) continue;
    const button = document.createElement('button');
    button.title = app.name;
    button.className = 'app'; button.dataset.app = app.id;
    button.setAttribute('aria-label', 'Open ' + app.name);
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = `<span class="tip" aria-hidden="true">${esc(app.name)}</span><svg viewBox="0 0 17 17" aria-hidden="true">${app.icon}</svg><span class="app-label">${esc(app.label)}</span>`;
    button.addEventListener('click', e => open(app.id, e.detail === 0));
    element.append(button);
  }
  element.classList.toggle('expanded', element.children.length > 8);
  return {
    update({active, windows}) {
      element.querySelectorAll('.app').forEach(button => {
        const state = windows.find(w => w.id === button.dataset.app);
        button.classList.toggle('running', Boolean(state));
        button.classList.toggle('selected', active === button.dataset.app);
        button.setAttribute('aria-expanded', String(Boolean(state?.visible)));
        if (state) button.setAttribute('aria-controls', 'window-' + state.id);
        else button.removeAttribute('aria-controls');
      });
      count.textContent = String(windows.length).padStart(2,'0') + ' ACTIVE';
    },
    focus(id) { element.querySelector(`[data-app="${id}"]`)?.focus({preventScroll:true}); }
  };
}
