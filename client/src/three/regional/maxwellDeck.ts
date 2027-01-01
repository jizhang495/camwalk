import { absolute, type Kit } from '../kit'
import { sheet, type Point } from './westCambridgeLabs'
import {
  balcony,
  edge,
  end,
  flank,
  foot,
  head,
  inside,
  ledge,
  maxwellLevel,
  origin,
  outside,
  riser,
  rises,
  slope,
  toe,
  tread,
  turn,
  yaw,
} from './places/plans/maxwellGrounds'

// The timber walk has an exposed dark edge, clear guards and square
// posts, visible in the architect’s last exterior view and dusk view.
// https://www.bdp.com/uk/projects/maxwell-centre-university-of-cambridge
const steel = 'metal:#343537',
  timber = 'pavement:#b5a38b',
  oak = '#ac8660'

function boards(k: Kit, a: Point, b: Point, c: Point, d: Point, cross = false) {
  // Narrow strip of the same scan as the original walk. Turn its grain
  // with the walking line on the way down the steps.
  const uv = ([x, , z]: Point): [number, number] => [
    0.19 + ((cross ? x - ledge : z) * 0.35) / 6,
    ((cross ? z : x) * 1.74) / 0.45,
  ]
  k.tri(a, b, c, timber, [uv(a), uv(b), uv(c)])
  k.tri(a, c, d, timber, [uv(a), uv(c), uv(d)])
}

function guard(k: Kit, a: Point, b: Point, finish = true) {
  const [x, y, z] = a,
    dx = b[0] - x,
    dz = b[2] - z,
    dy = b[1] - y
  const n = Math.ceil(Math.hypot(dx, dz) / 1.38)
  const p = (i: number, h: number): Point => [x + (i * dx) / n, y + h + (i * dy) / n, z + (i * dz) / n]
  sheet(k, p(0, -0.335), p(n, -0.335), p(n, 0.013), p(0, 0.013), steel)
  sheet(k, p(0, 0.055), p(n, 0.055), p(n, 1.125), p(0, 1.125), 'plateGlass:#a4bcbd')
  const angle = Math.atan2(dy, Math.hypot(dx, dz)),
    span = Math.hypot(dx, dy, dz)
  k.at(x + dx / 2, y + dy / 2, z + dz / 2, Math.atan2(-dz, dx), () => {
    k.box(0, -0.299, 0, span + 0.02, 0.065, 0.125, steel, 0, 0, angle)
    k.box(0, 0.976, 0, span + 0.01, 0.044, 0.073, oak, 0, 0, angle)
  })
  for (let i = 0; i < (finish ? n + 1 : n); i++) {
    const [u, v, w] = p(i, 0)
    k.at(u, v, w, Math.atan2(-dz, dx), () => {
      k.box(0, 0.494, 0, 0.046, 1.244, 0.046, steel)
      for (const h of [0.215, 0.863]) k.box(0, h, 0, 0.097, 0.043, 0.066, 'metal:#a9a9a7')
    })
  }
}

function approach(k: Kit) {
  const a = (x: number, z: number): Point => [x, slope(x), z]
  const far = (x: number) => a(x, outside(x))
  const near = (x: number) => a(x, inside(x))
  boards(k, near(toe), far(toe), far(turn), near(turn))
  boards(k, a(turn, 0), far(turn), far(head), a(head, 0))
  guard(k, near(toe), near(turn), false)
  guard(k, near(turn), a(turn, 0))
  guard(k, far(toe), far(turn), false)
  guard(k, far(turn), far(head), false)
  for (const x of [-16.8, -9.9, -4.62, 2.2, 7.9]) {
    k.box(x, slope(x) - 0.21, outside(x) - 0.287, 0.208, 0.248, 0.731, steel)
    k.box(x, slope(x) - 1.32, outside(x) - 0.21, 0.144, 2.34, 0.144, steel)
  }
}

function landing(k: Kit) {
  const p = (x: number, z: number): Point => [x, maxwellLevel, z]
  boards(k, p(head, 0), p(head, edge), p(end, edge), p(end, 0))
  boards(k, p(head, edge), p(head, balcony), p(ledge, balcony), p(ledge, edge))
  guard(k, p(head, edge), p(head, balcony), false)
  guard(k, p(head, balcony), p(ledge, balcony), false)
  guard(k, p(ledge, balcony), p(ledge, edge))
  guard(k, p(end, 0), p(end, edge), false)
  for (const x of [head + 0.257, ledge - 0.241])
    k.box(x, maxwellLevel - 1.28, balcony - 0.22, 0.149, 2.404, 0.149, steel)
}

function flight(k: Kit) {
  for (let i = 0; i <= rises; i++) {
    const z0 = i === 0 ? edge : riser(i - 1),
      z1 = i === rises ? foot : riser(i)
    const y = tread(i),
      l = ledge,
      u = flank(z0),
      v = flank(z1)
    boards(k, [l, y, z0], [l, y, z1], [v, y, z1], [u, y, z0], true)
    const low = i === rises ? y - 0.264 : tread(i + 1)
    sheet(k, [l, low, z1], [v, low, z1], [v, y, z1], [l, y, z1], 'matte:#897763')
    k.box((l + v) / 2, y + 0.002, z1 - 0.015, v - l - 0.028, 0.006, 0.029, 'metal:#c5bda6')
  }
  guard(k, [end, maxwellLevel, edge], [flank(foot), tread(rises), foot])
  // Inside the return guard, the lower rail falls with the steps.
  guard(k, [ledge + 0.084, maxwellLevel, edge], [ledge + 0.084, tread(rises), foot])
}

export function maxwellDeck(k: Kit) {
  absolute(k, () =>
    k.at(origin[0], 0, origin[1], yaw, () => {
      approach(k)
      landing(k)
      flight(k)
    })
  )
}
