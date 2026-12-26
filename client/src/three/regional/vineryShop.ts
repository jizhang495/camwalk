import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { holes, pane, pipe, shopFront, type Pane, type Shop } from './cromwellShops'
import { coat, facing, frameOn, onPlan, rake, slope, wall, type Bed, type Plane } from './planBlocks'
import { annex, salon, shop, shopCorners, stair } from './vineryShopPlan'

// The shop with a flat above it and the hair salon beside it, 4 Vinery Way.
//
// https://www.geograph.org.uk/photo/7818869 (Hugh Venables, 20 December 2017) gives the signs, the
// shop fronts, the render, the brick cornices and the stair at the side.
// https://www.geograph.org.uk/photo/743104 (Keith Edkins, 29 March 2008) shows the same building with
// the older signs, the red forecourt, the pillar box and the hoops.
// The Environment Agency survey of 11 December 2019 gives the roofs, the depth of the salon and the
// flat rooms in the corner. The backs were not seen, so their windows and doors are an estimate.

const render = coat('render:#c3b483'),
  red = { ...coat('brick:#85564a'), scale: coat('brick').scale * 1.2 },
  /** The same brick on boxes, which take no gain. */
  boxes = 'brick:#c4a092',
  cover = 'concrete:#4c4946',
  crest = '#4b4541',
  white = '#eceae3',
  gutter = '#e2e1da'

/** The two houses share a level, so that the shop signs and the roofs meet. */
let common: number | undefined
function onShop(k: Kit, site: Feature, eaves: number, paint: (bed: Bed) => void) {
  const level =
    k.scope === 'building'
      ? 0
      : (common ??= foundationLevel(region.buildings.find(({ id }) => id === 'w133033449') as Feature))
  const shift = k.scope === 'building' ? 0 : level - foundationLevel(site)
  k.at(0, shift, 0, 0, () => onPlan(k, site, frameOn(...shopCorners), eaves, (bed) => paint({ ...bed, level })))
}
function ridge(k: Kit, a: Vec2, b: Vec2, from: number, to = from) {
  k.rod(a[0], from + 0.01, -a[1], b[0], to + 0.01, -b[1], 0.09, crest, 6)
}
/** Red brick courses, one row of dentils and a white gutter under the roof. */
function cornice(k: Kit, w: number, eaves: number, over: number, ends: Vec2 = [0, 0]) {
  const [a, b] = [-ends[0], w + ends[1]],
    x = (a + b) / 2
  k.box(x, eaves - 0.2, 0.03, b - a, 0.22, 0.1, boxes)
  k.box(x, eaves + 0.02, 0.1, b - a, 0.22, 0.24, boxes)
  const n = Math.round(w / 0.23)
  for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, eaves - 0.15, 0.12, 0.11, 0.12, 0.12, boxes)
  // The gutter runs on round free corners.
  const reach = ends.map((e) => (e ? over : 0))
  k.box((w + reach[1] - reach[0]) / 2, eaves - 0.01, over, w + reach[0] + reach[1], 0.12, 0.09, gutter)
}
const sash = (x: number, low: number, h: number, w = 0.95): Pane => ({ x, w, low, h, bar: 0.5 })
/** Post Office signs carry their name on a red oval. */
function oval(k: Kit, x: number, y: number, z: number, r: number) {
  k.cyl(x, y, z, r, r, 0.012, '#d5202b', 20, Math.PI / 2)
}

const front: Shop = {
  from: 0.1,
  to: 9.8,
  pier: '#2b2d2f',
  board: '#33453b',
  sign: [2.56, 3.2],
  frame: '#26282a',
  riser: '#26282a',
  parts: [
    { kind: 'case', from: 0.3, to: 2.2, stock: 'shelves' },
    { kind: 'case', from: 2.28, to: 4.35, stock: 'shelves' },
    { kind: 'door', from: 4.45, to: 6.1, double: true },
    { kind: 'solid', from: 6.2, to: 9.75, paint: boxes },
  ],
}

export function vineryShop(k: Kit, site: Feature) {
  const { wide, deep, eaves: E, pitch: P, over } = shop
  onShop(k, site, E, (bed) => {
    const top = E + P * over - 0.06,
      half = deep / 2,
      H = E + P * (half + over)
    const upper = [sash(2.25, 3.5, 1.32), sash(5.05, 3.5, 1.32), sash(7.85, 3.5, 1.32)]
    const base = k.scope === 'building' ? -0.12 : -0.35
    wall(bed, [0, 0], [wide, 0], {
      brick: render,
      under: top,
      foot: 2.56,
      openings: holes(upper),
      detail: (w) => {
        for (const one of upper) pane(k, one)
        // Floor under the shop, and the end walls beside its front.
        k.box(w / 2, base / 2 - 0.02, -0.25, w - 0.02, -base, 0.4, 'stone:#8b857b')
        for (const x of [0.065, w - 0.065]) k.box(x, 1.28 + base / 2, -0.19, 0.1, 2.56 - base, 0.4, x < 1 ? boxes : 'plaster:#c3b483')
        shopFront(k, front, 1)
        // Fascia in three colours, as in December 2017.
        k.box(2.15, 2.88, 0.14, 4.08, 0.6, 0.03, '#e9e9e6')
        k.box(8.95, 2.88, 0.14, 1.66, 0.6, 0.03, '#ececea')
        const plain = { border: false, font: 'Arial' }
        k.sign(2.3, 2.88, 0.17, 3, 0.46, 'Costcutter', 'transparent', '#1d1f22', 0, { ...plain, weight: 900, height: 0.86 })
        k.sign(6.95, 2.78, 0.146, 1.9, 0.27, 'Vinery Store', 'transparent', '#b9d23c', 0, { ...plain, weight: 700, height: 0.8 })
        oval(k, 8.95, 2.88, 0.158, 0.24)
        k.sign(8.95, 2.88, 0.18, 0.36, 0.2, 'POST OFFICE', 'transparent', '#ffffff', 0, { ...plain, weight: 700, height: 0.42 })
        // Brick band over the sign, with two lamps.
        k.box(w / 2, 3.31, 0.03, w, 0.15, 0.1, boxes)
        for (const x of [3.9, 6.3, 8.6]) {
          k.rod(x, 3.3, 0.08, x, 3.42, 0.4, 0.015, '#26282a', 5)
          k.box(x, 3.4, 0.42, 0.24, 0.09, 0.12, '#26282a')
        }
        // Brick pier with the cash machine, then dark and pale panels over a brick riser.
        k.box(6.72, 1.4, -0.0, 0.62, 0.78, 0.05, '#55534c')
        k.box(6.72, 1.46, 0.03, 0.5, 0.56, 0.02, 'glass:#a9a58d')
        k.box(7.85, 1.53, 0, 1.15, 1.94, 0.05, '#1f2a35')
        k.box(8.72, 1.53, 0, 0.54, 1.94, 0.05, '#3b5145')
        for (const [y, tint] of [[2, '#22262b'], [1.72, '#c7343c'], [1.52, '#2b4b8d'], [1.3, '#d9d9d6'], [1.08, '#c7343c']] as const)
          k.box(8.72, y, 0.03, 0.4, 0.15, 0.012, tint)
        k.box(9.4, 1.33, 0, 0.7, 2.34, 0.06, '#eceae6')
        k.box(9.4, 0.42, 0.035, 0.46, 0.1, 0.012, '#d5202b')
        oval(k, 9.48, 1.96, 0.036, 0.09)
        // Double sided Post Office sign above the corner.
        k.box(8.95, 3.86, 0.42, 0.06, 0.62, 0.6, '#eceae6')
        for (const s of [-1, 1]) {
          k.cyl(8.95 + s * 0.034, 3.96, 0.42, 0.2, 0.2, 0.012, '#d5202b', 18, 0, 0, Math.PI / 2)
          k.box(8.95 + s * 0.034, 3.63, 0.42, 0.012, 0.12, 0.54, '#d5202b')
        }
        k.box(8.95, 4.1, 0.08, 0.04, 0.04, 0.16, '#55585a')
        // White tree of the shop chain on the second window, and pale letters on the first.
        k.cyl(3.3, 1.66, -0.1, 0.44, 0.44, 0.012, '#dfe5e4', 14, Math.PI / 2)
        for (let i = 0; i < 9; i++) {
          const t = (i / 9) * Math.PI * 2
          k.cyl(3.3 + 0.4 * Math.cos(t), 1.66 + 0.4 * Math.sin(t), -0.1, 0.15, 0.15, 0.011, '#dfe5e4', 9, Math.PI / 2)
        }
        k.box(3.3, 0.82, -0.1, 0.07, 0.9, 0.012, '#dfe5e4')
        for (const [y, w0] of [[1.92, 0.5], [1.68, 0.8], [1.44, 0.62]]) k.box(1.25, y, -0.1, w0, 0.13, 0.012, '#dfe5e4')
        cornice(k, w, E, over, [0, 0.12])
      },
    })
    // Side towards the lane: a stair to the white door of the flat.
    wall(bed, [wide, 0], [wide, deep], {
      brick: render,
      under: top,
      openings: [{ x: 4.65, w: 0.95, low: stair.rise, top: stair.rise + 2.05, deep: 0.1 }],
      detail: (w) => {
        k.box(4.65, stair.rise + 1.02, -0.08, 0.95, 2.05, 0.05, '#e8e8e4')
        for (const y of [0.55, 1.45]) k.box(4.65, stair.rise + y, -0.045, 0.62, 0.62, 0.02, '#d9dad6')
        k.box(4.98, stair.rise + 1, -0.03, 0.03, 0.12, 0.05, 'metal:#8d9193')
        cornice(k, w, E, over, [0.12, 0.12])
        k.box(6.9, 1.05, -0.0, 0.8, 2.1, 0.05, '#b5a674')
        k.box(7.2, 1.05, 0.04, 0.03, 0.14, 0.04, 'metal:#8d9193')
        steelStair(k)
      },
    })
    const back = [sash(1.2, 3.55, 1.2), sash(4.3, 3.55, 1.2), sash(7.3, 3.55, 1.2, 0.7)]
    wall(bed, [wide, deep], [annex[0][0], deep], { brick: render, under: top })
    wall(bed, [annex[0][0], deep], [0, deep], {
      brick: render,
      under: top,
      foot: 2.8,
      openings: holes(back),
      detail: () => back.forEach((one) => pane(k, one)),
    })
    facing(bed, [wide, deep], [0, deep], (w) => cornice(k, w, E, over, [0.12, 0]))
    // The roof dies against the higher roof of the salon.
    const meet = (y: number) => salon.over - (y - salon.eaves) / salon.pitch
    const at = (salon.eaves + salon.pitch * salon.over - E) / P - over
    const F: Plane = [0, P, E + P * over],
      R: Plane = [0, -P, E + P * (deep + over)],
      hip: Plane = [-P, 0, E + P * (wide + over)]
    const end = wide - half
    slope(bed, [[0, -over], [wide + over, -over], [end, half], [meet(H), half], [0, at]], F, cover)
    slope(bed, [[meet(H), half], [end, half], [wide + over, deep + over], [0, deep + over], [0, deep - at]], R, cover)
    slope(bed, [[wide + over, -over], [wide + over, deep + over], [end, half]], hip, cover)
    ridge(k, [meet(H), half], [end, half], H)
    for (const v of [-over, deep + over]) ridge(k, [wide + over, v], [end, half], E, H)
    // Boxed eaves.
    k.box((wide + over) / 2, E + 0.03, over / 2, wide + over, 0.04, over, white)
    k.box((wide + over) / 2, E + 0.03, -deep - over / 2, wide + over, 0.04, over, white)
    k.box(wide + over / 2, E + 0.03, -half, over, 0.04, deep + 2 * over, white)

    // Flat rooms in the corner behind.
    const high = 3
    const doors = [{ x: 1.6, w: 0.95, low: 0.05, top: 2.1, deep: 0.1 }]
    const lights = [{ x: 4.2, w: 1.2, low: 1.2, h: 0.95 }, { x: 7.4, w: 1.2, low: 1.2, h: 0.95 }].map((o): Pane => ({ ...o, posts: [0.5] }))
    annex.slice(0, 2).forEach((p, i) => {
      const q = annex[i + 1]
      wall(bed, p, q, {
        brick: render,
        under: high,
        openings: i ? [] : [...doors, ...holes(lights)],
        detail: (w) => {
          if (!i) {
            k.box(1.6, 1.07, -0.08, 0.95, 2.05, 0.05, '#e3e2dc')
            lights.forEach((one) => pane(k, one))
          }
          k.box(w / 2, high, 0.03, w + 0.12, 0.2, 0.1, '#d9d8d1')
        },
      })
    })
    slope(bed, [annex[3], annex[0], annex[1], annex[2]], [0, 0, high], 'felt')
  })
}

/** Galvanised stair along the side wall, in its wall space. X runs away from the street. */
function steelStair(k: Kit) {
  const { foot, top, end, near, far, rise } = stair,
    steel = 'metal:#8c9294',
    out = [near - shop.wide, far - shop.wide],
    z = (out[0] + out[1]) / 2,
    w = out[1] - out[0],
    n = 14,
    long = top - foot,
    tilt = Math.atan2(rise, long)
  for (let i = 1; i < n; i++) k.box(foot + (long * i) / n, (rise * i) / n - 0.02, z, long / n + 0.05, 0.035, w - 0.08, 'metal:#6f7678')
  for (const s of out) k.box((foot + top) / 2, rise / 2 - 0.05, s, Math.hypot(rise, long), 0.2, 0.04, steel, 0, 0, tilt)
  k.box((top + end) / 2, rise - 0.05, z, end - top, 0.1, w, 'metal:#6f7678')
  for (const x of [top + 0.05, end - 0.05]) for (const s of out) k.box(x, rise / 2 - 0.1, s, 0.07, rise + 0.1, 0.07, steel)
  const rail = (x0: number, y0: number, x1: number, y1: number, s0: number, s1: number) => {
    for (const up of [0.55, 1.05]) k.rod(x0, y0 + up, s0, x1, y1 + up, s1, 0.02, steel, 6)
    const m = Math.max(1, Math.round(Math.hypot(x1 - x0, s1 - s0) / 0.8))
    for (let i = 0; i <= m; i++) {
      const t = i / m,
        [x, y, s] = [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, s0 + (s1 - s0) * t]
      k.rod(x, y, s, x, y + 1.05, s, 0.02, steel, 6)
    }
  }
  rail(foot + 0.1, 0.1, top, rise, out[1], out[1])
  rail(top, rise, end, rise, out[1], out[1])
  rail(end, rise, end, rise, out[1], out[0])
}

const parlour: Shop = {
  from: salon.from + 0.08,
  to: -0.1,
  pier: '#5a2630',
  board: '#5e1f2b',
  sign: [2.6, 3.2],
  frame: '#e7e5df',
  riser: '#5a2630',
  parts: [
    { kind: 'pane', from: salon.from + 0.45, to: -4.35 },
    { kind: 'pane', from: -4.3, to: -2.65 },
    { kind: 'door', from: -2.55, to: -1.05, double: true, paint: '#e7e5df' },
    { kind: 'solid', from: -0.85, to: -0.2, paint: '#e4e2dc' },
  ],
}
export function vinerySalon(k: Kit, site: Feature) {
  const { from, deep, eaves: E, pitch: P, over } = salon
  onShop(k, site, E, (bed) => {
    const [l, r] = [from - over, over],
      mid = (l + r) / 2,
      H = E + P * (mid - l)
    // The street gable is cut off by a small hip.
    const clip = E + 1,
      p = 0.85,
      verge = 0.15,
      run = (clip - E) / P,
      start = -verge + (H - clip) / p,
      tail = deep + over,
      stop = tail - (mid - l)
    const L: Plane = [P, 0, E - P * l],
      R: Plane = [-P, 0, E + P * r],
      hip: Plane = [0, p, clip + p * verge],
      rear: Plane = [0, -P, E + P * tail]
    const lower = ([a, b, c]: Plane): Plane => [a, b, c - 0.08]
    const sashes = [sash(1.4, 3.5, 1.35, 0.86), sash(3.05, 3.5, 1.35, 0.86), sash(4.75, 3.5, 1.35, 0.86)]
    const base = k.scope === 'building' ? -0.12 : -0.35
    wall(bed, [from, 0], [0, 0], {
      brick: red,
      under: [lower(L), [0, 0, clip - 0.02], lower(R)],
      foot: 2.6,
      openings: holes(sashes),
      detail: (w) => {
        for (const one of sashes) {
          pane(k, one)
          k.box(one.x, one.low - 0.1, 0.03, one.w + 0.2, 0.08, 0.12, boxes)
        }
        // Cream half round over the middle window, in a ring of brick.
        const { x } = sashes[1],
          y = 4.87,
          rad = 0.43
        const n = 12
        for (let i = 0; i < n; i++) {
          const [s, e] = [(Math.PI * i) / n, (Math.PI * (i + 1)) / n]
          k.tri([x, y, 0.02], [x + rad * Math.cos(s), y + rad * Math.sin(s), 0.02], [x + rad * Math.cos(e), y + rad * Math.sin(e), 0.02], '#d9cfa4')
          const m = (s + e) / 2
          k.box(x + (rad + 0.1) * Math.cos(m), y + (rad + 0.1) * Math.sin(m), 0.01, 0.2, 0.125, 0.06, boxes, 0, 0, m)
        }
        for (const one of [sashes[0], sashes[2]]) k.box(one.x, 4.95, 0.01, one.w + 0.3, 0.2, 0.05, boxes)
        k.box(w / 2, 5.5, 0.03, w - 0.3, 0.08, 0.1, boxes)
        k.box(w / 2, 3.31, 0.03, w, 0.15, 0.1, boxes)
        k.box(w / 2, base / 2 - 0.02, -0.25, w - 0.02, -base, 0.4, 'stone:#8b857b')
        k.box(0.06, 1.3 + base / 2, -0.19, 0.08, 2.6 - base, 0.4, boxes)
        k.at(-from, 0, 0, 0, () => {
          shopFront(k, parlour, 4)
          k.sign(-3.5, 2.9, 0.146, 4.4, 0.46, 'Vinery Hair Studio', 'transparent', '#f0e3e0', 0, { font: 'Georgia,serif', border: false, weight: 700, height: 0.8 })
          // Folded blind under the sign.
          k.box(-3.2, 2.56, 0.17, 5.9, 0.09, 0.2, '#8a3247')
          k.box(-3.2, 2.5, 0.25, 5.9, 0.12, 0.02, '#a94a5c')
          k.box(-0.75, 3.62, 0.28, 0.06, 0.32, 0.5, '#dcdad4')
        })
        // White verges and a gutter along the cut top.
        const [xl, xr] = [l - from, r - from]
        rake(k, [xl, E], [xl + run, clip], 0.16, 0, verge + 0.02, white)
        rake(k, [xr - run, clip], [xr, E], 0.16, 0, verge + 0.02, white)
        k.box((xl + xr) / 2, clip - 0.02, verge + 0.02, xr - xl - 2 * run + 0.3, 0.11, 0.12, gutter)
        k.box((xl + xr) / 2, clip - 0.05, verge / 2, xr - xl - 2 * run, 0.04, verge, white)
      },
    })
    const long = (list: number[], low: number, w = 1) => list.map((x) => sash(x, low, 1.25, w))
    // Towards the garages of number 6.
    const east = [...long([4, 8.6, 13.2, 18], 3.6), ...long([8.6, 18], 1, 1.2)]
    wall(bed, [from, deep], [from, 0], {
      brick: red,
      under: E + P * over - 0.08,
      openings: [...holes(east), { x: 13.2, w: 0.95, low: 0.05, top: 2.1, deep: 0.1 }],
      detail: (w) => {
        for (const one of east) pane(k, one)
        k.box(13.2, 1.07, -0.08, 0.95, 2.05, 0.05, '#e6e6e1')
        k.box(w / 2, E - 0.02, over - 0.02, w + over, 0.12, 0.08, gutter)
        k.box(w / 2, E, over / 2, w + over, 0.04, over, white)
        for (const x of [2, 15.6]) pipe(k, x, E - 0.1, -0.1, '#d8d7d0')
      },
    })
    const end = [sash(1.7, 3.6, 1.25), sash(4.6, 3.6, 1.25), sash(4.6, 1, 1.25, 1.2)]
    wall(bed, [0, deep], [from, deep], {
      brick: red,
      under: E + P * over - 0.08,
      openings: [...holes(end), { x: 1.7, w: 0.95, low: 0.05, top: 2.1, deep: 0.1 }],
      detail: (w) => {
        for (const one of end) pane(k, one)
        k.box(1.7, 1.07, -0.08, 0.95, 2.05, 0.05, '#e6e6e1')
        k.box(w / 2, E - 0.02, over - 0.02, w + 2 * over, 0.12, 0.08, gutter)
        k.box(w / 2, E, over / 2, w + 2 * over, 0.04, over, white)
      },
    })
    // Over the flat rooms, then down to the ground behind them.
    const joint = annex[1][1],
      west = long([3, 7], 3.6)
    wall(bed, [0, shop.deep], [0, joint], {
      brick: red,
      under: E + P * over - 0.08,
      foot: 2.8,
      openings: holes(west),
      detail: () => west.forEach((one) => pane(k, one)),
    })
    wall(bed, [0, joint], [0, deep], { brick: red, under: E + P * over - 0.08 })
    facing(bed, [0, shop.deep], [0, deep], (w) => {
      k.box(w / 2, E - 0.02, over - 0.02, w, 0.12, 0.08, gutter)
      k.box(w / 2, E, over / 2, w, 0.04, over, white)
    })
    slope(bed, [[l, tail], [l, -verge], [l + run, -verge], [mid, start], [mid, stop]], L, cover)
    slope(bed, [[r, -verge], [r, tail], [mid, stop], [mid, start], [r - run, -verge]], R, cover)
    slope(bed, [[l + run, -verge], [r - run, -verge], [mid, start]], hip, cover)
    slope(bed, [[r, tail], [l, tail], [mid, stop]], rear, cover)
    ridge(k, [mid, start], [mid, stop], H)
    for (const u of [l + run, r - run]) ridge(k, [u, -verge], [mid, start], clip, H)
    for (const u of [l, r]) ridge(k, [u, tail], [mid, stop], E, H)
  })
}
