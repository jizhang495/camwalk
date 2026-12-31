import type { Kit } from '../kit'
import { bistro, counter, shelves } from './displayJoinery'
import { bar, cornerRoom, pendant, roundTable, settle } from './petersfieldBars'
import { backBar } from './regentShopRooms'
import { stool } from './regentBars'
import { framedPrint } from './shopDisplays'
import { stationBakes, stationCoffee } from './stationSquareShops'

const oak = '#b47b4b'
const ink = '#2a2926'
const leather = '#873729'
const brass = 'metal:#bc9659'
const teal = '#326566'
const ceiling = 3.352
const quarter = Math.PI / 2

function windowBar(k: Kit, width: number, seats: number) {
  k.box(0, 0.961, -0.29, width, 0.079, 0.546, oak)
  for (const s of [-1, 1]) k.box(s * (width / 2 - 0.156), 0.463, -0.324, 0.056, 0.926, 0.458, ink)
  for (let i = 0; i < seats; i++) {
    const x = ((i + 0.5) / seats - 0.5) * width
    stool(k, x, -0.919, 0.715, i % 2 ? teal : '#c26131')
    if (i % 2) k.cyl(x, 1.078, -0.402, 0.055, 0.038, 0.156, '#efdfcc', 7)
  }
}

// The hotel occupies three bays, turning the corner towards Great
// Northern Road. The designer's mix of upholstered seats and framed art
// extends behind both windows. Table and counter positions are estimated.
// https://www.philipwattsinteriors.com/02-chill-cambridge.html
function chill(k: Kit) {
  // prettier-ignore
  cornerRoom(k, [
    [-17.083,-11.436], [-17.083,-0.82], [-2.556,-0.82], [-2.556,-12.04], [-17.083,-12.04],
  ], 2, ceiling, '#d7c3aa', '#947556')
  for (const x of [-15.21, -5.1]) {
    k.at(x, 0, -0.839, 0, () => windowBar(k, 3.385, 4))
    pendant(k, x, -1.337, ceiling, '#ce622e')
  }
  for (const z of [-4.08, -8.73]) {
    k.at(-17.061, 0, z, -quarter, () => windowBar(k, 3.89, 4))
    pendant(k, -16.446, z, ceiling, '#cd743b')
  }
  k.at(-12.86, 0, -5.53, 0, () => settle(k, 3.24, teal))
  k.at(-12.86, 0, -4.46, 0, () => roundTable(k, '#a75f33'))
  k.at(-13.57, 0, -7.97, -0.154, () => roundTable(k, leather))
  for (const x of [-7.49, -4.35]) {
    k.at(x, 0, -4.831, x < -6 ? -0.26 : 0.26, () => bistro(k, oak, teal))
    pendant(k, x, -4.831, ceiling, ink)
  }
  k.at(-5.119, 0, -7.63, 0, () => counter(k, 4.54, teal, oak))
  k.at(-5.119, 0, -9.21, 0, () => backBar(k, 3.944, ink))
  k.box(-5.119, 1.678, -9.386, 4.36, ceiling, 0.068, '#856244')
  k.sign(-5.119, 2.66, -9.347, 2.614, 0.536, 'CHILL #2', 'transparent', '#fff0d2', 0, {
    height: 0.88,
    border: false,
  })
  k.at(-10.603, 0, -10.143, 0, () => counter(k, 3.739, oak, '#eadcc9'))
  k.at(-11.22, 0.94, -10.143, 0, () => stationCoffee(k, '#c55b34'))
  k.at(-7.729, 0, -10.143, 0, () => stationBakes(k, 1.949, oak))
  for (let i = 0; i < 4; i++) framedPrint(k, -14.9 + i * 1.75, 1.866, -11.952, 1.229, 1.347, i)
  for (const x of [-13.17, -10.198, -7.327]) pendant(k, x, -9.87, ceiling, teal)
}

// Station Tavern. The brick slip supplier records padded stools, leather
// chairs, books and raised seating. Keep the lounge floor separate from
// the doorway and the bar, and stop short of the CyclePoint stair.
// https://brickslips.co.uk/case-studies/station-tavern-cambridge-uk/
function tavern(k: Kit) {
  // prettier-ignore
  cornerRoom(k, [
    [-2.552,-0.82], [7.096,-0.82], [7.096,-12.38], [-2.552,-12.38],
  ], 1, ceiling, 'brick:#b37558', '#825437')
  k.at(-2.46, 0, -6.1, quarter, () => bar(k, 4.91, '#51352b', 5, 'CASK ALES'))
  const moss = '#586141'
  // Wide raised return on the east side, with three padded settles.
  k.box(5.23, 0.086, -6.39, 3.59, 0.172, 9.842, '#855736')
  k.box(3.488, 0.175, -6.39, 0.107, 0.01, 9.842, brass)
  for (const z of [-3.18, -6.36, -9.54]) {
    k.at(6.983, 0.172, z, -quarter, () => settle(k, 2.71, moss))
    k.at(5.575, 0.172, z, quarter, () => roundTable(k, leather))
    pendant(k, 5.575, z, ceiling, brass)
  }
  for (const z of [-2.82, -8.95]) {
    k.at(1.989, 0, z, -0.12, () => roundTable(k, '#985637'))
    pendant(k, 1.989, z, ceiling, ink)
  }
  k.at(-0.392, 0, -10.202, 0, () => bistro(k, oak, leather))
  for (const x of [-0.855, 4.713]) {
    k.at(x, 0, -12.082, 0, () => shelves(k, 2.52, '#422d1f', ['#724a35', teal, moss, leather, '#cca06a'], 6))
  }
  // Large station clock over the brickwork between the bookcases.
  const x = 1.902
  k.cyl(x, 1.939, -12.199, 0.892, 0.892, 0.158, ink, 24, quarter)
  k.cyl(x, 1.939, -12.111, 0.807, 0.807, 0.028, '#f2ddad', 24, quarter)
  for (let i = 0; i < 12; i++) {
    const theta = (i * Math.PI) / 6
    k.box(
      x - 0.68 * Math.sin(theta),
      1.939 + 0.68 * Math.cos(theta),
      -12.087,
      0.041,
      0.148,
      0.013,
      ink,
      0,
      0,
      theta
    )
  }
  k.rod(x, 1.939, -12.072, x - 0.345, 2.121, -12.072, 0.043, ink, 6)
  k.rod(x, 1.939, -12.077, x + 0.479, 2.197, -12.077, 0.031, ink, 6)
}

export function hotelRooms(k: Kit) {
  chill(k)
  tavern(k)
}
