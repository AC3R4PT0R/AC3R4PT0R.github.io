import { esc } from './components.js';

export function createLauncher(element, count, registry, open) {
  const bar = element.closest('.launcher');
  const buttons = new Map();
  const panel = document.createElement('section');
  panel.id = 'project-launcher';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Projects');
  panel.innerHTML = registry.get('projects').render();
  bar.append(panel);
  const tiles = panel.querySelector('.project-icons');

  for (const app of registry.list()) {
    if (app.showInLauncher === false && app.parent !== 'projects') continue;
    const button = document.createElement('button');
    button.title = app.name;
    button.className = 'app';
    button.dataset.app = app.id;
    button.setAttribute('aria-label', 'Open ' + app.name);
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = `<span class="tip" aria-hidden="true">${esc(app.name)}</span><svg viewBox="0 0 17 17" aria-hidden="true">${app.icon}</svg><span class="app-label">${esc(app.label)}</span>`;
    button.addEventListener('click', e => open(app.id, e.detail === 0));
    (app.parent === 'projects' ? tiles : element).append(button);
    buttons.set(app.id, button);
  }
  element.classList.toggle('expanded', element.children.length > 8);
  const folder = buttons.get('projects');
  folder.setAttribute('aria-controls', panel.id);

  function position() {
    if (panel.hidden) return;
    const rect = folder.getBoundingClientRect();
    const center = rect.left + rect.width / 2 - bar.getBoundingClientRect().left;
    const left = Math.max(6, Math.min(center - panel.offsetWidth / 2, bar.clientWidth - panel.offsetWidth - 6));
    panel.style.left = left + 'px';
    panel.style.setProperty('--anchor', (center - left) + 'px');
  }

  function show(visible, keyboard = false) {
    panel.hidden = !visible;
    folder.setAttribute('aria-expanded', String(visible));
    if (visible) {
      position();
      if (keyboard) tiles.firstElementChild?.focus({preventScroll:true});
    }
  }

  new ResizeObserver(position).observe(bar);
  window.addEventListener('resize', position);
  element.addEventListener('scroll', position);
  const outside = e => {
    if (!panel.hidden && !folder.contains(e.target) && !panel.contains(e.target)) show(false);
  };
  document.addEventListener('pointerdown', outside, true);
  document.addEventListener('focusin', outside);
  window.addEventListener('blur', () => show(false));
  document.addEventListener('keydown', e => {
    if (panel.hidden || e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation();
    show(false);
    folder.focus({preventScroll:true});
  }, true);

  return {
    onOpen(id, keyboard) {
      show(id === 'projects' && panel.hidden, keyboard);
    },
    update({active, windows}) {
      for (const [id, button] of buttons) {
        if (id === 'projects') {
          button.classList.toggle('running', windows.some(w => registry.get(w.id).parent === id));
          button.classList.toggle('selected', registry.get(active)?.parent === id);
          continue;
        }
        const state = windows.find(w => w.id === id);
        button.classList.toggle('running', Boolean(state));
        button.classList.toggle('selected', active === id);
        button.setAttribute('aria-expanded', String(Boolean(state?.visible)));
        if (state) button.setAttribute('aria-controls', 'window-' + id);
        else button.removeAttribute('aria-controls');
      }
      count.textContent = String(windows.length).padStart(2,'0') + ' ACTIVE';
    },
    focus(id) {
      buttons.get(registry.get(id)?.parent || id)?.focus({preventScroll:true});
    }
  };
}
