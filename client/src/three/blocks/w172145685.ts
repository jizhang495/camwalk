import type { Kit } from '../kit'
import { coat, endWall, front, gutter, placed, range, roof, type Sash } from '../regional/causewayParts'
import { greyLook, house, oldSlate, porchFace, rowStack, soot, yellowLook } from '../regional/newmarketNorthParts'
import { trio, trioBays, trioDoors, trioFlights, trioFront, trioParty } from '../regional/newmarketNorthPlan'
import type { BuildingDetail } from './types'

// 17, 19 and 21 Newmarket Road, three houses of three storeys with stone bays.
//
// Seen: two undated summer photographs of the front of No 21 and its neighbours in the listing
// https://www.rightmove.co.uk/properties/163895519 : the bays with slates over a scalloped black
// board, paired sashes under wide stone heads, the blue doors of Nos 19 and 21 side by side
// in a stone porch, and the long stacks. No 19 is of yellow brick, No 21 of grey brick.
// Measured: eaves, ridge, stacks and rear wings in the Environment Agency survey of 11 December 2019.
// The yellow front of No 17 with its solar panels is in https://www.geograph.org.uk/photo/6078396 .
// Estimates: the door of No 17, and the rear.
const eaves = 9.2,
  ridge = 11.25,
  back = 10.5
const [a, b, c, d] = trioParty
const rear = (x: number, low: number, top: number, w = 0.95): Sash => ({ x, w, low, top, rise: 0.09 })

function rears(k: Kit) {
  front(k, [d, back], [a, back], 8.95, greyLook, {
    sashes: [1.2, 5.9, 8.2, 11.7, 13.6].flatMap((x) => [rear(x, 7.2, 8.4, 0.85), rear(x, 4.3, 6), rear(x, 1.1, 2.9)]),
  })
  range(k, { u: [1, 3.6], v: [back, 14.7], look: yellowLook, along: 'v', eaves: 5.6, ridge: 6.6, ends: ['plain', 'gable'], over: 0.18, skip: ['front'], cover: oldSlate, sashes: { back: [rear(1.3, 3.5, 4.9), rear(1.3, 1, 2.8)], right: [rear(1.6, 1, 2.7, 0.8)], left: [rear(1.6, 3.5, 4.8, 0.8)] } }) // prettier-ignore
  range(k, { u: [8, 13.55], v: [back, 14.55], look: greyLook, along: 'v', eaves: 6.4, ridge: 7.8, ends: ['plain', 'gable'], over: 0.18, skip: ['front'], cover: oldSlate, sashes: { back: [rear(1.4, 3.9, 5.4), rear(4.1, 3.9, 5.4), rear(1.4, 1, 2.8), rear(4.1, 1, 2.8)], right: [rear(2, 3.9, 5.2, 0.8)], left: [rear(2, 1, 2.7, 0.8)] } }) // prettier-ignore
}

export default {
  id: trio.id,
  name: '17, 19 and 21 Newmarket Road',
  view: [1082.5, -459.5, 1084.6, -475.9, 5],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    placed(k, trio, () => {
      const same = { v: trioFront, eaves }
      house(k, { ...same, l: a, r: b, look: { ...yellowLook, brick: coat('gault:#b4a27a') }, bays: [trioBays[0]], doors: [trioFlights[0]], single: [1.15], second: [1.15, 3.75], pipes: [0.12] }) // prettier-ignore
      house(k, { ...same, l: b, r: c, look: yellowLook, bays: [trioBays[1]], doors: [trioFlights[1]], single: [9.95], second: [7.45, 9.95], pipes: [b + 0.15] }) // prettier-ignore
      house(k, { ...same, l: c, r: d, look: greyLook, bays: [trioBays[2]], doors: [trioFlights[2]], single: [11.62], second: [11.62, 14.05], pipes: [d - 0.35] }) // prettier-ignore
      k.at(0, 0, -trioFront, 0, () => {
        porchFace(k, [trioDoors[0]], yellowLook.stone)
        porchFace(k, trioDoors.slice(1), greyLook.stone)
        // Name plates and boxes beside the doors, as in the photograph.
        k.box(12.42, 0.55, 0.1, 0.5, 0.55, 0.2, '#dcdad2')
        k.box(12.25, 4.15, 0.05, 0.2, 0.26, 0.09, '#d9a93a')
      })
      roof(k, { u: [a, d], v: [trioFront, back], along: 'u', eaves: [eaves, 8.95], ridge, at: 6.5, ends: ['gable', 'plain'], verge: 0.12, over: 0.2, cover: oldSlate, board: soot, gutter }) // prettier-ignore
      endWall(k, a, -1, [[trioFront, eaves], [6.5, ridge], [back, 8.95]], greyLook, -0.6, [rear(4.2, 4.4, 5.9)]) // prettier-ignore
      endWall(k, d, 1, [[trioFront, eaves], [6.5, ridge], [back, 8.95]], greyLook)
      rowStack(k, a + 0.42, [5.9, 7.1], 9.8, 12.4, 2)
      // Solar panels on the front slopes of Nos 17 and 19.
      for (const [u, v, w, h] of [[2.9, 4.35, 4.1, 3.4], [8, 3.6, 4.6, 1.8]]) // prettier-ignore
        k.box(u, eaves + ((v - trioFront) * (ridge - eaves)) / (6.5 - trioFront) + 0.09, -v, w, 0.05, h, 'glass:#1d2530', Math.atan2(ridge - eaves, 6.5 - trioFront)) // prettier-ignore
      rowStack(k, b, [5.2, 7.8], 9.8, 13.1, 7)
      rowStack(k, c, [5.9, 7.1], 10.4, 12.5, 0)
      rowStack(k, d - 0.02, [5.2, 7.8], 9.8, 13.1, 7)
      k.box(5.9, 11.7, -6.4, 0.03, 1.6, 0.03, '#5a5d5f')
      rears(k)
    })
    return true
  },
} satisfies BuildingDetail
