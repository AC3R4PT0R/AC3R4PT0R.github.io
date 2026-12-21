// Transparent native controls above the scenery but below the desktop windows.
export function createInteractions(desktop, canvas, actions) {
  const buttons = new Map();
  for (const [key, [name, action]] of Object.entries(actions)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = name;
    b.setAttribute('aria-label', name);
    b.dataset.outpost = key;
    b.hidden = true;
    Object.assign(b.style, {
      position: 'absolute', zIndex: '1', background: 'transparent',
      border: 'none', padding: '0', margin: '0', cursor: 'pointer', touchAction: 'manipulation'
    });
    if (key === 'jet') b.addEventListener('pointerdown', e => {
      if (e.button === 0) b.setPointerCapture(e.pointerId);
    });
    b.addEventListener('click', action);
    desktop.append(b);
    buttons.set(key, b);
  }
  function place(key, x, y, w, h) {
    const b = buttons.get(key);
    const sx = canvas.offsetWidth / canvas.width, sy = canvas.offsetHeight / canvas.height;
    const left = Math.max(0, x), top = Math.max(0, y);
    const width = Math.min(x + w, canvas.width) - left, height = Math.min(y + h, canvas.height) - top;
    b.hidden = width <= 0 || height <= 0;
    if (!b.hidden) Object.assign(b.style, {
      left: left * sx + 'px', top: canvas.offsetTop + top * sy + 'px',
      width: width * sx + 'px', height: height * sy + 'px'
    });
  }
  return {
    scenery({ sx, sy, radius, bx, by, tx, th }) {
      const a = Math.max(14, radius + 3);

      place('sky', sx - a, sy - a, 2 * a, 2 * a);
      place('tower', tx - 11, by - th - 10, 22, th + 11);
      place('base', bx - 34, by - 20, 70, 21);
      place('dish', bx + 7, by - 43, 29, 23);
    },
    jet(p) {
      if (p) place('jet', p.x - 23, p.y - 15, 46, 30);
      else buttons.get('jet').hidden = true;
    },
    dispose() { for (const b of buttons.values()) b.remove(); }
  };
}
