import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, walls } from '../regional/placeParts'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail } from './types'

const eaves = 8.8
const navy = 'enamel:#203e60',
  metal = 'metal:#7b8589',
  frame = 'metal:#4d5357',
  clad = 'metal:#b7bcb9'

// The flat portion covers the projecting entrance and rear loading
// appendages. The rolled roof springs above it across the short axis.
function deck(k: Kit, site: Feature) {
  const ring = site.points.map(([x, z]) => new Vector2(x, z))
  for (const [i, j, m] of ShapeUtils.triangulateShape(ring, [])) {
    const [a, b, c] = [i, j, m].map((q) => site.points[q])
    const up = (b[0] - a[0]) * (c[1] - a[1]) < (b[1] - a[1]) * (c[0] - a[0])
    const second = up ? b : c,
      third = up ? c : b
    k.tri([a[0], eaves, a[1]], [second[0], eaves, second[1]], [third[0], eaves, third[1]], metal)
  }
}

function vault(k: Kit, w: number) {
  const y = (x: number) => eaves + 1.8 * (1 - ((2 * x) / w) ** 2)
  for (let j = 0; j < 18; j++) {
    const a = (j / 18 - 0.5) * w,
      b = ((j + 1) / 18 - 0.5) * w,
      l = y(a),
      r = y(b)
    sheet(
      k,
      [
        [a, l, 0.15],
        [b, r, 0.15],
        [b, r, -55.14],
        [a, l, -55.14],
      ],
      metal
    )
    sheet(
      k,
      [
        [a, eaves, 0.15],
        [b, eaves, 0.15],
        [b, r, 0.15],
        [a, l, 0.15],
      ],
      clad
    )
    sheet(
      k,
      [
        [b, eaves, -55.14],
        [a, eaves, -55.14],
        [a, l, -55.14],
        [b, r, -55.14],
      ],
      clad
    )
    k.rod(a, l, 0.16, b, r, 0.16, 0.11, frame, 6)
    k.rod(b, r, -55.14, a, l, -55.14, 0.11, frame, 6)
  }
}

// Furniture stays within the glass and the deep window reveals.
// Seat and back cushions sit on a recessed plinth, with short timber feet.
function sofa(k: Kit, colour: string, contrast: string, span: number) {
  const w = Math.min(2.42, span - 0.34)
  for (const s of [-1, 1]) {
    k.box(s * (w * 0.5 - 0.18), 0.275, -0.164, 0.095, 0.19, 0.114, '#684b36')
    k.box(s * (w * 0.5 - 0.123), 0.622, -0.325, 0.24, 0.598, 0.525, colour)
    k.box(s * (w * 0.25 - 0.064), 0.812, -0.5, w * 0.5 - 0.14, 0.699, 0.184, colour)
    k.box(s * (w * 0.25 - 0.064), 0.552, -0.246, w * 0.5 - 0.14, 0.186, 0.331, colour)
  }
  k.box(0, 0.408, -0.302, w - 0.15, 0.148, 0.47, colour)
  k.box(-w * 0.257, 0.84, -0.335, 0.442, 0.424, 0.144, contrast)
}

const fabrics = ['#a65a40', '#b59858', '#556e73', '#778860', '#856d63']
function showroom(k: Kit, w: number, bays: number, index: number) {
  const step = (w - 0.58) / bays
  for (let j = 0; j < bays; j++) {
    const x = (j + 0.5 - bays * 0.5) * step
    k.at(x, 0, 0, 0, () => {
      k.box(0, 0.09, -0.249, step, 0.18, 0.776, 'stone:#cecebf')
      k.box(0, 3.51, -0.239, step, 0.174, 0.789, frame)
      k.box(0, 2.68, -0.624, step - 0.41, 1.27, 0.048, (j + index) % 2 ? '#746559' : '#525550')
      k.box(0, 3.355, -0.405, step * 0.57, 0.04, 0.087, 'light:#fff0cb')
      sofa(k, fabrics[(j + index) % 5], fabrics[(j + index + 2) % 5], step)
      k.box(0, 1.803, 0.024, step - 0.043, 3.234, 0.012, 'plateGlass:#a1b7be')
      k.box(0, 2.61, 0.044, step, 0.069, 0.082, frame)
    })
  }
  for (let i = 0; i <= bays; i++) k.box(step * (i - bays / 2), 1.827, -0.232, 0.111, 3.4, 0.759, frame)
}

function lettering(k: Kit, y: number) {
  k.box(0, y, 0.171, 7.02, 3.11, 0.365, navy)
  k.sign(0, y + 0.195, 0.376, 6.08, 2.48, 'dfs', 'transparent', '#fffefa', 0, { weight: 900, raised: true })
  k.sign(0, y - 1.107, 0.372, 5.35, 0.369, 'the sofa experts', 'transparent', '#f7f6e8', 0, { weight: 500 })
}

export default {
  id: 'w171931895',
  name: 'DFS Cambridge',
  aliases: ['DFS'],
  // On w1361715771, sighting the entrance between the two roadside trees.
  view: [2221.8, -978.85, 2236.4, -964.65, 4.03],
  eaves,
  roofRise: 1.8,
  mass(k, site) {
    deck(k, site)
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      // Deep backing to the shop windows. Return the two end piers
      // to the cladding line, so the window heads continue round the corner.
      const display = i === 8 || i === 12 || i === 13
      if (display || i === 10) {
        k.box(0, (base + 3.6) / 2, -0.726, w, 3.6 - base, 0.11, '#494440')
        for (const s of [-1, 1])
          k.box(s * (w / 2 - 0.143), (base + 3.6) / 2, -0.325, 0.29, 3.6 - base, 0.751, frame)
        k.box(0, (3.6 + eaves) / 2, -0.087, w, eaves - 3.6, 0.174, clad)
        k.box(0, 3.83, 0.035, w, 0.46, 0.125, navy)
        if (i === 10) {
          const y = threshold(k, site, face, 0)
          k.at(0, y, 0, 0, () => glazedEntrance(k, 2.84, 3.57 - y, frame, true))
          k.box(0, 3.49, 0.85, w, 0.168, 2.02, metal)
          for (const s of [-1, 1]) {
            k.box(s * 2.496, 1.776, 0.013, 2.16, 3.547, 0.064, 'glass:#496174')
            k.box(s * 1.435, 1.776, 0.063, 0.08, 3.547, 0.122, frame)
            k.box(s * 2.496, 2.38, 0.071, 2.16, 0.078, 0.087, frame)
            k.rod(s * 2.92, 3.54, 1.68, s * 2.92, 4.23, 0.061, 0.029, frame)
          }
          lettering(k, 6.32)
        } else showroom(k, w, i === 13 ? 10 : i === 8 ? 7 : 5, i)
        if (i === 13) {
          vault(k, w)
          lettering(k, 6.36)
        }
      } else {
        k.box(0, (base + eaves) / 2, -0.105, w, eaves - base, 0.21, clad)
        k.box(0, 1.24, 0.023, w, 2.48, 0.058, 'brick:#996749')
        if (i === 4 || i === 2) {
          const y = threshold(k, site, face, 0)
          for (const u of i === 4 ? [-6, 6] : [0]) {
            k.box(u, y + 1.922, 0.072, 4, 3.85, 0.117, frame)
            for (let r = 0; r < 10; r++) k.box(u, y + 0.189 + r * 0.37, 0.151, 3.76, 0.348, 0.054, metal)
          }
        } else if (i === 0 || i === 6 || i === 7) {
          const y = threshold(k, site, face, 0)
          k.box(0, y + 1.098, 0.11, 1.225, 2.19, 0.115, frame)
          k.box(0, y + 1.162, 0.192, 1.11, 0.08, 0.082, metal)
        }
      }
      const n = Math.max(1, Math.round(w / 2.55))
      for (let j = 1; j < n; j++) k.box(w * (j / n - 0.5), 6.37, 0.026, 0.067, 4.68, 0.078, metal)
      k.box(0, 8.68, 0.049, w, 0.24, 0.137, frame)
    })
    return true
  },
} satisfies BuildingDetail
