import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import { along, boardFence, garageDoor, gardenWall, hedge, pave, pitched } from '../placeParts'
import type { Place } from '../placePainters'
import {
  beside,
  corners,
  flank,
  forsythia,
  front,
  garages,
  garden,
  gate,
  picket,
  six,
  type Garage,
} from './plans/belvoirNorth'

// Garages, garden ends and the garden of 6 Belvoir Road. The pictures are named in the plan.
const buff = coat('gault:#b79f74').tint,
  worn = coat('gault:#a9946c').tint,
  brown = coat('brick:#87644e').tint,
  tiled = 'concrete:#7b6a5c',
  slab = 'stone:#c4b69c',
  tarmac = 'asphalt:#99938b',
  iron = 'metal:#1e2022',
  stain = ['#4a3527', '#54402f', '#402e22', '#5a4433', '#493829'].map((c) => 'matte:' + c)

/** Dark upright boards in four leaves under a beam. */
function doors(k: Kit, x: number, wide: number, high: number) {
  k.box(x, high + 0.11, 0.02, wide + 0.5, 0.2, 0.09, 'matte:#5b4a38')
  k.box(x, high / 2, 0.015, wide, high, 0.03, 'matte:#251b15')
  const n = Math.round(wide / 0.15),
    step = wide / n
  for (let i = 0; i < n; i++) {
    const gap = i % Math.round(n / 4) ? 0.008 : 0.03
    k.box(
      x - wide / 2 + (i + 0.5) * step,
      high / 2 + 0.03,
      0.045,
      step - gap,
      high - 0.07,
      0.03,
      stain[(i * 3 + (i >> 2)) % stain.length]
    )
  }
}
function garage(k: Kit, { at: [x, z], yaw, wide, deep, eaves, ridge }: Garage, pier: boolean) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      const t = 0.22,
        opening = wide * 0.72,
        shift = pier ? 0.35 : 0,
        high = 2.18
      // Side and rear walls, and the front round the doors.
      for (const s of [-1, 1])
        k.box((s * (wide - t)) / 2, eaves / 2 - 0.15, -deep / 2, t, eaves + 0.3, deep, buff)
      k.box(0, eaves / 2 - 0.15, t / 2 - deep, wide - 2 * t, eaves + 0.3, t, buff)
      const [l, r] = [shift - opening / 2, shift + opening / 2]
      k.box((-wide / 2 + l) / 2, eaves / 2 - 0.15, -t / 2, l + wide / 2, eaves + 0.3, t, buff)
      k.box((wide / 2 + r) / 2, eaves / 2 - 0.15, -t / 2, wide / 2 - r, eaves + 0.3, t, buff)
      k.box(shift, (high + 0.2 + eaves) / 2, -t / 2, opening, eaves - high - 0.2, t, buff)
      if (pier) k.at(0, 0, -0.14, 0, () => doors(k, shift, opening, high))
      else {
        k.box(0, high + 0.1, -0.12, opening, 0.2, 0.1, '#d9d6cc')
        garageDoor(k, 0, 0, opening - 0.14, '#9aa09c', '#d9d6cc')
      }
      k.at(0, 0, -deep / 2, Math.PI / 2, () =>
        pitched(k, {
          w: deep / 2,
          d: wide / 2,
          eaves,
          ridge,
          finish: tiled,
          wall: buff,
          over: 0.12,
          verge: 0.05,
          trim: '#6f6455',
        })
      )
      if (!pier) return
      // The pier at the garden path has two projecting courses below its top.
      k.box(-wide / 2 + 0.22, 1.1, 0.19, 0.46, 2.6, 0.4, worn)
      for (const [y, out] of [
        [2.28, 0.05],
        [2.36, 0.1],
      ])
        k.box(-wide / 2 + 0.22, y, 0.19, 0.46 + out, 0.08, 0.4 + out, worn)
      k.box(-wide / 2 + 0.22, 2.42, 0.19, 0.5, 0.05, 0.44, 'stone:#aaa18f')
    })
  )
}

/** Flat bars and round uprights, hung on the wall of 1. */
function bars(k: Kit) {
  along(k, gate, Infinity, (size) => {
    for (const y of [0.12, 1, 1.86]) k.box(0, y, 0, size, 0.035, 0.012, iron)
    for (const x of [-size / 2 + 0.03, size / 2 - 0.03]) k.box(x, 0.98, 0, 0.045, 1.8, 0.03, iron)
    const n = Math.round(size / 0.11)
    for (let i = 1; i < n; i++) k.cyl(-size / 2 + (i * size) / n, 1, 0, 0.007, 0.007, 1.74, iron, 5)
    k.box(0.05, 1.02, 0.015, 0.12, 0.1, 0.03, iron)
  })
}

/** Pointed white pales on two rails. */
function pickets(k: Kit) {
  const white = 'matte:#e6e5df'
  along(k, picket, 1.9, (size) => {
    k.box(-size / 2, 0.5, -0.04, 0.09, 1.1, 0.09, white)
    k.box(size / 2, 0.5, -0.04, 0.09, 1.1, 0.09, white)
    for (const y of [0.28, 0.74]) k.box(0, y, -0.01, size, 0.07, 0.03, white)
    const n = Math.round(size / 0.14)
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) / n - 0.5) * size
      k.box(u, 0.48, 0.015, 0.07, 0.84, 0.018, white)
      k.tri([u - 0.035, 0.9, 0.024], [u + 0.035, 0.9, 0.024], [u, 0.98, 0.024], white)
      k.tri([u + 0.035, 0.9, 0.006], [u - 0.035, 0.9, 0.006], [u, 0.98, 0.006], white)
    }
  })
}

/** Low leaves over the whole garden of 6 between the path and the wall of 8. */
function* planting(k: Kit) {
  const leaves = ['#76994f', '#86ab5a', '#658a48', '#93b264'].map(foliage)
  pave(k, [six(-14.3, -4.45), six(-2.75, -4.45), six(-2.75, -8.6), six(-14.3, -8.6)], 0.014, 'grass:#6f8f52')
  let i = 0
  for (let u = -13.8; u < -4.4; u += 0.72) {
    for (let v = -4.8; v > -8.3; v -= 0.68) {
      const [x, z] = six(u + ((i * 7) % 5) * 0.1, v + ((i * 11) % 7) * 0.05)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.05, z], 0.85 + (i % 3) * 0.12, 0.24 + (i % 5) * 0.045, leaves[(i * 5) % 4], {
          seed: i,
          cards: 22,
        })
      )
      i++
    }
    yield
  }
}
/** What grows behind the wall of 1: ivy and roses in one mound, and a clipped ball at the path. */
function mound(k: Kit) {
  for (const [along, right, wide, high, tint] of [
    [53.2, 6.9, 1.9, 1.9, '#5f7f45'],
    [52, 6.7, 1.7, 1.5, '#6f8a4c'],
    [52.7, 8, 1.5, 1.7, '#7b9455'],
    [49.95, 6.5, 0.75, 1.1, '#5d8a3f'],
  ] as [number, number, number, number, string][]) {
    const [x, z] = beside(along, right)
    rigid(k, k.ground(x, z), () => leafyShrub(k, [x, -0.03, z], wide, high, foliage(tint), { seed: along }))
  }
}

function* paint(k: Kit) {
  // Tarmac before the garage of 1, slabs to its gate and to the door of 6.
  const apron = corners(garages[0])
  pave(k, [apron[0], apron[1], beside(41, 5.2), beside(46.9, 5.2)], 0.012, tarmac)
  const other = corners(garages[1])
  pave(k, [other[0], other[1], beside(45.4, -5.2), beside(40.4, -5.2)], 0.012, tarmac)
  yield
  const path = (from: Vec2, to: Vec2, wide: number, rows: number) => {
    const long = Math.hypot(to[0] - from[0], to[1] - from[1])
    along(k, [from, to], long / rows, (size) => {
      for (const s of [-1, 1]) k.box(0, 0.002, (s * wide) / 4, size - 0.025, 0.03, wide / 2 - 0.02, slab)
    })
  }
  path(beside(48.35, 5.3), beside(48.35, 11.05), 1.05, 9)
  yield
  // The drive runs under the slabs, up to the pavement and the house.
  pave(k, [six(-15.9, -4.27), six(-15.75, -2.95), six(-2.65, -2.95), six(-2.65, -4.27)], 0, 'asphalt:#b9b3a5')
  path(six(-15.6, -3.68), six(-2.65, -3.68), 1.1, 21)
  pave(k, [six(-15.6, -2.95), six(-10.1, -2.95), six(-10.1, 0), six(-15.6, 0)], 0.012, 'asphalt:#b9b3a5')
  yield
  for (const [i, g] of garages.entries()) {
    garage(k, g, !i)
    yield
  }
  bars(k)
  for (const line of [front, flank]) gardenWall(k, line, 0.75, brown, brown, 0.23)
  gardenWall(k, garden.wall, 1.2, worn, 'stone:#a89d88')
  yield
  boardFence(k, garden.fence, 1.7, '#7d6c55')
  hedge(k, garden.hedge, 1.3, 0.8, '#4c6b38')
  yield
  pickets(k)
  yield* planting(k)
  mound(k)
  yield
  rigid(k, k.ground(...forsythia), () => {
    const [x, z] = forsythia
    leafyShrub(k, [x, -0.03, z], 1.9, 2.7, foliage('#b9a43c'), { seed: 3 })
    leafyShrub(k, [x - 0.8, -0.03, z - 0.2], 1.1, 1.3, foliage('#7f8f45'), { seed: 5 })
  })
}
export default { paint } satisfies Place
