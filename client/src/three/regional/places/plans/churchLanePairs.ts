import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { axis, type Range } from './ansteyFarm'

// Church Lane runs towards High Street along X. Retain the gap between
// the gault terrace and the later, whitewashed pair. There is no No. 16.
export const lane = axis([-461.2, 3309.8], 0.941)
export const row: Range = [-1.57, 13.929, 2.52, 10.21]
export const cedar: Range = [25.784, 30.049, 2.673, 9.97]
export const elm: Range = [cedar[1], 35.134, cedar[2], cedar[3]]
export const west: Range = [27.915, cedar[1], cedar[3], 13.474]
export const east: Range = [elm[0], 32.862, elm[3], west[3]]

const p = lane.at
const outline = ([a, b, c, d]: Range) => boxAt(p((a + b) / 2, (c + d) / 2), lane.yaw, b - a, d - c)
function floor(...ranges: Range[]): OpenFloor {
  return { solid: ranges.map(outline), walks: [], ceilings: [] }
}

export const churchLanePairsGround = new Map<string, OpenFloor>([
  ['w150907258', floor(row)],
  ['w430553221', floor(cedar, west)],
  ['w150907267', floor(elm, east)],
])

export const garage: Range = [15.516, 20.087, 3.081, 6.649]
export const gate = [p(row[1], 2.726), p(garage[0], garage[2] + 0.037)]
export const store: Range = [garage[1], 22.544, 3.184, 5.414]
export const fence = [p(store[1], store[2] + 0.083), p(cedar[0], 2.862)]
export const bins = [p(-1.309, 1.995), p(3.911, 2.042)]

export default {
  bounds: [-466, 3280, -436, 3315],
  homes: [...churchLanePairsGround.keys()],
  trees: [[...p(24.517, 4.822), 6.53, 4.09]],
  walls: [
    ['pickets', gate, 0.101, 1.063],
    ['boards', fence, 0.113, 1.866],
  ],
  solids: [
    ['garage', outline(garage), 2.662],
    ['store', outline(store), 2.924],
    ['bin19', boxAt(bins[0], lane.yaw, 0.58, 0.69), 1.04],
    ['bin18', boxAt(bins[1], lane.yaw, 0.58, 0.69), 1.04],
  ],
} satisfies PlacePlan
