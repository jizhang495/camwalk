import type { Feature } from '../../geo'
import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { buff, chalk, chimney, lead, plainLight, red, slates } from './earlStreetParts'
import { shutter } from './emmanuelRoadParts'
import { flatArch, houseSash } from './jesusLaneHouses'
import { villa } from './newSquarePlan'
import { brick, door, downpipe, onFront, wall } from './parkerParts'
import { slope } from './wesleyCourt'

// 49 New Square, a detached house of about 1840 to 1845, listed Grade II.
// https://britishlistedbuildings.co.uk/101346207-49-new-square-cambridge-market-ward/photos
// (three views of about autumn 2022: roof and top windows, the garden wall, the
// north wall with its two stacks)
// https://capturingcambridge.org/the-kite/new-square/new-square/ (a photograph of
// the early twentieth century shows the whole front with its shutters)
// Heights come from the 2022 survey. The door, the porch and the windows of the
// low rooms at both ends are estimates.
const gault = 'stock:#d8cba9',
  north = 'stock:#a99c84',
  pale = 'stock:#e0d6bc',
  green = 'enamel:#24463a',
  dark = '#1f1e1d',
  arches = 'stock:#dccfa8'

export function newSquareVilla(k: Kit, site: Feature) {
  onFront(k, site, 0, (_, base, grade) => {
    const { l, r, deep, west, east } = villa,
      w = r - l,
      top = 7.62,
      high = 9.3
    const floor = grade((l + r) / 2, 0.4) + 0.16
    const cols = [1.55, w / 2, w - 1.55]
    const lights: Opening[] = [
      ...cols.map((x) => opening(x, 1, 6.02, 7.2, 0.1)),
      ...cols.map((x) => opening(x, 1.02, 3.55, 5.25, 0.1)),
      ...[cols[0], cols[2]].map((x) => opening(x, 1.06, 0.72, 2.75, 0.1)),
    ]
    const entry = opening(cols[1], 1.08, floor, floor + 2.6, 0.18)
    brick(k, [l, 0], [r, 0], base, top, gault, [...lights, entry], (o) => {
      flatArch(k, o, 0.26, 0.12, arches, 0.008)
      if (o.sill === floor) {
        door(k, o, 'enamel:#1f2a26', { light: 0.42, bars: 3 })
        k.box(o.x, floor - 0.09, 0.2, 1.4, 0.18, 0.44, 'stone:#c9c0b0')
        return
      }
      houseSash(k, o, { columns: 3, rows: 2, sill: chalk, glass: 'glass:#354153' })
      if (o.sill < 6) for (const s of [-1, 1]) shutter(k, o.x + s * (o.w / 2 + 0.27), o.sill, o.head, 0.5, green)
    })
    // Light iron porch over the door.
    const c = l + cols[1],
      eave = floor + 2.75
    for (const s of [-1, 1]) {
      for (const z of [1.02, 0.08]) k.box(c + s * 0.82, (floor + eave) / 2 - 0.1, z, 0.05, eave - floor + 0.2, 0.05, 'metal:#23302b')
      for (let i = 0; i < 6; i++)
        k.box(c + s * 0.82, (floor + eave) / 2 - 0.1, 0.2 + i * 0.15, 0.014, eave - floor, 0.014, 'metal:#23302b')
    }
    k.box(c, eave, 1.02, 1.74, 0.07, 0.07, 'metal:#23302b')
    slope(k, 'metal:#6f7a78', [c - 0.95, eave, 1.14], [c + 0.95, eave, 1.14], [c + 0.95, eave + 0.38, 0], [c - 0.95, eave + 0.38, 0])
    slope(k, '#4c5452', [c + 0.95, eave - 0.01, 1.14], [c - 0.95, eave - 0.01, 1.14], [c - 0.95, eave + 0.37, 0], [c + 0.95, eave + 0.37, 0])

    // Side walls: blank to the west, as in the photographs.
    brick(k, [r, 0], [r, -deep], base, top, gault)
    brick(k, [l, -deep], [l, 0], base, top, gault)
    // The darker north wall has one sash, a small round-headed light and black pipes.
    brick(
      k,
      [r, -deep],
      [l, -deep],
      base,
      top,
      north,
      [
        opening(2.1, 0.8, 3.7, 5.2, 0.1),
        opening(2.1, 0.42, 1.5, 2.45, 0.1),
        opening(5.6, 0.8, 5.4, 6.7, 0.1),
        opening(5.4, 0.9, 1.1, 2.5, 0.1),
      ],
      (o) => plainLight(k, o)
    )
    wall(k, [r, -deep], [l, -deep], (long) => {
      downpipe(k, -long / 2 + 0.5, 0, base, top, dark)
      downpipe(k, -0.9, 0, base, top, dark)
      k.rod(-0.9, 4.6, 0.09, 1.2, 6.4, 0.09, 0.045, dark, 6)
    })
    // Low hipped slates on wide dark eaves.
    const o = 0.42,
      y = top + 0.02,
      half = deep / 2,
      A: Point = [l + half, high, -half],
      B: Point = [r - half, high, -half]
    const p: Point = [l - o, y, o],
      q: Point = [r + o, y, o],
      s: Point = [r + o, y, -deep - o],
      t: Point = [l - o, y, -deep - o]
    slope(k, slates, p, q, B, A)
    slope(k, slates, q, s, B)
    slope(k, slates, s, t, A, B)
    slope(k, slates, t, p, A)
    for (const [a, b] of [
      [p, A],
      [q, B],
      [s, B],
      [t, A],
      [A, B],
    ])
      k.rod(...a, ...b, 0.06, lead, 6)
    const mid = (l + r) / 2
    k.box(mid, y - 0.07, -half, w + 2 * o - 0.02, 0.08, deep + 2 * o - 0.02, dark)
    for (const [x, z, wide, long] of [
      [mid, o + 0.03, w + 2 * o + 0.14, 0.11],
      [mid, -deep - o - 0.03, w + 2 * o + 0.14, 0.11],
      [l - o - 0.03, -half, 0.11, deep + 2 * o],
      [r + o + 0.03, -half, 0.11, deep + 2 * o],
    ])
      k.box(x, y - 0.02, z, wide, 0.12, long, dark)
    // Two stacks rise from the north wall, the west one with six pots.
    chimney(k, l + 2.05, deep - 0.28, [1.7, 0.6], 7.4, 10.55, [red, red, red, red, red, red], north, 0.45)
    chimney(k, r - 2.3, deep - 0.28, [1.35, 0.6], 7.4, 10.5, [red, buff, red, red], north, 0.45)

    // Low rooms at both ends. The west one has a flat top, the east one slates.
    const flat = (L: number, R: number, near: number, far: number, h: number, tint: string, holes: Opening[], sides: 'l' | 'r') => {
      brick(k, [L, near], [R, near], base, h, tint, holes, (v) => houseSash(k, v, { columns: 3, rows: 2, sill: chalk }))
      if (sides === 'l') brick(k, [L, far], [L, near], base, h, tint)
      else brick(k, [R, near], [R, far], base, h, tint)
      brick(k, [R, far], [L, far], base, h, tint)
    }
    flat(west.l, west.r, west.front, west.back, west.high - 0.15, pale, [opening(2.2, 1.2, 0.95, 2.4, 0.1)], 'l')
    k.box((west.l + west.r) / 2 - 0.05, west.high - 0.08, (west.front + west.back) / 2, west.r - west.l + 0.1, 0.16, west.front - west.back + 0.2, 'stone:#b7b0a0')
    k.box((west.l + west.r) / 2 - 0.05, west.high + 0.012, (west.front + west.back) / 2, west.r - west.l - 0.2, 0.03, west.front - west.back - 0.1, lead)
    flat(east.l, east.r, east.front, east.back, east.high, pale, [opening(1.6, 1.1, 0.95, 2.15, 0.1)], 'r')
    const peak = 3.55,
      zf = east.front + 0.18,
      zb = east.back - 0.18,
      zm = (zf + zb) / 2
    slope(k, slates, [east.l, east.high, zf], [east.r + 0.12, east.high, zf], [east.r + 0.12, peak, zm], [east.l, peak, zm])
    slope(k, slates, [east.r + 0.12, east.high, zb], [east.l, east.high, zb], [east.l, peak, zm], [east.r + 0.12, peak, zm])
    k.tri([east.r, east.high, zf], [east.r, east.high, zb], [east.r, peak - 0.04, zm], pale)
    k.rod(east.l, peak + 0.01, zm, east.r + 0.12, peak + 0.01, zm, 0.07, 'slate:#77767a', 6)
  })
  return true
}
