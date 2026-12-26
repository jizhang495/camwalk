import type { Kit } from '../kit'
import { coat, endWall, front, gutter, placed, range, roof, type Look, type Sash } from '../regional/causewayParts' // prettier-ignore
import { greyLook, house, oldSlate, porchFace, rowStack, soot, stoneHead, yellowLook } from '../regional/newmarketNorthParts' // prettier-ignore
import { farBays, farDoor, farFront, rowBays, rowDoors, rowFlights, rowFront, rowParty, terrace } from '../regional/newmarketNorthPlan' // prettier-ignore
import type { BuildingDetail } from './types'

// 25 to 37 Newmarket Road: No 25 at the corner of Auckland Road and six narrower houses.
//
// Seen: the gable of No 25 with stone heads on three floors, at the edge of an undated summer
// photograph in https://www.rightmove.co.uk/properties/163895519 (for looking only).
// Measured: the line of the fronts, the bays, eaves, ridge, stacks and rear wings in the
// Environment Agency survey of 11 December 2019.
// Estimates: no clear photograph of these fronts was found. Their bays, doors and windows follow
// Nos 19 to 23 next to them, placed by the bays and stacks of the survey.
const eaves = 9.75,
  ridge = 12.3,
  back = 10.2,
  far = 10.95,
  l = -10.2
const looks: Look[] = [
  greyLook,
  { ...greyLook, brick: coat('gault:#978a6f') },
  { ...yellowLook, brick: coat('gault:#a59876') },
  greyLook,
  { ...greyLook, brick: coat('gault:#8f836b') },
  { ...yellowLook, brick: coat('gault:#a09373') },
]
const paints = ['#27392f', '#5b2a2b', '#2b3350', '#22282b', '#6b2f2a', '#31463c']
const rear = (x: number, low: number, top: number, w = 0.92): Sash => ({ x, w, low, top, rise: 0.09 })
const plain = (x: number, low: number, top: number, w = 1): Sash => ({ x, w, low, top, head: 'none', sill: false }) // prettier-ignore

function twentyFive(k: Kit) {
  const r = rowParty[0]
  house(k, { l, r, v: farFront, look: greyLook, bays: farBays, tall: true, doors: [farDoor], single: [farDoor.x, -4.35], second: [farDoor.x, -6.35, -2.35], eaves: 9.2, paint: '#27303a', recess: 0.5, pipes: [r - 0.15] }) // prettier-ignore
  k.at(0, 0, -farFront, 0, () => porchFace(k, [farDoor.x], greyLook.stone))
  roof(k, { u: [l, r], v: [farFront, far], along: 'u', eaves: [9.2, 9.1], ridge: 11.9, at: 5.6, ends: ['gable', 'gable'], verge: 0.12, over: 0.2, cover: oldSlate, board: soot, gutter }) // prettier-ignore
  const line: [number, number][] = [[farFront, 9.2], [5.6, 11.9], [far, 9.1]] // prettier-ignore
  const at = [2.6, 7.6],
    levels: [number, number][] = [[1.3, 3.1], [4.5, 6.2], [7.3, 8.6]] // prettier-ignore
  // Seen from Auckland Road, X runs from the rear to the street.
  endWall(k, l, -1, line, greyLook, -0.6, [...at.flatMap((x) => levels.map(([a, b]) => plain(x, a, b))), plain(5.3, 9.5, 10.1, 0.5)]) // prettier-ignore
  k.at(l, 0, -far, -Math.PI / 2, () => {
    for (const x of at)
      for (const [a, b] of levels) {
        stoneHead(k, [[x, 1]], b, greyLook.stone, { h: 0.26, rise: 0.1 })
        k.box(x, a - 0.05, 0.03, 1.2, 0.11, 0.2, greyLook.stone)
      }
    k.box(5.3, 9.46, 0.02, 0.66, 0.08, 0.14, greyLook.stone)
  })
  endWall(k, r, 1, line, greyLook)
  front(k, [r, far], [l, far], 9.1, greyLook, { sashes: [1.6, 4.6, 7.6].flatMap((x) => [rear(x, 7.2, 8.5), rear(x, 4.4, 6), rear(x, 1.1, 2.9)]) }) // prettier-ignore
  rowStack(k, l + 0.42, [4.3, 6.8], 10, 13.6, 6)
  rowStack(k, r - 0.02, [4, 6.6], 10.2, 14.6, 8)
}

function rears(k: Kit) {
  const [a, b] = [rowParty[0], rowParty[6]]
  front(k, [b, back], [a, back], 8.95, greyLook, { sashes: rowParty.slice(1).flatMap((_, i) => [rear(b - rowParty[i] - 1.2, 7.2, 8.4, 0.8), rear(b - rowParty[i] - 1.2, 4.6, 6.1, 0.8)]) }) // prettier-ignore
  // Rear wings of the pairs, as on the map.
  for (const [u0, u1, v1, high] of [[-0.1, 4.9, 13.95, 6.6], [9.1, 12.95, 13.1, 6.4], [24, 27.7, 12, 6.2]]) // prettier-ignore
    range(k, { u: [u0, u1], v: [back, v1], look: greyLook, along: 'v', eaves: high - 1, ridge: high + 0.4, ends: ['plain', 'gable'], over: 0.16, skip: ['front'], cover: oldSlate, sashes: { back: [0.3, 0.7].flatMap((t) => [rear((u1 - u0) * t, 3.6, 4.9), rear((u1 - u0) * t, 1, 2.7)]) } }) // prettier-ignore
  // Lower strip at the east end.
  range(k, { u: [b, 32.3], v: [1.5, 5.4], look: greyLook, along: 'u', eaves: [2.7, 3.4], ridge: 3.45, at: 5.3, ends: ['plain', 'gable'], over: [0.12, 0], skip: ['left'], cover: oldSlate, sashes: { front: [rear(2.6, 1.1, 2.2)] }, doors: { front: [{ x: 1, w: 0.95, foot: 0.1, top: 2.2, deep: 0.12 }] }, more: { front: () => k.box(1, 1.15, -0.1, 0.95, 2.1, 0.05, '#4a5a50') } }) // prettier-ignore
}

export default {
  id: terrace.id,
  name: '25 to 37 Newmarket Road',
  view: [1136, -470.6, 1138.6, -483.4, 5],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    placed(k, terrace, () => {
      twentyFive(k)
      looks.forEach((look, i) => {
        const [a, b] = [rowParty[i], rowParty[i + 1]],
          door = rowFlights[i],
          bay = rowBays[i]
        house(k, { l: a, r: b, v: rowFront, look, bays: [bay], tall: true, doors: [door], single: [door.x], second: [door.x, bay.x], eaves, up: 0.3, paint: paints[i], pipes: i % 2 ? [] : [b - 0.12] }) // prettier-ignore
      })
      k.at(0, 0, -rowFront, 0, () => {
        const [p, ...rest] = rowDoors
        porchFace(k, [p], greyLook.stone)
        porchFace(k, rest.slice(0, 2), looks[1].stone)
        porchFace(k, rest.slice(2, 4), looks[3].stone)
        porchFace(k, rest.slice(4), looks[5].stone)
      })
      const [a, b] = [rowParty[0], rowParty[6]]
      roof(k, { u: [a, b], v: [rowFront, back], along: 'u', eaves: [eaves, 8.95], ridge, at: 5.3, ends: ['gable', 'gable'], verge: 0.1, over: 0.2, cover: oldSlate, board: soot, gutter }) // prettier-ignore
      const line: [number, number][] = [[rowFront, eaves], [5.3, ridge], [back, 8.95]] // prettier-ignore
      endWall(k, a, -1, line, greyLook)
      endWall(k, b, 1, line, greyLook)
      for (const i of [1, 3, 5]) rowStack(k, rowParty[i], [4, 6.6], 11, 14.6, 8)
      rears(k)
    })
    return true
  },
} satisfies BuildingDetail
