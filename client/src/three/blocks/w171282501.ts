import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pipe, plot, sides, type Plot } from '../regional/fitzroyParts'
import { cover, type Hole } from '../regional/fitzroySouthParts'
import { plate } from '../regional/magdaleneRiver'
import { at, black, cream, door, front, lean, main, otherWalls, painted, sash, stack, wall, welsh, wing } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// 2 to 10 Grafton Street, white painted cottages of about 1830 beside Jubilee
// Hall. 9 and 10 stand higher, with pairs of tall sashes round two arched doors.
// 4 to 7 have mullioned windows, boarded doors and reliefs of a cross, a face
// and a shield over the doors.
// https://www.onthemarket.com/details/3340937/ (about 2019, 8 to 10 square to the front)
// https://capturingcambridge.org/projects/the-kite/grafton-street/ (4 to 7, a picture of 1984)
// https://www.geograph.org.uk/photo/6455909 (27 April 2020, the row from the east)
// The Kite conservation area appraisal describes stacks and reliefs. No picture
// shows 2 and 3 or the yard wall beside them, and the rear is an estimate too.
const white = 'enamel:#f1f0ec',
  shade = 'enamel:#dedcd4',
  plinth = 'matte:#2f3133',
  ink = 'enamel:#24262a'
const look = { jamb: painted, sill: white, paint: white }
const two = sash({ ...look, cols: 2, rows: 2 }),
  six = sash({ ...look, cols: 3, rows: 4 }),
  mullion = sash({ ...look, cols: 2, rows: 2, bar: 0.075, deep: 0.09, lintel: { kind: 'flat', tint: shade, h: 0.13 } })
const [yard, low, high, end] = [4.6, 14.9, 34.9, 44.53]

/** Cross, face on an oval and shield, in low relief over a door. */
function relief(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    for (const s of sides) k.box(s * 0.44, 3.95, 0.01, 0.05, 1.5, 0.035, shade)
    for (const y of [3.2, 4.7]) k.box(0, y, 0.01, 0.93, 0.05, 0.035, shade)
    k.box(0, 4.5, 0.02, 0.08, 0.3, 0.05, shade)
    k.box(0, 4.55, 0.02, 0.26, 0.08, 0.05, shade)
    k.cyl(0, 4.12, 0.02, 0.15, 0.15, 0.04, shade, 14, Math.PI / 2)
    k.ball(0, 4.12, 0.04, 0.08, 0.11, 0.04, white)
    plate(k, [[-0.17, 3.85], [-0.17, 3.6], [0, 3.38], [0.17, 3.6], [0.17, 3.85]], [], shade, 0.03)
  })
}

function street(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const { base, grade: y } = p
  // Yard wall with a boarded gate.
  front(k, p, 0, yard, 2.45, painted, [door(2.3, y(2.3), 2.3, 2.1, { leaf: 'enamel:#59685f', face: 'boards', frame: white, jamb: painted })])
  k.box(yard / 2, 2.5, -0.08, yard, 0.1, 0.34, 'stone:#aaa396')
  const near = (l: number, leaf: string, right: boolean): Hole[] => {
    const [d, w] = right ? [l + 4.2, l + 1.75] : [l + 0.95, l + 3.4]
    return [
      door(d, y(d), 0.86, 2.05, { leaf, face: 'four', light: 0.24, jamb: painted }),
      at(w, y(w) + 0.85, 0.95, 1.4, two),
      at(w, 3.35, 0.9, 1.35, two),
      at(d, 3.35, 0.9, 1.35, two),
    ]
  }
  front(k, p, yard, low, top, painted, [...near(yard + 0.1, 'enamel:#4c6a7c', false), ...near(yard + 5.2, ink, true)])
  // 4 to 7: windows with a mullion, boarded doors and the reliefs.
  const doors: [number, string][] = [[17.75, 'enamel:#e8e6df'], [21.35, 'enamel:#33463c'], [23.05, ink], [26.75, 'enamel:#6c3433']],
    windows = [16.1, 19.7, 24.8, 28.45]
  front(k, p, low, 29.6, top, painted, [
    ...windows.flatMap((x) => [at(x, y(x) + 0.78, 1.15, 1.35, mullion), at(x, 3.3, 1.05, 1.25, mullion)]),
    ...doors.map(([x, leaf]) => door(x, y(x), 0.9, 1.98, { leaf, face: 'boards', jamb: painted, frame: white, rise: 0.1, fill: leaf, deep: 0.12 })),
  ])
  for (const [x] of doors) relief(k, x)
  k.box((low + 29.6) / 2, 2.78, 0.015, 29.6 - low, 0.07, 0.05, shade)
  for (const x of [18.65, 22.2, 25.95]) k.box(x, (base + 4.95) / 2, 0.01, 0.5, 4.95 - base, 0.05, painted)
  // 8: a pale round-headed door on a red step.
  front(k, p, 29.6, high, top, painted, [
    door(30.42, y(30.4) + 0.12, 0.78, 2.08, { leaf: 'enamel:#dfe0db', face: 'six', rise: 0.36, jamb: painted, step: 'enamel:#a4432f' }),
    at(32.85, y(32.8) + 0.58, 1.05, 1.72, sash({ ...look, cols: 4, rows: 4, lintel: { kind: 'flat', tint: white, h: 0.13 } })),
    ...[31.1, 33.2].map((x) => at(x, 3.4, 0.86, 1.48, six)),
  ])
  k.box(32.85, y(32.8) + 0.45, 0.16, 1, 0.16, 0.2, 'wood:#5a4636')
  // 9 and 10, and the narrow bay beside the hall.
  front(k, p, high, end, top, painted, [
    ...[36.75, 41.7].flatMap((x) => [at(x, 3.86, 0.8, 1.66, two), at(x, y(x) + 0.98, 0.86, 1.74, two)]),
    at(43.83, 3.86, 0.62, 1.66, two),
    at(43.83, y(43.8) + 0.98, 0.66, 1.74, two),
    door(38.52, y(38.5) + 0.3, 0.88, 2.14, { leaf: 'enamel:#4d93a3', face: 'four', rise: 0.42, jamb: painted, frame: ink }),
    door(39.92, y(39.9) + 0.3, 0.88, 2.14, { leaf: ink, face: 'four', rise: 0.42, jamb: painted, frame: ink, number: '10' }),
  ])
  for (const x of [38.52, 39.92]) k.box(x, y(x) + 2.42, 0.02, 1.2, 0.07, 0.06, white)
  pipe(k, 43.1, base, 5.8, 0.09, black)
  pipe(k, 29.62, base, 4.9, 0.08, black)
  for (const [x, w] of [[35.6, 0.5], [43.95, 0.48]]) k.box(x, y(x) + 0.42, 0.06, w, 0.62, 0.2, 'enamel:#e4e2db')
  // Black foot of the lower houses, between the doors.
  const gaps = [yard + 1.05 - 0.45, ...doors.map(([x]) => x), 30.42, yard + 9.4].sort((a, b) => a - b)
  let from = yard
  for (const x of [...gaps, high + 0.5]) {
    const to = Math.min(high, x - 0.5)
    if (to - from > 0.15) k.box((from + to) / 2, (base + y((from + to) / 2) + 0.2) / 2, 0.012, to - from, y((from + to) / 2) + 0.2 - base, 0.04, plinth)
    from = x + 0.5
  }
}

const model: BuildingDetail = {
  id: 'w171282501',
  name: '2–10 Grafton Street',
  view: [970.6, -144.5, 975.6, -148.2, 3],
  wall: painted,
  roof: welsh,
  eaves: 5.3,
  roofRise: 1.4,
  mass(k, site) {
    if (site.points.length !== 20) return false
    plot(k, site, 19, (p) => {
      const { base, w } = p
      const west = main({ s: [yard, low], d: [0, 7.15], e: 5.3, ridge: 7.1, at: 3.7, rear: 5.3, ends: [0.06, 0] }),
        mid = main({ s: [low, high], d: [0, 7.1], e: 5.05, ridge: 6.55, at: 3.7, rear: 5.2 , ends: [0, 0] }),
        east = main({ s: [high, w], d: [0, 6.4], e: 5.92, ridge: 7.45, at: 3.3, rear: 5.7, ends: [0.08, 0] }),
        ranges = [west, mid, east],
        behind = [
          lean([2.25, 7.35], [6.6, 10.2], 5.2, 3.6),
          lean([9.45, 15.6], [7, 11.75], 4.9, 2.3),
          wing([15.6, 19.2], [6.5, 11.75], 4.7, 5.5),
          lean([19.2, 25.15], [7, 11.75], 3.7, 2.3),
          lean([30.8, 33.38], [7, 11.15], 5.1, 3.7),
          wing([37.3, 41.75], [5.5, 11.2], 5.6, 6.95),
        ],
        shed = lean([0, yard], [0.15, 6.6], 2.4, 2.1),
        roofs = [...ranges, ...behind, shed],
        top = cover(roofs),
        house = cover(ranges)
      for (const q of roofs) q.paint(k, black, 'matte:#dedbd1', 0.1)
      street(k, p, (q) => house(q))
      // Gables where a higher roof ends beside a lower one, and rear walls over the low roofs.
      const gable = (s: number, q: typeof west, left: boolean, d: number, from: number) =>
        wall(k, left ? [s, d] : [s, 0], left ? [s, 0] : [s, d], from, (u) => q.height([s + (left ? 0.05 : -0.05), u[1]]) ?? 5, painted)
      gable(yard + 0.01, west, true, 7.15, 2)
      gable(low - 0.01, west, false, 7.15, 4.6)
      gable(high + 0.01, east, true, 6.4, 4.6)
      const plain = sash({ cols: 2, rows: 2, jamb: 'gault:#c5b48f' }),
        rear = 'gault:#c5b48f'
      wall(k, [low, 7.12], [yard, 7.12], 2, (q) => west.height([q[0], 7]) ?? 5.2, rear, [at(1.9, 3.5, 0.85, 1.15, plain), at(4.4, 3.5, 0.85, 1.15, plain)])
      wall(k, [high, 7.08], [low, 7.08], 2, (q) => mid.height([q[0], 7]) ?? 5.2, rear, [2.6, 6.6, 11.4, 13.9].map((x) => at(x, 3.7, 0.85, 1.1, plain)))
      wall(k, [w, 6.38], [high, 6.38], 2, (q) => east.height([q[0], 6.3]) ?? 5.6, rear, [at(1.4, 3.8, 0.85, 1.2, plain)])
      wall(k, [15.58, 11.7], [15.58, 7], 2, 4.7, rear)
      wall(k, [19.22, 7], [19.22, 11.7], 2, 4.7, rear)
      const back = (n: number, step: number): Hole[] =>
        Array.from({ length: n }, (_, i) => [at(1.1 + i * step, base, 0.9, 2.02 - base, sash({ rows: 1, glass: 'enamel:#cfd4d2', jamb: rear })), at(2.7 + i * step, 0.95, 1.15, 1.05, plain)]).flat()
      otherWalls(k, p, [0], (q) => Math.max(top(q), 2.05), rear, undefined, {
        4: [...back(1, 4), at(2.2, 4, 0.95, 1.2, plain)],
        6: back(1, 3.4),
        8: [at(1.3, 0.95, 1.1, 1.1, plain)],
        10: back(1, 4),
        12: back(4, 3.8),
        16: back(1, 4),
      })
      stack(k, high + 0.55, 3.3, 6.2, 8.5, 0.62, 0.95, 2, 'gault:#bba888')
      stack(k, 42.3, 3.5, 6.6, 8.4, 0.55, 0.9, 2, 'gault:#bba888')
      for (const x of [18.65, 22.25, 29.65]) stack(k, x, 3.7, 5.9, 8, 0.62, 1.25, 4, 'gault:#9d8c71')
      stack(k, 9.8, 3.7, 6.4, 8.3, 0.6, 1, 3, 'gault:#9d8c71')
    })
    return true
  },
}
export default model
