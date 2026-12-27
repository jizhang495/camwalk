import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pierced, sash, type Hole } from '../regional/groveParts'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The 1 m EA surface has a north–south crest and a longer fall to the
// west. Keep the extra strip in the game outline under that lower slope.
// Joinery on both gables is estimated. The street plan places the porch.
const wall = 'stock:#f4d9b8'
const cover = 'slate:#c09886'
const white = '#eeeade'
const charcoal = 'enamel:#454541'
const eaves = 5.9
const ridge = 8.1
const west = 4.29

// Interpolate between opposite ends of each gable and keep the two halves
// continuous where the west wing meets the main range.
function roof(k: Kit, points: Vec2[]) {
  const at = (n: number, y: number): P3 => [points[n][0], y, points[n][1]]
  const middle = (i: number, j: number): P3 => [
    (points[i][0] + points[j][0]) / 2,
    ridge,
    (points[i][1] + points[j][1]) / 2,
  ]
  const front = middle(1, 2)
  const rear = middle(3, 4)
  // Keep the courses parallel to the ridge on both sides. Include the
  // small offsets where the lower west roof meets the main one.
  const dx = rear[0] - front[0],
    dz = rear[2] - front[2]
  const length = Math.hypot(dx, dz)
  function uv([x, y, z]: P3): Vec2 {
    const u = ((x - front[0]) * dx + (z - front[2]) * dz) / length
    const run = ((x - front[0]) * dz - (z - front[2]) * dx) / length
    return [u, -Math.hypot(run, y - ridge)]
  }
  const slope = (p: P3, q: P3) => k.tri(p, q, rear, cover, [uv(p), uv(q), uv(rear)])
  slope(at(1, eaves), front)
  slope(at(0, eaves), at(1, eaves))
  slope(at(5, eaves), at(0, eaves))
  slope(at(4, eaves), at(5, eaves))
  slope(front, at(2, eaves))
  slope(at(2, eaves), at(3, eaves))
  sheet(k, [at(6, west), at(7, west), at(0, eaves), at(5, eaves)], 'slate:#b9927c')
  k.rod(...front, ...rear, 0.083, '#876353', 6)
}

export default {
  id: 'w170216433',
  name: 'Cutter Ferry Lane, west gable',
  partOf: 'w170216442',
  view: [1049.45, -766.764, 1051.309, -779.509, 2.7],
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    roof(k, site.points)
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      const gable = i === 1 || i === 3
      const lean = i >= 5
      const top = lean ? west : eaves
      k.at(-w / 2, 0, 0, 0, () => {
        const holes: Hole[] = []
        const casement = (x: number, y: number, width: number, h: number, cols = 2) => {
          holes.push({ x, y, w: width, h, deep: 0.123 })
          const tints = ['glass:#677482', 'glass:#445363', 'glass:#565c60']
          sash(k, x, y, width, h, -0.123, {
            paint: white,
            frame: 0.071,
            rail: false,
            cols,
            rows: 1,
            fine: true,
            glass: tints[(Math.round(x) + i + Math.floor(y)) % 3],
          })
          k.box(x, y - 0.034, -0.006, width + 0.125, 0.098, 0.259, 'stone:#d8ceba')
          if (width > 1.45) k.box(x, y + h - 0.325, -0.084, width - 0.115, 0.047, 0.041, white)
        }
        if (i === 1) {
          const x = 5.84
          const y = threshold(k, site, face, x - w / 2) + 0.095
          holes.push({ x, y, w: 1.66, h: 2.18, deep: 0.171, back: 'enamel:#335455' })
          k.box(x - 0.25, y + 0.99, -0.105, 0.975, 1.94, 0.086, '#385753')
          sash(k, x + 0.53, y + 0.09, 0.45, 1.99, -0.14, { cols: 1, rows: 1, rail: false, paint: white })
          sash(k, x - 0.25, y + 1.15, 0.71, 0.735, -0.057, { cols: 2, rows: 1, rail: false, paint: '#55736f' })
          k.box(x - 0.27, y + 0.85, -0.043, 0.31, 0.071, 0.049, 'metal:#c9b183')
          k.box(x + 0.09, y + 1.02, -0.015, 0.043, 0.21, 0.105, 'metal:#e6d0aa')
          for (const s of [-1, 1]) k.box(x + s * 0.84, y + 1.079, -0.018, 0.083, 2.2, 0.163, white)
          k.box(x, y - 0.091, 0.018, 1.92, 0.208, 0.402, 'stone:#c3b6a5')
          k.box(x, y + 2.27, 0.357, 2.76, 0.164, 0.95, white)
          k.box(x, y + 2.378, 0.373, 2.87, 0.073, 1.02, charcoal)
          casement(2.61, 0.94, 2.78, 1.34, 3)
          casement(10.92, 0.71, 4.38, 1.57, 4)
          casement(2.77, 3.84, 2.26, 1.35, 3)
          casement(5.86, 4.21, 0.98, 0.98)
          casement(8.57, 3.84, 1.78, 1.35)
          casement(12.27, 3.84, 2.41, 1.35, 3)
        }
        if (i === 2) {
          casement(2.46, 1.21, 1.19, 1.13)
          casement(5.42, 2.01, 1.18, 2.15)
          casement(8.27, 3.94, 1.61, 1.21)
        }
        if (i === 3) {
          casement(2.69, 0.22, 3.14, 2.14, 3)
          casement(7.61, 0.86, 2.58, 1.45, 3)
          casement(12.55, 1.18, 1.86, 1.14)
          casement(2.87, 3.85, 2.34, 1.36, 3)
          casement(7.63, 3.85, 1.98, 1.36)
          casement(11.88, 3.85, 2.12, 1.36, 3)
        }
        if (i === 4) casement(w / 2, 4.13, 0.94, 0.94)
        if (i === 5) casement(1.66, 1.21, 1.68, 1.09)
        if (i === 6) {
          casement(1.49, 1.57, 1.04, 0.78)
          casement(4.71, 1.32, 1.64, 0.97)
        }
        if (i === 7) casement(w / 2, 0.95, 1.91, 1.34, 3)
        pierced(k, [0, w], [base, top], wall, holes)
        if (i !== 1) k.box(w / 2, 0.126, 0.015, w + 0.032, 0.145, 0.065, 'brick:#896951')
        if (gable || i === 5 || i === 7) {
          const x = gable ? w / 2 : i === 5 ? 0 : w
          const high = gable ? ridge : eaves
          k.tri([0, top, 0], [w, top, 0], [x, high, 0], wall)
          for (const end of [0, w]) {
            if (end === x) continue
            k.box(
              (end + x) / 2,
              (top + high) / 2 - 0.064,
              0.049,
              Math.hypot(x - end, high - top) + 0.1,
              0.157,
              0.124,
              white,
              0,
              0,
              Math.atan((high - top) / (x - end))
            )
          }
        } else {
          k.box(w / 2, top - 0.092, 0.066, w + 0.095, 0.19, 0.156, white)
          k.box(w / 2, top - 0.076, 0.149, w + 0.156, 0.112, 0.133, charcoal)
          if (i === 2 || i === 6 || i === 4)
            k.cyl(0.27, (base + top) / 2, 0.086, 0.054, 0.054, top - base, charcoal, 7)
        }
      })
    })
    return true
  },
} satisfies BuildingDetail
