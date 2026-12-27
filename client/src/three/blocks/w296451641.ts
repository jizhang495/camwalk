import type { Vec2 } from '../../geo'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { boardedDoor, riverPaint } from './lidoEast'
import type { BuildingDetail } from './types'

// The western drum (w296451640) fixes the rake and the scale of the top cone.
// Compare the end of the pool in Open Door, summer 2021, p6, and the change
// to both rotundas reported by Cambridge City Council on 30 December 2025.
const eaves = 2.65
const ivory = '#e8ebdf'
const slate = 'slate:#696d6b'

export default {
  id: 'w296451641',
  name: 'Jesus Green Lido (east rotunda)',
  partOf: 'w296451642',
  view: [443, -1026.4, 437.1, -1022.7, 2.55],
  eaves,
  roofRise: 2.65,
  wall: '#3f8963',
  roof: slate,
  mass(k, site) {
    const n = site.points.length
    const x = site.points.reduce((sum, p) => sum + p[0], 0) / n
    const z = site.points.reduce((sum, p) => sum + p[1], 0) / n
    const ring = ([u, v]: Vec2, r: number, y: number): P3 => {
      const t = r / Math.hypot(u - x, v - z)
      return [x + (u - x) * t, y, z + (v - z) * t]
    }
    const peak: P3 = [x, 5.3, z]
    site.points.forEach((a, i) => {
      const b = site.points[(i + 1) % n]
      const e = ring(a, 4.75, 2.63),
        f = ring(b, 4.75, 2.63)
      const m = ring(a, 2.13, 4.09),
        p = ring(b, 2.13, 4.09)
      const c = ring(a, 2.32, 4.21),
        d = ring(b, 2.32, 4.21)
      // A ten-sided skirt, a shadow line below the cap and a rolled white edge.
      sheet(k, [e, f, p, m], slate)
      sheet(k, [m, p, d, c], '#696d68')
      sheet(k, [c, d, peak], ivory)
      sheet(k, [f, e, ring(a, 3.7, 2.59), ring(b, 3.7, 2.59)], '#d4d7ce')
      k.rod(...e, ...f, 0.062, ivory, 6)
      k.rod(...e, ...m, 0.032, 'metal:#525653', 5)
      k.rod(...c, ...d, 0.045, '#d3d6cf', 5)
      k.rod(...c, ...peak, 0.02, '#dce0dd', 4)
    })
    let along = 0
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      const painted = i >= 4 && i <= 7
      const entry = i === 9
      const wall = (l: number, r: number, foot: number) =>
        sheet(
          k,
          [
            [l, foot, 0],
            [r, foot, 0],
            [r, eaves, 0],
            [l, eaves, 0],
          ],
          '#41825e'
        )
      // The mapped link to the changing rooms meets the south-west panel.
      if (entry) {
        const sill = threshold(k, site, face, -0.24)
        wall(-w / 2, -0.87, base)
        wall(0.39, w / 2, base)
        wall(-0.87, 0.39, 2.23)
        k.box(-0.24, (sill + base) / 2, -0.05, 1.26, sill - base, 0.1, 'brick:#ae795e')
        boardedDoor(k, -0.24, 1.26, sill, 2.23, '#32654d')
      } else wall(-w / 2, w / 2, base)
      if (painted) {
        riverPaint(k, w, along, 0.26, 2.53)
        along += w
      }
      for (let j = 0; j < 8; j++) {
        const u = w * ((j + 0.5) / 8 - 0.5)
        if (entry && u > -1.04 && u < 0.56) continue
        if (j % 2 === 0 && !painted) k.box(u, 1.385, 0.003, w / 8, 2.25, 0.022, ivory)
        if (j) k.box(u - w / 16, 1.39, 0.019, 0.025, 2.25, 0.032, painted ? '#1a3c48' : '#387553')
      }
      if (!entry) k.box(0, (base + 0.26) / 2, 0.008, w + 0.023, 0.26 - base, 0.076, 'brick:#ba8162')
      k.box(0, 2.548, 0.012, w + 0.038, 0.102, 0.095, ivory)
      k.box(-w / 2, 1.37, 0.023, 0.069, 2.31, 0.074, painted ? '#1f4655' : '#39734f')
    })
    k.cyl(x, 5.54, z, 0.033, 0.069, 0.65, 'metal:#deded7', 8)
    k.cyl(x, 5.28, z, 0.084, 0.164, 0.13, 'metal:#bdbeb6', 8)
    return true
  },
} satisfies BuildingDetail
