import { rigid, type Kit } from '../../kit'
import { hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { cycleStand } from '../stEdmundsCycles'
import { beds, castle, hoops, planters } from './plans/castleHillCorner'

// Low planting along the foot of Babbage House, from the architects' computer views
// and the letting brochure of September 2026, pp. 3–4. The stands run parallel to
// the building to keep bicycles off the mapped footway. Species are estimates.
const tints = ['#7d8a52', '#798e84', '#72617d', '#6e7a44', '#a6a78d']

function* paint(k: Kit) {
  for (const { wall, edge } of beds) {
    pave(
      k,
      [wall.at(edge[0][0], 0), ...edge.map(([u, v]) => wall.at(u, v)), wall.at(edge.at(-1)![0], 0)],
      -0.01,
      'soil:#6e5942'
    )
    hedge(
      k,
      edge.map(([u, v]) => wall.at(u, v * 0.76)),
      0.24,
      0.44,
      '#526437'
    )
    yield
    for (const [j, [u, v]] of edge.slice(1).entries()) {
      const [a, b] = edge[j],
        n = Math.ceil((u - a) / 0.86)
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n,
          x = a + (u - a) * t,
          depth = b + (v - b) * t
        shrub(k, ...wall.at(x, depth * 0.74), 0.6 + 0.14 * Math.sin(1.45 * x), tints[(i + j) % tints.length])
        if (depth > 1.25 && i % 2 === 0)
          shrub(k, ...wall.at(x + 0.23, depth * 0.33), 0.87, tints[(i + j + 2) % tints.length])
        yield
      }
    }
  }
  const at = castle.at
  for (const [i, u] of [23.38, 23.9, 24.46, 25.03].entries()) shrub(k, ...at(u, 0.64), 0.59, tints[i])
  for (const u of planters) {
    const [x, z] = at(u, 0.7)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, castle.yaw(u), () => {
        k.box(0, 0.18, 0, 0.61, 0.48, 1.18, 'metal:#303133')
        k.box(0, 0.42, 0, 0.54, 0.026, 1.09, 'soil:#624c3d')
      })
    )
    for (const v of [0.35, 0.75, 1.06]) shrub(k, ...at(u, v), 0.77, '#5d723a')
    yield
  }
  for (const [i, [u, v]] of hoops.entries()) {
    const [x, z] = at(u, v)
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, castle.yaw(u), () => cycleStand(k, 18 + i, 1)))
    yield
  }
}

export default { paint } satisfies Place
