import type { Vec2 } from '../../geo'
import { coat } from '../regional/homeFinish'
import type { Plane } from '../regional/homePlan'
import { barge, crest, eaves, roof, stack } from '../regional/perneHouses'
import { range, type Look } from '../regional/plainRanges'
import { frameOn, heightAt, onPlan } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// 1 Montague Road: a small house of one and a half storeys behind the gardens
// of De Freville Avenue, with its gable to the road and an arm to the east at
// the back. No photograph was found and its age is unknown. Plan, ridges and
// eaves come from the map and the survey of 2019. Brick, slate, windows, door
// and chimney follow the neighbours and are an estimate. U runs to the east
// along the gable, V away from the road.
const brick = coat('gault:#a5976f'),
  slates = 'slate:#64666a',
  white = '#ebe8df',
  green = '#3c4340',
  red = '#8a5040'
const look: Look = { brick, frame: white, paint: '#40504f', sill: '#b5aa8d' }
const wide = 5.84,
  deep = 10.28,
  far = 9.34,
  near = 4.35
const front: Plane[] = [
    [0.64, 0, 4.4 + 0.64 * 0.25],
    [-0.64, 0, 4.4 + 0.64 * (wide + 0.25)],
  ],
  arm: Plane[] = [
    [0, 0.6, 4.2 - 0.6 * (near - 0.25)],
    [0, -0.6, 4.2 + 0.6 * (deep + 0.25)],
  ]
const box = (u0: number, u1: number, v0: number, v1: number): Vec2[] => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]

const house: BuildingDetail = {
  id: 'w169445971',
  name: '1 Montague Road',
  view: [1023.4, -1164.4, 1023.9, -1177.2, 3.2],
  mass(k, b) {
    onPlan(k, b, frameOn([1021, -1177.5], [1026.8, -1176.8]), 4.4, (bed) => {
      range(bed, [0, 0], [wide, 0], front, look, [
        ['sash', 1.35, 0.9, 0.85, 1.6],
        ['sash', 2.4, 0.9, 0.85, 1.6],
        ['sash', 4.4, 0.9, 0.85, 1.6],
        ['sash', 2.42, 0.85, 3.45, 1.4],
        ['sash', 3.42, 0.85, 3.45, 1.4],
      ])
      range(bed, [wide, 0], [wide, near], 4.38, look, [
        ['door', 3.2, 0.95, 0.12, 2.1],
        ['sash', 1.4, 0.8, 0.95, 1.4],
      ])
      range(bed, [wide, near], [far, near], 4.18, look, [['glass', 1.8, 1.8, 0.1, 2.1]])
      range(bed, [far, near], [far, deep], arm, look, [['sash', 2.96, 1, 3.3, 1.2]])
      range(bed, [far, deep], [wide, deep], 4.18, look, [['sash', 1.7, 0.9, 0.95, 1.2]])
      range(bed, [wide, deep], [0, deep], front, look, [
        ['sash', 1.6, 0.9, 0.95, 1.4],
        ['sash', 2.92, 0.9, 3.5, 1.3],
      ])
      range(bed, [0, deep], [0, 0], 4.38, look, [
        ['sash', 2.6, 0.8, 0.95, 1.3],
        ['sash', 7.4, 0.9, 0.95, 1.4],
      ])
      const ring = box(-0.25, wide + 0.25, -0.2, deep + 0.2),
        side = box(3, far + 0.2, near - 0.25, deep + 0.25)
      roof(k, front, ring, slates, 4.4)
      roof(k, arm, side, slates, 4.2)
      const top = heightAt(front[0], [wide / 2, 0]),
        low = heightAt(arm[0], [0, (near + deep) / 2])
      crest(k, [wide / 2, top, -0.2], [wide / 2, top, deep + 0.2], red, 0.08)
      crest(k, [3.4, low, (near + deep) / 2], [far + 0.2, low, (near + deep) / 2], red, 0.08)
      barge(k, ring[0], ring[1], front, 0.2, white)
      barge(k, ring[2], ring[3], front, 0.2, white)
      barge(k, side[1], side[2], arm, 0.2, white)
      eaves(k, ring[3], ring[0], 4.4, 0.25, white, green)
      eaves(k, ring[1], [wide + 0.25, near], 4.4, 0.25, white, green)
      eaves(k, [wide, near - 0.25], side[1], 4.2, 0.25, white, green)
      eaves(k, side[2], [wide, deep + 0.25], 4.2, 0.25, white, green)
      stack(k, [wide / 2, 6.9], [0.6, 1], [5.6, 7.5], 'gault:#998b66', {
        rows: 1,
        each: 3,
        tint: '#a5583f',
        high: 0.34,
      })
      // Small slate hood over the door, on two brackets.
      k.box(wide + 0.36, 2.5, -3.2, 0.74, 0.06, 1.5, '#63656a', 0, 0, -0.32)
      for (const s of [-0.6, 0.6]) k.rod(wide, 1.95, -3.2 + s, wide + 0.55, 2.4, -3.2 + s, 0.035, white, 5)
      k.box(wide + 0.3, 0, -3.2, 0.6, 0.24, 1.3, '#a8a08c')
    })
    return true
  },
}
export default house
