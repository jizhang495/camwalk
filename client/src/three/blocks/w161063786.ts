import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { elevation, fall, pane } from './jesusNorthernGrounds'

// The 1924 pavilion faces the field to the south. A smaller thatched
// changing block, added in 2005, sits across the glass-block link.
// https://www.jesus.cam.ac.uk/articles/archive-month-cricket-pavilion
// https://www.jesus.cam.ac.uk/pavilion-accessibility
// https://www.jesus.cam.ac.uk/sites/default/files/pavilion_dining_4.jpg
const oak = '#584032',
  board = '#695445',
  rail = '#866954',
  iron = 'metal:#8c887e'
const thatch = 'thatch:#524c42',
  cap = 'thatch:#665f51',
  plinth = 'stock:#d9b38e'
const floor = 0.97
function part(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}

// Deep eaves, short hips and a second, paler roll at the ridge. The
// lower edge of the ridge alternates rounded and pointed cuts.
function roof(k: Kit, w: number, d: number, high: number, eave: number, taper: number) {
  const front = 0.61,
    rear = -d - 0.53,
    side = w / 2 + 0.59,
    middle = (rear + front) / 2
  const left: Vec2 = [-side, front],
    right: Vec2 = [side, front]
  const backLeft: Vec2 = [taper - side, rear],
    backRight: Vec2 = [side, rear]
  const pavilion = high > 8
  const hip = pavilion ? 1.5 : d * 0.255
  const l: Vec2 = [-side + hip, middle],
    r: Vec2 = [side - hip, middle]
  const rim = [left, right, backRight, backLeft]
  k.convexGround(rim, eave - 0.28, '#4d3d35')
  for (const [i, p] of rim.entries())
    elevation(k, p, rim[(i + 1) % 4], (span) => {
      k.box(0, eave - 0.156, -0.044, span + 0.028, 0.268, 0.115, '#6a5541')
    })
  fall(k, left, right, r, l, eave, high, thatch)
  fall(k, right, backRight, r, r, eave, high, 'thatch:#574d42')
  fall(k, backRight, backLeft, l, r, eave, high, thatch)
  fall(k, backLeft, left, l, l, eave, high, 'thatch:#5c5245')
  const run = front - middle,
    rise = high - eave,
    length = r[0] - l[0]
  const angle = Math.atan2(rise, run)
  // Viewed across the field, the straw hangs below the veranda beam.
  // Continue the pitch past the posts without lowering the ceiling.
  if (pavilion) {
    const over = 1.18
    const roll = 0.18
    k.box(
      0,
      eave - (over / 2) * Math.sin(angle) - roll * Math.cos(angle),
      front + (over / 2) * Math.cos(angle) - roll * Math.sin(angle),
      side * 2,
      roll * 2 - 0.02,
      over,
      '#524434',
      angle
    )
    const edge = front + over * Math.cos(angle)
    const low = eave - over * Math.sin(angle)
    const a: [number, number, number] = [-side, low, edge]
    const b: [number, number, number] = [side, eave, front]
    k.tri(a, [side, low, edge], b, thatch, [
      [0, -over],
      [side * 2, -over],
      [side * 2, 0],
    ])
    k.tri(a, b, [-side, eave, front], thatch, [
      [0, -over],
      [side * 2, 0],
      [0, 0],
    ])
  }
  for (const s of [-1, 1])
    k.at(0, high, middle, s === 1 ? 0 : Math.PI, () => {
      const depth = pavilion ? 1.15 : 0.65
      const half = length / 2 + 0.16
      const lip = (u: number, v: number, lift = 0.087): [number, number, number] => [
        u,
        -v * Math.sin(angle) + lift * Math.cos(angle),
        v * Math.cos(angle) + lift * Math.sin(angle),
      ]
      const [x, y, z] = lip(0, depth / 2, 0)
      k.box(x, y, z, half * 2, 0.15, depth, '#524434', angle)
      const band = (a: Vec2, b: Vec2, c: Vec2) => k.tri(lip(...a), lip(...b), lip(...c), cap, [a, b, c])
      band([-half, 0], [half, depth], [half, 0])
      band([-half, 0], [-half, depth], [half, depth])
      // Pale crossed spars bind the field-facing ridge.
      if (s === 1 && pavilion) {
        const pairs = Math.round(length / 0.45)
        for (let j = 0; j < pairs; j++) {
          const u = length * ((j + 0.5) / pairs - 0.5)
          for (const sign of [-1, 1]) {
            const lift = 0.106 + sign * 0.006
            const a = u + sign * 0.243,
              b = u - sign * 0.243
            k.tri(lip(a, 0.14, lift), lip(b, 0.72, lift), lip(a + 0.027, 0.14, lift), '#b19b79')
            k.tri(lip(b, 0.72, lift), lip(b + 0.027, 0.72, lift), lip(a + 0.027, 0.14, lift), '#b19b79')
          }
        }
      }
      const count = pavilion ? 7 : 5
      for (let j = 0; j < count; j++) {
        const a = length * ((j + 0.5) / count - 0.5)
        const p: Vec2 = [a - 0.44, depth]
        if (j % 2 === 0) band(p, [a, depth + 0.36], [a + 0.44, depth])
        else {
          const center: Vec2 = [a, depth]
          let prev = p
          for (let i = 1; i <= 6; i++) {
            const t = (i * Math.PI) / 6
            const next: Vec2 = [a - 0.44 * Math.cos(t), depth + 0.31 * Math.sin(t)]
            band(prev, next, center)
            prev = next
          }
        }
      }
    })
}

function casement(k: Kit, x: number, w: number, small = false) {
  const y = small ? 2.62 : 2.54,
    h = small ? 0.56 : 1.04
  k.box(x, y, 0.053, w, h, 0.119, oak)
  pane(k, x, y, 0.125, w - 0.116, h - 0.117, small ? 'glass:#526267' : 'glass:#45525a')
  for (const s of [-1, 1]) k.box(x + (s * w) / 6, y, 0.15, 0.043, h, 0.048, rail)
  if (!small) {
    for (const s of [-1, 1]) k.box(x, y + s * 0.148, 0.145, w, 0.029, 0.038, rail)
  }
  k.box(x, y - h / 2, 0.098, w + 0.133, 0.071, 0.185, rail)
}

function boards(k: Kit, a: Vec2, b: Vec2, h: number, lights: number[]) {
  elevation(k, a, b, (w) => {
    k.box(0, (h + floor) / 2, -0.085, w + 0.033, h - floor, 0.17, board)
    for (let y = floor + 0.16; y < h - 0.06; y += 0.182) k.box(0, y, 0.015, w, 0.028, 0.04, '#45362d')
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.061), (h + floor) / 2, 0.033, 0.109, h - floor, 0.091, oak)
    for (const x of lights) casement(k, x, h < 3.6 ? 1.13 : 1.54, h < 3.6)
  })
}

function veranda(k: Kit, w: number) {
  // Fan the six treads out towards the field. Keep their leading edges
  // near the solid line of the existing raised platform.
  for (let j = 0; j < 6; j++) {
    const top = 0.07 + 0.15 * (j + 1),
      front = 0.24 - j * 0.102
    k.box(0, (top - 0.12) / 2, (front - 0.51) / 2, 4.58 - 0.37 * j, top + 0.12, front + 0.51, 'stone:#e6e0d2')
  }
  for (const s of [-1, 1]) {
    k.box(s * (w / 4 + 0.61), 0.38, -0.24, w / 2 - 1.22, 1.18, 0.48, plinth)
    const posts = [1.3, 3.97, 5.51, w / 2 - 0.16]
    for (const [i, x] of posts.entries()) {
      k.box(x * s, 2.38, -0.086, 0.204, 2.84, 0.204, oak)
      for (const direction of [-1, 1]) {
        if (i === posts.length - 1 && direction === 1) continue
        k.box(s * (x + direction * 0.21), 3.48, -0.083, 0.65, 0.101, 0.128, board, 0, 0, s * direction * 0.82)
      }
      if (!i) continue
      const gap = x - posts[i - 1],
        center = s * (x - gap / 2)
      k.box(center, 1.727, -0.078, gap, 0.094, 0.143, rail)
      k.box(center, 1.048, -0.091, gap, 0.081, 0.101, oak)
      const n = Math.round(gap / 0.214)
      for (let j = 1; j < n; j++) k.box(s * (x - (gap * j) / n), 1.38, -0.081, 0.047, 0.637, 0.054, board)
    }
  }
  k.box(0, 3.722, -0.079, w, 0.201, 0.26, oak)
  for (let x = -6.4; x < 7; x += 0.92) k.box(x, 3.769, -1.45, 0.102, 0.15, 2.93, rail)
}

function entry(k: Kit) {
  k.box(0, 2.075, 0.046, 1.79, 2.23, 0.132, '#33251f')
  for (const s of [-1, 1]) {
    const x = s * 0.39
    k.box(x, 2.05, 0.138, 0.765, 2.13, 0.073, '#664431')
    k.box(x, 1.514, 0.187, 0.617, 0.842, 0.029, oak)
    pane(k, x, 2.57, 0.193, 0.62, 0.913, 'glass:#394854')
    for (const offset of [-0.104, 0.104]) k.box(x + offset, 2.57, 0.209, 0.027, 0.92, 0.038, rail)
    k.box(x, 2.57, 0.213, 0.64, 0.038, 0.051, rail)
  }
  k.cyl(0.064, 1.974, 0.219, 0.05, 0.05, 0.067, iron, 8, Math.PI / 2)
}

function link(k: Kit, w: number, door: boolean) {
  const post = door ? -w / 2 + 1.05 : -w / 2
  k.box(0, 2.19, -0.063, w, 2.48, 0.127, 'glass:#9badab')
  for (let x = post; x < w / 2; x += 0.205) k.box(x, 2.19, 0.017, 0.022, 2.48, 0.049, '#cbc9be')
  for (let i = 1; i < 12; i++) k.box(0, 0.96 + 0.205 * i, 0.022, w, 0.023, 0.048, '#c6c6be')
  if (door) {
    const x = post - 0.511
    k.box(x, 2.043, 0.087, 1.014, 2.19, 0.102, oak)
    pane(k, x, 2.355, 0.152, 0.829, 1.313, 'glass:#687c84')
    pane(k, x, 1.331, 0.152, 0.829, 0.413, 'glass:#536468')
    k.box(x + 0.371, 1.98, 0.199, 0.046, 0.353, 0.072, iron)
  }
  k.box(0, 3.438, 0, w + 0.055, 0.13, 0.181, iron)
}
export default {
  id: 'w161063786',
  name: 'Cricket Pavilion, Jesus College',
  partOf: 'w161063724',
  view: [469, -745, 481.602, -763.41, 4.2],
  eaves: 4.13,
  roofRise: 4.37,
  roof: thatch,
  wall: board,
  mass(k, b) {
    const p = b.points
    for (let i = 0; i < 11; i++)
      elevation(k, p[i], p[i + 1], (w) => {
        k.box(0, 0.37, -0.073, w + 0.044, 1.2, 0.146, plinth)
      })
    const left = part(p[11], p[10], 0.296),
      right = part(p[0], p[1], 0.296)
    k.convexGround([part(p[11], p[10], 0.047), part(p[0], p[1], 0.047), p[1], p[10]], floor - 0.008, '#947556')
    elevation(k, p[11], p[0], (w) => {
      veranda(k, w)
      roof(k, w, 9.74, 8.5, 4.13, 1.4)
    })
    for (const [a, b] of [
      [p[11], left],
      [right, p[0]],
    ])
      elevation(k, a, b, (w) => {
        k.box(0, 1.712, -0.093, w, 0.097, 0.143, rail)
        k.box(0, 1.059, -0.092, w, 0.094, 0.106, oak)
        for (let i = 1; i <= 12; i++) k.box(w * (i / 13 - 0.5), 1.385, -0.092, 0.054, 0.645, 0.054, board)
      })
    boards(k, left, right, 3.866, [-5.14, -2.61, 2.61, 5.14])
    elevation(k, left, right, () => entry(k))
    boards(k, right, p[1], 3.866, [-1.57, 1.57])
    boards(k, p[10], left, 3.866, [-1.57, 1.57])
    boards(k, p[1], p[10], 3.866, [])
    // The steel link is tucked under both eaves.
    k.convexGround([p[9], p[2], p[3], p[8]], 3.47, iron)
    for (const i of [2, 8]) elevation(k, p[i], p[i + 1], (w) => link(k, w, i === 8))
    elevation(k, p[7], p[4], (w) => roof(k, w, 5.81, 6.46, 3.56, 0))
    boards(k, p[7], p[4], 3.306, [])
    for (const i of [4, 5, 6]) boards(k, p[i], p[i + 1], 3.306, i === 5 ? [-3.75, -1.51, 1.51, 3.75] : [0])
    return true
  },
} satisfies BuildingDetail
