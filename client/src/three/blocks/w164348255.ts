import { ShapeUtils, Vector2 } from 'three'
import { threshold, walls } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import { closedBay, outer, rim, verge, zinc } from './highCrossYard'
import type { BuildingDetail } from './types'

// The west wall is seen from the bridleway. All the dark bays turn
// inwards towards the separate pale-roofed structure w164348300.
// https://basclub.org/wp-content/uploads/2021/09/MOU_Orchard_BAS_-_BAS_club_March_21-signed.pdf#page=1
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=131
const h = 2.385
export default {
  id: 'w164348255',
  name: 'British Antarctic Survey orchard service range',
  partOf: 'r2192010',
  view: [-2641.409, -968.996, -2625.993, -964.082, 1.425],
  eaves: h,
  roofRise: 0,
  wall: outer,
  roof: zinc,
  mass(k, site) {
    const points = site.points
    const roof = points.map(([x, z]): [number, number, number] => [x, h, z])
    for (const [a, b, c] of ShapeUtils.triangulateShape(
      points.map((p) => new Vector2(...p)),
      []
    ))
      k.tri(roof[a], roof[c], roof[b], zinc)
    walls(k, site, h, (face, base, i) => {
      const { w } = face
      const outside = i >= 8 || i === 0 || i === 1
      panel(k, 0, (h + base) / 2, 0, w, h - base, outside ? outer : '#4a4340')
      k.box(0, (0.23 + base) / 2, 0.012, w, 0.23 - base, 0.048, 'stone:#938d80')
      verge(k, w, h)
      const bays = i === 5 ? 5 : i === 7 ? 3 : i === 6 || i === 2 || i === 4 || i === 3 ? 1 : 0
      if (bays) {
        const pitch = w / bays
        for (let j = 0; j < bays; j++) {
          const x = (j + 0.5 - bays / 2) * pitch
          const floor = threshold(k, site, face, x)
          closedBay(
            k,
            x,
            floor,
            Math.min(pitch - 0.152, 2.87),
            h,
            ['#695150', '#725450', '#564443', '#695046'][(i + j) % 4]
          )
        }
      } else if (i >= 8) {
        // Keep the blind orchard wall and bridleway return low and continuous.
        const count = i === 9 ? 4 : 3
        for (let j = 1; j < count; j++) {
          const x = (j / count - 0.5) * w
          k.box(x, 1.23, 0.019, 0.114, 2.026, 0.076, 'stock:#cfc0a4')
        }
        k.box(0, 2.144, 0.036, w, 0.071, 0.109, 'stone:#b9afa1')
      }
      if ([0, 7, 9, 10].includes(i)) {
        const x = w / 2 - 0.246
        k.cyl(x, (h + base) / 2, 0.091, 0.046, 0.046, h - base, rim, 7)
      }
    })
    return true
  },
} satisfies BuildingDetail
