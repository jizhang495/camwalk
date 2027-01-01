import type { Vec2 } from '../../geo'
import { counter, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bottleRack, cornerRoom } from './hillsDisplay'
import { bead, cup, disc } from './shopProps'

const cream = '#efe9df'
const oak = 'weatheredOak:#986c45'
const slate = '#403c37'
const type = { border: false, height: 0.84, weight: 500, pixelsPerMetre: 420 }

// The supplier’s August 2021 feature shows the white fascia, exposed
// joists, track lamps, pale floor and central table with produce crates.
// https://huskandhoney.co.uk/blogs/our-journal/meet-the-stockists-frederics
// https://www.fredericsontheriver.com/about
function produce(k: Kit, x: number, z: number, fruit: string) {
  k.box(x, 0.899, z, 0.643, 0.146, 0.378, '#744e34')
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++)
      bead(
        k,
        x + (i - 2) * 0.115,
        0.989 + 0.015 * ((i + j) % 2),
        z + (j - 1) * 0.114,
        0.061,
        0.064,
        0.064,
        fruit
      )
  k.box(x, 0.969, z + 0.168, 0.645, 0.083, 0.059, '#a57345')
  k.box(x, 0.963, z + 0.202, 0.155, 0.095, 0.016, cream)
}

export function frederics(k: Kit, ring: Vec2[]) {
  k.sign(1.207, 2.55, 0.154, 0.307, 0.187, '31', 'transparent', slate, 0, type)
  k.sign(4.874, 2.55, 0.153, 1.638, 0.197, 'FRÉDÉRIC’S', 'transparent', slate, 0, type)
  k.sign(0.708, 3.787, 0.017, 1.156, 0.148, 'MAGDALENE STREET', cream, '#302522', 0, type)
  k.at(0, 0.119, 0, 0, () => {
    cornerRoom(k, ring, 2, 2.347, '#e4dccc', 'weatheredOak:#d1b897')
    for (let i = 0; i < 7; i++) k.box(5.072, 2.284, -0.7 - i * 0.715, 10, 0.119, 0.091, oak)
    for (const x of [3.326, 7.417]) {
      k.box(x, 1.137, -2.883, 0.181, 2.274, 0.178, oak)
      k.box(x, 2.163, -2.801, 0.197, 0.131, 5.388, oak)
    }
    for (const z of [-1.401, -3.76]) {
      k.box(5.108, 2.067, z, 9.654, 0.045, 0.052, cream)
      for (const x of [1.527, 4.397, 6.09, 8.167]) {
        k.cyl(x, 1.994, z, 0.042, 0.057, 0.107, cream, 6)
        k.cyl(x, 1.935, z, 0.057, 0.054, 0.013, 'light:#ffedbe', 6)
      }
    }
    k.at(7.51, 0, -5.119, 0, () => bottleRack(k, 3.632, 3, '#494547'))
    k.at(1.396, 0, -5.08, 0, () => shelves(k, 2.072, '#5a4b3c', ['#cfaa5a', '#8b502c', '#c7a885', '#dec58f']))
    k.box(3.607, 1.039, -5.313, 1.097, 2.074, 0.096, '#d4cbba')
    k.box(3.994, 1.032, -5.235, 0.144, 0.048, 0.056, 'metal:#bc955b')
    k.at(7.467, 0, -2.989, 0, () => counter(k, 2.729, cream, oak))
    k.box(4.713, 0.792, -3.287, 1.564, 0.075, 1.201, slate)
    for (const x of [4.108, 5.301])
      for (const z of [-3.706, -2.861]) k.box(x, 0.378, z, 0.092, 0.756, 0.123, slate)
    for (const [x, colour] of [
      [4.35, '#7f904b'],
      [5.07, '#b44e37'],
    ] as const)
      produce(k, x, -3.04, colour)
    // White table along the left window and stepped display inside the right.
    for (const x of [1.622, 2.83]) {
      cup(k, x, 0.353, -0.786, 0.057, 0.104, 0.705, '#44332b')
      cup(k, x, 0.72, -0.786, 0.519, 0.5, 0.039, cream, 12)
      for (let i = 0; i < 4; i++)
        cup(k, x + (i - 1.5) * 0.179, 0.812, -0.767, 0.079, 0.055, 0.137, i % 2 ? '#c18c4c' : '#b67c40')
    }
    for (let i = 0; i < 3; i++) {
      const x = 6.17 + i * 1.093,
        h = 0.632 + (i % 2) * 0.267
      k.box(x, h / 2, -0.599, 0.974, h, 0.553, cream)
      disc(k, x, h - 0.209, -0.314, 0.113, '#52392a', 11)
      for (let j = 0; j < 4; j++) {
        const u = x + (j - 1.5) * 0.214
        cup(k, u, h + 0.117, -0.562, 0.065, 0.065, 0.232, '#a77737', 7)
        cup(k, u, h + 0.244, -0.562, 0.068, 0.068, 0.023, 'metal:#bc9454', 7)
        panel(k, u, h + 0.104, -0.493, 0.089, 0.105, cream)
      }
    }
  })
}
