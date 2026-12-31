import type { Kit } from '../kit'
import { adviceDesk, brochures, terminal } from './andrewDisplays'
import { counter } from './displayJoinery'
import { bench } from './pettyCuryFittings'
import { splayedRoom } from './sussexRooms'

// No. 49 as photographed before the branch closed in March 2018.
// https://commons.wikimedia.org/wiki/File:49%2C_Sidney_Street.jpg
// https://www.santander.co.uk/assets/s3fs-public/2018-09/Cambridge%20Sidney%20Street.pdf
const walnut = '#412e29'
const edge = '#865642'
const red = '#b81824'
const white = '#eee8df'
const glass = 'plateGlass:#b7c6cb'

function windowBay(k: Kit, w: number, panels: number) {
  k.box(0, 0.226, 0, w, 0.732, 0.144, walnut)
  for (let i = 0; i < panels; i++) {
    const x = w * ((i + 0.5) / panels - 0.5)
    k.box(x, 0.341, 0.082, w / panels - 0.121, 0.362, 0.029, edge)
    k.box(x, 0.341, 0.101, w / panels - 0.17, 0.312, 0.019, '#5b382d')
  }
  k.box(0, 0.62, 0.026, w, 0.076, 0.204, '#623e32')
  k.box(0, 1.801, 0.004, w, 2.298, 0.006, glass)
  k.box(0, 2.558, 0, w, 0.054, 0.091, walnut)
  k.box(0, 2.859, -0.063, w, 0.127, 0.219, walnut)
}

// Keep the left office entrance and upper brickwork on their original
// register. The shop's projecting bay steps back to the door on the right.
export function sidneyBank(k: Kit, w: number) {
  const left = w * 0.262,
    right = w * 0.666,
    end = w * 0.961,
    middle = (left + right) / 2,
    leaf = 1.19
  k.at(middle, 0, 0.263, 0, () => windowBay(k, right - left, 3))
  k.box(middle, 0.581, 0.086, right - left, 0.042, 0.317, walnut)
  for (const x of [left, right]) {
    k.box(x, 1.45, 0.164, 0.083, 3, 0.36, walnut)
    k.box(x, 1.492, 0.347, 0.046, 2.82, 0.011, edge)
  }
  k.box(middle, 1.769, 0.266, 0.043, 2.277, 0.066, walnut)
  // Suspended campaign panel in the left half of the bay.
  k.box(middle - 0.825, 1.393, 0.096, 0.973, 1.757, 0.092, '#c3baa8')
  k.box(middle - 0.825, 1.622, 0.15, 0.895, 1.221, 0.026, '#933849')
  k.box(middle - 0.734, 1.497, 0.166, 0.713, 0.459, 0.015, '#55394b')
  for (let i = 0; i < 4; i++)
    k.box(middle - 0.947, 2.089 - 0.064 * i, 0.169, 0.483 - (i % 3) * 0.08, 0.028, 0.013, white)

  const door = right + leaf / 2,
    atm = (right + leaf + end) / 2
  k.box(door, 0, 0.05, leaf, 0.241, 0.332, 'stone:#928b82')
  k.box(door, 1.538, 0.036, leaf, 2.837, 0.006, glass)
  for (const x of [right, right + leaf, end]) k.box(x, 1.476, 0.043, 0.079, 2.95, 0.1, walnut)
  for (const y of [0.178, 0.824, 2.367, 2.831]) k.box(door, y, 0.044, leaf, 0.084, 0.112, walnut)
  for (const z of [-0.066, 0.127]) k.box(door + 0.398, 1.151, z, 0.028, 0.511, 0.031, 'metal:#aeaaa2')
  for (const y of [0.921, 1.376]) k.box(door + 0.398, y, 0.029, 0.032, 0.03, 0.213, 'metal:#aeaaa2')
  k.at(atm, 0, 0.041, 0, () => windowBay(k, end - right - leaf, 2))
  k.at(atm, 0.125, -0.484, 0, () => {
    terminal(k, '#808081', red)
    k.box(0, 1.881, 0.128, 0.859, 0.227, 0.212, red)
    k.sign(0, 1.884, 0.239, 0.758, 0.138, 'Santander', 'transparent', white, 0, { border: false })
  })
  // The party wall shared with No. 48 narrows the rear by about 0.7 m.
  // The counter, writing desk, bench and leaflet stand are estimates.
  k.at(0, 0.12, 0, 0, () => {
    splayedRoom(
      k,
      [
        [left, 0],
        [end, 0],
        [end - 0.694, -7.563],
        [left, -7.563],
      ],
      1,
      2.841,
      '#ded5c7',
      '#7c746c'
    )
    k.box(4.704, 1.429, -7.454, 3.512, 2.852, 0.09, '#a33639')
    k.at(4.58, 0, -6.054, 0, () => counter(k, 3.475, white, '#c5b296'))
    k.at(3.374, 0, -3.18, 0.327, () => adviceDesk(k, '#b6825b', '#83434a'))
    k.at(7.183, 0, -3.527, -1.663, () => bench(k, '#933849'))
    k.at(4.492, 0, -0.638, -0.158, () => brochures(k, red, '#752c41'))
    k.box(door, 0.007, -0.699, 1.313, 0.014, 1.387, '#4e4844')
    for (const x of [3.56, 6.373])
      for (const z of [-0.639, -2.822, -5.092, -6.625]) k.box(x, 2.818, z, 0.602, 0.041, 0.581, 'light:#ffecc9')
  })
}
