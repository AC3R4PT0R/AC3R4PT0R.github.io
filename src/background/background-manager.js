import { createSupplyDrop } from './supply-drop.js';
import { createInteractions } from './outpost-interactions.js';
import { createStreaks } from './pixel-tracers.js';
import { createOutpost } from './outpost.js';
import { demo } from './outpost-config.js';
import { burstTime, drawFlares } from './flares.js';
import { createTruck } from './cram-truck.js';
import { config } from './background-config.js';
import { chooseFlight, position } from './flight-paths.js';
import { createJet, drawJet } from './fighter-jet.js';
import { drawTrail } from './particles.js';

export function startBackground(desktop, preferences) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'flight-layer';
  Object.assign(canvas.style, {
    position: 'absolute', left: '0', width: '100%', zIndex: '-1',
    pointerEvents: 'none', imageRendering: 'pixelated'
  });
  desktop.querySelector('.dots').after(canvas);
  const ctx = canvas.getContext('2d');
  const top = desktop.querySelector('.topbar');
  const dock = desktop.querySelector('.launcher');
  const accent = getComputedStyle(desktop).getPropertyValue('--accent').trim() || '#b9e498';
  const truck = createTruck(accent);
  const jet = createJet(accent);
  let timer, frame, flight, lastPaint, stopped = false;
  const blocked = () => stopped || document.hidden || preferences.disabled || preferences.reduced;
  const streaks=createStreaks();

  const controls=createInteractions(desktop,canvas,{
    sky:['Switch day/night or restore original sky',()=>scene.sky()],
    tower:['Radio for supplies', () => { scene.pulse(); supply.call(); }],
    base:['Toggle hangar lights',()=>scene.lights()],
    dish:['Call a new flyby',()=>play(chooseFlight(),true)],
    jet:['Roll and release extra flares',()=>{
      if(flight && !blocked()) flight.extra=performance.now()-flight.start;
    }]
  });
  const scene = createOutpost(canvas, blocked, controls);
  const supply = createSupplyDrop(canvas, blocked, config.fps);
  
  const clear = () => ctx.clearRect(0, 0, canvas.width, canvas.height);
  const airHeight = () => Math.max(1,canvas.height - Math.min(70,canvas.height * 0.30));

  function park() {
    clear();
    controls.jet(null);
    streaks.reset();
    truck(ctx, canvas.width, canvas.height);
}

  function resize() {
    const scale = desktop.clientWidth <= 600 ? 1 : config.pixelSize;
    const height = Math.max(1, desktop.clientHeight - top.offsetHeight - dock.offsetHeight);
    canvas.style.top = top.offsetHeight + 'px';
    canvas.style.height = height + 'px';
    canvas.width = Math.ceil(desktop.clientWidth / scale);
    canvas.height = Math.ceil(height / scale);
    ctx.imageSmoothingEnabled = false;
    scene.resize();
    supply.resize();
    if (!flight) park();
  }

  function schedule([min, max]) {
    if (!blocked()) timer = setTimeout(() => play(chooseFlight()), min + Math.random() * (max - min));
  }

  function paint(now) {
    if (blocked()) return;
    const elapsed = now - flight.start;
    const { type, reverse, duration } = flight;
    if (elapsed >= duration + config.trailMs) {
      park();
      flight = null;
      schedule(config.nextDelay);
      return;
    }
    frame = requestAnimationFrame(paint);
    if (now - lastPaint < 1000 / config.fps - 1) return;
    lastPaint = now;
    clear();
    const { width } = canvas;
    const height = airHeight();
    drawTrail(ctx, flight, elapsed, width, height, accent);
    drawFlares(ctx, flight, elapsed, width, height);
    if(flight.extra!==undefined) drawFlares(ctx,{...flight,burst:flight.extra},elapsed,width,height);
    let point = null;
    if (elapsed <= duration) {
      const at = u => position(type, u, width, height, reverse);
      const u = elapsed / duration;
      point = at(u);
      const next=at(u+0.0001);
      const roll=(elapsed-flight.extra)/840;
      drawJet(ctx,jet,point,next,reverse,u,roll);
    }
    controls.jet(point);
    const muzzle=truck(ctx, width, canvas.height, point, now);
    streaks.draw(ctx,muzzle,point,now,elapsed/duration,width,canvas.height);
  }

  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    flight = null;
    park();
  }

  function play(type, preview = false) {
    if (blocked() || !Object.hasOwn(config.duration, type)) return;
    stop();
    flight = { type, reverse: Math.random() < 0.5, start: performance.now(), duration: config.duration[type] };
    flight.burst = burstTime(flight, preview, canvas.width, airHeight());
    lastPaint = -Infinity;
    frame = requestAnimationFrame(paint);
  }

  function restart() {
    supply.stop();
    scene.refresh();
    stop();
    if (blocked()) return;
    const preview = demo || config.preview;
    if (Object.hasOwn(config.duration, preview)) play(preview, true);
    else schedule(config.firstDelay);
  }

  const observer = new ResizeObserver(resize);
  for (const element of [desktop, top, dock]) observer.observe(element);
  const unsubscribe = preferences.subscribe(restart);
  document.addEventListener('visibilitychange', restart);
  resize();
  restart();
  return () => {
    stopped = true;
    stop();
    observer.disconnect();
    unsubscribe();
    document.removeEventListener('visibilitychange', restart);
    controls.dispose();
    scene.dispose();
    supply.dispose();
    canvas.remove();
  };
}
