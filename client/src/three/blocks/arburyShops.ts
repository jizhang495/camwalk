import type { Kit } from '../kit'
import { flat } from '../regional/hillsVillas'
import { butcherCase } from '../regional/millDevonshireDisplays'
import { shopDoor, shopGlass } from './andrewArcadeRow'
import { takeaway } from './andrewDisplays'
import { bakes, espresso } from './botolphCoffee'
import { crates } from './brookfieldsGroceries'
import { cyclePlinth } from './cycleKingShowroom'
import { bistro, counter, lining, shelves } from './displayJoinery'

// Unit numbers from the December 2026 survey. Shop 44 is recorded as
// vacant. The current tenants replace the former hairdresser, pharmacy
// and newsagent. Evidence for each address is in w160135092.json.
const navy = '#253e57',
  green = '#2a6544',
  white = '#efece3',
  dark = '#303335',
  red = '#9d2c2b'
const steel = 'metal:#acb0b2'
const ink: Record<number, [name: string, background: string, text: string]> = {
  1: ['CAMBRIDGE CITY BARBERS', dark, white],
  2: ['GOLDEN CROWN', '#86262d', '#eed289'],
  3: ['JOHN’S BIKES', '#335e83', white],
  4: ['Cup', '#edd8b9', '#734946'],
  5: ['LES WARD', '#f3e7cb', green],
  16: ['CASTLE SCHOOL SHOP', '#34635d', white],
  18: ['COMMUNITY FORUM', navy, white],
  40: ['CORAL', navy, white],
  41: ['Fairbite', green, white],
  42: ['ANCHOR FISH BAR', '#335674', white],
  43: ['Dorringtons', '#893438', white],
  44: ['', '#666765', white],
  45: ['THE ART OF MEAT', navy, white],
  46: ['Allied Pharmacy', white, '#12644a'],
  48: ['Cambridge Canine Cuts', '#42697a', white],
}

function station(k: Kit, grooming: boolean) {
  k.box(0, 1.623, -3.643, 1.266, 1.244, 0.095, dark)
  k.box(0, 1.623, -3.586, 1.124, 1.091, 0.021, 'glass:#829696')
  k.box(0, 0.471, -3.336, 1.187, 0.942, 0.561, '#8d684b')
  k.box(0, 0.964, -3.331, 1.303, 0.062, 0.616, '#c6bba4')
  for (const s of [-1, 1]) {
    k.cyl(0.431 * s, 1.082, -3.244, 0.049, 0.062, 0.172, s < 0 ? '#927558' : '#688f8f', 6)
    k.box(0.565 * s, 1.658, -3.554, 0.034, 0.986, 0.031, 'light:#f6e8c1')
  }
  if (grooming) {
    k.box(0, 0.928, -1.807, 1.411, 0.076, 0.711, '#579a96')
    for (const s of [-1, 1])
      for (const t of [-1, 1]) k.box(s * 0.59, 0.457, -1.807 + t * 0.269, 0.049, 0.917, 0.049, steel)
    k.box(-0.603, 1.486, -1.802, 0.041, 1.096, 0.041, steel)
    k.box(-0.292, 2.037, -1.802, 0.664, 0.04, 0.041, steel)
  } else {
    k.cyl(0, 0.053, -2.156, 0.28, 0.319, 0.111, steel, 9)
    k.cyl(0, 0.321, -2.156, 0.087, 0.094, 0.514, steel, 7)
    k.box(0, 0.613, -2.156, 0.589, 0.167, 0.541, dark)
    k.box(0, 0.932, -1.912, 0.573, 0.624, 0.107, dark, 0.159)
    k.box(0, 1.312, -1.844, 0.327, 0.167, 0.134, dark, 0.159)
    for (const s of [-1, 1]) k.box(0.295 * s, 0.751, -2.159, 0.082, 0.209, 0.467, steel)
  }
}

function goods(k: Kit, w: number, n: number) {
  const pharmacy = n === 46
  const stock = pharmacy
    ? ['#d8dcd4', '#8fb8af', '#f1ebe4', '#d4bec2', '#86acbb']
    : ['#b65d48', '#939d51', '#527f9d', '#c6ae5e', '#c0bbb1']
  for (const side of [-1, 1])
    k.at(w * 0.222 * side, 0, -3.486, 0, () => shelves(k, w * 0.392, '#cecec1', stock, 4))
  k.at(-0.471, 0, -1.828, 0, () => counter(k, 2.361, pharmacy ? '#8bbcb6' : green, white))
  if (pharmacy) {
    k.box(0.851, 2.203, -2.217, 0.47, 0.107, 0.055, green)
    k.box(0.851, 2.203, -2.218, 0.109, 0.473, 0.057, green)
    k.box(0.851, 2.584, -2.217, 0.036, 0.309, 0.036, steel)
  }
}

function room(k: Kit, w: number, n: number) {
  const colour = ink[n][1]
  if (n === 44) {
    flat(k, -w / 2, w / 2, 0, 2.567, -0.074, '#565452')
    for (let j = 0; j < 18; j++) k.box(0, 0.084 + j * 0.141, -0.047, w - 0.04, 0.131, 0.028, '#858681')
    return
  }
  lining(k, w, 2.661, 3.781, n === 1 ? '#beae99' : '#ded9ce', n === 4 ? '#af9276' : '#89867e')
  if (n === 1 || n === 48) {
    for (const x of [-1.09, 1.09]) k.at(x, 0, 0, 0, () => station(k, n === 48))
  } else if (n === 2 || n === 42) {
    if (n === 42) k.at(0.26, 0, -2.466, 0, () => takeaway(k, false))
    else {
      k.at(0.624, 0, -2.623, 0, () => counter(k, 2.562, red, white))
      k.box(0.074, 1.797, -3.682, 2.642, 0.627, 0.074, red)
      for (const x of [-0.772, 0, 0.772]) k.box(x, 1.817, -3.631, 0.529, 0.373, 0.051, '#e8cda2')
      for (const x of [-1.731, 1.764]) k.at(x, 0, -1.067, Math.PI / 2, () => bistro(k, '#764832', red))
    }
  } else if (n === 3) {
    cyclePlinth(k, 0.831, -0.752, -0.105, 4, 0.419)
    cyclePlinth(k, -1.017, -2.932, 0.09, 2, 0.152)
    k.at(1.037, 0, -2.928, 0, () => counter(k, 1.961, dark, '#ac8f6c'))
  } else if (n === 4 || n === 43) {
    k.at(0.432, 0, -2.272, 0, () => counter(k, 3.276, n === 4 ? '#ba936d' : red, white))
    if (n === 4) {
      k.at(-0.068, 0.941, -2.274, 0, () => espresso(k, green))
      k.at(-1.52, 0, -1.162, Math.PI / 2, () => bistro(k, '#946e46', '#b0967e'))
    } else {
      k.at(-0.214, 0.941, -2.265, 0, () => bakes(k))
      for (const y of [1.091, 1.478, 1.871]) {
        k.box(-0.167, y, -3.511, 3.878, 0.042, 0.371, '#927658')
        for (let j = 0; j < 7; j++)
          k.box(-1.713 + j * 0.502, y + 0.129, -3.52, 0.398, 0.217, 0.302, j % 2 ? '#dbab65' : '#b57742')
      }
    }
  } else if (n === 5) {
    k.at(0, 0, -2.722, 0, () => counter(k, 2.871, green, white))
    k.at(0.572, 0, -0.691, 0, () => crates(k, 1.623, 0.703))
  } else if (n === 16) {
    k.at(-0.687, 0, -3.462, 0, () => shelves(k, 2.377, '#8d694a', ['#7f4945', '#b9934b', '#688291', '#889776']))
    for (const s of [-1, 1]) k.box(0.398 + s * 1.156, 0.874, -1.259, 0.045, 1.746, 0.044, steel)
    k.box(0.398, 1.761, -1.259, 2.364, 0.051, 0.046, steel)
    for (let i = 0; i < 7; i++) {
      const x = -0.53 + i * 0.303
      k.box(x, 1.646, -1.258, 0.023, 0.187, 0.026, steel)
      k.box(
        x,
        1.033,
        -1.257,
        0.224,
        1.089,
        0.358,
        ['#937154', '#3f4f69', '#866a82', '#826254'][i % 4],
        0,
        0,
        0.073
      )
    }
  } else if (n === 18 || n === 40) {
    k.at(0.417, 0, -2.381, 0, () => counter(k, 2.538, colour, white))
    for (const i of [-1, 0, 1]) {
      k.box(i * 1.298, 1.728, -3.689, 1.159, 0.816, 0.073, colour)
      k.box(i * 1.298, 1.728, -3.64, 1.059, 0.728, 0.033, n === 18 ? '#c9b892' : '#324352')
      for (let j = -1; j < 2; j++)
        k.box(i * 1.298 + j * 0.297, 1.786, -3.618, 0.226, n === 18 ? 0.317 : 0.057, 0.019, white)
    }
  } else if (n === 45) {
    k.at(-0.166, 0, -1.547, 0, () => butcherCase(k, 2.742))
    k.at(0.83, 0, -3.018, 0, () => counter(k, 2.466, navy, steel))
  } else goods(k, w, n)
}

export function shop(k: Kit, w: number, n: number) {
  const [name, colour, text] = ink[n]
  const joinery = n === 45 || n === 42 ? navy : n === 1 || n === 48 ? dark : white
  const h = 2.527
  const left = n % 2 === 1 ? 0.306 : 0.573
  const x = (w - 1.085) * left
  shopGlass(k, x / 2, x, h, joinery)
  shopDoor(k, x + 0.541, 1.082, h, joinery, steel)
  flat(k, x + 0.051, x + 1.032, 0.138, h - 0.043, -0.023, 'plateGlass:#9eafbb')
  const r = x + 1.082
  shopGlass(k, (r + w) / 2, w - r, h, joinery)
  k.box(w / 2, 2.819, 0.027, w, 0.591, 0.159, colour)
  if (name)
    k.sign(w / 2, 2.811, 0.114, Math.min(5.202, w - 0.271), 0.401, name, 'transparent', text, 0, {
      border: false,
      font: 'Arial,sans-serif',
      height: 0.882,
      weight: 600,
    })
  if (n === 46 || n === 40 || n === 48) {
    for (const [l, b] of [
      [0.117, x - 0.117],
      [r + 0.117, w - 0.117],
    ]) {
      const tint = n === 46 ? '#88babb' : colour
      k.box((l + b) / 2, 0.798, 0.029, b - l, 1.077, 0.015, tint)
      k.box((l + b) / 2, 1.198, 0.043, b - l, 0.052, 0.017, text)
    }
  }
  k.at(w / 2, 0, -0.039, 0, () => room(k, w, n))
}
