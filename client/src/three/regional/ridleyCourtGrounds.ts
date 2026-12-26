import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import { broadTree } from './castleEndTrees'
import { course } from './newCourtStone'
import { level } from './newnhamFawcett'
import { bush, evergreen, hedge as clipped, laurel } from './newnhamPlanting'
import {
  brick,
  cover,
  face,
  hole,
  iron,
  light,
  pierced,
  quad,
  wall,
  type Light,
  type Point,
} from './ridleyEast'
import { at } from './ridleyEastPlan'
import {
  bench,
  chapel,
  dashwood,
  dashwoodPorch,
  fence,
  flagged,
  gardenWall,
  gardenWalls,
  hedge,
  lawns,
  paths,
  shed,
  shrubs,
  trees,
  turret,
  verge,
  wallGate,
  yardPier,
  yardWall,
} from './ridleyCourtPlan'
import { bench as seat } from './wychfieldParts'

// Dashwood House, the lawn and paths of the court of Ridley Hall, and the
// tall garden wall on Sidgwick Avenue. Sources and estimates stand in
// blocks/w138157375.ts and blocks/w138157371.ts.
const wallBrick = 'brick:#dcc6a4',
  coping = 'brick:#77787c',
  gate = 'matte:#a98a63',
  copper = 'matte:#9ccbb8',
  seam = '#b3dccb',
  white = '#eeece4',
  glass = 'glass:#3a444e'

/** Brick wall with a round coping of dark blue brick, in bays that follow the ground. */
function tall(k: Kit, a: Vec2, b: Vec2, h: number, depth: number) {
  const w = length(a, b),
    n = Math.max(1, Math.round(w / 3.2)),
    step = w / n
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * step
      k.box(x, (h - 0.12) / 2 - 0.15, 0, step + 0.01, h + 0.18, depth, wallBrick)
      k.box(x, 0.16, 0, step + 0.01, 0.5, depth + 0.1, wallBrick)
      k.box(x, h - 0.14, 0, step, 0.08, depth + 0.1, wallBrick)
      k.box(x, h - 0.06, 0, step, 0.1, depth + 0.13, coping)
      k.box(x, h + 0.02, 0, step, 0.08, depth * 0.62, coping)
    }
    // Joints of the coping bricks.
    for (let x = 0.12; x < w; x += 0.235) k.box(x, h - 0.03, 0, 0.016, 0.14, depth + 0.137, '#55565a')
  })
}
/** Oak boards on a frame, as a leaf from a to b. */
function boards(k: Kit, a: Vec2, b: Vec2, h: number) {
  const w = length(a, b),
    n = Math.max(3, Math.round(w / 0.15))
  rigid(k, k.ground((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.box(w / 2, h / 2 + 0.05, 0, w, h, 0.05, gate)
      for (let i = 1; i < n; i++)
        for (const s of [-1, 1]) k.box((i * w) / n, h / 2 + 0.05, s * 0.026, 0.012, h - 0.04, 0.006, '#6f5a3e')
      for (const y of [0.3, h - 0.2]) k.box(w / 2, y, -0.045, w, 0.12, 0.05, gate)
    })
  )
}

export function courtGrounds(k: Kit) {
  if (k.scope !== 'district') return
  terrain(k, () => {
    for (const ring of lawns) k.convexGround(ring.slice().reverse(), 0.008, 'grass:#78a556')
    for (const ring of paths) k.convexGround(ring.slice().reverse(), 0.014, 'asphalt:#bcb6aa')
    for (const ring of verge) for (const part of along(ring)) level(k, part, 0.008, 'asphalt:#b4afa7')
    timberShed(k)
    for (const ring of flagged) k.convexGround(ring.slice().reverse(), 0.018, 'flags:#cfc6b4')
    for (const line of gardenWalls)
      for (let i = 1; i < line.length; i++) tall(k, line[i - 1], line[i], gardenWall.height, gardenWall.depth)
    // The gate to Dashwood House stands open against its pier.
    const [x, z] = gardenWalls[1][0]
    boards(k, [x - 0.02, z + 0.24], [x - 0.12, z + 1.95], 2)
    // Wall across the yard with its pair of oak doors.
    const { x: u, north, south, height, doors } = yardWall
    tall(k, [u, north + 0.3], [u, doors[0]], height, 0.34)
    tall(k, [u, doors[1]], [u, south], height, 0.34)
    rigid(k, k.ground(u, (doors[0] + doors[1]) / 2), () => {
      const m = (doors[0] + doors[1]) / 2,
        w = doors[1] - doors[0]
      k.box(u, height - 0.2, m, 0.34, 0.4, w + 0.02, brick)
      k.box(u, height + 0.02, m, 0.47, 0.1, w, coping)
    })
    const m = (doors[0] + doors[1]) / 2
    boards(k, [u, m - 0.01], [u, doors[0]], height - 0.46)
    boards(k, [u, doors[1]], [u, m + 0.01], height - 0.46)
    rigid(k, k.ground(...yardPier.at), () => {
      const [x, z] = yardPier.at,
        { width: w, top } = yardPier
      k.box(x, top / 2 - 0.2, z, w, top + 0.2, w, wallBrick)
      k.box(x, 0.2, z, w + 0.1, 0.6, w + 0.1, wallBrick)
      k.box(x, top - 0.02, z, w + 0.12, 0.12, w + 0.12, coping)
      k.box(x, top + 0.08, z, w - 0.06, 0.1, w - 0.06, coping)
    })
    clipped(k, hedge.a, hedge.b, hedge.height, hedge.depth, laurel)
    boarded(k)
    const r = rng(17),
      to = at(chapel.south)
    for (const [u, v, w, h, gold] of shrubs) {
      const [x, z] = to(u, v)
      if (gold)
        rigid(k, k.ground(x, z), () =>
          leafyShrub(k, [x, 0, z], w, h, foliage('#c9b52c'), { seed: 5, size: 0.4 })
        )
      else bush(k, r, x, z, w, h, evergreen)
    }
    const [bx, bz] = to(bench.u, bench.v)
    rigid(k, k.ground(bx, bz), () => k.at(bx, 0.02, bz, turret.yaw, () => seat(k, bench.w, 'matte:#a5794f')))
  })
  for (const { at, h, r, dark } of trees)
    broadTree(k, {
      at,
      h,
      r,
      clear: dark ? 2.4 : 3.2,
      girth: h / 48,
      tints: dark ? ['#6f8f5f', '#5f7f54', '#7d9a68'] : ['#9ab46c', '#abc37c', '#8ba65e'],
      bark: '#6a6155',
      limbs: 20,
      sprays: 62,
      size: 0.9,
      tight: 0.95,
    })
}

/** A strip cut across into parts of about four metres, so that it keeps to the slope. */
const along = ([a, b, c, d]: Vec2[]): Vec2[][] => {
  const n = Math.round(length(a, b) / 4),
    on = (p: Vec2, q: Vec2, t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  return Array.from({ length: n }, (_, i) => [
    on(a, b, i / n),
    on(a, b, (i + 1) / n),
    on(d, c, (i + 1) / n),
    on(d, c, i / n),
  ])
}
function timberShed(k: Kit) {
  const { west, east, north, south, eaves, ridge } = shed,
    w = east - west,
    d = south - north,
    boards = 'matte:#4b423b'
  rigid(k, k.ground((west + east) / 2, (north + south) / 2), () => {
    for (const [a, b] of [
      [
        [west, south],
        [east, south],
      ],
      [
        [east, south],
        [east, north],
      ],
      [
        [east, north],
        [west, north],
      ],
      [
        [west, north],
        [west, south],
      ],
    ] as [Vec2, Vec2][])
      wall(k, a, b, (l) => {
        const gable = Math.abs(l - w) < 0.01
        pierced(
          k,
          0,
          l,
          -0.3,
          gable
            ? [
                [0, eaves],
                [l / 2, ridge],
                [l, eaves],
              ]
            : eaves,
          boards
        )
        const n = Math.round(l / 0.32)
        for (let i = 0; i <= n; i++) {
          const x = (i * l) / n,
            high = gable ? eaves + (1 - Math.abs((2 * x) / l - 1)) * (ridge - eaves) : eaves
          k.box(x, (high - 0.35) / 2, 0.012, 0.035, high + 0.3, 0.03, '#3a332d')
        }
      })
    for (const s of [-1, 1]) {
      const run = w / 2 + 0.25,
        rise = ((ridge - eaves) * run) / (w / 2)
      k.box((west + east) / 2 + (s * run) / 2, ridge - rise / 2 + 0.05, (north + south) / 2, Math.hypot(run, rise), 0.07, d + 0.4, 'felt:#5b5650', 0, 0, -s * Math.atan2(rise, run)) // prettier-ignore
    }
  })
}

/** Close boarded fence with concrete posts. */
function boarded(k: Kit) {
  const { a, b, height: h } = fence,
    w = length(a, b),
    n = Math.round(w / 2.7),
    step = w / n
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * step
      k.box(x, h / 2 + 0.05, 0, step, h - 0.1, 0.04, '#b7ab95')
      for (let j = 0; j < 12; j++)
        k.box(
          (i + (j + 0.5) / 12) * step,
          h / 2 + 0.05,
          0.02,
          0.07,
          h - 0.1,
          0.03,
          j % 2 ? '#c2b69f' : '#ada18b'
        )
      k.box(i * step, h / 2, 0, 0.12, h + 0.2, 0.12, '#c4c1b8')
    }
  })
}

/** Windows in white timber, side by side under one head. */
function strip(k: Kit, o: Light, panes: number) {
  const { x, w, sill, spring: head } = o,
    z = -0.08,
    step = w / panes
  quad(k, [x - w / 2, sill, z], [x + w / 2, sill, z], [x + w / 2, head, z], [x - w / 2, head, z], glass)
  for (let i = 0; i <= panes; i++) {
    const u = x - w / 2 + i * step
    k.box(
      i === 0 ? u + 0.035 : i === panes ? u - 0.035 : u,
      (sill + head) / 2,
      z + 0.03,
      0.07,
      head - sill,
      0.07,
      white
    )
  }
  for (const y of [sill + 0.035, head - 0.035]) k.box(x, y, z + 0.03, w, 0.07, 0.07, white)
  k.box(x, head - 0.42, z + 0.03, w, 0.05, 0.06, white)
  k.box(x, sill - 0.04, 0.02, w + 0.1, 0.07, 0.16, '#c9c0ae')
}

const red = 'brick:#d9a78b'
/** The fascia of green copper leans in from the eaves to a flat roof. */
export function dashwoodHouse(k: Kit, base: number) {
  const [sw, se, ne, nw] = dashwood
  const high = (x: number, w = 1.9) => light(x, w, 4.3, 5.72, 0, 0.09, red),
    low = (x: number, w = 1.9) => light(x, w, 1.15, 2.6, 0, 0.09, red)
  const sides: [Vec2, Vec2, Light[], Light?][] = [
    [sw, se, [1.7, 4.55, 7.4].flatMap((x) => [high(x), low(x)])],
    [se, ne, [...[1.55, 4.55, 7.15, 9.75].map((x) => high(x)), ...[4.95, 7.4, 9.75].map((x) => low(x))]],
    [
      ne,
      nw,
      [...[1.7, 4.6, 7.5].map((x) => high(x)), low(1.5, 1.5), low(7.3)],
      light(3.6, 1.5, base, 2.45, 0, 0.3, red),
    ],
    [nw, sw, [1.5, 4.25, 7, 9.7].flatMap((x) => [high(x), low(x)])],
  ]
  for (const [a, b, lights, door] of sides)
    wall(k, a, b, (w) => {
      pierced(k, 0, w, base, 6, red, door ? [...lights, door] : lights)
      for (const o of lights) strip(k, o, 3)
      // Pale panels join the upper windows below the eaves.
      k.box(w / 2, 5.86, 0.012, w, 0.24, 0.03, white)
      k.box(w / 2, 3.25, 0.01, w, 0.09, 0.03, '#c9a58d')
      if (door) entrance(k, door, base)
      const n = Math.round(w / 0.52)
      for (let i = 0; i <= n; i++) {
        const u = -0.3 + (i * (w + 0.6)) / n,
          t = Math.min(Math.max(u, 0.8), w - 0.8)
        k.rod(u, 6.08, 0.36, t, 7.28, -0.78, 0.022, seam, 4)
      }
      for (const x of [0.35, w - 0.35]) k.rod(x, 0, 0.07, x, 5.9, 0.07, 0.045, '#5d6361', 6)
    })
  course(
    k,
    dashwood,
    [
      [0, 5.96],
      [0.34, 5.96],
      [0.36, 6.08],
      [-0.78, 7.28],
      [-0.86, 7.3],
    ],
    copper,
    { closed: true }
  )
  const c: Vec2 = [(sw[0] + ne[0]) / 2, (sw[1] + ne[1]) / 2]
  cover(k, dashwood.map(([x, z]): Vec2 => [x + (c[0] - x) * 0.165, z + (c[1] - z) * 0.165]), 7.27, '#8a9a94') // prettier-ignore
  // Brick stack near the east side.
  k.box(-497.4, 7.7, 418.6, 1.15, 1.3, 0.7, brick)
  k.box(-497.4, 8.3, 418.6, 1.27, 0.12, 0.82, 'brick:#b98468')
  for (const s of [-1, 1]) k.cyl(-497.4 + s * 0.28, 8.5, 418.6, 0.1, 0.13, 0.34, '#b9875f', 8)
  // Low porch towards the court.
  dashwoodPorch.slice(1).forEach((b, i) => {
    const a = dashwoodPorch[i]
    wall(k, a, b, (w) => {
      const door = i === 1 ? light(w / 2, 1.5, base, 2.4, 0, 0.3, red) : undefined
      pierced(k, 0, w, base, 3.65, red, door ? [door] : [])
      if (door) entrance(k, door, base)
      k.box(w / 2, 3.72, 0.03, w + 0.2, 0.26, 0.26, white)
    })
  })
  cover(k, dashwoodPorch, 3.8, '#8f9692')
}
function entrance(k: Kit, { x, w, spring: head }: Light, base: number) {
  const z = -0.24
  quad(k, [x - w / 2, base, z], [x + w / 2, base, z], [x + w / 2, head, z], [x - w / 2, head, z], glass)
  for (const u of [-w / 2 + 0.04, w * 0.16, w / 2 - 0.04])
    k.box(x + u, (base + head) / 2, z + 0.03, 0.08, head - base, 0.08, white)
  for (const y of [0.12, 0.95, head - 0.05]) k.box(x, y, z + 0.03, w, 0.1, 0.07, white)
  k.box(x + w * 0.08, 1.05, z + 0.1, 0.03, 0.3, 0.05, iron)
  k.box(x, -0.02, 0.2, w + 0.3, 0.12, 0.9, 'flags:#cfc6b4')
}
