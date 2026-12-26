import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { onFront } from '../regional/parkerParts'
import { hoops, shelter } from '../regional/parkerPlan'
import { lightBicycle } from '../regional/stEdmundsCycles'
import type { BuildingDetail } from './types'

// Covered cycle parking in the grounds of Emmanuel College, behind the range on
// the drive. The map gives its use. No photograph was found. The 2022 height survey
// shows one nearly flat roof 2.6 m above the ground. The boards, the posts and the
// open side towards the college are plain estimates.
const { deep, hoop } = shelter,
  oak = 'matte:#75634c',
  boards = 'matte:#6a5a46',
  felt = 'matte:#5b5e60'

function mass(k: Kit, site: Feature) {
  onFront(k, site, shelter.edge, (w, base, grade) => {
    const bays = 4,
      floor = Math.max(grade(0.5, 0.2), grade(w - 0.5, 0.2)) + 0.02,
      [low, high] = [floor + 2.3, floor + 2.55],
      pitch = Math.atan2(high - low, deep)
    const height = high - base
    // Boards on three sides, on both faces of a frame.
    const boarded = (x: number, z: number, long: number, turned: boolean) =>
      k.at(x, 0, z, turned ? Math.PI / 2 : 0, () => {
        k.box(0, base + height / 2 - 0.06, 0, long, height - 0.12, 0.05, boards)
        for (let i = 0; i <= Math.round(long / 0.3); i++)
          for (const s of [-1, 1])
            k.box(
              (i / Math.round(long / 0.3) - 0.5) * (long - 0.05),
              base + height / 2 - 0.06,
              s * 0.032,
              0.05,
              height - 0.14,
              0.018,
              oak
            )
      })
    boarded(w / 2, -deep + 0.04, w - 0.02, false)
    for (const x of [0.04, w - 0.04]) boarded(x, -deep / 2, deep - 0.1, true)
    for (let i = 0; i <= bays; i++) {
      const x = 0.08 + (i / bays) * (w - 0.16)
      k.box(x, (base + low) / 2, -0.08, 0.11, low - base, 0.11, oak)
      k.box(x, (low + high) / 2 + 0.03, -deep / 2, 0.06, 0.14, deep - 0.06, oak, pitch)
    }
    k.box(w / 2, low - 0.05, -0.08, w, 0.16, 0.07, oak)
    k.box(w / 2, (low + high) / 2 + 0.13, -deep / 2, w + 0.3, 0.05, deep + 0.34, felt, pitch)
    k.box(w / 2, low + 0.1, 0.16, w + 0.32, 0.12, 0.04, oak)
    k.box(w / 2, (base + floor) / 2, -deep / 2, w - 0.1, floor - base, deep - 0.1, 'matte:#77736a')
    // Steel hoops with a few bicycles.
    const steel = 'metal:#9aa0a3'
    for (const [i, { x, bicycle }] of hoops(w).entries()) {
      for (const z of hoop) k.cyl(x, floor + 0.38, z, 0.024, 0.024, 0.78, steel, 8)
      k.rod(x, floor + 0.77, hoop[0], x, floor + 0.77, hoop[1], 0.024, steel, 8)
      if (!bicycle) continue
      k.at(x + 0.2, floor, -1.12, Math.PI / 2 + (i % 2) * Math.PI, () => lightBicycle(k, i * 4 + 1))
    }
  })
  return true
}

export default {
  id: 'w161131048',
  name: 'Cycle shelter, Emmanuel College',
  partOf: 'w161131065',
  view: [612.5, -9.5, 619.2, -19.8, 1.4],
  mass,
} satisfies BuildingDetail
