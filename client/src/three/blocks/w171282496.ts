import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panes, pipe, plot, rect, rooflight, side, sides, type Plot } from '../regional/fitzroyParts'
import { type Hole } from '../regional/fitzroySouthParts'
import { plate } from '../regional/magdaleneRiver'
import { archWindow, at, clay, cream, dim, hood, masonry, quoins, redBrick, returns, sash, shape, small, sooty, stack, stone, wall, wing } from '../regional/paradiseParts'
import { strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Jubilee Hall, 11 Grafton Street, built in 1877 as the Albert Institute of the
// Jesus Lane Sunday School: gault brick with red brick arches and quoins, pointed
// windows, a stone tablet and a coped gable.
// https://www.onthemarket.com/details/3340937/ (about 2019, west half of the front)
// https://www.geograph.org.uk/photo/6455909 (27 April 2020, gable and east slope)
// The words of the tablet: https://cambridgedistrictscoutarchive.com/jesus-lane-sunday-school/
// and the Kite conservation area appraisal. Heights follow the 2019 survey. No
// photograph shows the door in the east part of the front. It is drawn from the
// words of the appraisal.
const buff = 'gault:#a4957a',
  light = 'gault:#c3b28c',
  dark = 'gault:#4c4744',
  half = 4.095,
  eave = 7.75,
  slope = 0.7,
  crest = eave + slope * half + 0.32

const pointed = (x: number, b: number, w: number, spring: number, rise: number) =>
  archWindow(x, b, w, spring, { pointed: true, rise, cols: w > 0.85 ? 3 : 2, rows: 4, meet: [2], jamb: redBrick, deep: 0.2, sill: 'none' })

/** Red bricks along both sides of an opening and round its head, inside a stone moulding. */
function dressing(k: Kit, x: number, b: number, w: number, spring: number, rise: number, band: number, mould = true) {
  const [l, r] = [x - w / 2, x + w / 2],
    o = { pointed: true, rise }
  hood(k, l, r, spring, o, band, redBrick, 0.012)
  for (const s of sides)
    for (let y = b, i = 0; y < spring - 0.02; y += 0.3, i++) {
      const u = i % 2 ? band : band * 0.66,
        t = Math.min(spring, y + 0.3)
      masonry(k, s < 0 ? rect(l - u, y, l, t) : rect(r, y, r + u, t), [], redBrick, 0.012)
    }
  if (mould) hood(k, l, r, spring, o, 0.08, stone, 0.07, band)
}

function street(k: Kit, p: Plot) {
  const { w, base, grade } = p,
    y = grade(half)
  const low = [1.9, 3.5, 5.1].map((x) => ({ x, b: 2.12, w: 0.94, spring: 3.98, rise: 0.66 })),
    up = [half - 0.86, half + 0.86].map((x) => ({ x, b: 6.02, w: 0.84, spring: 7.5, rise: 0.66 }))
  // A slit with two curved sides under the point of the gable.
  const slit: Vec2[] = [[half, 8.62], [half + 0.17, 9.1], [half + 0.17, 9.3], [half, 9.82], [half - 0.17, 9.3], [half - 0.17, 9.1]]
  const [dx, dw] = [7.05, 1.05],
    foot = grade(dx),
    // Down to just above the foot of the wall.
    sole = Math.max(base + 0.03, foot - 0.3),
    doorRing = shape(dx - dw / 2, sole, dx + dw / 2, foot + 2.3, { pointed: true, rise: 0.7 })
  const doorway: Hole = {
    l: dx - dw / 2,
    r: dx + dw / 2,
    b: sole,
    t: foot + 3,
    ring: doorRing,
    paint(k) {
      returns(k, doorRing, 0.4, redBrick)
      plate(k, doorRing, [], 'wood:#6a4a30', -0.36)
      for (let i = 1; i < 6; i++) k.box(dx - dw / 2 + (dw * i) / 6, foot + 1.1, -0.35, 0.014, 2.1, 0.02, 'wood:#46301f')
      for (const s of sides) panes(k, dx + s * 0.22, foot + 1.75, -0.33, 0.34, 0.62, 3, 4, 'metal:#474a4b', { stile: 0.03, bar: 0.014 })
      k.box(dx, foot + 2.3, -0.33, dw, 0.09, 0.06, 'wood:#46301f')
      plate(k, shape(dx - 0.4, foot + 2.38, dx + 0.4, foot + 2.42, { pointed: true, rise: 0.44 }), [], dim, -0.34)
      k.box(dx + 0.36, foot + 1.05, -0.32, 0.05, 0.14, 0.05, 'metal:#3a3b3b')
      k.box(dx, foot - 0.1, -0.1, dw - 0.02, 0.24, 0.6, 'matte:#bdb7aa')
    },
  }
  const gable: Vec2[] = [[0, base], [w, base], [w, eave + 0.55], [w - 0.3, eave + 0.72], [half, crest], [0.3, eave + 0.72], [0, eave + 0.55]]
  const windows = [...low, ...up].map((q) => pointed(q.x, q.b, q.w, q.spring, q.rise))
  const holes: Hole[] = [
    ...windows,
    doorway,
    {
      l: 0, r: 0, b: 0, t: 0, ring: slit,
      paint(k) {
        returns(k, slit, 0.16, redBrick)
        plate(k, slit, [], dim, -0.12)
        k.box(half, 9.2, -0.1, 0.05, 1.1, 0.04, cream)
      },
    },
  ]
  masonry(k, gable, holes.map((h) => h.ring!), buff)
  for (const h of holes) h.paint!(k, h)
  for (const q of low) dressing(k, q.x, q.b, q.w, q.spring, q.rise, 0.24)
  for (const q of up) dressing(k, q.x, q.b, q.w, q.spring, q.rise, 0.24)
  dressing(k, dx, foot + 0.9, dw, foot + 2.3, 0.7, 0.24)
  // Red round the slit.
  slit.forEach((a, i) => {
    const b = slit[(i + 1) % slit.length],
      out = ([x, y]: Vec2): Vec2 => [half + (x - half) * 1.9 + Math.sign(x - half) * 0.05, y + (y > 9.5 ? 0.3 : y < 8.8 ? -0.26 : 0)]
    masonry(k, [a, out(a), out(b), b], [], redBrick, 0.012)
  })

  // Foot of red brick under a black course, paler brick under the sills.
  const parts: Vec2[] = [[0, dx - dw / 2 - 0.02], [dx + dw / 2 + 0.02, w]]
  for (const [l, r] of parts) {
    masonry(k, rect(l, base, r, y + 0.74), [], redBrick, 0.05)
    k.box((l + r) / 2, y + 0.82, 0.03, r - l, 0.17, 0.1, small(dark))
    if (r - l > 2) {
      masonry(k, rect(l + 0.36, y + 0.91, r - 0.25, 1.78), [], light, 0.01)
      k.box((l + r) / 2, 1.83, 0.03, r - l, 0.1, 0.1, small(dark))
      for (const q of low) {
        k.box(q.x, 2.07, 0.02, q.w + 0.06, 0.1, 0.18, stone)
        for (const s of sides) k.box(q.x + s * (q.w / 2 + 0.13), 1.99, 0.03, 0.22, 0.24, 0.08, stone)
      }
    }
  }
  // Tablet between the floors.
  const [a, b] = [0.96, w - 0.96]
  k.box((a + b) / 2, 5.6, 0.02, b - a, 0.62, 0.07, stone)
  for (const v of [5.27, 5.93]) k.box((a + b) / 2, v, 0.05, b - a + 0.06, 0.07, 0.12, stone)
  k.sign((a + b) / 2, 5.6, 0.062, b - a - 0.3, 0.46, 'JUBILATE DEO · J.L.S.S. · A.D. 1827–1877', 'transparent', '#584b39', 0, { border: false, height: 0.82, weight: 700, font: '"UnifrakturCook","Old English Text MT","Book Antiqua",Georgia,serif', pixelsPerMetre: 300, tracking: 0.06 })
  // String course at the height of the eaves, up to the arches.
  for (const [l, r] of [[0, up[0].x - 0.75], [up[1].x + 0.75, w]]) k.box((l + r) / 2, 7.52, 0.03, r - l, 0.13, 0.1, small(dark))
  for (const q of up) k.box(q.x, 5.99, 0.03, q.w + 0.1, 0.09, 0.16, stone)
  quoins(k, 0, 1, y + 0.91, 7.45, redBrick)
  quoins(k, w, -1, y + 0.91, 7.45, redBrick)
  quoins(k, 0, 1, 7.6, eave + 0.5, redBrick)
  quoins(k, w, -1, 7.6, eave + 0.5, redBrick)
  // Coped gable with kneelers and pale stones in the slope.
  for (const s of sides) {
    const x = (u: number) => half + s * u
    k.box(x(half - 0.12), eave + 0.56, -0.1, 0.46, 0.22, 0.52, stone)
    strip(k, [x(half + 0.05), eave + 0.66, -0.12], [x(0), crest + 0.05, -0.12], 0.13, 0.46, stone)
    for (const [u, h] of [[half - 0.5, eave + 0.55], [1.15, crest - 1.05]]) masonry(k, rect(x(u) - 0.2, h - 0.16, x(u) + 0.2, h + 0.16), [], 'gault:#e3d3ac', 0.012)
  }
  k.box(half, crest + 0.1, -0.12, 0.3, 0.3, 0.48, stone)
  // Back of the gable above the roof.
  plate(k, gable.slice(2).map(([x, v]): Vec2 => [x, v]).concat([[0, eave - 0.4], [w, eave - 0.4]]), [], small(buff), -0.34)
  // Boot scraper beside the door.
  k.box(dx + 0.75, foot + 0.2, 0.1, 0.24, 0.03, 0.14, 'metal:#2c2d2e')
}

const model: BuildingDetail = {
  id: 'w171282496',
  name: 'Jubilee Hall',
  aliases: ['11 Grafton Street'],
  view: [977.5, -141.6, 985.3, -142.8, 5],
  wall: 'stock:#d9cbab',
  roof: clay,
  eaves: eave,
  roofRise: 2.9,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 3, (p) => {
      const { ring: r, base, w } = p,
        deep = r[2][1],
        roof = wing([0.02, w], [0.3, deep], eave, eave + slope * half, clay, 0.14)
      street(k, p)
      roof.paint(k, cream, 'matte:#b5a999', 0.12)
      const window = sash({ cols: 3, rows: 4, jamb: sooty, sill: stone }),
        small = sash({ cols: 2, rows: 2, jamb: sooty, sill: stone }),
        flank = (n: number, from: number, step: number): Hole[] => Array.from({ length: n }, (_, i) => [at(from + i * step, 6, 0.95, 1.25, window), at(from + i * step, 3.35, 0.95, 1.35, window)]).flat()
      wall(k, r[1], r[2], base, eave, sooty, [...flank(4, 9.2, 2.4), ...[9.2, 11.6, 14, 16.4].map((x) => at(x, 0.95, 0.95, 1.35, window))])
      wall(k, r[2], r[3], base, (q) => roof.height([q[0], deep - 0.1]) ?? eave, sooty)
      wall(k, r[3], r[0], base, eave, sooty, [
        ...flank(4, 1.8, 2.4),
        ...[1.8, 4.2].map((x) => at(x, 0.95, 0.8, 1.15, small)),
        at(6.6, base, 1, 2.15 - base, (q, h) => {
          returns(q, rect(h.l, h.b, h.r, h.t), 0.1, sooty)
          q.box((h.l + h.r) / 2, (h.b + h.t) / 2, -0.08, h.r - h.l, h.t - h.b, 0.04, 'enamel:#eceeec')
        }),
      ])
      side(k, r[1], r[2], () => pipe(k, 7.4, base, eave - 0.1, 0.08))
      side(k, r[3], r[0], (l) => pipe(k, l - 7.6, base, eave - 0.1, 0.08))
      // Rooflights on both slopes and solar panels to the west.
      const tilt = Math.atan(slope)
      for (const s of sides)
        k.at(half, 0, 0, (s * Math.PI) / 2, () => {
          const y = (u: number) => eave + slope * (half - u)
          for (const [x, u] of [[4.2, 2.6], [6.4, 2.6], [9.6, 2.6], [12.4, 2.6], [5.2, 1.3]]) rooflight(k, s * x, -u, y(u), 0.75, 1, tilt)
        })
      stack(k, half + 2.1, 12.6, eave + 1, 11.9, 0.62, 1.05, 2)
      for (let i = 0; i < 4; i++) {
        const u = 1.2
        k.at(half - u, eave + slope * (half - u) + 0.12, -14 - i * 1.05, -Math.PI / 2, () => k.box(0, 0, 0, 1, 0.05, 1.6, 'glass:#20283a', tilt))
      }
    })
    return true
  },
}
export default model
