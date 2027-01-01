import type { Kit } from '../kit'
import { onEdge, opening, wall, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { shopDoors, shopFront } from '../regional/newmarketStores'
import { lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Savills' letting photographs show the same hall behind both doors.
// The painted steel, roller case and suspended strips are permanent.
// https://assets.savills.com/properties/GB0405L55992/cb900fc37963d734394cf06fa87f3373_230_Newmarket_Road.pdf
const dark = '#323337',
  sheet = '#47494c',
  red = '#a33f38'

function hall(k: Kit) {
  lining(k, 14.798, 3.586, 9.885, '#c8c2b8', '#646364')
  // Red steel frames and the pale soffit glimpsed through the entrances.
  for (const z of [-2.142, -5.634, -9.136]) {
    k.box(0, 2.899, z, 14.72, 0.16, 0.151, red)
    for (const x of [-6.991, -0.612, 6.991]) {
      k.box(x, 1.425, z, 0.153, 2.85, 0.152, red)
      k.box(x, 0.122, z, 0.217, 0.244, 0.22, '#79342d')
    }
    for (const x of [-5.402, -2.21, 0.982, 4.174]) {
      for (const side of [-1, 1]) k.rod(x, 3.531, z, x + side * 1.587, 2.934, z, 0.034, red, 5)
      k.box(x, 2.692, z, 1.373, 0.054, 0.103, 'light:#e6e4ce')
      for (const side of [-1, 1]) k.box(x + side * 0.548, 2.781, z, 0.014, 0.142, 0.014, dark)
    }
  }
  k.box(-0.404, 1.297, -9.805, 2.123, 2.592, 0.041, '#868587')
  for (let i = 0; i < 12; i++) k.box(-0.404, 0.147 + i * 0.21, -9.778, 2.115, 0.026, 0.025, '#68686a')
}

// The dark screen continues above the eaves. The rib spacing and the
// height of the folded lip follow the two street views in June 2024.
// https://cambridgeretailpark-future.com/wp-content/uploads/2024/06/230-NMR-Banners-June-2024.pdf#page=3
function cladding(k: Kit, w: number, front: boolean) {
  const top = 4.683
  k.box(w / 2, 4.255, 0.069, w + 0.048, 0.868, 0.126, sheet)
  k.box(w / 2, top, 0.083, w + 0.066, 0.078, 0.197, dark)
  const n = Math.round(w / 0.204)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    const bottom = front && x > 2.333 && x < 6.023 ? 3.151 : front && x > 10.182 && x < 13.586 ? 2.383 : 0.224
    const mid = Math.max(bottom, 3.823)
    const tint = i % 4 ? '#55575a' : '#4f5357'
    k.box(x, (top + mid) / 2, 0.151, 0.046, top - mid, 0.055, tint)
    k.box(x, (mid + bottom) / 2, 0.019, 0.046, mid - bottom, 0.055, tint)
  }
  // Retain the fixing clips without claiming a current tenant.
  for (let i = 0; i < 5; i++) {
    const x = w * (front ? 0.428 + 0.117 * i : 0.21 + 0.132 * i)
    k.box(x, 4.525, 0.179, 0.156, 0.055, 0.052, dark)
  }
}

function entrance(k: Kit, s: Site) {
  const { ring, width: w } = s
  const low = s.grade(11.9, 0) + 0.203
  const load = opening(4.176, 3.587, s.grade(4.176, 0) + 0.074, 3.145, 0.496, dark)
  const door = opening(11.893, 3.324, low, 2.383, 0.492, dark)
  wall(k, s, ring[5], ring[6], {
    tops: 3.831,
    bands: [[4, coat('zinc:' + sheet)]],
    ops: [load, door],
  })
  cladding(k, w, true)
  k.at(w / 2, load.low, -0.504, 0, () => hall(k))
  const head = 2.452
  shopDoors(k, { ...load, top: head }, dark)
  shopDoors(k, door, dark)
  k.box(load.x, (head + load.top) / 2, -0.368, load.w, load.top - head, 0.241, dark)
  for (let j = 0; j < 9; j++) k.box(load.x, head + 0.041 + j * 0.076, -0.236, load.w, 0.058, 0.031, '#424447')
  for (const x of [3.296, 4.176]) k.box(x, 1.28, -0.394, 0.079, 2.347, 0.063, red)
  k.box(3.736, 0.171, -0.391, 0.928, 0.159, 0.068, red)
  for (const x of [1.475, 6.68, 9.942]) {
    k.box(x, 2.641, 0.065, 0.137, 0.219, 0.041, '#d1ccc2')
    k.box(x, 2.674, 0.091, 0.091, 0.053, 0.016, '#925a49')
  }
  const foot = s.grade(door.x, 2.3)
  const slope = Math.atan2(low - foot, 2.3)
  k.box(door.x, (foot + low) / 2 - 0.041, 1.13, 2.116, 0.082, 2.362, '#87857c', slope)
  for (const side of [-1, 1]) {
    const x = door.x + side * 1.019
    for (const [z, y] of [
      [0.074, low],
      [2.2, foot],
    ])
      k.box(x, y + 0.457, z, 0.033, 0.924, 0.034, dark)
    for (const y of [0.414, 0.906]) k.rod(x, low + y, 0.074, x, foot + y, 2.2, 0.021, '#48484a', 6)
  }
  onEdge(k, ring[6], ring[7], (len) => {
    cladding(k, len, false)
    k.box(3.277, 3.126, 0.068, 0.149, 0.268, 0.082, '#d3d1c7')
    k.box(len / 2, 0.276, 0.044, len, 0.152, 0.088, '#39383a')
  })
  onEdge(k, ring[7], ring[0], (len) => cladding(k, len, false))
}

export default {
  id: 'w171931858',
  name: '230 Newmarket Road',
  tenantUnverified: true,
  view: [1842.012, -632.012, 1835.4, -614.3, 2.85],
  mass: (k, site) => shopFront(k, site, 5, 3.831, entrance),
} satisfies BuildingDetail
