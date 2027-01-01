import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { deck } from '../regional/accordiaParts'
import { slope } from '../regional/conduitShell'
import { unit161 } from '../regional/places/plans/scienceParkEastCourt'
import { panel } from '../wallPanel'
import { frontRoom } from './scienceParkEastParts'
import { charcoal, clear } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// D09 B005, 161 Cambridge Science Park. The south court is recessed
// behind the mapped wall line. Both the return and loading canopy can
// be seen on p. 8 of the March 2026 Bidwells brochure.
const red = 'enamel:#a53039',
  steel = 'metal:#722632',
  glass = 'glass:#354043'
const h = 3.68,
  roof = '#605f5c'
const left = 8.21,
  right = 17.64,
  entry = (left + right) / 2
const plan: Vec2[] = [
  [0, 0],
  [left, 0],
  [left, -5.35],
  [right, -5.35],
  [right, 0],
  [26.12, 0],
  [26.1, -19.92],
  [31.29, -19.84],
  [31.35, -25.64],
  [34.85, -25.59],
  [34.82, -35.9],
  [29.51, -35.98],
  [29.57, -56],
  [0, -56],
]

function landscape(k: Kit, x: number) {
  k.box(x, 0.159, -1.996, 2.61, 0.317, 3.238, 'castConcrete:#bab4a4')
  k.box(x, 0.328, -1.996, 2.384, 0.045, 3.018, 'aggregate:#493e35')
  for (let i = 0; i < 5; i++) {
    leafyShrub(
      k,
      [x + 0.429 * Math.cos(i * 3.141), 0.35, -0.945 - i * 0.533],
      1.279,
      i === 3 ? 1.387 : 0.62 + 0.1 * i,
      foliage(i % 2 ? '#48653e' : '#637f42'),
      { seed: x + i, size: 0.173, cards: 24 }
    )
  }
}

function entrance(k: Kit) {
  k.at(entry, 0.027, -5.35, 0, () => {
    frontRoom(k, 9.4, 5.14)
    glazedEntrance(k, 2.13, 2.67, red, true, true)
    const side = (right - left) / 2 - 1.065
    for (const u of [1.065, -(right - left) / 2]) k.at(u, 0, 0, 0, () => glazing(k, side, 2.67, 3, clear, red))
    k.box(0, 2.711, 0.06, right - left, 0.133, 0.17, steel)
  })
  // The pressed metal skirts descend into the recess on three sides.
  slope(
    k,
    [
      [left, h, -5.35],
      [right, h, -5.35],
      [right - 1.226, 2.811, -3.72],
      [left + 1.226, 2.811, -3.72],
    ],
    red,
    steel
  )
  for (const s of [-1, 1]) {
    const x = s < 0 ? left : right
    slope(
      k,
      [
        [x, h, 0],
        [x, h, -5.35],
        [x - s * 1.226, 2.811, -3.72],
        [x - s * 1.226, 2.811, -1.035],
      ],
      red,
      steel
    )
    k.box(x - s * 1.226, 2.768, -2.376, 0.089, 0.124, 2.708, steel)
    k.box(x - s * 1.226, 1.411, -3.72, 0.099, 2.826, 0.099, red)
    landscape(k, x - s * 1.6)
  }
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6
    k.box(entry, h + 0.02 - 0.869 * t, -5.35 + 1.63 * t, right - left - 2.452 * t, 0.037, 0.061, red)
  }
}

function plant(k: Kit) {
  // A small louvred box rises above the plant yard. Keep the drive
  // clear by placing the intake grilles on the wall of the yard.
  k.box(29.88, 4.22, -30.64, 4.69, 1.276, 8.412, 'ribbedMetal:#b4726b')
  k.box(29.88, 4.901, -30.64, 4.94, 0.138, 8.684, charcoal)
  for (const z of [-28.31, -30.19, -32.27]) {
    k.box(32.249, 4.207, z, 0.083, 0.903, 1.514, 'ribbedMetal:#784d44')
    k.cyl(29.17, 5.25, z, 0.114, 0.114, 0.71, charcoal, 7)
  }
  k.box(33.29, 1.396, -25.502, 2.816, 2.797, 0.081, 'ribbedMetal:#4b4846')
  for (let i = 0; i <= 6; i++) k.box(33.29, 0.411 + i * 0.361, -25.44, 2.816, 0.034, 0.07, charcoal)
}

const model: BuildingDetail = {
  id: 'w28875314',
  name: 'Excelitas Noblelight',
  aliases: ['161 Cambridge Science Park'],
  view: [2155.9, -3296.96, 2154.23, -3311.1, 1.58],
  wall: glass,
  roof,
  eaves: h,
  roofRise: 0,
  mass(k) {
    k.at(...unit161, () => {
      deck(k, plan, h, roof)
      for (let i = 0; i < plan.length; i++) {
        if (i === 2) continue
        along(k, plan[i], plan[(i + 1) % plan.length], (w) => {
          if (i < 5 || i === 13 || i === 12) {
            const office = i === 0 || i === 4
            panel(k, w / 2, -0.381, 0, w, 1.108, 'castConcrete:#7d7972')
            k.at(0, 0.144, 0, 0, () => glazing(k, w, 3.254, Math.round(w / 1.276), office ? clear : glass, red))
            if (office) {
              panel(k, w / 2, 3.151, -0.061, w, 0.515, glass)
              k.at(w / 2, 0.123, -0.037, 0, () => frontRoom(k, w, 4.771, true))
            }
          } else {
            panel(k, w / 2, 1.221, 0, w, 4.452, 'ribbedMetal:#615857')
            for (let j = 1; j < w / 3.23; j++) k.box(j * 3.23, 1.697, 0.075, 0.098, 3.461, 0.111, steel)
          }
          k.box(w / 2, 3.459, 0.084, w + 0.077, 0.358, 0.21, red)
          k.box(w / 2, h, 0.081, w + 0.093, 0.058, 0.243, steel)
        })
      }
      entrance(k)
      plant(k)
    })
    return true
  },
}
export default model
