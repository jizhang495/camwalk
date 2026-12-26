import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'
import { frameAt, frameOf, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// Plans of the cloister and of the low boundary wall at Jesus College, for
// their painters and for the people who walk there. Nothing here draws. The
// Royal Commission gives a court of 16.3 by 19.4 m with walks 2.6 m wide.
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
/** Inner corners of the cloister, on the side of the lawn: south-west, south-east, north-east, north-west. */
export const cloister: [Vec2, Vec2, Vec2, Vec2] = [
  [428.5, -565],
  [444.76, -564.72],
  [445.14, -584.28],
  [428.92, -584.62],
]
export const arcade = {
  /** Thickness of the wall that carries the arches. */
  thick: 0.55,
  /** Half the clear width of an arch, its springing and the rise of the head. */
  half: 1.05,
  spring: 2,
  rise: 0.8,
  /** Top of the brickwork under the lead gutter. */
  top: 3.24,
}
/** A chain hangs across every arch: its lowest point above the walk, how much
 * higher its ends are, and how far it hangs behind the face towards the lawn. */
export const archChain = { low: 0.72, sag: 0.2, in: 0.24 }
/** Corners where the back walls of the walks meet, in the order of the inner ones. */
export const behind: [Vec2, Vec2, Vec2, Vec2] = [
  [424.52, -561.4],
  [448, -560.9],
  [448.4, -588],
  [425.1, -588.6],
]
/** The four walls as seen from the lawn, left to right, with their arches. */
export const walks = {
  west: { a: cloister[0], b: cloister[3], arches: 5 },
  north: { a: cloister[3], b: cloister[2], arches: 4 },
  east: { a: cloister[2], b: cloister[1], arches: 5 },
  south: { a: cloister[1], b: cloister[0], arches: 4 },
} as const
/** Railings in the east walk before the entrance to the chapter house: the wall
 * behind them from end to end, and how far they stand in front of it. */
export const chapterHouse = { a: [448.4, -583.4] as Vec2, b: [448.3, -577.1] as Vec2, out: 0.62 }
export const archAt = (w: number, arches: number, i: number) => (w * (i + 0.5)) / arches

/** Solid parts of one arcade: a pier at each end and between two arches, and the chains between them. */
function piers(name: string, { a, b, arches }: { a: Vec2; b: Vec2; arches: number }): Solid[] {
  const at = frameOf(a, b),
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const chains = Array.from({ length: arches }, (_, i) =>
    solidBox(
      `cloister-${name}-chain-${i}`,
      at,
      archAt(w, arches, i) - w / 2,
      -archChain.in,
      2 * arcade.half,
      0.05,
      archChain.low + archChain.sag
    )
  )
  const solid = Array.from({ length: arches + 1 }, (_, i) => {
    // The end piers turn the corner behind the next wall.
    const l = i ? archAt(w, arches, i - 1) + arcade.half : -arcade.thick,
      r = i < arches ? archAt(w, arches, i) - arcade.half : w + arcade.thick
    return solidBox(
      `cloister-${name}-${i}`,
      at,
      (l + r) / 2 - w / 2,
      -arcade.thick / 2,
      r - l,
      arcade.thick,
      3.9
    )
  })
  return [...solid, ...chains]
}

/** The low wall between Outer Court and the Orchard. It starts at the gate over
 * the path to the west and stops at the north range. */
export const orchardWall: [Vec2, Vec2] = [
  [375.42, -575.75],
  [378.35, -613.2],
]
/** Middles of the two gate piers, then the size of a pier and of an open leaf. */
export const orchardGate = {
  piers: [orchardWall[0], [375.25, -573.05]] as [Vec2, Vec2],
  size: 0.52,
  leaf: 1.02,
}
export const orchardHeight = { brick: 0.82, rail: 1.5, depth: 0.36 }
/** The leaves stand open into the Orchard, square to the wall. */
export const openLeaves: [Vec2, Vec2][] = orchardGate.piers.map(([x, z], i) => {
  const at = z + (i ? 1 : -1) * -0.18,
    from = x - orchardGate.size / 2
  return [
    [from, at],
    [from - orchardGate.leaf, at + 0.1],
  ]
})
/** Clipped yews at the two ends of the border along the wall: place, width and height. */
export const yews: [Vec2, number, number][] = [
  [[376.62, -578.1], 1.15, 3],
  [[378.95, -608.6], 1.15, 3.2],
]

/** Flowers in front of that wall, in metres along it. The tall rows stand between two distances from its middle. */
export const flowerBed = { from: 3.4, to: 32, tall: [0.24, 0.62] as Vec2 }
/** Both ends of a line beside the wall at this distance from it, on the side of the court. */
export function bedLine(out: number): [Vec2, Vec2] {
  const [a, b] = orchardWall,
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  const at = (t: number): Vec2 => [a[0] + u * t - v * out, a[1] + v * t + u * out]
  return [at(flowerBed.from), at(flowerBed.to)]
}

/** Canted bay of the Master’s Lodge, in metres along its front from the tower. */
export const lodgeBay = { left: 1.4, right: 6.3, out: 0.95 }
const lodgeFront: [Vec2, Vec2] = [
  [406.8, -561.4],
  [414.7, -560.4],
]

/** Low shrubs between the windows of the north range: place along the map X, radius and height. */
export const northShrubs = [
  [383.6, 0.45, 1.1],
  [402.3, 0.5, 1.2],
  [405.2, 0.62, 1.7],
  [413.6, 0.42, 1],
].map(([x, r, h]) => ({ at: [x, -613.2 + ((x - 382.2) * 4.9) / 38.1 + r + 0.1] as Vec2, r, h }))

export const jesusSolids: Solid[] = [
  ...Object.entries(walks).flatMap(([name, w]) => piers(name, w)),
  ...solidLine('orchard-wall', orchardWall, orchardHeight.depth, orchardHeight.rail),
  ...solidLine(
    'orchard-flowers',
    bedLine((flowerBed.tall[0] + flowerBed.tall[1]) / 2),
    flowerBed.tall[1] - flowerBed.tall[0],
    1.1
  ),
  ...orchardGate.piers.map((p, i) => solidPost('orchard-pier-' + i, p, orchardGate.size, 2.4)),
  ...openLeaves.map((l, i) => ({ ...boundarySpan(...l, 0.08), id: 'orchard-leaf-' + i, height: 1.9 })),
  ...yews.map(([p, w, h], i) => solidPost('yew-' + i, p, w * 0.8, h)),
  ...northShrubs.map(({ at, r, h }, i) => solidPost('north-shrub-' + i, at, r * 1.5, h)),
  (() => {
    const { a, b, out } = chapterHouse,
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    return solidBox('chapter-rail', frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0])), w / 2, out, w, 0.06, 1.1)
  })(),
  {
    ...boundarySpan(
      ...([lodgeBay.left + 0.5, lodgeBay.right - 0.5].map((t) =>
        frameOf(...lodgeFront)(t - 3.98, lodgeBay.out / 2)
      ) as [Vec2, Vec2]),
      lodgeBay.out
    ),
    id: 'lodge-bay',
    height: 7,
  },
].map((s) => ({ ...s, id: 'jesus-' + s.id }))
