import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, type Solid } from './solidSpans'

/** Stack that climbs the east wall of Wentworth House outside its outline, in the frame of its front. */
export const wentworthFront: [Vec2, Vec2] = [
  [-10, -882],
  [-22.5, -877.9],
]
export const wentworthStack = { x: -0.34, z: -2.6, w: 0.7, d: 1.5 }
/** Steps before No. 11, drawn up to its raised ground floor. */
export const elevenFront: [Vec2, Vec2] = [
  [-8.7, -912.2],
  [-0.1, -914.5],
]
const house = frameAt(wentworthFront[0], yawOf(...wentworthFront)),
  eleven = frameAt(elevenFront[0], yawOf(...elevenFront))
export const chestertonHouseEdges: Solid[] = [
  solidBox('wentworth-stack', house, wentworthStack.x, wentworthStack.z, wentworthStack.w, wentworthStack.d, 9),
  solidBox('chesterton-11-steps', eleven, 4.45, 1.2, 1.7, 2.4, 1.6),
]
