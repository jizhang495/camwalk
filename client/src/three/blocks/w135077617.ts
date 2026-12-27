import type { Kit } from '../kit'
import { deck, onWall } from '../regional/matthewSchoolParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'
import { doubleDoor, lettering, panel } from './aruCourt'

// https://commons.wikimedia.org/wiki/File:David_Building,_Anglia_Ruskin,_21_June,_2013.jpg
// Buff vertical brick infill, cream piers, three lights per bay with shallow top
// and bottom vents. The main stairs in the photograph are outside the footprint.
const eaves = 13.6,
  brick = 'brick:#bd8762',
  end = 'stock:#bc9878',
  pier = 'plaster:#eee2c9',
  metal = 'enamel:#e7e2d8'
const panes = ['glass:#54626a', 'glass:#454f55', 'glass:#637078', 'glass:#48575c']

function laboratory(k: Kit, x: number, y: number, w: number, bay: number) {
  const h = 1.92
  k.box(x, y + h / 2, 0.022, w, h + 0.08, 0.061, 'metal:#726c62')
  for (let i = 0; i < 3; i++) panel(k, x + ((i - 1) * w) / 3, y, 0.059, w / 3 - 0.025, h, panes[(bay + i) % 4])
  for (const dir of [-1, 1]) k.box(x + (dir * w) / 6, y + h / 2, 0.087, 0.067, h, 0.066, metal)
  for (const level of [0.42, 1.44]) panel(k, x, y + level - 0.026, 0.098, w, 0.053, metal)
  k.box(x, y - 0.006, 0.075, w + 0.04, 0.075, 0.222, 'metal:#c1beb0')
}

function entry(k: Kit, x: number, w: number, grade: number) {
  const brown = 'enamel:#4b3934'
  k.box(x, (3.22 + grade) / 2, 0.017, w, 3.25 - grade, 0.05, 'plaster:#cdb9a3')
  doubleDoor(k, x - 0.53, grade, 1.58, brown, true)
  k.box(x - 0.53, grade + 2.545, 0.061, 1.68, 0.45, 0.084, brown)
  panel(k, x - 0.53, grade + 2.365, 0.115, 1.55, 0.34, 'glass:#343e41')
  k.box(x + 0.78, grade + 1.41, 0.065, 0.77, 0.796, 0.083, '#e3e0d6')
  k.box(x + 0.78, grade + 1.41, 0.112, 0.713, 0.737, 0.038, lettering)
  k.sign(x + 0.78, grade + 1.56, 0.14, 0.57, 0.142, 'David', 'transparent', '#f7f4ef', 0, { border: false })
  k.box(x, 3.033, 0.501, w + 0.2, 0.096, 1.126, 'metal:#999587')
  k.box(x, 2.961, 0.53, w + 0.075, 0.07, 1.03, 'plaster:#bfb39d')
  k.sign(x, 3.71, 0.07, 1.25, 0.534, 'David', 'transparent', lettering, 0, {
    border: false,
    weight: 500,
    height: 0.87,
  })
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.215), 3.728, 0.182, 0.154, 0.472, 0.14, 'metal:#635b53')
}

export default {
  id: 'w135077617',
  name: 'David Building, Anglia Ruskin University',
  view: [1191.466, 68.611, 1215.454, 80.427, 5.6],
  eaves,
  roofRise: 0,
  wall: brick,
  roof: 'matte:#767678',
  mass(k, site) {
    const p = site.points
    deck(k, p, eaves - 0.08, 'matte:#767678')
    p.forEach((a, i) =>
      onWall(k, site, a, p[(i + 1) % p.length], (w, base, ground) => {
        const court = i === 6,
          east = i === 0 || i === 4
        k.box(w / 2, (eaves + base) / 2, -0.1, w + 0.018, eaves - base, 0.2, court || east ? brick : end)
        k.box(w / 2, eaves, -0.08, w + 0.07, 0.124, 0.366, 'metal:#9a9992')
        if (i === 5) {
          // The Science Centre abuts the inner twelve metres of this wall.
          for (let j = 0; j < 4; j++) laboratory(k, 3.2, 0.85 + 3.28 * j, 2.6, j)
          return
        }
        if (i === 1 || i === 3) return
        if (i === 2) {
          // East stair bay. A higher strip of glazing joins the half landings.
          k.box(w / 2, 6.64, 0.042, 3.18, 12.51, 0.127, 'glass:#41505a')
          for (const s of [-1, 1]) {
            k.box(w / 2 + s * 1.63, 6.65, 0.082, 0.15, 12.67, 0.2, pier)
            k.box(w / 2 + s * 0.533, 6.64, 0.121, 0.068, 12.5, 0.053, metal)
          }
          for (let j = 0; j <= 7; j++) k.box(w / 2, 0.42 + j * 1.76, 0.14, 3.19, 0.086, 0.066, metal)
          return
        }
        if (i === 7) {
          // The south return faces the Ruskin building. Leave the corners solid.
          for (const x of [4.35, 7.52, 14.81]) {
            for (let j = 0; j < 4; j++) laboratory(k, x, 0.85 + 3.28 * j, 2.78, j + Math.floor(x))
          }
          k.box(11.135, 1.245, 0.039, 1.52, 2.39, 0.157, 'metal:#585e62')
          k.box(11.135, 1.17, 0.128, 0.047, 2.28, 0.058, 'metal:#acadaa')
          k.box(11.135, 0.04, 0.09, 1.76, 0.128, 0.3, 'stone:#a8a499')
          return
        }
        const count = court ? 9 : 3,
          step = w / count
        for (let j = 0; j <= count; j++) {
          const x = j * step
          k.box(
            j === 0 ? 0.145 : j === count ? w - 0.145 : x,
            (eaves - 0.16 + base) / 2,
            0.064,
            j === 0 || j === count ? 0.29 : 0.5,
            eaves - 0.16 - base,
            0.17,
            pier
          )
        }
        for (let j = 0; j < count; j++) {
          const x = (j + 0.5) * step
          const main = court && j === 4
          const eastDoor = i === 0 && j === 1
          if (main) entry(k, x, step - 0.48, ground(x - 0.53))
          // The September 2019 campus plan also marks the route opposite
          // the Students’ Union, south of the stair.
          if (eastDoor) {
            doubleDoor(k, x, ground(x), 1.78, 'enamel:#4b3934')
            k.box(x, 2.779, 0.45, 2.42, 0.121, 1.05, 'metal:#8b8e8e')
          }
          for (let floor = main || eastDoor ? 1 : 0; floor < 4; floor++) {
            const sill = 0.85 + 3.28 * floor
            // Brick panels alternate with bands of metal-framed windows.
            laboratory(k, x, sill, step - 0.49, j + floor)
            panel(k, x, sill + 1.95, 0.08, step - 0.51, 0.073, metal)
          }
        }
        if (court) {
          // Offset duct over the sixth pier, clear of heads below.
          const x = step * 6
          k.cyl(x, 10.05, 0.244, 0.119, 0.119, 7.54, 'metal:#a6a5a4', 8)
          k.rod(x, 6.31, 0.244, x + 0.46, 5.84, 0.252, 0.12, 'metal:#b4b3b0')
          k.rod(x + 0.46, 5.84, 0.252, x + 0.46, 5.84, 0.045, 0.12, 'metal:#999997')
        }
      })
    )
    along(k, p[6], p[7], () => {
      k.box(16.4, 14.58, -10, 10.18, 2.12, 5.96, 'metal:#8e8e89')
      k.box(16.4, 15.72, -10, 10.45, 0.16, 6.19, 'metal:#c0bfb8')
      for (const x of [13.4, 16.4, 19.4]) k.box(x, 14.58, -7, 2.23, 1.26, 0.09, 'metal:#565e61')
    })
    return true
  },
} satisfies BuildingDetail
