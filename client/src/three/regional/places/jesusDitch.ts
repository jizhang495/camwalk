import { rng } from '../../../art/pixel'
import { absolute, type Kit } from '../../kit'
import { clump, leafCard } from '../../plants'
import { hedgerowParts, type Growth } from '../cotonHedge'
import { heritageLamp } from '../lowerPark'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { at, lamp, sections } from './plans/jesusDitch'

// This reach is narrower than the 16 m terrain grid. The existing lawn and
// infill peak at 1.93 m above Cam datum under the ditch. Hold the surface
// level just above them, and fold the turf back into the surrounding grass.
// Estimate the bank heights and planting from Geograph 4027559 (May 2014).
const level = 1.96
const turf = 'grass:#78a556'
const bank = 'aggregate:#584b35'
const water = 'water:#416126'
const finishes = [turf, 'grass:#74984f', bank, water, bank, 'grass:#456339', 'grass:#4e6c39']

function section(k: Kit, { s, near, far }: (typeof sections)[number], end = 0): P3[] {
  const lip = level + 0.064 + 0.012 * Math.sin(1.4 * s)
  const sectionPoint = (r: number, y?: number): P3 => {
    const [x, z] = at(s + end, r)
    const ground = k.ground(x, z)
    const buried = ground - 0.12
    if (y === undefined || Math.abs(end) > 0.5) return [x, buried, z]
    return [x, Math.max(end ? lip : y, ground - 0.015), z]
  }
  const surface = (r: number): P3 => {
    const [x, z] = at(s, r)
    return end ? sectionPoint(r, lip) : [x, level, z]
  }
  return [
    sectionPoint(1.55),
    sectionPoint(near - 0.48, lip - 0.018),
    sectionPoint(near - 0.06, lip),
    surface(near),
    surface(far),
    sectionPoint(far + 0.16, level + 0.125),
    sectionPoint(far + 0.55, level + 0.18),
    sectionPoint(far + 1.6),
  ]
}

function strip(k: Kit, a: P3[], b: P3[], cap = false) {
  for (const [i, finish] of finishes.entries()) {
    const wet = !cap && finish === water
    const tint = cap ? turf : finish
    // The leafy bank shades the college half of the rippling surface.
    k.tri(a[i], a[i + 1], b[i + 1], tint, undefined, wet ? [1, 0.42, 0.42] : undefined)
    k.tri(a[i], b[i + 1], b[i], tint, undefined, wet ? [1, 0.42, 1] : undefined)
  }
}

// Follow the college bank towards the terrace. The open side of the shared
// hedgerow faces the water. Set the core behind the lip, leaving space for
// the much smaller sprays that hang over it. The ends turn into the bank.
const thicket: Growth[] = [
  [91.6, 5.25, 1.95, 2.6],
  [88.5, 7.3, 3.4, 3.5],
  [82.2, 7.1, 2.6, 2.9],
  [77, 7.7, 4.2, 4.1],
  [71, 7, 3.1, 2.8],
  [65, 7.3, 4.6, 3.6],
  [60, 7.2, 2.7, 3.3],
  [54, 7.5, 3.9, 3.7],
  [48, 7.3, 3.5, 3.1],
  [43, 7.5, 4.1, 3.6],
  [39, 7.3, 2.8, 3.2],
  [34, 7.4, 4, 3.6],
  [29, 7.4, 3.8, 3.5],
  [24, 7.1, 2.6, 2.9],
  [20, 7.3, 3.4, 3.4],
  [16, 7, 2.5, 2.9],
  [11, 7.4, 1.9, 3.7],
  [8, 6.8, 2.2, 3.2],
  [6, 5.2, 1.8, 2.4],
].map(([s, r, h, w]): Growth => [...at(s, r), h, w])

// Short shoots fan out from the shadowed bank. Let some tips dip through
// the surface and others leave the earth showing, as in Geograph 4027559.
function overhang(k: Kit, i: number) {
  const a = sections[i]
  const b = sections[i + 1]
  const random = rng(3105 + 627 * i)
  const greens = ['#8d9f61', '#809360', '#a29954', '#799267']
  const groups = 8 + Math.floor(random(7))
  for (let j = 0; j < groups; j++) {
    const t = (j + random()) / groups
    const s = a.s + (b.s - a.s) * t
    // Breaks between the lowest trailing shoots expose the bank. Others
    // grow higher into the shade of the hedge.
    const rise = (0.5 + 0.5 * Math.sin(1.7 * s + Math.sin(3.3 * s))) ** 2
    const r = a.far + (b.far - a.far) * t + 0.28 + random(0.29)
    const high = level + 0.32 + random(0.41) + rise * (0.49 + random(0.57))
    const reach = 0.24 + random(0.29)
    const light = 0.36 + random(0.24) + 0.17 * rise
    for (let n = 0; n < 5; n++) {
      const swing = n * 0.14 - 0.32 + random(0.16)
      const drop = 0.1 + random(0.46)
      const out = reach + random(0.18)
      const width = 0.08 + random(0.06)
      leafCard(
        k,
        (u, v) => {
          const [x, z] = at(s + swing * v + width * u, r - out * v + swing * 0.21 * u)
          return [x, high - drop * v, z]
        },
        greens[(n + j) % greens.length],
        [0.55 * light, light]
      )
    }
  }
}

export default {
  *paint(k) {
    const random = rng(4027559)
    const rows = sections.map((p) => section(k, p))
    heritageLamp(k, lamp)
    const last = sections.length - 1
    absolute(k, () => {
      for (const i of [0, last]) {
        const p = sections[i]
        const side = i ? 1 : -1
        const end = [rows[i], section(k, p, side * 0.17), section(k, p, side * 0.89)]
        if (!i) end.reverse()
        strip(k, end[0], end[1], true)
        strip(k, end[1], end[2], true)
      }
    })
    yield
    for (let i = 0; i < last; i++) {
      const a = sections[i]
      const b = sections[i + 1]
      absolute(k, () => {
        strip(k, rows[i], rows[i + 1])
        overhang(k, i)
        // A narrow strip of longer grass where the mower stops.
        const count = 49 + Math.floor(random(15))
        for (let j = 0; j < count; j++) {
          const t = (j + random()) / count
          const r = a.near + (b.near - a.near) * t
          const [x, z] = at(a.s + (b.s - a.s) * t, r - 0.04 - random(0.34))
          clump(
            k,
            [x, level + 0.032, z],
            0.067 + random(0.056),
            0.08 + random(0.068),
            j % 3 ? '#93b35d' : '#9ebb65',
            {
              seed: random(2.7) + (j % 2) * Math.PI,
              cards: 1,
              light: 1.32,
            }
          )
        }
      })
      yield
    }
    yield* hedgerowParts(k, thicket)
  },
} satisfies Place
