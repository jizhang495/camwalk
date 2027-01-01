// Chisholm Trail under Newmarket Road. The EA TL4555 survey predates
// the passage. Its road and both earlier banks occupy the entire width
// of the 16 m cells, so cut only the trail into those same triangles.
// Newmarket Road keeps its own deck, shared by the two traffic links.
export const newmarketGrid = {
  x: 2384,
  z: -1104,
  east: 2464,
  south: -1008,
  width: 41,
  height: 49,
  step: 2,
  parent: 0,
}

type Point = [number, number]
const north: Point = [2423.12, -1075.75]
const south: Point = [2410.58, -1054.7]
const dx = south[0] - north[0],
  dz = south[1] - north[1],
  length = Math.hypot(dx, dz)
const along = dx / length,
  across = dz / length

// w923024318. s increases towards Coldham's Common, r to the east.
// Estimate the floor from the upper road and the portal proportions
// in Geograph 7359529. 5 m clear width and 2.7 m clear headroom.
// https://democracy.cambridge.gov.uk/documents/s39310/FINAL-REPT%202017%2007%2019%20Chisholm%20Trail%20Phase%201%20JDCC%20report%20v3.pdf#page=45
export const chisholmCut = {
  north,
  south,
  length,
  floor: 0.42,
  soffit: 3.26,
  point(s: number, r: number): Point {
    return [north[0] + along * s + across * r, north[1] + across * s - along * r]
  },
  local(x: number, z: number): Point {
    return [(x - north[0]) * along + (z - north[1]) * across, (x - north[0]) * across - (z - north[1]) * along]
  },
}

// Crossings of the centreline with the adjoining ramps, in metres along
// and across the same axis. Follow the dogleg at the foot of w1022659150.
const trail: Point[] = [
  [-45.18, 13.39],
  [-12.05, 6.44],
  [-9.57, 4.63],
  [-7.97, 2.49],
  [-4.12, 0.43],
  [0, 0],
  [length, 0],
  [69.1, 2.07],
]
function distance(s: number, r: number) {
  let nearest = Infinity
  for (let i = 1; i < trail.length; i++) {
    const [a, b] = trail[i - 1],
      [c, d] = trail[i]
    const ds = c - a,
      dr = d - b
    const t = Math.max(0, Math.min(1, ((s - a) * ds + (r - b) * dr) / (ds * ds + dr * dr)))
    nearest = Math.min(nearest, Math.hypot(s - a - ds * t, r - b - dr * t))
  }
  return nearest
}
export function newmarketHeights(coarse: (x: number, z: number) => number) {
  const { x, z, width, height, step } = newmarketGrid
  const levels = new Float32Array(width * height)
  for (let i = 0; i < height; i++)
    for (let j = 0; j < width; j++) {
      const u = x + j * step,
        v = z + i * step,
        ground = coarse(u, v)
      let y = ground
      if (i && j && i < height - 1 && j < width - 1) {
        const [s, r] = chisholmCut.local(u, v)
        const run = Math.max(0, -s, s - length)
        // Include one full cell beyond the inside of each wall, so the
        // diagonal triangles cannot project into the clear space.
        const flat = 4.95 - Math.min(0.65, run / 17)
        const rise = Math.max(0, distance(s, r) - flat)
        // The surveyed meadow falls behind the estate rail on the north
        // bend. Ease the climb there, clear of the higher eastern link.
        const ease = Math.min(Math.max(0, -s - 14) * 0.01, Math.max(0, 15 - r) * 0.06)
        // Hold the corner of the narrow Barnwell service road w598230404.
        const setback = Math.hypot(u - 2404, v + 1062)
        y = Math.min(
          ground,
          Math.max(ground - 0.61 * setback, chisholmCut.floor + run * 0.052 - ease + rise * 0.635)
        )
      }
      levels[i * width + j] = y
    }
  return levels
}
