import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { foundationLevel, wallFooting } from '../foundations'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import {
  chalk,
  front,
  gutter,
  lead,
  plainLight,
  ridgeTiles,
  roof,
  slates,
  type House,
  type Look,
  type Section,
} from './earlStreetParts'
import { streetPlate } from './emmanuelRoadParts'
import { flatArch, houseSash } from './jesusLaneHouses'
import { both, brick, door, downpipe, gable, hip, onFront, type Grade } from './parkerParts'
import { corner, jesus, ten } from './squareRowsPlan'
import { arches, dark, partyStack, sooty, white, yardRooms, yardSide, type Room } from './squareRowParts'
import { slope } from './wesleyCourt'

// 1 to 10 Jesus Terrace, about 1840, listed Grade II, and 9 and 9a Elm Street beside No. 10.
// https://www.geograph.org.uk/photo/3815348 (5 October 2013), the shopfront of No. 1 and the row
// https://www.geograph.org.uk/photo/710713 (22 February 2008), 6 to 9 and the wall at the south end
// https://www.geograph.org.uk/photo/1162656 (8 February 2008), 6 to 9 close to
// https://www.geograph.org.uk/photo/6437317 (April 2020), the hipped end above the garden wall
// https://www.geograph.org.uk/photo/7826192 (16 July 2023), both sides of the street
// https://www.geograph.org.uk/photo/710710 (22 February 2008), 10 from the corner
// https://www.geograph.org.uk/photo/710711 (22 February 2008), its side to the north
// Eaves, ridges and rear rooms follow the 2022 height survey. No photograph shows 9 and 9a Elm
// Street, the garages of Portland Place or the yards, so their openings are estimates.
type Draw = (base: number, grade: Grade) => void
/** Work from a front that is not an edge of the map. */
function from(k: Kit, site: Feature, [a, b]: [Vec2, Vec2], draw: Draw) {
  const p = site.points,
    level = foundationLevel(site),
    yaw = yawOf(a, b),
    [c, s] = [Math.cos(yaw), Math.sin(yaw)],
    street = k.scope === 'district'
  const base = street
    ? Math.min(...p.map((q, i) => wallFooting(q, p[(i + 1) % p.length], level, -0.16)))
    : -0.02
  const grade: Grade = (x, z) => (street ? walkHeight(a[0] + x * c + z * s, a[1] - x * s + z * c) - level : 0)
  k.at(a[0], 0, a[1], yaw, () => draw(base, grade))
}

const homes = 9,
  plot = 4.55,
  end = homes * plot
const look: Look = {
  top: 5.2,
  upper: [3.14, 4.86, 0.98],
  lower: [0.6, 2.36, 1.04],
  spring: 2.1,
  half: 0.42,
  step: 0.12,
}
const ridge = 6.45,
  back = 3.5
/** From the street over the ridge, then down over the rear rooms. */
const profile: Section = [
  [0, look.top],
  [back, ridge],
  [6.3, 5.45],
  [9.9, 4.55],
]
const doors = [
  '#2b3f63',
  '#a63137',
  '#2f5a86',
  '#e8e6de',
  '#2f5a86',
  '#3f6fa5',
  '#e8e6de',
  '#e8e6de',
  '#e8e6de',
]
const rooms: Room[] = [
  { l: 4.43, r: 8.45, from: 9.9, to: 17.2, eaves: 2.55 },
  { l: 17.3, r: 20.3, from: 9.9, to: 13.6, eaves: 2.6 },
  { l: 36.4, r: 43.4, from: 7, to: 10.3, eaves: 3.4 },
]

function house(i: number): House {
  return {
    w: plot,
    wall: sooty,
    arch: arches,
    upper: [{ at: 3.4, cap: 'none' }],
    lower: [3.4],
    doors: [{ at: 1.08, tint: 'enamel:' + doors[i], impost: '#b9ae96', ribs: 5, ring: 'stock:#fff6d6' }],
    scraper: true,
  }
}

export function jesusTerrace(k: Kit, site: Feature) {
  from(k, site, [jesus.a, jesus.b], (base, grade) => {
    const foot = (x: number) => Math.max(grade(x, 0.3) + 0.12, base + 0.1)
    for (let i = 1; i < homes; i++) front(k, i * plot, 0, house(i), look, base, foot)
    cornerShop(k, base, grade)
    // The roof is one long slope over 2 to 8, hipped at No. 9 and turned at No. 1.
    const last = end - plot
    roof(k, { l: plot, r: last, L: plot, R: last, dl: 9.9, dr: 9.9 }, profile, sooty, {
      near: 0.2,
      ends: [3, 3],
    })
    ridgeTiles(k, plot, last, back, ridge)
    const low = look.top - 0.07,
      o = 0.2
    const top: Point = [end - 2.7, ridge, -back],
      far = -7
    slope(k, slates, [last, low, o], [end + o, low, o], top, [last, ridge, -back])
    slope(k, slates, [end + o, low, o], [end + o, low, far - o], top)
    slope(k, slates, [end + o, low, far - o], [last, low, far - o], [last, ridge, -back], top)
    k.rod(end + o, low + 0.02, o, ...top, 0.06, lead, 6)
    k.rod(end + o, low + 0.02, far - o, ...top, 0.06, lead, 6)
    ridgeTiles(k, last, end - 2.7, back, ridge)
    // South end: a sunk panel where a window would be, and a sash further back.
    brick(k, [end, 0], [end, far], base, look.top, 'stock:#d0d1c2', [opening(5.4, 0.86, 3.2, 4.7, 0.12)], (h) =>
      plainLight(k, h)
    )
    k.at(end, 0, -2.4, Math.PI / 2, () => {
      panel(k, 0, 3.95, 0.006, 1, 1.9, '#6d6656', 0.9, 0.8)
      panel(k, 0.03, 3.95, 0.01, 0.92, 1.86, 'stock:#c2c5ba')
    })
    yardSide(
      k,
      last,
      end,
      -far,
      base,
      look.top,
      { upper: [last + 1.2, last + 3.3], lower: [last + 1.2], doors: [last + 3.3] },
      rooms,
      { upper: [3.3, 4.8], lower: [0.8, 2.3], floor: grade(end - 2, far - 0.5) + 0.1 }
    )
    k.at(last, 0, 0, 0, () =>
      gable(
        k,
        [0, far],
        [0, -9.9],
        base,
        [
          [0, 5.2],
          [2.9, 4.5],
        ],
        sooty
      )
    )
    const at = (f: number) => Array.from({ length: homes - 2 }, (_, i) => (i + 1 + f) * plot)
    yardSide(k, plot, last, 9.9, base, 4.52, { upper: at(0.3), lower: at(0.28), doors: at(0.74) }, rooms, {
      upper: [2.95, 4.25],
      lower: [0.8, 2.25],
      floor: grade(20, -10.4) + 0.1,
    })
    k.box((plot + last) / 2, 4.47, -10.02, last - plot, 0.1, 0.1, dark)
    yardRooms(k, rooms, base)
    // The last yard building reaches past the end of the row, so its front shows over the garden wall.
    brick(k, [end, -7], [43.4, -7], base, 3.58, sooty)
    gutter(k, plot, end + 0.12, 0, look.top)
    // Slim stacks on every party wall and at the south end, mostly with red pots.
    for (let i = 1; i < homes; i++)
      partyStack(k, i * plot, back + 0.1, 5.7, 7.7 + ((i * 3) % 4) * 0.06, i % 4 ? 3 * i : 1, 1, 0.55)
    partyStack(k, end - 1.35, back + 0.45, 5.4, 7.5, 9, 0.8, 0.5)
    for (const i of [1, 3, 5, 7]) downpipe(k, i * plot + 0.1, 0, grade(i * plot, 0.2), look.top - 0.1, dark)
    // Below the sill of the last sash, whose glass it would cross any higher
    streetPlate(k, end - 0.62, 2.84, 1, 'Jesus Terrace', 0.02)
    // The high garden wall goes on from the corner, and a glazed lean-to stands behind it.
    const wallEnd = 43.6
    brick(k, [end, 0], [wallEnd, 0], base, 2.75, 'stock:#c0c1b2')
    k.tri([end, 2.75, 0], [end + 1.4, 2.75, 0], [end, 3.15, 0], 'stock:#c0c1b2')
    k.box((end + wallEnd) / 2, 2.78, -0.12, wallEnd - end, 0.09, 0.34, 'stock:#9a9c92')
    slope(
      k,
      'glass:#6d7c80',
      [end, 3.3, -0.3],
      [end, 3.3, far + 0.03],
      [wallEnd - 0.1, 2.5, far + 0.03],
      [wallEnd - 0.1, 2.5, -0.3]
    )
    for (let i = 0; i < 9; i++) {
      const z = -0.35 - i * 0.79
      k.rod(end, 3.33, z, wallEnd - 0.1, 2.53, z, 0.022, 'metal:#6a7072', 4)
    }
  })
  // The wall along the garden of No. 9 falls in one sweep towards the yard.
  onFront(k, site, 11, (w, base) => {
    const line: [number, number][] = [
      [1.05, 2.75],
      [4.6, 2.7],
      [6, 2.45],
      [7.4, 2.05],
      [8.4, 1.95],
      [w, 1.95],
    ]
    k.at(0, 0, 0, 0, () => {
      for (let i = 1; i < line.length; i++) {
        const [a, p] = line[i - 1],
          [b, q] = line[i]
        for (const z of [0, -0.24]) {
          k.tri([a, base, z], [b, base, z], [b, q, z], 'stock:#c0c1b2')
          k.tri([a, base, z], [b, q, z], [a, p, z], 'stock:#c0c1b2')
        }
        k.box(
          (a + b) / 2,
          (p + q) / 2 + 0.03,
          -0.12,
          Math.hypot(b - a, q - p) + 0.03,
          0.09,
          0.34,
          'stock:#9a9c92',
          0,
          0,
          Math.atan2(q - p, b - a)
        )
      }
    })
  })
  return true
}

/** Tall fixed light of a former shop, closed by white boards behind its glass. */
function blindLight(k: Kit, o: Opening) {
  const { x, w, sill, head, depth } = o,
    n = Math.max(2, Math.round(w / 0.62))
  panel(k, x, (sill + head) / 2, -depth, w, head - sill, 'glass:#a9b1b2', 0.95, 0.85)
  for (let i = 0; i <= n; i++)
    k.box(x + (i / n - 0.5) * (w - 0.07), (sill + head) / 2, 0.03 - depth, 0.06, head - sill, 0.08, chalk)
  for (const y of [sill + 0.05, head - 0.04]) k.box(x, y, 0.03 - depth, w, 0.09, 0.09, chalk)
  k.box(x, sill - 0.05, 0.02, w + 0.2, 0.12, 0.2, chalk)
}

/** No. 1: brick above, and a white shopfront across the corner with its door between two pilasters. */
function cornerShop(k: Kit, base: number, grade: Grade) {
  const wallTint = 'stock:#cfd0c1',
    top = look.top,
    band = 2.78,
    cut = corner,
    long = 20.05,
    deep = 11.2,
    /** The side towards Portland Place leaves the front at a little more than a right angle. */
    skew = 0.0585,
    out = (d: number) => -skew * d
  const floor = grade(0.2, 0.6) + 0.16
  const upper = (x: number) => opening(x, 1, 3.2, 4.84, 0.13)
  const sash = (o: Opening) => {
    houseSash(k, o, { columns: 3, rows: 2, sill: chalk })
    flatArch(k, o, 0.24, 0.12, 'stock:#fff1cf', 0.008)
  }
  // Above the shopfront both walls meet at a sharp corner.
  brick(k, [0, 0], [plot, 0], band, top, wallTint, [upper(2.35)], sash)
  brick(k, [cut, 0], [plot, 0], base, band, wallTint, [opening(1.35, 1.75, 0.92, 2.5, 0.1)], (o) =>
    blindLight(k, o)
  )
  brick(k, [out(deep), -deep], [0, 0], band, top, wallTint, [upper(deep - 2.6), upper(deep - 7.6)], sash)
  brick(
    k,
    [out(deep), -deep],
    [out(cut), -cut],
    base,
    band,
    wallTint,
    [
      opening(deep - 2.55, 2.1, 0.92, 2.5, 0.1),
      opening(deep - 6.2, 0.95, 0.95, 2.4, 0.13),
      opening(deep - 9, 0.9, floor, floor + 2.1, 0.14),
    ],
    (o) =>
      o.sill === floor
        ? door(k, o, 'enamel:#3b4a55', { light: 0.3, bars: 1 })
        : o.w > 2
          ? blindLight(k, o)
          : houseSash(k, o, { columns: 3, rows: 2, sill: chalk })
  )
  // The cut corner with its half-glazed door, on one step.
  const wide = cut * Math.SQRT2
  k.at(cut / 2, 0, -cut / 2, -Math.PI / 4, () => {
    panel(k, 0, (base + band) / 2, 0, wide, band - base, white)
    k.box(0, floor + 1.03, 0.03, 0.86, 2.06, 0.05, 'enamel:#eceae2')
    panel(k, 0, floor + 1.5, 0.058, 0.52, 0.9, 'glass:#8c9698', 0.9, 0.75)
    k.box(0, floor + 1.5, 0.063, 0.03, 0.92, 0.02, chalk)
    k.box(0, floor + 1.5, 0.063, 0.54, 0.03, 0.02, chalk)
    for (const s of both) k.box(s * 0.27, floor + 1.5, 0.063, 0.05, 1, 0.03, chalk)
    k.box(0, floor + 0.86, 0.06, 0.26, 0.05, 0.02, '#26282a')
    for (const s of both) {
      k.box(s * 0.5, floor + 1.15, 0.05, 0.12, 2.3, 0.1, chalk)
      k.box(s * (wide / 2 - 0.09), (floor + band) / 2, 0.05, 0.18, band - floor, 0.13, chalk)
    }
    k.box(0, floor + 2.2, 0.05, 1.1, 0.14, 0.1, chalk)
    k.box(0, floor - 0.1, 0.13, 1.1, 0.24, 0.34, '#2b2c2d')
    k.box(0, floor + 0.12, 0.062, 0.84, 0.2, 0.02, '#2b2c2d')
  })
  // Soffit under the overhanging corner, then the fascia and its lead top along both sides.
  k.tri([0, band - 0.02, 0], [cut, band - 0.02, 0], [0, band - 0.02, -cut], chalk)
  const run = 3.5
  k.box(run / 2 + 0.03, band - 0.12, 0.09, run + 0.34, 0.24, 0.2, chalk)
  k.box(run / 2 + 0.03, band + 0.03, 0.13, run + 0.42, 0.06, 0.32, 'metal:#5b5d60')
  k.box(out(2.05) - 0.09, band - 0.12, -2.05, 0.2, 0.24, 4.3, chalk, 0, skew)
  k.box(out(2.03) - 0.13, band + 0.03, -2.03, 0.32, 0.06, 4.4, 'metal:#5b5d60', 0, skew)
  for (const x of [cut + 0.1, run]) k.box(x, (base + band) / 2, 0.05, 0.18, band - base, 0.1, chalk)
  for (const z of [cut + 0.1, 4.05]) k.box(out(z) - 0.05, (base + band) / 2, -z, 0.1, band - base, 0.18, chalk)

  // Hipped slates turn the corner and run back over the wing.
  const o = 0.2,
    x = 2.25,
    low = top - 0.07
  const peak: Point = [x, ridge, -back],
    tail: Point = [x, ridge, -deep + 2.2],
    valley: Point = [plot + 0.02, 5.2, -7.3],
    fold: Point = [plot + 0.02, 5.45, -6.3],
    join: Point = [plot, ridge, -back]
  slope(k, slates, [-o, low, o], [plot, low, o], join, peak)
  slope(k, slates, [out(deep) - o, low, -deep - o], [-o, low, o], peak, tail)
  slope(k, slates, [plot + o, low, -deep - o], [out(deep) - o, low, -deep - o], tail)
  slope(k, slates, [plot + o, low, -7.3], [plot + o, low, -deep - o], tail, valley)
  slope(k, slates, tail, valley, peak)
  slope(k, slates, peak, fold, join)
  slope(k, slates, peak, valley, fold)
  for (const [p, q] of [
    [[-o, low + 0.02, o], peak],
    [[out(deep) - o, low + 0.02, -deep - o], tail],
    [[plot + o, low + 0.02, -deep - o], tail],
  ] as [Point, Point][])
    k.rod(...p, ...q, 0.06, lead, 6)
  k.box(x, ridge + 0.02, (peak[2] + tail[2]) / 2, 0.19, 0.09, peak[2] - tail[2], 'slate:#77767a')
  ridgeTiles(k, x, plot, back, ridge)
  // Inner wall over the lower roof, and the rear wall above the garages.
  brick(k, [plot, -7], [plot, -deep], base, top, sooty)
  brick(k, [plot, -deep], [out(deep), -deep], base, top, sooty, [opening(2.2, 0.95, 3.75, 4.85, 0.1)], (h) =>
    plainLight(k, h)
  )
  gutter(k, -0.12, plot, 0, top)
  k.box(out(deep / 2) - 0.06, top - 0.05, -deep / 2, 0.13, 0.1, deep, '#3a3835', 0, skew)
  k.box(out(deep / 2) - 0.16, top + 0.01, -deep / 2, 0.11, 0.1, deep + 0.2, dark, 0, skew)
  partyStack(k, 2.25, 8.4, 5.4, 7.5, 3, 1, 0.55)

  // Low garages along Portland Place.
  const high = 3.35
  const gate = (a: number, w: number) => opening(a, w, base + 0.04, 2.2, 0.12)
  brick(
    k,
    [out(long), -long],
    [out(deep), -deep],
    base,
    high,
    'stock:#c6c7b8',
    [gate(2.1, 2.3), gate(5.3, 2.3)],
    ({ x: u, w, head, depth }) => {
      k.box(u, head / 2, -depth, w, head, 0.05, '#dcdad0')
      for (let i = 1; i < 8; i++)
        k.box(u + (i / 8 - 0.5) * w, head / 2, 0.03 - depth, 0.02, head - 0.1, 0.015, '#b9b7ad')
      k.box(u, head + 0.12, 0.012, w + 0.3, 0.24, 0.05, 'stone:#c3baa6')
    }
  )
  brick(k, [plot - 0.2, -long], [out(long), -long], base, high, 'stock:#c6c7b8')
  brick(k, [plot - 0.2, -deep], [plot - 0.2, -long], base, high, 'stock:#c6c7b8')
  slope(
    k,
    'matte:#6b6d70',
    [out(long) - 0.08, high + 0.03, -long - 0.08],
    [plot - 0.12, high + 0.03, -long - 0.08],
    [plot - 0.12, high + 0.18, -deep],
    [out(deep) - 0.08, high + 0.18, -deep]
  )
  k.box(
    out((long + deep) / 2) - 0.05,
    high + 0.07,
    -(long + deep) / 2,
    0.05,
    0.22,
    long - deep,
    '#4a4a48',
    0,
    skew
  )
  k.box(plot - 0.15, high + 0.07, -(long + deep) / 2, 0.05, 0.22, long - deep, '#4a4a48')
  k.box((plot + out(long)) / 2 - 0.1, high + 0.01, -long - 0.08, plot - out(long), 0.14, 0.05, '#4a4a48')
  streetPlate(k, 0.62, 3.62, 1.05, 'Jesus Terrace', 0.02)
}

const lintel = '#efece4'
/** No. 10: three sashes over two and an arched door, none of them quite in line. */
export function tenJesusTerrace(k: Kit, site: Feature) {
  from(k, site, [ten.a, ten.b], (base, grade) => {
    const main = 9.15,
      deep = 4.05,
      long = 14.2,
      stub = 5.42,
      far = 6.05,
      top = 5
    const foot = (x: number) => Math.max(grade(x, 0.3) + 0.12, base + 0.1)
    front(
      k,
      0,
      0,
      {
        w: main,
        wall: sooty,
        arch: lintel,
        upper: [{ at: 2.05 }, { at: 4.75 }, { at: 7.6 }],
        lower: [{ at: 2.35, w: 1.16 }, { at: 7.65 }],
        doors: [{ at: 5.15, tint: 'enamel:#e9e7df', ring: lintel, impost: lintel, ribs: 6 }],
        scraper: false,
      },
      { top, upper: [2.98, 4.6, 0.95], lower: [0.55, 2.26, 0.98], spring: 2.08, half: 0.45, step: 0.12 },
      base,
      foot
    )
    // Towards Elm Street one sash on each floor.
    brick(
      k,
      [0, -far],
      [0, 0],
      base,
      top,
      sooty,
      [opening(1.35, 0.92, 2.98, 4.55, 0.13), opening(1.35, 0.92, 0.65, 2.2, 0.13)],
      (o) => {
        houseSash(k, o, { columns: 3, rows: 2, sill: chalk })
        flatArch(k, o, 0.27, 0.13, lintel, 0.008)
      }
    )
    k.at(0, 0, 0, -Math.PI / 2, () => streetPlate(k, -0.75, 3.42, 0.95, 'Elm Street', 0.02))
    brick(k, [main, -deep], [stub, -deep], base, top, sooty, [opening(1.8, 0.85, 3.2, 4.6, 0.1)], (o) =>
      plainLight(k, o)
    )
    brick(k, [main, 0], [main, -deep], 4, top, sooty)
    brick(k, [stub, -far], [0, -far], base, top, sooty, [opening(2.6, 0.9, 3.1, 4.5, 0.1)], (o) =>
      plainLight(k, o)
    )
    brick(k, [stub, -deep], [stub, -far], base, top, sooty)
    const o = 0.18,
      low = top - 0.07,
      peak = 6.15
    hip(k, [-o, main + 0.05, o, -deep - o], low, peak, slates)
    // The part behind has its own hip, which dies into the first.
    hip(k, [-o, stub + o, -0.6, -far - o], low, peak - 0.12, slates)
    gutter(k, -0.12, main, 0, top)
    k.box(-0.06, top - 0.05, -far / 2, 0.13, 0.1, far, '#3a3835')
    k.box(-0.16, top + 0.01, -far / 2, 0.11, 0.1, far + 0.2, dark)
    partyStack(k, 1.9, 4.2, 5.2, 7.35, 1, 0.75, 0.75)
    partyStack(k, main - 0.5, 2.3, 5.2, 7, 3, 0.8, 0.5)
    // Buff extension with garage doors and two small sashes.
    const buffBrick = 'stock:#f0ebd2',
      eaves = 4.75
    const gate = opening(3.35, 2.15, base + 0.03, 2.3, 0.1)
    brick(
      k,
      [main, 0],
      [long, 0],
      base,
      eaves,
      buffBrick,
      [opening(1.35, 0.72, 3.12, 4.3, 0.1), opening(3.75, 0.72, 3.12, 4.3, 0.1), gate],
      (h) => {
        if (h.w < 1) return houseSash(k, h, { columns: 2, rows: 2, sill: 'stone:#cfc3a4', trim: '#e9e6dc' })
        for (const s of both) {
          k.box(
            h.x + (s * h.w) / 4,
            (h.sill + h.head) / 2,
            -h.depth,
            h.w / 2 - 0.02,
            h.head - h.sill,
            0.05,
            'enamel:#e6e3d9'
          )
          for (let i = 1; i < 6; i++)
            k.box(
              h.x + (s * h.w) / 4 + (i / 6 - 0.5) * (h.w / 2),
              (h.sill + h.head) / 2,
              0.03 - h.depth,
              0.015,
              h.head - h.sill - 0.1,
              0.012,
              '#c4c1b6'
            )
        }
      }
    )
    brick(k, [long, 0], [long, -deep], base, eaves, buffBrick)
    brick(k, [long, -deep], [main, -deep], base, eaves, buffBrick, [opening(2.5, 0.9, 3.1, 4.4, 0.1)], (h) =>
      plainLight(k, h)
    )
    const m = -deep / 2,
      crest = 5.72
    slope(
      k,
      slates,
      [main, eaves - 0.06, o],
      [long + 0.12, eaves - 0.06, o],
      [long + 0.12, crest, m],
      [main - 0.6, crest, m]
    )
    slope(
      k,
      slates,
      [long + 0.12, eaves - 0.06, -deep - o],
      [main, eaves - 0.06, -deep - o],
      [main - 0.6, crest, m],
      [long + 0.12, crest, m]
    )
    gable(
      k,
      [long, 0],
      [long, -deep],
      eaves - 0.02,
      [
        [0, eaves - 0.02],
        [deep / 2, crest - 0.05],
        [deep, eaves - 0.02],
      ],
      buffBrick
    )
    ridgeTiles(k, main - 0.4, long + 0.1, deep / 2, crest)
    gutter(k, main, long + 0.1, 0, eaves)
    downpipe(k, main, 0, grade(main, 0.2), top - 0.1, dark)
  })
  return true
}

/** 9 Elm Street, and 9a, which fills the gap between it and No. 10. */
export function elmHouse(k: Kit, site: Feature) {
  const nine = site.id === 'w171465030'
  onFront(k, site, nine ? 3 : 5, (w, base, grade) => {
    const foot = (x: number) => Math.max(grade(x, 0.3) + 0.12, base + 0.1),
      wallTint = nine ? 'stock:#cdcebf' : 'stock:#ece8d0'
    const top = nine ? 5.15 : 5.05,
      depth = nine ? 6.2 : 6.33,
      rear = nine ? 5.2 : 5.05,
      peak = nine ? 6.9 : 6.6
    front(
      k,
      0,
      0,
      {
        w,
        wall: wallTint,
        arch: 'stock:#fff6d6',
        upper: nine ? [1.25, 3.95] : [{ at: 1.2 }, { at: 3.6 }],
        lower: [nine ? 3.8 : 3.45],
        doors: nine
          ? [{ at: 1.2, tint: 'enamel:#2d4a43', impost: chalk, ribs: 5 }]
          : [{ at: 1.2, tint: 'enamel:#4a5459', square: true, light: 0.34, cap: 'stock:#fff6d6' }],
        scraper: false,
      },
      { top, upper: [3.02, 4.6, 0.95], lower: [0.72, 2.34, 1.05], spring: 2.1, half: 0.44, step: 0.12 },
      base,
      foot
    )
    roof(
      k,
      { l: 0, r: w, L: 0, R: w, dl: depth, dr: depth },
      [
        [0, top],
        [3, peak],
        [depth, rear],
      ],
      wallTint,
      { near: 0.18, ends: [base, base] }
    )
    ridgeTiles(k, 0, w, 3, peak)
    const room: Room = nine
      ? { l: 0.1, r: 5.35, from: depth, to: 11.6, eaves: 4.75, ridge: 5.9 }
      : { l: 0.05, r: 3.5, from: depth, to: 10, eaves: 2.9 }
    yardSide(
      k,
      0,
      w,
      depth,
      base,
      rear,
      { upper: nine ? [] : [1.2, 3.6], lower: [], doors: [4.2] },
      [room],
      {
        upper: [3.35, 4.7],
        lower: [0.8, 2.3],
        floor: grade(4, -depth - 0.4) + 0.1,
      },
      wallTint
    )
    yardRooms(k, [room], base, wallTint)
    gutter(k, 0, w, 0, top)
    partyStack(k, nine ? 0.35 : w - 0.35, 3.2, 5.6, peak + 1.2, nine ? 3 : 1, 0.9, 0.55)
    downpipe(k, w - 0.12, 0, grade(w, 0.2), top - 0.1, dark)
  })
  return true
}
