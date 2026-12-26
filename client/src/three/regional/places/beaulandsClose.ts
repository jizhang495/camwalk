import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import { parkedCar } from '../parking'
import { along, boardFence, gardenWall, hedge, lampColumn, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { sapling, thicket } from '../ruralParts'
import {
  airer,
  axis,
  bayAt,
  bays,
  beds,
  beside,
  bollards,
  cars,
  court,
  fence,
  half,
  hedges,
  kerbAt,
  lamps,
  railing,
  robinia,
  walls,
} from './plans/beaulandsClose'

// Paint, paving and small things of Beaulands Close. The pictures are named in the plan. The
// pavements lie level with the road between flush edging stones, as on the road picture.
const road = 'asphalt:#a49e95',
  path = 'asphalt:#99938b',
  blocks = 'pavers:#f3e9d6',
  edging = 'stone:#d2ccbf',
  yellow = 'marking:#cfae4f',
  white = 'marking:#dfddd3',
  brick = coat('gault:#b79a6b').tint,
  red = coat('brick:#a85a3f').tint,
  steel = 'metal:#a9aeb0',
  soil = 'soil:#4a3a2d',
  black = '#26282a'

const course = (k: Kit, points: Vec2[], wide: number, finish: string, y = -0.008) =>
  along(k, points, 6, (size) => k.box(0, y, 0, size + 0.01, 0.006, wide, finish))
/** Part of the kerb line between two longitudes, with the bends between them. */
const kerb = (from: number, to: number, right: number): Vec2[] => [
  kerbAt(from, right),
  ...beside(right, 7).filter(([x]) => x > from + 0.2 && x < to - 0.2),
  kerbAt(to, right),
]

function* ground(k: Kit) {
  const [north, south] = [beside(-half), beside(half)]
  for (let i = 1; i < axis.length; i++) {
    pave(k, [north[i - 1], north[i], south[i], south[i - 1]], -0.014, road)
    yield
  }
  // Turning space at the east end.
  pave(k, [north[12], [1034.4, -825.9], [1034.2, -820.6], south[12]], -0.015, road)
  // A strip beside the north kerb, and planting between it and the wall.
  pave(k, [...kerb(969.4, 1031, -half), ...kerb(969.4, 1031, -3.45).reverse()], 0.01, path)
  pave(k, [...beside(-half, 0, 6), ...beside(-4.2, 0, 6).reverse()], 0.01, path)
  yield
  for (const { from, count, deep } of bays) {
    pave(
      k,
      [bayAt(from, 0, 0), bayAt(from, count, 0), bayAt(from, count, deep), bayAt(from, 0, deep)],
      0.004,
      blocks
    )
    for (let i = 0; i <= count; i++)
      course(k, [bayAt(from, i, 0.3), bayAt(from, i, deep - 0.25)], 0.08, white, 0.008)
    yield
  }
  pave(k, court, 0.004, blocks)
  for (const [line, high] of [
    [kerb(951, 1030, half), 0.1],
    [kerb(951, 1031, -half), 0.13],
    [beside(-half, 0, 6), 0.11],
  ] as [Vec2[], number][])
    along(k, line, 0.95, (size) => k.box(0, 0.012 - high / 2, 0, size - 0.008, high, 0.13, edging))
  yield
  for (const inset of [0.26, 0.4]) course(k, kerb(970, 1029, -half + inset), 0.055, yellow)
}

/** Upright bars between two rails, on a low wall with red bricks on edge. */
function rails(k: Kit) {
  gardenWall(k, railing, 0.3, brick, red, 0.24)
  along(k, railing, 2, (size, _i, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.75, 0, 0.05, 0.95, 0.05, steel)
    for (const y of [0.45, 1.18]) k.box(0, y, 0, size, 0.04, 0.045, steel)
    const n = Math.round(size / 0.12)
    for (let i = 1; i < n; i++) k.box(-size / 2 + (i * size) / n, 0.815, 0, 0.014, 0.72, 0.014, steel)
  })
}

const petals = ['#b9655c', '#cfae90', '#c29c50', '#9c3a3c', '#cdbdb0']
/** Oval of dark soil with standing roses. */
function roses(k: Kit, [[x, z], long, wide, turn]: (typeof beds)[number], b: number) {
  const [c, s] = [Math.cos(turn), Math.sin(turn)]
  const spot = (u: number, v: number): Vec2 => [x + u * c + v * s, z - u * s + v * c]
  pave(
    k,
    Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2
      return spot(Math.cos(a) * long, Math.sin(a) * wide)
    }),
    0.012,
    soil
  )
  const n = Math.round(long * 5)
  for (let i = 0; i < n; i++) {
    const a = i * 2.4,
      r = Math.sqrt((i + 0.5) / n) * 0.82,
      [px, pz] = spot(Math.cos(a) * long * r, Math.sin(a) * wide * r),
      high = 0.5 + ((i * 7) % 5) * 0.09
    rigid(k, k.ground(px, pz), () => {
      leafyShrub(k, [px, -0.03, pz], 0.62, high, foliage(i % 3 ? '#54703f' : '#6a7a45'), { seed: i + b })
      for (let j = 0; j < 5; j++)
        k.ball(
          px + Math.cos(j * 2.4 + i) * (0.12 + 0.03 * j),
          high * (0.94 - 0.07 * j),
          pz + Math.sin(j * 2.4 + i) * (0.12 + 0.03 * j),
          0.03,
          0.022,
          0.03,
          petals[(i + b) % petals.length]
        )
    })
  }
}

/** Rotary airer in the yard, folded out. */
function dryer(k: Kit) {
  terrain(k, () =>
    k.at(airer[0], 0, airer[1], 0.4, () => {
      k.cyl(0, 0.8, 0, 0.025, 0.025, 1.7, steel, 8)
      for (let i = 0; i < 4; i++) {
        const [c, s] = [Math.cos((i * Math.PI) / 2), Math.sin((i * Math.PI) / 2)]
        k.rod(0, 1.15, 0, c * 1.35, 1.62, s * 1.35, 0.013, steel, 5)
        for (const r of [0.5, 0.85, 1.25]) {
          const y = 1.15 + (r / 1.35) * 0.47
          k.rod(c * r, y, s * r, -s * r, y, c * r, 0.004, '#c9ced0', 3)
        }
      }
    })
  )
}

function* paint(k: Kit) {
  yield* ground(k)
  yield
  for (const { line, height } of walls) {
    gardenWall(k, line, height, brick, red, 0.24)
    yield
  }
  rails(k)
  dryer(k)
  yield
  boardFence(k, fence, 1.7, '#9a7f5a')
  yield
  for (const { line, depth, height, loose } of hedges) {
    if (loose) thicket(k, line, depth, height, { sprays: 4 })
    else hedge(k, line, height, depth, '#4c6b38')
    yield
  }
  for (const [i, bed] of beds.entries()) {
    roses(k, bed, i)
    yield
  }
  // Lavender between the kerb and the garden wall.
  for (let x = 972; x < 984.5; x += 1.1) {
    const [px, pz] = kerbAt(x, -4.15)
    rigid(k, k.ground(px, pz), () =>
      leafyShrub(k, [px, -0.03, pz], 0.85, 0.5, foliage(Math.round(x) % 3 ? '#8a86a6' : '#7f8f6a'), { seed: x })
    )
  }
  yield
  absolute(k, () => {
    const [x, z] = robinia,
      y = terrainHeight(x, z)
    k.cyl(x, y + 1.3, z, 0.075, 0.11, 2.8, 'foliage:#8b8172', 9)
  })
  sapling(k, robinia[0], robinia[1], 6.9, 5.4, ['#b7c545', '#c6cf57', '#a5b83f'])
  yield
  for (const p of lamps) lampColumn(k, ...p, 0, 5.2)
  for (const [x, z] of bollards)
    terrain(k, () =>
      k.at(x, 0, z, 0, () => {
        k.cyl(0, 0.38, 0, 0.07, 0.07, 0.9, black, 12)
        k.cyl(0, 0.87, 0, 0.062, 0.062, 0.12, '#e5e0cc', 12)
        k.cyl(0, 0.95, 0, 0.075, 0.075, 0.05, black, 12)
      })
    )
  yield
  for (const { at: centre, yaw, paint: tint, scale } of cars) {
    parkedCar(k, { centre, yaw, scale, height: tint % 2 ? 1.05 : 0.982, paint: tint })
    yield
  }
}
export default { paint } satisfies Place
