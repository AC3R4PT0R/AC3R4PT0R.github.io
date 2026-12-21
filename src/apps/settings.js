import { label, action } from '../ui/components.js';

function mount(window, { preferences, reset }) {
  const status = window.querySelector('.motion-state');
  const toggle = window.querySelector('[data-toggle-motion]');
  const refresh = () => {
    status.textContent = preferences.description();
    toggle.setAttribute('aria-pressed', String(preferences.disabled));
  };
  toggle.addEventListener('click', () => preferences.toggle());
  window.querySelector('[data-reset]').addEventListener('click', reset);
  refresh();
  return preferences.subscribe(refresh);
}
export default { id: 'settings', ...{label:'CONFIG', name:'SETTINGS.CFG', icon:'<g class="gear"><path d="M6 0H11V3H14V6H17V11H14V14H11V17H6V14H3V11H0V6H3V3H6ZM6 6V11H11V6Z" fill-rule="evenodd"/></g>'},
  render: () => `${label('06 / SYSTEM CONFIGURATION')}<h2>Settings_</h2><p>Change the icon animation behaviour.</p><button class="action" data-toggle-motion>TOGGLE ANIMATIONS</button><p class="motion-state"></p><button class="action secondary" data-reset>RESET WORKSPACE</button>`, mount
};
