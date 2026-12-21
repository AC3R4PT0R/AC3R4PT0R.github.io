export const config = {
  firstDelay: [5000, 10000], // milliseconds
  nextDelay: [20000, 45000],
  weights: { flyby: 50, loop: 30, climb: 20 },
  duration: { flyby: 4600, loop: 7000, climb: 4800 },
  trailMs: 1250,
  pixelSize: 2,
  fps: 30,
  // Set to 'loop', 'flyby' or 'climb' to preview one flight immediately on load.
  preview: null
};
