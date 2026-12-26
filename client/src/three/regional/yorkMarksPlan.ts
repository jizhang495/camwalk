import type { Vec2 } from '../../geo'
import { solidLine, solidQuad, type Solid } from './solidSpans'

// Positions for the larger buildings between York Terrace and York Street: the flats at 46 to
// 88 York Terrace, the terrace at 33 to 39b Abbey Walk, the funeral home at 26 Abbey Walk and
// York Street Medical Practice. Painters, collision and tests read the same figures.
//
// The survey flown on 11 December 2019 has every one of them 2.2 to 2.6 m further east than the
// map. The road in Abbey Walk is mapped only 2 m from the fronts, so the fronts there stand back.
type Point = (u: number, d: number) => Vec2
/** Metres along a front from its left end as seen from outside, and metres behind it. */
export function behind(a: Vec2, b: Vec2): Point {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return (u, d) => [a[0] + u * x + d * z, a[1] + u * z - d * x]
}
const quad = (id: string, at: Point, [u, U]: Vec2, [d, D]: Vec2, height: number): Solid =>
  solidQuad(id, [at(u, d), at(U, d), at(U, D), at(u, D)], height)

/** 33 to 39b Abbey Walk: nine homes of one width from the north. The outline of 39 and 39a does not end at a party wall. */
export const rosaFront: [Vec2, Vec2] = (() => {
  const at = behind([1552.2, -216.6], [1564, -179.4])
  return [at(0, 2), at(39.03, 2)]
})()
export const rosa = {
  home: 39.03 / 9,
  deep: 7.4,
  /** Homes that each outline paints. */
  parts: { w48204805: [0, 7], w134531013: [7, 8], w134531012: [8, 9] } as Record<string, Vec2>,
  /** Rooms behind: from and to along the row, how far back, and the height of the two storeys. */
  wings: {
    w48204805: [
      [0.02, 2.6, 12.6],
      [6.7, 10.9, 11],
      [15.2, 19.6, 11],
      [23.9, 28, 12],
    ],
    w134531013: [],
    w134531012: [],
  } as Record<string, [from: number, to: number, back: number][]>,
  /** The three homes in the south reach further back under one slope. */
  south: 9.2,
}
export const rosaPoint = behind(...rosaFront)

/** Flats: the range along the car park, with a drive under it, and the range at its south end. */
export const flats = {
  level: 7.5,
  front: behind([1603.3, -122], [1611, -97.4]),
  long: 25.78,
  deep: 12.5,
  drive: [18.85, 22.65] as Vec2,
  soffit: 2.35,
  /** South wall of the main roof, and depth of the lower link beyond it. */
  gable: 23.4,
  link: 5.8,
  towers: [
    [4.65, 7.85],
    [15.65, 18.85],
  ] as Vec2[],
  out: 1.3,
  door: 1.1,
  stair: { half: 0.78, landing: 1, run: 1.95 },
  south: behind([1616.6, -99], [1599.5, -93.7]),
  corner: 5.83,
  tower: [10.7, 13.9] as Vec2,
  wide: 17.9,
}
const { front, drive, deep, long, gable, link, out, stair } = flats
const steps = flats.towers.map(
  ([a, b], i): Solid =>
    quad(
      'york-flats-stair-' + i,
      front,
      [(a + b) / 2 - stair.half - 0.22, (a + b) / 2 + stair.half + 0.22],
      [-out - stair.landing - stair.run, -out],
      1.25
    )
)
/** Landing before the door of the south range, with steps down both ways along the front. */
export const southStair = { x: 12.3, half: 0.75, reach: 2.75, out: [1.3, 2.55] as Vec2 }
/** Railings round the sunken windows at the north-west corner. */
export const areaRail: Vec2[] = [
  [15.35, -1.55],
  [19.4, -1.55],
  [19.9, 11.4],
].map(([u, d]) => flats.south(u, d))
export const flatsRing: Vec2[] = [front(0, 0), front(drive[0], 0), front(drive[0], deep), front(0, deep)]

/** 26 Abbey Walk. Its west side stands back like its neighbour's, and its street range runs on to 28. */
export const funeralRing: Vec2[] = [
  [1553.3, -219.3],
  [1578.4, -227],
  [1575.8, -235],
  [1568, -232.6],
  [1565.6, -239.8],
  [1570.55, -241.35],
  [1569.05, -247.05],
  [1563.7, -245.4],
  [1550.6, -241.4],
  [1549.6, -239],
  [1549, -236.7],
  [1548.9, -233],
]

/** York Street Medical Practice from the north end of its west side. */
export const surgery = {
  at: behind([1571.8, -345.5], [1578.7, -326.4]),
  step: 20.3,
  long: 46.85,
  deep: 21.75,
  /** Eaves of the verandah, its posts, and the wall behind it. */
  eave: 7.75,
  posts: 8.15,
  wall: 9.7,
  store: { from: 44.2, eave: 6.2, wall: 6.75 },
  doors: [25.2, 40.2],
}
export const surgeryPosts = [21.6, 24, 27.6, 31.2, 34.8, 38.6, 41.8]
const S = surgery
export const surgeryRing: Vec2[] = (
  [
    [0, 0],
    [S.step, 0],
    [S.step, S.wall],
    [S.store.from, S.wall],
    [S.store.from, S.store.wall],
    [S.long, S.store.wall],
    [S.long, S.deep],
    [0, S.deep],
  ] as Vec2[]
).map(([u, d]) => S.at(u, d))
/** Shrubs before the verandah: along, behind the line of the west side, and size. Seen in 2016. */
export const surgeryShrubs: [u: number, d: number, size: number, tint: string][] = [
  [27.6, 6.1, 1.4, '#4f6e37'],
  [28.9, 5.4, 1.7, '#5c7a3c'],
  [30, 6.4, 1.5, '#8f9a3c'],
  [31.3, 5.5, 1.8, '#4f6e37'],
  [32.5, 6.4, 1.6, '#a3a443'],
  [33.8, 5.5, 1.8, '#5c7a3c'],
  [35, 6.4, 1.6, '#4f6e37'],
  [36.3, 5.5, 1.7, '#a3a443'],
  [37.6, 6.2, 1.5, '#55743c'],
  [42.5, 5.7, 1.6, '#a3a443'],
  [43.8, 4.9, 1.7, '#5c7a3c'],
  [45.1, 5.1, 1.6, '#8f9a3c'],
  [46.4, 4.8, 1.5, '#4f6e37'],
]

/** Walking outlines that follow the walls as they are drawn. */
export const yorkMarksRings: [string, Vec2[]][] = [
  ['w48204810', flatsRing],
  ['w48204812', funeralRing],
  ['w48204295', surgeryRing],
  ...Object.entries(rosa.parts).map(([id, [a, b]]): [string, Vec2[]] => {
    const [l, r] = [a * rosa.home, b * rosa.home],
      line: Vec2[] = [
        [l, 0],
        [r, 0],
      ]
    // From the south end of the back to its north end.
    if (id === 'w48204805') {
      const wings = rosa.wings[id].slice().reverse()
      line.push([r, rosa.south], [28, rosa.south])
      wings.forEach(([from, to, back], i) => {
        if (i) line.push([to, rosa.deep])
        line.push([to, back], [from, back])
        if (from > 0.1) line.push([from, rosa.deep])
        else line.push([0, back])
      })
    } else line.push([r, rosa.south], [l, rosa.south])
    return [id, line.map(([u, d]) => rosaPoint(u, d))]
  }),
]

export const yorkMarksSolids: Solid[] = [
  // The end of the range south of the drive, and the towers with their steps.
  quad('york-flats-south', front, [drive[1], long], [0, link], 8),
  quad('york-flats-end', front, [drive[1], gable], [link, deep], 8),
  ...flats.towers.map((t, i) => quad('york-flats-tower-' + i, front, t, [-out, 0], 6)),
  ...steps,
  quad('york-flats-pier', front, [11.63, 11.87], [-1.16, 0], 4),
  quad('york-flats-tower-2', flats.south, flats.tower, [-out, 0], 6),
  quad(
    'york-flats-stair-2',
    flats.south,
    [southStair.x - southStair.reach, southStair.x + southStair.reach],
    [-southStair.out[1], -southStair.out[0]],
    1.25
  ),
  ...solidLine('york-flats-rail', areaRail, 0.08, 1),
  ...surgeryPosts.map((u, i) =>
    quad('york-surgery-post-' + i, S.at, [u - 0.07, u + 0.07], [S.posts - 0.07, S.posts + 0.07], 2.4)
  ),
  ...surgeryShrubs.map(([u, d, size], i) =>
    quad(
      'york-surgery-shrub-' + i,
      S.at,
      [u - 0.36 * size, u + 0.36 * size],
      [d - 0.36 * size, d + 0.36 * size],
      size
    )
  ),
]
