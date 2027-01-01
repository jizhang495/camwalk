import type { Kit } from '../kit'
import { bakes } from '../blocks/botolphCoffee'
import { counter, lining } from '../blocks/displayJoinery'
import { pendant } from '../blocks/fitzbilliesTearoom'
import { espresso } from '../blocks/marketStreetDisplays'
import { bistro, shelves } from './shopProps'

// The Bridge Street branch has a side counter with blue tiling, hanging
// lights over the front windows and a darker line of seats on the right.
// https://cb1group.co.uk/project/fitzbillies-bridge-street/
// https://www.geograph.org.uk/photo/7807461
const gold = '#e7c66c',
  cream = '#efe6d1',
  walnut = 'weatheredOak:#724126'
const letters = { border: false, height: 0.844, weight: 680, pixelsPerMetre: 470 }

function dairySign(k: Kit, x: number) {
  k.box(x, 2.096, 0.213, 0.069, 0.054, 0.192, 'metal:#918678')
  k.cyl(x, 2.025, 0.306, 0.095, 0.009, 0.209, '#d58736', 7)
  for (let i = 0; i < 3; i++) {
    const r = 0.1 - 0.017 * i
    k.cyl(x, 2.147 + i * 0.049, 0.306, r - 0.025, r, 0.074, '#fbf1d9', 9)
  }
}

function transoms(k: Kit, paint: string) {
  k.sign(4.352, 3.334, 0.168, 0.782, 0.116, 'BRIDGE STREET', 'transparent', gold, 0, letters)
  for (const [i, x] of [0.846, 3.424, 5.941].entries()) {
    const [a, b] = [
      ['ICE', 'CREAM'],
      ['CHELSEA', 'BUNS'],
      ['PUNT', 'PICNICS'],
    ][i]
    k.box(x, 2.682, -0.021, 0.533, 0.378, 0.018, '#27251c')
    k.sign(x, 2.757, -0.006, 0.505, 0.115, a, 'transparent', gold, 0, letters)
    k.sign(x, 2.613, -0.006, 0.505, 0.115, b, 'transparent', gold, 0, letters)
  }
  for (const l of [1.56, 3.88]) {
    for (const dx of [0.481, 0.939]) k.box(l + dx, 2.756, -0.071, 0.044, 0.413, 0.072, paint)
    for (const dx of [0.223, 0.698, 1.159]) pendant(k, l + dx, 2.655, -0.459)
  }
  for (const x of [0.28, 1.421]) dairySign(k, x)
}

// Use flat diamonds over a pale floor, clipped by the counter and the
// walls. The raised rear seating bay is beyond the view from the street.
function checker(k: Kit) {
  for (let i = 0; i < 14; i++) {
    const z = -0.519 - i * 0.384
    for (let j = 0; j < 7; j++) {
      const x = 0.949 + j * 0.767 + (i % 2) * 0.384
      k.tri([x - 0.382, 0.006, z], [x, 0.006, z + 0.382], [x + 0.382, 0.006, z], '#393330')
      k.tri([x - 0.382, 0.006, z], [x + 0.382, 0.006, z], [x, 0.006, z - 0.382], '#393330')
    }
  }
}

function service(k: Kit) {
  k.at(2.077, 0, -3.075, Math.PI / 2, () => {
    counter(k, 4.655, walnut, cream)
    k.at(-1.38, 0.95, 0, 0, () => bakes(k))
    k.at(0.897, 0.949, 0, 0, () => espresso(k, 'metal:#73664d', cream))
    for (const x of [-1.83, -0.919, 0, 0.919, 1.83]) pendant(k, x, 2.122, 0)
  })
  k.at(0.676, 0, -3.11, Math.PI / 2, () => {
    k.box(0, 1.519, -0.033, 5.242, 2.918, 0.064, 'paintedStock:#80bebf')
    k.box(0, 0.475, 0.237, 5.05, 0.959, 0.46, walnut)
    k.box(0, 0.983, 0.269, 5.155, 0.046, 0.548, cream)
    for (const x of [-1.622, 1.639])
      k.at(x, 0.277, 0.241, 0, () => shelves(k, 1.594, walnut, [cream, '#96bfc2', '#917056', '#5a5540']))
    for (const x of [-0.371, 0.371]) {
      k.box(x, 1.923, 0.057, 0.689, 1.115, 0.09, walnut)
      k.box(x, 1.923, 0.11, 0.586, 0.99, 0.022, cream)
      for (let j = 0; j < 5; j++) k.box(x, 1.69 + j * 0.121, 0.124, 0.393, 0.019, 0.007, '#997d65')
    }
  })
}

export function fitzbillies(k: Kit, foot: number, navy: string) {
  transoms(k, navy)
  k.at(0, foot, 0, 0, () => {
    k.at(3.34, 0, -0.136, 0, () => lining(k, 6.198, 3.163, 6.245, '#e3daca', '#e8dfcb'))
    k.box(0.401, 1.58, -5.12, 0.322, 3.157, 2.54, '#e3daca')
    checker(k)
    service(k)
    k.at(6.334, 0, -3.343, -Math.PI / 2, () => {
      k.box(0, 1.575, 0.008, 4.995, 3.138, 0.072, 'stock:#c38861')
      k.box(0, 0.589, 0.106, 4.746, 1.198, 0.106, walnut)
      k.sign(0, 2.264, 0.051, 2.279, 0.451, 'Fitzbillies', 'transparent', cream, 0, {
        ...letters,
        font: 'Georgia, serif',
      })
      k.sign(0, 1.674, 0.051, 2.215, 0.195, 'FAMOUS CHELSEA BUNS', 'transparent', cream, 0, letters)
    })
    for (const z of [-1.396, -3.099, -4.802])
      k.at(5.376, 0, z, 0, () => bistro(k, 'weatheredOak:#99522b', '#402e29'))
    k.box(3.979, 1.196, -6.257, 1.548, 2.387, 0.055, '#584737')
    k.box(3.98, 2.508, -6.201, 1.631, 0.074, 0.093, 'light:#ffdfa8')
  })
}
