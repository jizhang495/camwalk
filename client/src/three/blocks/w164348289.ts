import type { Kit } from '../kit'
import { graphite, silver } from '../regional/babbageParts'
import { pitched, threshold, walls } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import type { BuildingDetail } from './types'

// NE corner of the yard, east of the short service road. Figure 41 shows
// the footprint. Figure 85 gives the dark ends and silver trim of the lab.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=34
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=43
// P_10771, 11 Dec 2019. The 1 m returns vary from 24.6 to 24.8 m OD
// across the short span. A shallow two-way fall fits the interior cells.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://environment.data.gov.uk/geoservices/datasets/9f0fa3fc-a860-4729-adc9-47fe53f658d0/ogc/features/v1/collections/LIDAR_Composite_1m_Last_Return_DSM_2022_extents/items?bbox=0.082,52.21246,0.08234,52.21283
const eaves = 5.2,
  rise = 0.27,
  cladding = 'metal:#74818b',
  roof = 'metal:#a6afb0'
const fold = 'metal:#94a1aa',
  dark = 'metal:#222c33'

// Keep each pressed rib clear of the openings below its head.
function ribs(k: Kit, left: number, right: number, from = 0.32) {
  const n = Math.round((right - left) / 0.34)
  for (let j = 0; j < n; j++)
    k.box(
      left + ((j + 0.5) * (right - left)) / n,
      (from + eaves) / 2,
      0.013,
      0.053,
      eaves - from,
      0.043,
      j % 3 ? fold : 'metal:#8998a2'
    )
}

function grille(k: Kit, x: number, y: number, w: number) {
  panel(k, x, y, 0.049, w, 1.04, dark)
  for (let i = 0; i < 7; i++)
    k.box(x, y + 0.137 * (i - 3), 0.096, w - 0.08, 0.056, 0.122, 'metal:#88959b', 0.43)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.025), y, 0.083, 0.054, 1.07, 0.155, graphite)
    k.box(x, y + s * 0.524, 0.094, w + 0.045, 0.06, 0.187, s > 0 ? silver : graphite)
  }
  if (w > 2) k.box(x, y, 0.151, 0.054, 1.025, 0.055, graphite)
}

function door(k: Kit, x: number, floor: number, loading: boolean) {
  const w = loading ? 3.75 : 1.09,
    h = loading ? 3.84 : 2.28
  k.at(x, floor, 0, 0, () => {
    panel(k, 0, h / 2, 0.043, w, h, dark)
    for (const s of [-1, 1]) {
      k.box((s * w) / 2, h / 2, 0.082, 0.115, h, 0.172, graphite)
      k.box(s * (w / 2 - 0.046), h / 2, 0.177, 0.026, h, 0.027, silver)
    }
    k.box(0, -0.068, 0.091, w + 0.158, 0.19, 0.27, 'stone:#a5a397')
    k.box(0, h + 0.055, 0.109, w + 0.18, 0.15, 0.246, graphite)
    if (loading) {
      for (let j = 0; j < 16; j++) {
        const pitch = h / 16
        k.box(0, pitch * (j + 0.5), 0.061, w - 0.143, pitch - 0.019, 0.026, 'metal:#aeb6b6')
        k.box(0, pitch * j + 0.027, 0.088, w - 0.156, 0.021, 0.04, 'metal:#848e91')
      }
      k.box(0, 0.084, 0.097, w - 0.105, 0.106, 0.086, graphite)
      k.box(0, h + 0.194, 0.139, w + 0.32, 0.19, 0.342, silver)
    } else {
      panel(k, 0, h / 2, 0.067, w - 0.16, h - 0.044, 'enamel:#465d68')
      panel(k, 0, 0.145, 0.081, w - 0.195, 0.205, silver)
      k.box(0.321, 1.039, 0.108, 0.092, 0.27, 0.062, graphite)
      k.box(0.265, 1.053, 0.158, 0.188, 0.04, 0.074, silver)
      for (const y of [0.32, 1.9]) k.box(-0.46, y, 0.103, 0.076, 0.14, 0.065, silver)
    }
  })
}

export default {
  id: 'w164348289',
  name: 'Schlumberger north yard service building',
  partOf: 'w164348238',
  view: [-2430.2, -967.2, -2417, -974, 2.4],
  eaves,
  roofRise: rise,
  wall: cladding,
  roof,
  mass(k, site) {
    walls(k, site, eaves, (face, base, edge) => {
      const { w, h } = face,
        end = w / 2 - 0.12
      k.box(0, (h + base) / 2, -0.086, w + 0.012, h - base, 0.172, cladding)
      k.box(0, (base + 0.31) / 2, 0.006, w - 0.02, 0.31 - base, 0.05, 'stone:#99978d')
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.04), (h + 0.31) / 2, 0.017, 0.12, h - 0.31, 0.082, silver)
      if (edge === 2) {
        ribs(k, -end, -2.99)
        ribs(k, -2.99, 1.15, 4.16)
        ribs(k, 1.15, 1.75)
        ribs(k, 1.75, 3.05, 2.57)
        ribs(k, 3.05, end)
        for (const x of [-0.92, 2.4]) door(k, x, threshold(k, site, face, x), x < 0)
        grille(k, 2.4, 3.78, 1.34)
      } else {
        ribs(k, -end, end)
        if (edge === 1) {
          grille(k, -2.84, 3.72, 3.55)
          grille(k, 1.19, 3.72, 3.55)
        }
        if (edge === 3) {
          grille(k, 2.62, 1.25, 2.72)
          grille(k, 2.62, 2.53, 2.72)
        }
        if (edge === 0) grille(k, -1.7, 3.85, 1.92)
      }
      if (edge % 2 === 1) {
        const x = (edge === 1 ? 1 : -1) * (end - 0.21)
        k.cyl(x, (h + base) / 2, 0.14, 0.066, 0.066, h - base, graphite, 8)
        for (const y of [0.48, 2.68, 4.87]) k.cyl(x, y, 0.14, 0.079, 0.079, 0.067, silver, 8)
      }
      if (edge === 3)
        k.at(0, 0, -4.136, 0, () =>
          pitched(k, {
            w: w / 2,
            d: 4.136,
            eaves,
            ridge: eaves + rise,
            wall: cladding,
            finish: roof,
            over: 0.083,
            verge: 0.066,
            trim: silver,
          })
        )
    })
    return true
  },
} satisfies BuildingDetail
