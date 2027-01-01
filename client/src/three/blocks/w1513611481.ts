import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { onFacet } from '../regional/homeFronts'
import { glazed, pitched } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D06 B784-01, Music Block. The courtyard and pitches give a
// view of three ridges, with the highest over the long west wing.
// https://www.perse.co.uk/our-school/facilities/
const brick = coat('gault:#c6af8b')
const slate = 'slate:#717880'
const trim = 'metal:#66696a'
const frame = 'metal:#dfded4'
const eaves = 6.43
const ridge = 8.97

function light(k: Kit, x: number, i: number) {
  // Paired casements set together between the deep brick piers.
  for (const h of [0.82, 3.71])
    glazed(k, x, h, 1.43, 2.04, {
      frame,
      glass: i % 3 ? 'streetWindow:#697882' : 'glass:#55656d',
      lights: 2,
      transom: 0.71,
      sill: 'castConcrete:#cdc5ad',
    })
}

function entrance(k: Kit, x: number, awning: boolean) {
  const dark = 'metal:#343941'
  k.box(x, 1.356, 0.008, 3.52, 2.75, 0.086, dark)
  for (const d of [-1.27, -0.425, 0.425, 1.27]) {
    const low = Math.abs(d) < 0.5 ? 0.23 : 0.061
    sheet(k, x + d - 0.382, x + d + 0.382, low, 2.25, 0.057, 'glass:#586772')
    sheet(k, x + d - 0.382, x + d + 0.382, 2.34, 2.68, 0.057, 'glass:#83939d')
  }
  for (const d of [-0.127, 0.127]) k.box(x + d, 1.16, 0.099, 0.033, 0.661, 0.074, frame)
  if (awning) {
    k.box(x, 2.878, 0.547, 4.47, 0.197, 1.26, dark)
    for (let d = -2; d <= 2; d++) k.box(x + d, 2.751, 0.547, 0.052, 0.083, 1.18, frame)
  }
  glazed(k, x, 3.58, 3.138, 2.22, { frame, lights: 4, transom: 0.66, glass: 'streetWindow:#62727b' })
}

function block(k: Kit, p: Vec2[]) {
  for (const [i, a] of p.entries()) {
    onFacet(k, a, p[(i + 1) % p.length], (w) => {
      // Only the west part of this return clears the PER Block.
      if (i === 4) {
        panel(k, 0, 7.52, -0.48, eaves, 0, brick)
        return
      }
      panel(k, 0, w, -0.48, eaves, 0, brick)
      if (i !== 10 && i !== 5) k.box(w / 2, 0.273, 0.015, w, 0.129, 0.078, 'castConcrete:#a8a094')
      if (i === 10 || i === 5) {
        const centre = i === 10 ? w / 2 : 6.33
        entrance(k, centre, i === 10)
        for (const offset of [-3.83, 3.83]) light(k, centre + offset, 0)
        if (i === 5) light(k, w - 1.96, 1)
      } else if (w > 5) {
        const n = i === 11 ? 7 : Math.round(w / 3.66)
        for (let j = 0; j < n; j++) light(k, ((j + 0.5) * w) / n, i + j)
      }
      if (w > 8) k.cyl(0.36, 3.22, 0.065, 0.054, 0.054, 6.56, trim, 7)
    })
  }
  onFacet(k, p[0], p[1], () => {
    function wing(x: number, v: number, yaw: number, w: number, d: number, h: number, hips?: Vec2) {
      k.at(x, 0, -v, yaw, () =>
        pitched(k, {
          w,
          d,
          eaves,
          ridge: h,
          finish: slate,
          wall: brick.tint,
          trim,
          hips,
          over: 0.26,
          verge: 0.125,
        })
      )
    }
    wing(6.51, 14.153, Math.PI / 2, 14.153, 6.51, ridge)
    wing(17.41, 18.22, 0, 10.84, 6.147, 8.94)
    wing(28.157, 20.11, Math.PI / 2, 8.046, 4.294, 8.18, [0, 2.4])
    k.box(14.71, eaves - 0.038, -10.56, 3.76, 0.13, 3.34, trim)
  })
}

export default {
  id: 'w1513611481',
  partOf: 'w648181527',
  name: 'Music Block',
  view: [1355.77, 2556.2, 1363.28, 2547.92, 3.7],
  wall: brick.tint,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    block(k, b.points)
    return true
  },
} satisfies BuildingDetail
