import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel, shaded } from '../homeFinish'
import { balustrade } from '../homeModern'
import { casement, frame } from '../orchardAsterParts'
import { door, pipe, slate } from '../orchardFacades'
import { boards } from '../orchardFoxgloveParts'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import type { Place } from '../placePainters'
import { sheet, walls } from '../placeParts'
import { paintYard, rails as ironwork } from '../yardParts'
import { garden, gap, head, hood, jamb, plots, rails } from './plans/orchardChariotWay'

const brick = coat('gault:#dcba88'),
  cream = coat('render:#eee3cb')
const inner = shaded(cream, 0.824)
const white = 'stone:#d8cebb'
const eaves = 8.176,
  ridge = 10.396,
  deck = 5.738

// Clear glass on the two upper floors. The first-floor Juliet has a
// bracket at each end of its sill. The top rail turns onto the terrace.
function glass(k: Kit, y: number, z: number, w: number, h: number) {
  balustrade(k, -w, w, y, z, 'glass:#25292d', h)
  k.box(0, y + 0.026, z, w * 2 + 0.069, 0.065, 0.079, frame)
  for (const sign of [-1, 1]) {
    const u = sign * w
    k.box(u, y + h / 2, z, 0.043, h, 0.046, frame)
    k.box(u, y + h, z / 2, 0.056, 0.044, z, frame)
    if (y < 4) k.rod(u, y + 0.091, z, u, y + 0.028, 0.012, 0.064, frame, 4)
  }
}
function projection(k: Kit, base: number, i: number) {
  for (const sign of [-1, 1]) {
    panel(k, sign < 0 ? -jamb : gap, sign < 0 ? -gap : jamb, base, head, hood, brick)
    k.at(sign * jamb, 0, hood / 2, (sign * Math.PI) / 2, () =>
      panel(k, -hood / 2, hood / 2, base, deck, 0, brick)
    )
    k.at(sign * gap, 0, hood / 2, (-sign * Math.PI) / 2, () =>
      panel(k, -hood / 2, hood / 2, base, head, 0, inner)
    )
  }
  panel(k, -gap, gap, base, head, 0, inner)
  k.box(0, head + 0.043, hood / 2, gap * 2 + 0.023, 0.086, hood + 0.024, inner.tint)
  k.box(0, head + 0.026, hood - 0.009, gap * 2 + 0.061, 0.059, 0.122, white)
  door(k, -0.036, i === 0 ? 'enamel:#204438' : 'enamel:#222423', 'single', false)
  panel(k, -jamb, jamb, head, deck, hood, brick)
  k.at(0, 0, hood, 0, () => {
    casement(k, 0, 4.003, 1.318, 2.141, 2, 'none')
    glass(k, 2.831, 0.279, 0.91, 1.125)
  })
  const edge = i === 1 || i === 2 || i === 7 ? -1 : 1
  k.box(0, deck + 0.034, hood / 2, 2 * jamb + 0.133, 0.099, hood + 0.118, white)
  const pier = edge * (jamb - 0.118)
  k.box(pier, 6.522, -0.341, 0.232, 1.581, 2.196, brick.tint)
  k.box(pier, 7.345, -0.335, 0.292, 0.089, 2.265, white)
  glass(k, deck + 0.092, hood - 0.065, 0.814, 1.048)
}

function front(k: Kit, l: number, r: number, x: number, i: number, base: number) {
  const top = 6.471
  panel(k, l, x - jamb, base, deck, 0, cream)
  panel(k, x + jamb, r, base, deck, 0, cream)
  panel(k, l, x - jamb, deck, top, 0, cream)
  panel(k, x + jamb, r, deck, top, 0, cream)
  for (const [a, b] of [
    [l, x - jamb],
    [x + jamb, r],
  ]) {
    k.box((a + b) / 2, top + 0.041, -0.051, b - a + 0.043, 0.082, 0.179, white)
    k.box((a + b) / 2, top + 0.294, -0.051, b - a + 0.048, 0.047, 0.056, frame)
    if (b - a > 0.768)
      for (const u of [a + 0.106, b - 0.106]) k.box(u, top + 0.166, -0.052, 0.043, 0.267, 0.056, frame)
  }
  const u = (l + x - jamb) / 2
  for (const y of [1.436, 4.079]) {
    if (i === 4) {
      for (const p of [l + 0.711, x - jamb - 0.558]) casement(k, p, y, 0.803, 0.932, 2, 'both')
    } else casement(k, i === 1 ? l + 0.692 : u, y, i === 1 ? 0.817 : 0.953, 0.914, 2, 'both')
  }
  k.at(x, 0, 0, 0, () => projection(k, base, i))
  const side = i === 1 || i === 2 || i === 7 ? -1 : 1
  const px = side === 1 ? r - 0.173 : x - jamb - 0.173
  pipe(k, px, 5.549)
  k.box(px, 5.497, 0.083, 0.249, 0.139, 0.183, frame)
  if (i === 5) k.box(u - 0.777, 3.595, 0.064, 0.193, 0.228, 0.15, white)
}

function home(k: Kit, site: Feature) {
  const { shell, bay, i } = plots[site.id]
  const [a, b, c, d] = shell
  const end = i === 0 ? 'left' : i === 7 ? 'right' : undefined
  // The main roof stops short of the balustrades. Both ends of every
  // slope and the terrace floors meet the next house at a shared point.
  const l = mix(a, d, 0.18),
    r = mix(b, c, 0.18)
  const upper = [l, r, c, d]
  bentRoof(k, upper, eaves, ridge, brick.tint, slate, end)
  sheet(k, [at(a, deck), at(b, deck), at(r, deck), at(l, deck)], 'castConcrete:#ae9b88')
  walls(
    k,
    site,
    eaves,
    ({ w }, base, j) => {
      const p = -w / 2,
        q = w / 2
      if (j === 0) {
        front(k, p, q, bay, i, base)
        return
      }
      if (j === 1 || j === 3) {
        if (j === (end === 'right' ? 1 : end === 'left' ? 3 : -1)) {
          panel(k, p, q, base, deck, 0, brick)
          panel(k, j === 3 ? p : p + w * 0.18, j === 3 ? q - w * 0.18 : q, deck, eaves, 0, brick)
        }
        return
      }
      panel(k, p, q, base, 2.806, 0, brick)
      panel(k, p, q, 2.806, eaves, 0, cream)
      casement(k, -0.969, 1.148, 1.787, 2.076)
      casement(k, 1.092, 1.406, 1.056, 1.069)
      for (const y of [4.142, 6.952]) {
        casement(k, -0.996, y, 1.232, 1.097)
        casement(k, 1.092, y, 1.057, 1.097)
      }
      k.box(0, eaves - 0.061, 0.084, w, 0.126, 0.208, white)
      pipe(k, p + 0.181, eaves)
    },
    shell
  )
  walls(
    k,
    site,
    eaves,
    ({ w }, _, j) => {
      if (j !== 0) return
      boards(k, 0, w, 6.947, eaves - deck)
      casement(k, 0.313, 6.85, 1.932, 2.019, 2, 'none')
      k.box(0, eaves - 0.106, 0.068, w, 0.171, 0.203, white)
      k.box(0, eaves, 0.122, w, 0.078, 0.176, frame)
      k.box(-w / 2 + 0.394, 10.335, -3.61, 0.575, 1.126, 0.642, 'render:#d8cebc')
      k.box(-w / 2 + 0.394, 10.916, -3.61, 0.711, 0.103, 0.747, 'castConcrete:#a39685')
    },
    upper
  )
}

export default {
  homes: Object.fromEntries(Object.keys(plots).map((id) => [id, home])),
  *paint(k) {
    yield* paintYard(k, garden)
    for (const line of rails) {
      ironwork(k, line, 1.016, 'stone:#aea394', 'stone:#bcb1a1', 0.091)
      yield
    }
  },
} satisfies Place
