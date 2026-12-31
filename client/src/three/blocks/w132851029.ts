import type { Kit } from '../kit'
import { pitchedCap } from '../regional/housing'
import { glazed, houseDoor, stack, threshold, walls } from '../regional/placeParts'
import { bar, cornerRoom, glass, pendant, roundTable, settle } from './petersfieldBars'
import { plainSash, sashWindow } from './sashWindow'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail } from './types'

// South side of Brookfields. The west party wall backs onto the five
// narrow houses of w132851028. EA 1 m composite fit, eave edge 1.
// https://www.brookcambridge.com/
// https://camra.org.uk/pubs/brook-cambridge-131440
// Grey brick, red dressings, lantern and flower baskets from frontage
// photographs. Sash divisions, stack heights and service yard estimated.
const stock = 'stock:#c0b7a8'
const red = 'brick:#aa5c48'
const green = '#1d3b34'
const cream = '#eee5cb'
const iron = 'metal:#33332e'

function basket(k: Kit, x: number) {
  k.rod(x, 3.3, 0, x, 3.3, 0.49, 0.023, iron, 5)
  for (const side of [-1, 1]) k.rod(x, 3.3, 0.45, x + 0.19 * side, 2.64, 0.45, 0.012, iron, 4)
  k.cyl(x, 2.54, 0.45, 0.24, 0.13, 0.19, '#5e4935', 8)
  k.ball(x, 2.67, 0.45, 0.31, 0.14, 0.28, 'foliage:#537040')
  for (const side of [-1, 1])
    k.ball(x + 0.15 * side, 2.65, 0.64, 0.115, 0.1, 0.095, side > 0 ? '#d6a398' : '#bb3952')
}

function frontage(k: Kit, w: number, step: number) {
  k.at(0, step, 0, 0, () => {
    glazedEntrance(k, 1.74, 2.22 - step, green, true, true)
    const end = w / 2 - 0.25
    cornerRoom(
      k,
      [
        [-end, 0],
        [end, 0],
        [end, -6.24],
        [-end, -6.24],
      ],
      1,
      2.74,
      '#b9b193',
      '#765338'
    )
    k.at(-1.32, 0, -6.17, 0, () => bar(k, 5.09, '#304a3a', 4, 'THE BROOK'))
    for (const s of [-1, 1]) {
      k.at(s * (end - 0.13), 0, -2.05, (-s * Math.PI) / 2, () => settle(k, 3.34, '#784036'))
      for (const u of [2.42, end - 1.64]) {
        k.at(s * u, 0, -1.29, 0.11 * s, () => roundTable(k, '#3e5750'))
        pendant(k, s * u, -1.29, 2.74, green)
      }
    }
    // Games corner with a wall-mounted screen and a dartboard.
    k.box(3.08, 1.72, -6.12, 1.81, 1.04, 0.092, '#252524')
    k.box(3.08, 1.72, -6.064, 1.7, 0.93, 0.024, '#4e7650')
    for (const x of [2.43, 3.08, 3.73]) k.box(x, 1.72, -6.048, 0.02, 0.87, 0.009, cream)
    k.cyl(5.03, 1.67, -6.08, 0.47, 0.47, 0.1, '#742f29', 16, Math.PI / 2)
    for (const [i, tint] of [iron, cream, green, iron, '#b02c2c'].entries())
      k.cyl(5.03, 1.67, -6.023 + i * 0.009, 0.33 - i * 0.073, 0.33 - i * 0.073, 0.01, tint, 16, Math.PI / 2)
  })
  for (const s of [-1, 1]) {
    const post = s * 1.03
    k.box(post, 1.15, 0.055, 0.23, 2.36, 0.18, red)
    k.box(post, 2.2, 0.095, 0.3, 0.12, 0.24, 'stone:#e3d7bf')
    for (const u of [2.47, 5.07]) {
      const x = s * u
      glazed(k, x, 0.6, 2.1, 1.59, { glass, frame: green, lights: 3, transom: 0.73, lintel: red })
      k.box(x, 0.45, 0.02, 2.34, 0.17, 0.08, red)
      sashWindow(k, x, 3.81, 0, 1.15, 1.33, 2, cream)
      k.box(x, 4.56, 0.024, 1.47, 0.19, 0.08, red)
      k.box(x, 3.1, 0.048, 1.37, 0.09, 0.16, 'stone:#eadfc9')
    }
    basket(k, s * 3.77)
    k.cyl(s * (w / 2 - 0.16), 2.39, 0.085, 0.047, 0.047, 4.84, iron, 6)
  }
  // The wall light clears both leaves. Keep the pavement free below it.
  k.box(0, 2.89, 0.27, 0.07, 0.068, 0.52, iron)
  k.cyl(0, 2.7, 0.48, 0.14, 0.108, 0.31, '#ecd196', 6)
  k.cyl(0, 2.88, 0.48, 0.05, 0.184, 0.11, iron, 6)
  k.cyl(0, 2.53, 0.48, 0.122, 0.075, 0.06, iron, 6)
  k.box(0, 3.83, 0.053, 3.22, 0.93, 0.12, green)
  k.sign(0, 3.83, 0.12, 3.15, 0.85, 'THE BROOK', green, '#f2dfaf', 0, {
    weight: 600,
    tracking: 0.05,
    border: true,
  })
}

const model: BuildingDetail = {
  id: 'w132851029',
  name: 'The Brook',
  view: [2596.25, 865.95, 2592.45, 876.75, 3.1],
  eaves: 4.9,
  roofRise: 3.5,
  mass(k, site) {
    if (!pitchedCap(k, site, 1, 4.9, 3.5, stock, 'slate:#656572', true)) return false
    walls(k, site, 4.9, (face, base, i) => {
      const { w, h } = face
      if (i === 1) {
        const step = Math.max(0.04, threshold(k, site, face, 0) + 0.03)
        const fill = (l: number, r: number, low: number, top: number) =>
          k.box((l + r) / 2, (low + top) / 2, -0.11, r - l, top - low, 0.22, stock)
        fill(-w / 2, w / 2, 2.22, h)
        fill(-0.87, 0.87, base, step)
        for (const sign of [-1, 1]) {
          const pier = (a: number, b: number, y: number, top: number) =>
            sign < 0 ? fill(-b, -a, y, top) : fill(a, b, y, top)
          pier(0.87, 1.42, base, 2.22)
          pier(3.52, 4.02, base, 2.22)
          pier(6.12, w / 2, base, 2.22)
          for (const x of [2.47, 5.07]) {
            pier(x - 1.05, x + 1.05, base, 0.6)
            pier(x - 1.05, x + 1.05, 2.19, 2.22)
          }
        }
        frontage(k, w, step)
      } else k.box(0, (h + base) / 2, -0.11, w + 0.02, h - base, 0.22, stock)
      if (i === 2) return
      k.box(0, 2.95, 0.012, w, 0.14, 0.045, red)
      if (i !== 0) k.box(0, 4.82, 0.053, w, 0.13, 0.15, iron)
      if (i === 1) return
      if (i === 0) {
        plainSash(k, 0, 6.03, 0, 0.83, 1.09)
        for (const x of [-2.34, 2.34]) {
          plainSash(k, x, 3.81, 0, 1.11, 1.31)
          glazed(k, x, 0.96, 1.73, 1.22, { frame: green, transom: 0.74, lintel: red })
        }
        return
      }
      for (const x of [-4.55, -1.7, 1.67, 4.62]) plainSash(k, x, 3.84, 0, 1.09, 1.3)
      for (const x of [-4.55, -1.7, 4.62]) glazed(k, x, 0.93, 1.79, 1.24, { transom: 0.69, frame: cream })
      houseDoor(k, 1.67, threshold(k, site, face, 1.67) + 0.05, green)
    })
    stack(k, 2597.35, 882.39, 7.2, 9.2, red, 3)
    stack(k, 2586, 879.98, 7.2, 9.04, stock)
    return true
  },
}
export default model
