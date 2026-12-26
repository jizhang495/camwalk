import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { paintAvenueTree } from '../avenueTrees'
import { parkedCar } from '../parking'
import { along, boardFence, hedge, lampColumn, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { offset } from '../yardPlan'
import { noWaiting, paintYard, stand, stripe } from '../yardParts'
import plan, {
  aprons,
  axis,
  bays,
  cars,
  deadEnd,
  lamps,
  namePlate,
  roadside,
  shrubs,
  whitebeams,
  yard,
} from './plans/brackynGreen'

// What stands between the homes of Brackyn Road, the loop of Corrie Road and the west
// part of Davy Road. The street files have the homes, their gardens and the grass at the kerbs.
//
// Verges, tarmac footways, white panels, pales, lamps, lines and signs of Brackyn Road, 2020 and 2022:
// https://www.geograph.org.uk/photo/6622748 https://www.geograph.org.uk/photo/7335544
// The board fence, bins, yellow lines and the start of the parking bay, February 2020: https://www.geograph.org.uk/photo/6399007
// Shrubs, rowans and the block paving before 46, July 2023:
// https://www.geograph.org.uk/photo/7548878
//
// Estimates: how far the lines and the bay run, lamps away from the main arm, shrubs which no photograph shows, how many
// cars stand in the court, and the finish of the garage yard. An aerial view shows it grey.
const tarmac = 'asphalt:#a5a29d'

/** Upright pales between posts, a hand apart. */
function pales(k: Kit, line: Vec2[], height: number, tint: string) {
  along(k, line, 2.4, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, height / 2, 0, 0.09, height + 0.1, 0.09, tint)
    for (const y of [0.3, height - 0.25]) k.box(0, y, 0.03, size, 0.08, 0.035, tint)
    const n = Math.round(size / 0.145)
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) / n - 0.5) * size, height / 2 + 0.03, 0.06, 0.095, height - 0.06, 0.02, tint)
  })
}
/** White rendered panels between slim posts. */
function panels(k: Kit, line: Vec2[], height: number) {
  along(k, line, 1.9, (size) => {
    k.box(0, height / 2 - 0.05, 0, size - 0.03, height + 0.1, 0.09, 'render:#ecebe6')
    k.box(-size / 2, height / 2, 0, 0.06, height + 0.06, 0.12, '#dcdbd5')
  })
}
/** Lines on the main arm, all of them seen in the photographs. */
function* markings(k: Kit) {
  // Each line stops at the edge of Coleridge Road.
  const mouth = 3.1
  noWaiting(k, axis, [7.5, 131], -2.95)
  yield
  noWaiting(k, axis, [7.5, 36], 2.95)
  yield
  stripe(k, axis, [mouth + 0.9, mouth + 5], 0)
  stripe(k, axis, [11, 138], 0, { dash: 2, gap: 3 })
  yield
  // Give-way lines: two for traffic coming out, one across the way in.
  const across = (s: number, from: number, to: number) => {
    const [a, b] = [offset(axis, s, 0), offset(axis, s, 1)]
    stripe(k, [a, b], [from, to], 0, { wide: 0.2, dash: 0.6, gap: 0.3 })
  }
  for (const s of [mouth, mouth + 0.45]) across(s, 0, 3.3)
  across(mouth, -3.6, -0.4)
  yield
  // Parking bay on the north side.
  const [near, far, r] = [50, 118, 1.05]
  stripe(k, axis, [near, far], r, { dash: 1, gap: 1 })
  for (const s of [near, far]) stripe(k, [offset(axis, s, 0), offset(axis, s, 1)], [r, 2.8], 0)
}
const plate = { font: 'Arial,sans-serif', weight: 700, height: 0.6, border: false }
/** Dead-end sign facing Coleridge Road, and the name of the road on two short posts. */
function signs(k: Kit) {
  const [[x, z], [u, v]] = axis
  stand(k, deadEnd, Math.atan2(x - u, z - v), () => {
    k.cyl(0, 1.2, 0, 0.038, 0.038, 2.5, 'metal:#8d9292', 8)
    k.box(0, 2.1, 0.05, 0.6, 0.6, 0.02, '#e9e9e4')
    k.box(0, 2.1, 0.062, 0.56, 0.56, 0.006, '#1f5aa6')
    k.box(0, 2.01, 0.067, 0.1, 0.36, 0.006, '#eceae4')
    k.box(0, 2.23, 0.067, 0.34, 0.12, 0.008, '#c03530')
  })
  stand(k, namePlate.at, namePlate.yaw, () => {
    for (const s of [-1, 1]) k.box(s * 0.42, 0.35, -0.03, 0.07, 0.75, 0.05, '#3f4243')
    k.box(0, 0.6, 0.005, 1.15, 0.24, 0.02, '#efeee9')
    k.sign(0, 0.6, 0.018, 1.1, 0.2, 'BRACKYN ROAD', '#efeee9', '#1f2021', 0, plate)
  })
}

export default {
  // Tarmac paths over the greens.
  ribbon(k, _f, _i, { point }) {
    const [l, r] = [0.95, -0.95].map((side) => [point(0, side, -0.021), point(1, side, -0.021)])
    k.tri(l[0], l[1], r[1], tarmac)
    k.tri(l[0], r[1], r[0], tarmac)
  },
  *paint(k) {
    for (const ring of aprons) pave(k, ring, -0.026, 'asphalt:#b8b2aa')
    for (const ring of bays) pave(k, ring, -0.018, 'herringbone:#b08378')
    yield
    const lines = new Map(plan.walls.map(([name, line, , height]) => [name, { line, height }]))
    const wall = (name: string) => lines.get(name)!
    pales(k, wall('pales').line, wall('pales').height, 'matte:#6d4a38')
    yield
    boardFence(k, wall('boards').line, wall('boards').height, '#ab8655')
    yield
    panels(k, wall('panels').line, wall('panels').height)
    yield
    hedge(k, wall('hedge').line, wall('hedge').height, 1.1, '#4d7038')
    yield
    for (const [[x, z], [u, v]] of lamps) lampColumn(k, x, z, Math.atan2(u - x, v - z), 6)
    yield
    for (const [i, [x, z, size]] of shrubs.entries())
      shrub(k, x, z, size, ['#4f7038', '#5f7f45', '#6d8a4c'][i % 3])
    yield
    yield* markings(k)
    signs(k)
    yield* paintYard(k, yard)
    for (const tree of [...whitebeams, ...roadside]) {
      paintAvenueTree(k, tree)
      yield
    }
    for (const { at, yaw, paint } of cars) {
      parkedCar(k, { centre: at, yaw, scale: 1 - (paint % 3) * 0.058, height: paint % 2 ? 1.05 : 0.982, paint })
      yield
    }
  },
} satisfies Place
