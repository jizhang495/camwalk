import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel } from '../homeFinish'
import { casement } from '../orchardAsterParts'
import { door, gardenRails, pipe } from '../orchardFacades'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { square, steel } from '../orchardSweetpeaFlats'
import { entrance, slate, stock } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, sheet, stack, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, lamp, openings, rails } from './plans/orchardChariotRow'

const render = coat('render:#f0e9d9')
const cap = 'castConcrete:#c9b28c'
const low = 8.814,
  high = 11.697

function framed(k: Kit, x: number, y: number, small = false) {
  const w = small ? 0.631 : 1.165,
    h = small ? 0.502 : y < 2 ? 1.407 : 1.184
  k.box(x, y, 0.046, w + 0.321, h + 0.322, 0.12, cap)
  k.at(0, 0, 0.106, 0, () => casement(k, x, y, w, h, small ? 1 : 2, 'none'))
  k.box(x, y - h / 2 - 0.084, 0.146, w + 0.353, 0.117, 0.206, '#bda681')
}

// White at the front but with the two lower floors left as face brick
// on the court side. The parapet hides the base of the roof from the bend.
function house(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const red = site.id === 'w262269425'
  bentRoof(k, [b, c, d, a], low, high, stock.tint, slate, red ? 'left' : undefined)
  // One ridge stack on each of the six party walls within the crescent.
  if (!red) {
    const [x, z] = mix(a, b)
    k.at(x, 0, z, Math.atan2(b[1] - c[1], c[0] - b[0]), () =>
      stack(k, 0, 0, high - 0.591, high + 1.164, stock.tint, 1)
    )
  }
  walls(k, site, low, ({ w }, base, i) => {
    if (i === 1) {
      panel(k, -w / 2, w / 2, base, low, 0, render)
      const dx = openings[site.id] - w / 2
      const wx = dx < 0 ? w / 2 - 1.346 : 1.181 - w / 2
      k.box(0, low + 0.214, 0.024, w + 0.023, 0.584, 0.203, render.tint)
      k.box(0, low + 0.511, 0.032, w + 0.038, 0.076, 0.257, '#dccbb0')
      k.box(0, low - 0.069, 0.092, w + 0.026, 0.086, 0.157, '#c5b899')
      entrance(k, dx, red ? 'enamel:#b12230' : 'enamel:#efe9da', 1.813)
      for (const y of [1.389, 4.26, 7.034]) framed(k, wx, y)
      for (const y of [4.328, 7.105]) framed(k, dx, y, true)
      for (const y of [2.407, 5.53]) k.box((dx + wx) / 2, y, 0.023, 0.135, 0.188, 0.051, '#c8b495')
      const s = dx > 0 ? -1 : 1
      k.box(dx + s * 0.809, 1.849, 0.069, 0.125, 0.242, 0.161, 'metal:#423b2a')
      k.box(dx + s * 0.809, 1.86, 0.155, 0.106, 0.136, 0.091, '#e7dec7')
      if (red) pipe(k, 0.138 - w / 2, low)
    } else if (i === 3) {
      panel(k, -w / 2, w / 2, base, 5.788, 0, stock)
      panel(k, -w / 2, w / 2, 5.788, low, 0, render)
      for (const side of [-1, 1]) {
        const u = side * w * 0.238
        casement(k, u, 1.391, 1.172, 1.284)
        casement(k, u, 4.233, 1.216, 1.176)
        casement(k, u, 7.144, side < 0 ? 0.632 : 1.09, 1.041, side < 0 ? 1 : 2)
      }
      pipe(k, w / 2 - 0.136, low)
    } else if (i === 0 && red) {
      panel(k, -w / 2, w / 2, base, low, 0, stock)
    }
  })
}

// The block turns at the end of the white row. The tall balcony
// is seen almost edge-on in the winter view and head-on from the road.
function west(k: Kit, site: Feature) {
  const [a, b, c, d, e, f, g] = site.points
  const eaves = 11.632,
    h = 14.423
  const m = at(mix(b, c), h),
    n = at([10.341, -3203.725], h),
    r = at(mix(f, g), h)
  sheet(k, [at(a, eaves), at(b, eaves), m, n], slate)
  sheet(k, [at(b, eaves), at(c, eaves), m], stock.tint)
  sheet(k, [at(c, eaves), at(d, eaves), n, m], slate)
  sheet(k, [at(d, eaves), at(e, eaves), r, n], slate)
  sheet(k, [at(e, eaves), at(f, eaves), r], slate)
  sheet(k, [at(f, eaves), at(g, eaves), r], stock.tint)
  sheet(k, [at(g, eaves), at(a, eaves), n, r], slate)
  for (const p of [m, r]) k.rod(...p, ...n, 0.089, slate, 6)
  walls(k, site, eaves, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, eaves, 0, stock)
    if (i === 1) return
    k.box(0, eaves - 0.031, 0.04, w + 0.108, 0.154, 0.209, '#e8d9c1')
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 2) {
        const x = 4.542,
          width = 3.495
        panel(k, 2.497, w, base, eaves, 0.041, render)
        k.at(0, 0, 0.046, 0, () => {
          casement(k, x, 1.111, 1.871, 2.162, 2, 'none')
          for (let n = 1; n < 4; n++) square(k, x, n * 2.903, width)
        })
        for (const s of [-1, 1]) k.box(x + (s * width) / 2, 4.172, 0.974, 0.094, 9.084, 0.111, steel)
        door(k, 1.597, 'enamel:#2a2b28', 'single', false)
        for (let j = 1; j < 4; j++) casement(k, 1.537, 1.17 + j * 2.894, 1.581, 1.172, 2, 'none')
        pipe(k, 0.285, eaves)
      } else if (i === 3) {
        panel(k, 5.353, w, base, eaves, 0.026, render)
        for (let j = 0; j < 4; j++) {
          const y = 1.388 + 2.889 * j
          casement(k, 2.131, y, 0.481, 0.902, 1)
          casement(k, 6.768, y, 1.132, 1.177)
          casement(k, 9.846, y, 1.137, 1.174)
        }
        pipe(k, w - 0.316, eaves)
      } else if (i === 5 || i === 6 || i === 0) {
        for (let x = 1.316; x < w - 0.548; x += 2.767)
          for (let j = 0; j < 4; j++) casement(k, x, 1.429 + 2.814 * j, 1.164, 1.179)
        pipe(k, w - 0.156, eaves)
      }
    })
  })
}

export default {
  homes: { ...Object.fromEntries(Object.keys(openings).map((id) => [id, house])), w262226517: west },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
    lampColumn(k, ...lamp, Math.atan2(5.6, -3.2), 8.079, 'metal:#2d405f')
  },
} satisfies Place
