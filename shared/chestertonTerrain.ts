// The 16 m survey blends the raised Fen Line bank across the Chisholm
// Trail Jetty (w38503098). The railway has its own sloping earthworks.
// Fit the ground supporting the jetty to the adjoining path at either
// end. Its low rail is almost level in Geograph 7056787 and 7989823.
// Retire these estimates when a finer grid separates bank and jetty.
export function settleChestertonBank(
  grid: { x: number; z: number; step: number; width: number; east: number; south: number },
  levels: Float32Array
) {
  const { x, z, step, width, east, south } = grid
  if (step !== 16 || x > 2640 || z > -1792 || east < 2656 || south < -1776) return
  const i = ((-1792 - z) / step) * width + (2656 - x) / step
  levels[i] = Math.min(levels[i], 0.775)
  levels[i + width] = Math.min(levels[i + width], 1.175)
  levels[i + width - 1] = Math.min(levels[i + width - 1], 1.025)
}
