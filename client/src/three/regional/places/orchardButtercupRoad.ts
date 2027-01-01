import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { dish } from '../matthewsVillaParts'
import { casement } from '../orchardAsterParts'
import { pipe } from '../orchardFacades'
import { at, mix } from '../orchardSweetpeaBends'
import { entrance, keyed, trim, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { angle, blade, fifth, first, garden, lamp, seventh } from './plans/orchardButtercupRoad'

const tile = 'plain:#806451'
const brick = coat('gault:#cc9a6d')
const cream = 'render:#eee7d5'
const white = 'enamel:#eeeae1'
const h = 5.439

// Draw each roof slope between a mapped wall and its ridge, including
// the angled ends at nos. 1 and 7. A gable has just one ridge point.
function slope(k: Kit, a: Vec2, b: Vec2, m: Vec2, n: Vec2 | undefined, high: number, gable = false) {
  const edge = [at(a, h), at(b, h), at(m, high)]
  if (n) edge.push(at(n, high))
  sheet(k, edge, gable ? brick.tint : tile)
}
function cap(k: Kit, a: Vec2, b: Vec2, high: number) {
  k.rod(...at(a, high), ...at(b, high), 0.079, tile, 6)
}

function roofs(k: Kit, site: Feature) {
  const [a, b, c, d, e, f, g, j] = site.points
  if (site.id === 'w262423580') {
    const top = 7.628,
      m = mix(e, f),
      n = first(0.711, -3.389)
    slope(k, d, e, m, n, top)
    slope(k, e, f, m, undefined, top, true)
    slope(k, f, a, n, m, top)
    slope(k, a, b, n, undefined, top)
    slope(k, b, c, n, undefined, top)
    slope(k, c, d, n, undefined, top)
    cap(k, m, n, top)
  } else if (site.id === 'w262423581') {
    const top = 8.628,
      m = mix(e, f),
      n = fifth(6.959, -4.946)
    slope(k, d, e, m, n, top)
    slope(k, e, f, m, undefined, top, true)
    slope(k, f, a, n, m, top)
    slope(k, a, b, n, undefined, top)
    slope(k, b, c, n, undefined, top)
    slope(k, c, d, n, undefined, top, true)
    cap(k, m, n, top)
  } else if (site.id === 'w262423582') {
    const top = 8.628,
      m = fifth(6.959, -4.946),
      n = fifth(0.173, -4.946)
    slope(k, f, g, m, n, top)
    slope(k, g, j, m, undefined, top, true)
    slope(k, j, a, n, m, top)
    slope(k, e, f, n, undefined, top, true)
    slope(k, a, b, n, undefined, top)
    cap(k, m, n, top)
    // Cross wing at the back of the bend.
    const peak = mix(d, c)
    slope(k, c, d, peak, undefined, 7.514, true)
    sheet(k, [at(b, h), at(c, h), at(peak, 7.514), at(n, top)], tile)
    sheet(k, [at(d, h), at(e, h), at(n, top), at(peak, 7.514)], tile)
    k.rod(...at(n, top), ...at(peak, 7.514), 0.072, tile, 6)
  } else if (site.id === 'w262423583') {
    const top = 7.621,
      m = mix(b, c),
      n = seventh(6.346, -3.261)
    slope(k, c, d, n, m, top)
    slope(k, d, e, n, undefined, top)
    slope(k, e, f, n, undefined, top)
    slope(k, f, a, n, undefined, top)
    slope(k, a, b, m, n, top)
    cap(k, m, n, top)
  } else {
    const top = 7.621,
      m = mix(c, d),
      n = mix(b, e),
      r = mix(f, a)
    slope(k, a, b, n, r, top)
    slope(k, b, c, m, n, top)
    slope(k, d, e, n, m, top)
    slope(k, e, f, r, n, top)
    slope(k, f, a, r, undefined, top, true)
    cap(k, m, n, top)
    cap(k, n, r, top)
  }
}

function bay(k: Kit, x: number, w: number, base: number, tint: string) {
  k.box(x, (base + 6.377) / 2, 0.201, w, 6.377 - base, 0.431, tint)
  k.box(x, 6.426, 0.198, w + 0.062, 0.107, 0.519, trim)
  k.at(0, 0, 0.417, 0, () => {
    casement(k, x, 1.394, 1.221, 1.337)
    casement(k, x, 4.729, 1.231, 1.182)
  })
}

function house(k: Kit, site: Feature) {
  roofs(k, site)
  const one = site.id === 'w262423580',
    three = site.id === 'w262423581'
  const five = site.id === 'w262423582',
    seven = site.id === 'w262423583'
  const front = one || three ? 3 : five ? 5 : seven ? 2 : 0
  walls(k, site, h, ({ w }, base, i) => {
    if ((seven && i === 1) || (site.id === 'w262423584' && i === 2)) return
    panel(k, -w / 2, w / 2, base, h, 0, brick)
    k.box(0, h - 0.136, 0.103, w + 0.112, 0.173, 0.237, '#eadfc9')
    k.box(0, h - 0.023, 0.157, w + 0.167, 0.144, 0.241, 'metal:#4d443c')
    if (i === front) {
      if (one) {
        k.box(-2.185, 4.077, 0.041, 1.443, 2.692, 0.123, cream)
        k.at(0, 0, 0.107, 0, () => casement(k, -2.181, 3.162, 0.643, 0.891, 1))
        entrance(k, 0, white, 2.181)
        casement(k, 0, 4.411, 0.578, 1.132, 1)
        keyed(k, 2.389, 1.343, 1.129, 1.342)
        casement(k, 2.392, 4.492, 1.144, 1.179)
        k.box(2.389, 0.531, 0.049, 1.267, 0.179, 0.083, trim)
        pipe(k, w / 2 - 0.092, h)
      } else if (seven) {
        bay(k, 1.793 - w / 2, 3.049, base, cream)
        entrance(k, 4.591 - w / 2, white, 2.011)
        casement(k, 4.608 - w / 2, 4.544, 0.552, 1.095, 1)
        keyed(k, 6.574 - w / 2, 3.148, 0.593, 1.298, 1)
        k.box(5.806 - w / 2, 0.793, 0.067, 0.391, 0.657, 0.123, '#eee2d2')
        pipe(k, 3.359 - w / 2, h)
        verge(k, 0.095 - w / 2, 6.396, h, 7.621)
      } else {
        const x = w * 0.279
        if (five || three) bay(k, -x, 2.339, base, three ? 'render:#d58570' : cream)
        else {
          keyed(k, -x, 1.428)
          casement(k, -x, 4.126)
        }
        entrance(k, 0, white, 1.979)
        casement(k, 0, 4.138, 0.638, 1.156, 1)
        keyed(k, x, 1.419, 1.17, 1.254)
        casement(k, x, 4.168, 1.157, 1.182)
        pipe(k, w / 2 - 0.192, h)
        if (five) dish(k, 0.396 - w / 2, 5.184)
      }
    } else if (one && i === 4) {
      k.box(0.139, (base + 5.469) / 2, 0.041, 3.439, 5.469 - base, 0.168, 'render:#becdd1')
      k.at(0, 0, 0.126, 0, () => {
        for (const y of [1.349, 3.962]) for (const x of [-0.548, 0.823]) casement(k, x, y, 0.576, 1.011, 1)
      })
      k.rod(0, 7.369, 0, 0, 9.076, 0, 0.026, 'metal:#857f6f', 5)
    } else if (seven && i === 3) {
      for (const y of [1.355, 4.116]) {
        casement(k, -1.341, y, 1.056, 1.143)
        casement(k, 1.463, y, 0.635, 1.168, 1)
      }
      pipe(k, w / 2 - 0.12, h)
    } else if (i === 1 && site.id === 'w262423584') {
      keyed(k, 0.845, 1.412, 1.214, 1.333)
      casement(k, 0.841, 4.203, 0.628, 1.173, 1)
    } else if (w > 3.559 && !(three && i === 2) && !(five && i === 6)) {
      for (const x of w > 6 ? [-1.779, 1.779] : [0])
        for (const y of [1.359, 4.156]) casement(k, x, y, 1.156, 1.134)
    }
  })
}

export default {
  homes: { w262423580: house, w262423581: house, w262423582: house, w262423583: house, w262423584: house },
  *paint(k) {
    yield* paintYard(k, garden)
    lampColumn(k, ...lamp, -0.143, 6.256, 'metal:#979995')
    onGround(k, blade, angle, () => {
      const metal = 'metal:#393633'
      for (const x of [-0.798, 0.798]) k.box(x, 0.427, 0, 0.051, 1.437, 0.071, metal)
      k.box(0, 1.007, 0, 1.776, 0.242, 0.056, metal)
      k.sign(0, 1.007, 0.033, 1.726, 0.193, 'BUTTERCUP ROAD', '#ede7d8', '#322d27', 0, {
        weight: 600,
        border: false,
      })
    })
  },
} satisfies Place
