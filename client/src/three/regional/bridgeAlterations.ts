import type { Kit } from '../kit'
import { clothesRail } from '../blocks/marketStreetDisplays'
import { counter, lining } from '../blocks/displayJoinery'
import { plate, rect } from './magdaleneRiver'

// 16A Bridge Street, left of the way to Jordan's Yard. The frosted panels,
// desk fan, shirt rail and lettering follow Tilman2007's 14 June 2025 view.
// https://commons.wikimedia.org/wiki/File:1331841_II_15_AND_16,_BRIDGE_STREET_Cambridge_20250614_0004.jpg
const ink = '#282629',
  white = '#efece0',
  brass = 'metal:#ad8450',
  steel = 'metal:#a5a4a0'

function workshop(k: Kit) {
  // The room beyond the frosted panes is estimated.
  k.at(2.338, 0, -0.239, 0, () => lining(k, 3.714, 2.261, 4.767, '#bba981', '#876754'))
  k.at(3.436, 0, -0.731, 0, () => clothesRail(k, 1.168, ['#48536a', '#858989', '#324765', '#454e62']))
  k.at(0.806, 0, -2.578, Math.PI / 2, () => clothesRail(k, 2.416, ['#2d3036', '#907867', '#59433f', '#40474f']))
  k.at(2.894, 0, -2.145, 0, () => counter(k, 2.017, '#816547', '#bca37d'))
  // Sewing table, rolls of thread and a task light.
  k.box(2.745, 0.791, -4.422, 2.673, 0.064, 0.781, '#8a653e')
  for (const x of [1.502, 3.988]) k.box(x, 0.374, -4.422, 0.081, 0.766, 0.64, ink)
  k.box(2.338, 0.855, -4.32, 0.65, 0.081, 0.253, white)
  k.box(2.562, 1.044, -4.32, 0.138, 0.357, 0.204, white)
  k.box(2.321, 1.21, -4.32, 0.572, 0.128, 0.22, white)
  k.box(2.113, 1.101, -4.32, 0.137, 0.132, 0.139, white)
  k.box(2.117, 0.968, -4.32, 0.012, 0.159, 0.013, steel)
  k.cyl(2.653, 1.181, -4.32, 0.092, 0.092, 0.092, ink, 9, 0, 0, Math.PI / 2)
  for (const [i, c] of ['#cb6446', '#695236', '#e0c98c', '#456351'].entries())
    k.cyl(3.089 + 0.133 * i, 0.902, -4.181, 0.043, 0.058, 0.159, c, 7)
  k.box(2.711, 1.852, -4.858, 2.632, 0.097, 0.242, '#685346')
  k.box(2.711, 1.8, -4.783, 2.53, 0.021, 0.054, 'light:#ffedd3')
  // The small white fan sits just above the obscured glass.
  k.box(2.183, 0.613, -0.616, 0.822, 1.23, 0.541, '#bdab83')
  k.cyl(2.184, 1.253, -0.62, 0.104, 0.127, 0.051, white, 8)
  k.box(2.184, 1.33, -0.62, 0.04, 0.189, 0.037, white)
  k.cyl(2.184, 1.494, -0.62, 0.177, 0.182, 0.08, steel, 16, Math.PI / 2)
  for (let i = 0; i < 8; i++) k.box(2.184, 1.494, -0.573, 0.011, 0.352, 0.01, white, 0, 0, (i * Math.PI) / 8)
  k.cyl(2.184, 1.494, -0.554, 0.043, 0.041, 0.03, white, 9, Math.PI / 2)
}

export function alterations(k: Kit, foot: number) {
  k.sign(3.732, 2.398, 0.107, 0.357, 0.131, '16a', 'transparent', white, 0, {
    height: 0.86,
    weight: 700,
    pixelsPerMetre: 600,
  })
  k.at(0, foot, 0, 0, () => {
    workshop(k)
    for (const [l, r] of [
      [0.501, 1.344],
      [1.761, 2.775],
      [2.862, 3.897],
    ])
      plate(k, rect(l, 0.502, r, 1.281), [], '#a9ada8', -0.175)
    k.box(0.923, 1.541, -0.151, 0.732, 0.416, 0.021, '#cdcac2')
    for (const [i, t] of ['STITCH', 'EXPRESS', 'ALTERATIONS & REPAIRS'].entries()) {
      k.sign(
        0.926,
        1.662 - i * 0.101,
        -0.131,
        i === 2 ? 0.708 : 0.49,
        i === 2 ? 0.06 : 0.098,
        t,
        'transparent',
        i === 0 ? '#946819' : ink,
        0,
        { height: 0.82, weight: 700, pixelsPerMetre: 640 }
      )
    }
    for (const [i, t] of ['CLOTHING ALTERATION', 'COMPANY'].entries())
      k.sign(2.261, 1.102 - 0.154 * i, -0.158, 0.892, 0.106, t, 'transparent', ink, 0, {
        height: 0.874,
        font: 'Georgia, serif',
        pixelsPerMetre: 640,
      })
    k.box(3.378, 1.656, -0.217, 0.388, 0.271, 0.021, '#f7f4ed', 0, 0, 0.066)
    k.sign(3.378, 1.646, -0.189, 0.31, 0.095, 'OPEN', 'transparent', '#a98037', 0, { height: 0.81 })
  })
}

/** Hanging college board above the passage. The former bare bracket
 * in the 2017 view carries the same school name in 2022 and 2025. */
export function bridgeHouseBoard(k: Kit) {
  const x = 6.231
  k.box(x, 3.984, 0.192, 0.028, 0.038, 1.143, ink)
  k.box(x, 3.937, -0.295, 0.044, 0.346, 0.055, ink)
  k.rod(x, 4.137, -0.274, x, 3.979, 0.484, 0.012, ink, 6)
  for (const z of [-0.021, 0.553]) k.box(x, 3.882, z, 0.021, 0.186, 0.022, ink)
  k.at(x, 3.371, 0.254, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.754, 0.894, 0.047, ink)
    for (const turn of [0, Math.PI])
      k.at(0, 0, 0, turn, () => {
        for (const [i, t] of [
          'BRIDGE HOUSE',
          'CAMBRIDGE',
          'SCHOOL OF',
          'VISUAL &',
          'PERFORMING',
          'ARTS',
        ].entries()) {
          k.sign(
            0,
            i === 5 ? -0.307 : 0.372 - i * 0.123,
            0.026,
            0.688,
            i === 5 ? 0.204 : 0.111,
            t,
            'transparent',
            '#f9f4e4',
            0,
            { height: 0.88, font: 'Georgia, serif', weight: 500, pixelsPerMetre: 650 }
          )
        }
        k.box(0, 0.311, 0.026, 0.694, 0.011, 0.006, brass)
      })
  })
}

/** At the rear of the public recess keep the doors closed. The sign on
 * the inner beam and the light brickwork are visible in the current
 * pizzeria photograph. https://locations.pizzaexpress.com/cambridge-bridge-street */
export function jordanDoors(k: Kit, x: number, foot: number, deep: number, head: number) {
  const h = head - foot
  k.at(x, foot, 0, 0, () => {
    k.box(0, h - 0.128, -0.315, 1.782, 0.232, 0.14, ink)
    k.sign(0, h - 0.122, -0.239, 1.29, 0.129, 'JORDAN’S YARD', '#a98a58', ink, 0, {
      height: 0.87,
      font: 'Georgia, serif',
      weight: 800,
      pixelsPerMetre: 470,
    })
    plate(k, rect(-0.912, 0.027, 0.912, h - 0.013), [], 'plateGlass:#6f8583', -deep)
    k.box(0, -0.012, -deep - 1.181, 1.886, 0.076, 2.382, 'flags:#93846f')
    k.box(0, h / 2, -deep - 2.227, 1.958, h + 0.042, 0.143, 'stock:#af956e')
    k.box(0, h, -deep - 1.164, 1.963, 0.121, 2.46, '#6b6256')
    for (const s of [-1, 1]) {
      k.box(s * 0.912, h / 2, -deep - 1.112, 0.079, h, 2.257, 'stock:#967f67')
      k.box(s * 0.109, 1.061, -deep + 0.113, 0.026, 0.442, 0.039, steel)
      k.box(s * 0.457, 0.247, -deep + 0.061, 0.778, 0.29, 0.029, ink)
      k.box(s * 0.467, 1.531, -deep + 0.043, 0.102, 0.079, 0.013, '#dacc9f')
    }
    k.box(0, h - 0.107, -deep - 0.961, 0.32, 0.021, 0.174, 'light:#fce4b6')
    // Door in the left return of the passage, set within the existing wall.
    k.at(-0.911, 0, -1.056, Math.PI / 2, () => {
      k.box(0, 1.009, 0, 1.012, 2.006, 0.025, ink)
      k.box(0, 1.343, 0.021, 0.837, 1.136, 0.018, 'glass:#53635c')
      k.box(0.362, 1.066, 0.047, 0.026, 0.312, 0.044, brass)
      k.sign(0, 1.633, 0.034, 0.503, 0.136, '16a', 'transparent', white, 0, { height: 0.85 })
    })
  })
}
