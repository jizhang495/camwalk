import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { onFront, opening, wall, type Bands, type Opening } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { balustrade } from '../regional/homeModern'
import { windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Dykes Bower Court, D12 B075. Cambridge 2000, 3 June 2023, P6033256o.
// Keep the shallow changes in angle of the two wings and the offsets at
// the ends. The west and south faces and the upper window blinds there
// are inferred from the photographed east and north sides.
const top = 19.15
const brick = coat('brick:#a58c75:#c6b6a3:0.45')
const fleck = coat('brick:#b4a18f:#dfd5c3:1')
const plinth = coat('brick:#805e4d:#b7a391:0.84')
const course = coat('brick:#944d35:#ac6e50:0.7')
const pale = coat('brick:#cbbba7:#d6d0c4:0.87')
const bands: Bands = [
  [2.64, fleck],
  [2.96, pale],
  [4.11, plinth],
  [5.58, brick],
  [5.91, pale],
  [6.947, brick],
  [7.019, course],
  [8.78, brick],
  [11.76, fleck],
  [14.88, brick],
  [15.22, pale],
  [18.81, brick],
  [top, pale],
]
const oxide = 'enamel:#9b3e26'
const graphite = 'metal:#382e2c'
const steel = 'metal:#b3aea8'

function landing(k: Kit, x: number, y: number, level: number) {
  const bars = level <= 2 || level === 5 ? '#302d2a' : '#e2dcd1'
  const span = 3.24,
    out = 1.65
  k.box(x, y - 0.204, out / 2, span, 0.408, out, 'matte:#dfd8ca')
  balustrade(k, x - span / 2, x + span / 2, y, out - 0.039, bars)
  for (const side of [-1, 1])
    k.at(x + side * (span / 2 - 0.035), 0, out / 2, (side * Math.PI) / 2, () =>
      balustrade(k, -out / 2 + 0.025, out / 2 - 0.025, y, 0, bars)
    )
  if (level === 2) {
    k.box(x - 0.95, y + 0.256, 1.12, 0.556, 0.51, 0.41, '#8a7354')
    k.box(x + 1.13, y + 0.186, 1.03, 0.439, 0.37, 0.52, '#805038')
    k.ball(x + 1.12, y + 0.487, 1.06, 0.196, 0.26, 0.231, '#526037')
  }
}

function light(k: Kit, o: Opening, seed: number) {
  const { x, w, low, top, deep } = o
  const y = (top + low) / 2,
    h = top - low,
    z = -deep
  sheet(k, x - w / 2, x + w / 2, low, top, z, graphite)
  windowGlass(k, x, y, z + 0.01, w - 0.11, h - 0.106, seed, false, seed % 5 === 1 ? 'glass:#afb3af' : undefined)
  if (w > 1.3) k.box(x, y, z + 0.038, 0.059, h, 0.061, graphite)
  else k.box(x, low + 0.36 * h, z + 0.038, w, 0.056, 0.067, graphite)
  k.box(x, low + 0.018, z / 2, w, 0.04, deep + 0.022, graphite)
}

function lobby(k: Kit, o: Opening) {
  const { x, w, top, deep } = o
  sheet(k, x - w / 2, x + w / 2, 0.01, top, -deep, oxide)
  for (let i = 0; i < 2; i++) {
    const u = x - 1.51 + i * 0.93
    k.box(u, 1.17, 0.04 - deep, 0.902, 2.27, 0.1, graphite)
    sheet(k, u - 0.387, u + 0.387, 0.14, 2.24, 0.095 - deep, i ? 'glass:#544f4a' : 'glass:#494441')
  }
  k.box(x - 1.04, 1.04, 0.146 - deep, 0.033, 0.55, 0.085, steel)
  for (const u of [x - 2.68, x + 2.55]) k.box(u, 1.22, 0.037 - deep, 0.022, 2.44, 0.04, '#693322')
  k.box(x, 2.444, 0.063, w + 0.134, 0.084, 0.324, oxide)
  k.sign(2.37, 2.627, 0.049, 2.96, 0.224, 'DYKES BOWER COURT', 'transparent', '#372d28', 0, {
    font: 'Arial,sans-serif',
    raised: true,
    border: false,
    height: 0.84,
  })
  for (const u of [0.34, 8.31]) {
    k.box(u, 1.083, 0.104, 0.48, 0.557, 0.208, 'enamel:#b72624')
    k.sign(u, 1.1, 0.221, 0.247, 0.139, 'FB', 'transparent', '#fad9b1', 0, {
      font: 'Arial,sans-serif',
      border: false,
    })
  }
  k.cyl(8.3, 1.71, 0.064, 0.127, 0.127, 0.115, graphite, 12, Math.PI / 2)
  k.cyl(8.3, 1.71, 0.116, 0.104, 0.104, 0.068, '#e6e3d6', 12, Math.PI / 2)
}

export default {
  id: 'w1186889587',
  name: 'Dykes Bower Court',
  view: [127.59, -2995.73, 98.4, -2986.1, 1.62],
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    onFront(k, site, 3, (s) => {
      const door = opening(3.86, 7.05, 0.01, 2.406, 0.514, oxide)
      for (const [i, a] of s.ring.entries()) {
        const b = s.ring[(i + 1) % s.ring.length]
        const windows: Opening[] = []
        const main = i === 3,
          corner = i === 4,
          short = i === 0 || i === 5
        const balcony = main || i === 8
        if (!short) {
          for (let j = 0; j < 5; j++) {
            const low = 3.03 + j * 2.987
            const offset = j % 2 === 1 && !corner ? 0.758 : 0
            windows.push(opening(2.55 + offset, 1.018, low, low + 2.096, 0.139))
            if (i !== 6)
              windows.push(
                opening(balcony ? 6.16 : 6.17 + offset, balcony ? 1.978 : 1.014, low, low + 2.096, 0.139)
              )
          }
        }
        wall(k, s, a, b, { tops: top, bands, ops: main ? [...windows, door] : windows }, (w) => {
          k.box(w / 2, top - 0.031, -0.05, w + 0.064, 0.062, 0.151, graphite)
          for (const [j, o] of windows.entries()) {
            light(k, o, 7 * i + j)
            if (balcony && j % 2 === 1) landing(k, o.x, o.low, Math.floor(j / 2) + 1)
          }
          if (main) lobby(k, door)
          if (i === 2 || i === 8) k.cyl(4.91, 8.56, 0.079, 0.043, 0.043, 17.12, graphite, 7)
        })
      }
      deck(k, s.ring, top - 0.028, 'matte:#5f5f5b')
    })
    return true
  },
} satisfies BuildingDetail
