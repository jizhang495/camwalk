import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel, pipe, roof } from './cloughHall'
import { spokes } from './kennedyRange'
import { iron, red, rubbed, side, sides, wall, white } from './newnhamLibrary'

// The covered walk between Clough Hall and the Kennedy Building, and the
// summer house in the garden. See blocks/w176038889.ts and w160959029.ts.
const eave = 2.36,
  ridge = 3.32,
  moss = 'slate:#a89b78',
  brown = 'brick:#cfa694'

// U runs west from the Clough end, V north. The avenue side is blank.
export function coveredWalk(k: Kit, p: Vec2[], base: number) {
  wall(k, p[1], p[2], base, eave, brown, (w) => {
    k.box(0, 0.2, 0.01, w, 0.12, 0.06, brown)
    k.box(0, eave - 0.12, 0.04, w, 0.09, 0.12, brown)
    const n = Math.round(w / 0.24)
    for (let i = 0; i < n; i++) k.box(w * ((i + 0.5) / n - 0.5), eave - 0.03, 0.06, 0.11, 0.09, 0.16, brown)
    k.box(0, eave + 0.05, 0.22, w, 0.1, 0.1, iron)
    pipe(k, w / 2 - 0.2, base, eave - 0.35)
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
  roof(
    k,
    'x',
    0,
    w,
    [
      [p[3][1] - 0.24, eave + 0.02],
      [mid, ridge],
      [0.24, eave + 0.02],
    ],
    { finish: moss, floor: eave - 0.1, caps: [red, red] }
  )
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
  k.rod(0, ridge, mid, w, ridge, mid, 0.085, 'brick:#c98673', 6)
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
