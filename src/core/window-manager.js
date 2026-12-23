import { esc } from '../ui/components.js';


const WINDOW_CONFIG = {
  defaultWidth: 0.80,
  defaultHeight: 0.85,

  minWidth: 260,
  minHeight: 180,

  edgeMargin: 8,
  topMargin: 47,
  bottomMargin: 9,

  cascadeOffset: 16,
  cascadeLimit: 5,

  mobileBreakpoint: 600
};


export function createWindowManager({
  desktop,
  layer,
  launcher,
  registry,
  preferences,
  onChange,
  onOpen,
  onClose
}) {

  const wins = new Map();
  const cleanup = new Map();

  const mobile = matchMedia(
    `(max-width: ${WINDOW_CONFIG.mobileBreakpoint}px)`
  );

  let z = 10;
  let active = null;


  // Update active window

  function update() {
    active = [...wins.entries()]
      .filter(([, w]) => !w.hidden)
      .sort((a, b) => {
        return Number(b[1].style.zIndex) -
               Number(a[1].style.zIndex);
      })[0]?.[0] ?? null;

    wins.forEach((w, id) => {
      w.classList.toggle('focused', id === active);
    });

    onChange({
      active,
      windows: [...wins].map(([id, w]) => ({
        id,
        visible: !w.hidden
      }))
    });
  }


  // Bring window to front

  function focus(id) {
    const w = wins.get(id);

    if (!w) return;

    w.style.zIndex = ++z;

    if (z > 900) {
      let n = 10;

      [...wins.values()]
        .sort((a, b) => {
          return Number(a.style.zIndex) -
                 Number(b.style.zIndex);
        })
        .forEach(w => {
          w.style.zIndex = ++n;
        });

      z = n;
    }

    update();
  }


  // Available desktop area

  function bounds() {
    return {
      width: desktop.clientWidth,

      top: WINDOW_CONFIG.topMargin,

      bottom:
        desktop.clientHeight -
        launcher.offsetHeight -
        WINDOW_CONFIG.bottomMargin
    };
  }


  // Store current window dimensions

  function geometry(w) {
    return {
      left: w.style.left,
      top: w.style.top,
      width: w.style.width,
      height: w.style.height
    };
  }


  // Calculate initial window size and position

  function getInitialGeometry(app) {
    const b = bounds();

    const availableWidth = Math.max(
      1,
      b.width - WINDOW_CONFIG.edgeMargin * 2
    );

    const availableHeight = Math.max(
      1,
      b.bottom - b.top
    );

    const defaultWidth = Math.round(
      availableWidth * WINDOW_CONFIG.defaultWidth
    );

    const defaultHeight = Math.round(
      availableHeight * WINDOW_CONFIG.defaultHeight
    );

    const width = Math.min(
      app.width ?? defaultWidth,
      availableWidth
    );

    const height = Math.min(
      app.height ?? defaultHeight,
      availableHeight
    );

    const visibleWindows = [...wins.values()]
      .filter(w => !w.hidden)
      .length;

    const shift =
      (visibleWindows % WINDOW_CONFIG.cascadeLimit) *
      WINDOW_CONFIG.cascadeOffset;

    const left = Math.round(
      (b.width - width) / 2
    ) + shift;

    const top = Math.round(
      b.top + (availableHeight - height) / 2
    ) + shift;

    return {
      left: `${left}px`,
      top: `${top}px`,
      width: `${width}px`,
      height: `${height}px`
    };
  }


  // Keep window within desktop boundaries

  function clamp(w) {
    const b = bounds();

    const margin = WINDOW_CONFIG.edgeMargin;

    const maxWidth = Math.max(
      1,
      b.width - margin * 2
    );

    const maxHeight = Math.max(
      1,
      b.bottom - b.top
    );

    if (
      mobile.matches ||
      w.classList.contains('maximised')
    ) {
      Object.assign(w.style, {
        left: `${margin}px`,
        top: `${b.top}px`,
        width: `${maxWidth}px`,
        height: `${maxHeight}px`
      });

      return;
    }

    const width = Math.min(
      parseFloat(w.style.width) ||
        maxWidth * WINDOW_CONFIG.defaultWidth,
      maxWidth
    );

    const height = Math.min(
      parseFloat(w.style.height) ||
        maxHeight * WINDOW_CONFIG.defaultHeight,
      maxHeight
    );

    const left = Math.max(
      margin,
      Math.min(
        parseFloat(w.style.left) || margin,
        b.width - width - margin
      )
    );

    const top = Math.max(
      b.top,
      Math.min(
        parseFloat(w.style.top) || b.top,
        b.bottom - height
      )
    );

    Object.assign(w.style, {
      width: `${width}px`,
      height: `${height}px`,
      left: `${left}px`,
      top: `${top}px`
    });
  }


  // Maximise and restore window

  function toggleMax(w) {
    if (mobile.matches) return;

    if (w.classList.contains('maximised')) {
      w.classList.remove('maximised');

      Object.assign(
        w.style,
        JSON.parse(w.dataset.restore)
      );

      delete w.dataset.restore;

    } else {
      w.dataset.restore = JSON.stringify(
        geometry(w)
      );

      w.classList.add('maximised');
    }

    clamp(w);

    w.querySelector('[data-max]').setAttribute(
      'aria-label',
      w.classList.contains('maximised')
        ? 'Restore window'
        : 'Maximise window'
    );
  }


  // Window dragging and resizing

  function track(handle, w, id, resize) {
    handle.addEventListener('pointerdown', e => {

      if (
        e.button !== 0 ||
        e.target.closest('button') ||
        mobile.matches ||
        w.classList.contains('maximised')
      ) {
        return;
      }

      e.preventDefault();

      focus(id);

      handle.setPointerCapture(e.pointerId);

      const start = {
        x: e.clientX,
        y: e.clientY,
        left: w.offsetLeft,
        top: w.offsetTop,
        width: w.offsetWidth,
        height: w.offsetHeight
      };


      function move(ev) {
        const dx = ev.clientX - start.x;
        const dy = ev.clientY - start.y;

        const b = bounds();

        if (resize) {
          const width = Math.min(
            b.width -
              start.left -
              WINDOW_CONFIG.edgeMargin,

            Math.max(
              WINDOW_CONFIG.minWidth,
              start.width + dx
            )
          );

          const height = Math.min(
            b.bottom - start.top,

            Math.max(
              WINDOW_CONFIG.minHeight,
              start.height + dy
            )
          );

          w.style.width = `${width}px`;
          w.style.height = `${height}px`;

        } else {
          w.style.left = `${start.left + dx}px`;
          w.style.top = `${start.top + dy}px`;
        }

        clamp(w);
      }


      function end() {
        handle.removeEventListener(
          'pointermove',
          move
        );

        handle.removeEventListener(
          'lostpointercapture',
          end
        );
      }


      handle.addEventListener(
        'pointermove',
        move
      );

      handle.addEventListener(
        'lostpointercapture',
        end
      );
    });
  }


  // Close or minimise window

  function close(id, minimise = false) {
    const w = wins.get(id);

    if (!w) return;

    if (minimise) {
      w.hidden = true;

    } else {
      cleanup.get(id)?.();

      cleanup.delete(id);

      w.remove();

      wins.delete(id);
    }

    update();

    onClose(id);
  }


  // Open application window

  function open(id, keyboardFocus = false) {
    if (!registry.has(id)) return;
    onOpen?.(id, keyboardFocus);
    if (registry.get(id).folder) return;


    // Hide other windows on mobile

    if (mobile.matches) {
      wins.forEach((w, key) => {
        if (key !== id) {
          w.hidden = true;
        }
      });
    }


    // Restore existing window

    if (wins.has(id)) {
      const w = wins.get(id);

      w.hidden = false;

      clamp(w);

      focus(id);

      if (keyboardFocus) {
        w.focus();
      }

      return;
    }


    // Create new window

    const app = registry.get(id);

    const w = document.createElement('section');

    w.className = 'win';
    w.id = `window-${id}`;
    w.tabIndex = -1;

    w.setAttribute('aria-label', app.name);


    // Window structure

    w.innerHTML = `
      <div class="titlebar">

        <span class="window-title">
          ${esc(app.name)}
        </span>

        <div class="controls">

          <button
            data-min
            aria-label="Minimise"
          >
            _
          </button>

          <button
            data-max
            aria-label="Maximise"
          >
            □
          </button>

          <button
            data-close
            aria-label="Close"
          >
            ×
          </button>

        </div>

      </div>

      <div class="window-body">
        ${app.render()}
      </div>

      <div class="status">
        ■ MODULE LOADED / READY
      </div>

      <div class="resize" aria-hidden="true"></div>
    `;


    // Apply initial size and position

    Object.assign(
      w.style,
      getInitialGeometry(app)
    );


    // Register window

    layer.append(w);

    wins.set(id, w);

    clamp(w);

    focus(id);


    // Window focus events

    w.addEventListener('pointerdown', () => {
      focus(id);
    });

    w.addEventListener('focusin', () => {
      if (active !== id) {
        focus(id);
      }
    });


    // Window controls

    w.querySelector('[data-close]').onclick = () => {
      close(id);
    };

    w.querySelector('[data-min]').onclick = () => {
      close(id, true);
    };

    w.querySelector('[data-max]').onclick = () => {
      toggleMax(w);
    };

    w.querySelector('[data-max]').hidden = mobile.matches;


    // Titlebar controls

    const bar = w.querySelector('.titlebar');

    bar.addEventListener('dblclick', e => {
      if (!e.target.closest('button')) {
        toggleMax(w);
      }
    });


    // Enable dragging and resizing

    track(bar, w, id, false);

    track(
      w.querySelector('.resize'),
      w,
      id,
      true
    );


    // Mount application

    const dispose = app.mount?.(w, {
      registry,
      open,
      preferences,
      reset
    });

    if (typeof dispose === 'function') {
      cleanup.set(id, dispose);
    }


    if (keyboardFocus) {
      w.focus();
    }
  }


  // Reset desktop

  function reset() {
    cleanup.forEach(dispose => {
      dispose();
    });

    cleanup.clear();

    wins.forEach(w => {
      w.remove();
    });

    wins.clear();

    open('home');
  }


  // Handle desktop resizing

  function resizeDesktop() {
    wins.forEach(w => {
      if (!w.hidden) {
        clamp(w);
      }

      w.querySelector('[data-max]').hidden =
        mobile.matches;
    });
  }


  // Browser resize

  window.addEventListener(
    'resize',
    resizeDesktop
  );


  // Mobile and desktop switching

  mobile.addEventListener('change', () => {
    if (mobile.matches) {
      wins.forEach((w, id) => {
        if (id !== active) {
          w.hidden = true;
        }
      });
    }

    resizeDesktop();

    update();
  });


  // Monitor launcher dimensions

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resizeDesktop)
      .observe(launcher);
  }


  // Keyboard shortcuts

  desktop.addEventListener('keydown', e => {
    if (
      e.key === 'Escape' &&
      active &&
      !e.target.matches('input, textarea, [contenteditable]')
    ) {
      close(active, true);
    }
  });


  return {
    open,
    close,
    reset
  };
}