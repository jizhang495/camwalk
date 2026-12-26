import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, flat, sheet } from '../regional/homeFinish'
import { door, eavesBoard, onEdge, onFront, opening, pipe, sash, sill, slope, stack, verge, wall, type Bands, type Opening, type Site } from '../regional/gwydirParts'
import { dormer } from '../regional/gwydirShopParts'
import { black, crest, fascia, lobby, pilaster, quad, slates, sooty, strip } from '../regional/norfolkWestParts'
import { lobby15 } from '../regional/norfolkWestPlan'
import type { BuildingDetail } from './types'

// 15-17 Norfolk Street at the corner of Caroline Place, the drapers A. H. Frost for much of the
// twentieth century and homes behind the old shopfront now. All of it, with the rendered lower part
// of the gable and the great stack, is in the photograph of 11 September 2020 on
// https://capturingcambridge.org/petersfield/norfolk-street/13-norfolk-street/. The dormers are
// also in https://www.geograph.org.uk/photo/3983832 (2014) and in a view of April 1974 on the
// same page. Eaves and ridge follow the 2019 height survey. The depth of the lobby is an estimate.
const red = coat('brick:#90644d'),
  taupe = '#8d8378',
  render = coat('dash:#8f765c'),
  stock = coat('gault:#cdb47d'),
  pale = coat('gault:#a3947a'),
  buff = '#b99c68',
  frame = '#8b857b',
  stone = '#bdb5a6'
const eaves = 7.6,
  top = 11.4,
  mid = -5.4,
  back = -7,
  low = 10.3

function shop(k: Kit, s: Site) {
  const W = s.width,
    foot = s.foot([0, 0], [W, 0]),
    head = 3.5,
    wood = flat(taupe),
    { left: b, right: c, deep } = lobby15
  const riser: Bands = [[99, stock]],
    timber: Bands = [[99, wood]]
  /** Two sashes with shutters behind them, top lights, and a brick foot with a cellar light. */
  const bay = (l: number, r: number) => {
    const w = (r - l) / 2,
      cellar = opening((l + r) / 2, 0.86, 0.34, 0.74, 0.14)
    strip(k, s, [0, 0], [W, 0], [l, r], { tops: 1.1, bands: riser, ops: [{ ...cellar, x: cellar.x - l }] }, () => {
      const o = { ...cellar, x: cellar.x - l }
      sheet(k, o.x - 0.43, o.x + 0.43, 0.34, 0.74, -0.13, 'glass:#3b444b')
      k.box(o.x, 0.55, -0.1, 0.86, 0.04, 0.05, frame)
      sill(k, { ...o, low: o.low + 0.01 }, stone, 0.05, 0.08, 0.06)
      for (let i = 0; i < 9; i++) k.box(o.x + (i - 4) * 0.115, 0.85, 0.006, 0.1, 0.2, 0.02, '#c9b27e', 0, 0, (4 - i) * 0.045)
    })
    const sashes = [l + w / 2, r - w / 2].map((x) => opening(x - l, w - 0.12, 1.2, 3.02, 0.06, taupe)),
      upper = opening((r - l) / 2, r - l - 0.14, 3.12, 3.46, 0.05, taupe)
    strip(k, s, [0, 0], [W, 0], [l, r], { base: 1.1, tops: head, bands: timber, ops: [...sashes, upper] }, () => {
      for (const o of sashes) shuttered(k, o)
      sheet(k, upper.x - upper.w / 2, upper.x + upper.w / 2, upper.low, upper.top, -0.045, 'glass:#2d3335')
      k.box((r - l) / 2, 1.13, 0.05, r - l + 0.1, 0.1, 0.2, taupe)
      k.box((r - l) / 2, 3.07, 0.02, r - l + 0.04, 0.09, 0.1, taupe)
    })
  }
  const [a, d] = [0.56, 6.66]
  bay(a, b)
  bay(c, d)
  // Lobby between the bays. The right bay has a sash on its side as well.
  const floor = s.grade(3.5, 0.3) + 0.13
  lobby(k, [b, c], [floor, head - 0.012], deep, false, { foot, floor: 'stone:#9c9285' })
  onEdge(k, [b, 0], [b, -deep], (w) => sheet(k, 0, w, floor, head, 0, dim(taupe, 0.86)))
  const side = opening(deep / 2, deep - 0.2, 1.2, 3.02, 0.05, taupe)
  wall(k, s, [c, -deep], [c, 0], { base: foot, tops: 1.1, bands: riser })
  wall(k, s, [c, -deep], [c, 0], { base: 1.1, tops: head, bands: timber, ops: [side] }, () => {
    shuttered(k, side)
    k.box(deep / 2, 1.13, 0.03, deep, 0.1, 0.12, taupe)
  })
  sheet(k, b, c, floor, head, -deep, dim(taupe, 0.7))
  const main = opening((b + c) / 2, 1.1, floor, 2.9, deep)
  door(k, main, { paint: '#5b5d5c', frame: taupe, over: 0.62, step: false })
  for (const x of [b + 0.22, c - 0.22]) k.box(x, (floor + 2.9) / 2, -deep + 0.02, 0.3, 2.9 - floor, 0.05, taupe)
  // Second door at the right end.
  const step = s.grade(7.4, 0.3) + 0.12
  lobby(k, [6.98, 7.86], [step, head], 0.5, dim(taupe, 0.85), { foot, floor: 'stone:#9c9285' })
  door(k, opening(7.42, 0.88, step, head, 0.5), { paint: '#6f6a62', frame: taupe, over: 0.9, step: false })
  pilaster(k, 0.29, 0.48, [foot, head], taupe, { out: 0.13, foot: 0.5 - foot })
  pilaster(k, 6.82, 0.28, [foot, head], taupe, { out: 0.1, foot: 0.5 - foot })
  pilaster(k, W - 0.22, 0.42, [foot, head], taupe, { out: 0.13, foot: 0.5 - foot })
  fascia(k, [0, W], [head, 3.92], taupe, { out: 0.14, crown: 0.16, over: 0.2, flash: 0.12 })
}
function shuttered(k: Kit, o: Opening) {
  sash(k, o, { frame: taupe, lights: 1, glass: 'glass:#2f383d' })
  // White louvres over the lower half.
  const w = o.w - 0.12,
    mid = (o.low + o.top) / 2
  sheet(k, o.x - w / 2, o.x + w / 2, o.low + 0.06, mid - 0.03, -o.deep + 0.012, '#c9cbbf')
  for (let i = 0; i < 9; i++) sheet(k, o.x - w / 2 + 0.05, o.x + w / 2 - 0.05, o.low + 0.12 + i * 0.082, o.low + 0.165 + i * 0.082, -o.deep + 0.016, '#e4e5dc')
}

function front(k: Kit, s: Site) {
  const W = s.width
  const ops = [1.2, 3.3, 6.05].map((x) => opening(x, 1.0, 4.62, 6.72, 0.14))
  wall(k, s, [0, 0], [W, 0], { base: 3.95, tops: eaves, bands: [[99, red]], ops }, () => {
    for (const o of ops) {
      sash(k, o, { frame, lights: 1 })
      k.box(o.x, 6.9, 0.012, 1.34, 0.36, 0.034, buff)
      sill(k, o, stone, 0.09, 0.14, 0.1)
    }
    // Stone band below the gutter.
    k.box(W / 2, eaves - 0.3, 0.02, W, 0.07, 0.06, '#a08a66')
    pipe(k, 0.12, 4.2, eaves - 0.2, 0.08, black)
    k.rod(0.12, 4.22, 0.08, -0.12, 3.98, 0.1, 0.045, black, 6)
    // Two lamps on a scrolled bracket.
    k.rod(0.5, 5.05, 0.01, 0.5, 5.12, 0.62, 0.012, black, 5)
    k.rod(0.5, 5.35, 0.02, 0.5, 5.12, 0.4, 0.01, black, 5)
    for (const z of [0.42, 0.66]) k.box(0.5, 4.98, z, 0.2, 0.13, 0.22, '#2c2b2a')
    k.box(4.72, 4.36, 0.02, 0.18, 0.18, 0.04, '#b9b2a2')
    k.box(7.0, 4.58, 0.05, 0.2, 0.26, 0.1, '#d8cc9c', 0, 0, 0.4)
  })
}

function gables(k: Kit, s: Site) {
  const [A, , C, D] = s.ring
  const n = Math.hypot(A[0], A[1]),
    line: Vec2[] = [
      [0, low],
      [n + mid, top],
      [n, eaves],
    ]
  const attic = opening(n - 5.35, 0.66, 8.75, 10.05, 0.12),
    hall = opening(n - 5.65, 0.76, 1.3, 3.0, 0.12)
  const P: Vec2 = [A[0], A[1]]
  // Pale brick above, then the thicker rendered part with the chimney breast.
  wall(k, s, P, [0, 0], { tops: line, bands: [[99, pale]], ops: [attic, hall] }, () => {
    sash(k, attic, { frame: '#565c5e' })
    k.box(attic.x, attic.top + 0.12, 0.012, 0.94, 0.24, 0.03, '#c3bba9')
    sill(k, attic, '#c3bba9')
    sash(k, hall, { frame: '#54565a', rows: 2, lights: 2 })
    // Red corner of the front, tied into the pale brick.
    for (let i = 0; i < 13; i++) k.box(n - (i % 2 ? 0.12 : 0.18), 5.35 + i * 0.17, 0.004, i % 2 ? 0.24 : 0.36, 0.155, 0.016, red.tint)
    verge(k, line, -0.05, '#55585a', 0.1, 0.22)
  })
  k.at(0, 0, 0, 0, () => {
    const u: Vec2 = [-P[1] / n, P[0] / n].map((v) => -v * 0.07) as Vec2
    const p: Vec2 = [P[0] + u[0], P[1] + u[1]],
      q: Vec2 = [u[0], u[1]]
    const [l, r] = [n - 3.85, n - 2.4]
    const skin: Bands = [[99, render]]
    strip(k, s, p, q, [0, l], { tops: [[0, 4.75], [l, 6.75]], bands: skin, ops: [{ ...hall, deep: 0.08 }] }, () => {
      sill(k, { ...hall, deep: 0.19 }, stone, 0.12, 0.09, 0.1)
      k.box(l / 2, 5.73, -0.035, Math.hypot(l, 2), 0.05, 0.08, render.tint, 0, 0, Math.atan2(2, l))
    })
    strip(k, s, p, q, [l, r], { tops: 12.0, bands: skin })
    strip(k, s, p, q, [r, n], { tops: [[0, 6.75], [n - r, 5.2]], bands: skin }, (w) => {
      k.box(w / 2, 5.955, -0.035, Math.hypot(w, 1.55), 0.05, 0.08, render.tint, 0, 0, -Math.atan2(1.55, w))
      pipe(k, w - 0.42, s.foot(p, q) + 0.05, 3.9, 0.06, black)
      k.rod(w - 0.42, 3.88, 0.06, w + 0.08, 4.0, 0.08, 0.045, black, 6)
      // Dish and the patch of paler render.
      k.cyl(0.42, 4.5, 0.42, 0.4, 0.4, 0.05, '#6d6c6a', 16, Math.PI / 2 - 0.25, 0, 0.5)
      k.rod(0.75, 4.75, 0.02, 0.45, 4.5, 0.4, 0.02, '#5c5b59', 5)
    })
    onEdge(k, p, q, () => {
      quad(k, [[l, 6.7, 0], [l, 12, 0], [l, 12, -0.08], [l, 6.7, -0.08]], render.tint)
      quad(k, [[r, 6.7, -0.08], [r, 12, -0.08], [r, 12, 0], [r, 6.7, 0]], render.tint)
      k.cyl((l + r) / 2 - 0.35, 3.05, 0.004, 0.26, 0.26, 0.008, '#a49c8e', 12, Math.PI / 2)
      k.box(n - 5.65 + 0.0, 3.06, 0.01, 0.92, 0.12, 0.03, stone)
    })
  })
  // The stack above the roof is brick on its other sides.
  const f = (u: number): Vec2 => [P[0] * (1 - u / n), P[1] * (1 - u / n)]
  const [x, z] = f(n - 3.125)
  k.at(x, 0, z, Math.atan2(P[1], -P[0]), () =>
    stack(k, { x: 0, z: -0.31, wide: 0.6, long: 1.43, low: 8.4, top: 12.15, pots: 3, tall: 0.6, brick: coat('brick:#5f4438'), clay: '#c08e62', across: true })
  )
  // West gable over the roof of 13.
  const w: Vec2 = [D[0], D[1]]
  wall(k, s, C, w, { base: 4, tops: [[0, eaves], [-mid, top], [Math.hypot(w[0] - C[0], w[1]), low]], bands: [[99, sooty]] }, () => verge(k, [[0, eaves], [-mid, top], [7, low]], -0.05, '#55585a', 0.1, 0.22))
}

function roof(k: Kit, s: Site) {
  const [A, , C, D] = s.ring
  const W = C[0],
    over = 0.16,
    t = (top - eaves) / -mid
  const at = (z: number, p: Vec2, x: number) => x + ((p[0] - x) * z) / p[1]
  const [m, n] = [at(mid, A, 0), at(mid, D, W)]
  slope(k, s, [[-0.05, eaves - over * t, over], [W + 0.05, eaves - over * t, over], [n + 0.05, top, mid], [m - 0.05, top, mid]], slates, eaves)
  slope(k, s, [[m - 0.05, top, mid], [n + 0.05, top, mid], [D[0] + 0.05, low, D[1]], [A[0] - 0.05, low, A[1]]], slates, low)
  crest(k, [m, top + 0.02, mid], [n, top + 0.02, mid])
  k.cyl(m - 0.04, top + 0.26, mid, 0.17, 0.17, 0.07, '#8f4a38', 12, 0, 0, Math.PI / 2)
  eavesBoard(k, [0, 0], [W, 0], eaves, { trim: black, gutter: black, out: over, drop: over * t, ends: [0.05, 0.05] })
  for (const x of [2.7, 6.2]) {
    dormer(k, x, { w: 1.2, eaves, slope: t, back: 1.35, side: 9.85, peak: 10.62, face: 'slate:#b0b5b9', slate: 'slate:#7a7e83', trim: '#e3e2dc', frame: '#e9e8e3', cols: 2 })
    crest(k, [x, 10.62, -1.15], [x, 10.62, -4.1])
  }
}

const model: BuildingDetail = {
  id: 'w134383285',
  name: '15-17 Norfolk Street',
  aliases: ['Former A. H. Frost, drapers'],
  view: [1187.4, -112.2, 1177.2, -105.4, 4.6],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      shop(k, s)
      front(k, s)
      gables(k, s)
      roof(k, s)
    })
    return true
  },
}
export default model
