import type { BuildingDetail } from '../blocks/types'
import type { Kit } from '../kit'
import { arch, coat, endWall, front, iron, panel, placed, railings, roof, stack, type Look, type Sash, type Vec2 } from './causewayParts' // prettier-ignore
import { lid, onFacet, sides, splay } from './defrevilleParts'
import { on } from './napierPlan'
import { casement } from './newmarketNorthModern'
import { courtBay, eveningCourt, type Court } from './newmarketNorthPlan'
import { downpipe } from './tenisonMasonry'

// Evening Court, nine town houses of the late 1990s in one design.
//
// Seen: the listing of No 3 at https://search.savills.com (pictures savills-ec-0 to -3, date not shown, for looking
// only): cream banded ground floor, recessed yellow door, brown-buff brick with red arches, dormers with
// white gables, and at the rear a canted bay under an iron balcony. Fronts of Nos 7 to 9 behind the building
// society in https://www.geograph.org.uk/photo/732592 (2008) and https://www.geograph.org.uk/photo/4824040 (2016).
// Measured: eaves and ridges in the Environment Agency survey of 11 December 2019.
// Estimates: which houses have a garage, the colours of the other doors and the rears of Nos 1, 2 and 4 to 9.
const buff: Look = { brick: coat('gault:#b08c62'), red: coat('brick:#b0502f'), stone: '#e9e4d6', frame: '#f3f2ee' }
const render = coat('render:#dfd0ae'),
  creamy: Look = { ...buff, brick: render },
  tiles = coat('plain:#4d4541'),
  white = '#f1f0ec'
const eaves = 8.7,
  ridge = 11.65,
  base = 2.8
const paints = ['#2d4a3f', '#27345a', '#e0a92e', '#5b2b2c', '#2d4a3f', '#27345a', '#2b2f33', '#5b2b2c', '#2d4a3f']

/** White window of two lights under a red arch or a row of bricks on end. */
const barred = (k: Kit, x: number, w: number, low: number, top: number) => {
  casement(k, x, w, low, top, { transom: 0.5, z: -0.06 })
  k.box(x, (low + top) / 2, -0.055, 0.03, top - low - 0.1, 0.03, white)
  for (const t of [0.25, 0.75]) k.box(x, low + (top - low) * t, -0.055, w - 0.1, 0.028, 0.03, white)
}
const hole = (x: number, w: number, low: number, top: number, rise = 0): Sash => ({ x, w, low, top, rise })
/** A brick wall with openings which the caller fills. */
function brickwork(k: Kit, a: Vec2, b: Vec2, holes: Sash[], paint: (w: number) => void) {
  front(k, a, b, eaves, buff, {
    base,
    doors: holes.map(({ x, w, low, top }) => ({ x, w, foot: low, top, deep: 0.1 })),
    more: (w) => {
      for (const h of holes)
        if (h.rise) arch(k, { x: h.x, w: h.w + 0.06, sill: h.low, head: h.top + 0.05, rise: h.rise }, 0.23, buff.red.tint)
        else k.box(h.x, h.top + 0.12, 0.004, h.w + 0.24, 0.23, 0.03, buff.red.tint)
      k.box(w / 2, base + 0.02, 0.04, w, 0.13, 0.12, '#ded6c2')
      paint(w)
    },
  })
}
/** Joints of the banded render. */
function banding(k: Kit, w: number, gaps: Vec2[]) {
  for (let y = 0.42; y < base - 0.15; y += 0.4) {
    let from = 0
    for (const [a, b] of [...gaps, [w, w] as Vec2].sort((p, q) => p[0] - q[0])) {
      if (a - from > 0.05) k.box((from + a) / 2, y, 0.001, a - from, 0.022, 0.012, '#bdb39c')
      from = Math.max(from, b)
    }
  }
}

function street(k: Kit, c: Court) {
  const { wide: w, garage, flip, n } = c
  const door = flip ? 1.05 : w - 1.05,
    other = flip ? w - 1.65 : 1.65,
    size = garage ? 2.35 : 1.5
  const span = (x: number, s: number): Vec2 => [x - s / 2, x + s / 2]
  front(k, [0, 0], [w, 0], base, creamy, {
    doors: [
      { x: door, w: 1.15, foot: 0.12, top: 2.4, deep: 0.85 },
      garage ? { x: other, w: size, foot: 0.03, top: 2.25, deep: 0.2 } : { x: other, w: size, foot: 0.75, top: 2.35, deep: 0.1 }, // prettier-ignore
    ],
    more: () => {
      banding(k, w, [span(door, 1.15), span(other, size)])
      const paint = paints[n - 1]
      k.box(door, 1.17, -0.82, 1.02, 2.1, 0.06, paint)
      for (const s of [-1, 1]) {
        k.box(door + s * 0.54, 1.26, -0.79, 0.07, 2.28, 0.1, white)
        for (const [a, b] of [[0.3, 1], [1.15, 2.05]]) k.box(door + s * 0.23, (a + b) / 2, -0.785, 0.32, b - a, 0.02, paint) // prettier-ignore
      }
      k.box(door, 2.28, -0.8, 1.1, 0.14, 0.08, white)
      k.box(door, 0.09, -0.42, 1.13, 0.1, 0.86, '#a8745a')
      k.box(door, 0.03, 0.2, 1.3, 0.1, 0.5, 'brick:#a98c66')
      k.ball(door + 0.38, 1.15, -0.76, 0.035, 0.035, 0.035, 'metal:#c9b06a')
      if (garage) {
        k.box(other, 1.14, -0.17, size, 2.24, 0.06, '#eceae3')
        for (let i = 0; i < 4; i++)
          for (const s of [-0.75, -0.25, 0.25, 0.75]) k.box(other + s * (size / 2 - 0.02), 0.32 + i * 0.54, -0.135, 0.48, 0.42, 0.015, '#e2e0d8') // prettier-ignore
      } else {
        barred(k, other, size, 0.75, 2.35)
        k.box(other, 1.55, -0.03, 0.07, 1.6, 0.06, white)
        k.box(other, 0.7, 0.05, size + 0.16, 0.09, 0.2, white)
      }
    },
  })
  const xs = [w * 0.27, w * 0.75]
  brickwork(k, [0, 0], [w, 0], xs.flatMap((x) => [hole(x, 1.08, 3.72, 5.12, 0.12), hole(x, 1.08, 6.42, 7.72)]), () => { // prettier-ignore
    for (const x of xs) {
      barred(k, x, 1.08, 3.72, 5.12)
      barred(k, x, 1.08, 6.42, 7.72)
    }
    downpipe(k, n % 2 ? w - 0.12 : 0.12, 8.4, 0.05, iron)
  })
}

/** White dormer with a small gable and barge boards. */
function gabled(k: Kit, u: number, v: number, foot: number, turn = 0) {
  const [w, h, top, deep] = [1.18, 1.1, 0.5, 2.2]
  k.at(u, foot, -v, turn, () => {
    k.box(0, h / 2, -deep / 2, w, h, deep, '#e9e8e3')
    k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, h + top, 0], white)
    casement(k, 0, w - 0.24, 0.12, h - 0.03, { transom: 0.5, z: 0.01 })
    k.box(0, 0.6, 0.03, 0.03, 0.85, 0.03, white)
    for (const s of [-1, 1]) {
      const over = 0.17,
        a: [number, number, number] = [s * (w / 2 + over), h - 0.13, 0.13],
        b: [number, number, number] = [0, h + top + 0.03, 0.13],
        far = -deep - 0.5
      const [c, d]: [number, number, number][] = [[0, b[1], far], [a[0], a[1], far]] // prettier-ignore
      k.tri(a, s > 0 ? d : b, c, tiles.tint)
      k.tri(a, c, s > 0 ? b : d, tiles.tint)
      const l = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.05, 0.14, l + 0.05, 0.16, 0.05, white, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])) // prettier-ignore
    }
    k.box(0, 0.04, 0.06, w + 0.1, 0.06, 0.2, '#8b9092')
  })
}

function garden(k: Kit, c: Court) {
  const { wide: w, deep: d, flip } = c,
    bay = courtBay(c),
    side = flip ? w - 1.25 : 1.25
  front(k, [w, d], [0, d], base, creamy, {
    doors: [{ x: side, w: 1.2, foot: 0.75, top: 2.3, deep: 0.1 }],
    more: () => {
      banding(k, w, [[side - 0.6, side + 0.6], [bay.x - bay.half, bay.x + bay.half]]) // prettier-ignore
      casement(k, side, 1.2, 0.75, 2.3, { transom: 0 })
      const line = splay(bay.x, bay.half, bay.front, bay.out)
      sides(k, line, (l, i) => {
        panel(k, 0, l, -0.6, base, 0, render)
        if (i === 1) {
          k.box(l / 2, 1.2, 0.02, 1.7, 2.2, 0.05, 'glass:#3b4751')
          for (const x of [-0.82, -0.05, 0.05, 0.82]) k.box(l / 2 + x, 1.2, 0.05, 0.09, 2.2, 0.06, white)
          for (const y of [0.15, 2.26]) k.box(l / 2, y, 0.05, 1.7, 0.1, 0.06, white)
        } else {
          k.box(l / 2, 1.5, 0.02, l - 0.4, 1.55, 0.05, 'glass:#3b4751')
          for (const s of [-1, 1]) k.box(l / 2 + s * (l / 2 - 0.22), 1.5, 0.04, 0.07, 1.6, 0.06, white)
          for (const y of [0.74, 2.27]) k.box(l / 2, y, 0.04, l - 0.38, 0.08, 0.07, white)
        }
        k.box(l / 2, base - 0.02, 0.06, l + 0.14, 0.2, 0.16, '#ddd5c1')
      })
      lid(k, line, base + 0.06, '#b7b3a8')
      // Iron balcony: bars below a band of rings.
      const rail = splay(bay.x, bay.half, bay.front, bay.out)
      railings(k, rail, { foot: base + 0.02, high: 1.05, step: 0.13, spears: false })
      for (let i = 1; i < rail.length; i++)
        onFacet(k, rail[i - 1], rail[i], (l) => {
          const m = Math.max(2, Math.round(l / 0.155))
          for (let j = 0; j < m; j++) loop(k, ((j + 0.5) * l) / m, base + 0.86, l / m / 2)
          k.box(l / 2, base + 0.78, 0, l, 0.02, 0.025, iron)
          k.box(l / 2, base + 1.04, 0, l + 0.02, 0.035, 0.05, iron)
        })
    },
  })
  brickwork(k, [w, d], [0, d], [hole(bay.x, 1.5, base + 0.12, 5.12), hole(side, 1.1, 3.72, 5.12), hole(side, 1.1, 6.42, 7.72), hole(bay.x, 1.1, 6.42, 7.72)], () => { // prettier-ignore
    casement(k, bay.x, 1.5, base + 0.12, 5.12, { lights: 2, transom: 0, sill: false })
    for (const [x, a, b] of [[side, 3.72, 5.12], [side, 6.42, 7.72], [bay.x, 6.42, 7.72]]) casement(k, x, 1.1, a, b, { transom: 0.52 }) // prettier-ignore
    downpipe(k, 0.12, 8.4, 0.05, iron)
  })
}
/** Flat iron ring, seen from both sides. */
function loop(k: Kit, x: number, y: number, r: number) {
  const n = 10
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => (j / n) * Math.PI * 2)
    const at = (t: number, by: number): [number, number, number] => [x + by * Math.cos(t), y + by * Math.sin(t), 0]
    const [p, q, s, t] = [at(a, r), at(b, r), at(b, r - 0.018), at(a, r - 0.018)]
    k.tri(p, q, s, iron)
    k.tri(p, s, t, iron)
    k.tri(p, s, q, iron)
    k.tri(p, t, s, iron)
  }
}

function top(k: Kit, c: Court) {
  const { wide: w, deep: d, ends, n } = c
  roof(k, { u: [0, w], v: [0, d], along: 'u', eaves, ridge, ends: [ends[0] ? 'gable' : 'plain', ends[1] ? 'gable' : 'plain'], verge: 0.25, over: 0.36, cover: tiles, board: white, gutter: '#24282a' }) // prettier-ignore
  const line: Vec2[] = [[0, eaves], [d / 2, ridge], [d, eaves]] // prettier-ignore
  const wallOf = (u: number, side: 1 | -1) => {
    endWall(k, u, side, line, buff, base)
    endWall(k, u, side, [[0, base], [d, base]], creamy) // prettier-ignore
    k.at(u + side * 0.02, base + 0.02, -d / 2, 0, () => k.box(0, 0, 0, 0.12, 0.13, d + 0.1, '#ded6c2'))
  }
  if (ends[0]) wallOf(0, -1)
  if (ends[1]) wallOf(w, 1)
  const pitch = (ridge - eaves) / (d / 2)
  const xs = n === 3 ? [w * 0.27] : [w * 0.27, w * 0.75]
  for (const x of xs) gabled(k, x, 1.05, eaves + 1.05 * pitch - 0.12)
  if (n === 3) for (const x of [3, 4.1, 5.2]) k.box(x, eaves + 2.6 * pitch + 0.09, -2.6, 1, 0.05, 2.9, 'glass:#1d2530', Math.atan(pitch)) // prettier-ignore
  for (const x of [w * 0.27, w * 0.75]) k.at(x, 0, 0, 0, () => gabled(k, 0, d - 1.05, eaves + 1.05 * pitch - 0.12, Math.PI))
  if (n % 2) stack(k, { u: [w - 0.85, w - 0.15], v: [d / 2 - 0.4, d / 2 + 0.4], foot: ridge - 0.5, top: ridge + 0.85, brick: buff.brick, flare: 0.08, pots: 1, high: 0.55, tint: '#a5452f' }) // prettier-ignore
}

export function courtHouse(n: number): BuildingDetail {
  const c = eveningCourt[n - 1],
    far = n < 3 || n > 5 ? -9.5 : -4.6
  return {
    id: c.id,
    name: `${n} Evening Court`,
    view: [...on(c, c.wide / 2 + 0.6, far), ...on(c, c.wide / 2, 0.3), 4.2] as BuildingDetail['view'],
    eaves,
    roofRise: ridge - eaves,
    mass: (k) => {
      placed(k, c, () => {
        street(k, c)
        garden(k, c)
        top(k, c)
      })
      return true
    },
  }
}
