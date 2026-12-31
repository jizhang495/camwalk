import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The second terrace of Grantchester Street, facing west. A gap of about
// 0.5 m separates No. 34 from the lower shop at 36. The EA 1 m composite
// puts the roofs about 5 m further south as it does on Merton Street.
// Keep both ends against their mapped neighbours and use the survey for
// the pitches, return lengths and the rear dormer over No. 24.
// The 1913 permission confirms six homes. Nos. 32 and 34 can be read
// on the doors in the Cheffins photograph of Inglewood.
// https://capturingcambridge.org/newnham/grantchester-street/36-grantchester-street/
// https://www.geograph.org.uk/photo/5681762
const at = frameAt([-492.54, 946.47], Math.atan2(-23.5, -0.79))
export const depth = 8.433
type Unit = [id: string, end: number, door: 'left' | 'right', wing: number, rear: number]
const units: Unit[] = [
  ['w504712010', 0, 'right', 4.25, 14.283],
  ['w174752221', 5.063, 'left', 3.516, 12.472],
  ['w504712011', 9.619, 'right', 3.542, 12.774],
  ['w504712012', 14.361, 'left', 2.727, 12.901],
  ['w504712013', 18.75, 'right', 3.496, 13.176],
  ['w504712014', 23.489, 'left', 3.431, 13.453],
]

// The map has the L-shaped returns but no bay windows. Include the
// stonework in the walker's outline, leaving the paired entries open.
export const houses = units.map(([id, end, side, wing, rear], i) => {
  const number = 24 + i * 2
  const start = i ? units[i - 1][1] : -5.12
  const width = end - start
  const map = (x: number, z: number) => at(start + x, z)
  const main = [map(0, 0), map(width, 0), map(width, -depth), map(0, -depth)]
  const left = side === 'left'
  const door = left ? 0.762 : width - 0.762
  const centre = width / 2 + (left ? 0.711 : -0.711)
  const half = Math.min(1.414, width * 0.303)
  const out = number === 24 ? 0.734 : 0.805,
    mid = half - 0.65
  const line: Vec2[] = [
    [centre - half, 0],
    [centre - mid, out],
    [centre + mid, out],
    [centre + half, 0],
  ]
  // The 2016 garden room has narrow gaps to both side boundaries.
  const l = number === 24 ? 0.2 : left ? 0 : width - wing,
    r = l + wing
  const ring = [main[0], ...line.map(([x, z]) => map(x, z)), main[1]]
  if (left || number === 24) ring.push(main[2])
  ring.push(map(r, -depth), map(r, -rear), map(l, -rear), map(l, -depth))
  if (!left) ring.push(main[3])
  // Turn in slightly where the footway narrows at the northern gable.
  const garden = (x: number) => 0.993 + (number === 24 ? 0.019 : 0.016) * (x + start)
  const fence = (x: number) => map(x, garden(x))
  const from = left ? door + 0.689 : 0.043
  const to = left ? width - 0.043 : door - 0.689
  const rail = [fence(from), fence(to)]
  if (number === 34) rail.push(map(to, 0.082))
  return { id, number, i, main, ring, line, width, door, l, r, rear, rail, path: garden(door) }
})

export type House = (typeof houses)[number]
export const grantchesterBaysWalls = Object.fromEntries(
  houses.map(({ id, ring }) => [id, { corners: 6, ring: ring.flat() }])
)

export const gate = [at(18.817, 1.294), at(20.153, 1.315)]
const walls: NonNullable<PlacePlan['walls']> = houses.map(({ id, rail }) => [id, rail, 0.164, 0.911])
walls.push(['inglewood', gate, 0.049, 0.912])

export default {
  homes: houses.map((h) => h.id),
  bounds: [-496, 940, -491, 971],
  walls,
  // One of the large robinias in the appraisal. The EA crown is a
  // little south of the planted gap between the end house and Lammas
  // Field, like the adjacent roofs. This tree streams separately.
  // https://www.geograph.org.uk/photo/5054749
  trees: [[-490.9, 927.2, 12.89, 7.36, 'Robinia']],
} satisfies PlacePlan
