// Hauser Forum, TL45nw. Environment Agency 1 m last-return DSM, flight
// P_10771, 11 December 2019. The bare-earth DTM drops below the bridge
// to 8.71 m at its south end. The deck there is at 10.15 m above the Cam.
// Use the level of the boards between the rails, clear of the canopy.
// Distances run south from the head of w164021957, levels in game metres.
const grade = [
  [-26, 11.65],
  [-8.8, 10.89], // square, w1113776301
  [0, 10.65],
  [12.6, 10.15], // timber bridge meets the landing at the steps
  [15.4, 10.15],
  [22.8, 9.73], // lower paved ramp, w355465878
  [25.5, 9.68],
  [33.5, 9.27],
  [36.8, 9.19], // Coton Path approach
]

function rampHeight(s: number) {
  for (let i = 1; i < grade.length; i++) {
    const [end, b] = grade[i]
    if (s <= end) {
      const [start, a] = grade[i - 1]
      return a + ((b - a) * (s - start)) / (end - start)
    }
  }
  return grade[grade.length - 1][1]
}

const unit = (t: number) => Math.max(0, Math.min(1, t))
const blend = (a: number, b: number, t: number) => a + (b - a) * unit(t)

function surface(x: number, z: number, ground: number) {
  // Both legs of the boardwalk (w164021977) meet below the treads.
  // The west leg is level. Keep the surveyed hollow outside its edges.
  const boards = 9.105 + 0.13 * unit((z + 500) / 10)
  const west = Math.abs(z + 506.4 - ((x + 1874.1) * 4.2) / 36)
  if (x <= -1874) ground = blend(ground, boards, Math.min(2.6 - west, (x + 1912) / 2))

  // Offset east of the mapped centreline. Project the stations onto the
  // bridge axis, so each landing is level across its whole width.
  const dz = z + 519.5
  const axis =
    dz < 0
      ? -1868.5 - (16.7 / 54.2) * dz
      : z < -507.1
        ? -1868.5 - (1.7 / 12.4) * dz
        : -1870.2 - (2.6 / 23.9) * (z + 507.1)
  const u = x - axis
  const s = dz - (x + 1868.5) * 0.12
  // The slabs widen west to the rail on the square. Ease into the
  // surrounding ground behind the retaining walls and at both tie-ins.
  const width = 2.7 + 3.4 * unit(0.5 - dz)
  // Bring in the correction gradually so the square continues downhill
  // over the first coarse cell, even at its lower eastern edge.
  const approach = unit((z + 544) / 16)
  const north = approach * (0.75 + 0.25 * approach)
  const south = (-480 - z) / 4
  const east = 3.8 - u
  const join = unit(z + 509)
  const margin = blend(width + 1, 6.4, join) + u
  const weight = Math.min(north, south, east, margin)
  if (weight <= 0) return ground

  // The boardwalk runs alongside the ramp, separated by a rail except
  // at w353001014. Spread the rise across the run of the timber treads.
  const treads = unit(1.6 - Math.abs(s - 13.65))
  const across = blend(unit(u + 3.1), unit((u + 3.55) / 2.1), treads)
  const level = blend(rampHeight(s), boards, join * (1 - across))
  return blend(ground, level, weight)
}

/** Fit only the metre inset, before interpolation. Paving, rail posts and
 * the physical heightfield then share the same triangles at every join. */
export function hauserTerrain(
  grid: { x: number; z: number; width: number; height: number },
  pond: Float32Array,
  parent: (x: number, z: number) => number
) {
  const { x, z, width, height } = grid
  const levels = new Float32Array(width * height)
  const apron = levels.length - pond.length
  for (let i = 0; i < apron; i++) levels[i] = parent(x + (i % width), z + Math.floor(i / width))
  levels.set(pond, apron)
  for (let j = 1; j < height - 1; j++)
    for (let i = 1; i < width - 1; i++) {
      const n = j * width + i
      levels[n] = surface(x + i, z + j, levels[n])
    }
  return levels
}
