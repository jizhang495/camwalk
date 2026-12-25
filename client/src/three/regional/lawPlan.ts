import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidPost, type Solid } from './solidSpans'

// Places on the ground round the Faculty of Law, w26378138. The painters in
// lawGrounds.ts, the model and the route planner all read them.
//
// The building is drawn in its own metres: u runs east and v south from the
// north-east corner, the mapped point 7. Edge 7 lies on v = 0.
export const lawOrigin: Vec2 = [-506.9, 221.4],
  lawTurn = Math.atan2(4.3, 41.3)
export const lawAt = frameAt(lawOrigin, lawTurn)

/** Foot of the white column under the point of the roof. */
export const lawColumn: Vec2 = [-75.35, 32.95]

// Ginkgos stand in one line along the promenade, planted between the photographs
// of 2000 and 2018, with bicycle stands at their feet. The 2018 view puts the
// first about 6 m south of the column. The mapped way w627449977 runs 2.3 m
// north of this line. The spacing of about 7 m is read from the tree shadows
// on the stone wall in that view, and the number is an estimate.
export const promenadeLine = 39.6
export const lawGinkgos: [u: number, scale: number][] = [
  [-71.4, 0.98],
  [-64.2, 0.84],
  [-57, 0.9],
  [-49.8, 0.78],
  [-42.6, 0.86],
  [-35.4, 0.74],
]
export const lawRacks: [from: number, to: number, count: number, pattern: number[]][] = [
  [-69.9, -65.7, 6, [2, 1, 0, 1, 1, 0]],
  [-62.7, -58.5, 6, [1, 0, 2, 1, 0, 1]],
  [-55.5, -51.3, 6, [0, 1, 1, 0, 0, 1]],
]
/** Dark conifer on the lawn, 10.8 m high in the 2022 survey. */
export const lawConifer: Vec2 = [-68.6, -1.2]
/** Black ring and short tube on a pale disc, on the lawn in 2017. */
export const lawRings = { at: [-59.4, -2.6] as Vec2, turn: 0.2, ring: 1.62, tube: 0.72, disc: 2.35 }
/** Wheeled bins in the recess at the south-east corner. */
export const lawBins: Vec2[] = [
  [-3.4, 31.55],
  [-1.9, 31.55],
]

const rings = frameAt(lawAt(...lawRings.at), lawTurn + lawRings.turn)
export const lawSolids: Solid[] = [
  solidPost('column', lawAt(...lawColumn), 0.44, 12, lawTurn),
  ...lawGinkgos.map(([u, s], i) => solidPost('ginkgo-' + i, lawAt(u, promenadeLine), 0.24 * s, 2)),
  ...lawRacks.map(([a, b], i) =>
    solidBox('hoops-' + i, lawAt, (a + b) / 2, promenadeLine, b - a + 0.5, 1.7, 1)
  ),
  solidPost('conifer', lawAt(...lawConifer), 0.6, 2),
  solidBox('ring', rings, -0.5, 0, 2 * lawRings.ring, 0.4, 3.2),
  solidBox('tube', rings, 1.45, -0.5, 1.45, 1.2, 1.45),
  ...lawBins.map((p, i) => solidPost('bin-' + i, lawAt(...p), 1.15, 1.3, lawTurn)),
].map((s) => ({ ...s, id: 'law-' + s.id }))
