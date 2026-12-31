import type { Kit } from '../kit'
import { face } from '../regional/stationSquareFacades'
import { bistro, counter, lining, shelves } from './displayJoinery'

// The eight glass bays serve five tenancies. Keep the view across each
// double frontage continuous behind the stone pier. The layout beyond
// the window seats and displays is inferred from the respective uses.
const oak = '#c39565',
  walnut = '#62412e',
  slate = '#293033',
  cream = '#fff3db',
  steel = 'metal:#b8b8ae',
  blue = '#285783',
  red = '#8c3542',
  lime = '#77ab44',
  orange = '#d96d24'
const sides = [-1, 1]

function header(k: Kit, x: number, y: number, z: number, width: number, text: string, colour: string) {
  k.box(x, y, z, width, 0.39, 0.08, colour)
  k.sign(x, y, z + 0.045, width - 0.16, 0.31, text, colour, cream, 0, { height: 0.72, border: false })
}

function seats(k: Kit, x: number, colour: string) {
  k.box(x, 0.96, -0.36, 2.08, 0.069, 0.49, oak)
  for (const s of sides) {
    k.box(x + 0.92 * s, 0.463, -0.36, 0.057, 0.926, 0.37, slate)
    const u = x + s * 0.51
    k.cyl(u, 0.03, -0.89, 0.18, 0.21, 0.06, slate, 8)
    k.cyl(u, 0.344, -0.89, 0.036, 0.036, 0.616, steel, 6)
    k.cyl(u, 0.684, -0.89, 0.21, 0.201, 0.076, colour, 10)
    k.box(u, 0.24, -0.99, 0.36, 0.033, 0.038, steel)
    k.cyl(u, 1.063, -0.41, 0.052, 0.039, 0.137, s > 0 ? colour : cream, 8)
    k.cyl(u, 1.138, -0.41, 0.056, 0.057, 0.013, cream, 8)
  }
}

// Tiered hot cabinet with separate trays of scored bakes, rolls and iced buns.
export function stationBakes(k: Kit, w: number, paint: string) {
  k.box(0, 0.322, 0, w, 0.644, 0.624, paint)
  k.box(0, 0.072, 0.316, w, 0.144, 0.016, slate)
  k.box(0, 1.008, 0.315, w, 0.728, 0.012, 'plateGlass:#d3e1e6')
  for (const s of sides) k.box(s * (w / 2 - 0.02), 1.008, 0, 0.04, 0.728, 0.643, steel)
  const count = Math.floor(w / 0.28)
  for (let j = 0; j < 3; j++) {
    const y = 0.664 + j * 0.228
    k.box(0, y, 0, w - 0.08, 0.04, 0.608, slate)
    k.box(0, y + 0.195, 0.188, w - 0.08, 0.014, 0.037, 'light:#ffe4a3')
    for (let i = 0; i < count; i++) {
      const u = ((i + 0.5) / count - 0.5) * (w - 0.08)
      if (j === 2) {
        k.cyl(u, y + 0.063, 0.094, 0.096, 0.082, 0.086, '#c77833', 8)
        k.cyl(u, y + 0.11, 0.094, 0.079, 0.094, 0.02, i % 2 ? '#efb8ae' : '#724333', 8)
      } else {
        k.box(u, y + 0.064, 0.079, j ? 0.162 : 0.211, 0.088, 0.284, i % 3 ? '#df9a45' : '#bc7133')
        for (const s of sides) k.box(u + s * 0.039, y + 0.109, 0.083, 0.021, 0.008, 0.238, '#f6ca7a', 0, 0.16)
      }
      if (!(i % 2)) face(k, u, y, 0.306, 0.116, 0.032, cream)
    }
  }
  k.box(0, 1.37, 0, w, 0.05, 0.669, steel)
}

// Open chillers. The sushi comes in black trays, the sandwich packs
// have triangular cut faces and sleeves in the shop's own colours.
function chiller(k: Kit, colour: string, label: string) {
  shelves(k, 2.22, slate, [], 5)
  header(k, 0, 2.292, 0.08, 2.22, label, colour)
  for (let j = 0; j < 5; j++) {
    const y = 0.145 + j * 0.3912
    k.box(0, y + 0.322, 0.096, 2.12, 0.015, 0.035, 'light:#f8f3d7')
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 0.35
      if (colour === lime) {
        k.box(x, y + 0.039, 0, 0.322, 0.078, 0.214, '#454844')
        for (const s of sides) {
          k.box(x + s * 0.069, y + 0.115, 0.023, 0.116, 0.078, 0.14, cream)
          k.box(x + s * 0.069, y + 0.171, 0.023, 0.13, 0.035, 0.151, [lime, '#e68a53', '#e9ad56'][(i + j) % 3])
        }
      } else {
        k.box(x, y + 0.114, -0.036, 0.312, 0.228, 0.11, '#b59267')
        k.tri([x - 0.156, y, 0.024], [x + 0.156, y, 0.024], [x - 0.156, y + 0.228, 0.024], cream)
        k.box(x, y + 0.116, 0.046, 0.078, 0.232, 0.042, [colour, '#7b934a', '#b45c4e'][(i + j) % 3])
      }
      face(k, x, y - 0.017, 0.172, 0.105, 0.028, cream)
    }
  }
}

export function stationCoffee(k: Kit, paint: string) {
  k.box(0, 0.051, 0, 0.84, 0.102, 0.41, steel)
  k.box(0, 0.241, -0.125, 0.785, 0.29, 0.15, slate)
  k.box(0, 0.402, 0, 0.852, 0.146, 0.43, paint)
  for (const x of [-0.26, 0, 0.26]) {
    k.cyl(x, 0.291, 0.101, 0.051, 0.045, 0.076, steel, 8)
    k.box(x + 0.063, 0.282, 0.169, 0.142, 0.031, 0.029, slate)
    k.cyl(x, 0.154, 0.114, 0.056, 0.04, 0.104, cream, 8)
    k.cyl(x, 0.561, 0, 0.062, 0.052, 0.172, cream, 8)
  }
}

function coffeeShop(k: Kit, pret: boolean, step: number) {
  const colour = pret ? red : walnut,
    seat = pret ? red : '#374a63'
  seats(k, 2.11, seat)
  seats(k, step - 2.12, seat)
  for (const x of [2.67, 5.93, 9.39])
    for (const d of [2.82, 5.11])
      k.at(x, 0, -d, d > 4 ? 0.52 : -0.34, () => bistro(k, pret ? oak : walnut, seat))
  k.at(-0.98, 0, -6.24, 0, () => {
    counter(k, 4.36, colour, oak)
    k.at(-0.84, 0.94, 0, 0, () => stationCoffee(k, pret ? red : steel))
  })
  k.at(2.42, 0, -6.24, 0, () => stationBakes(k, 2.36, colour))
  for (const x of [-1.4, 1.78])
    k.at(x, 0, -7.92, 0, () => shelves(k, 3.08, walnut, [colour, '#bd8853', '#516477', '#efe4ca']))
  header(k, 0, 2.46, -7.8, 3.65, pret ? '★  ORGANIC COFFEE  ★' : 'CAFFÈ NERO', colour)
  if (pret) {
    k.at(-2.18, 0, -1.36, 0.32, () => chiller(k, red, 'SANDWICHES'))
    k.at(7.78, 0, -7.82, 0, () => chiller(k, red, 'SALADS'))
  } else {
    // Upholstered blue window chairs and the bags of beans by the till.
    for (const x of [-2.67, -1.53]) {
      k.box(x, 0.246, -1.76, 0.732, 0.423, 0.668, seat)
      k.box(x, 0.66, -2.034, 0.732, 0.488, 0.149, seat, -0.11)
      for (const s of sides) k.box(x + s * 0.315, 0.518, -1.734, 0.103, 0.206, 0.635, seat)
      k.cyl(x, 0.405, -5.48, 0.293, 0.221, 0.81, '#a9895e', 9)
      k.cyl(x, 0.823, -5.48, 0.272, 0.272, 0.022, walnut, 9)
    }
  }
}

function greggs(k: Kit, step: number) {
  seats(k, step - 2.12, blue)
  for (const x of [5.42, 8.25, 10.66])
    for (const d of [2.83, 5.45]) k.at(x, 0, -d, 0.22, () => bistro(k, oak, blue))
  k.at(-2.3, 0, -1.66, 0.41, () => chiller(k, blue, 'LUNCH'))
  k.at(-0.98, 0, -4.98, 0, () => stationBakes(k, 3.46, blue))
  k.at(2.15, 0, -4.98, 0, () => {
    counter(k, 2.7, blue, cream)
    k.at(-0.538, 0.94, 0, 0, () => stationCoffee(k, slate))
  })
  // Stacked ovens, yellow rails and a suspended menu over the pastry queue.
  for (const x of [-2.14, -0.68, 0.78]) {
    k.box(x, 1.04, -7.56, 1.42, 2.08, 0.98, steel)
    for (const y of [0.45, 1.04, 1.63]) {
      k.box(x, y, -7.054, 1.26, 0.47, 0.041, slate)
      k.box(x, y + 0.142, -7.008, 1.1, 0.033, 0.065, steel)
      for (const s of sides) face(k, x, y - 0.048 + 0.073 * s, -7.028, 0.943, 0.032, 'light:#f5ad53')
    }
  }
  for (const x of [-2.44, 2.32]) k.box(x, 2.898, -5.46, 0.023, 0.562, 0.023, steel)
  header(k, -0.06, 2.424, -5.46, 5.42, 'FRESHLY BAKED', blue)
  k.box(-0.06, 2.198, -5.46, 5.42, 0.066, 0.083, '#ffb636')
  k.box(8.15, 1.322, -8.028, 6.82, 2.644, 0.051, blue)
  for (const a of sides)
    for (const b of sides) face(k, 8.15 + a * 0.35, 1.475 + b * 0.35, -7.99, 0.588, 0.588, '#ffb636')
}

function wasabi(k: Kit) {
  k.at(-2.19, 0, -1.9, 0.43, () => chiller(k, lime, 'SUSHI'))
  for (const d of [1.87, 4.38]) k.at(2.44, 0, -d, Math.PI / 2, () => bistro(k, oak, lime))
  k.at(-0.4, 0, -6.28, 0, () => {
    counter(k, 4.93, lime, cream)
    for (const x of [-1.94, -1.27, -0.6, 0.07]) {
      k.box(x, 0.987, 0, 0.58, 0.094, 0.483, steel)
      k.box(x, 1.041, 0, 0.514, 0.023, 0.423, x < -1 ? '#db9851' : '#94a855')
    }
    k.box(-0.938, 1.214, 0.271, 2.78, 0.549, 0.016, 'plateGlass:#bfd2d6')
  })
  header(k, 0, 2.346, -7.99, 3.27, 'HOT BENTO', lime)
  for (let i = -4; i <= 4; i++) k.box(i * 0.57, 1, -7.987, 0.232, 2, 0.064, oak)
}

function local(k: Kit) {
  const colours = [orange, '#7f9c63', '#a6504b', '#d9b95d', '#5b839e', '#ede4d1']
  // Side shelving faces the central aisle, with stock visible on the ends.
  for (const s of sides) {
    k.at(s * 3.36, 0, -4.71, (-s * Math.PI) / 2, () => shelves(k, 3.78, slate, colours, 5))
    k.at(s * 1.97, 0, -5.1, 0, () => {
      shelves(k, 1.64, slate, colours.slice(s > 0 ? 2 : 0), 5)
      header(k, 0, 2.29, 0.085, 1.64, s > 0 ? 'Drinks' : 'Snacks', orange)
    })
  }
  k.at(0, 0, -8.84, 0, () => chiller(k, orange, 'Meal Deal'))
  for (const x of [-2.54, -1.43]) {
    k.box(x, 0.459, -1.687, 0.93, 0.897, 0.73, '#565454')
    k.box(x, 0.928, -1.677, 0.986, 0.061, 0.78, steel)
    k.box(x, 1.151, -1.758, 0.124, 0.398, 0.12, slate)
    k.box(x, 1.363, -1.753, 0.504, 0.382, 0.079, slate, -0.15)
    k.box(x, 1.369, -1.708, 0.448, 0.319, 0.017, '#d8e9dd', -0.15)
    k.box(x, 0.972, -1.545, 0.358, 0.023, 0.215, slate)
    k.box(x, 1.515, -2.01, 0.029, 1.244, 0.03, steel)
    k.box(x, 2.193, -2.01, 0.11, 0.129, 0.103, 'light:#99db81')
  }
  for (const [i, colour] of ['#b94229', '#a4b84b', '#f49c39'].entries()) {
    const x = 1.284 + i * 0.707
    k.box(x, 0.421, -0.91, 0.695, 0.842, 0.91, walnut)
    for (let row = 0; row < 2; row++) {
      const y = 0.896 + row * 0.169,
        z = -0.679 - row * 0.454
      k.box(x, y, z, 0.689, 0.142, 0.443, oak)
      for (let n = -2; n <= 2; n++) k.ball(x + n * 0.121, y + 0.101, z, 0.071, 0.075, 0.084, colour)
      face(k, x, y, z + 0.226, 0.192, 0.081, cream)
    }
  }
}

export function stationSquareShop(k: Kit, i: number, step: number) {
  const two = i === 0 || i === 2 || i === 5
  const wall = i === 0 ? '#dbba8c' : i === 5 ? '#d6bda3' : '#e5e0d7'
  const floor = i === 0 || i === 5 ? '#906744' : '#aaa59b'
  k.at(two ? step / 2 : 0, 0, 0, 0, () =>
    lining(k, (two ? 2 : 1) * step - 0.6, 3.14, i === 7 ? 9.2 : 8.2, wall, floor)
  )
  k.box(0, 0.006, -0.74, 1.96, 0.012, 1.41, '#454441')
  if (i === 7) local(k)
  else if (i === 4) wasabi(k)
  else if (i === 2) greggs(k, step)
  else coffeeShop(k, i === 5, step)
}
