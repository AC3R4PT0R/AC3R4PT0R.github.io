export function createPreferences(desktop) {
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const listeners = new Set();
  let disabled = false;
  try { disabled = localStorage.getItem('ndos-motion') === 'off'; } catch {}
  function refresh() {
    desktop.classList.toggle('motion-off', disabled);
    listeners.forEach(fn => fn());
  }
  reduced.addEventListener('change', refresh);
  refresh();
  return {
    get disabled() { return disabled; },
    get reduced() { return reduced.matches; },
    toggle() {
      disabled = !disabled;
      try { localStorage.setItem('ndos-motion', disabled ? 'off' : 'on'); } catch {}
      refresh();
    },
    description() { return disabled ? 'Animations disabled' : reduced.matches ? 'Animations reduced by your device preference' : 'Animations enabled'; },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
  };
}
