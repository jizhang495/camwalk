import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { pipe, plot, rect, rooflight, side, sides, type Plot } from '../regional/fitzroyParts'
import { cover, level, type Hole } from '../regional/fitzroySouthParts'
import { passage, planters } from '../regional/paradisePlan'
import { at, black, cream, door, front, main, otherWalls, painted, pave, returns, sash, small, stack, wall } from '../regional/paradiseParts'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// 37 to 40 Paradise Street, about 1990: mottled brick with dark red joinery,
// barred doors, round blue windows and a way for cars under the first floor.
// 41 is an older house, painted cream, at the west end.
// https://www.rightmove.co.uk/properties/150381125 (18 July 2024, 37 to 39)
// https://www.rightmove.co.uk/properties/160988012 (2025, 40 and 41)
// https://capturingcambridge.org/projects/the-kite/paradise-street/ (photograph of 41, May 2026)
// Ivy hides the door of 39, which is an estimate like the rear. Heights follow
// the 2019 survey.
const brick = 'gault:#c0a888',
  tile = 'slate:#77736c',
  red = 'enamel:#66282c',
  blue = 'enamel:#3f73b4',
  glass = 'glass:#56626a',
  joint = 20,
  eave = 5.3,
  crest = 8.2
const { l, r, low } = passage
const flat = { cols: 1, paint: red, jamb: brick, sill: red, glass, deep: 0.06, stile: 0.08 }
const upper = sash({ ...flat, rows: 2 }),
  single = sash({ ...flat, rows: 1 })

/** Door with upright bars before glass, in the colour of the frames. */
const barred = (x: number, y: number, leaf: string): Hole => ({
  ...at(x, y - 0.3, 0.98, 2.4, (k, h) => {
    returns(k, rect(h.l, h.b, h.r, h.t), 0.1, brick)
    k.box(x, y + 1.05, -0.09, 0.9, 2.1, 0.04, 'glass:#77736b')
    for (const s of sides) k.box(x + s * 0.44, y + 1.05, -0.05, 0.1, 2.1, 0.07, leaf)
    for (const v of [0.1, 0.92, 2.02]) k.box(x, y + v, -0.05, 0.86, v > 0.5 && v < 1.5 ? 0.16 : 0.18, 0.06, leaf)
    for (let i = 1; i < 6; i++) k.box(x - 0.42 + i * 0.14, y + 1.05, -0.055, 0.055, 2, 0.05, leaf)
    k.box(x, y + 0.93, -0.01, 0.26, 0.06, 0.02, 'metal:#c0a45f')
    k.box(x, y - 0.13, 0, 0.96, 0.26, 0.24, 'matte:#bdb7aa')
  }),
})
/** Trellis of thin slats on the wall. */
function trellis(k: Kit, x: number, y: number, w: number, h: number) {
  for (let i = 0; i <= Math.round(w / 0.2); i++) k.box(x - w / 2 + i * 0.2, y, 0.03, 0.025, h, 0.02, 'wood:#5b4a3d')
  for (let i = 0; i <= Math.round(h / 0.18); i++) k.box(x, y - h / 2 + i * 0.18, 0.045, w + 0.1, 0.025, 0.02, 'wood:#5b4a3d')
}
/** Round window with a broad blue frame, on the wall. */
function round(k: Kit, x: number, y: number) {
  k.cyl(x, y, 0.02, 0.44, 0.44, 0.05, blue, 28, Math.PI / 2)
  k.cyl(x, y, 0.035, 0.36, 0.36, 0.05, 'glass:#8e9a9c', 28, Math.PI / 2)
}

function newer(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const { base, grade } = p,
    y = (x: number) => grade(x)
  const slim = (x: number) => at(x, y(x) + 0.95, 0.42, 1.12, single),
    wide = (x: number) => at(x, y(x) + 0.95, 0.9, 1.12, sash({ ...flat, rows: 2, meet: [1] }))
  front(k, p, 0, joint, top, brick, [
    slim(0.63), barred(1.77, y(1.8), 'enamel:#a5242b'), wide(3.5), slim(5.3), barred(6.4, y(6.4), 'enamel:#4c2a26'),
    ...[1.77, 5.96, 18.9].map((x) => at(x, 3.72, 0.68, 1.12, upper)),
    ...[3.56, 8.4, 9.75, 12.1, 13.3, 15.4, 17.5].map((x) => at(x, 3.35, 0.86, 1.46, upper)),
    barred(15.7, y(15.7), 'enamel:#4c2a26'), slim(14.5), wide(17.5), barred(18.86, y(18.9), 'enamel:#5f2529'), slim(19.68),
    { l, r, b: base, t: passage.low, paint: () => {} },
  ])
  // The way through: brick sides with the round windows, a lintel and a pale ceiling.
  const back = 10.76
  for (const [a, b] of [[[l, 0], [l, back]], [[r, back], [r, 0]]] as [Vec2, Vec2][]) wall(k, a, b, base, low + 0.02, brick)
  level(k, [[l, 0.02], [r, 0.02], [r, back - 0.02], [l, back - 0.02]], low, 'matte:#b9b0a0')
  k.box((l + r) / 2 + 0.1, low + 0.12, 0.012, r - l + 1.9, 0.24, 0.02, 'stock:#a88e76')
  pave(k, [[l, 0], [r, 0], [r, back], [l, back]], 'asphalt:#5a5a5c')
  round(k, r + 0.68, y(12.8) + 1.42)
  side(k, [l, 0], [l, back], () => round(k, 1.1, y(l) + 1.42))
  trellis(k, 2, y(2) + 2.42, 1.3, 0.34)
  trellis(k, 18.7, y(18.7) + 2.45, 1.5, 0.3)
  for (const x of [2.72, 7.05]) k.ball(x, y(x) + 1.95, 0.12, 0.12, 0.12, 0.12, 'enamel:#e6e1cb')
  pipe(k, 7.55, base, eave - 0.15, 0.08, black)
  // Dark rafters' feet under the eaves.
  for (let x = 0.4; x < joint; x += 0.8) k.box(x, eave - 0.1, 0.14, 0.07, 0.14, 0.26, 'wood:#352b26')
  // Ivy from the round window to the next door.
  if (k.scope === 'district')
    wallIvy(k, 39, [[13.3, 0.1], [14.15, 0.1], [14.2, 2.2], [15.1, 2.4], [16.4, 2.5], [16.9, 3.4], [16.3, 4.7], [14.6, 4.9], [13.7, 4.1], [13.2, 2.4]], '#4f7038', { size: 0.5 })
  // Rooflights near the ridge.
  const slope = (crest - eave) / 5.2,
    tilt = Math.atan(slope)
  for (const [x, w] of [[1.8, 0.8], [3.8, 1.1], [5.7, 0.7], [6.8, 0.8], [9, 1.1], [11.5, 1.1], [13.4, 0.8], [14.4, 0.8], [16.4, 1.1], [18.4, 1.1]]) rooflight(k, x, 3.9, eave + slope * 3.9, w, 0.95, tilt)
}

function sarnia(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const { base, grade, w } = p,
    y = grade(22),
    white = { paint: 'enamel:#f1f0ec', jamb: painted, sill: 'enamel:#f1efe6' },
    cream41 = 'paintedStock:#f3ecdc'
  front(k, p, joint, w, top, cream41, [
    at(21.5, y + 3.5, 0.72, 1.34, sash(white)),
    at(23.26, y + 3.5, 0.72, 1.34, sash(white)),
    ...[22.5, 23.34].map((x) => at(x, y + 0.88, 0.72, 1.42, sash({ ...white, sill: 'none' }))),
    door(20.78, y + 0.06, 0.8, 2.34, { leaf: 'enamel:#eceae4', face: 'six', light: 0.27, jamb: cream41, frame: cream, deep: 0.12, number: '41' }),
  ])
  k.box(22.92, y + 0.83, 0.03, 1.75, 0.1, 0.18, cream)
  k.box(21.52, y + 1.58, 0.02, 0.27, 0.19, 0.03, 'enamel:#33343a')
  k.sign(21.52, y + 1.58, 0.045, 0.24, 0.08, 'SARNIA', 'transparent', '#cfae6a', 0, { border: false, height: 0.9, pixelsPerMetre: 600 })
  k.box((joint + w) / 2, 5.5, 0.05, w - joint, 0.2, 0.14, cream)
  pipe(k, w - 0.08, base, 5.6, 0.08, black)
  pipe(k, joint + 0.02, 5, 5.6, 0.08, black)
  stack(k, w - 0.42, 3.4, 6.4, 8.5, 0.5, 0.62, 1)
}

const model: BuildingDetail = {
  id: 'w171152274',
  name: '37–41 Paradise Street',
  aliases: ['Sarnia'],
  view: [969, -200.5, 973.7, -190.8, 2.8],
  wall: brick,
  roof: tile,
  eaves: eave,
  roofRise: crest - eave,
  mass(k, site) {
    if (site.points.length !== passage.count) return false
    plot(k, site, passage.edge, (p) => {
      const { ring: q, base, w } = p
      const range = main({ s: [0, joint], d: [0, 10.75], e: eave, ridge: crest, at: 5.2, rear: 4.3, tint: tile, ends: [0.12, 0.08], out: 0.34 }),
        old = main({ s: [joint, w], d: [0, 8.85], e: 5.65, ridge: 7.35, at: 3.4, rear: 4.6, ends: [0, 0.06], tint: 'slate:#85868a' }),
        low = main({ s: [joint, 23.18], d: [8.7, 10.72], e: 4, ridge: 4.01, at: 8.72, rear: 3.2, ends: [0, 0.05] }),
        top = cover([range, old, low])
      newer(k, p, (u) => range.height([Math.min(joint - 0.05, u[0]), u[1]]) ?? eave)
      sarnia(k, p, (u) => old.height([Math.max(joint + 0.05, u[0]), u[1]]) ?? 5.6)
      range.paint(k, 'enamel:#33302d', 'wood:#463a33', 0.14)
      old.paint(k, black, 'matte:#e4decf', 0.1)
      low.paint(k, black, 'matte:#e4decf', 0.1)
      // The gable of 40 over the lower roof of 41.
      wall(k, [joint - 0.02, 0], [joint - 0.02, 10.7], 4, (u) => range.height([joint - 0.05, u[1]]) ?? eave, brick)
      wall(k, [joint + 0.02, 8.8], [joint + 0.02, 0], 4, (u) => old.height([joint + 0.05, u[1]]) ?? 5.6, painted)
      wall(k, [w, 8.83], [joint, 8.83], 3, 4.6, 'gault:#cbb892')
      const rear = sash({ ...flat, cols: 2, rows: 1 }),
        glazed = at(0, base, 1.6, 2.05 - base, sash({ ...flat, cols: 2, rows: 1 }))
      const move = (h: Hole, x: number): Hole => ({ ...h, l: h.l + x, r: h.r + x })
      const [, , , , a, b] = q,
        L = a[0] - b[0]
      wall(k, a, b, base, top, brick, [
        ...[14.6, 18.2, 21].map((x) => at(L - x + 2.1, 2.75, 1.2, 1.1, rear)),
        ...[1.8, 4.8, 7.6, 10.6].map((x) => at(L - x, 2.9, 1.2, 1.05, rear)),
        ...[1.8, 5.4, 14.6, 17.8].map((x) => move(glazed, L - x)),
        { l: L - (r - b[0]), r: L - (l - b[0]), b: base, t: passage.low, paint: () => {} },
      ])
      otherWalls(k, p, [0, 4], top, brick)
      // Low planters of brick beside the way through.
      for (const [x, wide] of planters) {
        const y = p.grade(x)
        k.box(x, y + 0.1, 0.22, wide, 0.5, 0.42, small(brick))
if (k.scope === 'district') for (let i = 0; i < 3; i++) leafyShrub(k, [x - wide / 2 + (wide * (i + 0.5)) / 3, y + 0.3, 0.22], 0.62, 0.62, foliage('#54723f'), { seed: i })
      }
    })
    return true
  },
}
export default model
