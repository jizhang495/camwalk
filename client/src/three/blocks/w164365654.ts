import { sheet, walls } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import type { BuildingDetail } from './types'

// The 2017 masterplan shows the notch west of the high hall.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=131
// The 2019 surface has only scattered returns above a metre here.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const slab = 0.145
const frame = 'metal:#617270'
const steel = 'metal:#a1aaa7'
const concrete = 'stone:#b7b3a7'

export default {
  id: 'w164365654',
  name: 'Schofield Centre west service recess',
  partOf: 'r2192197',
  view: [-2611.581, -1087.809, -2605.542, -1086.084, 1.08],
  wall: concrete,
  eaves: slab,
  roofRise: 0,
  mass(k, site) {
    // Preserve the solid plan at the two open sides. Nothing projects
    // across the path or through the adjoining walls of the centre.
    sheet(
      k,
      site.points.map(([x, z]) => [x, slab, z]),
      concrete
    )
    walls(k, site, slab, ({ w }, base, i) => {
      panel(k, 0, (base + slab) / 2, -0.01, w, slab - base, concrete)
      if (i === 1 || i === 2) {
        for (const s of [-1, 1]) k.box(s * (w / 2 - 0.086), 0.711, -0.074, 0.083, 1.159, 0.087, frame)
        for (const y of [0.235, 0.688, 1.259]) k.box(0, y, -0.075, w - 0.106, 0.062, 0.072, steel)
        for (let j = 1; j < 6; j++)
          k.box((j / 6 - 0.5) * (w - 0.174), 0.746, -0.087, 0.034, 1.031, 0.052, frame)
        if (i === 2) k.box(0.73, 0.681, -0.022, 0.374, 0.104, 0.076, frame)
      }
      if (i === 0) {
        k.box(0, 0.638, -0.577, 1.766, 1.014, 0.738, frame)
        k.box(0, 1.176, -0.577, 1.844, 0.082, 0.794, steel)
        k.box(0.64, 1.657, -0.442, 0.427, 0.962, 0.35, 'metal:#7d8884')
        k.box(0.64, 2.156, -0.442, 0.489, 0.058, 0.411, steel)
        k.at(0, 0, -0.957, Math.PI, () => {
          for (const s of [-1, 1]) panel(k, s * 0.426, 0.673, 0.012, 0.819, 0.852, 'metal:#83908d')
          for (let n = 0; n < 4; n++) panel(k, -0.422, 0.732 + n * 0.074, 0.026, 0.603, 0.037, frame)
        })
      }
    })
    return true
  },
} satisfies BuildingDetail
