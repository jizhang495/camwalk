import { cottages } from '../regional/causewayCottages'
import { endWall, placed, range, sootyLook, type Vec2 } from '../regional/causewayParts'
import { east } from '../regional/causewayPlan'
import type { BuildingDetail } from './types'

// Three cottages on the east side of James Street, of the middle of the nineteenth century.
//
// Read: the Kite Conservation Area Appraisal (draft of 26 November 2013), on the side streets of Newmarket Road:
// mostly two storeys, gault brick, slate roofs and sashes.
// Measured: eaves, ridge and rear wings in the Environment Agency survey of 11 December 2019.
// Estimates: no dated photograph of these fronts was found, so all doors, windows and colours are estimates.
const [eaves, ridge, at, depth, back] = [5.3, 6.95, 3.1, 6.3, 5.1]
const end: Vec2[] = [[0, eaves], [at, ridge], [depth, back]] // prettier-ignore

export default {
  id: east.id,
  name: 'Cottages on the east side of James Street',
  view: [991.8, -418.6, 999.7, -418, 2.6],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    placed(k, east, () => {
      cottages(k, {
        homes: [
          { from: 0, to: 4.9, paint: '#3c5a4c' },
          { from: 4.9, to: 9.8, flip: true, paint: '#26303c', white: true },
          { from: 9.8, to: 14.65, paint: '#7c3530', plain: true },
        ],
        depth,
        eaves,
        ridge,
        at,
        back,
        stacks: [0.36, 4.9, 9.8, 14.3],
      })
      endWall(k, 0, -1, end, sootyLook)
      endWall(k, 14.65, 1, end, sootyLook)
      range(k, { u: [0.02, 14.6], v: [depth, 10.8], look: sootyLook, along: 'u', eaves: [4.6, 3.1], ridge: 4.65, at: depth + 0.1, over: [0, 0.16], ends: ['plain', 'plain'], skip: ['front'], sashes: { back: [2.4, 7.3, 12.2].map((x) => ({ x, w: 1.1, low: 0.9, top: 2.2, cols: 2, rows: 1 })) } }) // prettier-ignore
      range(k, { u: [2.05, 6.2], v: [10.8, 15.7], look: sootyLook, along: 'v', eaves: 2.8, ridge: 3.9, ends: ['plain', 'gable'], skip: ['front'], over: 0.14, sashes: { right: [{ x: 2.4, w: 1.1, low: 0.9, top: 2.1, cols: 2, rows: 1 }] } }) // prettier-ignore
    })
    return true
  },
} satisfies BuildingDetail
