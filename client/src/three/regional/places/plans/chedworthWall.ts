import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// First two houses on the south side, looking from the foot of the
// Chedworth Street sign. The 1992 terrace replaced the first school.
// https://www.cambridge.gov.uk/media/e2zlk1ns/south-newnham-neighbourhood-plan-street-appraisal-area-a.pdf#page=11
export const yaw = Math.atan2(-1.2, -11.8)
export const at = frameAt([-477, 987.6], yaw)
export const depth = 9.586
const end = Math.hypot(11.8, 1.2)

function bay(x: number, out: number): Vec2[] {
  return [
    [x - 1.314, 0],
    [x - 0.63, out],
    [x + 0.63, out],
    [x + 1.314, 0],
  ]
}
const split = 5.631
export const houses = ['w504712022', 'w504712023'].map((id, i) => {
  const start = i ? split : 0,
    width = i ? end - split : split
  const map = (x: number, z: number) => at(start + x, z)
  const main = [map(0, 0), map(width, 0), map(width, -depth), map(0, -depth)]
  const line = bay(i ? 1.431 : 1.418, 0.878)
  const side = i ? bay(2.946, 1.307) : []
  const ring = [
    main[0],
    ...line.map(([x, z]) => map(x, z)),
    main[1],
    ...side.map(([x, z]) => map(width + z, -x)),
    main[2],
    main[3],
  ]
  return { id, i, main, line, side, ring, width }
})
export type House = (typeof houses)[number]
export const chedworthWallRings = Object.fromEntries(
  houses.map(({ id, ring }) => [id, { corners: 4, ring: ring.flat() }])
)

// Painted gate in the low wall. The end pier carrying the street name
// stands higher than the rest and returns around the garden on the west.
export const out = 1.782
const run = (l: number, r: number) => [at(l, out), at(r, out)]
export const left = run(2.489, 7.945)
export const gate = run(7.945, 8.926)
export const right = run(8.926, 11.854)
export const pier = [...run(11.854, 13.295), at(13.295, -0.98)]
export default {
  homes: houses.map((h) => h.id),
  bounds: [-492, 985, -476, 992],
  walls: [
    ['east', left, 0.231, 0.972],
    ['gate', gate, 0.094, 1.078],
    ['west', right, 0.231, 0.972],
    ['sign', pier, 0.231, 1.486],
  ],
  // The street photo shows the small corner tree. Farther along, the
  // green backdrop east of the shop comes from the groups around the
  // scout hut and the end of w3997780. These crowns stream separately
  // from the painted garden. Keep the two existing mapped trees.
  // https://www.geograph.org.uk/photo/6504484
  // EA 1 m first/last returns (TL4055), 2022. Stems estimated on clear
  // ground near the high returns, which sometimes overhang a roof.
  trees: [
    [-491.6, 993, 6.42, 4.87],
    [-409.1, 942.4, 11.92, 7.56],
    [-386.5, 934.6, 13.62, 8.29],
    [-376.1, 940.4, 15.93, 9.45],
    [-390.0, 950.2, 13.29, 7.32],
    [-390.4, 971.8, 12.84, 9.9],
    [-382.6, 974.6, 9.67, 6.77],
    [-376.7, 964.3, 11.57, 7.81],
    [-373.6, 972.7, 8.78, 5.72],
  ],
} satisfies PlacePlan
