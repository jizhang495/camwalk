import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel, pipe } from './cloughHall'
import { spokes } from './kennedyRange'
import { iron, red, rubbed, side, sides, wall, white, type Point } from './newnhamLibrary'

// The covered walk between Clough Hall and the Kennedy Building, and the
// summer house in the garden. See blocks/w176038889.ts and w160959029.ts.
const eave = 2.36,
  ridge = 3.32,
  brown = 'brick:#956f5a:#74533f:0.9'

// Bikeboy, 11 August 2024, Geograph 7848835. Moss covers much of the
// north slope. Keep the survey line and lift just the lower edge of each lap.
function tiledWalk(k: Kit, w: number, back: number) {
  const mid = back / 2
  const low = eave + 0.02
  const span = 0.24 - mid
  const slope = Math.hypot(span, ridge - low)
  const count = Math.round(slope / 0.1)
  const random = rng(176038889)
  const moss = ['mossyClay:#4d5027', 'mossyClay:#4a5925', 'mossyClay:#53602e', 'mossyClay:#5e5731']
  for (let i = 0; i < count; i++) {
    const y = low + ((ridge - low) * i) / count
    const z = 0.24 - (span * i) / count
    const top = low + ((ridge - low) * (i + 1)) / count
    const end = 0.24 - (span * (i + 1)) / count
    // The shared finish already shades each lap. Keep its physical edge shallow
    // and vary the exposed thickness slightly so the roof reads as small tiles.
    const lip = 0.006 + random(0.003)
    k.tri([0, y, z], [w, y, z], [w, y + lip, z], '#4a4c32')
    k.tri([0, y, z], [w, y + lip, z], [0, y + lip, z], '#4a4c32')
    const v = i * 0.1
    for (let x = 0; x < w; ) {
      const half = x === 0 && i % 2 ? 0.5 : 0
      const r = Math.min(w, x + 0.165 * (5 + half + Math.floor(random(12))))
      const tile = moss[Math.floor(random(moss.length))]
      const a: Point = [x, y + lip, z],
        b: Point = [r, y + lip, z]
      const c: Point = [r, top, end],
        d: Point = [x, top, end]
      k.tri(a, b, c, tile, [
        [x, v],
        [r, v],
        [r, v + 0.1],
      ])
      k.tri(a, c, d, tile, [
        [x, v],
        [r, v + 0.1],
        [x, v + 0.1],
      ])
      x = r
    }
  }
  // Garden slope and the two end caps retain the original cross-section.
  const south = back - 0.24
  const a: Point = [w, low, south],
    b: Point = [0, low, south]
  const c: Point = [0, ridge, mid],
    d: Point = [w, ridge, mid]
  const clay = 'agedClay:#67503f'
  k.tri(a, b, c, clay, [
    [0, 0],
    [w, 0],
    [w, slope],
  ])
  k.tri(a, c, d, clay, [
    [0, 0],
    [w, slope],
    [0, slope],
  ])
  for (const x of [0, w]) {
    const foot = eave - 0.1
    for (const z of [south, 0.24])
      panel(
        k,
        [
          [x, foot, z],
          [x, foot, mid],
          [x, ridge, mid],
          [x, low, z],
        ],
        red,
        [x ? 1 : -1, 0, 0]
      )
  }
}

// The rear wall of the plant room (w160958911) meets the walk below
// the eaves. Distances run west from the Clough end of the avenue face.
const roomStart = 6.52,
  roomEnd = 13.72

function gutter(k: Kit, w: number, base: number) {
  k.box(0, eave + 0.025, 0.23, w, 0.075, 0.135, iron)
  k.rod(-w / 2, eave + 0.066, 0.299, w / 2, eave + 0.066, 0.299, 0.021, iron, 6)
  for (let u = 0.28; u < w; u += 0.56) {
    if (u + 0.027 > roomStart && u - 0.027 < roomEnd) continue
    k.box(u - w / 2, eave - 0.068, 0.18, 0.054, 0.045, 0.28, 'enamel:#c6beaa', -0.51)
  }
  const from = 14.01 - w / 2
  const to = from + 0.38
  k.box(from, 2.2, 0.16, 0.3, 0.29, 0.25, iron)
  k.box(from, 2.32, 0.17, 0.39, 0.068, 0.3, iron)
  k.rod(from, 2.08, 0.14, to, 1.77, 0.096, 0.056, iron, 7)
  k.cyl(to, (base + 1.8) / 2, 0.096, 0.056, 0.056, 1.8 - base, iron, 7)
  for (const y of [0.24, 1.04, 1.76]) k.box(to, y, 0.079, 0.18, 0.058, 0.17, iron)
}

// U runs west from the Clough end, V north. The avenue side is blank.
export function coveredWalk(k: Kit, p: Vec2[], base: number) {
  wall(k, p[1], p[2], base, eave, brown, (w) => {
    k.box(0, 0.2, 0.01, w, 0.12, 0.06, brown)
    k.box(0, eave - 0.12, 0.04, w, 0.09, 0.12, brown)
    const n = Math.round(w / 0.24)
    for (let i = 0; i < n; i++) {
      const u = (w * (i + 0.5)) / n
      // Keep the bond across the join and omit only fully buried dentils.
      if (u - 0.055 > roomStart && u + 0.055 < roomEnd) continue
      k.box(u - w / 2, eave - 0.03, 0.06, 0.11, 0.09, 0.16, brown)
    }
    gutter(k, w, base)
  })
  const w = p[2][0]
  wall(k, p[0], p[1], base, eave, red)
  wall(k, p[2], p[3], base, eave, red)
  // Garden side. Brick beside the Kennedy Building, then six white bays
  // with arched lights. The fourth is the door.
  wall(k, p[3], p[0], base, eave, red, (l) => {
    const from = -2.1,
      n = 6,
      step = (l / 2 - 0.12 - from) / n
    k.box((from + l / 2) / 2, (0.08 + eave) / 2, 0.02, l / 2 - from, eave - 0.08, 0.06, white)
    k.box((from - l / 2) / 2, eave - 0.1, 0.03, from + l / 2, 0.14, 0.12, rubbed)
    pipe(k, from - 0.14, base, eave - 0.35)
    for (let i = 0; i <= n; i++) {
      const x = from + i * step
      k.box(x, eave / 2, 0.07, 0.24, eave - 0.1, 0.08, white)
      k.box(x, eave - 0.16, 0.09, 0.32, 0.09, 0.12, white)
      k.box(x, 0.16, 0.09, 0.3, 0.2, 0.1, white)
    }
    k.box((from + l / 2) / 2, eave - 0.05, 0.1, l / 2 - from + 0.2, 0.12, 0.2, white)
    for (let i = 0; i < n; i++) {
      const x = from + (i + 0.5) * step,
        r = i === 3 ? 0.62 : step / 2 - 0.24,
        low = i === 3 ? 1.12 : 0.94,
        spring = 1.42
      spokes(k, x, low, spring, r, 0.7, 0.07)
      // Small round lights beside the head.
      for (const s of sides)
        k.cyl(x + s * (step / 2 - 0.22), 2.06, 0.055, 0.075, 0.075, 0.01, '#39434c', 10, Math.PI / 2)
      if (i === 3) {
        k.box(x, 0.56, 0.08, 1.24, 0.94, 0.05, white)
        for (const s of sides) {
          k.box(x + s * 0.3, 0.58, 0.108, 0.42, 0.7, 0.015, '#dcdad2')
          k.box(x + s * 0.68, 1.06, 0.08, 0.05, 1.96, 0.07, '#dcdad2')
        }
        k.box(x, 1.06, 0.1, 0.02, 1.94, 0.02, '#8e8d86')
        k.ball(x + 0.08, 1.02, 0.14, 0.03, 0.03, 0.03, 'metal:#b39a62')
        k.box(x, 0.03, 0.18, 1.4, 0.07, 0.32, 'stone:#b8b09c')
        continue
      }
      k.box(x, low - 0.03, 0.1, 2 * r + 0.1, 0.07, 0.14, white)
      for (const s of sides) k.box(x + (s * r) / 2, 0.5, 0.055, r - 0.12, 0.6, 0.02, '#dcdad2')
      // Low clipped box along the foot.
      k.box(x, 0.17, 0.42, step - 0.02, 0.36, 0.34, 'grass:#5d7549')
    }
  })
  const mid = p[3][1] / 2
  tiledWalk(k, w, p[3][1])
  // Boards under both eaves and round tiles on the ridge.
  for (const [a, b] of [
    [0, 0.24],
    [p[3][1] - 0.24, p[3][1]],
  ])
    panel(
      k,
      [
        [0, eave + 0.012, a],
        [w, eave + 0.012, a],
        [w, eave + 0.012, b],
        [0, eave + 0.012, b],
      ],
      white,
      [0, -1, 0]
    )
  k.rod(0, ridge, mid, w, ridge, mid, 0.085, 'brick:#937958', 6)
}

/** Boarded shelter with eight sides, open above a rail towards the path. */
export function summerHouse(k: Kit, p: Vec2[], base: number) {
  const n = p.length,
    cx = p.reduce((s, q) => s + q[0], 0) / n,
    cz = p.reduce((s, q) => s + q[1], 0) / n
  const high = 2.3,
    peak = 4.7,
    oak = 'matte:#8b7a62',
    post = 'matte:#6e604d',
    shingle = 'slate:#b3977f'
  const open = (i: number) => i === 1 || i === 2 || i === 3
  for (let i = 0; i < n; i++) {
    const a = p[i],
      b = p[(i + 1) % n]
    side(k, a, b, (w) => {
      const top = open(i) ? 0.86 : high - 0.1
      k.box(0, (base + top) / 2, -0.07, w, top - base, 0.05, post)
      const boards = Math.round(w / 0.15)
      for (let j = 0; j < boards; j++)
        k.box(
          w * ((j + 0.5) / boards - 0.5),
          (0.06 + top) / 2,
          -0.07,
          w / boards - 0.012,
          top - 0.06,
          0.08,
          oak
        )
      if (open(i)) k.box(0, top + 0.02, -0.07, w, 0.07, 0.16, post)
      k.box(0, high - 0.06, -0.06, w, 0.16, 0.14, post)
      if (i === 2)
        // A half door in the middle of the side that faces the path.
        for (const s of sides) {
          k.box(s * 0.5, high / 2, -0.06, 0.09, high, 0.13, post)
          k.box(0, 0.44 + s * 0.26, -0.02, 0.9, 0.09, 0.04, post)
        }
    })
    k.box(
      a[0] + (cx - a[0]) * 0.025,
      (base + high) / 2,
      a[1] + (cz - a[1]) * 0.025,
      0.14,
      high - base,
      0.14,
      post,
      0,
      Math.atan2(a[0] - cx, a[1] - cz)
    )
    // Roof, its soffit and a ribbed hip.
    const out = (q: Vec2): Vec2 => [cx + (q[0] - cx) * 1.13, cz + (q[1] - cz) * 1.13]
    const [u, v] = out(a),
      [s, t] = out(b),
      toward: [number, number, number] = [(u + s) / 2 - cx, 1, (v + t) / 2 - cz]
    panel(
      k,
      [
        [u, high, v],
        [s, high, t],
        [cx, peak, cz],
      ],
      shingle,
      toward
    )
    panel(
      k,
      [
        [u, high, v],
        [s, high, t],
        [cx, high + 0.05, cz],
      ],
      post,
      [0, -1, 0]
    )
    k.rod(u, high + 0.02, v, cx, peak, cz, 0.05, post, 5)
    side(k, [u, v], [s, t], (w) => k.box(0, high, -0.02, w + 0.04, 0.12, 0.05, post))
  }
  k.cyl(cx, peak + 0.12, cz, 0.05, 0.14, 0.3, post, 8)
  k.ball(cx, peak + 0.34, cz, 0.11, 0.11, 0.11, post)
  // Bench against the back.
  k.box(cx - 1.75, 0.43, cz, 0.45, 0.06, 2.4, oak)
  for (const s of sides) k.box(cx - 1.75, 0.2, cz + s * 1, 0.38, 0.42, 0.06, post)
  panel(
    k,
    p.map(([x, z]) => [cx + (x - cx) * 0.98, 0.04, cz + (z - cz) * 0.98]),
    'flags:#b3aa98',
    [0, 1, 0]
  )
}
