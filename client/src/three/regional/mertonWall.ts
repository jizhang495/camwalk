import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { absolute, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { coat, dim, face, flat, type Coat, type Point } from './homeFinish'
import { gardenWall, wallTop, yardTop, yardWall } from './mertonPlan'

// The listed garden wall of Merton House along Queen's Road, and the plain wall that
// hides the yard beside the house. Smb1001 photographed the first on 16 October 2021
// from the footway, looking south-west. It shows pale gault mixed with pink, orange and
// a few black bricks, alternate headers standing out under the last course, a dark stone
// coping in lengths of about a metre and one ramp. Heights are counted in courses, and
// the shares and colours of the bricks were read from the picture.
// https://commons.wikimedia.org/wiki/File:Wall_to_Merton_House_on_Queen's_Road.jpg
// https://capturingcambridge.org/newnham/queens-road/merton-house/ (2026)
// https://britishlistedbuildings.co.uk/101068625-garden-wall-at-merton-house-cambridge-castle-ward

// Bricks with clear edges in the scan of the stock brick: middle and width in
// centimetres. Every brick below borrows the relief of one of them, and
// its stains as well where its colour allows. They are darker than the joints of the scan.
const stretchers = [
  [100, 196, 28],
  [130, 196, 29],
  [160, 196, 28],
  [113, 180.9, 28],
  [144, 180.9, 28],
  [174, 180.9, 28],
  [69, 165.2, 28],
  [99, 165.2, 29],
  [130, 165.2, 28],
  [161, 165.2, 28],
  [86, 11, 28],
  [116, 11, 28],
  [146, 11, 29],
  [177, 11, 29],
]
const headers = [
  [38, 188.3, 13],
  [53, 188.3, 13],
  [83, 188.3, 13],
  [128, 188.3, 13],
  [68, 157.8, 13],
  [146, 157.8, 14],
  [162, 157.8, 13],
  [40, 34.5, 13],
  [131, 34.5, 14],
  [147, 34.5, 14],
  [162, 34.5, 14],
]
const painted = (tint: string) => 'paintedStock:' + tint
const stained = (tint: string, by: number): Coat => {
  // The scan is yellow in its light patches, so move the colour towards grey.
  const c = coat('gault:' + tint.slice(0, 5) + dim(tint, 1.04).slice(5))
  return { ...c, gain: c.gain * by }
}
/** Share of each group of colours, how many of them are stained, and the colours. */
type Mix = [number, number, string[]][]
const roadside: Mix = [
  [0.014, 0, ['#34363b', '#3f3f42']],
  [0.07, 0, ['#ab7059', '#ac7b66', '#a1695a']],
  [0.15, 0, ['#b99a8a', '#bda193', '#b39080', '#bfa99b']],
  [0.05, 0.4, ['#b8a686', '#bba583', '#ae9c7d']],
  [0.05, 0.6, ['#7d7564', '#89806c', '#746c5b']],
  [0.2, 0.35, ['#a69f8a', '#9d9682', '#aea692', '#a1977f']],
  [1, 0.24, ['#c6bfa9', '#cbc4b0', '#c0b9a0', '#bab29a', '#d1cab6', '#beb59c']],
]
const yard: Mix = [
  [0.07, 0, ['#4b4641', '#544e47']],
  [0.05, 0, ['#93654f', '#8d6351']],
  [0.3, 0.6, ['#6f6656', '#786d5b']],
  [0.3, 0.6, ['#877b68', '#7e7362']],
  [1, 0.6, ['#9c8d75', '#948770', '#a29379']],
]
const joint = 'matte:#837c6e',
  back = coat('gault:#91887a')

const [brick, course, gap] = [0.0675, 0.0775, 0.01]
const [long, short] = [0.225, 0.107]
const lap = 0.018

/** One course as the ends of its bricks, with no joint above one of the course below. */
function lay(random: () => number, w: number, below: number[]) {
  const line: Vec2[] = []
  let [x, run] = [-random() * 0.2, 0]
  while (x < w) {
    const apart = (size: number) => Math.min(1, ...below.map((j) => Math.abs(j - x - size)))
    let size = run === 0 || (run < 2 && random() < 0.42) ? long : short
    if (apart(size) < 0.03) {
      const other = size === long ? short : long
      if (apart(other) > apart(size)) size = other
    }
    line.push([x, x + size])
    x += size + gap
    run = size === long ? run + 1 : 0
  }
  return line
}

type Span = { a: Vec2; b: Vec2; from: number }
function spans(line: Vec2[]): Span[] {
  let from = 0
  return line.slice(1).map((b, i) => {
    const a = line[i],
      span = { a, b, from }
    from += length(a, b)
    return span
  })
}

type Stretch = {
  w: number
  /** Ground along the span, relative to the datum. */
  lift: (x: number) => number
  turn: number
  random: () => number
  /** One brick in the face z, from l to r. `at` gives the height of its middle. */
  one: (l: number, r: number, at: (x: number) => number, z?: number, shade?: number) => void
}
/** One straight stretch on sloping ground. X runs along it and +Z faces the road. */
function stretch(
  k: Kit,
  { a, b, from }: Span,
  deep: number,
  /** Top of the ordinary courses at a distance along the wall. */
  top: (s: number) => number,
  breaks: number[],
  mix: Mix,
  paint: (s: Stretch) => void
) {
  const w = length(a, b)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    const [g, h] = [k.ground(0, 0), k.ground(w, 0)]
    const lift = (x: number) => g + ((h - g) * x) / w
    const stops = [0, ...breaks.map((s) => s - from).filter((x) => x > 0 && x < w), w]
    const half = deep / 2
    // Joints stand 5 mm behind the bricks. The side to the garden shows the plain scan.
    for (let i = 1; i < stops.length; i++) {
      // Neighbours overlap at the bends.
      const [l, r] = [stops[i - 1] - (i > 1 ? 0 : lap), stops[i] + (i < stops.length - 1 ? 0 : lap)]
      const [p, q] = [top(from + stops[i - 1] + 1e-6) + 0.17, top(from + stops[i] - 1e-6) + 0.17]
      const front: Point[] = [
        [l, lift(l) - 0.3, half - 0.005],
        [r, lift(r) - 0.3, half - 0.005],
        [r, lift(r) + q, half - 0.005],
        [l, lift(l) + p, half - 0.005],
      ]
      k.tri(front[0], front[1], front[2], joint)
      k.tri(front[0], front[2], front[3], joint)
      face(
        k,
        [front[1], front[0], front[3], front[2]].map(([x, y]): Point => [x, y, -half]),
        back,
        [
          [-r - from, -0.3],
          [-l - from, -0.3],
          [-l - from, p],
          [-r - from, q],
        ]
      )
    }
    const dice = rng(Math.round(from * 97) + 11),
      random = () => dice()
    const one: Stretch['one'] = (l, r, at, z = half, shade = 1) => {
      l = Math.max(-lap / 3, l)
      r = Math.min(w + lap / 3, r)
      if (r - l < 0.02) return
      let pick = random()
      const [, dirty, tints] = mix.find(([share]) => (pick -= share) < 0) ?? mix.at(-1)!
      const tint = tints[Math.floor(random() * tints.length)]
      // Splashes and moss darken the courses near the ground.
      const by = shade * (at(l) < 0.3 ? 0.8 : at(l) < 0.5 ? 0.9 : 1)
      const paint = random() < dirty ? stained(tint, by * 1.3) : flat(painted(by < 1 ? dim(tint, by) : tint))
      const bed = r - l > 0.14 ? stretchers : headers,
        [cx, cy, wide] = bed[Math.floor(random() * bed.length)].map((x) => x / 100)
      const corners: Point[] = [
        [l, at(l) + lift(l) - brick / 2, z],
        [r, at(r) + lift(r) - brick / 2, z],
        [r, at(r) + lift(r) + brick / 2, z],
        [l, at(l) + lift(l) + brick / 2, z],
      ]
      const uv = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([i, j]): Vec2 => [cx + i * (wide / 2 - 0.012), cy + j * 0.025])
      face(k, corners, paint, uv)
    }
    const high = Math.max(top(from), top(from + w))
    let below: number[] = []
    for (let y = high - course / 2; y > -0.16; y -= course) {
      const line = lay(random, w, below)
      below = line.map(([, r]) => r + gap / 2)
      for (const [l, r] of line) {
        // The ramp cuts the courses above the lower part.
        const [p, q] = [top(from + Math.max(0, l)), top(from + Math.min(w, r))]
        if (y + brick / 2 > Math.min(p, q) + 0.01) continue
        one(l, r, () => y)
      }
    }
    paint({ w, lift, turn: Math.atan2(h - g, w), random, one })
  })
}

/** Both ends of a wall. */
function end(k: Kit, a: Vec2, b: Vec2, deep: number, high: number) {
  k.at(a[0], k.ground(...a), a[1], yawOf(a, b) - Math.PI / 2, () => {
    const h = deep / 2
    face(
      k,
      [
        [-h, -0.3, 0],
        [h, -0.3, 0],
        [h, high, 0],
        [-h, high, 0],
      ],
      back,
      [
        [0, -0.3],
        [deep, -0.3],
        [deep, high],
        [0, high],
      ]
    )
  })
}

export function paintGardenWall(k: Kit) {
  if (k.scope === 'building') return
  const { high, low, from, to, deep } = wallTop
  const top = (s: number) =>
    s <= from ? high : s >= to ? low : high - ((high - low) * (s - from)) / (to - from)
  const slope = Math.atan2(low - high, to - from)
  const proud = deep / 2 + 0.035
  absolute(k, () => {
    for (const span of spans(gardenWall))
      stretch(
        k,
        span,
        deep,
        (s) => top(s) - 0.243,
        [from, to],
        roadside,
        ({ w, lift, turn, one }) => {
          const steep = (s: number) => (s > from && s < to ? slope : 0)
          const edges = [0, ...[from, to].map((s) => s - span.from).filter((x) => x > 0 && x < w), w]
          // Alternate headers stand out under a plain course, which is flush with them.
          const n = Math.round(w / (short + gap)),
            pitch = w / n
          const dentil = (x: number) => top(span.from + x) - 0.243 + course / 2
          const plain = (x: number) => top(span.from + x) - 0.243 + course * 1.5
          for (let i = 0; i < n; i++) {
            const [l, r] = [i * pitch + gap / 2, (i + 1) * pitch - gap / 2],
              x = (l + r) / 2
            one(l, r, dentil, i % 2 ? proud : deep / 2, i % 2 ? 1 : 0.62)
            if (i % 2)
              k.box(
                x,
                dentil(x) + lift(x),
                proud - 0.023,
                r - l,
                brick,
                0.04,
                'matte:#6f695d',
                0,
                0,
                turn + steep(span.from + x)
              )
          }
          for (let l = 0; l < w; l += long + gap) one(l, l + long, plain, proud, 0.86)
          for (let i = 1; i < edges.length; i++) {
            const [l, r] = [edges[i - 1], edges[i]],
              pieces = Math.max(1, Math.round((r - l) / 0.95))
            for (let j = 0; j < pieces; j++) {
              const part = (r - l) / pieces,
                x = l + (j + 0.5) * part,
                fall = steep(span.from + x)
              // Pieces at a bend reach into each other.
              const bend = [j === 0 && l === 0, j === pieces - 1 && r === w].map((x) => (x ? lap : 0))
              const put = (y: number, h: number, z: number, d: number, tint: string, less = 0) =>
                k.box(
                  x + (bend[1] - bend[0]) / 2,
                  top(span.from + x) + y + lift(x),
                  z,
                  part / Math.cos(fall) + (fall ? 0.04 : 0.006) - less + bend[0] + bend[1],
                  h,
                  d,
                  tint,
                  0,
                  0,
                  turn + fall
                )
              put(-0.127, 0.077, proud / 2 - 0.045, proud + 0.08, joint)
              // The sawn front, and a weathered top set in from both edges.
              put(-0.05, 0.085, 0, deep + 0.17, 'portland:' + ['#82827e', '#8c8b86', '#797975'][j % 3], 0.012)
              put(-0.004, 0.026, 0, deep + 0.05, 'portland:#98968e', 0.012)
            }
          }
        }
      )
    const last = gardenWall.length - 1
    end(k, gardenWall[0], gardenWall[1], deep, high - 0.05)
    end(k, gardenWall[last], gardenWall[last - 1], deep, low - 0.05)
  })
}

/** Darker old bricks without a coping, as seen from the lawn on 16 October 2021. */
export function paintYardWall(k: Kit) {
  if (k.scope === 'building') return
  absolute(k, () => {
    for (const span of spans(yardWall))
      stretch(
        k,
        span,
        0.3,
        () => yardTop - 0.07,
        [],
        yard,
        ({ w, lift, turn, one }) => {
          // Bricks on end make the top.
          for (let l = 0; l < w; l += short + gap) one(l, l + short, () => yardTop - 0.07 + course / 2)
          const pieces = Math.round(w / 0.9)
          for (let i = 0; i < pieces; i++) {
            const x = ((i + 0.5) * w) / pieces
            k.box(
              x,
              yardTop + lift(x) - 0.012,
              0,
              w / pieces,
              0.03,
              0.295,
              painted(['#8d8474', '#9b8672', '#847d70'][i % 3]),
              0,
              0,
              turn
            )
          }
        }
      )
  })
}
