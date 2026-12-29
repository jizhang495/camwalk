import { later, type Kit } from '../kit'
import { yawOf } from '../roadPlan'
import type { regionalDeck } from './bridgeDecks'

// Jesus Lock Footbridge, w30335817, from the Chesterton Road bank.
// Richard Humphrey, 26 August 2018, https://www.geograph.org.uk/photo/5893991
// Richard Sutcliffe, 21 April 2017, https://www.geograph.org.uk/photo/5368272
// The lattice pitch, lanterns and ironwork below the deck are estimates.
type Deck = NonNullable<ReturnType<typeof regionalDeck>>
type Point = [number, number, number]
const iron = 'enamel:#24282a'
const cap = 'enamel:#373b3a'
const foot = 'stone:#afa893'

function lantern(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 1.24, z, 0.12, 0.18, 0.14, iron)
  k.cyl(x, y + 1.81, z, 0.032, 0.032, 1.05, iron, 8)
  k.box(x, y + 2.34, z, 0.18, 0.064, 0.18, iron)
  k.cyl(x, y + 2.51, z, 0.167, 0.105, 0.31, '#d4dcd8', 4, 0, Math.PI / 4)
  for (const s of [-1, 1])
    for (const t of [-1, 1])
      k.rod(x + s * 0.075, y + 2.36, z + t * 0.075, x + s * 0.12, y + 2.67, z + t * 0.12, 0.012, iron, 4)
  k.box(x, y + 2.67, z, 0.31, 0.036, 0.31, iron)
  k.cyl(x, y + 2.75, z, 0.024, 0.212, 0.14, iron, 4, 0, Math.PI / 4)
  k.cyl(x, y + 2.84, z, 0.026, 0.026, 0.11, cap, 8)
}

// Each of the eight measured strips has three bays. End each diagonal on
// its runner or halfway up a post shared with the next strip. The two sets
// of flat bars pass on opposite sides of one another.
function lattice(k: Kit, p: Point, q: Point, side: number, start: number, last: boolean) {
  const run = Math.hypot(q[0] - p[0], q[2] - p[2])
  const yaw = yawOf([p[0], p[2]], [q[0], q[2]])
  k.at(p[0], p[1], p[2], yaw, () => {
    const height = (x: number) => ((q[1] - p[1]) * x) / run
    // Outside the clear 1.65 m deck, including on the two ramps.
    const z = side * 0.065
    const bar = (
      a: number,
      b: number,
      low: number,
      high: number,
      at: number,
      w: number,
      d: number,
      tint = iron
    ) => {
      const y = height(a) + low
      const v = height(b) + high
      const tilt = Math.atan2(v - y, b - a)
      k.box((a + b) / 2, (y + v) / 2, at, Math.hypot(b - a, v - y), w, d, tint, 0, 0, tilt)
    }
    // Flanges of the dark edge girder and two continuous runners.
    bar(0, run, -0.215, -0.215, 0, 0.055, 0.204, cap)
    bar(0, run, -0.036, -0.036, 0, 0.054, 0.202)
    bar(0, run, 0.095, 0.095, z, 0.061, 0.082)
    bar(0, run, 1.25, 1.25, z, 0.063, 0.081)
    bar(0, run, 1.292, 1.292, z, 0.036, 0.12, cap)
    const pitch = run / 12
    for (let j = -1; j < 12; j++) {
      const a = Math.max(j, 0) * pitch
      const b = Math.min(j + 2, 12) * pitch
      const low = j < 0 ? 0.67 : 0.1
      const high = j === 11 ? 0.67 : 1.24
      bar(a, b, low, high, z + 0.011, 0.045, 0.02)
      bar(a, b, 1.34 - low, 1.34 - high, z - 0.011, 0.045, 0.02, cap)
    }
    for (let j = 0; j < (last ? 4 : 3); j++) {
      const x = (run * j) / 3
      const y = height(x)
      k.box(x, y + 0.53, z, 0.082, 1.495, 0.098, iron)
      k.box(x, y + 0.048, z, 0.129, 0.165, 0.129, cap)
      // Three upstream lamps above the posts seen from Chesterton Road.
      if (side < 0 && [6.43, 21.45, 36.46].some((s) => Math.abs(start + x - s) < 0.1))
        lantern(k, x, y, side * 0.12)
    }
  })
}

// Metres from Jesus Green towards Chesterton Road. Keep the northern
// shoe south of the steps (w96443899 crosses at 44.2 m). Two further
// frames meet the masonry island at 1.25 m above game water.
function supports(k: Kit, deck: Deck) {
  const [p, q] = deck[0].way.points
  const level = (x: number) => {
    const s = deck.find(({ end }) => x <= end)!
    const t = (x - s.start) / (s.end - s.start)
    return ((1 - t) * (s.a[1] + s.b[1]) + t * (s.c[1] + s.d[1])) / 2
  }
  k.at(p[0], 0, p[1], yawOf(p, q), () => {
    for (const x of [10.9, 23.8, 26.15, 42.25]) {
      const y = level(x)
      const bank = x < 14 || x > 41
      const base = x < 14 ? 1.17 : x > 41 ? 2.12 : 1.25
      if (bank) k.box(x, base - 0.24, 0, 0.64, 0.48, 1.88, foot)
      k.box(x, y - 0.31, 0, 0.28, 0.175, 1.83, iron)
      for (const z of [-0.6, 0.6]) {
        k.box(x, base + 0.036, z, 0.425, 0.092, 0.425, iron)
        const high = y - 0.34 - base
        k.cyl(x, base + high / 2, z, 0.127, 0.127, high, iron, 8)
        for (const h of [base + 0.12, y - 0.52]) k.cyl(x, h, z, 0.171, 0.171, 0.095, cap, 8)
        // Quarter-circle corbels spring out of the columns. Shorten
        // the last one so it finishes before the underpass.
        for (const s of [-1, 1]) {
          const radius = x > 41 && s > 0 ? 0.46 : 0.91
          let a: Point = [x, y - 0.31 - radius, z]
          for (let j = 1; j <= 5; j++) {
            const t = (j * Math.PI) / 10
            const u = x + s * radius * (1 - Math.cos(t))
            const b: Point = [u, level(u) - 0.29 - radius * (1 - Math.sin(t)), z]
            k.rod(...a, ...b, 0.068, iron, 6)
            a = b
          }
        }
      }
    }
  })
}

// Mapped surface=wood. Neither bank photo resolves the boards. Estimate
// twelve transverse boards per railing bay (~180 mm), greyed by exposure.
// U measures the sloping run, V the 1.65 m across the bridge, along the grain.
function decking(k: Kit, { a, b, c, d, start, end }: Deck[number], u: number) {
  const run = Math.hypot(end - start, (c[1] + d[1] - a[1] - b[1]) / 2)
  const width = Math.hypot(b[0] - a[0], b[2] - a[2])
  type Corner = { p: Point; uv: [number, number] }
  const face = (l: Corner, r: Corner, s: Corner, t: Corner, oak: string) => {
    k.tri(l.p, r.p, s.p, oak, [l.uv, r.uv, s.uv])
    k.tri(l.p, s.p, t.p, oak, [l.uv, s.uv, t.uv])
  }
  // Keep the two surveyed triangles and their original diagonal.
  face(
    { p: a, uv: [u, 0] },
    { p: b, uv: [u, width] },
    { p: c, uv: [u + run, width] },
    { p: d, uv: [u + run, 0] },
    'weatheredOak:#75695b'
  )
  // Muted 8 mm joints, lifted 3 mm to clear the deck. At the bank ties
  // the corners have crossfall, so follow the diagonal there as well.
  const edge = (p: Point, q: Point, f: number, v: number): Corner => ({
    p: [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f + 0.003, p[2] + (q[2] - p[2]) * f],
    uv: [u + run * f, v],
  })
  const joint = 'weatheredOak:#514940'
  for (let j = 0; j < 36; j++) {
    const centre = (j + 0.5) / 36
    const lo = centre - 0.004 / run
    const hi = centre + 0.004 / run
    const l = edge(a, d, lo, 0)
    const r = edge(b, c, lo, width)
    const s = edge(b, c, hi, width)
    const t = edge(a, d, hi, 0)
    if (a[1] === b[1] && c[1] === d[1]) face(l, r, s, t, joint)
    else {
      const m = edge(a, c, lo, width * lo)
      const n = edge(a, c, hi, width * hi)
      face(l, m, n, t, joint)
      face(m, r, s, n, joint)
    }
  }
  return u + run
}

export function jesusLock(k: Kit, deck: Deck) {
  const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => {
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
  const lower = ([x, , z]: Point, y: number): Point => [x, y, z]
  let u = 0
  for (const strip of deck) {
    const { a, b, c, d, under } = strip
    u = decking(k, strip, u)
    const l = lower(a, under[0])
    const r = lower(b, under[1])
    const s = lower(c, under[2])
    const t = lower(d, under[3])
    quad(l, t, s, r, iron)
    quad(a, d, t, l, iron)
    quad(c, b, r, s, iron)
  }
  supports(k, deck)
  later(k, function* () {
    for (const strip of deck) {
      const { a, b, c, d, start } = strip
      const last = strip === deck.at(-1)
      lattice(k, a, d, -1, start, last)
      lattice(k, b, c, 1, start, last)
      yield
    }
  })
}
