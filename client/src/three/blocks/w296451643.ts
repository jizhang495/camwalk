import type { Kit } from '../kit'
import { pitched, threshold, walls } from '../regional/placeParts'
import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// Gable walls in §4.2 of the October 2019 investment report.
// https://democracy.cambridge.gov.uk/documents/s47388/Jesus%20Green%20Lido.pdf
// EA survey gives the two roof levels. Openings are estimates.
const eaves = 3.3,
  ridge = 4.6
const wall = 'brick:#aa7a64',
  roof = 'metal:#686e6e',
  paint = 'enamel:#405f53'
const iron = 'metal:#484f4e'

function grille(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.021, w, 0.56, 0.067, iron)
  k.box(x, y, 0.06, w - 0.088, 0.48, 0.035, '#20282a')
  for (let i = -2; i <= 2; i++) k.box(x, y + i * 0.093, 0.088, w - 0.11, 0.048, 0.075, 'metal:#748080', 0.32)
  k.box(x, y - 0.317, 0.038, w + 0.14, 0.08, 0.17, 'stone:#b4aaa0')
}

function plantDoors(k: Kit, x: number, level: number) {
  k.at(x, level, 0, 0, () => {
    k.box(0, 1.18, 0.014, 2.49, 2.39, 0.073, '#242d2a')
    k.box(0, 2.47, 0.032, 2.78, 0.17, 0.186, 'stone:#b3aca0')
    k.box(0, 0.015, 0.021, 2.53, 0.095, 0.326, 'stone:#ada79d')
    for (const s of [-1, 1]) {
      k.box(s * 1.193, 1.21, 0.086, 0.116, 2.34, 0.162, paint)
      k.box(s * 0.574, 1.183, 0.059, 1.121, 2.24, 0.046, '#40594e')
      k.box(s * 0.055, 1.18, 0.095, 0.08, 2.226, 0.052, paint)
      for (let i = 1; i < 6; i++) k.box(s * (i * 0.174 + 0.092), 1.164, 0.087, 0.019, 2.12, 0.031, '#304439')
      for (const y of [0.155, 2.213]) k.box(s * 0.575, y, 0.099, 1.103, 0.148, 0.068, paint)
      for (const y of [0.38, 1.96]) k.box(s * 0.964, y, 0.12, 0.392, 0.068, 0.064, iron)
    }
    k.box(0, 1.145, 0.137, 0.32, 0.06, 0.041, 'metal:#adb2ae')
    k.box(0, 1.104, 0.167, 0.085, 0.127, 0.063, 'metal:#8d918b')
  })
}

export default {
  id: 'w296451643',
  name: 'Jesus Green Lido (pump room)',
  partOf: 'w296451642',
  view: [474.932, -1014.907, 463.541, -1012.94, 1.95],
  eaves,
  roofRise: ridge - eaves,
  wall,
  roof,
  mass(k, site) {
    const [a, b, c, d] = site.points
    // The ridge runs from the river towards the green. Bind both gable
    // ends into the wall with a continuous course under the verge.
    k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, yawOf(d, a), () => {
      pitched(k, {
        w: length(d, a) / 2,
        d: length(a, b) / 2,
        eaves,
        ridge,
        finish: roof,
        wall,
        over: 0.23,
        verge: 0.17,
        trim: '#505858',
      })
    })
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      k.box(0, (base + eaves) / 2, -0.102, w + 0.031, eaves - base, 0.204, wall)
      const plinth = (l: number, r: number) =>
        k.box((l + r) / 2, (base + 0.237) / 2, 0.022, r - l, 0.237 - base, 0.086, 'brick:#785d53')
      if (i === 0 || i === 2) {
        plinth(-w / 2, w / 2)
        k.box(0, eaves, 0.005, w + 0.04, 0.127, 0.119, 'brick:#9c6755')
        grille(k, 0, 3.77, 1.08)
      } else {
        const door = 2.94
        if (i === 3) {
          // Maintenance access faces the pool, away from the park.
          plinth(-w / 2, door - 1.22)
          plinth(door + 1.22, w / 2)
          plantDoors(k, door, threshold(k, site, face, door))
          for (const u of [-4.87, -2.19]) grille(k, u, 2.48, 1.28)
        } else {
          plinth(-w / 2, w / 2)
          for (const u of [-4.72, 0.04, 4.8]) grille(k, u, 2.51, 1.42)
        }
        const pipe = w / 2 - 0.35
        k.cyl(pipe, (base + 2.98) / 2, 0.119, 0.057, 0.057, 2.98 - base, iron, 7)
        k.rod(pipe, 2.96, 0.119, pipe, 3.23, 0.299, 0.057, iron, 7)
        for (const y of [0.4, 2.6]) k.box(pipe, y, 0.078, 0.18, 0.055, 0.168, 'metal:#626768')
      }
    })
    return true
  },
} satisfies BuildingDetail
