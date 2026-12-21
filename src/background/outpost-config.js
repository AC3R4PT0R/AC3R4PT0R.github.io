export const outpost = {
  sky: 'auto', // auto, dawn, day, dusk, night
  animateScenery: true,
  flareChance: 0.65, // 0 disables normal bursts, 1 enables every flight
  flareLife: 1450, // milliseconds
  flarePairs: 3,
  pairDelay: 125
};

const params = new URLSearchParams(globalThis.location?.search || '');
export const demo = params.get('outpost');
export function skyPhase(hour = new Date().getHours()) {
  const phase = params.get('sky') || outpost.sky;
  if (['dawn','day','dusk','night'].includes(phase)) return phase;
  if (hour < 5 || hour >= 19) return 'night';
  if (hour < 7) return 'dawn';
  return hour < 17 ? 'day' : 'dusk';
}
