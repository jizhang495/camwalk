import type { Vec2 } from '../../geo'
import { coat } from '../regional/homeFinish'
import type { Plane } from '../regional/homePlan'
import { deck as lid } from '../regional/millRoadWork'
import { eaves, roof } from '../regional/perneHouses'
import { range, type Look } from '../regional/plainRanges'
import { frameOn, onPlan } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// Plain ranges round a yard behind 24 De Freville Avenue, open to the south.
// No street shows more than the west wall and no photograph was found. Their use
// is unknown. The outline is the map's and the roofs follow the survey of 2019:
// flat to the west, single slopes to the north and the east. Brick, felt and
// boarded doors are an estimate. U runs east along the north wall, V north.
const look: Look = { brick: coat('gault:#9c8d6c'), frame: '#dcd8cc', paint: '#5f6a5d', sill: '#9b937f' }
const felt = 'felt:#5a5c5c',
  board = '#d3cfc3',
  gutter = '#3a3c3c'
const north: Plane = [0, 0.19, 3.92],
  east: Plane = [0.37, 0, -3.1],
  lean: Plane = [-0.34, 0, 9.85]
const box = (u0: number, u1: number, v0: number, v1: number): Vec2[] => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]

const house: BuildingDetail = {
  id: 'w169445984',
  name: 'Outbuildings behind 24 De Freville Avenue',
  view: [975.9, -1124.4, 997.6, -1123, 2],
  mass(k, b) {
    onPlan(k, b, frameOn([998.5, -1129.8], [1021.6, -1126.5]), 3, (bed) => {
      const flat = 3.42
      // West range.
      range(bed, [0.06, -11.7], [7.25, -11.7], flat, look, [['boards', 3.6, 2.4, 0.03, 2.3]])
      range(bed, [7.25, -11.7], [7.3, -7.24], flat, look, [
        ['door', 1.2, 0.9, 0.05, 2],
        ['sash', 3, 1, 1, 1.1],
      ])
      range(bed, [7.27, -7.24], [7.27, 0], flat, look, [], 2.3)
      range(bed, [7.3, 0], [0, 0], flat, look)
      range(bed, [0, 0], [0.06, -11.7], flat, look, [
        ['sash', 3.4, 1, 1.3, 1],
        ['sash', 7.6, 1, 1.3, 1],
      ])
      lid(k, 0, 7.3, -11.7, 0, flat - 0.02, '#5a5c5c')
      for (const [u, v, du, dv] of [
        [3.65, -11.62, 7.4, 0.26],
        [3.65, -0.08, 7.4, 0.26],
        [0.08, -5.85, 0.26, 11.7],
        [7.2, -5.85, 0.26, 11.7],
      ])
        k.box(u, flat + 0.02, -v, du, 0.07, dv, '#8a8578')
      // North range, open to the yard through three pairs of doors.
      range(bed, [7.3, -7.24], [15.08, -7.24], 2.5, look, [
        ['boards', 1.4, 2.1, 0.03, 2.1],
        ['boards', 3.9, 2.1, 0.03, 2.1],
        ['boards', 6.4, 2.1, 0.03, 2.1],
      ])
      range(bed, [18.52, 0], [7.28, 0], 3.88, look, [
        ['sash', 3, 1, 1.9, 0.8],
        ['sash', 7.4, 1, 1.9, 0.8],
      ])
      roof(k, [north], box(7.33, 18.58, -7.4, 0.12), felt, 2)
      eaves(k, [7.4, -7.4], [15.2, -7.4], 2.52, 0.16, board, gutter)
      // East range and the lean-to against it.
      range(bed, [15.08, -7.24], [15.1, -11.74], 2.45, look, [['boards', 2.2, 2.2, 0.03, 2.05]])
      range(bed, [15.1, -11.74], [18.52, -11.74], [east], look, [['sash', 1.7, 1, 1.1, 1]])
      range(bed, [18.52, -11.74], [18.5, 0], [east], look, [['sash', 2, 1, 1.4, 1]])
      roof(k, [east], box(14.92, 18.62, -11.86, 0.1), felt, 2)
      eaves(k, [14.94, -7.3], [14.94, -11.8], 2.44, 0.14, board, gutter)
      range(bed, [18.5, -7.82], [23.33, -7.82], [lean], look, [['boards', 1.6, 1, 0.03, 2]])
      range(bed, [23.33, -7.82], [23.33, 0], 1.88, look)
      range(bed, [23.33, 0], [18.5, 0], [lean], look)
      roof(k, [lean], box(18.52, 23.48, -7.94, 0.12), felt, 1)
      eaves(k, [23.48, -7.9], [23.48, 0.1], 1.87, 0.14, board, gutter)
    })
    return true
  },
}
export default house
