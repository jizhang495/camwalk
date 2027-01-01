import { panel } from '../blocks/botolphMasonry'
import { menu, prints } from '../blocks/norfolkJoinery'
import { spray } from '../blocks/planting'
import { stool } from '../blocks/regentBars'
import { brassPendant } from '../blocks/stAndrewBar'
import { terrain, type Kit } from '../kit'
import { bar, bay, bays, end, fire, highSeats, ledge, posts, seats } from './greenDragonPlan'
import { pubBar, pubSnug } from './kiteTaprooms'

// The gallery shows the timber bar, boarded and carpeted areas, leather
// settles and the open brick inglenook, also described by CAMRA.
// https://greendragoncambridge.co.uk/ (IMG_3811, IMG_38131, IMG_38171,
// IMG_38201, IMG_3823 and IMG_3831). Positions and proportions are estimates.
// https://camra.org.uk/pubs/green-dragon-cambridge-131498
const beam = 'weatheredOak:#3e3028'
const cream = 'render:#e7d6b8'
const lining = '#b8a98e'
const ceiling = 2.605

function floors(k: Kit) {
  terrain(k, () => {
    // The boarded section runs from the entrance to the servery.
    const boards = ['#593d29', '#60452f', '#61432a', '#5a3d2d']
    for (let i = 0; i < 35; i++) {
      const l = 0.18 + i * 0.213,
        r = l + 0.213,
        back = i < 34 ? -9.79 : -6.31
      k.convexGround(
        [
          [l, 0],
          [r, 0],
          [r, back],
          [l, back],
        ],
        0.029,
        'weatheredOak:' + boards[i % 4]
      )
    }
    for (const x of bays) k.convexGround(bay(x), 0.029, 'weatheredOak:#63472f')
    // A dark bound edge around the carpet on the far side of the hearth.
    for (const [i, colour] of ['#543c2d', '#a88c6d', '#836e5b'].entries()) {
      const inset = i * 0.084,
        l = 7.41 + inset,
        r = end - inset
      k.convexGround(
        [
          [l, -inset],
          [r, -inset],
          [r, -6.38 + inset],
          [l, -6.38 + inset],
        ],
        0.03 + i * 0.004,
        colour
      )
    }
    for (let i = 0; i < 11; i++)
      for (let j = 0; j < 10; j++) {
        const x = 7.901 + i * 0.561,
          z = -0.527 - j * 0.571
        k.convexGround(
          [
            [x - 0.126, z],
            [x, z + 0.126],
            [x + 0.126, z],
            [x, z - 0.126],
          ],
          0.042,
          '#705448'
        )
      }
  })
  k.box(end / 2, ceiling + 0.05, -3.16, end, 0.1, 6.41, cream)
  k.box(3.83, ceiling + 0.05, -8.05, 7.27, 0.1, 3.58, cream)
}

function inglenook(k: Kit) {
  const clay = 'brick:#a35f49:#a6826b'
  // Deep firebacks, brown lintels and pale mixed stock at the jambs.
  k.box(0, 1.14, 0, 0.35, 3.05, 2.18, 'brick:#803c2c:#874f39')
  k.box(0, 2.175, 0, 1.52, 1.073, 2.18, clay)
  for (const s of [-1, 1]) {
    k.box(0, 0.706, s * 0.934, 1.54, 2.04, 0.32, 'stock:#b18662:#c7a27d')
    k.box(s * 0.689, 1.644, 0, 0.269, 0.216, 2.29, beam)
    k.box(s * 0.708, 1.779, 0, 0.283, 0.065, 2.24, '#694533')
    k.box(s * 0.453, 0.052, 0, 0.75, 0.14, 1.59, 'slate:#59514d')
  }
  // In the operator's summer pictures there are plants in the opening.
  for (const z of [-0.48, 0.42]) {
    k.cyl(-0.47, 0.286, z, 0.167, 0.113, 0.334, '#79503b', 8)
    k.at(-0.47, 0.51, z, -Math.PI / 2, () => {
      spray(k, 0, 0, 0, 0.223)
      spray(k, 0, 0.16, 0, 0.177)
      spray(k, 0.061, 0.29, -0.019, 0.173)
    })
  }
  // The lintel in IMG_3823 carries a painted inscription about Cromwell.
  // Keep the name and dates without claiming the pub legend as history.
  k.at(-0.832, 1.644, 0, -Math.PI / 2, () =>
    k.sign(0, 0, 0, 1.57, 0.183, 'Oliver Cromwell    1599–1658', 'transparent', '#d7bd98', 0, {
      border: false,
      font: 'Georgia',
      weight: 500,
    })
  )
  k.box(0.461, 0.42, 0, 0.53, 0.82, 1.437, '#794033')
  k.box(0.469, 0.746, 0, 0.611, 0.066, 1.48, '#73432a')
}

function roomStructure(k: Kit) {
  for (const [x, z, turn, w] of [
    [0.17, -3.184, 1, 6.34],
    [0.286, -8.056, 1, 3.44],
    [end - 0.071, -3.21, -1, 6.24],
    [10.76, -6.288, 0, 6.77],
    [7.42, -8.06, -1, 3.62],
    [3.87, -9.79, 0, 7.41],
  ])
    k.at(x, 0, z, (turn * Math.PI) / 2, () => {
      k.box(0, 1.195, 0, w, 2.96, 0.127, cream)
      k.box(0, 0.342, 0.078, w, 1.222, 0.043, lining)
      k.box(0, 0.977, 0.099, w, 0.065, 0.087, beam)
      for (let i = 0.115; i < w; i += 0.366) k.box(i - w / 2, 0.371, 0.107, 0.021, 1.128, 0.022, '#a99578')
    })
  for (const x of [2.87, 5.07, 7.55, 9.83, 13.11]) k.box(x, 2.526, -3.143, 0.134, 0.196, 6.23, beam)
  for (const z of [-0.251, -3.09, -6.044]) k.box(7.08, 2.508, z, 13.84, 0.218, 0.17, beam)
  for (const x of posts) {
    k.box(x, 1.186, -6.075, 0.215, 2.74, 0.208, beam)
    k.box(x, 0.417, -6.075, 0.276, 1.136, 0.266, cream)
    k.box(x, 1.018, -6.075, 0.322, 0.078, 0.305, beam)
  }
  // Old wall studs remain visible through the opening into the snug.
  for (const x of [7.56, 8.39, 9.24, 9.91]) k.box(x, 1.2, -0.218, 0.104, 2.878, 0.133, beam)
  k.rod(7.56, 2.519, -0.22, 9.25, 0.925, -0.22, 0.078, beam, 4)
  k.at(0.281, 1.719, -2.625, Math.PI / 2, () => prints(k, 3))
  k.at(12.29, 1.788, -6.197, 0, () => prints(k, 2))
  k.at(9.352, 1.709, -6.191, 0, () => menu(k, 1.48, 'THE GREEN DRAGON'))
  k.at(13.97, 1.79, -2.89, -Math.PI / 2, () => {
    k.cyl(0, 0, 0, 0.278, 0.278, 0.07, beam, 20, Math.PI / 2)
    k.cyl(0, 0, 0.047, 0.237, 0.237, 0.021, '#f0ddaf', 20, Math.PI / 2)
    k.rod(-0.081, 0.102, 0.063, 0, 0, 0.063, 0.016, '#33241c', 4)
    k.rod(0, 0, 0.063, 0.177, 0.061, 0.063, 0.012, '#33241c', 4)
  })
  k.box(1.007, 1.151, -9.632, 1.086, 2.36, 0.077, '#3e3027')
  panel(k, 1.007, 1.102, -9.587, 0.964, 2.282, '#495e4e')
  panel(k, 1.007, 1.513, -9.579, 0.713, 1.143, 'glass:#889996')
  k.box(1.389, 0.885, -9.55, 0.118, 0.037, 0.063, 'metal:#c3a06c')
}

export function greenDragonRooms(k: Kit, grade: (x: number, z: number) => number) {
  floors(k)
  roomStructure(k)
  k.at(fire[0], grade(...fire), fire[1], 0, () => inglenook(k))
  // High drinks ledge and stools beside the old frame, just clear of
  // the circulation behind the chimney breast.
  k.at(ledge.x, grade(ledge.x, ledge.z), ledge.z, 0, () => {
    k.box(0, 1.032, 0, ledge.width, 0.072, 0.436, '#5e3825')
    for (const s of [-0.708, 0.708]) k.box(s, 0.507, 0, 0.078, 1.025, 0.298, beam)
    k.box(0, 1.19, 0.067, 0.176, 0.241, 0.022, '#d2b38a')
  })
  for (const x of highSeats) k.at(x, grade(x, -5.61), -5.61, 0, () => stool(k, 0, 0, 0.72, '#644133'))
  k.at(bar.x, grade(bar.x, bar.z), bar.z, 0, () => {
    pubBar(k, bar.width, 'weatheredOak:#865b3c', 5)
    for (let i = 0; i < 31; i++) k.box((i - 15) * 0.161, 0.46, 0.351, 0.018, 0.731, 0.022, '#683f2c')
    k.box(1.48, 1.093, 0, 0.41, 0.108, 0.34, '#292827')
    k.box(1.48, 1.273, -0.112, 0.402, 0.318, 0.054, '#272524', 0.23)
  })
  for (const [x, z, turn] of seats)
    k.at(x, grade(x, z), z, (turn * Math.PI) / 2, () => {
      pubSnug(k, '#703c35')
      for (let i = -4; i <= 4; i++) k.box(i * 0.222, 0.81, -0.542, 0.038, 0.038, 0.03, '#4c2725', 0, 0, 0.785)
    })
  for (const x of [2.73, 4.38, 6.11]) k.at(x, 0, -8.06, 0, () => brassPendant(k, ceiling, 'light:#ffe4aa'))
  for (const [x, z] of [
    [1.43, -1.44],
    [11.38, -1.33],
    [12.16, -5.31],
  ])
    k.at(x, 0, z, 0, () => brassPendant(k, ceiling, '#b48850'))
}
