import type { Kit } from '../kit'
import { coat, deck, front, iron, placed, type Look, type Vec2 } from '../regional/causewayParts'
import { casement, convexSlab, fascia } from '../regional/newmarketNorthModern'
import { annexe, piers, walk } from '../regional/newmarketNorthPlan'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// New wing of Barnwell Hostel, Emmanuel College, built in 1960 to 1961 (T. A. Bird and R. M. T. Tyler).
//
// Seen: Cambridge 2000, picture P61064812e of 10 June 2014 (http://www.cambridge2000.com, for looking only): the
// south side of the north wing, white below and brown brick above, white casements, a box oriel, the low
// wing on white piers and the green cupola. https://www.geograph.org.uk/photo/4824040 (2016) has the orchard
// side: the glazed stair with white mullions, the oriel at the corner and the weathervane.
// Measured: both flat roofs and the cupola in the Environment Agency survey of 11 December 2019.
// Estimates: the north side, the west end and the south end.
const brown: Look = {
    brick: coat('gault:#947150'),
    red: coat('gault:#947150'),
    stone: '#eeede8',
    frame: '#f1f0eb',
  },
  paint: Look = { ...brown, brick: coat('painted:#eceae3') }
const W = 20.62,
  D = 9.31,
  wing = walk.front,
  end = walk.to,
  high = 9.2,
  low = 6.4,
  base = 3
type Light = [x: number, w: number, low: number, top: number, lights?: number]

/** White ground floor, brown brick above it and a white fascia, with casements in both. */
function side(k: Kit, a: Vec2, b: Vec2, top: number, lights: Light[], more?: (w: number) => void, foot = -0.8) {
  const holes = lights.map(([x, w, l, h]) => ({ x, w, foot: l, top: h, deep: 0.09 }))
  front(k, a, b, base, paint, { base: foot, doors: holes.filter((h) => h.foot < base) })
  front(k, a, b, top - 0.45, brown, {
    base,
    doors: holes.filter((h) => h.foot >= base),
    more: (w) => {
      for (const [x, wide, l, h, n = 1] of lights) casement(k, x, wide, l, h, { lights: n })
      k.box(w / 2, base, 0.03, w + 0.02, 0.12, 0.08, '#e6e4dc')
      fascia(k, w, top - 0.5, top + 0.02)
      more?.(w)
    },
  })
}
/** Two-storey box oriel with a dark cap and boarded panels. */
function oriel(k: Kit, x: number, w = 1.42) {
  const [l, h] = [3.15, 8.55]
  k.box(x, (l + h) / 2, 0.24, w, h - l, 0.48, '#efeee9')
  k.box(x, h + 0.06, 0.28, w + 0.2, 0.14, 0.66, '#55524d')
  for (const [a, b] of [
    [3.95, 5.75],
    [6.75, 8.45],
  ]) {
    casement(k, x, w - 0.06, a, b, { z: 0.5, transom: 0.8 })
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 + 0.004), (a + b) / 2, 0.24, 0.02, b - a - 0.14, 0.32, 'glass:#3b4751')
  }
  for (const y of [3.3, 3.45, 3.6, 3.75, 6, 6.15, 6.3, 6.45, 6.6]) k.box(x, y, 0.485, w, 0.02, 0.02, '#c9c8c2')
}
const pair = (x: number, w = 1.02): Light[] => [[x, w, 3.85, 5.55], [x, w, 6.7, 8.3]] // prettier-ignore

function north(k: Kit) {
  // South side towards the lawn, from the west end to the low wing.
  const xs = [1.85, 4.55, 7.6, 10.75]
  side(k, [W, D], [wing, D], high, [
    ...[0, 2, 3].flatMap((i) => pair(xs[i])),
    [1.7, 1.05, 0.95, 2.6], [4.55, 1.45, 0.95, 2.6, 2], [7.65, 1.45, 0.95, 2.6, 2], [10.7, 1.45, 0.95, 2.6, 2], // prettier-ignore
  ], (w) => {
    oriel(k, xs[1])
    downpipe(k, 3, 8.6, -0.3, iron, 0.09)
    k.box(3, 8.55, 0.12, 0.26, 0.2, 0.2, iron)
    downpipe(k, w - 0.3, 8.6, base, iron, 0.09)
  }) // prettier-ignore
  // Upper floor of the same side above the low roof.
  front(k, [wing, D], [0, D], high - 0.45, brown, { base: low - 0.2, doors: [[1.6, 6.9, 8.3], [5.4, 6.9, 8.3]].map(([x, l, t]) => ({ x, w: 1.1, foot: l, top: t, deep: 0.09 })), more: (w) => { casement(k, 1.6, 1.1, 6.9, 8.3); casement(k, 5.4, 1.1, 6.9, 8.3); fascia(k, w, high - 0.5, high + 0.02) } }) // prettier-ignore
  side(k, [0, 0], [W, 0], high, [2.2, 11.4, 14.6, 17.8].flatMap((x): Light[] => [...pair(x), [x, 1.3, 0.95, 2.6, 2]])) // prettier-ignore
  side(k, [W, 0], [W, D], high, [
    [4.6, 0.9, 6.9, 8.3],
    [4.6, 0.9, 4, 5.6],
  ])
  deck(k, [[0, 0], [W, 0], [W, D], [0, D]], high - 0.06, '#74767a') // prettier-ignore
  // Stair tower on the north side.
  for (const [a, b] of [[[5, 0], [5, -1.9]], [[5, -1.9], [8.8, -1.9]], [[8.8, -1.9], [8.8, 0]]] as [Vec2, Vec2][]) // prettier-ignore
    front(k, a, b, high + 0.2, brown, { more: (w) => {
      if (w > 3) for (const y of [1.2, 4, 6.8]) casement(k, w / 2, 1.5, y, y + 1.5, { lights: 2, z: 0.03 })
      fascia(k, w, high - 0.2, high + 0.25)
    } }) // prettier-ignore
  deck(k, [[5, -1.9], [8.8, -1.9], [8.8, 0.1], [5, 0.1]], high + 0.2, '#74767a') // prettier-ignore
}

/** Octagonal lantern: white drum, green copper cap, ball and weathervane. */
function cupola(k: Kit, u: number, v: number) {
  const ring = (r: number, y: number) =>
    Array.from({ length: 9 }, (_, i): [number, number, number] => {
      const t = ((i + 0.5) / 8) * Math.PI * 2
      return [u + r * Math.cos(t), y, -v + r * Math.sin(t)]
    })
  const steps: [number, number, string][] = [[1.6, high - 0.1, '#e9ebe6'], [1.6, high + 0.75, '#e9ebe6'], [1.86, high + 0.72, '#86b8a3'], [1.86, high + 0.84, '#8fc1ab'], [1.02, high + 1.55, '#96c9b3'], [0.16, high + 2.35, '#96c9b3'], [0.05, high + 2.5, '#7fae9a']] // prettier-ignore
  for (let j = 1; j < steps.length; j++) {
    const [a, b] = [ring(steps[j - 1][0], steps[j - 1][1]), ring(steps[j][0], steps[j][1])]
    for (let i = 0; i < 8; i++) {
      const tint = steps[j][2]
      k.tri(a[i], b[i], b[i + 1], tint)
      k.tri(a[i], b[i + 1], a[i + 1], tint)
    }
  }
  const [c, e] = [ring(1.88, high + 0.86), ring(0.18, high + 2.37)]
  for (let i = 0; i < 8; i++) k.rod(...c[i], ...e[i], 0.028, '#79a996', 4)
  const top = high + 2.5
  k.rod(u, top, -v, u, top + 1.55, -v, 0.022, iron, 6)
  k.ball(u, top + 0.3, -v, 0.13, 0.13, 0.13, '#39546b')
  k.ball(u, top + 0.62, -v, 0.07, 0.07, 0.07, '#b99b52')
  for (const t of [0, Math.PI / 2]) k.box(u, top + 0.85, -v, 0.9, 0.025, 0.025, iron, 0, t)
  for (const [x, z] of [[0.45, 0], [-0.45, 0], [0, 0.45], [0, -0.45]]) k.box(u + x, top + 0.9, -v + z, 0.11, 0.14, 0.02, '#b99b52', 0, x ? 0 : Math.PI / 2) // prettier-ignore
  k.box(u, top + 1.3, -v, 0.8, 0.05, 0.02, iron, 0, 0.6)
  k.box(u + 0.26, top + 1.38, -v - 0.18, 0.34, 0.26, 0.02, '#8d8a7a', 0, 0.6)
}

function south(k: Kit) {
  // Orchard side: brick, the glazed stair, brick with narrow lights, and the oriel at the far corner.
  const stair: Vec2 = [9.9, 13.6],
    out = 1.35
  side(
    k,
    [0, end],
    [0, D],
    low,
    [
      [3.2, 1.5, 3.75, 5.5, 2],
      [7, 1.5, 3.75, 5.5, 2],
      [3.2, 1.5, 0.95, 2.6, 2],
      [7, 1.5, 0.95, 2.6, 2],
      [15.4, 0.5, 3.9, 5.4],
      [17, 0.62, 3.6, 5.5],
      [15.2, 1.2, 0.5, 2.6],
      [17.6, 1.9, 0.5, 2.6, 2],
    ],
    (w) => {
      // prettier-ignore
      downpipe(k, w - 1.9, low - 0.5, -0.4, iron, 0.09)
      // Canted stair: tall panes between white mullions under a dark cap.
      const line: Vec2[] = [[stair[0], 0], [stair[0] + 0.75, out], [stair[1] - 0.75, out], [stair[1], 0]] // prettier-ignore
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]],
          l = Math.hypot(b[0] - a[0], b[1] - a[1])
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
          const top = low + 0.35
          k.box(0, (top + 0.5) / 2, -0.03, l, top - 0.5, 0.04, 'glass:#4b5a63')
          k.box(0, 0, 0, l + 0.04, 1.1, 0.14, '#ecebe5')
          const n = i === 2 ? 4 : 2
          for (let j = 0; j <= n; j++)
            k.box((j / n - 0.5) * l, (top + 0.5) / 2, 0.03, 0.11, top - 0.5, 0.16, '#efeee9')
          for (const y of [2.2, 3.9, 5.5]) k.box(0, y, 0.01, l, 0.07, 0.1, '#efeee9')
          k.box(0, top + 0.12, 0.06, l + 0.2, 0.34, 0.2, '#524f4b')
        })
      }
      k.at(0, 0, 0, 0, () => convexSlab(k, line.map(([x, z]): Vec2 => [x, -z]), low + 0.3, low + 0.62, '#524f4b')) // prettier-ignore
    }
  )
  side(
    k,
    [0, D],
    [0, 0],
    high,
    [
      [2.6, 0.6, 3.6, 5.5],
      [2.6, 0.6, 6.7, 8.3],
      [2, 1.3, 0.6, 2.6, 2],
      [4.2, 1.3, 0.6, 2.6, 2],
    ],
    () => {
      // prettier-ignore
      oriel(k, D - 1.15, 1.6)
    }
  )
  // Court side: brick over an open walk behind white piers.
  front(k, [wing, D], [wing, end], low - 0.45, brown, {
    base: 2.75,
    doors: Array.from({ length: 7 }, (_, i) => ({ x: 1.6 + i * 2.95, w: i % 3 ? 0.95 : 0.6, foot: 3.8, top: 5.45, deep: 0.09 })), // prettier-ignore
    more: (w) => {
      for (let i = 0; i < 7; i++) casement(k, 1.6 + i * 2.95, i % 3 ? 0.95 : 0.6, 3.8, 5.45)
      k.box(w / 2, 2.8, 0.03, w, 0.26, 0.1, '#e9e7e0')
      fascia(k, w, low - 0.5, low + 0.02)
      k.box(w / 2, 1.1, -0.95, w - 0.05, 3.6, 0.1, '#e4e2da')
      k.box(w / 2, 2.68, -0.45, w - 0.05, 0.08, 0.9, '#d9d7cf')
      k.box(w / 2, -0.06, -0.45, w - 0.05, 0.14, 0.9, 'stone:#aaa59b')
      for (const x of piers) k.box(x, 1.1, -0.16, 0.26, 3.4, 0.3, '#eeede7')
      for (const x of [2.6, 8.5, 14.4]) {
        k.box(x, 1.05, -0.84, 0.95, 2.1, 0.05, '#3a3f3b')
        k.box(x + 1.5, 1.55, -0.84, 1.3, 1.1, 0.05, 'glass:#3b4751')
        k.box(x + 1.5, 1.55, -0.82, 0.06, 1.1, 0.05, '#efeee9')
      }
    },
  })
  front(k, [wing, D], [walk.back - 0.05, D], 2.75, paint)
  side(k, [wing, end], [0, end], low, [[2.1, 1.5, 3.75, 5.5, 2], [6, 1.5, 3.75, 5.5, 2], [2.1, 1.5, 0.95, 2.6, 2], [6, 1.5, 0.95, 2.6, 2]]) // prettier-ignore
  deck(k, [[0, D], [wing, D], [wing, end], [0, end]], low - 0.06, '#74767a') // prettier-ignore
}

export default {
  id: annexe.id,
  name: 'Barnwell Hostel, new wing',
  partOf: 'w171887760',
  view: [1172, -516, 1163.6, -521.5, 3.6],
  eaves: high,
  roofRise: 0,
  mass: (k) => {
    placed(k, annexe, () => {
      north(k)
      south(k)
      cupola(k, 7, 2.1)
    })
    return true
  },
} satisfies BuildingDetail
