import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { elevation, fall, pane } from './jesusNorthernGrounds'
import type { BuildingDetail } from './types'

// U-shaped building west of the tennis courts. See the site plan for the
// two rooflights and Jesuan News, Spring 2006 p8, for the sedum slopes.
// https://www.jesus.cam.ac.uk/sites/default/files/inline/files/Sculpture%20map.pdf
const brick = 'stock:#dec7a5',
  sedum = 'foliage:#8d7d52',
  flashing = 'metal:#686458'
const eave = 2.9,
  top = 4.2
function shedRoof(k: Kit, p: Vec2[]) {
  // Project the two inner walls to the rear return of the planted roof.
  const left: Vec2 = [337.97, -751.28],
    right: Vec2 = [347.67, -748.48]
  fall(k, p[6], p[7], p[0], left, eave, top, sedum)
  fall(k, p[4], p[5], right, p[3], eave, top, 'foliage:#958258')
  fall(k, p[5], p[6], left, right, eave, top, 'foliage:#7d794e')
  k.convexGround([p[1], p[2], right, left], top, '#797772')
  elevation(k, p[1], p[2], () => {
    for (const x of [-1.82, 1.82]) {
      k.box(x, top + 0.063, -3.1, 2.19, 0.18, 2.3, flashing)
      for (const side of [-1, 1]) k.box(x + side * 0.49, top + 0.159, -3.1, 0.89, 0.093, 2.05, 'glass:#8196a0')
    }
  })
  for (const i of [0, 1, 2])
    elevation(k, p[i], p[i + 1], (w) => {
      k.box(0, (top + eave) / 2, -0.085, w, top - eave, 0.17, '#756956')
      k.box(0, top - 0.04, 0, w, 0.105, 0.18, flashing)
    })
  for (const i of [7, 3])
    elevation(k, p[i], p[(i + 1) % 8], (w) => {
      const peak = ((i === 7 ? 1 : -1) * w) / 2
      k.tri([-w / 2, eave, 0], [w / 2, eave, 0], [peak, top, 0], brick)
      k.box(
        0,
        (eave + top) / 2,
        0,
        Math.hypot(w, top - eave) + 0.055,
        0.136,
        0.18,
        flashing,
        0,
        0,
        Math.atan((top - eave) / (2 * peak))
      )
    })
}

function light(k: Kit, x: number, wide: boolean, shade: boolean) {
  const w = wide ? 2.42 : 1.54,
    h = wide ? 1.08 : 0.66,
    y = 2.37 - h / 2
  k.box(x, y, 0.034, w, h, 0.1, '#423e33')
  pane(k, x, y, 0.096, w - 0.138, h - 0.136, shade ? 'glass:#495b60' : 'glass:#67787a')
  k.box(x, y, 0.119, 0.054, h, 0.05, flashing)
  if (wide) k.box(x, y + 0.22, 0.128, w, 0.055, 0.047, flashing)
  k.box(x, y - h / 2, 0.073, w + 0.14, 0.104, 0.21, 'stone:#bba98c')
}

function workshopDoor(k: Kit, x: number, y: number, wide = false) {
  const width = wide ? 3.2 : 1.08,
    h = wide ? 2.56 : 2.32
  k.at(x, y, 0.02, 0, () => {
    k.box(0, h / 2, 0, width + 0.24, h, 0.085, '#352d24')
    const n = wide ? 2 : 1
    for (let i = 0; i < n; i++) {
      const cx = width * ((i + 0.5) / n - 0.5)
      k.box(cx, h / 2, 0.065, width / n - 0.04, h - 0.08, 0.065, '#57604d')
      for (let j = 1; j < 6; j++)
        k.box(cx + (width / n) * (j / 6 - 0.5), h / 2, 0.1, 0.024, h - 0.095, 0.021, '#404b3d')
      k.box(cx, 1.74, 0.115, width / n - 0.21, 0.56, 0.058, '#b1a787')
      pane(k, cx, 1.74, 0.157, width / n - 0.31, 0.47, 'glass:#435254')
      k.box(wide ? (i ? 0.093 : -0.093) : 0.39, 1.03, 0.159, 0.054, 0.26, 0.071, flashing)
    }
    k.box(0, h + 0.06, 0.063, width + 0.35, 0.126, 0.17, flashing)
    k.box(0, -0.048, 0.073, width + 0.15, 0.159, 0.235, 'stone:#aeaa9a')
  })
}
export default {
  id: 'w161063765',
  name: 'Gardeners’ Workshop, Jesus College',
  partOf: 'w161063724',
  view: [334, -713.5, 341.167, -744.058, 1.9],
  wall: brick,
  roof: '#6e6759',
  eaves: eave,
  roofRise: 0, // The level ceiling closes the U below the three separate falls.
  facade: () => true,
  extra(k, b) {
    const p = b.points
    shedRoof(k, p)
    for (const [i, a] of p.entries())
      elevation(k, a, p[(i + 1) % 8], (w) => {
        k.box(0, 0.045, 0.016, w, 0.51, 0.056, 'stock:#aa9175')
        k.box(0, 2.848, 0.05, w + 0.065, 0.15, 0.19, flashing)
        if (i === 0) {
          workshopDoor(k, -6.72, 0.02, true)
          workshopDoor(k, -1.94, 0.02, true)
          light(k, 2.26, true, true)
          light(k, 6.74, true, false)
        } else if (i === 1) {
          workshopDoor(k, -3.8, 0.03)
          light(k, -0.3, true, true)
          light(k, 3.05, true, false)
        } else if (i === 2) {
          for (const x of [-5.74, -1.86, 2.02, 5.9]) workshopDoor(k, x, 0.025, true)
        } else if (i === 3) {
          light(k, 0, true, false)
        } else if (i === 4) {
          for (const x of [-11.3, -7.7, 3.7, 7.3, 10.9]) light(k, x, false, x > 5)
        } else if (i === 5) {
          for (const x of [-6.92, -3.95, 3.95, 6.92]) light(k, x, false, x < 0)
        } else if (i === 6) {
          workshopDoor(k, 5.3, -0.024)
          for (const x of [-12.9, -9.48, -3.3, 0.12, 9.55, 12.97]) light(k, x, x > 0, x < -5 || x > 10)
        } else {
          workshopDoor(k, -1.46, 0.015)
          light(k, 0.98, true, true)
        }
        if (w > 12)
          for (const s of [-1, 1]) k.cyl(s * (w / 2 - 0.31), 1.39, 0.113, 0.056, 0.056, 2.91, flashing, 7)
      })
  },
} satisfies BuildingDetail
