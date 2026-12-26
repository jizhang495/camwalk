import type { Kit } from '../kit'
import { endWall, front, gutter, placed, range, roof, type Sash } from '../regional/causewayParts'
import { greyLook, house, oldSlate, porchFace, rowStack, soot, stoneHead } from '../regional/newmarketNorthParts'
import { lastBays, lastDoor, lastFront, twentyThree } from '../regional/newmarketNorthPlan'
import type { BuildingDetail } from './types'

// 23 Newmarket Road, a double-fronted house at the corner of Auckland Road.
//
// Seen: two undated summer photographs in https://www.rightmove.co.uk/properties/163895519 : two stone
// bays of two storeys with flat dark cornices, a stone head over the middle window, three small
// windows above and a stack with six pots. The gable to Auckland Road is in a street photograph of the
// 1970s of Capturing Cambridge (both for looking only).
// Measured: eaves, ridge and rear parts in the Environment Agency survey of 11 December 2019.
// Estimates: the front door, which a hedge hides, the windows of the gable and the rear.
const eaves = 9.3,
  ridge = 12,
  back = 10.5,
  W = 10.65
const rear = (x: number, low: number, top: number, w = 0.95): Sash => ({ x, w, low, top, rise: 0.09 })
const plain = (x: number, low: number, top: number): Sash => ({ x, w: 1, low, top, head: 'none', sill: false })

function gable(k: Kit) {
  // Auckland Road: stone heads and two string courses.
  const at = [2.1, 6.7],
    levels: [number, number][] = [[1.3, 3.1], [4.5, 6.2], [7.5, 8.8]] // prettier-ignore
  k.at(0, 0, 0, 0, () => endWall(k, W, 1, [[lastFront, eaves], [7, ridge], [back, 10.4]], greyLook, -0.6, at.flatMap((x) => levels.map(([l, h]) => plain(x, l, h))))) // prettier-ignore
  k.at(W, 0, -lastFront, Math.PI / 2, () => {
    for (const x of at)
      for (const [l, h] of levels) {
        stoneHead(k, [[x, 1]], h, greyLook.stone, { h: 0.26, rise: 0.1 })
        k.box(x, l - 0.05, 0.03, 1.2, 0.11, 0.2, greyLook.stone)
      }
    for (const y of [3.75, 6.95]) k.box((back - lastFront) / 2, y, 0.015, back - lastFront, 0.14, 0.07, greyLook.red.tint)
  })
}

export default {
  id: twentyThree.id,
  name: '23 Newmarket Road',
  view: [1096.5, -461.8, 1096.6, -478.2, 5],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    placed(k, twentyThree, () => {
      house(k, { l: 0, r: W, v: lastFront, look: greyLook, bays: lastBays, tall: true, doors: [lastDoor], single: [5.6], second: [2.25, 5.6, 9], eaves, pipes: [0.14], paint: '#2c3a35', recess: 0.5 }) // prettier-ignore
      k.at(0, 0, -lastFront, 0, () => porchFace(k, [lastDoor.x], greyLook.stone))
      roof(k, { u: [0, W], v: [lastFront, back], along: 'u', eaves: [eaves, 10.4], ridge, at: 7, ends: ['plain', 'gable'], verge: 0.14, over: 0.2, cover: oldSlate, board: soot, gutter }) // prettier-ignore
      gable(k)
      endWall(k, 0, -1, [[lastFront, eaves], [7, ridge], [back, 10.4]], greyLook)
      front(k, [W, back], [0, back], 10.4, greyLook, { sashes: [2, 5.3, 8.6].flatMap((x) => [rear(x, 7.6, 9), rear(x, 4.5, 6.2)]) }) // prettier-ignore
      range(k, { u: [4, 8], v: [back, 14.1], look: greyLook, along: 'v', eaves: 6.9, ridge: 8, ends: ['plain', 'gable'], over: 0.16, skip: ['front'], cover: oldSlate, sashes: { back: [rear(2, 4.3, 5.7), rear(2, 1, 2.8)] } }) // prettier-ignore
      range(k, { u: [0.05, 4], v: [back, 14.2], look: greyLook, along: 'u', eaves: [5.2, 4.2], ridge: 5.25, at: back + 0.1, ends: ['plain', 'plain'], over: [0, 0.16], skip: ['front', 'right'], cover: oldSlate, sashes: { back: [rear(2, 1, 2.7)] } }) // prettier-ignore
      range(k, { u: [8, 10.7], v: [back, 14], look: greyLook, along: 'u', eaves: [5.2, 4.2], ridge: 5.25, at: back + 0.1, ends: ['plain', 'gable'], over: [0, 0.16], skip: ['front', 'left'], cover: oldSlate, sashes: { back: [rear(1.3, 1, 2.7)] } }) // prettier-ignore
      rowStack(k, W - 0.42, [5.4, 8.2], 10, 14, 7)
    })
    return true
  },
} satisfies BuildingDetail
