import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { along, gabledRange, rainpipe, roofSlope, wallFace } from './madingleyWest'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// A single pair in white paint in the 2009 council appraisal, between
// Lansdowne Road and what is now Eddington Avenue. The two short ends of
// the T and the narrow strip along the back are much lower in the EA DSM.
// https://www.greatercambridgeplanning.org/media/sdse15zx/suburbs-and-approaches-madingley-road.pdf#page=20
const paint = 'paintedStock:#f6f2e4',
  tiles = 'slate:#87898a',
  sill = 'stone:#d4cebf'
const eaves = 5,
  rise = 1.9

function windowLight(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.032, w + 0.167, h + 0.153, 0.083, '#747165')
  sashWindow(k, x, y, 0.077, w, h, 2, '#f4efe2')
  k.box(x, y - h / 2 - 0.07, 0.097, w + 0.31, 0.125, 0.232, sill, 0.073)
  k.box(x, y + h / 2 + 0.093, 0.042, w + 0.292, 0.154, 0.14, 'paintedStock:#dedacc')
}

function door(k: Kit, x: number, y: number, colour: string) {
  k.box(x, y - 0.073, 0.086, 1.216, 0.188, 0.31, sill)
  k.box(x, y + 1.022, 0.042, 1.098, 2.127, 0.094, '#756f62')
  k.box(x, y + 1.023, 0.106, 0.937, 2.049, 0.062, colour)
  for (const s of [-1, 1]) {
    k.box(x + 0.535 * s, y + 1.017, 0.121, 0.116, 2.097, 0.128, '#f6f1e3')
    k.box(x + 0.197 * s, y + 1.592, 0.146, 0.314, 0.661, 0.024, 'glass:#42505a')
    k.box(x + 0.197 * s, y + 0.596, 0.15, 0.334, 0.818, 0.041, 'enamel:#394941')
    for (const v of [0.188, 0.998]) k.box(x + 0.197 * s, y + v, 0.18, 0.375, 0.046, 0.041, colour)
  }
  k.box(x, y + 2.103, 0.108, 1.274, 0.131, 0.201, '#efe9d9')
  k.box(x, y + 2.215, 0.169, 1.395, 0.113, 0.473, 'slate:#767674', 0.121)
  k.box(x, y + 1.107, 0.166, 0.238, 0.071, 0.039, 'metal:#c1b186')
  k.box(x + Math.sign(x) * 0.389, y + 0.962, 0.183, 0.066, 0.114, 0.081, 'metal:#bba174')
}

function stack(k: Kit, [x, z]: Vec2, yaw: number) {
  k.at(x, 0, z, yaw, () => {
    k.box(0, 6.909, 0, 0.891, 1.141, 0.604, 'brick:#b5775c')
    k.box(0, 7.456, 0, 1.059, 0.174, 0.773, 'brick:#a76552')
    k.box(0, 7.574, 0, 0.921, 0.077, 0.681, sill)
    for (const u of [-0.213, 0.213]) {
      k.cyl(u, 7.804, 0, 0.116, 0.147, 0.428, '#af7056', 8)
      k.cyl(u, 8.013, 0, 0.143, 0.143, 0.071, '#ac6344', 8)
    }
  })
}

export default {
  id: 'w176206713',
  name: 'White cottages west of Lansdowne Road',
  view: [-2148.8, -1057.57, -2148.4, -1071, 2.6],
  eaves,
  roofRise: rise,
  wall: paint,
  roof: tiles,
  mass(k, site) {
    const [a, b, c, d, e, f, g, h] = site.points
    // Divide the long rear pitch at the corners of the two-storey block.
    const left = along(g, h, 0.545),
      right = along(f, e, 0.444)
    const west = along(left, right, 0.203175),
      east = along(left, right, 0.716917)
    gabledRange(k, [b, c, east, west], eaves, rise, paint, tiles, (edge, w) => {
      if (edge !== 2) k.box(0, 0.124, 0.013, w, 0.523, 0.068, 'paintedStock:#b9b4a7')
      if (edge === 0) {
        for (const s of [-1, 1]) {
          windowLight(k, s * 2.312, 3.928, 1.176, 1.282)
          windowLight(k, s * 1.479, 1.706, 1.346, 1.363)
          door(k, s * 3.288, 0.307, s === 1 ? 'enamel:#405b56' : 'enamel:#43585a')
          rainpipe(k, s * 4.066, 0.186, 4.948)
        }
      } else if (edge === 2) {
        windowLight(k, -1.962, 3.961, 1.092, 1.121)
        windowLight(k, 2.013, 3.961, 1.092, 1.121)
      } else {
        const u = edge === 1 ? -1 : 1
        windowLight(k, u * 1.32, 3.94, 0.979, 1.223)
        windowLight(k, u * 1.902, 1.673, 1.052, 1.22)
      }
    })
    stack(k, along(along(b, c, 0.435), along(west, east, 0.435), 0.5), Math.atan2(b[1] - c[1], c[0] - b[0]))

    const low = 2.255,
      peak = 2.981,
      slate = 'slate:#959495'
    roofSlope(k, f, g, left, right, low, peak, slate)
    roofSlope(k, h, a, west, left, low, peak, slate)
    roofSlope(k, d, e, right, east, low, peak, slate)
    wallFace(k, f, g, low, paint, (w) => {
      for (const x of [-6.578, -2.891, 1.641, 5.983]) windowLight(k, x, 1.231, 0.987, 1.056)
      for (const x of [-4.468, 3.686]) door(k, x, -0.072, 'enamel:#525f5e')
      k.box(0, low - 0.058, 0.086, w + 0.164, 0.116, 0.183, 'metal:#575857')
      rainpipe(k, -7.822, -0.179, low - 0.065)
    })
    for (const [p, q] of [
      [h, a],
      [d, e],
    ]) {
      wallFace(k, p, q, low, paint, (w) => {
        windowLight(k, 0, 1.312, w * 0.367, 1.072)
        k.box(0, low - 0.056, 0.075, w + 0.068, 0.112, 0.167, 'metal:#595956')
      })
    }
    for (const [p, q] of [
      [e, f],
      [g, h],
    ]) {
      wallFace(k, p, q, low, paint, (w) => {
        const peakX = w * (p === e ? 0.056 : 0.045)
        k.tri([-w / 2, low, 0], [w / 2, low, 0], [peakX, peak, 0], paint, [
          [0, 0],
          [w, 0],
          [peakX + w / 2, peak - low],
        ])
        windowLight(k, p === e ? -0.473 : 0.355, 1.322, 0.887, 0.871)
      })
    }
    return true
  },
} satisfies BuildingDetail
