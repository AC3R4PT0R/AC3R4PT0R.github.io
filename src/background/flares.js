import { outpost } from './outpost-config.js';
import { position } from './flight-paths.js';

export function burstTime(flight, preview, w, h) {
  if (!preview && Math.random() >= outpost.flareChance) return Infinity;
  if (flight.type !== 'loop') return flight.duration * (0.43 + Math.random() * 0.14);
  // Release near the top of the loop, even on narrow displays.
  const circle = 2 * Math.PI * Math.min(w * 0.16, h * 0.31);
  const approach = w * (flight.reverse ? 0.26 : 0.74) + 50;
  return flight.duration * (approach + circle * (0.43 + Math.random() * 0.1)) / (w + 100 + circle);
}

export function drawFlares(ctx, flight, elapsed, w, h) {
  if (!(elapsed >= flight.burst)) return;
  const sign = flight.reverse ? -1 : 1;
  const size = Math.min(1, w / 440, h / 230);
  ctx.save();
  for (let i=0; i<outpost.flarePairs; i++) {
    const born = flight.burst + i * outpost.pairDelay;
    const t = (elapsed - born) / outpost.flareLife;
    if (t < 0 || t >= 1 || born > flight.duration) continue;
    const origin = position(flight.type, born/flight.duration, w, h, flight.reverse);
    for (const side of [-1,1]) {
      for (let j=17; j>=0; j--) {
        const a = t - j * 0.012;
        if (a < 0) continue;
        const x = Math.round(origin.x + sign * size * (side*(55+i*17)*a - 16*a*a));
        const y = Math.round(origin.y + size * (102*a*a - (25-i*13)*a));
        ctx.globalAlpha = Math.min(1,(1-t)*3) * (1-j/18);
        ctx.fillStyle = j>6 ? '#d56935' : '#ffb04e';
        ctx.fillRect(x,y,1,1);
        if (j===0) {
          ctx.globalAlpha *= 0.16;
          ctx.fillRect(x-3,y-3,7,7);
          ctx.globalAlpha *= 5;
          ctx.fillRect(x-2,y,5,1);
          ctx.fillRect(x,y-2,1,5);
          ctx.fillStyle='#fff6c1';
          ctx.fillRect(x-1,y-1,2,2);
        }
      }
    }
  }
  ctx.restore();
}
