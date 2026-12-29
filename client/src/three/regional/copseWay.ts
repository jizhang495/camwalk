import type { Feature, Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import { panel, windowGlass } from '../wallPanel'
import { cedar, deck, frame, guard, opening, sliders, windowBay } from './accordiaParts'
import { shelf, wall } from './eddingtonElevations'
import { fronted, pierced, soldiers, type Opening } from './ironworksParts'
import { threshold, walls } from './placeParts'
import { copseLink } from './places/plans/accordia'

// Mr Ignavy, Houses in Copse Way, 17 April 2022.
// https://www.geograph.org.uk/photo/7162311
// EA TL4555, 1 m last returns. Seven open roof terraces at about 5.9 m
// alternate with brick rooms at 8.5 m. Keep the mapped outer walls and
// the existing entrance axes. Light widths, blinds and reveals are estimates.
const brick = 'mixedStock:#fcecd6:#9d8d75:1'
const rim = 'mixedStock:#baab97:#817361:0.92'
const foot = [[-1, 0.22, 'mixedStock:#d7c4ad:#87775f:1']] as const
const floor = 5.88,
  top = 8.53
const count = 7
const loggiaStart = 0.034,
  loggiaEnd = 0.443
const loggiaHead = 7.86,
  reveal = 0.22
const frost = ['glass:#889f9b', 'glass:#647b76', 'glass:#a7bdb8']

// Muted reflections in the ground lights. Upstairs the narrow stack is
// milky glass and the adjoining pair has a dark opening leaf on the left.
function streetGlass(n: number, seed: number, lower = false): NonNullable<Opening['fill']> {
  return (k, w, h, deep) => {
    const bar = 0.062,
      pitch = (w - bar) / n,
      sill = lower ? 0.038 : bar
    for (let i = 0; i <= n; i++) k.box((i - n / 2) * pitch, h / 2, 0.033, bar, h, 0.066, frame)
    for (let i = 0; i < n; i++) {
      const tinted = n === 2 && i === 0 ? 'glass:#374147' : frost[seed % 3]
      const tint = lower ? (i % 2 ? 'glass:#283237' : 'glass:#354046') : tinted
      const x = (i - (n - 1) / 2) * pitch
      windowGlass(k, x, (h - bar + sill) / 2, 0.014, pitch - bar, h - bar - sill, seed, lower, tint)
    }
    k.box(0, h - bar / 2, 0.033, w - 2 * bar, bar, 0.066, frame)
    k.box(0, sill / 2, deep / 2 + 0.02, w - 2 * bar, sill, deep + 0.04, frame)
  }
}

function glazedDoor(k: Kit, w: number, h: number, deep: number) {
  streetGlass(w > 2 ? 3 : 1, 0, true)(k, w, h, deep)
  k.box(0, 0.91, 0.051, w, 0.06, 0.052, frame)
  k.box(0.42, 1.11, 0.088, 0.031, 0.38, 0.053, 'metal:#a9a69e')
}

function loggia(k: Kit, w: number, _h: number, depth: number) {
  guard(k, 0, 0, depth - 0.13, w - 0.05, true)
  k.box(0, 0.51, depth - 0.13, 0.039, 1, 0.04, frame)
}

// Each loggia has an open roof, with a brick beam across each end.
// Use the same fractions along both edges so the reveals and rooms meet.
function terraces(k: Kit, site: Feature) {
  fronted(k, site, 0, (_, d, at) => {
    const cap = (l: number, r: number, a: number, b: number) =>
      deck(k, [at(l, a), at(r, a), at(r, b), at(l, b)], top)
    cap(0, loggiaStart / count, 0, d)
    for (let i = 0; i < count; i++) {
      const l = (i + loggiaStart) / count,
        r = (i + loggiaEnd) / count
      const a = at(l, reveal),
        b = at(r, reveal),
        c = at(r, d - reveal),
        e = at(l, d - reveal)
      cap(l, r, 0, reveal)
      cap(l, r, d - reveal, d)
      cap(r, Math.min(1, l + 1 / count), 0, d)
      deck(k, [a, b, c, e], floor)
      wall(k, ...a, ...e, floor, top, brick)
      wall(k, ...b, ...a, loggiaHead, top, brick)
      wall(k, ...e, ...c, loggiaHead, top, brick)
      const half = length(b, c) / 2
      k.at((b[0] + c[0]) / 2, 0, (b[1] + c[1]) / 2, yawOf(c, b), () =>
        pierced(k, [-half, half], [floor, top], brick, [opening(0, floor + 0.04, 3.64, 2.21, sliders(3), 0.17)])
      )
    }
  })
}

export function copseTerrace(k: Kit, site: Feature) {
  walls(k, site, top, (face, base, side) => {
    const half = face.w / 2,
      bay = face.w / count
    const cuts: Opening[] = []
    if (side === 0 || side === 2) {
      const front = side === 0
      for (let i = 0; i < count; i++) {
        const x = -half + (i + 0.5) * bay
        const offset = (0.5 - (loggiaStart + loggiaEnd) / 2) * bay
        const width = (loggiaEnd - loggiaStart) * bay
        cuts.push(opening(x + (front ? -offset : offset), floor, width, loggiaHead - floor, loggia, reveal))
        if (!front) {
          cuts.push(windowBay(x, 0.08, bay * 0.72, 2.37, 4))
          cuts.push(opening(x, 3, bay - 0.94, 2.37, sliders(4, i % 3 === 1 ? 0.44 : 0), 0.97, cedar))
          guard(k, x, 3, 0.012, bay - 0.99)
          cuts.push(windowBay(x - 0.217 * bay, floor + 0.04, 3.32, 2.12, 3))
          continue
        }
        const left = x - bay * 0.25,
          right = x + bay * 0.25
        const level = threshold(k, site, face, i % 2 ? left : right) + 0.02
        cuts.push(opening(left, level, 3.23, 2.36 - level, i % 2 ? glazedDoor : streetGlass(3, i, true), 0.28))
        cuts.push(opening(right, level, 1.1, 2.36 - level, i % 2 ? streetGlass(1, i, true) : glazedDoor, 0.24))
        cuts.push(opening(left - 0.74, 2.89, 1.65, 2.16, streetGlass(2, i)))
        for (const y of [2.89, 5.78])
          cuts.push(opening(x + 0.53, y, 0.91, 2.16, streetGlass(1, i + (y > 5 ? 2 : 0)), 0.105))
        // Small dark vents and the bracket lamp on the east pier.
        panel(k, right, 8.16, 0.015, 0.19, 0.13, frame)
        if (i === count - 1) {
          k.box(right, 5.97, 0.02, 0.14, 0.31, 0.054, frame)
          k.rod(right, 6.04, 0.03, right, 6.16, 0.65, 0.02, frame, 5)
          k.box(right, 6.15, 0.8, 0.16, 0.065, 0.4, frame)
        }
      }
    } else if (side === 1) {
      // The garage abuts the first six metres of this return.
      const seam = length(copseLink[0], copseLink[3]) - half
      pierced(k, [seam, half], [base, 2.9], brick)
      base = 2.9
      // Only the dark head above the planted deck is visible from the street.
      cuts.push(opening(2.4 - half, 3.32, 0.95, 2.32, streetGlass(1, 1, true)))
    } else {
      cuts.push(windowBay(-face.w * 0.23, 1.28, 0.78, 0.99, 1), windowBay(face.w * 0.17, 3.38, 1.15, 1.91, 1))
    }
    pierced(k, [-half, half], [base, top - 0.15], brick, cuts, side === 0 ? foot : undefined)
    soldiers(k, -half, half, top - 0.15, rim, 0.15)
  })
  terraces(k, site)
}

// Street-side flank of w161815603. Its entrance still faces the copse.
export function copseFlank(k: Kit, w: number, base: number, high: number) {
  const lights = [3.01, 5.95].map((y, i) => opening(3.03 - w / 2, y, 0.79, 2.18, streetGlass(1, 2 - i), 0.105))
  pierced(k, [-w / 2, w / 2], [base, high], brick, lights, foot)
  k.box(0, high + 0.45, -0.08, w, 0.9, 0.16, brick)
}

// Close-set vertical boards, dark at the threshold and under the lintel.
// The joints share their edges with the boards to avoid a second skin.
function timberDoor(k: Kit, wide: number, h: number, depth: number) {
  const colours = ['#632912', '#753218', '#69280c', '#723213', '#622107']
  const pitch = wide / 42
  const strip = (l: number, r: number, b: number, t: number, tint: string, low: number, high: number) => {
    k.tri([l, b, 0], [r, b, 0], [r, t, 0], tint, undefined, [low, low, high])
    k.tri([l, b, 0], [r, t, 0], [l, t, 0], tint, undefined, [low, high, high])
  }
  for (let i = 0; i < 42; i++) {
    const l = (i - 21) * pitch,
      r = l + pitch - 0.005
    const tint = colours[(i * 3 + Math.floor(i / 7)) % colours.length]
    strip(l, r, 0, 0.26, tint, 0.24, 1)
    strip(l, r, 0.26, h - 0.43, tint, 1, 1)
    strip(l, r, h - 0.43, h, tint, 0.52, 0.18)
    panel(k, r + 0.0025, h / 2, 0, 0.005, h, '#3d190a')
  }
  k.box(0, 0.019, depth / 2, wide, 0.034, depth, 'matte:#65594a')
}

// The timber door faces Copse Way. Behind the parapet the roof is a
// planted deck continuous with the first-floor doors of the villa.
export function copseGarage(k: Kit) {
  const [a, b, c, d] = copseLink
  const middle = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  rigid(k, k.ground(...middle(a, b)), () => {
    deck(k, copseLink, 3.02)
    for (const [p, q] of [
      [a, b],
      [c, d],
    ]) {
      const [x, z] = middle(p, q)
      const w = length(p, q)
      k.at(x, 0, z, yawOf(p, q), () => {
        const cuts: Opening[] = []
        if (p === a) {
          cuts.push(opening(3.13 - w / 2, 0.005, 5.3, 2.37, timberDoor, 0.47))
          // Three round crowns rise clear of the parapet on a low raised bed.
          k.box(4.94 - w / 2, 3.17, -1.36, 6.52, 0.3, 1.47, 'matte:#625541')
          for (let i = 0; i < 3; i++)
            leafyShrub(k, [2.82 - w / 2 + i * 2.12, 3.32, -1.36], 2.54, 2.02 + 0.09 * i, foliage('#506133'), {
              seed: i,
              cards: 174,
              size: 0.34,
            })
        }
        pierced(k, [-w / 2, w / 2], [-0.16, 3.88], brick, cuts, foot)
        soldiers(k, -w / 2, w / 2, 3.88, rim, 0.15)
        wall(k, w / 2, -0.22, -w / 2, -0.22, 3.02, 4.03, brick)
        shelf(k, 0, 4.03, w, -0.22, 0, rim)
      })
    }
  })
}
