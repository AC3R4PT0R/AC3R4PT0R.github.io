import { config } from './background-config.js';

export function chooseFlight(random = Math.random) {
  const entries = Object.entries(config.weights);
  let pick = random() * entries.reduce((sum, [, weight]) => sum + weight, 0);
  for (const [name, weight] of entries) {
    pick -= weight;
    if (pick < 0) return name;
  }
  return 'flyby';
}

// u is elapsed time as a fraction of the flight. Use the same path in both directions.
export function position(type, u, w, h, reverse) {
  const span = w + 100;
  let x = span * u - 50;
  let y;
  if (type === 'loop') {
    const radius = Math.min(w * 0.16, h * 0.31);
    const centre = w * (reverse ? 0.26 : 0.74);
    const bottom = h * 0.52 + radius;
    const circle = 2 * Math.PI * radius;
    const distance = (span + circle) * u - 50;
    x = distance;
    y = bottom;
    if (distance > centre + circle) x -= circle;
    else if (distance > centre) {
      const angle = (distance - centre) / radius;
      x = centre + radius * Math.sin(angle);
      y -= radius * (1 - Math.cos(angle));
    }
  } else if (type === 'climb') {
    y = h * (0.82 - 1.25 * u ** 3) - 45 * u ** 3;
  } else {
    y = h * (0.55 + 0.21 * Math.sin(2 * Math.PI * u));
  }
  return { x: reverse ? w - x : x, y };
}
