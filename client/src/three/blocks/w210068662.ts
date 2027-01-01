import type { Kit } from '../kit'
import { walls, sheet, type P3 } from '../regional/placeParts'
import { croftersOutline } from '../regional/places/plans/lammasPool'
import { shedRoof, lapBoards, shedDoor } from './sheepsGreen'
import type { BuildingDetail } from './types'

// 2023 west view, with the pool visible past the left edge of the hut.
// https://camvalleyforum.uk/wp-content/uploads/2023/11/21486-CAMBRIDGE-redacted-final-bathing_water_application.pdf#page=21
// https://www.cambridge.gov.uk/wellbeing-walks
const boarding = '#383028',
  green = '#385642',
  cream = '#f1ebd7',
  eaves = 2.41

function servingHatch(k: Kit) {
  // Enclose the hatch, leaving room between the back and the counter
  // for shelves of drinks, an espresso machine and a pastry case.
  k.box(0, 1.56, -0.86, 3.18, 1.34, 0.13, '#372c25')
  k.box(0, 2.18, -0.4, 3.22, 0.125, 0.88, '#695241')
  k.box(0, 0.961, -0.347, 3.38, 0.097, 1.14, '#b69167')
  for (const s of [-1, 1]) {
    k.box(s * 1.567, 1.56, -0.421, 0.139, 1.22, 0.85, '#816044')
    k.box(s * 1.595, 1.53, 0.062, 0.125, 1.3, 0.146, cream)
    k.rod(s * 1.72, 2.05, 0.024, s * 1.72, 2.176, 1.451, 0.026, 'metal:#fbf5dd', 6)
  }
  for (let level = 0; level < 2; level++) {
    const y = 1.366 + level * 0.351
    k.box(-0.766, y, -0.668, 1.39, 0.05, 0.262, '#b99472')
    for (let j = 0; j < 7; j++) {
      const x = -1.335 + 0.187 * j
      const drink = ['#e49c4e', '#597c59', '#bc5941', '#86abb3'][(j + level) % 4]
      k.cyl(x, y + 0.134, -0.647, 0.055, 0.063, 0.215, drink, 7)
      k.cyl(x, y + 0.255, -0.647, 0.031, 0.031, 0.039, cream, 7)
    }
  }
  k.box(-0.848, 1.246, -0.29, 1.118, 0.476, 0.427, 'metal:#65665f')
  k.box(-0.848, 1.253, -0.074, 0.968, 0.305, 0.036, '#25271e')
  for (const x of [-1.11, -0.65]) {
    k.cyl(x, 1.084, -0.047, 0.084, 0.061, 0.149, cream, 8)
    k.box(x, 1.438, -0.046, 0.173, 0.085, 0.082, 'metal:#aeb1a4')
  }
  k.box(0.82, 1.049, -0.164, 1.09, 0.092, 0.497, cream)
  k.box(0.82, 1.475, -0.173, 1.09, 0.047, 0.454, 'metal:#ceccc0')
  for (const x of [0.301, 1.34]) k.box(x, 1.295, 0.02, 0.047, 0.416, 0.051, 'metal:#ccccc6')
  for (let i = 0; i < 4; i++) {
    const x = 0.44 + i * 0.248
    k.ball(x, 1.17, -0.153, 0.103, 0.081, 0.129, i % 2 ? '#da9c61' : '#aa6344')
  }
  k.box(0.82, 1.286, 0.042, 1, 0.375, 0.017, 'plateGlass:#d4edee')
  // Peaked canopy. Its temporary outer legs would be in the walk.
  const l: P3 = [-1.819, 2.186, 1.47],
    r: P3 = [1.819, 2.186, 1.47],
    a: P3 = [-1.819, 2.186, 0.05],
    b: P3 = [1.819, 2.186, 0.05],
    p: P3 = [0, 3.061, 0.632]
  for (const points of [
    [l, r, p],
    [r, b, p],
    [b, a, p],
    [a, l, p],
  ])
    sheet(k, points, cream)
  k.box(0, 2.149, 1.458, 3.664, 0.119, 0.047, '#8ba255')
  k.box(0, 2.211, 1.477, 1.809, 0.286, 0.069, '#ae4338')
  k.sign(0, 2.211, 1.519, 1.73, 0.253, 'CROFTERS', 'transparent', '#fff0ce', 0, { height: 0.68, weight: 700 })
}

export default {
  id: 'w210068662',
  name: 'Crofters',
  aliases: ['Crofters Kiosk'],
  view: [-204.889, 928.867, -190.967, 927.589, 1.61],
  eaves,
  roofRise: 1.06,
  wall: boarding,
  roof: 'slate:#725740',
  mass(k, site) {
    const [a, b, c, d] = croftersOutline
    shedRoof(k, [d, a, b, c], eaves, 1.06, 'slate:#725740', boarding, '#322923')
    walls(
      k,
      site,
      eaves,
      ({ w }, base, i) => {
        const wall = (x: number, width: number, h = eaves) => {
          k.box(x, (base + h) / 2, -0.093, width, h - base, 0.186, boarding)
          k.at(x, 0, 0, 0, () => lapBoards(k, width, h, '#241f1b'))
        }
        if (i === 3) {
          const left = w / 2 + 0.054
          wall((0.054 - w / 2) / 2, left)
          wall((3.194 + w / 2) / 2, w / 2 - 3.194)
          wall(1.624, 3.14, 0.954)
          k.box(1.624, 2.273, -0.084, 3.14, 0.274, 0.181, boarding)
          k.at(1.624, 0, 0, 0, () => servingHatch(k))
          k.box(-2.99, 1.519, 0.077, 2.678, 0.861, 0.104, cream)
          k.sign(-2.99, 1.704, 0.14, 2.579, 0.383, 'LAMMAS LAND PADDLING POOL', green, cream, 0, {
            height: 0.49,
            weight: 600,
          })
          for (let j = 0; j < 7; j++)
            k.cyl(
              -4.064 + j * 0.355,
              1.295,
              0.136,
              0.121,
              0.121,
              0.026,
              j % 3 ? '#579092' : '#698156',
              10,
              Math.PI / 2
            )
          k.box(-0.805, 1.48, 0.076, 0.878, 1.28, 0.102, cream)
          for (let j = 0; j < 12; j++)
            k.cyl(
              -1.059 + 0.249 * (j % 3),
              1.063 + 0.274 * Math.floor(j / 3),
              0.134,
              0.105,
              0.105,
              0.034,
              ['#ada439', '#d15b58', '#81443f', '#72a492'][j % 4],
              10,
              Math.PI / 2
            )
          k.box(3.797, 1.627, 0.084, 0.992, 0.874, 0.113, '#ede4ca')
          k.sign(3.797, 1.627, 0.158, 0.913, 0.801, 'ICE CREAM', '#253c30', cream, 0, { height: 0.214 })
        } else {
          wall(0, w + 0.029)
          if (i === 1) shedDoor(k, -1.969, 0.039, '#56463a', '#241f1b')
          if (i === 0 || i === 1) {
            const x = i === 0 ? -1.013 : 2.751
            k.box(x, 1.816, 0.067, 1.089, 0.431, 0.11, '#191c17')
            for (let j = 0; j < 5; j++) k.box(x, 1.652 + 0.082 * j, 0.143, 1.055, 0.04, 0.076, '#584b3f', 0.451)
          }
        }
        for (const s of [-1, 1]) k.box(s * (w / 2 - 0.034), 1.124, 0.051, 0.085, 2.479, 0.107, '#2b241e')
        if (i === 3 || i === 1) {
          k.box(0, 2.323, 0.061, w + 0.133, 0.177, 0.147, '#271f1b')
          k.box(0, eaves - 0.051, 0.16, w + 0.128, 0.079, 0.089, 'metal:#5d5248')
        }
        if (i === 2 || i === 0) k.cyl(0.184 - w / 2, 1.08, 0.109, 0.054, 0.054, 2.331, 'metal:#342d27', 7)
      },
      croftersOutline
    )
    return true
  },
} satisfies BuildingDetail
