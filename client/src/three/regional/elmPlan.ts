import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { ruler, type Corners, type ParkedCar } from './laidStreet'
import { frameAt, type Frame } from './solidSpans'

// Elm Street with the front gardens of 1 to 8, the walls of the yards behind Orchard
// Street and the footpath which carries on as Orchard Street beside Orchard Court. Seen in:
//   https://www.geograph.org.uk/photo/5868825 (10 August 2018), gardens, fences and yew
//   https://www.geograph.org.uk/photo/710706 (22 February 2008), piers, paling and gravel
//   https://www.geograph.org.uk/photo/710715 (22 February 2008), corner wall under the yew
//   https://www.geograph.org.uk/photo/7573431 (21 August 2023), gabled wall of the yards
//   https://www.geograph.org.uk/photo/6606538 (17 September 2020), the footpath
//   https://www.geograph.org.uk/photo/5513925 (27 August 2017), its west end
// Lengths and depths are estimates that fit the map. Figures only, no drawing.
export const elm = ruler([
  [633.4, -247.6],
  [708.4, -212.6],
  [718, -207.3],
  [726.5, -201.5],
  [802.6, -144.7],
  [827.9, -126.4],
])
export const path = ruler([
  [747.1, -161.4],
  [764.7, -149.5],
  [823, -116.9],
])
export const terrace: Vec2[] = [
  [804.7, -156.7],
  [809.9, -165.9],
  [793.7, -174.9],
  [791.7, -171.5],
  [789.2, -172.9],
  [791.6, -177.1],
  [783.3, -181.8],
  [777.7, -171.8],
]
/** Frame of the front of 1 to 8: metres from No. 8 in the west, then metres out. */
export const front: Frame = frameAt(terrace[7], yawOf(terrace[7], terrace[0]))
export const plot = 30.94 / 8
/** Back of the footway in the frame of the terrace. The street runs away from it to the east. */
export const edgeOut = (u: number) => {
  const [a, b] = [front(0, 0), front(30.94, 0)]
  const gap = ([x, z]: Vec2) => (x - 726.5) * 0.5982 - (z + 201.5) * 0.8014
  const [p, q] = [-gap(a), -gap(b)].map(Math.abs)
  return p + ((q - p) * u) / 30.94 - 3.3
}
/** Each pair of gardens: a fence between brick piers, then an open gravel stand. */
export const pairs = [0, 1, 2, 3].map((i) => {
  const l = i * 2 * plot + 0.15,
    r = (i + 1) * 2 * plot - 0.15
  return { l, r, gate: l + (i % 2 ? 2.5 : 3) }
})
export const paling = { high: 0.95, pier: 1.12 }
export const fences: [string, Vec2[]][] = pairs.flatMap(({ l, gate }, i): [string, Vec2[]][] => [
  ['paling-' + i, [front(l, edgeOut(l) - 0.15), front(gate, edgeOut(gate) - 0.15)]],
  ['side-' + i, [front(l, 1.3), front(l, edgeOut(l) - 0.15)]],
])
fences.push(['side-4', [front(30.75, 1.2), front(30.75, edgeOut(30.75) - 0.15)]])
export const piers: Vec2[] = pairs.flatMap(({ l, gate }) => [
  front(l, edgeOut(l) - 0.15),
  front(gate, edgeOut(gate) - 0.15),
])
const carAt = (u: number, back: number, paint: number, turned = 0): ParkedCar => ({
  at: front(u, edgeOut(u) - back),
  yaw: yawOf(terrace[7], terrace[0]) + turned,
  paint,
})
export const cars: ParkedCar[] = [carAt(13.1, 1.6, 2), carAt(28.2, 1.7, 5, Math.PI)]
/** Wheeled bins behind the paling. */
export const bins = (
  [
    [9.1, 1, 0],
    [9.75, 0, 0],
    [16.4, 1, 1],
    [17.1, 2, 0],
    [24.9, 1, 0],
  ] as const
).map(([u, kind, row]) => ({
  at: front(u, edgeOut(u) - 0.65 - 0.1 * row),
  yaw: yawOf(terrace[7], terrace[0]),
  kind,
}))
/** Shrubs of the front gardens: metres along the terrace, metres out, height, width and kind of leaf. */
export type Leaf = 'laurel' | 'light' | 'ivy' | 'silver'
export const gardenShrubs: [u: number, out: number, high: number, wide: number, leaf: Leaf][] = [
  [2.7, 1.6, 1.5, 1.5, 'laurel'],
  [5.9, 0.5, 2.1, 1, 'light'],
  [7.4, 0.7, 1.3, 1.1, 'silver'],
  [9.6, 4.1, 1.7, 1.6, 'light'],
  [10.1, 2.4, 1.1, 1.2, 'ivy'],
  [14.9, 1, 2.4, 1.3, 'laurel'],
  [16.7, 4.7, 1.6, 1.5, 'light'],
  [17.9, 3, 0.9, 1, 'silver'],
  [19.1, 0.6, 1.4, 0.9, 'ivy'],
  [22.8, 1.1, 1.8, 1.2, 'laurel'],
  [24.6, 5.2, 1.5, 1.5, 'silver'],
  [25.6, 3.4, 1, 1.1, 'light'],
  [30.2, 5.6, 1.2, 0.9, 'ivy'],
]
/** The clipped yew of 9 Jesus Terrace behind the corner wall. */
export const yew = { at: [774.6, -171.2] as Vec2, wide: 4.5, high: 6.1 }
export const cornerWall: Vec2[] = [
  [762.35, -178.2],
  [774.2, -169.35],
  [776.7, -171.2],
]
/** Wall along the south side of Elm Street, behind the narrow footway. */
export const yardWall = {
  out: 3.15,
  high: 2.1,
  deep: 0.24,
  from: 28,
  to: 136.2,
}
export const yardLine = (): Vec2[] => {
  const s = [28, 56, 83, 94, 103, 136.2]
  return s.map((v) => elm.at(v, yardWall.out))
}
/** Ends of the outhouses that rise from it as small gables, by metres along the street. */
export const gablets = [34, 42.4, 51, 59.4, 67.8, 76.2, 88, 98, 106.6, 114.8, 123]
/** The outhouse of No. 13 at the corner of Clarendon Street, in metres along the street. */
export const outhouse = { l: 131, r: 135.9, deep: 3.1, low: 2.35, high: 3.7 }

/** Buff wall along the south side of the footpath, open at the gate of 16a. */
export const pathWall = {
  high: 2.05,
  deep: 0.24,
  lines: [
    [path.at(4.45, 1.15), path.at(12.2, 1.2)],
    [path.at(13.4, 1.2), path.at(21, 1.2), path.at(40, 1.2), path.at(72, 1.25)],
    // The return along Clarendon Street to the corner of the next house.
    [path.at(4.45, 1.15), [745.6, -149.5]],
  ] as Vec2[][],
  gate: [path.at(12.2, 1.2), path.at(13.4, 1.2)] as [Vec2, Vec2],
}
export const bollards: Vec2[] = [-1.15, 0.15, 1.3].map((d) => path.at(5, d))
export const pathLamps: Vec2[] = [path.at(4.05, 0.75), path.at(49, 0.98)]
/** Cast-iron vent pipe of the sewer, beside Orchard Court. */
export const stinkpipe: Vec2 = path.at(31.5, -1.35)

export const court: Vec2[] = [
  [802.9, -130.2],
  [806.8, -136.3],
  [768.2, -160.4],
  [764.2, -153.9],
]
/** South front of Orchard Court from its west end. */
export const courtFront: Frame = frameAt(court[3], yawOf(court[3], court[0]))
/** Small railed yard before the two western doors. */
export const courtYard = { l: 0.4, r: 9.4, out: 1.25, high: 1.1 }
/** Beds of hollyhocks and ivy at the foot of the south wall. */
export const courtBeds: [l: number, r: number, out: number][] = [
  [10.2, 16.2, 0.5],
  [18.2, 23.4, 0.45],
  [25.6, 30.6, 0.42],
]
export const box = (at: Frame, l: number, r: number, near: number, far: number): Corners => [
  at(l, near),
  at(r, near),
  at(r, far),
  at(l, far),
]
/** Yards and stands of Orchard Court towards Elm Street, from its east end. */
export const northFrame: Frame = frameAt(court[1], yawOf(court[1], court[2]))
export const northWalls: Vec2[][] = [
  [northFrame(7.8, 0.1), northFrame(7.8, 2)],
  [northFrame(15.2, 0.1), northFrame(15.2, 2.5)],
  [northFrame(22.8, 0.1), northFrame(22.8, 3.1), northFrame(30.2, 3.75), northFrame(30.2, 0.1)],
  [northFrame(38, 0.1), northFrame(38, 4.2), northFrame(45.3, 4.8), northFrame(45.3, 0.1)],
]
/** Ivy and shrubs over those walls: metres along and out, height, width. */
export const courtShrubs: [u: number, out: number, high: number, wide: number][] = [
  [7.8, 2.05, 1.7, 1.4],
  [15.3, 2.65, 2, 1.6],
  [24, 3.4, 2.2, 1.6],
  [26.6, 3.6, 1.9, 1.6],
  [29, 3.85, 2.3, 1.7],
  [39.2, 4.45, 2.4, 1.7],
  [41.8, 4.65, 2.1, 1.7],
  [44.2, 4.85, 2.6, 1.8],
]
/** The low addition at the east end of No. 16, which comes a little nearer the path. */
export const addition = {
  frame: frameAt([752.6, -159.8], yawOf([752.6, -159.8], [759.6, -155.4])),
  l: 8.2,
  r: 10.9,
  out: 0.3,
  back: -3,
  high: 2.45,
}
/** Low wall of the garden behind No. 16, round the corner of Clarendon Street and Elm Street, with
 * shrubs that hang over it: https://www.geograph.org.uk/photo/710715 (22 February 2008). */
export const backWall: Vec2[] = [
  [754.9, -164.95],
  [758.7, -171.6],
  [759.6, -172.4],
  [760.8, -172.2],
  [770.6, -164.9],
]
export const backShrubs: [x: number, z: number, high: number, wide: number, leaf: Leaf][] = [
  [757.5, -167.2, 1.9, 1.7, 'silver'],
  [759.3, -170, 2.6, 2, 'ivy'],
  [761.6, -169.9, 3, 2.3, 'laurel'],
  [764.3, -167.9, 2.7, 2.1, 'ivy'],
  [767, -165.8, 2.2, 1.9, 'light'],
  [769, -164.1, 1.8, 1.6, 'laurel'],
]
/** Boards between the addition of No. 16 and Orchard Court. */
export const backGate: Vec2[] = [
  [762, -154.35],
  [764.35, -154.15],
]
/** Timber pole with its wires and the bins at the corner of the outhouse. */
export const elmPole: Vec2 = [761.5, -173.15]
export const cornerBins = [137, 137.75].map((s, i) => ({ at: elm.at(s, 2.6), yaw: elm.yaw(s) + Math.PI, kind: 2 - 2 * i }))
/** Railing on a low wall round the west end of No. 16. */
export const westRail: Vec2[] = [
  [754.6, -164.95],
  [751.5, -159.95],
  addition.frame(0.2, 0.62),
  addition.frame(3.4, 0.62),
  addition.frame(3.4, 0.04),
]
