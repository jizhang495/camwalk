import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { lamp } from '../regentRoad'
import { roadSection } from '../roadSection'
import { strip, thicket } from '../ruralParts'
import plan, { column, yaw } from './plans/devonshireRoad'

// South along the east walk. N Chadwick, 17 July 2023, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/7845198
// Estimate the hedge, lamp, paint and cushion from the kerb. Keep the
// mapped mouth of Angus Close and the paths to the modern houses open.
function ground(k: Kit) {
  const way = region.roads.find((f) => f.id === 'w3217814')!
  const section = roadSection(way, 1)
  const { d, half, point } = section
  const line = -half + 0.22
  for (const [start, worn, end] of [
    [130.7, 148.3, 158.1],
    [166.2, 172.6, 184],
  ]) {
    strip(k, section, line, line + 0.052, 'marking:#9f8749', -0.002, start / d, worn / d)
    strip(k, section, line, line + 0.036, 'marking:#877749', -0.002, worn / d, (worn + 0.15) / d)
    strip(k, section, line, line + 0.052, 'marking:#9f8749', -0.002, (worn + 0.15) / d, end / d)
  }
  // Worn white dashes along the outside of the west parking bay.
  for (let s = 144.1; s < 181.5; s += 1.22)
    strip(k, section, 0.958, 0.999, 'marking:#aeaca6', -0.002, s / d, (s + 0.56) / d)

  // Keep the rubber flush with the unraised road, as at Mill Park.
  // The darker bevels frame a scuffed centre with a worn white triangle.
  const rubber = 'asphalt:#393b40'
  const front = 155.09 / d
  const back = 156.97 / d
  strip(k, section, [-1.96, -2.01], [-0.36, -0.32], rubber, -0.002, 154.94 / d, front)
  strip(k, section, -2.01, -1.93, rubber, -0.002, front, back)
  strip(k, section, -1.93, -0.4, 'asphalt:#55565c', -0.002, front, back)
  strip(k, section, -0.4, -0.32, rubber, -0.002, front, back)
  strip(k, section, [-2.01, -1.96], [-0.32, -0.36], rubber, -0.002, back, 157.12 / d)
  k.tri(
    point(155.17 / d, -1.52, 0.004),
    point(155.17 / d, -0.81, 0.004),
    point(156.21 / d, -1.165, 0.004),
    'marking:#b8b9b7'
  )

  // Small iron access cover on the fully raised flags, before the drop.
  // Follow their 36 mm crossfall and keep the running surface unchanged.
  const level = (r: number) => 0.038 + ((-r - half) * 0.036) / 1.48
  const lid = (l: number, r: number, a: number, b: number, finish = 'metal:#44433e') =>
    strip(k, section, l, r, finish, [level(l), level(r)], a / d, b / d)
  lid(-4.24, -3.68, 154.48, 154.52)
  lid(-4.24, -4.2, 154.52, 154.9)
  lid(-4.2, -3.72, 154.52, 154.9, 'grate:#64625c')
  lid(-3.72, -3.68, 154.52, 154.9)
  lid(-4.24, -3.68, 154.9, 154.94)
}

// EA first returns put the southern crown over the lane at 149–155 m.
// The walk is 1.9–3.38 m to the right of this stem. Use a low fork over
// the hedge, then lift the sprays above the pavement and the carriageway.
function overhang(k: Kit) {
  const [x, z] = plan.trees[1]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      const bark = 'bark:#594934'
      k.rod(0, 1.48, 0, 0.32, 2.72, 1.2, 0.087, bark, 7)
      k.rod(0.32, 2.72, 1.2, 1.38, 3.75, 2.32, 0.059, bark, 7)
      k.rod(0.32, 2.72, 1.2, 0.06, 4.86, 3, 0.069, bark, 7)
      k.rod(0.06, 4.86, 3, 2.03, 5.17, 4.04, 0.052, bark, 6)

      // Open fans avoid a solid, flat underside when looking up from the walk.
      function spray(a: number, b: number, c: number, u: number, y: number, v: number, reach: number) {
        k.rod(a, b, c, u, y, v, 0.032, bark, 6)
        const leaves = foliage(y > 4 ? '#84994b' : '#617938')
        const cards = Math.round(63 * reach)
        for (let i = 0; i < cards; i++) {
          const turn = v + i * 2.4
          const lift = (2 * (i + 0.5)) / cards - 1
          const length = reach * (0.86 + 0.14 * Math.cos(i * 1.74))
          const run = length * Math.sqrt(1 - lift * lift)
          const dx = Math.cos(turn)
          const dz = Math.sin(turn)
          const rise = length * lift * (lift > 0 ? 1.39 : 0.73)
          leafCard(
            k,
            (s, t) => [
              u + dx * run * t - dz * s * length * 0.24,
              y + rise * t + 0.09 * dx * s,
              v + dz * run * t + dx * s * length * 0.24,
            ],
            leaves.tints[i % leaves.tints.length],
            [0.63, 1.08]
          )
        }
      }
      spray(0.32, 2.72, 1.2, 0.94, 2.5, 1.27, 0.53)
      spray(0.32, 2.72, 1.2, -0.71, 3.78, 2.06, 0.93)
      spray(1.38, 3.75, 2.32, 0.59, 3.91, 2.32, 0.94)
      spray(1.38, 3.75, 2.32, 1.97, 3.64, 2.64, 0.66)
      spray(1.38, 3.75, 2.32, 3.17, 3.74, 2.47, 0.82)
      spray(1.38, 3.75, 2.32, 4.11, 3.49, 2.83, 0.47)
      spray(0.06, 4.86, 3, -0.51, 5.07, 4.53, 0.83)
      spray(2.03, 5.17, 4.04, 2.23, 5.12, 4.52, 0.9)
      spray(2.03, 5.17, 4.04, 3.54, 4.82, 3.78, 0.61)
    })
  )
}

export default {
  *paint(k) {
    terrain(k, () => ground(k))
    lamp(k, column, yaw, 6.1, 'metal:#929697')
    terrain(k, () =>
      k.at(column[0], 0, column[1], yaw, () => {
        k.cyl(0, 1.46, 0, 0.089, 0.096, 0.79, 'enamel:#a7a9a6', 10)
        k.cyl(0, 1.885, 0, 0.078, 0.089, 0.06, 'metal:#9c9d9a', 10)
      })
    )
    yield
    const [, line, depth, height] = plan.walls[0]
    thicket(k, line, depth, height, {
      core: ['#40592d', '#526734', '#394f2b'],
      rough: 0.075,
      sprays: 7,
      size: 0.39,
    })
    overhang(k)
  },
} satisfies Place
