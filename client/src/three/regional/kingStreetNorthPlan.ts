import type { Vec2 } from '../../geo'
import type { Floor } from './placeFloors'
import { frameOf, solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// North side of King Street from Cromwell Court to the former St Radegund.
// Walkers, routes and the painters all read these figures.

/** Shops at 91 to 101 King Street, the south range of Cromwell Court. */
export const shopsId = 'w172317135'
export const courtId = 'r2298535'
/** The street front from the west, and the wall behind the shops. */
export const shopFront: [Vec2, Vec2] = [
  [516.1, -375.5],
  [556.6, -376.8],
]
export const shopBack: [Vec2, Vec2] = [
  [516.5, -380.4],
  [556.8, -381.2],
]
/** Twelve bays between thirteen brick piers. The shop windows stand back behind them. */
export const arcade = { bays: 12, pier: 0.46, deep: 1.25, head: 2.8 }
const shopAt = frameOf(...shopFront),
  shopLong = Math.hypot(shopFront[1][0] - shopFront[0][0], shopFront[1][1] - shopFront[0][1])
/** Middle of each pier along the front. */
export const piers = Array.from(
  { length: arcade.bays + 1 },
  (_, i) => -shopLong / 2 + arcade.pier / 2 + ((shopLong - arcade.pier) * i) / arcade.bays
)
export const shopsRing: Vec2[] = [
  shopAt(-shopLong / 2, -arcade.deep),
  shopAt(shopLong / 2, -arcade.deep),
  shopBack[1],
  shopBack[0],
]
/** The mapped outline of the court covers the shops too. */
export const courtRing = (ring: Vec2[]): Vec2[] => {
  const i = ring.findIndex(([x, z]) => Math.hypot(x - shopFront[0][0], z - shopFront[0][1]) < 0.3)
  if (i < 0) return ring
  const rest = ring.slice(0, i),
    // Leaves out the front and the short east end of the shops.
    after = ring.slice(i + 2)
  return [...rest, shopBack[0], ...after]
}
/** Low wall beside the ramp at the east end, in Belmont Place. */
export const rampWall: [Vec2, Vec2] = [
  [558.85, -379.6],
  [559, -384.6],
]
export const rampHigh = 1.15

/** Nos 105 to 115. The door of No. 111 stands back between slanting walls. */
export const rowId = 'w136342053'
/** Where the walls of No. 105 meet above the cut corner, and the east end of No. 113. */
export const rowCorner: Vec2 = [563.217, -377.693]
export const rowEnd: Vec2 = [586.2, -384]
export const rowLong = Math.hypot(rowEnd[0] - rowCorner[0], rowEnd[1] - rowCorner[1])
/** Party walls, in metres along the front from that corner. */
export const parties = [0, 5.15, 9.95, 14.6, 19.4, rowLong]
/** The recess of No. 111 from its party wall: left and right edge, the door, and its depth. */
export const niche = { l: 3.25, r: 4.7, doorL: 3.74, doorR: 4.6, deep: 0.72 }
export const rowRing = (ring: Vec2[]): Vec2[] => {
  const i = ring.findIndex(([x, z]) => Math.hypot(x - rowEnd[0], z - rowEnd[1]) < 0.3)
  if (i < 0) return ring
  const at = frameOf(rowCorner, rowEnd),
    u = parties[3] - rowLong / 2,
    { l, r, doorL, doorR, deep } = niche
  return [
    ...ring.slice(0, i),
    at(u + l, 0),
    at(u + doorL, -deep),
    at(u + doorR, -deep),
    at(u + r, 0),
    ...ring.slice(i),
  ]
}

/** King Street Almshouses. The walls stand behind a railing on the mapped line. */
export const homesId = 'w136342051'
export const homesFront: [Vec2, Vec2] = [
  [593.1, -386.1],
  [624.1, -399.1],
]
export const homesBack: [Vec2, Vec2] = [
  [590.6, -394.7],
  [620.6, -407.4],
]
const homesAt = frameOf(...homesFront)
export const homesLong = Math.hypot(31, 13)
/** Depth of the strip behind the railing. */
export const strip = 1.05
export const porches = [-1, 0, 1].map((i) => (homesLong * i) / 3)
/** Half the width of the path, of the arch and of the lobby, with the depth of the lobby behind the wall. */
export const porch = { path: 0.74, arch: 0.58, lobby: 0.86, deep: 1.05, thick: 0.36 }
/** Absolute level of the tiled floors, 0.3 m over the pavement. */
export const porchLevel = 3.3
export const treads = 2,
  tread = 0.3
export const homesRing: Vec2[] = [
  homesAt(-homesLong / 2, -strip),
  ...porches.flatMap((u): Vec2[] => [
    homesAt(u - porch.arch, -strip),
    homesAt(u - porch.arch, -strip - porch.deep),
    homesAt(u + porch.arch, -strip - porch.deep),
    homesAt(u + porch.arch, -strip),
  ]),
  homesAt(homesLong / 2, -strip),
  homesBack[1],
  homesBack[0],
]
export const porchFloors: Floor[] = porches.flatMap((u, i) => {
  const at = (s: number, v: number, y: number): [number, number, number] => {
    const [x, z] = homesAt(u + s * porch.path, v)
    return [x, y, z]
  }
  const piece = (front: number, back: number, low: number): Floor => ({
    way: 'king-street-porch-' + i,
    corners: [at(-1, front, low), at(1, front, low), at(1, back, porchLevel), at(-1, back, porchLevel)],
    rails: 0,
  })
  const top = -tread * (treads - 1)
  return [piece(tread / 2, top, porchLevel - 0.3), piece(top, -strip - porch.deep + 0.02, porchLevel)]
})
/** Lengths of the railing with a return to the wall beside each path. */
export const rails: Vec2[][] = [
  [-homesLong / 2 + 0.04, porches[0] - porch.path],
  [porches[0] + porch.path, porches[1] - porch.path],
  [porches[1] + porch.path, porches[2] - porch.path],
  [porches[2] + porch.path, homesLong / 2 - 0.04],
].map(([a, b], i) => [
  ...(i ? [[a, -strip] as Vec2] : []),
  [a, -0.12],
  [b, -0.12],
  ...(i < 3 ? [[b, -strip] as Vec2] : []),
])
export const railHigh = 0.9

/** The former St Radegund, with the lean-to that closes the corner beside it. */
export const pubId = 'w172320765'
export const pubFront: [Vec2, Vec2] = [
  [624.1, -399.1],
  [630.6, -402.5],
]
export const leanTo: Vec2 = [634.45, -404.72]
export const pubRing = (ring: Vec2[]): Vec2[] => {
  const i = ring.findIndex(([x, z]) => Math.hypot(x - pubFront[1][0], z - pubFront[1][1]) < 0.3)
  // The lean-to fills the notch of the map between the front and the next house.
  return i < 0 ? ring : [...ring.slice(0, i + 1), leanTo, ...ring.slice(i + 2)]
}

const place = (at: Frame, points: Vec2[]) => points.map(([u, v]) => at(u, v))
export const kingStreetNorthEdges: Solid[] = [
  ...piers.map((u, i) =>
    solidPost('cromwell-pier-' + i, shopAt(u, -arcade.pier / 2), arcade.pier, 2.8, Math.atan2(1.3, 40.5))
  ),
  ...solidLine('cromwell-ramp', rampWall, 0.24, rampHigh),
  ...rails.flatMap((line, i) => solidLine('almshouse-rail-' + i, place(homesAt, line), 0.22, railHigh)),
]
export const kingStreetNorthRings = (points: (id: string) => Vec2[]): [string, Vec2[]][] => [
  [shopsId, shopsRing],
  [courtId, courtRing(points(courtId))],
  [rowId, rowRing(points(rowId))],
  [homesId, homesRing],
  [pubId, pubRing(points(pubId))],
]
/** The first floor over the arcade. */
export const arcadeCeiling: Vec2[] = [
  shopAt(-shopLong / 2, 0),
  shopAt(shopLong / 2, 0),
  shopAt(shopLong / 2, -arcade.deep),
  shopAt(-shopLong / 2, -arcade.deep),
]
