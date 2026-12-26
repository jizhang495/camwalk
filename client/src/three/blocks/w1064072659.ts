import type { Kit } from '../kit'
import { pane, panel, reveal, slats, wall } from '../regional/eddingtonElevations'
import { near } from './regionalDetails'
import type { BuildingDetail } from './types'

// Only the north bar of the shared hotel. The long sides of the courtyard
// and the folded canopy belong to w914709258. Carry its floor levels
// through at the two party walls. 19/0156/FUL §§2.12–2.15 and dRMM's
// July 2019 presentation, p.15, show the rustication and NE entrance.
// https://democracy.cambridge.gov.uk/documents/s45818/190156finalreport.pdf
// https://eddington-cambridge.co.uk/wp-content/uploads/421_NWC_ResidentsPresentation_Rev01.pdf
// https://drmmstudio.com/project/turing-locke-hotel/
// The red finish is visible in Cambridge 2000's 26 March 2022 photograph.
// https://www.cambridge2000.com/cambridge2000/html/2022/P32620329.html
// https://www.lockeliving.com/en/cambridge/turing-locke
const umber = 'stock:#cf9787'
const bronze = 'metal:#5f5145'
const aluminium = 'metal:#aba59a'
const lintel = 3.94
const rise = 2.971

function rooms(k: Kit, w: number, h: number, count: number, garden: boolean) {
  const pitch = w / count
  const frame = garden ? aluminium : bronze
  const tint = garden ? 'metal:#dfded0' : umber
  if (garden) panel(k, 0, (h + lintel) / 2, 0.012, w, h - lintel, '#ced1c7')
  else {
    // Project the stretcher course between recessed joints, returning
    // into the reveals at the floor-to-ceiling windows.
    for (let i = 0; i < 4; i++) {
      const y = 4.22 + i * rise
      k.box(0, y, 0.072, w, 0.44, 0.166, tint)
      k.box(0, y - 0.27, 0.055, w, 0.052, 0.133, bronze)
    }
  }
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * pitch - w / 2
    const wide = garden ? 1.66 : 1.94
    const shoulder = (pitch - wide) / 2
    if (!garden) {
      for (const s of [-1, 1]) {
        const a = x + (s * wide) / 2,
          b = x + (s * pitch) / 2
        wall(k, Math.min(a, b), 0.143, Math.max(a, b), 0.143, lintel, h, tint, 0, 0.53)
        for (let j = 0; j < 3; j++) {
          const base = 4.59 + j * rise
          for (let n = 0; n < 7; n++) panel(k, (a + b) / 2, base + n * 0.342, 0.149, shoulder, 0.068, '#805447')
        }
      }
    }
    for (let j = 0; j < 3; j++) {
      const y = 4.59 + j * rise + 1.11
      const glass = (i + j) % 4 === 0 ? 'glass:#728385' : 'glass:#43585e'
      reveal(k, x, y, wide, 2.39, 0.023, garden ? 0.095 : 0.149, frame)
      panel(k, x, y, 0.034, wide, 2.39, frame)
      pane(k, x, y, 0.05, wide - 0.14, 2.23, glass)
      panel(k, x + 0.167, y, 0.059, 0.066, 2.3, frame)
      panel(k, x, y + 0.59, 0.062, wide - 0.08, 0.057, frame)
      k.box(x, y - 1.19, 0.104, wide, 0.063, 0.219, aluminium)
      if (!garden) {
        panel(k, x, y - 0.65, 0.168, wide, 0.92, 'plateGlass:#8b9e9f')
        k.box(x, y - 0.18, 0.172, wide + 0.07, 0.043, 0.068, bronze)
      }
    }
  }
  k.box(0, h - 0.07, 0.075, w + 0.07, 0.14, 0.28, frame)
}

function arcade(k: Kit, w: number, count: number, entrance = false, service = false) {
  const pitch = w / count
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * pitch - w / 2
    const door = entrance && i === Math.floor(count / 2)
    panel(k, x, 1.94, 0.018, pitch, 4.05, bronze)
    if (service || door) {
      for (const s of [-1, 1]) {
        const u = x + (s * pitch) / 4
        if (service) {
          const a = u - pitch * 0.235,
            b = u + pitch * 0.235
          slats(k, [a, 0.11, 0.049], [b, 0.11, 0.049], [b, 3.7, 0.049], [a, 3.7, 0.049], 14, '#716862')
        } else pane(k, u, 1.385, 0.057, pitch / 2 - 0.12, 2.55, 'glass:#3b5155')
        k.box(x + s * 0.132, 1.25, 0.12, 0.046, 0.77, 0.106, aluminium)
      }
      if (door) {
        pane(k, x, 3.26, 0.057, pitch - 0.2, 1.04, 'glass:#617478')
        k.box(x, 3.29, 0.65, pitch + 0.68, 0.136, 1.39, bronze)
        k.box(x, 3.219, 1.18, pitch - 0.16, 0.035, 0.045, '#ffe8b6')
      }
    } else {
      pane(k, x, 1.99, 0.042, pitch - 0.14, 3.69, i % 3 ? 'glass:#567076' : 'glass:#738683')
      panel(k, x, 1.98, 0.057, 0.064, 3.75, bronze)
      panel(k, x, 2.84, 0.058, pitch, 0.073, bronze)
      panel(k, x, 0.255, 0.063, pitch, 0.22, bronze)
    }
    if (i % 2 === 0) k.cyl(x - pitch / 2 + 0.16, 1.94, 0.177, 0.168, 0.168, 4.02, 'portland:#d7ccbd', 10)
  }
  k.box(0, lintel, 0.135, w, 0.15, 0.39, aluminium)
}

const model: BuildingDetail = {
  id: 'w1064072659',
  name: 'Turing Locke',
  aliases: ['47 Eddington Avenue'],
  view: [-2016, -1763, -2035, -1747, 6.7],
  eaves: 14.36,
  roofRise: 0,
  wall: umber,
  roof: 'metal:#8a8781',
  facade(k, { a, w, h }) {
    if (near(a, -2091.6, -1737.3)) {
      // Just the opening between the two ends of the Hyatt, from
      // (-2071.5,-1737.8) to (-2042.1,-1738.5).
      k.at(20.13 + 14.68 - w / 2, 0, 0, 0, () => {
        rooms(k, 29.36, h, 8, true)
        arcade(k, 29.36, 8)
      })
    } else {
      const east = near(a, -2029.1, -1738.7)
      const west = near(a, -2092.1, -1752.9)
      const count = east || west ? 4 : 17
      rooms(k, w, h, count, false)
      arcade(k, w, count, east, west)
    }
    return true
  },
}
export default model
