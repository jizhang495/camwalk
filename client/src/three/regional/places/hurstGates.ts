import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { clump } from '../../plants'
import { coat } from '../homeFinish'
import { casement } from '../homeFronts'
import { homePlans } from '../homePlan'
import { paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { at, doors, frontRail, yard, yaw } from './plans/hurstGates'

const black = 'enamel:#303138'
const tile = coat('plain:#79513f').tint

// The five gable uprights rise behind the bay cap. Each wing has a
// different width, but the narrower outer panels line up with the teeth.
function gable(k: Kit, left: number, right: number, z: number) {
  const x = (left + right) / 2,
    wide = right - left
  k.box(x, 5.391, z + 0.022, wide - 0.373, 0.153, 0.064, black)
  for (let i = -2; i <= 2; i++) {
    const h = 1.951 - Math.abs(i) * 0.534
    k.box(x + wide * i * 0.122, 5.462 + h / 2, z + 0.023, 0.126, h, 0.054, black)
  }
  const pipe = left + 0.144
  k.box(pipe, 2.658, z + 0.065, 0.069, 5.321, 0.077, 'enamel:#252829')
}

// The small shared dormer sits over the storm porch.
function porch(k: Kit) {
  const front = 0.476,
    back = -1.203
  const h0 = 2.317,
    h1 = 4.813
  const deep = Math.hypot(h1 - h0, front - back)
  // Recess the tiling between the two brick returns at 5.931 and 11.104 m.
  const width = 11.104 - 5.931
  const mid = 5.931 + width / 2
  k.box(mid, (h0 + h1) / 2, (front + back) / 2, width, 0.114, deep, tile, Math.atan2(h1 - h0, front - back))
  k.box(mid, 2.29, front, width, 0.139, 0.109, black)
  k.box(8.457, 1.056, 0.14, 0.266, 2.415, 0.371, masonry('brick:#87432e'))
  const centre = 8.291
  k.box(centre, 3.84, -0.727, 1.662, 1.13, 1.013, masonry('render:#9b9a92'))
  k.box(centre, 4.449, -0.653, 1.829, 0.111, 1.34, black)
  casement(k, centre, 3.451, 1.496, 0.923, -0.195, 3, 'plain', '#e5e1d6', 7)
  k.box(centre, 3.414, -0.152, 1.597, 0.066, 0.115, 'enamel:#d9d6c9')
  // Pitched hood above the narrower bicycle store on the left.
  const rise = 1.189,
    run = 0.679
  k.box(0.706, 2.862, 0.129, 1.612, 0.083, Math.hypot(rise, run), tile, Math.atan2(rise, run))
  k.box(0.703, 2.252, 0.454, 1.595, 0.102, 0.088, black)
}

function joinery(k: Kit) {
  const board = 'weatheredOak:#494b4a',
    strap = 'metal:#aeaaa2'
  for (const [u, v, z] of doors) {
    const n = Math.ceil((v - u) / 0.101),
      step = (v - u) / n
    const h = z > 0 ? 1.987 : 1.914
    for (let i = 0; i < n; i++)
      k.box(u + (i + 0.5) * step, h / 2 - 0.006, z, step - 0.002, h + 0.095, 0.086, board)
    k.box((u + v) / 2, h, z, v - u, 0.077, 0.111, black)
    const l = u < 0.3 ? u + 0.134 : v - 0.134
    for (const low of [0.167, h - 0.114]) k.box(l, low, z + 0.052, 0.239, 0.044, 0.022, strap)
    k.box(u < 0.3 ? v - 0.076 : u + 0.076, 0.958, z + 0.069, 0.044, 0.06, 0.047, black)
  }
}

function boundary(k: Kit) {
  const [[x0, z0], [x1, z1]] = frontRail
  const n = Math.hypot(x1 - x0, z1 - z0),
    angle = Math.atan2(z0 - z1, x1 - x0)
  k.at(x0, terrainHeight(x0, z0), z0, angle, () => {
    for (const x of [0, n / 2, n]) k.box(x, 0.184, 0, 0.069, 0.616, 0.073, 'weatheredOak:#795b42')
    k.box(n / 2, 0.398, -0.031, n + 0.087, 0.106, 0.039, 'weatheredOak:#715039')
    for (let i = 0; i < 17; i++) {
      const x = 0.213 + i * 0.123 + 0.047 * Math.sin(i * 1.69)
      const z = -0.181 + 0.107 * Math.cos(i * 4.19)
      const h = 0.394 + 0.146 * Math.sin(i * 4.31)
      clump(k, [x, -0.054, z], h, 0.217, i % 2 ? '#a2a151' : '#86974d', { seed: i, cards: 6 })
    }
  })
  const [x, z] = at(3.282, 5.929)
  k.at(x, terrainHeight(x, z), z, yaw, () => {
    k.box(0, 0.219, 0, 0.17, 0.657, 0.134, 'castConcrete:#c3b9ab')
    k.box(0, 0.419, 0.073, 0.148, 0.207, 0.015, 'enamel:#60809a')
    for (const i of [-1, 1]) k.box(0, 0.419 + 0.074 * i, 0.087, 0.102, 0.034, 0.011, 'enamel:#bbc7c8')
  })
}

export default {
  *paint(k) {
    const [left, right] = homePlans.get('w170739031')!
    const [x, z] = at(0, 0)
    k.at(x, left.datum, z, yaw, () => {
      gable(k, 1.462, 5.931, 0)
      gable(k, 11.104, 15.951, 0.048)
      porch(k)
      joinery(k)
    })
    const r = right.frame
    k.at(r.x, right.datum, r.z, yaw, () => paintStack(k, right, 2.195, 3.222, 7.98, 3))
    yield
    boundary(k)
    yield* paintYard(k, yard)
  },
} satisfies Place
