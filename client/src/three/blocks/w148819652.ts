import type { Kit } from '../kit'
import { chimney, hipped, on } from '../regional/groveParts'
import { deck, flat, rect, sides, wall } from '../regional/hillsVillas'
import { planter, trailingVine } from '../regional/millTenisonDisplays'
import { counter } from './displayJoinery'
import { backDoor, iron, samples, storefront, white } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// White painted brick and three paired casements. The 2015 signs predate
// the present flooring showroom and the florist's smaller frontage.
// https://www.geograph.org.uk/photo/4825742
// https://www.cambridgefloraldesigns.co.uk/
// https://artofflooring.co.uk/wp-content/uploads/2026/03/art-of-flooring-cambridge-showroom-and-installation-van.jpg
const brick = 'paintedStock:#ede9da',
  slate = 'slate:#625e63'
const head = 3.148,
  eaves = 5.913,
  ridge = 7.837
const purple = '#62416a',
  red = '#b82347'

function florist(k: Kit) {
  k.at(0.514, 0, -2.68, 0, () => counter(k, 2.473, purple, '#c6b48e'))
  for (const [i, x] of [-2.566, 0.449, 2.506].entries()) {
    const tint = ['#e2b3c6', '#d76253', '#eac069'][i]
    const y = 0.697 + i * 0.118
    k.box(x, y / 2, -0.506, 0.641, y, 0.557, '#826145')
    planter(k, x, y, -0.487, 0.192, i, 0.557)
    for (const s of [-1, 0, 1]) {
      const u = x + s * 0.147
      const v = y + 1.071 - Math.abs(s) * 0.121
      k.rod(x, y + 0.293, -0.466, u, v, -0.416, 0.009, '#47723b', 5)
      k.ball(u, v, -0.4, 0.091, 0.084, 0.088, tint)
    }
  }
  k.box(-1.676, 1.961, -3.242, 2.538, 0.057, 0.543, '#745944')
  for (const x of [-2.522, -1.775, -0.853]) {
    planter(k, x, 1.997, -3.223, 0.139, 2)
    trailingVine(k, x, 2.153, -2.932, 1)
  }
}

function showroom(k: Kit) {
  // Stepped timber samples, the workbench and a fan of sample cards.
  // https://artofflooring.co.uk/wp-content/uploads/2025/09/Art-of-Flooring-Showroom.webp
  for (let i = 0; i < 4; i++) k.at(-2.391 + i * 1.223, 0, -2.862, 0, () => samples(k, i < 3))
  k.at(1.596, 0, -1.472, 0, () => counter(k, 2.154, '#76523e', '#b58053'))
  for (let i = 0; i < 6; i++)
    k.box(
      1.064 + i * 0.042,
      0.962 + i * 0.041,
      -1.467,
      0.52,
      0.038,
      0.323,
      ['#91653d', '#c19468', '#dfbe92'][i % 3],
      0,
      i * 0.069
    )
  k.at(-2.008, 0, -0.992, 0.328, () => samples(k, true))
}

function row(k: Kit, w: number) {
  const split = w * 0.51
  storefront(k, split, head, 1.614, { name: 'Cambridge Floral Designs', paint: purple, ink: white }, () =>
    florist(k)
  )
  k.at(split, 0, 0, 0, () => {
    storefront(k, w - split, head, 1.725, { name: 'ART OF FLOORING', paint: red, ink: white }, () =>
      showroom(k)
    )
    // The low band of red sample shapes on the right hand shop window.
    for (let j = 0; j < 9; j++) {
      const high = 0.164 + ((j * 5) % 7) * 0.065
      k.box(2.57 + j * 0.401, 0.42 + high / 2, 0.029, 0.292, high, 0.011, red)
    }
  })
  k.box(w / 2, head + 0.276, 0.087, w, 0.052, 0.058, iron)
  for (let i = 0; i < 9; i++) {
    const x = 0.891 + i * 1.412
    k.rod(x, head + 0.274, 0.091, x, head + 0.193, 0.429, 0.014, iron, 6)
    k.box(x, head + 0.188, 0.408, 0.178, 0.051, 0.082, iron, -0.304)
  }
  for (const x of [0.059, w * 0.654, w - 0.064])
    k.cyl(x, (head + eaves) / 2, 0.085, 0.047, 0.047, eaves - head, iron, 7)
  const d = 7.836
  sides(k, [0, w], [-d, 0], (size, side) =>
    k.at(-size / 2, 0, 0, 0, () => {
      if (side === 'front' || side === 'back') {
        const lights = [0.173, 0.491, 0.821].map((u, i) => ({
          ring: rect(w * u, 3.896, 1.532, 1.659),
          frame: white,
          cols: [0.492],
          rows: [i === 2 ? 0.645 : 0.487],
          blind: [0.26, 0.163, 0.094][i],
          sill: 'stone:#dfd6c3',
          glass: 'glass:#525961',
        }))
        wall(k, [0, size, head, eaves], brick, lights)
      } else {
        flat(k, 0, size, head, eaves, 0, brick)
        k.tri([0, eaves, 0], [size, eaves, 0], [size / 2, ridge, 0], brick)
      }
    })
  )
  hipped(k, [0, -d, w, 0], [eaves, ridge], slate, { ends: [0, 0], over: 0.151, trim: '#483a34', gutter: iron })
  for (const x of [w * 0.161, w * 0.659]) {
    chimney(
      k,
      x,
      -d / 2,
      [ridge - 0.751, ridge + 0.96],
      [0.891, 0.642],
      'stock:#dbbc85:#8b7156:.56',
      2,
      '#945537'
    )
    k.box(x, eaves - 0.155, 0.094, 0.196, 0.109, 0.296, '#552e25')
  }
  k.box(w / 2, eaves - 0.189, 0.046, w, 0.074, 0.122, '#793e32')
}

const model: BuildingDetail = {
  id: 'w148819652',
  name: 'Cambridge Floral Designs',
  aliases: ['Art of Flooring'],
  view: [1120.494, -1838.865, 1111.631, -1849.986, 3.12],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points }) {
    if (points.length !== 10) return false
    const base = k.scope === 'building' ? -0.127 : -0.456
    points.forEach((p, i) =>
      on(k, p, points[(i + 1) % points.length], (w) => {
        if (i === 2) {
          flat(k, 0, w, base, -0.014, 0, brick)
          row(k, w)
        } else {
          flat(k, 0, w, base, head, 0, brick)
          if (i === 7 || i === 4) backDoor(k, w / 2)
        }
      })
    )
    deck(k, points, head - 0.012, '#525251')
    return true
  },
}
export default model
