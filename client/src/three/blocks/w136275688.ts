import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { glazedEntrance } from './shopDisplays'
import { range } from '../regional/histonParts'
import { parapet, shopCasements } from '../regional/histonShops'
import { glazed, stack, threshold } from '../regional/placeParts'

// West side of Histon Road, on the same paved approach as 171–173.
// Hugh Venables, 14 March 2024. The gap to the north has a flat roof
// over a dark door. Its depth and the rear windows are estimated.
// https://www.geograph.org.uk/photo/7728939
const grey = 'render:#827e87'
const iron = 'enamel:#25272d'
const blue = '#3676a5'
const gold = '#d8b551'
const roof = 'metal:#656467'

// Low yellow window band and workstations behind the two panes.
function officeWindow(k: Kit, w: number, top: number) {
  k.box(0, top / 2, 0.023, w, top, 0.055, '#2f3031')
  k.box(0, 0.125, 0.125, w, 0.33, 0.262, blue)
  k.box(0, 0.76, 0.13, w - 0.18, 0.072, 0.16, '#8f7762')
  for (const s of [-1, 1]) {
    const x = (s * w) / 4
    if (s === 1 || w > 2) {
      k.box(x, 0.92, 0.129, 0.055, 0.26, 0.067, iron)
      k.box(x, 1.097, 0.132, 0.56, 0.32, 0.065, '#45494d')
    } else {
      for (let i = 0; i < 4; i++)
        k.box(x - 0.14 + i * 0.094, 0.96, 0.13, 0.079, 0.323, 0.123, i === 1 ? gold : blue)
    }
    k.box(x, top - 0.17, 0.09, w * 0.38, 0.038, 0.079, 'light:#ffedc4')
  }
  k.box(0, (top + 0.29) / 2, 0.238, w, top - 0.29, 0.008, 'plateGlass:#87979c')
  for (const s of [-1, 0, 1]) k.box((s * w) / 2, top / 2, 0.225, 0.075, top, 0.111, iron)
  k.box(0, top - 0.37, 0.226, w, 0.06, 0.116, iron)
  k.box(0, 0.57, 0.254, w, 0.14, 0.015, gold)
  k.box(0, 0.724, 0.254, w, 0.028, 0.015, gold)
}

const model: BuildingDetail = {
  id: 'w136275688',
  name: 'Histon Road office beside 171–173',
  partOf: 'w136275689',
  tenantUnverified: true,
  view: [-403.6, -1760.2, -415.7, -1762.3, 3],
  wall: grey,
  roof,
  eaves: 6.47,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    // The gap above the low link is open to the trees behind the shops.
    const upper: Vec2[] = [p[0], [-414.85, -1765.9], [-433.46, -1769.55], p[3]]
    const wide = Math.hypot(p[0][0] - upper[1][0], p[0][1] - upper[1][1])
    range(k, site, p, 0, 3.46, iron, roof, (face, i) => {
      const { w } = face
      if (i === 0) {
        const x = (wide - w) / 2
        const ground = threshold(k, site, face, x)
        k.at(x, ground, 0, 0, () => {
          const h = 2.56 - ground
          k.at(-0.87, 0, 0, 0, () => glazedEntrance(k, 1.05, h, iron, false))
          k.at(-2.32, 0, 0, 0, () => officeWindow(k, 1.84, h))
          k.at(1.45, 0, 0, 0, () => officeWindow(k, 3.55, h))
        })
        k.box(x, 3.64, 0.093, wide + 0.031, 0.18, 0.417, iron)
        k.box(x, 3.717, 0.23, wide, 0.047, 0.188, 'metal:#636466')
        k.box(x, 3.055, 0.15, wide - 0.97, 0.865, 0.285, blue)
        k.sign(x, 3.055, 0.308, 3.74, 0.474, 'TaxAssist Accountants', 'transparent', '#fbfaf1', 0, {
          font: 'Arial,sans-serif',
          weight: 700,
          height: 0.81,
        })
        for (const s of [-1, 1]) {
          const u = x + s * 2.52
          k.box(u, 2.991, 0.305, 1.18, 0.074, 0.035, gold)
          k.box(u - 0.39, 3.075, 0.306, 0.344, 0.067, 0.033, gold, 0, 0, 0.58)
          k.box(u + 0.17, 3.082, 0.305, 0.803, 0.028, 0.035, '#d8d7bb')
          k.box(x + s * 3.34, 1.23, 0.115, 0.173, 2.73, 0.298, iron)
        }
        const door = wide / 2
        const level = threshold(k, site, face, door)
        k.at(door, level, 0, 0, () => {
          k.box(0, 1.114, 0.057, 1.17, 2.26, 0.105, '#17191d')
          k.box(0, 1.162, 0.129, 0.389, 0.055, 0.043, 'metal:#d0ccc6')
          k.box(-0.469, 1.903, 0.119, 0.503, 0.187, 0.046, '#a4b6c6')
          k.box(-0.469, 1.903, 0.154, 0.411, 0.125, 0.03, '#394b65')
        })
        k.box(door, 3.418, 0.05, w - wide, 0.091, 0.237, iron)
      } else if (i !== 1) {
        const n = i === 2 ? 2 : 4
        for (let j = 0; j < n; j++)
          glazed(k, w * ((j + 0.5) / n - 0.5), 1.12, 1.53, 1.37, { transom: 0.73, frame: '#a7a6a5' })
      }
    })
    range(k, site, upper, 3.46, 6.47, grey, roof, ({ w }, i) => {
      parapet(k, w, 6.47, grey)
      if (i === 0) {
        shopCasements(k, w, 6.47, grey, [2, 5.68], 3)
        stack(k, 0.88 - w / 2, -1.38, 6.44, 8.23, 'brick:#8b7370:#685750:0.56', 1)
        const mast = 1.07 - w / 2
        k.cyl(mast, 9.02, -1.56, 0.019, 0.019, 1.764, 'metal:#616060', 5)
        for (const y of [9.72, 9.86]) k.box(mast - 0.104, y, -1.56, 0.355, 0.019, 0.026, iron)
      } else if (i >= 2) {
        const n = i === 2 ? 2 : 4
        for (let j = 0; j < n; j++) glazed(k, w * ((j + 0.5) / n - 0.5), 4.24, 1.53, 1.48, { transom: 0.73 })
      }
    })
    return true
  },
}
export default model
