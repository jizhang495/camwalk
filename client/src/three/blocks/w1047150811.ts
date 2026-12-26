import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

const limestone = 'portland:#f4ecdc'
const oak = '#b7824d'
const copper = 'metal:#af8c80'
const soffit = 3.21
const ledge = 10.36

// One frame spans both rooms. Each oak light has a bank of inclined blades
// on its right, set back from the leading edge of the limestone reveal.
function lantern(k: Kit) {
  const x = 3.04
  k.box(x, 6.64, 0.048, 2.75, 5.62, 0.128, '#46382d')
  for (const s of [-1, 1]) {
    k.box(x + s * 1.365, 6.64, 0.138, 0.106, 5.79, 0.294, limestone)
    k.box(x, 6.64 + s * 2.84, 0.14, 2.63, 0.112, 0.298, limestone)
    k.box(x + s * 1.26, 6.64, 0.145, 0.096, 5.56, 0.092, oak)
    k.box(x, 6.64 + s * 2.735, 0.145, 2.42, 0.097, 0.09, oak)
    const y = 6.64 + s * 1.48
    panel(k, x - 0.41, y, 0.129, 1.602, 2.418, s === 1 ? 'glass:#526c86' : 'glass:#3a4756')
    k.box(x + 0.514, y, 0.147, 0.246, 2.417, 0.095, oak)
    for (let i = -8; i <= 8; i++) {
      k.box(x + 0.92, y + i * 0.141, 0.172, 0.578, 0.048, 0.126, '#a97645', 0.39)
    }
  }
  k.box(x, 6.64, 0.146, 2.427, 0.538, 0.098, '#966438')
  for (const dy of [-0.16, 0, 0.16]) k.box(x, 6.64 + dy, 0.197, 2.413, 0.15, 0.016, oak)
}

// Both upper footprints follow the skew passage wall. The projecting
// storeys carry over the footway, leaving the mapped ground plan intact.
function upper(k: Kit, ring: Vec2[], top: boolean) {
  const y = top ? 12.5 : ledge
  const corners = ring.map(([x, z]): [number, number, number] => [x, y, z])
  k.tri(corners[0], corners[1], corners[2], 'metal:#93877e')
  k.tri(corners[0], corners[2], corners[3], 'metal:#93877e')
  for (const [i, a] of ring.entries()) {
    const b = ring[(i + 1) % ring.length]
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      if (top) {
        k.box(w / 2, 11.43, -0.081, w + 0.021, 2.14, 0.162, copper)
        k.box(w / 2, 12.38, -0.009, w + 0.134, 0.25, 0.163, 'metal:#99776c')
        k.box(w / 2, 12.15, -0.038, w + 0.055, 0.235, 0.117, 'metal:#ae8672')
        for (let x = 0.31; x < w; x += 0.535) {
          if (i !== 2 || x < 2.26 || x > 5.44) {
            k.box(x, 11.18, 0.011, 0.027, 1.72, 0.038, 'metal:#886e64')
          }
        }
        if (i === 2) {
          k.box(3.84, 11.18, 0.036, 3.17, 1.632, 0.096, oak)
          for (const [x, width] of [
            [2.84, 0.95],
            [3.81, 0.538],
            [4.79, 1.012],
          ]) {
            panel(k, x, 11.18, 0.091, width, 1.41, 'glass:#50667a')
            for (const s of [-1, 1])
              k.box(x + s * (width / 2 + 0.026), 11.18, 0.11, 0.045, 1.47, 0.046, '#c59057')
          }
        }
      } else {
        k.box(w / 2, 6.83, -0.131, w + 0.031, 6.69, 0.262, 'stock:#e8d9c0')
        k.box(w / 2, 3.35, -0.064, w + 0.043, 0.28, 0.161, limestone)
        k.box(w / 2, 10.21, -0.04, w + 0.114, 0.298, 0.214, limestone)
        k.box(w / 2, 10.35, 0.012, w + 0.284, 0.091, 0.339, limestone)
        k.box(w / 2, 10.404, 0.018, w + 0.305, 0.026, 0.344, 'metal:#77736c')
        if (i === 2) lantern(k)
      }
    })
  }
}

export default {
  id: 'w1047150811',
  name: 'Holy Trinity south extension',
  view: [201.6, -197.3, 190.3, -195.08, 5.8],
  eaves: soffit,
  roofRise: 0,
  wall: limestone,
  roof: limestone,
  facade(k, { x, z, w }) {
    if (z < -199) return true
    const length = x > 189 ? 4.046 : w
    const start = -w / 2
    panel(k, start + length / 2, 0.088, 0.015, length, 0.175, 'portland:#b7ad9c')
    for (let dx = 1.54; dx < length; dx += 1.54) {
      panel(k, start + dx, 1.69, 0.017, 0.012, 3.015, '#c7beaf')
    }
    if (x > 189) {
      for (const dx of [0.96, 2.27]) {
        k.box(start + dx, 2.146, 0.024, 0.425, 1.922, 0.071, 'enamel:#302b28')
        panel(k, start + dx, 2.146, 0.067, 0.316, 1.796, 'glass:#253240')
        k.box(start + dx, 1.174, 0.056, 0.442, 0.034, 0.12, 'metal:#59493d')
      }
    }
    if (z > -194) {
      // Flush access panel and service joints under the soffit.
      panel(k, -2.25, 1.169, 0.029, 1.228, 2.338, 'metal:#665e56')
      k.box(-2.25, 1.177, 0.041, 1.166, 2.264, 0.042, 'enamel:#a89c8b')
      k.box(-1.8, 1.08, 0.093, 0.035, 0.327, 0.065, 'metal:#827a6d')
      for (const dx of [-2.27, 0, 2.27]) {
        k.cyl(dx, soffit - 0.011, 0.803, 0.093, 0.093, 0.025, 'metal:#8d8677', 12)
        k.cyl(dx, soffit - 0.024, 0.803, 0.073, 0.073, 0.009, '#fff8df', 12)
      }
    }
    return true
  },
  extra(k, { points: [nw, sw, se, , ne] }) {
    const left: Vec2 = [183.97, -190.408]
    const right: Vec2 = [190.9, -192.46]
    const below = ([x, z]: Vec2): [number, number, number] => [x, soffit, z]
    k.tri(below(sw), below(right), below(left), limestone)
    k.tri(below(sw), below(se), below(right), limestone)
    upper(k, [nw, left, right, ne], false)
    upper(
      k,
      [
        [181.2, -198.96],
        [184.4, -190.88],
        [190.23, -192.63],
        [188.74, -200.37],
      ],
      true
    )
  },
} satisfies BuildingDetail
