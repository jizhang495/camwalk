import type { Vec2 } from '../../geo'
import { coat } from '../regional/homeFinish'
import type { Plane } from '../regional/homePlan'
import { deck as lid } from '../regional/millRoadWork'
import { barge, crest, eaves, roof } from '../regional/perneHouses'
import { range, type Look } from '../regional/plainRanges'
import { frameOn, heightAt, onPlan } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// Pebble Yard, the single storey house on the land behind 24 De Freville
// Avenue which the council's appraisal of 2020 mentions. An alley between the
// garage and 2a Montague Road leads to it, and no street shows it. Two arms
// stand round a court. Plan, ridges, eaves and the flat strip come from the map
// and the survey of 2019. Brick, slate, the glazing to the court and the roof
// lights are an estimate. U runs east along the north wall, V to the north.
const look: Look = { brick: coat('gault:#a89a78'), frame: '#3f4346', paint: '#6e5a45', sill: '#8f8672' }
const slates = 'slate:#5f6266',
  dark = '#33373a',
  boards = '#5c4f41'
const arm: Plane[] = [
    [0, 0.66, 2.75 + 0.66 * 5.8],
    [0, -0.66, 2.75 + 0.66 * 0.25],
    [-0.5, 0, 2.62 + 0.5 * 15.1],
  ],
  court: Plane[] = [
    [0.75, 0, 2.8 - 0.75 * 8.82],
    [-0.75, 0, 2.8 + 0.75 * 13.38],
  ]
const strip = 2.55
const box = (u0: number, u1: number, v0: number, v1: number): Vec2[] => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]

const house: BuildingDetail = {
  id: 'w1571385430',
  name: 'Pebble Yard',
  view: [1037.9, -1161.8, 1034.6, -1142.8, 2.2],
  mass(k, b) {
    onPlan(k, b, frameOn([1020.6, -1144.6], [1035.4, -1142.7]), 2.75, (bed) => {
      // Court side: boards above a long row of glazed doors.
      range(bed, [0.02, -5.55], [9.06, -5.55], 2.73, look, [['glass', 4.6, 6.9, 0.05, 2.15]])
      range(bed, [9.06, -5.55], [9.05, -15.46], 2.78, look, [
        ['glass', 3.4, 4.6, 0.05, 2.15],
        ['glass', 7.9, 2.3, 0.9, 1.25],
      ])
      range(bed, [9.05, -15.46], [13.2, -15.46], court, look, [['glass', 2.05, 1.7, 0.1, 2.1]])
      range(bed, [13.2, -15.46], [17.84, -15.46], strip + 0.14, look)
      range(bed, [17.84, -15.46], [17.88, -4.35], strip + 0.14, look, [['sash', 3, 0.9, 1.1, 1]])
      range(bed, [17.88, -4.35], [14.9, -4.35], strip + 0.14, look)
      range(bed, [14.9, -4.35], [14.9, 0], arm, look, [['door', 2.7, 1, 0.08, 2.1]])
      range(bed, [14.9, 0], [0, 0], 2.73, look, [
        ['sash', 3.2, 0.9, 1.2, 0.95],
        ['sash', 8.2, 0.9, 1.2, 0.95],
        ['sash', 11.6, 0.9, 1.2, 0.95],
      ])
      range(bed, [0, 0], [0.02, -5.55], arm.slice(0, 2), look, [['glass', 2.8, 1.8, 0.1, 2.1]])
      const long = box(-0.2, 15.1, -5.8, 0.25),
        short = box(8.82, 13.38, -15.66, -2.7)
      roof(k, arm, long, slates, 2.75)
      roof(k, court, short, slates, 2.8)
      lid(k, 13.1, 17.86, -15.46, -4.35, strip + 0.12, '#5b5e60')
      for (const [u, v, du, dv] of [
        [15.6, -15.38, 4.6, 0.26],
        [17.8, -9.9, 0.26, 11.2],
        [16.4, -4.42, 3.1, 0.26],
      ])
        k.box(u, strip + 0.17, -v, du, 0.06, dv, dark)
      const top = heightAt(arm[0], [0, -2.775]),
        high = heightAt(court[0], [11.1, 0])
      crest(k, [-0.2, top, -2.775], [15.1 - (top - 2.62) / 0.5, top, -2.775], '#54575a', 0.06)
      crest(k, [11.1, high, -15.66], [11.1, high, -3.1], '#54575a', 0.06)
      barge(k, long[3], long[0], arm.slice(0, 2), 0.18, boards)
      barge(k, short[0], short[1], court, 0.18, boards)
      eaves(k, long[0], [8.85, -5.8], 2.75, 0.24, boards, dark)
      eaves(k, long[2], long[3], 2.75, 0.24, boards, dark)
      eaves(k, long[1], long[2], 2.62, 0.2, boards, dark)
      eaves(k, [8.82, -5.6], short[0], 2.8, 0.24, boards, dark)
      // Roof lights over the rooms and a metal flue.
      for (const u of [2.6, 5.4])
        k.box(u, heightAt(arm[1], [0, -1.4]) + 0.05, 1.4, 0.8, 0.07, 1.15, 'glass:#4a5863', 0.583)
      for (const v of [-8.2, -11.4])
        k.box(12.3, heightAt(court[1], [12.3, 0]) + 0.05, -v, 1.1, 0.07, 0.8, 'glass:#4a5863', 0, 0, -0.6435)
      k.cyl(9.9, 4.2, 13, 0.1, 0.1, 1.6, '#3b3d3f', 10)
      k.cyl(9.9, 5.04, 13, 0.17, 0.14, 0.12, '#3b3d3f', 10)
    })
    return true
  },
}
export default house
