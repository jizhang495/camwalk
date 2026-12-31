import type { Kit } from '../kit'
import { on } from '../regional/groveParts'
import { deck, flat } from '../regional/hillsVillas'
import { shopDoor, shopGlass } from './andrewArcadeRow'
import { chiller, crates, grocery } from './brookfieldsGroceries'
import { counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Two entrances to the supermarket. The 2025 publication shows the
// newer dark green fascia and the paired posters on the car park side.
// https://www.cambridge.gov.uk/media/ye1hruic/blob.png
// https://www.geograph.org.uk/photo/5713024
// https://www.budgens.co.uk/our-stores/arbury-road
// https://www.postoffice.co.uk/branch-finder/1561138/arbury-court
const brick = 'stock:#f6dfb3:#9a856f:0.56'
const cap = 'castConcrete:#b5ab94',
  steel = 'metal:#adb3b0',
  slate = '#49484a'
const green = '#095740',
  red = '#b82730',
  white = '#efede3',
  dark = '#273532'
const head = 2.417,
  eaves = 6.697

function till(k: Kit, branch: boolean) {
  const colour = branch ? red : green
  k.at(0, 0, -2.486, 0, () => counter(k, 3.246, colour, '#e5e0d6'))
  if (branch) {
    k.box(-0.572, 0.984, -2.436, 0.48, 0.083, 0.26, steel)
    k.box(-0.572, 1.159, -2.434, 0.396, 0.277, 0.243, '#b6885f')
    k.box(-0.572, 1.161, -2.302, 0.049, 0.277, 0.02, '#e0d4b9')
  } else {
    k.box(-0.734, 0.974, -2.475, 1.435, 0.062, 0.448, dark)
    for (let i = 0; i < 4; i++)
      k.box(-1.296 + i * 0.141, 1.138, -2.475, 0.121, 0.268, 0.13, i % 2 ? '#b7a764' : '#916244')
  }
  k.box(0, 2.108, -2.259, 2.141, 0.374, 0.074, colour)
  k.sign(0, 2.108, -2.214, 1.891, 0.237, branch ? 'POST OFFICE' : 'Checkout', 'transparent', white, 0, {
    font: 'Arial,sans-serif',
    border: false,
  })
  for (const s of [-1, 1]) k.box(0.782 * s, 2.496, -2.259, 0.023, 0.431, 0.023, steel)
}

function shop(k: Kit, w: number, branch: boolean) {
  const frame = branch ? dark : green
  k.at(w / 2, 0, -0.031, 0, () => lining(k, w, 2.702, 5.914, '#d3d0c3', '#998f80'))
  const n = branch ? 5 : 3
  for (let i = 0; i < n; i++) {
    const pitch = w / n
    k.at((i + 0.5) * pitch, 0, -5.583, 0, () => grocery(k, pitch - 0.138, i % 2 ? green : '#425473'))
  }
  if (branch) {
    k.at(2.172, 0, 0, 0, () => till(k, false))
    k.at(1.682, 0, -0.654, 0, () => crates(k, 2.329, 1.061))
    k.at(w - 2.254, 0, 0, 0, () => till(k, true))
    k.at(7.835, 0, -2.572, Math.PI / 2, () => grocery(k, 2.368, green))
  } else {
    k.at(2.031, 0, 0, 0, () => till(k, false))
    k.at(w - 1.016, 0, -1.415, 0, () => chiller(k, green))
  }
  const door = 4.826
  for (const s of [-1, 1]) {
    const x = door + s * 0.533
    shopDoor(k, x, 1.066, head, dark, steel)
    flat(k, x - 0.493, x + 0.493, 0.048, head - 0.054, -0.014, 'plateGlass:#a1b7be')
    k.box(x, 0.928, 0.075, 0.921, 0.079, 0.041, green)
    k.box(x, 1.602, 0.052, 0.416, 0.338, 0.011, white)
    k.box(x, 1.666, 0.063, 0.378, 0.061, 0.014, s < 0 ? green : red)
  }
  const middle = door - 1.066
  shopGlass(k, middle / 2, middle, head, frame, 0.693)
  // Opaque lower vinyl remains under the display window.
  k.box(middle / 2, 0.844, 0.083, middle - 0.195, 0.324, 0.016, green)
  k.box(middle / 2, 2.097, 0.067, middle - 0.225, 0.138, 0.024, white)
  const right = door + 1.066,
    lights = branch ? 3 : 1,
    span = (w - right) / lights
  for (let j = 0; j < lights; j++) {
    const x = right + (j + 0.5) * span
    shopGlass(k, x, span, head, frame, 0.559)
    if (j % 2 === 0) {
      k.box(x, 0.955, 0.065, span - 0.216, 0.724, 0.022, '#bbcbc2')
      k.box(x, 0.679, 0.079, span - 0.216, 0.112, 0.018, green)
    }
  }
  k.box(w / 2, 2.796, 0.028, w, 0.767, 0.192, green)
  k.sign(4.961, 2.806, 0.133, 3.472, 0.564, 'Budgens', 'transparent', white, 0, {
    font: 'Arial,sans-serif',
    border: false,
    weight: 600,
    height: 0.862,
  })
  k.box(w / 2, 3.193, 0.059, w, 0.073, 0.219, cap)
}

function postalMarker(k: Kit) {
  k.box(0, 4.236, 0.328, 0.083, 0.737, 0.751, white)
  for (const s of [-1, 1]) {
    k.at(s * 0.054, 4.241, 0.366, (s * Math.PI) / 2, () => {
      k.cyl(0, 0, 0, 0.271, 0.271, 0.029, red, 16, Math.PI / 2)
      for (const [i, line] of ['POST', 'OFFICE'].entries())
        k.sign(0, 0.071 - 0.142 * i, 0.021, 0.428, 0.136, line, 'transparent', white, 0, {
          font: 'Arial,sans-serif',
          border: false,
          height: 0.91,
        })
    })
  }
  k.box(0, 3.507, 0.194, 0.063, 0.087, 0.494, dark)
  k.cyl(0, 3.519, 0.466, 0.26, 0.26, 0.111, '#1d4274', 12, 0, 0, Math.PI / 2)
}

function frontage(k: Kit, w: number, base: number) {
  // The supermarket’s north end returns towards the library.
  const end = 12.841
  flat(k, 0, 0.273, base, eaves, 0, brick)
  flat(k, 0.273, end, base, -0.012, 0, brick)
  flat(k, 0.273, end, 3.128, eaves, 0, brick)
  flat(k, end, w, base, eaves, 0, brick)
  k.at(0.273, 0, 0, 0, () => shop(k, end - 0.273, true))
  for (const x of [0.211, 4.108, 8.194, end, 17.661, 22.362, w - 0.188]) {
    k.box(x, (base + eaves) / 2, 0.115, 0.349, eaves - base, 0.311, brick)
    k.box(x, eaves + 0.017, 0.116, 0.381, 0.098, 0.369, cap)
  }
  k.at(4.107, 0, 0.224, 0, () => postalMarker(k))
  // Perforated panels and vents on the side of the sales floor.
  for (const x of [15.206, 19.938]) {
    k.box(x, 2.383, 0.043, 2.595, 0.859, 0.091, slate)
    for (let j = 0; j < 9; j++) k.box(x, 2.011 + j * 0.091, 0.106, 2.517, 0.043, 0.128, steel, 0.181)
  }
  k.box(w - 1.17, 3.922, 0.088, 2.292, 0.519, 0.181, green)
  k.sign(w - 1.17, 3.934, 0.191, 2.074, 0.247, 'Budgens', 'transparent', white, 0, {
    font: 'Arial,sans-serif',
    border: false,
  })
}

const model: BuildingDetail = {
  id: 'w160135083',
  name: 'Budgens',
  aliases: ['Arbury Court Post Office'],
  view: [733.05, -2319.56, 723.792, -2320.185, 2.71],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: 0,
  mass(k, { points }) {
    if (points.length !== 8) return false
    const base = k.scope === 'building' ? -0.123 : -0.482
    points.forEach((a, i) =>
      on(k, a, points[(i + 1) % points.length], (w) => {
        if (i === 2) frontage(k, w, base)
        else if (i === 6) {
          const start = w - 8.631
          flat(k, 0, start, base, eaves, 0, brick)
          flat(k, start, w, 3.128, eaves, 0, brick)
          flat(k, start, w, base, -0.012, 0, brick)
          k.at(start, 0, 0, 0, () => shop(k, w - start, false))
          for (const x of [start, w - 0.211])
            k.box(x, (base + eaves) / 2, 0.072, 0.287, eaves - base, 0.204, brick)
        } else {
          flat(k, 0, w, base, eaves, 0, brick)
          if (i === 0) {
            k.box(w / 2, 2.578, 0.073, w, 0.782, 0.151, green)
            k.sign(w / 2, 2.578, 0.154, w - 0.367, 0.629, 'Budgens', 'transparent', white, 0, {
              font: 'Arial,sans-serif',
              border: false,
            })
            k.box(w / 2, 1.034, 0.03, w - 0.236, 2.147, 0.092, dark)
            for (let j = 0; j < 5; j++)
              k.box(
                w / 2,
                0.231 + j * 0.372,
                0.091,
                w - 0.519,
                0.338,
                0.039,
                [white, '#306282', red, white, red][j]
              )
          }
          if (i === 4) {
            k.box(2.251, 1.237, 0.031, 2.673, 2.608, 0.067, '#564d47')
            for (let j = 0; j < 11; j++) k.box(2.251, 0.132 + j * 0.216, 0.094, 2.513, 0.209, 0.076, '#73756d')
          }
        }
        k.box(w / 2, eaves, 0, w + 0.036, 0.103, 0.189, cap)
        k.box(w / 2, eaves - 0.171, 0.027, w, 0.067, 0.129, brick)
      })
    )
    deck(k, points, eaves, slate)
    return true
  },
}
export default model
