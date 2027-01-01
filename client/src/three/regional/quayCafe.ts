import type { Kit } from '../kit'
import { bistro, counter, lining } from '../blocks/displayJoinery'
import { espresso } from '../blocks/marketStreetDisplays'
import { bottleRack, cornerRoom } from './hillsDisplay'
import { cup, disc } from './shopProps'
import { hotpot } from './quayRestaurants'

// Café Foy occupies the orange brick corner of Quayside. The two fronts
// share one room. Its back wall and the bar position are estimates.
// https://www.cafefoy.com/
// https://cambridgefoodies.me.uk/2025/04/26/cafe-foy-quayside/
const iron = 'metal:#302b25',
  oak = '#896348',
  linen = '#efe0cb',
  brass = 'metal:#ba945c'
const font = { weight: 500, height: 0.83, border: false, pixelsPerMetre: 469, font: 'Georgia, serif' }

function pumps(k: Kit) {
  for (const x of [-0.134, 0.134]) {
    k.cyl(x, 0.132, 0, 0.033, 0.037, 0.264, 'metal:#cec5b6', 8)
    k.rod(x, 0.231, 0, x, 0.346, 0.076, 0.029, 'metal:#cec5b6', 7)
    k.cyl(x, 0.466, 0.079, 0.022, 0.028, 0.224, '#981533', 6)
    disc(k, x, 0.36, 0.107, 0.084, brass, 10)
    disc(k, x, 0.36, 0.11, 0.075, x < 0 ? '#d48249' : '#8e2037', 10)
  }
}

function bar(k: Kit) {
  k.box(0, 0.57, 0, 4.082, 1.137, 0.642, '#765f4b')
  k.at(0, 1.142, 0, 0, () => espresso(k, iron, '#26507a'))
  k.at(-1.443, 0, -0.155, 0, () => bottleRack(k, 1.162, 4, oak))
  k.at(1.443, 0, -0.155, 0, () => bottleRack(k, 1.162, 4, oak))
  k.box(0, 1.908, 0, 1.639, 0.038, 0.307, oak)
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.189
    cup(k, x, 2.021, 0.017, 0.049, 0.055, 0.192, i % 2 ? '#51512a' : '#69432e', 5)
    cup(k, x, 2.157, 0.017, 0.018, 0.027, 0.112, '#682622', 5)
  }
  k.box(0, 2.72, -0.154, 0.863, 0.849, 0.062, brass)
  k.box(0, 2.72, -0.12, 0.803, 0.798, 0.02, iron)
  k.sign(0, 2.72, -0.104, 0.526, 0.196, 'BAR', 'transparent', '#e5c387', 0, font)
  k.at(0.041, 0, 1.471, 0, () => {
    counter(k, 4.124, linen, oak)
    k.at(-0.756, 0.941, 0.112, 0, () => pumps(k))
  })
}

export function foy(k: Kit) {
  k.sign(2.45, 3.219, -0.092, 1.756, 0.283, 'CAFÉ FOY', 'transparent', linen, 0, font)
  k.at(0, -0.174, 0, 0, () => {
    cornerRoom(
      k,
      [
        [-3.963, -6.728],
        [0.059, -0.103],
        [6.206, -0.103],
        [6.206, -6.728],
      ],
      2,
      3.343,
      '#e4d4c1',
      '#846851'
    )
    k.at(2.845, 0, -6.365, 0, () => bar(k))
    k.box(-1.233, 1.925, -6.679, 1.556, 1.941, 0.039, iron)
    k.sign(-1.233, 2.658, -6.648, 0.664, 0.213, 'FOY', 'transparent', linen, 0, font)
    for (let i = 0; i < 11; i++)
      for (const s of [-1, 1])
        k.box(
          -1.233 + 0.353 * s,
          2.414 - i * 0.117,
          -6.652,
          0.404 + (i % 4) * 0.071,
          0.027,
          0.017,
          i % 2 ? '#ddb57b' : linen
        )
    for (const [x, z] of [
      [2.566, -1.486],
      [4.873, -1.485],
      [2.568, -2.969],
      [4.87, -2.972],
      [-0.101, -2.942],
      [-1.13, -4.831],
    ]) {
      k.at(x, 0, z, 0, () => {
        bistro(k, oak, iron)
        cup(k, -0.146, 0.809, -0.061, 0.037, 0.046, 0.118, linen, 6)
        k.cyl(0, 2.881, 0, 0.012, 0.012, 0.912, iron, 6)
        k.cyl(0, 2.426, 0, 0.046, 0.046, 0.126, brass, 7)
        k.ball(0, 2.296, 0, 0.086, 0.139, 0.086, 'light:#ffdc8f')
      })
    }
  })
}

export function plazaDining(k: Kit) {
  // Remaining window next to the east range. A similar table can be seen
  // in the hotpot restaurant, but the room boundary is uncertain.
  k.at(3.651, -0.133, -0.431, 0, () => {
    lining(k, 6.146, 3.034, 5.668, '#e7d8c8', '#957453')
    for (const x of [-1.637, 1.577]) for (const z of [-1.38, -3.937]) k.at(x, 0, z, 0, () => hotpot(k))
    k.at(0.162, 0, -5.455, 0, () => bottleRack(k, 3.225, 3, oak))
  })
  k.sign(11.35, 2.753, 1.165, 0.716, 0.124, 'FOY', 'transparent', linen, 0, font)
}

export function quayLobby(k: Kit, x: number) {
  k.at(x, -0.241, -0.326, 0, () => {
    lining(k, 2.504, 3.256, 3.443, '#e6dac7', 'flags:#a9a18f')
    k.box(0, 1.18, -3.354, 1.313, 2.36, 0.083, '#514739')
    k.box(0, 1.45, -3.301, 0.976, 1.163, 0.043, '#58615d')
    k.box(0.552, 1.261, -3.233, 0.031, 0.409, 0.079, brass)
  })
}
