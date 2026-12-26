import type { Feature, Vec2 } from '../../geo'
import { elevation, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { arched, basket, brickwork, hole, iron, ledge, pipe, white } from './grantaParts'
import { corner, jamb, northWest, passageLevel, rearCorner, rearJamb, rearMeet, wayHead } from './grantaPlan'
import { coat } from './homeFinish'
import { flat } from './maltingHouse'
import { stack } from './maltingLaneParts'
import { walkHeight } from '../walkHeight'

// Small house beside The Granta, with its first floor carried over the way to the yard.
// Views on Geograph under CC BY-SA 2.0: 5426559 (JThomas, 10 June 2017), 6438338 (John
// Sutton, 10 April 2020) and 5396674 (N Chadwick, 17 February 2017). No view shows the
// back or the ceiling of the way, so both are estimates. The outline on the map ends at
// the open way. Eaves and ridge are from the 1 m laser survey.
const brown = coat('gault:#a3957a'),
  soot = coat('gault:#93876c'),
  paint = coat('render:#f0ede3'),
  slates = 'slate:#7f8385',
  eaves = 5.2,
  ridge = 6.72,
  up: Point = [0, 1, 0]
const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
const long = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])

function shopfront(k: Kit, w: number, base: number) {
  const at = (u: number) => u - w / 2,
    house = long(corner, jamb),
    end = 6.78,
    head = 2.22
  // Threshold by the door from the pavement of this place.
  const t = 3.6 / w,
    p: Vec2 = [corner[0] + (northWest[0] - corner[0]) * t, corner[1] + (northWest[1] - corner[1]) * t],
    step = k.scope === 'district' ? walkHeight(p[0] - 0.2, p[1] + 0.1) - passageLevel + 0.06 : 0.06
  const windows = [1.42, 5.62].map((u) => hole(at(u), 0.96, 0.74, 2.02, 0, 0.09)),
    door = hole(at(3.6), 0.86, step, 2.06, 0, 0.14)
  k.at(at(end / 2), 0, 0.03, 0, () =>
    brickwork(k, end, {
      low: base,
      top: head,
      bands: [[99, paint]],
      holes: [...windows, door].map((o) => ({ ...o, x: o.x - at(end / 2) })),
      lining: white,
    })
  )
  // Bare brick between the shopfront and the way.
  k.at(at((end + house) / 2), 0, 0, 0, () =>
    brickwork(k, house - end, { low: base, top: head, bands: [[99, brown]] })
  )
  k.at(0, 0, 0.03, 0, () => {
    for (const o of windows) {
      arched(k, o, { cols: 3, rows: 2 })
      ledge(k, o, white, 0.09)
      for (const s of [-1, 1]) k.box(o.x + s * 0.55, 1.38, 0.012, 0.09, 1.4, 0.04, white)
      k.box(o.x, 0.36, 0.008, 1.1, 0.42, 0.02, white)
    }
    for (const u of [0.1, 2.86, 4.34, end - 0.1]) {
      k.box(at(u), (base + head) / 2, 0.035, 0.2, head - base, 0.09, white)
      k.box(at(u), base + 0.28, 0.045, 0.24, 0.5, 0.12, white)
    }
    const { x, w: dw } = door,
      z = -door.depth,
      teal = 'enamel:#4f8790'
    k.box(x, (step + door.head) / 2, z + 0.03, dw - 0.1, door.head - step, 0.05, teal)
    for (const s of [-1, 1])
      k.box(x + s * (dw / 2 - 0.03), (step + door.head) / 2, z + 0.05, 0.07, door.head - step, 0.1, white)
    k.box(x, door.head - 0.03, z + 0.05, dw - 0.13, 0.07, 0.1, white)
    for (const s of [-1, 1])
      for (const [a, b] of [
        [0.2, 0.75],
        [0.95, 1.72],
      ]) {
        k.box(x + s * 0.17, step + (a + b) / 2, z + 0.057, 0.25, b - a, 0.008, 'enamel:#2f5a62')
        k.box(x + s * 0.17, step + (a + b) / 2, z + 0.062, 0.19, b - a - 0.06, 0.012, teal)
      }
    k.box(x, step + 0.86, z + 0.06, 0.22, 0.05, 0.014, 'metal:#b39a5c')
    k.ball(x + 0.3, step + 0.98, z + 0.08, 0.03, 0.03, 0.03, 'metal:#b39a5c')
    k.box(x, step - 0.05, 0.06, dw + 0.16, 0.09, 0.34, '#b3ad9e')
    k.box(x, 2.14, 0.1, 0.12, 0.17, 0.14, iron)
    // Deep plain board with a cornice, without letters.
    k.box(at(end / 2), 2.42, 0.03, end, 0.46, 0.12, white)
    k.box(at(end / 2), 2.7, 0.08, end + 0.12, 0.1, 0.24, white)
    k.box(at(end / 2), 2.77, 0.07, end + 0.06, 0.05, 0.2, 'metal:#9aa3a6')
  })
  k.box(
    at((end + house) / 2),
    (2.22 + wayHead) / 2,
    0.005,
    house - end + 0.01,
    wayHead - 2.22,
    0.02,
    brown.tint
  )
  k.box(at((end + house) / 2), 1.5, 0.08, 0.26, 0.42, 0.14, 'enamel:#21493a')
  basket(k, at(6.5), 2.98, 0.22)
  pipe(k, at(house - 0.06), base, 2.6, 0.07)
}

export function passageHouse(k: Kit, site: Feature) {
  elevation(k, site, corner, northWest, (w, base) => {
    const at = (u: number) => u - w / 2,
      sashes = [1.72, 3.86, 6, 9].map((u) => hole(at(u), 0.92, 3.18, 4.8, 0, 0.11))
    k.at(0, 0, 0, 0, () =>
      brickwork(k, w, { low: wayHead - 0.02, top: eaves, bands: [[99, brown]], holes: sashes, damp: false })
    )
    for (const o of sashes) {
      arched(k, o, { cols: 3, rows: 2 })
      ledge(k, o, white, 0.06)
      k.box(o.x, o.head + 0.11, -0.01, o.w + 0.2, 0.22, 0.035, 'stock:#b9ad90')
    }
    shopfront(k, w, base)
    // Dark beam over the way.
    const house = long(corner, jamb)
    k.box((at(house) + w / 2) / 2, wayHead - 0.08, -0.02, w - house, 0.3, 0.16, '#262825')
    k.box(0, eaves - 0.06, 0.12, w, 0.05, 0.24, '#d8d4c8')
    k.box(0, eaves - 0.02, 0.24, w + 0.05, 0.12, 0.05, iron)
    k.rod(-w / 2, eaves, 0.31, w / 2, eaves, 0.31, 0.058, iron, 6)
  })
  // Back of the house to the yard.
  elevation(k, site, rearMeet, rearCorner, (w, base) => {
    const way = long(rearMeet, rearJamb),
      at = (u: number) => u - w / 2,
      upper = [2.4, 6.2, 9.4].map((u) => hole(at(u), 0.9, 3.2, 4.7, 0, 0.11)),
      lower = [hole(7.3, 0.9, 1, 2.3, 0, 0.11)],
      door = hole(9.8, 0.86, base + 0.1, 2.1, 0, 0.14)
    brickwork(k, w, { low: wayHead - 0.02, top: eaves, bands: [[99, brown]], holes: upper, damp: false })
    const m = at((way + w) / 2)
    k.at(m, 0, 0, 0, () =>
      brickwork(k, w - way, {
        low: base,
        top: wayHead - 0.02,
        bands: [[99, soot]],
        holes: [...lower, door].map((o) => ({ ...o, x: at(o.x) - m })),
      })
    )
    for (const o of [...upper, ...lower.map((o) => ({ ...o, x: at(o.x) }))]) {
      arched(k, o, { cols: 2 })
      ledge(k, o, white, 0.05)
    }
    k.box(at(door.x), (door.sill + door.head) / 2, -0.1, door.w, door.head - door.sill, 0.05, '#4a5348')
    k.box(at(way / 2), wayHead - 0.08, -0.02, way, 0.3, 0.16, '#262825')
    k.rod(-w / 2, eaves - 0.02, 0.2, w / 2, eaves - 0.02, 0.2, 0.055, iron, 6)
  })
  const wall = (a: Vec2, b: Vec2, brick: typeof brown, top: number, apex?: number) =>
    elevation(k, site, a, b, (w, base) =>
      brickwork(k, w, {
        low: base,
        top: apex ? (x) => apex - (Math.abs(x) * (apex - top)) / (w / 2) : top,
        bends: [0],
        bands: [[99, brick]],
      })
    )
  wall(rearCorner, corner, brown, eaves, ridge)
  wall(jamb, rearJamb, soot, wayHead)
  // Boards over the way, and the lamp in it.
  const over = [jamb, northWest, rearMeet, rearJamb].map(([x, z]): Point => [x, wayHead - 0.03, z])
  flat(k, over, '#55504a', [0, -1, 0])
  const [ax, az] = mid(mid(jamb, northWest), mid(rearJamb, rearMeet))
  k.box(ax, wayHead - 0.08, az, 0.3, 0.09, 0.3, '#f3e6c4')

  // Two slopes, with a verge to the north and the wall of the pub at the other end.
  const out = 0.27,
    drop = (out * (ridge - eaves)) / 2.55
  const [n, s] = [mid(corner, rearCorner), mid(northWest, rearMeet)]
  const d = long(corner, northWest),
    [u, v] = [(northWest[0] - corner[0]) / d, (northWest[1] - corner[1]) / d]
  const p = ([x, z]: Vec2, along: number, across: number, y: number): Point => [
    x + u * along + v * across,
    y,
    z + v * along - u * across,
  ]
  const high = ridge + 0.06,
    low = eaves - drop + 0.08
  const [a, b] = [p(n, -0.12, 0, high), p(s, 0.02, 0, high)]
  flat(k, [p(corner, -0.12, -out, low), p(northWest, 0, -out, low), b, a], slates, up)
  flat(k, [p(rearCorner, -0.12, out, low), p(rearMeet, 0, out, low), b, a], slates, up)
  k.rod(...a, ...b, 0.075, 'matte:#6f6a66', 6)
  for (const q of [p(corner, -0.1, -out, low - 0.05), p(rearCorner, -0.1, out, low - 0.05)])
    k.rod(...q, a[0], a[1] - 0.06, a[2], 0.05, '#cfcbbf', 5)

  const yaw = Math.atan2(-v, u)
  const at = (along: number, across: number, paint: () => void) => {
    const [x, , z] = p(n, along, across, 0)
    k.at(x, 0, z, yaw, paint)
  }
  at(0.42, 0.1, () => stack(k, [0, 0], [0.5, 1.15], [5.9, 7.45], 'stock:#c9bfa4', [[0.35, '#b98f66']])) // prettier-ignore
  at(10.1, 0.2, () => stack(k, [0, 0], [0.55, 0.55], [6.2, 7.75], 'stock:#f6ecd2', [[0.4, '#c9ad82']])) // prettier-ignore
}
