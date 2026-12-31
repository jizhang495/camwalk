import { panel } from '../blocks/botolphMasonry'
import { bistro } from '../blocks/displayJoinery'
import { menu, prints } from '../blocks/norfolkJoinery'
import { stool } from '../blocks/regentBars'
import { brassPendant } from '../blocks/stAndrewBar'
import { terrain, type Kit } from '../kit'
import { pubBar, pubSnug } from './kiteTaprooms'
import { bar, bay, snugs, stools, tables } from './redLionPlan'

// CAMRA describes painted wainscot, timber counter, boards and tiles.
// https://pubs.cambridge-camra.org.uk/viewnode.php?id=1654
// The operator’s gallery shows dining and seating areas. The layout here
// is estimated, keeping the public room clear of the service range.
// https://www.redliongrantchester.co.uk/gallery
const oak = '#684431'
const paint = '#48564e'
const chalk = 'render:#dfd6c7'

function hearth(k: Kit) {
  k.box(0, 1.38, 0.15, 1.8, 3.21, 0.3, 'brick:#b8886e')
  k.box(0, 0.54, 0.31, 1.16, 1.14, 0.04, '#322822')
  k.box(0, 1.21, 0.34, 1.86, 0.14, 0.35, oak)
  k.box(0, 0.03, 0.28, 1.86, 0.065, 0.56, 'slate:#676565')
  for (const s of [-1, 1]) {
    k.box(s * 0.143, 0.18, 0.37, 0.62, 0.127, 0.16, '#4f3022', 0, 0, s * -0.32)
    k.box(s * 0.095, 0.121, 0.426, 0.3, 0.09, 0.058, 'light:#ff9031')
    k.cyl(s * 0.68, 1.374, 0.415, 0.061, 0.06, 0.19, '#ede5cc', 8)
  }
  k.box(0, 1.945, 0.325, 1.15, 0.91, 0.06, oak)
  panel(k, 0, 1.945, 0.363, 1.04, 0.8, 'glass:#948d80')
}

export function publicBar(k: Kit, grade: (x: number, z: number) => number) {
  // Follow the walkable terrain beneath the room and across the doorway.
  terrain(k, () => {
    const boards = ['#664c3e', '#725541', '#705142', '#6e503f', '#674936']
    for (let i = 0; i < 36; i++) {
      const z = (-8.2 * i) / 36,
        next = (-8.2 * (i + 1)) / 36
      k.convexGround(
        [
          [8, z],
          [22.25, z],
          [22.25, next],
          [8, next],
        ],
        0.028,
        'weatheredOak:' + boards[i % boards.length]
      )
    }
    k.convexGround(bay, 0.028, 'weatheredOak:#705142')
    for (const [i, tint] of ['#5c3128', '#c89964', '#733a2d'].entries()) {
      const d = 0.078 * i
      k.convexGround(
        [
          [8.3 + d, -3.4 - d],
          [11.57 - d, -3.4 - d],
          [11.57 - d, -7.01 + d],
          [8.3 + d, -7.01 + d],
        ],
        0.032 + i * 0.004,
        tint
      )
    }
    k.convexGround(
      [
        [15.76, 0.15],
        [17.76, 0.15],
        [17.76, -2.42],
        [15.76, -2.42],
      ],
      0.036,
      'flags:#dbcdb0'
    )
  })
  const ceiling = 3.03
  k.box(15.15, ceiling + 0.045, -4.12, 14.35, 0.09, 8.23, '#e2d6ba')
  k.box(15.15, 1.25, -8.235, 14.3, 3.62, 0.09, chalk)
  for (const x of [8.05, 22.25]) k.box(x, 1.25, -4.12, 0.14, 3.62, 8.23, chalk)
  for (const [x, z, turn, length] of [
    [15.15, -8.19, 0, 14.06],
    [8.12, -4.1, 1, 8.18],
    [22.18, -4.1, -1, 8.18],
  ]) {
    k.at(x, 0, z, (turn * Math.PI) / 2, () => {
      k.box(0, 0.35, 0.023, length, 1.46, 0.044, paint)
      k.box(0, 1.117, 0.048, length, 0.08, 0.092, '#756553')
      for (let u = 0.24; u < length; u += 0.57) k.box(u - length / 2, 0.42, 0.065, 0.048, 1.31, 0.041, paint)
    })
  }
  k.at(bar.x, grade(bar.x, bar.z), bar.z, 0, () => {
    // The floor falls by about 12 cm across the width of the counter.
    k.box(0, -0.035, 0, bar.width - 0.14, 0.18, 0.64, oak)
    k.box(0, -0.035, -1.23, bar.width - 0.04, 0.18, 0.29, oak)
    pubBar(k, bar.width, '#77543c', 4)
  })
  for (const [x, z] of stools) k.at(x, grade(x, z), z, 0, () => stool(k, 0, 0, 0.739, '#8d4c39'))
  k.at(18.15, 1.82, -8.14, 0, () => menu(k, 1.43, 'The Red Lion'))
  k.at(8.144, 1.88, -5.22, Math.PI / 2, () => prints(k, 3))
  k.at(19.89, 1.87, -8.16, 0, () => prints(k, 2))
  for (const [i, [x, z]] of snugs.entries())
    k.at(x, grade(x, z), z, i ? 0 : Math.PI / 2, () => pubSnug(k, i ? '#944d3b' : '#56675a'))
  for (const [x, z] of tables) k.at(x, grade(x, z), z, 0, () => bistro(k, oak, '#975849'))
  k.at(19.95, grade(19.95, 0.35), 0.35, 0, () => {
    k.box(0, 0.147, 0, 2.63, 0.54, 0.62, paint)
    k.box(0, 0.477, 0, 2.63, 0.12, 0.62, '#914c37')
  })
  k.at(22.08, grade(22.08, -4.09), -4.09, -Math.PI / 2, () => hearth(k))
  for (const x of [9.14, 12.24, 15.38, 18.46, 21.37]) {
    k.box(x, ceiling - 0.081, -4.13, 0.136, 0.17, 8.19, oak)
    k.at(x, 0, x > 16 ? -2.44 : -3.63, 0, () => brassPendant(k, ceiling - 0.16, paint))
  }
  // A closed door beyond the public room, beside the bar.
  k.box(10.86, 0.94, -8.08, 1.3, 2.42, 0.09, oak)
  for (const y of [0.58, 1.58]) k.box(10.86, y, -8.029, 0.96, 0.78, 0.038, '#77563e')
  k.cyl(11.34, 1.02, -7.96, 0.048, 0.048, 0.111, 'metal:#b59759', 8, Math.PI / 2)
}
