import type { Kit } from '../kit'
import { climber } from '../blocks/queensWest'
import { fenCausewayArch, type regionalDeck } from './bridgeDecks'
import { turned, type Profile } from './turnedStone'

// The Fen Causeway over the main Cam, Roy Hughes, 21 May 2022.
// https://www.geograph.org.uk/photo/7179880
// The measured profiles and physical arch live in bridgeDecks.ts.
type Deck = NonNullable<ReturnType<typeof regionalDeck>>
const pale = 'castConcrete:#a9a99b'
const edge = 'castConcrete:#8c8b7e'
const cap = 'castConcrete:#69695f'
const baluster: Profile = [
  [0.076, 0.244],
  [0.124, 0.468],
  [0.059, 0.795],
  [0.121, 0.991],
]

// The centre panel reads as a shield in low relief. Keep only the
// visible outline and raised border. The small charges are unresolved.
function shield(k: Kit, y: number) {
  const relief = 'castConcrete:#bdbdb2'
  k.box(0, y + 0.48, 0.363, 1.091, 0.985, 0.085, edge)
  k.box(0, y + 0.49, 0.413, 0.985, 0.873, 0.045, pale)
  k.box(0, y + 0.493, 0.442, 0.81, 0.721, 0.03, edge)
  k.box(0, y + 0.589, 0.48, 0.436, 0.35, 0.058, relief)
  k.tri([-0.218, y + 0.414, 0.509], [0, y + 0.21, 0.455], [0.218, y + 0.414, 0.509], relief)
  for (const d of [-1, 1]) k.box(d * 0.311, y + 0.521, 0.468, 0.078, 0.378, 0.044, pale, 0, 0, -d * 0.154)
}

// The river runs obliquely through the span. Follow the two surveyed
// edges of w169783540, about 3 cm proud of the existing rubble. The
// heights are the intersections with the soffit, with a short lap.
// Each face runs along its own bank, with the open channel on local +Z.
type Point = [number, number, number]
function lining(k: Kit, a: Point, b: Point) {
  const run = Math.hypot(b[0] - a[0], b[2] - a[2])
  k.at(a[0], 0, a[2], Math.atan2(a[2] - b[2], b[0] - a[0]), () => {
    // Darker towards the middle of the vault. Leave the underside and
    // river visible right through the opening from either direction.
    const bed = 'castConcrete:#68675c'
    const stain = 'castConcrete:#57563f'
    const top = (t: number) => a[1] + ((b[1] - a[1]) * t) / run
    const wet = (t: number) => 0.26 + 0.052 * Math.sin(t * 2.16)
    const light = (t: number) => 0.32 + 0.66 * ((2 * t) / run - 1) ** 2
    for (let i = 0; i < 8; i++) {
      const x = (run * i) / 8,
        u = (run * (i + 1)) / 8
      const l = light(x),
        r = light(u)
      const p: Point = [x, wet(x), 0],
        q: Point = [u, wet(u), 0]
      k.tri([x, -0.08, 0], [u, -0.08, 0], q, stain, undefined, [l * 0.34, r * 0.34, r])
      k.tri([x, -0.08, 0], q, p, stain, undefined, [l * 0.34, r, l])
      k.tri(p, q, [u, top(u), 0], bed, undefined, [l, r, r * 0.52])
      k.tri(p, [u, top(u), 0], [x, top(x), 0], bed, undefined, [l, r * 0.52, l * 0.52])
    }
  })
}

// The orange fitting and a climber are visible beside the east joint.
// Both sit outside the cycleway. Their exact profiles are estimates.
function eastReturn(k: Kit, width: number, level: (x: number) => number) {
  const x = width * 0.789,
    y = 2.961
  k.box(x, y, 0.107, 1.013, 1.37, 0.238, 'enamel:#585245')
  k.box(x, y, 0.236, 0.886, 1.261, 0.051, 'enamel:#b8542c')
  k.box(x, y + 0.683, 0.126, 1.124, 0.073, 0.337, 'metal:#5a5344')
  const joint = width * 0.74
  const h = level(joint)
  k.box(joint, h / 2, 0.049, 0.087, h, 0.124, 'castConcrete:#777869')
  k.at(joint, 0, 0.055, 0, () =>
    climber(k, [
      [fenCausewayArch.height(0.74), -0.05, 0.11],
      [2.17, -0.09, 0.29],
      [2.68, -0.24, 0.08],
      [3.26, -0.38, 0.14],
      [h - 0.24, -0.34, -0.08],
    ])
  )
  k.at(joint, h, 0.267, 0, () =>
    climber(k, [
      [-0.38, -0.35, -0.1],
      [0.11, -0.46, -0.22],
      [0.52, -0.38, 0.11],
      [1.04, -0.31, -0.11],
    ])
  )
}

// The measured deck edges are straight in plan, with four short grades.
// Fit continuous parapet courses to those grades, independently of the
// finer subdivisions of the arch below. Mirror the observed south rail
// onto the obscured side. The posts and open bays are estimates.
function balustrade(k: Kit, deck: Deck, length: number, south: boolean) {
  const first = deck.find((s) => s.start >= 0)!
  const last = deck.find((s) => s.end >= length - 0.001)!
  const p = south ? first.b : last.d,
    q = south ? last.c : first.a
  const width = Math.hypot(q[0] - p[0], q[2] - p[2])
  const level = (x: number) => {
    const station = length * (south ? x / width : 1 - x / width)
    const s = deck.find(({ end }) => station <= end)!
    return s.a[1] + ((s.d[1] - s.a[1]) * (station - s.start)) / (s.end - s.start)
  }
  k.at(p[0], 0, p[2], Math.atan2(p[2] - q[2], q[0] - p[0]), () => {
    for (let i = 0; i < 4; i++) {
      const run = width / 4,
        a = level(i * run),
        b = level((i + 1) * run)
      const span = Math.hypot(run, b - a) + 0.011,
        tilt = Math.atan2(b - a, run)
      const course = (y: number, z: number, high: number, deep: number, finish: string) =>
        k.box((i + 0.5) * run, (a + b) / 2 + y, z, span, high, deep, finish, 0, 0, tilt)
      course(-0.314, 0.092, 0.116, 0.246, edge)
      course(-0.05, 0.119, 0.453, 0.321, pale)
      course(0.206, 0.137, 0.102, 0.374, pale)
      course(1.013, 0.13, 0.082, 0.284, edge)
      course(1.104, 0.133, 0.116, 0.378, cap)
    }
    let left = 0
    for (let i = -5; i <= 5; i++) {
      const end = Math.abs(i) === 5
      const w = end ? 0.73 : i === 0 ? 1.518 : 1.223
      const x = end ? (i < 0 ? w / 2 : width - w / 2) : width * (0.5 + i * 0.11)
      const y = level(x)
      k.box(x, y + 0.498, 0.146, w, 1.104, 0.376, pale)
      k.box(x, y + 1.112, 0.145, w + 0.112, 0.154, 0.451, cap)
      if (!i) k.at(x, 0, 0, 0, () => shield(k, y))
      if (i > -5) {
        const opening = x - w / 2 - left
        const n = Math.round(opening / 0.355)
        for (let j = 0; j < n; j++) {
          const post = left + ((j + 0.5) * opening) / n
          turned(k, baluster, post, level(post), 0.14, 1, pale, 6)
        }
      }
      left = x + w / 2
    }
    if (south) {
      // The exposed lining turns onto the upstream spandrel just
      // inside each bank. Keep the projecting foot clear of the channel.
      for (const [fraction, side] of [
        [0.301, -1],
        [0.725, 1],
      ]) {
        const x = fraction * width + side * 0.38
        const h = level(x) - 0.35
        k.box(x, (h - 0.08) / 2, 0.021, 0.76, h + 0.08, 0.124, 'castConcrete:#8d8e7e')
      }
      eastReturn(k, width, level)
    }
  })
}

/** The side paths own the two railings. All three ways share the same vault. */
export function fenCausewayBridge(k: Kit, deck: Deck) {
  const way = deck[0]?.way
  const { north, south, road } = fenCausewayArch
  if (!way || (way.id !== north && way.id !== south && way.id !== road)) return
  const [p, q] = way.points
  const length = Math.hypot(q[0] - p[0], q[1] - p[1])
  if (way.id !== road) balustrade(k, deck, length, way.id === south)
  if (way.id === south) {
    lining(k, [49.245, 2.2, 735.31], [49.615, 1.55, 725.79])
    lining(k, [66.12, 2.59, 728.85], [66.323, 1.76, 738.96])
  }
  return length
}
