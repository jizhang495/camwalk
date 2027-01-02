import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onPlot } from '../regional/millRoadWork'
import { pitched, sheet } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { sash } from './barnwellFronts'
import type { BuildingDetail } from './types'

// The semi-octagonal front was part of the single-storey turnpike house.
// The two-storey part is at the back. Historic England 1084402, Alan
// Murray-Rust, 25 December 2019, and the EA 1 m roof survey.
// https://historicengland.org.uk/listing/the-list/list-entry/1084402
// https://www.geograph.org.uk/photo/6351755
const gault = 'stock:#dccea9:#9c8f72:0.58'
const slate = 'slate:#56564f'
const trim = 'paintedStock:#e5dfcd'
const iron = 'metal:#32352f'
const lintel = 'stone:#c0af8d'

function entrance(k: Kit) {
  k.box(0, 1.06, 0.014, 1.05, 2.16, 0.063, '#f0e6d4')
  k.box(0, 1.03, 0.049, 0.88, 2.06, 0.042, '#513228')
  for (const y of [0.34, 0.78]) for (const x of [-0.19, 0.19]) k.box(x, y, 0.078, 0.302, 0.34, 0.03, '#6f3c2c')
  k.box(0, 1.532, 0.081, 0.818, 0.914, 0.03, 'glass:#433a33')
  for (const x of [-0.41, -0.14, 0.14, 0.41]) k.box(x, 1.54, 0.115, 0.034, 0.977, 0.042, trim)
  for (const y of [1.06, 1.37, 1.69, 2.01]) k.box(0, y, 0.118, 0.87, 0.043, 0.046, trim)
  k.box(-0.357, 0.974, 0.117, 0.081, 0.069, 0.093, 'metal:#c99e5c')
  k.box(0, 2.118, 0.066, 1.09, 0.104, 0.176, trim)
  k.box(0, -0.04, 0.171, 1.11, 0.166, 0.35, 'stone:#a69c86')
  // A white arch over the square door, on two short impost blocks.
  for (const x of [-0.535, 0.535]) k.box(x, 2.162, 0.063, 0.171, 0.091, 0.145, trim)
  const step = Math.PI / 14
  for (let i = 0; i < 14; i++) {
    const a = (i + 0.5) * step
    k.box(0.536 * Math.cos(a), 2.18 + 0.536 * Math.sin(a), 0.069, 0.126, 0.136, 0.123, trim, 0, 0, a)
  }
  k.box(0.748, 1.62, 0.026, 0.318, 0.246, 0.06, 'enamel:#3d352c')
  k.sign(0.748, 1.635, 0.063, 0.285, 0.121, 'ROUND HOUSE', 'transparent', '#e7dec9', 0, {
    height: 0.56,
    border: false,
  })
}

// Walls and the wider rail of the canopy, from left to right when seen
// from Newmarket Road. Its slender corner posts stand clear of the brick.
const bay: Vec2[] = [
  [2.07, -0.54],
  [2.07, 1.16],
  [3.64, 2.72],
  [6.13, 2.72],
  [7.98, 0.87],
  [7.98, -0.54],
]
const canopy: Vec2[] = [
  [1.59, -0.28],
  [1.59, 1.356],
  [3.442, 3.2],
  [6.328, 3.2],
  [8.46, 1.068],
  [8.46, -0.28],
]
function front(k: Kit, base: number) {
  for (let i = 1; i < bay.length; i++) {
    const [x, z] = bay[i - 1],
      [u, v] = bay[i]
    const a = Math.atan2(z - v, u - x),
      w = Math.hypot(u - x, v - z)
    k.at((x + u) / 2, 0, (z + v) / 2, a, () => {
      k.box(0, (3.086 + base) / 2, -0.078, w + 0.049, 3.086 - base, 0.156, gault)
      if (i === 4) k.at(0.547, 0, 0, 0, () => entrance(k))
      if (i >= 2 && i <= 4) {
        const m = i === 4 ? -0.67 : 0
        sash(k, m, 0.719, 0.94, 1.368)
        k.box(m, 2.197, 0.045, 1.172, 0.207, 0.114, lintel)
      }
    })
    const [l, t] = canopy[i - 1],
      [r, b] = canopy[i]
    const d = Math.hypot(r - l, t - b)
    sheet(
      k,
      [
        [l, 3.02, t],
        [r, 3.02, b],
        [4.96, 4.19, -2.09],
      ],
      slate
    )
    sheet(
      k,
      [
        [l, 2.93, t],
        [x, 2.93, z],
        [u, 2.93, v],
        [r, 2.93, b],
      ],
      '#645843'
    )
    k.at((l + r) / 2, 0, (t + b) / 2, a, () => {
      k.box(0, 2.935, 0, d + 0.043, 0.16, 0.157, '#554b3f')
      k.box(0, 3.018, 0.091, d + 0.054, 0.085, 0.089, iron)
      for (const side of [-1, 1])
        k.rod(side * (d / 2 - 0.059), 2.565, -0.037, side * (d / 2 - 0.38), 2.871, -0.037, 0.023, iron, 6)
    })
    if (i < bay.length - 1) {
      k.cyl(r, (base + 2.91) / 2, b, 0.031, 0.044, 2.91 - base, iron, 7)
      for (const y of [0.18, 2.61, 2.804]) k.cyl(r, y, b, 0.063, 0.066, 0.079, iron, 7)
    }
  }
}

export default {
  id: 'w169740918',
  name: 'The Round House',
  view: [2472.8, -1060.11, 2467.64, -1065.21, 1.7],
  wall: gault,
  roof: slate,
  eaves: 3.15,
  roofRise: 1.08,
  mass(k, site) {
    onPlot(k, site, [2462.3, -1069.2], [2471.6, -1066.3], ({ foot }) => {
      const base = Math.min(foot([0.41, 0.52], [9.99, 9.9]), foot([3.59, -2.72], [6.2, -2.72]))
      k.box(5.2, (3.142 + base) / 2, -2.789, 9.56, 3.142 - base, 4.539, gault)
      k.at(5.2, 0, -2.789, 0, () =>
        pitched(k, {
          w: 4.78,
          d: 2.27,
          eaves: 3.15,
          ridge: 4.23,
          hips: [1.81, 1.81],
          finish: slate,
          wall: gault,
          over: 0.31,
          trim: iron,
        })
      )
      front(k, base)
      k.at(0.42, 0, -2.77, -Math.PI / 2, () => sash(k, 0, 0.77, 1.07, 1.32))
      // The square stack rises from the centre of the older roof.
      k.box(4.71, 4.61, -1.89, 0.884, 2.31, 0.86, gault)
      k.box(4.71, 5.693, -1.89, 0.958, 0.197, 0.943, 'stock:#c2b08b')
      k.box(4.71, 5.792, -1.89, 0.971, 0.062, 0.954, 'stone:#76674e')
      for (const x of [4.5, 4.92])
        for (const z of [-2.09, -1.69]) {
          k.cyl(x, 6.013, z, 0.131, 0.149, 0.401, '#a75f3e', 9)
          k.cyl(x, 6.187, z, 0.164, 0.164, 0.078, '#803f29', 9)
          k.cyl(x, 6.227, z, 0.115, 0.112, 0.014, '#302923', 9)
        }
      // Low rear return and the hipped addition, with estimated sash spacing.
      k.box(3.27, (base + 2.48) / 2, -7.496, 5.04, 2.48 - base, 4.914, gault)
      k.box(3.24, 2.493, -7.484, 5.12, 0.121, 5.043, 'metal:#68665c')
      k.box(7.994, (5.162 + base) / 2, -7.162, 4.735, 5.162 - base, 5.605, 'stock:#eddfc2')
      k.at(7.994, 0, -7.162, Math.PI / 2, () =>
        pitched(k, {
          w: 2.803,
          d: 2.367,
          eaves: 5.16,
          ridge: 6.56,
          finish: 'slate:#4f5050',
          wall: gault,
          over: 0.25,
          hips: [2.31, 2.31],
          trim: iron,
        })
      )
      k.at(7.974, 0, -9.965, Math.PI, () => {
        for (const x of [-1.03, 1.2]) for (const y of [0.83, 3.34]) sash(k, x, y, 1.062, 1.18)
        panel(k, 0, 2.784, 0.009, 4.72, 0.087, lintel)
      })
    })
    return true
  },
} satisfies BuildingDetail
