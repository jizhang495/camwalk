import { cottages } from '../regional/causewayCottages'
import { endWall, placed, range, sootyLook, type Vec2 } from '../regional/causewayParts'
import { west } from '../regional/causewayPlan'
import type { BuildingDetail } from './types'

// Four cottages on the west side of James Street, of the middle of the nineteenth century.
//
// Read: the Kite Conservation Area Appraisal (draft of 26 November 2013), on the side streets of Newmarket Road:
// mostly two storeys, gault brick, slate roofs and sashes.
// Measured: eaves, ridge and the long rear slope in the Environment Agency survey of 11 December 2019.
// Estimates: no dated photograph of these fronts was found, so all doors, windows and colours are estimates.
const [eaves, ridge, at, depth, back] = [5.0, 6.6, 2.8, 7.6, 4.6]
const end: Vec2[] = [[0, eaves], [at, ridge], [depth, back]] // prettier-ignore

export default {
  id: west.id,
  name: 'Cottages on the west side of James Street',
  view: [996.4, -425.2, 989, -425, 2.6],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    placed(k, west, () => {
      cottages(k, {
        homes: [
          { from: 0, to: 4.05, paint: '#2f4a5e' },
          { from: 4.05, to: 8.15, flip: true, paint: '#e4e0d4', plain: true },
          { from: 8.15, to: 12.25, paint: '#6b2f2c', white: true },
          { from: 12.25, to: 16.3, flip: true, paint: '#38483a' },
        ],
        depth,
        eaves,
        ridge,
        at,
        back,
        stacks: [0.36, 4.05, 8.15, 12.25, 15.94],
      })
      endWall(k, 0, -1, end, sootyLook)
      endWall(k, 16.3, 1, end, sootyLook)
      range(k, { u: [0.02, 13.95], v: [depth, 9.3], look: sootyLook, along: 'u', eaves: [3.4, 2.7], ridge: 3.45, at: depth + 0.1, over: [0, 0.14], ends: ['plain', 'plain'], skip: ['front'], sashes: { back: [2, 5.5, 9.6, 12.4].map((x) => ({ x, w: 1, low: 0.9, top: 2.1, cols: 2, rows: 1 })) } }) // prettier-ignore
    })
    return true
  },
} satisfies BuildingDetail
