import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  arburyCourtWalls,
  at,
  eastRow,
  eastShop,
  posts,
  slab,
  southRow,
  upper,
  westRow,
  westShop,
  yaw,
} from '../regional/arburyCourtPlan'
import { on } from '../regional/groveParts'
import { deck, flat } from '../regional/hillsVillas'
import { stock, upperStoreys } from './arburyFlats'
import { shop } from './arburyShops'
import type { BuildingDetail } from './types'

const felt = '#736f68',
  pale = '#dedbcf',
  dark = '#302f2f',
  metal = 'metal:#a5a7a2'

// The pharmacy and grooming salon turn the two corners inside the covered way.
// https://www.cambridge.gov.uk/media/ye1hruic/blob.png
// https://www.geograph.org.uk/photo/1559818
function windowReturn(k: Kit, w: number, pharmacy: boolean) {
  const frame = pharmacy ? pale : dark
  const n = Math.ceil(w / 1.82)
  k.box(w / 2, 0.234, 0, w, 0.514, 0.093, frame)
  k.box(w / 2, 2.862, 0, w, 0.526, 0.112, pale)
  flat(k, 0, w, 0.473, 2.613, 0.001, pharmacy ? 'glass:#8bb6ba' : 'glass:#524f4c')
  if (pharmacy) {
    flat(k, 0, w, 0.496, 1.721, 0.01, '#87b5b9')
    flat(k, 0, w, 0.884, 0.998, 0.016, '#28545c')
  }
  for (let i = 0; i <= n; i++) k.box((i * w) / n, 1.55, 0.032, 0.054, 2.223, 0.064, frame)
  for (const y of [0.497, 2.578]) k.box(w / 2, y, 0.047, w, 0.051, 0.083, pale)
}

function service(k: Kit, w: number) {
  const n = Math.max(1, Math.floor(w / 5.31))
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    const roller = i % 3 === 1
    const width = roller ? 2.664 : 1.136
    k.box(x, 1.121, 0.041, width, 2.314, 0.099, dark)
    k.box(x, 1.082, 0.094, width - 0.147, 2.198, 0.052, i % 2 ? '#787870' : '#5b6564')
    if (roller)
      for (let j = 0; j < 13; j++) k.box(x, 0.131 + j * 0.16, 0.124, width - 0.161, 0.027, 0.018, '#565654')
    else k.box(x + 0.355, 0.972, 0.137, 0.093, 0.231, 0.061, metal)
    k.box(x, 2.556, 0.013, 1.25, 0.283, 0.089, dark)
    for (let j = 0; j < 3; j++) k.box(x, 2.467 + j * 0.09, 0.061, 1.237, 0.035, 0.024, metal)
  }
}

function posters(k: Kit, w: number) {
  for (const x of [w - 2.811, w - 1.426]) {
    k.box(x, 1.832, 0.039, 1.132, 1.562, 0.097, dark)
    k.box(x, 1.832, 0.092, 1.023, 1.432, 0.036, pale)
    k.box(x, 2.292, 0.119, 0.91, 0.312, 0.027, '#b4452c')
    k.box(x, 1.837, 0.119, 0.746, 0.451, 0.022, x < w - 2 ? '#dcac68' : '#924839')
    for (const y of [1.363, 1.469]) k.box(x, y, 0.121, 0.852, 0.051, 0.019, dark)
  }
}

// Numbering follows the rises in the shop addresses around the square.
// The service wings behind the shops stop at the first-floor slab.
function ground(k: Kit, ring: Vec2[], base: number) {
  ring.forEach((a, i) =>
    on(k, a, ring[(i + 1) % ring.length], (w) => {
      flat(k, 0, w, base, -0.012, 0, stock)
      const row = (numbers: number[], widths: number[] = []) => {
        let x = 0
        for (const [j, n] of numbers.entries()) {
          const length = j === numbers.length - 1 ? w - x : (widths[j] ?? w / numbers.length)
          k.at(x, 0, 0, 0, () => shop(k, length, n))
          x += length
        }
      }
      if (ring === westShop && i === 4) row([48])
      else if (ring === westRow && i === 9) row([45, 46], [6.197])
      else if (ring === southRow && i === 5) row([40, 41, 42, 43, 44], [5.04, 5.65, 6.1, 6.16])
      else if (ring === eastRow && i === 0) row([1, 2, 3, 4, 5])
      else if (ring === eastShop && i === 0) row([16, 18])
      else if (ring === westShop && (i === 2 || i === 3)) windowReturn(k, w, false)
      else if (ring === westRow && (i === 10 || i === 11)) windowReturn(k, w, true)
      else {
        // The long dark service wall is blank beyond the passage.
        // https://www.geograph.org.uk/photo/8179852
        const yard = ring === eastRow && i === 3
        flat(k, 0, w, -0.012, slab, 0, yard ? 'brick:#7d5444' : stock)
        if (yard) {
          k.box(w / 2, slab - 0.178, 0.066, w, 0.211, 0.207, dark)
          k.cyl(w * 0.324, slab / 2, 0.114, 0.064, 0.063, slab, dark, 7)
          service(k, 5.204)
        }
        k.box(w / 2, slab - 0.064, 0.035, w, 0.13, 0.159, felt)
        if (ring === westShop && i === 0) posters(k, w)
        if (
          (ring === westRow && [1, 3, 5, 6].includes(i)) ||
          (ring === southRow && i === 1) ||
          (ring === eastShop && [2, 3, 6].includes(i))
        )
          service(k, w)
      }
    })
  )
  deck(k, ring, slab - 0.004, felt)
}

const model: BuildingDetail = {
  id: 'w160135092',
  name: 'Arbury Court',
  aliases: ['Allied Pharmacy', 'The Art of Meat', 'Les Ward', 'John’s Bikes', 'Dorringtons', 'Fairbite'],
  view: [728.069, -2315.704, 709.084, -2302.212, 4.23],
  wall: stock,
  roof: felt,
  eaves: upper,
  roofRise: 0,
  mass(k, { points }) {
    if (points.length !== arburyCourtWalls.corners) return false
    const base = k.scope === 'building' ? -0.12 : -0.438
    const [x0, z0] = at(0, 0)
    k.at(x0, 0, z0, yaw, () => {
      for (const ring of [westShop, westRow, southRow, eastRow, eastShop]) ground(k, ring, base)
      for (const [x, z] of posts) {
        k.cyl(x, (base + slab) / 2, z, 0.1265, 0.1265, slab - base, pale, 10)
        k.cyl(x, 0.091, z, 0.137, 0.138, 0.227, dark, 10)
        k.cyl(x, slab - 0.126, z, 0.146, 0.147, 0.107, pale, 10)
      }
      upperStoreys(k)
    })
    return true
  },
}
export default model
