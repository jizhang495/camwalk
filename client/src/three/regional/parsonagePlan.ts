import type { Vec2 } from '../../geo'
import { on, type Site } from './napierPlan'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plans of the houses on Parsonage Street, the end of North Terrace, Brunswick Cottages and
// Midsummer Place. Each runs along its front (u, from the left as seen by a visitor) and into
// the plot (v). Outlines follow the map, and heights and roof lines the Environment Agency 1 m
// survey of 11 December 2019.
export const terrace: Site = { id: 'w171887757', left: [964.3, -587.9], right: [978.9, -541.8] },
  south: Site = { id: 'w171887764', left: [986.2, -518.5], right: [999.2, -474.9] },
  brewery: Site = { id: 'w171887759', left: [989.5, -526.9], right: [991.4, -520.4] },
  vicarage: Site = { id: 'w171900552', left: [968.7, -511.1], right: [965.7, -521.3] },
  twentyThree: Site = { id: 'w172149248', left: [971.4, -528.1], right: [969.3, -534.5] },
  twentyFive: Site = { id: 'w171900556', left: [969.3, -534.5], right: [967.1, -541.1] },
  row: Site = { id: 'w171900579', left: [971.2, -543.5], right: [967, -556.8] },
  thirtyThree: Site = { id: 'w171900578', left: [964.3, -556.6], right: [962.9, -561.4] },
  thirtyFive: Site = { id: 'w171900553', left: [960, -560.6], right: [958.4, -566.3] },
  nineteen: Site = { id: 'w158060963', left: [956.8, -591.4], right: [948.9, -589.6] },
  eighteen: Site = { id: 'w158060961', left: [948.9, -589.6], right: [943.8, -588.4] },
  cottages: Site = { id: 'w158060964', left: [1025.8, -588.7], right: [998.2, -581.3] },
  limes: Site = { id: 'w171887766', left: [1034.1, -590.9], right: [1026.5, -588.7] },
  four: Site = { id: 'w485472602', left: [1043.7, -552.3], right: [1041.5, -559.8] },
  three: Site = { id: 'w485472603', left: [1041.5, -559.8], right: [1039.5, -567.2] },
  two: Site = { id: 'w485472604', left: [1046.5, -596.2], right: [1039, -594.1] }
export const long = ({ left, right }: Site) => Math.hypot(right[0] - left[0], right[1] - left[1])

/** Party lines between the five pairs of 22 to 42 Parsonage Street, from No. 42 at the north end. */
export const pairs = [1, 10, 19.65, 29.8, 39.55, 48.36],
  deep = 7.5
/** Rear wings of the terrace: from, to and how far back. */
export const wings: [from: number, to: number, back: number][] = [
  [1.6, 9.66, 15],
  [10.77, 18, 13.8],
  [20.73, 26.6, 13.5],
  [31.12, 37.2, 14.8],
  [40.39, 46.85, 12.55],
]
/** The room of 2012 at the north end stands before the map's outline, with the wall of its yard. */
export const glazed = { out: -1.2, deep: 6.8, eaves: [5.05, 4.6] as Vec2, ridge: 7, at: 3.3, set: 0.7 },
  yard: Vec2[] = [[-1.2, 6.8], [0.5, 15.1], [1.6, 15.02]] // prettier-ignore

/** Area rails before No. 8 and the steps, hood and rails of No. 6, on the plan of 6 to 16. */
export const six = { door: 32.5, half: 0.62, steps: 3, going: 0.28, landing: 0.45, rise: 0.17, post: 0.72 },
  area = { from: 23.4, to: 26.35, out: 0.85 },
  basement = { from: 29.15, to: 31.72, out: 0.85 },
  evergreen: Vec2 = [28.62, -0.55]
export const sixReach = six.landing + (six.steps - 1) * six.going
/** Garden hedge of the Old Brewery House, on its plan. */
export const breweryHedge: Vec2[] = [[-13.4, -2.4], [-13.4, -4.6], [5.1, -4.6]] // prettier-ignore
export const breweryShrubs: [Vec2, size: number][] = [[[0.6, -1], 1.5], [[4.6, -0.9], 1.1], [[2.6, -3], 1.4], [[-3, -3.2], 1.8], [[-6.4, -3], 2.2], [[-9.8, -3.1], 1.9], [[-12, -2.9], 1.5]] // prettier-ignore
/** Street wall of 21 Parsonage Street, from the pier with its name. */
export const vicarageWall: Vec2[] = [[978.3, -512], [973.6, -527.5], [971.5, -528]] // prettier-ignore
/** Low stub wall by the door of No. 35 and the planting before Nos. 33 and 35. */
export const stub: Vec2[] = [[1.95, 0], [1.95, -1.25]], // prettier-ignore
  beds: { site: Site; u: number; v: number; size: number; tint: string }[] = [
    { site: thirtyThree, u: 0.3, v: -1.3, size: 1.35, tint: '#4f6f3e' },
    { site: thirtyThree, u: 1.75, v: -0.95, size: 1.75, tint: '#7f8f5a' },
    { site: thirtyThree, u: 3.7, v: -0.9, size: 1.45, tint: '#56743f' },
    { site: thirtyThree, u: 5.75, v: 0.4, size: 1.7, tint: '#667f4b' },
  ]
/** Garden walls of 18 and 19 North Terrace, on the plan of No. 19. */
export const terraceGarden: Vec2[] = [[0.12, 0], [0.12, -2.3]], // prettier-ignore
  terraceFront: Vec2[] = [[0.12, -2.3], [13.2, -3.15]] // prettier-ignore

// The gardens of Brunswick Cottages and the houses beside them lie behind a concrete wall along
// the path. The ground of the map has no step here, so the wall is lower than the real one.
const from: Vec2 = [991.5, -591.5],
  along: Vec2 = [0.981, -0.1937]
export const bankAt = (s: number): Vec2 => [from[0] + along[0] * s, from[1] + along[1] * s]
export const bank = {
  /** Levels over the Cam: top of the wall and lawn behind it. */
  top: 4,
  lawn: 3.9,
  /** Ends along the wall: gardens of the cottages, Midsummer Limes and No. 2. */
  ends: [2.5, 35.4, 46, 59.6],
  high: 0.95,
}
export const westWall: Vec2[] = [[978.95, -592.1], bankAt(0), bankAt(bank.ends[0])], // prettier-ignore
  westReturn: Vec2[] = [bankAt(bank.ends[0]), on(cottages, 28.57, 0)],
  eastReturn: Vec2[] = [bankAt(bank.ends[3]), on(two, 0, 0)],
  between: Vec2[] = [[1026.2, -588.65], bankAt(bank.ends[1])], // prettier-ignore
  screen: Vec2[] = [on(limes, 0, 0.3), on(two, 7.79, 0.3)]

const box = (site: Site, id: string, u: Vec2, v: Vec2, high: number) =>
  solidQuad(id, [on(site, u[0], v[0]), on(site, u[1], v[0]), on(site, u[1], v[1]), on(site, u[0], v[1])], high)
const line = (site: Site, id: string, points: Vec2[], depth: number, high: number) =>
  solidLine(id, points.map(([u, v]) => on(site, u, v)), depth, high) // prettier-ignore
const shrub = (id: string, site: Site, [u, v]: Vec2, size: number) => solidPost(id, on(site, u, v), 0.75 * size, size)
const wing = ([u0, u1, v]: [number, number, number], from = deep): Vec2[] => [[u1, from], [u1, v], [u0, v], [u0, from]] // prettier-ignore

const walls: [Site, Vec2[]][] = [
  [
    terrace,
    [
      [glazed.out, 0],
      [pairs[5], 0],
      [pairs[5], deep],
      ...wings.slice(1).reverse().flatMap((w) => wing(w)),
      [wings[0][1], deep],
      [wings[0][1], wings[0][2]],
      yard[2],
      yard[1],
      yard[0],
    ],
  ],
  [south, [[0, 0], [45.5, 0], [45.5, 8], [38, 8], [38, 9.95], [30.75, 9.95], [30.75, 9], [0, 9]]], // prettier-ignore
  [row, [[0, 0], [13.95, 0], [13.95, 8], ...wing([7.2, 12.2, 15.2], 8), ...wing([0, 3.6, 14.5], 8)]], // prettier-ignore
  [four, [[2.4, 0], [7.82, 0], [7.82, 8], [0, 8], [0, 0.6], [2.4, 0.6]]], // prettier-ignore
  [three, [[0, 0], [5.27, 0], [5.27, 0.6], [7.67, 0.6], [7.67, 8], [0, 8]]], // prettier-ignore
]
/** Outlines of the walls as they are drawn. */
export const parsonageRings = walls.map(([site, ring]): [id: string, ring: Vec2[]] => [site.id, ring.map(([u, v]) => on(site, u, v))]) // prettier-ignore
export const parsonageSolids: Solid[] = [
  ...line(south, 'parsonage-area', [[area.from, 0], [area.from, -area.out], [area.to, -area.out], [area.to, 0]], 0.1, 1.05), // prettier-ignore
  ...line(south, 'parsonage-basement', [[basement.from, 0], [basement.from, -basement.out], [basement.to, -basement.out]], 0.1, 1.05), // prettier-ignore
  box(south, 'parsonage-steps', [six.door - six.half - 0.12, six.door + six.half + 0.28], [-sixReach, 0.05], 0.52), // prettier-ignore
  shrub('parsonage-evergreen', south, evergreen, 1.3),
  ...line(brewery, 'parsonage-hedge', breweryHedge, 0.8, 1.2),
  ...breweryShrubs.map(([p, size], i) => shrub('parsonage-brewery-shrub' + i, brewery, p, size)),
  ...solidLine('parsonage-vicarage-wall', vicarageWall, 0.24, 1.8),
  ...line(thirtyFive, 'parsonage-stub', stub, 0.24, 1.2),
  ...beds.map(({ site, u, v, size }, i) => shrub('parsonage-bed' + i, site, [u, v], size)),
  ...line(nineteen, 'north-terrace-wall', terraceGarden, 0.24, 2.4),
  ...line(nineteen, 'north-terrace-garden', terraceFront, 0.24, 1.6),
  ...solidLine('brunswick-west', westWall, 0.3, 2.4),
  ...solidLine('brunswick-wall', [bankAt(bank.ends[0]), bankAt(bank.ends[3])], 0.3, 2.2),
  ...solidLine('brunswick-return', westReturn, 0.25, 1.9),
  ...solidLine('brunswick-east', eastReturn, 0.25, 2),
  ...solidLine('brunswick-screen', screen, 0.16, 2.1),
  ...solidLine('brunswick-gap', [on(cottages, 0, 0.3), on(limes, 7.91, 0.3)], 0.16, 2),
]
