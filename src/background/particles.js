import { position } from './flight-paths.js';
import { config } from './background-config.js';

export function drawTrail(ctx, flight, elapsed, w, h, accent) {
  ctx.fillStyle = accent;
  for (let i = 90; i >= 1; i--) {
    const age = i * config.trailMs / 90;
    const u = (elapsed - age) / flight.duration;
    if (u < 0 || u > 1 || i % 3 === 0) continue;
    const { x, y } = position(flight.type, u, w, h, flight.reverse);
    ctx.globalAlpha = 0.64 * (1 - i / 90);
    ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
  }
  ctx.globalAlpha = 1;
}
