import type { Kit } from '../kit'
import { level, pierced, sash, type Hole } from '../regional/groveParts'
import { threshold, walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The end block stands at right angles to its neighbour. Its three sets of
// picture windows look west and the short return with the smaller lights
// faces Cutter Ferry Lane. See the two Pocock + Shaw plans in the record.
const brick = 'stock:#ffe7cf'
const frame = '#f8f5eb'
const band = 'plaster:#f2efe6'
const guard = 'enamel:#3f484e'
const lights = ['glass:#6b7b85', 'glass:#53616b', 'glass:#878982', 'glass:#495a62']
const eaves = 10.9
const pitch = 2.67

function gallery(k: Kit, w: number) {
  for (const floor of [1, 2, 3, 4]) {
    const y = floor * pitch + 0.12
    k.box(w / 2, y - 0.125, 0.54, w, 0.25, 1.27, band)
    if (floor === 4) continue
    // Frosted panels between dark posts, with the handrail slightly above.
    k.box(w / 2, y + 0.47, 1.074, w - 0.12, 0.86, 0.046, 'glass:#737c7d')
    k.box(w / 2, y + 0.99, 1.076, w, 0.065, 0.091, guard)
    const count = Math.ceil(w / 2.04)
    for (let i = 0; i <= count; i++) {
      const x = 0.045 + ((w - 0.09) * i) / count
      k.box(x, y + 0.48, 1.102, 0.051, 0.99, 0.06, guard)
      if (i === 0 || i === count) {
        k.box(x, y + 0.46, 0.52, 0.047, 0.86, 1.08, 'glass:#667071')
        k.box(x, y + 0.99, 0.47, 0.064, 0.065, 1.12, guard)
      }
    }
  }
}

export default {
  id: 'w170216442',
  name: 'Pentlands Court from Cutter Ferry Lane',
  view: [1079.629, -757.623, 1077.29, -770.959, 4.9],
  eaves,
  roofRise: 0,
  mass(k, site) {
    level(k, site.points, eaves, '#706e69')
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      const gallerySide = i === 5 || i === 7 || i === 10
      const bay = i === 12 || i === 3 || i === 1
      k.at(-w / 2, 0, 0, 0, () => {
        const holes: Hole[] = []
        const light = (x: number, width: number, y: number, h: number, n: number, shade: number) => {
          holes.push({ x, w: width, y, h, deep: 0.1 })
          sash(k, x, y, width, h, -0.1, {
            cols: n,
            rows: 1,
            rail: false,
            frame: 0.084,
            paint: frame,
            glass: lights[shade % 4],
          })
          k.box(x, y - 0.02, 0.005, width + 0.076, 0.062, 0.204, frame)
        }
        const door = (x: number, y: number, main: boolean) => {
          const width = main ? 1.75 : 1.07
          holes.push({ x, w: width, y, h: 2.15, deep: 0.14 })
          sash(k, x, y, width, 2.15, -0.14, {
            cols: main ? 2 : 1,
            rows: 1,
            rail: false,
            glass: main ? 'glass:#374450' : '#a88462',
            paint: main ? guard : frame,
          })
          k.box(x + 0.19, y + 1.07, -0.051, 0.04, 0.42, 0.18, 'metal:#ded5be')
          k.box(x + width / 2 + 0.23, y + 1.27, 0.033, 0.16, 0.26, 0.081, guard)
          if (main) {
            k.box(x, y - 0.115, 0.011, 2.1, 0.252, 0.38, 'stone:#c1baad')
            k.box(x, y + 2.36, 0.53, 2.69, 0.13, 1.2, band)
          }
        }
        for (let floor = 0; floor < 4; floor++) {
          const y = 0.12 + floor * pitch
          if (bay) {
            // Two wide lights separated by a white infill panel. The middle
            // range is longer, with a separate vertical strip to the north.
            const left = i === 1 ? w - 7.48 : 0.12
            const end = w - 0.13
            const split = (left + end) / 2
            light((left + split) / 2, split - left - 0.16, y + 0.89, 1.26, 3, floor + i)
            light((split + end) / 2, end - split - 0.16, y + 0.89, 1.26, 3, floor + i + 1)
            k.box(split, y + 1.52, 0.013, 0.38, 1.28, 0.09, band)
            k.box((left + end) / 2, y + 2.36, 0.027, end - left + 0.27, 0.46, 0.22, band)
            if (!floor) {
              k.box((left + end) / 2, y + 0.18, 0.028, end - left, 0.35, 0.27, band)
              k.box((left + end) / 2, y + 0.44, 0.012, end - left - 0.16, 0.19, 0.042, '#595652')
            }
            if (i === 1) light(1.39, 1.03, y + 0.17, 2.04, 1, floor + 1)
          } else if (i === 4 || i === 11) {
            // The narrow end pane turns round the corner into the brick flank.
            const at = (d: number) => (i === 4 ? d : w - d)
            light(at(0.38), 0.52, y + 0.89, 1.26, 1, i + floor)
            k.box(at(0.39), y + 2.36, 0.018, 0.76, 0.46, 0.18, band)
            light(at(5.63), 1.34, y + 1.48, 0.7, 1, i + floor + 1)
            light(at(8.98), 1.07, y + 0.91, 1.22, 1, i + floor + 2)
          } else if (gallerySide) {
            const x = i === 7 ? 1.21 : i === 5 ? 4.97 : 2.3
            door(x, floor ? y : threshold(k, site, face, x - w / 2) + 0.11, false)
            light(x + 2.04, 1.69, y + 1.12, 1.03, 1, floor + i)
            if (i === 5) light(1.91, 1.22, y + 0.43, 1.7, 1, floor)
          } else if (i === 8) {
            if (!floor) door(w / 2, threshold(k, site, face, 0) + 0.08, true)
            else light(w / 2, 1.83, y + 0.09, 2.29, 2, floor)
          } else if (i === 6) light(w / 2, 1.14, y + 0.42, 1.72, 1, floor + 1)
        }
        if (gallerySide) gallery(k, w)
        if (i === 4 || i === 7 || i === 11)
          k.cyl(i === 11 ? 0.31 : w - 0.29, 5.31, 0.085, 0.046, 0.046, 10.74, 'metal:#716f67', 6)
        k.box(w / 2, eaves + 0.015, 0, w + 0.065, 0.089, 0.26, 'metal:#aaa7a0')
        pierced(k, [0, w], [base, eaves], brick, holes)
      })
    })
    return true
  },
} satisfies BuildingDetail
