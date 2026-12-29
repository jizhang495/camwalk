import { city } from '../../geo'
import { frameAt, frameOf, solidBox } from '../regional/solidSpans'
import { length, yawOf } from '../roadPlan'

// St Andrew the Great. The bases project farther than the upright stone.
export const porchFoot = { x: 1.55, z: 0.325, w: 0.455, d: 0.703 }
export const westFoot = { x: 1.746, z: 0.289, w: 1.435, d: 0.622 }
export const westBayOffset = 2.985

export function aisleBays(w: number, south: boolean) {
  const extension = south ? 4.505 : 0
  const pitch = (w - extension - 0.708) / 5
  return { extension, pitch, start: extension - w / 2 + 0.354 }
}

// As in facadeRing, span the intermediate vertices 6 and 10. The porch
// is in the last bay on Church Walk. Keep the gap between the posts open.
const p = city.buildings.find((b) => b.id === 'w135595981')!.points
const south = frameOf(p[7], p[5])
const { start, pitch } = aisleBays(length(p[7], p[5]), true)
const door = start + 4.5 * pitch
const west = frameAt(p[11], yawOf(p[11], p[9]))
export const andrewPiers = [
  solidBox('w135595981-porch-west', south, door - porchFoot.x, porchFoot.z, porchFoot.w, porchFoot.d, 2.74),
  solidBox('w135595981-porch-east', south, door + porchFoot.x, porchFoot.z, porchFoot.w, porchFoot.d, 2.74),
  solidBox('w135595981-west-bay', west, westBayOffset + westFoot.x, westFoot.z, westFoot.w, westFoot.d, 2.89),
]
