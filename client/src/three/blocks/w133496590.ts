import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { clump, foliage, leafyShrub } from '../plants'
import { ground } from '../regional/catharineParts'
import { broadTree } from '../regional/castleEndTrees'
import { cavendish as plan, frontOf } from '../regional/catharinePlan'
import { endWall, flank, row, scroll, sideWing, yellow, type Home } from '../regional/cavendishRow'
import { onFront, type Site } from '../regional/gwydirParts'
import { railings } from '../regional/parkerParts'
import { parkedCar } from '../regional/parking'
import { boardFence, gardenWall, lampColumn } from '../regional/placeParts'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// 19 to 33 Cavendish Place, eight homes in the east row, with no. 19 at the
// north end. cavendishRow.ts names the photographs and draws the design which
// the three rows share.
// The pictures of September 2025 show nos 19 and 21 set back, the curved walls
// at the north end and at the step, the door of no. 23, the maple in autumn
// colours between the drives, the lamp at the kerb, the red car and the walled bed
// at the corner with its tall evergreen. The size of the bed is an estimate. The wing at the
// south end is known from the survey and from its twin at no. 16. The colours
// of the doors from no. 25 on are estimates, taken from the row opposite.
const { step, count, back, deep, yard, wing } = plan
const doors = ['#a3bfc6', '#a3bfc6', '#3a86bd', '#2b3d63', '#e3ddc6', '#43564c', '#b7a19a', '#2b3d63']
const homes: Home[] = doors.map((door, i) => ({ door, set: back[i] }))

function yards(k: Kit) {
  for (let i = 0; i <= count; i++) {
    const v = i <= 2 ? deep + back[0] : deep
    boardFence(
      k,
      [
        [i * step, -v],
        [i * step, -yard],
      ],
      1.7,
      '#6f4335'
    )
    if (i < count)
      ground(
        k,
        0.012,
        'flags:#a9a196',
        [i * step + 0.05, -deep - back[i]],
        [(i + 1) * step - 0.05, -deep - back[i]],
        [(i + 1) * step - 0.05, -deep - back[i] - 3],
        [i * step + 0.05, -deep - back[i] - 3]
      )
  }
  boardFence(
    k,
    [
      [count * step, -yard],
      [0, -yard],
    ],
    1.7,
    '#6f4335'
  )
}
/** Block paving for one car before each home, with low shrubs and lavender under the windows. */
function forecourt(k: Kit, s: Site) {
  const out = 6.4,
    end = count * step + wing.wide
  ground(k, 0.012, 'setts:#c6bfb0', [0, -back[0]], [2 * step, -back[0]], [2 * step, out], [0, out])
  ground(k, 0.012, 'setts:#c6bfb0', [2 * step, 0], [end, 0], [end, out], [2 * step, out])
  // Darker setts at the kerb, which runs a little askew to the row.
  ground(k, 0.012, 'setts:#8d8981', [0, out], [end, out], [end, plan.kerb[1]], [0, plan.kerb[0]])
  const leaf = [foliage('#6d8450'), foliage('#83946a'), foliage('#5c7444')]
  for (let i = 0; i < count; i++) {
    const x = i * step,
      z = -back[i] + 0.42
    ground(
      k,
      0.03,
      'soil:#6a5a49',
      [x + 0.55, -back[i]],
      [x + 2.45, -back[i]],
      [x + 2.45, -back[i] + 0.85],
      [x + 0.55, -back[i] + 0.85]
    )
    for (const [u, size, high] of [
      [0.85, 0.62, 0.8],
      // The shrub at no. 21 reaches up beside its window.
      i === 1 ? [2.2, 0.95, 1.9] : [2.15, 0.7, 0.62 + (i % 3) * 0.2],
    ])
      leafyShrub(k, [x + u, s.grade(x + u, z), z], size, high, leaf[(i + (u > 1 ? 1 : 0)) % 3], {
        seed: i * 2 + u,
        cards: 26,
        sides: 5,
      })
    clump(k, [x + 1.5, s.grade(x + 1.5, z), z], 0.5, 0.75, i % 2 ? '#8f92a8' : '#8b9670', {
      seed: i,
      cards: 12,
      spikes: true,
    })
    // Planted strip between two drives.
    if (i % 2 === 0 || i === count - 1) continue
    const m = (i + 1) * step + (i === 1 ? 0.3 : 0)
    ground(k, 0.03, 'soil:#6a5a49', [m - 0.3, 0.9], [m + 0.3, 0.9], [m + 0.3, 4.3], [m - 0.3, 4.3])
    for (let j = 0; j < 5; j++) {
      const v = 1.25 + j * 0.68
      leafyShrub(k, [m, s.grade(m, v), v], 0.66, 0.5 + ((i + j) % 3) * 0.12, leaf[(i + j) % 3], {
        seed: i + j,
        cards: 18,
        sides: 5,
      })
    }
  }
}

/** Raised bed at the corner of no. 19, in a low curved wall with railings: a tall evergreen among shrubs. */
function planter(k: Kit, s: Site) {
  const line = plan.planter.map(([u, v]): Vec2 => [u, -v])
  gardenWall(k, line, 0.42, yellow.tint, 'stock:#c9b58a', 0.2)
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    railings(k, a, b, s.grade((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) + 0.46, 0.3)
  }
  ground(k, 0.03, 'soil:#6a5a49', ...line.slice(1))
  const shrubs: [number, number, number, number, string][] = [
    [0.95, 2.6, 2, 5.6, '#66805f'],
    [1.75, 2.2, 1.25, 1.35, '#6f8a45'],
    [0.85, 3.05, 1.35, 1.95, '#7d8a45'],
    [1.75, 3.3, 1.3, 1.55, '#57733c'],
    [1.25, 4.3, 1.5, 1.4, '#7a7a3e'],
  ]
  for (const [i, [u, z, wide, high, tint]] of shrubs.entries())
    leafyShrub(k, [u, s.grade(u, z), z], wide, high, foliage(tint), {
      seed: 40 + i,
      cards: i ? 90 : 300,
      sides: i ? 6 : 8,
    })
}

export default {
  id: 'w133496590',
  name: '19 to 33 Cavendish Place',
  view: [1894.4, 346, 1905.4, 349.8, 3.8],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      const turn = 2 * step,
        end = count * step
      row(k, s, { from: 0, step, homes, pipes: [1, 3, 5, 7] })
      // North end, the step between nos 21 and 23, and the south end.
      endWall(k, s, 0, -back[0], scroll(), 'left')
      flank(k, s, 0, -back[0], false)
      endWall(k, s, turn, 0, scroll(back[0]), 'left')
      flank(k, s, turn, -back[0], true, 8.2)
      endWall(k, s, end - 0.3, 0, scroll(), 'right')
      flank(k, s, end, 0, true)
      sideWing(k, s, end, 0, wing.wide, wing.deep)
      yards(k)
      forecourt(k, s)
      if (k.scope !== 'building') planter(k, s)
    })
    const at = frontOf(plan.id, plan.edge)
    if (!at || k.scope === 'building') return true
    const yaw = yawOf(at(0, 0), at(1, 0))
    lampColumn(k, ...at(...plan.lamp), yaw, 5, 'metal:#8d9292')
    const { u, v } = plan.car
    terrain(k, () => parkedCar(k, { centre: at(u, v), yaw, paint: 0, scale: 1, height: 1 }))
    broadTree(k, {
      at: at(...plan.tree.at),
      h: 7,
      r: 2.6,
      girth: plan.tree.girth,
      clear: 1.8,
      limbs: 17,
      sprays: 74,
      size: 0.54,
      // Bright, because the scanned leaf is green.
      tints: ['#ffbe6e', '#f7a552', '#ffd08a', '#e2904c', '#d6c878'],
      bark: '#75695c',
      stems: 3,
    })
    return true
  },
} satisfies BuildingDetail
