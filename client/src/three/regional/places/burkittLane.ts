import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { face, type Section } from '../eddingtonGround'
import { droppedKerb, localFootway, raisedBack, raisedFootway, roadSection } from '../footways'
import { bend, blisters, strip as band, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { lampColumn, pave, type P3 } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { clearance, ramp } from '../roadSection'
import { strip } from '../ruralParts'
import { at, fingers, lamp, roundel } from './plans/burkittLane'

// Hugh Venables, 16 March 2024, looking north-west from Burkitt Lane.
// https://www.geograph.org.uk/photo/7729275
// John Sutton, 10 May 2023, looking along the opposite track.
// https://www.geograph.org.uk/photo/7479293
// Widths and offsets are estimates. Keep the mapped crossing and the
// original walkable kerb levels, including at the raised side street.
const lane = region.roads.find((f) => f.id === 'w501347124')!
const mouth = roadSection(lane, 0)
const side = roadSection(lane, 1)
const grey = 'flags:#aaafa9'
const brick = 'herringbone:#907f72'
const track = 'asphalt:#a64e3b'
// Worn thermoplastic on the blocks is duller than the cycle symbol.
// Both retain the shared marking finish's grain and broken coverage.
const paint = 'marking:#b5aea1'
const yellow = 'marking:#b58e48'
const stone = 'portland:#bfb9a9'
const buff = 'tactile:#cdb78c'
const level = -0.013
const seam = 0.93
const outer = 2.81
const taper = 0.54
const back = -1.68
const yaw = Math.atan2(-22.3, 34.8)

// In the two paving finishes the short joints are about 100 mm apart.
function uv([x, z]: Vec2, courses: boolean): Vec2 {
  const u = x * Math.cos(yaw) - z * Math.sin(yaw)
  const v = x * Math.sin(yaw) + z * Math.cos(yaw)
  return courses ? [v * 3, u * 4.5] : [u * 0.66, v * 0.66]
}
function panel(k: Kit, a: P3, b: P3, c: P3, d: P3, finish: string) {
  const map = ([x, , z]: P3) => uv([x, z], finish === grey)
  const flags = finish === grey || finish === brick
  face(k, a, b, c, finish, flags ? [a, b, c].map(map) : undefined)
  face(k, a, c, d, finish, flags ? [a, c, d].map(map) : undefined)
}

// Exactly on the back of Burkitt Lane's north-west footway. The mouth
// drops to road level where it meets Turing Way.
function lip(r: number): P3 {
  if (r < 0) return side.point(-r / side.d, -side.half - localFootway, raisedBack)
  const rise = Math.min(1, Math.max(0, (mouth.d - r - clearance) / ramp))
  return mouth.point(
    1 - r / mouth.d,
    -mouth.half - localFootway,
    droppedKerb + (raisedBack - droppedKerb) * rise
  )
}

function burkitt(k: Kit, f: Feature, i: number, s: Section) {
  const laneBand = (a: number, b: number, finish: string) => {
    // Intersections of the two side edges with Turing Way's near kerb.
    const p = (d: number, r: number) => s.point(!i && !d ? (r < 0 ? 0.300816 : 0.305589) : d / s.d, r, -0.009)
    panel(k, p(a, -s.half), p(a, s.half), p(b, s.half), p(b, -s.half), finish)
  }
  if (i === 0) {
    // The Turing Way surface passes the end of this arm. The red
    // asphalt continues across the mouth beside a grey block table.
    laneBand(0, s.d - outer, brick)
    laneBand(s.d - outer, s.d - seam, track)
    laneBand(s.d - seam, s.d, grey)
    for (const d of [s.d - outer - 0.27, s.d - outer - 0.56])
      for (let j = 0; j < 3; j++) {
        const r = 0.1 + 0.9 * j
        strip(k, s, r, r + 0.58, paint, 0.001, (d - 0.07) / s.d, (d + 0.07) / s.d)
      }
  } else {
    if (i === 1) laneBand(0, -back, grey)
    laneBand(i === 1 ? -back : 0, s.d, roadFinish(f, false, i))
  }
  for (const sign of [-1, 1]) raisedFootway(f, i, sign, s, k)
}

function trackway(k: Kit, s: Section, i: number) {
  // Stations on the long straight. Match the mitre at the steps to
  // the west and ease back to the ordinary width beyond Block 3D.
  const row = (t: number, r: number): P3 => {
    if (i === 7 && t === 1) return lip(r)
    const change = i === 6 ? 1 : Math.max(0, Math.min(1, ((1 - t) * s.d - 13.2) / 6.8))
    const offset = r > 0 ? r - taper * change : r
    if (i === 6 && t === 0) {
      const narrow = (offset - back) / (outer - taper - back)
      return s.point(t, s.half * (2 * narrow - 1), -0.017)
    }
    return s.point(t, offset, level)
  }
  const portion = (a: number, b: number, l: number, r: number, finish: string) =>
    panel(k, row(a, l), row(a, r), row(b, r), row(b, l), finish)
  const pair = (a: number, b: number) => {
    portion(a, b, back, seam - 0.04, grey)
    portion(a, b, seam - 0.04, seam, stone)
    portion(a, b, seam, outer - 0.04, track)
    portion(a, b, outer - 0.04, outer, stone)
  }
  if (i === 6) {
    pair(0, 0.15)
    return pair(0.15, 1)
  }
  const t = (u: number) => 1 - u / s.d
  pair(0, t(20))
  pair(t(20), t(16.06))
  // w1177264260 supplies the crossing from the green to the path
  // centre. Let its paving pass through the red lane.
  portion(t(16.06), t(13.2), back, 0, grey)
  pair(t(13.2), t(5.1))
  pair(t(5.1), 1)
}

// Turing Way. Retain the ordinary profile, approaches and right footway.
// On the left the 280.1–299.9 m dropped kerb is replaced by the return,
// crossing and planted island. Leave both sloping end bands in place.
function avenue(k: Kit, f: Feature, i: number, s: Section) {
  const road = roadFinish(f, false, i)
  const part = (t: number, u: number, finish: string) => strip(k, s, -s.half, s.half, finish, -0.009, t, u)
  const surface = 'asphalt:#927d6d'
  const crossing = 'asphalt:#a09d97'
  if (i === 5) {
    part(0, 1 - 24 / s.d, road)
    part(1 - 24 / s.d, 1 - 1.55 / s.d, surface)
    part(1 - 1.55 / s.d, 1, crossing)
  } else if (i === 6) {
    part(0, 1.4 / s.d, crossing)
    part(1.4 / s.d, 19 / s.d, surface)
    part(19 / s.d, 1, road)
  } else part(0, 1, road)

  raisedFootway(f, i, 1, s, k)
  if (i !== 5 && i !== 6) {
    raisedFootway(f, i, -1, s, k)
    return
  }
  let replaced = false
  raisedFootway(
    f,
    i,
    -1,
    s,
    {
      tri(...args) {
        if (!replaced) k.tri(...args)
      },
      groundWall(...args) {
        if (!replaced) k.groundWall?.(...args)
      },
    },
    (a, _b, _c, d) => {
      replaced = a[0] > -2131 && a[0] < -2118 && a[1] === droppedKerb && d[1] === droppedKerb
    }
  )
}

// Carry the transverse walk up to each edge of the carriageway. The
// island is now flush all the way to the street.
function crossPath(k: Kit, f: Feature, s: Section) {
  const t = (r: number) => 1 - r / s.d
  strip(k, s, -s.half, s.half, roadFinish(f), -0.017, 0, t(12.43))
  strip(k, s, -s.half, s.half, 'asphalt:#aaa8a2', -0.017, t(6.64))
}

// A slim, foreshortened bicycle and arrow pointing back to Burkitt Lane.
function rider(k: Kit) {
  const symbol = 'marking:#c7c1b4'
  const mid = (outer + seam) / 2
  const point = (s: number, r: number) => at(12.44 + s, mid + r)
  for (const r of [-0.21, 0.21]) {
    const wheel = Array.from({ length: 12 }, (_, i) => {
      const t = (i * Math.PI) / 6
      return point(0.28 * Math.cos(t), r + 0.13 * Math.sin(t))
    })
    band(k, wheel, -0.018, 0.018, -0.002, -0.002, symbol, true)
  }
  const stroke = (...points: Vec2[]) =>
    stripe(
      k,
      points.map(([s, r]) => point(s, r)),
      0,
      0.033,
      symbol
    )
  stroke([0, -0.21], [0.34, -0.09], [0.29, 0.12], [0, 0.21])
  stroke([0, -0.21], [0, 0], [0.29, 0.12])
  stroke([0, 0], [0.42, -0.11])
  stroke([0.42, -0.18], [0.42, -0.04])
  stroke([0.29, 0.12], [0.47, 0.1], [0.47, 0.2])
  stripe(k, [at(10.7, mid), at(9.35, mid)], 0, 0.16, symbol)
  const p = (s: number, r: number): P3 => {
    const [x, z] = at(s, mid + r)
    return [x, 0.001, z]
  }
  face(k, p(8.49, 0), p(9.42, 0.24), p(9.42, -0.24), symbol)
}

function crossing(k: Kit) {
  const p = (s: number, r: number): P3 => {
    const [x, z] = at(s, r)
    return [x, -0.005, z]
  }
  for (const a of [7.38, 16.19]) {
    // Two rows of 400 mm buff blisters, separately laid either side
    // of the narrow stone seam between pedestrians and riders.
    const shift = a > 16 ? 0.27 : 0
    for (const [l, r] of [
      [back, seam - shift - 0.04],
      [seam - shift, outer - shift - 0.04],
    ])
      k.at(0, -0.017, 0, 0, () => blisters(k, at(a, l), at(a, r), 0.8, buff))
  }
  k.at(0, -0.017, 0, 0, () => blisters(k, at(16.06, outer + 0.03), at(13.2, outer + 0.03), 0.54, buff))
  rider(k)
  // Two inspection covers in the paving short of the entrance.
  for (const [u, r, w] of [
    [8.69, -1.19, 0.43],
    [9.76, -0.76, 0.32],
  ])
    panel(k, p(u, r), p(u + w, r), p(u + w, r + w), p(u, r + w), 'metal:#775744')
}

// Intersection with the near edge of w501347172 in track coordinates.
const edge = (s: number) => 6.7251 - 0.01016 * s
const curve = bend([7.32, back, 0, 7.32, edge(7.32), 3.7, 13.18, edge(13.18), 0]).map(([s, r]) => at(s, r))

function corner(k: Kit) {
  const low = ([x, z]: Vec2): P3 => [x, level, z]
  const flat = mouth.d - clearance
  // Match the side-street ramp at each change of slope. Lay the return
  // right out to Turing Way rather than ending on the former verge.
  for (const [a, b] of [
    [outer, flat - ramp],
    [flat - ramp, flat],
    [flat, 6.77],
  ])
    panel(k, lip(a), lip(b), low(at(5.1, Math.min(b, edge(5.1)))), low(at(5.1, a)), brick)
  pave(k, [at(5.1, outer), at(7.32, outer), ...curve.slice(1, -1), at(5.1, edge(5.1))], level, brick, (p) =>
    uv(p, false)
  )

  // The kerb is flush across the cycle track. Carry the two yellow
  // strokes across it and through the turn, then stop at the crossing.
  band(k, [curve[0], at(7.32, outer)], 0, 0.06, -0.005, -0.004, stone)
  band(k, [at(7.32, outer), ...curve.slice(1)], 0, 0.17, -0.004, 0.011, stone)
  band(k, [at(5.1, outer), at(7.32, outer)], -0.08, 0, -0.004, -0.004, stone)
  for (const inset of [0.17, 0.29]) stripe(k, curve, -inset, 0.052, yellow)
  for (const r of [3.08, 3.53])
    for (const s of [5.14, 6.05]) stripe(k, [at(s, r), at(s + 0.59, r)], 0, 0.15, paint)
  band(k, [at(5.16, 4.36), at(5.68, 4.36), at(5.16, 6.42)], -0.043, 0.043, 0, 0, paint, true)
  stripe(k, [at(7.35, 7.66), at(12.3, 7.58)], 0, 0.11, paint, 0.68, 0.54)
}

const steel = 'metal:#919594'
function direction(k: Kit) {
  const bg = '#272631'
  k.cyl(0, 1.51, 0, 0.044, 0.058, 3.18, steel, 10)
  k.cyl(0, 2.76, 0, 0.055, 0.055, 0.62, bg, 10)
  const blade = (left: boolean, y: number, lines: string[]) => {
    const width = left ? 0.8 : 0.96
    const x = (left ? -1 : 1) * (width / 2 + 0.05)
    k.box(x, y, 0, width, lines.length * 0.098, 0.032, bg)
    lines.forEach((line, i) =>
      k.sign(x, y + ((lines.length - 1) / 2 - i) * 0.098, 0.018, width - 0.12, 0.093, line, bg, '#f1f0ef', 0, {
        font: 'Arial,sans-serif',
        weight: 400,
        border: false,
        height: 0.56,
        pixelsPerMetre: 360,
      })
    )
  }
  blade(true, 2.84, ["Children's Play"])
  blade(false, 2.71, ['Market Square', 'Primary School & Nursery', "Storey's Field Centre", 'Supermarket'])
  k.at(0, 2.91, 0, -1.1, () => k.box(0.37, 0, 0, 0.65, 0.14, 0.033, bg))
}

function sharedPath(k: Kit) {
  const white = '#f0efea'
  const blue = 'enamel:#255590'
  k.cyl(0, 1.27, 0, 0.032, 0.04, 2.73, steel, 8)
  k.cyl(0, 2.43, 0.04, 0.211, 0.211, 0.016, white, 20, Math.PI / 2)
  k.cyl(0, 2.43, 0.05, 0.198, 0.198, 0.008, blue, 20, Math.PI / 2)
  k.box(0, 2.43, 0.056, 0.009, 0.39, 0.003, white)
  for (const x of [-0.144, -0.058]) {
    k.cyl(x, 2.398, 0.056, 0.036, 0.036, 0.004, white, 10, Math.PI / 2)
    k.cyl(x, 2.398, 0.059, 0.026, 0.026, 0.003, blue, 10, Math.PI / 2)
  }
  k.box(-0.1, 2.435, 0.057, 0.066, 0.014, 0.005, white)
  k.box(-0.076, 2.435, 0.057, 0.013, 0.08, 0.005, white, 0, 0, 0.45)
  for (const [x, size] of [
    [0.077, 1],
    [0.135, 0.7],
  ]) {
    k.cyl(x, 2.365 + 0.135 * size, 0.057, 0.017 * size, 0.017 * size, 0.004, white, 8, Math.PI / 2)
    k.box(x, 2.365 + 0.055 * size, 0.057, 0.032 * size, 0.11 * size, 0.005, white)
  }
}

function* planting(k: Kit) {
  // Broken low groundcover on the island, a deeper clipped line beyond
  // the crossing and two groups against 3C. Keep the whole entrance open.
  pave(
    k,
    [at(7.5, 2.84), ...curve.slice(1, -1), at(13.15, edge(13.15)), at(13.15, 2.84)],
    -0.023,
    'aggregate:#705645'
  )
  const random = rng(501347183)
  // Interlock rounded plants, including at each exposed end. Stagger
  // the rows behind the curve to leave a narrow strip of soil at its lip.
  const groundcover = ['#9aa44a', '#899b49', '#879440', '#97a452']
  const screen = ['#657542', '#706f44', '#6b7b4e']
  const border = ['#667835', '#7d8a46', '#697538', '#876337']
  const red = ['#8a3930', '#983635', '#732b29']
  for (const [a, b, r, w, h, tints] of [
    [8.13, 12.5, 3.47, 1.1, 0.34, groundcover],
    [8.42, 12.42, 4.18, 1.17, 0.37, groundcover],
    [8.98, 12.53, 4.94, 1.17, 0.39, groundcover],
    [10.26, 12.45, 5.69, 1.14, 0.36, groundcover],
    [16.96, 37.46, 5.7, 1.37, 0.86, screen],
    [8.04, 10.28, -2.48, 1.33, 0.72, red],
    [14.85, 17.05, -2.64, 1.43, 0.86, screen],
    [18.03, 24.68, -2.58, 1.43, 0.56, border],
    [32.9, 38.21, -2.65, 1.36, 0.55, border],
  ] as const) {
    const island = tints === groundcover
    const verge = r > 0 && !island
    const n = Math.ceil((b - a) / (w * (r > 0 ? 0.57 : 0.7)))
    for (let i = 0; i <= n; i++) {
      const end = !i || i === n
      const s = a + ((b - a) * i) / n + (end ? 0 : random(0.16) - 0.08)
      const slope = verge ? (s - 16.75) * 0.031 : 0
      const [x, z] = at(s, r - slope + random(0.14) - 0.07)
      const tint = tints[Math.floor(random(tints.length))]
      const spread = w * (0.93 + random(0.11))
      const high = h * (end ? 0.88 : 0.94 + random(island || verge ? 0.16 : 0.28))
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.012, z], spread, high, foliage(tint), {
          seed: random(12),
          sides: 5,
          size: island ? 0.24 : 0.34,
          cards: island ? 38 : verge ? 30 : 42,
        })
      )
      if (i % 10 === 9) yield
    }
    yield
  }
}

export default {
  *paint(k) {
    terrain(k, () => {
      corner(k)
      crossing(k)
    })
    yield
    terrain(k, () => {
      k.at(fingers[0], 0, fingers[1], yaw + Math.PI / 2, () => direction(k))
      k.at(roundel[0], 0, roundel[1], yaw + Math.PI / 2, () => sharedPath(k))
    })
    lampColumn(k, ...lamp, yaw, 6.95)
    yield
    // Short paved inset between the two planting beds at the east corner.
    pave(k, [at(11, back), at(14, back), at(14, -3.5), at(11, -3.5)], level, grey, (p) => uv(p, true))
    // Flush blockwork to the recessed 3C door. Its 6.32 m apron is
    // separate from w501347197 at the far end of the block.
    pave(k, [at(25.66, back), at(31.98, back), at(31.98, -3.59), at(25.66, -3.56)], level, grey, (p) =>
      uv(p, true)
    )
    yield* planting(k)
  },
  ribbon(k, f, i, s) {
    if (f.id === lane.id) return burkitt(k, f, i, s)
    if (f.id === 'w501347172') return avenue(k, f, i, s)
    if (f.id === 'w1177264260') return crossPath(k, f, s)
    if (i === 6 || i === 7) return trackway(k, s, i)
    strip(k, s, -s.half, s.half, roadFinish(f, false, i), -0.017)
  },
} satisfies Place
