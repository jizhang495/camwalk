import type { Feature } from '../../geo'
import { collegeGlazing } from '../blocks/collegeGlazing'
import type { Kit } from '../kit'
import { pointed } from './girtonJoinery'
import { ranges } from './girtonWaterhouse'
import { pitched } from './placeParts'
import { climber, hole, pierced, quad, type Hole } from './wychfieldParts'

// New Wing. The photograph looks across the outer lawn from the south.
// Two groups of three casements under the gable, then simpler pairs
// between them. The third projection is partly hidden by a tree.
// https://www.cambridge2000.com/cambridge2000/html/0007/P7281925.html
// https://historicengland.org.uk/listing/the-list/list-entry/1331334
const eaves = 8.21,
  ridge = 12.56,
  brick = 'brick:#c9a883:#988672:0.77',
  cover = 'plainClay:#4c493e',
  band = 'stone:#d9c5a6',
  ashlar = 'honedStone:#bea888',
  iron = 'metal:#50463e'

function casements(k: Kit, g: Hole, n: number, head: boolean, seed: number) {
  const { l, r, y, Y } = g,
    step = (r - l) / n,
    h = Y - y
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * step
    collegeGlazing(k, x, (y + Y) / 2, -0.093, step, h, {
      style: 'sash',
      seed: seed + i,
      rail: 0.782,
      curtain: (seed + i) % 13 === 0 ? 'parted' : 'none',
    })
    quad(k, x - step / 2, x + step / 2, y + h * 0.782 - 0.019, y + h * 0.782 + 0.019, -0.077, iron)
    if (head) pointed(k, x, Y - 0.172, step - 0.107, 0.172, ashlar, 0.067, 0.048)
  }
  for (let i = 0; i <= n; i++)
    k.box(l + i * step, (y + Y) / 2, -0.034, head ? 0.099 : 0.089, h + 0.061, 0.151, head ? ashlar : band)
  for (const b of [y - 0.046, Y + 0.027])
    k.box((l + r) / 2, b, 0.014, r - l + 0.218, 0.093, 0.219, head ? ashlar : band)
}

function end(k: Kit, w: number) {
  // The projecting gables interrupt the main eaves.
  k.at(0, 0, -2.694, Math.PI / 2, () =>
    pitched(k, {
      w: 2.686,
      d: w / 2,
      eaves,
      ridge: ridge + 0.196,
      finish: cover,
      wall: brick,
      trim: band,
      over: 0.117,
      verge: 0.097,
    })
  )
  quad(k, -0.05, 0.05, eaves + 1.063, eaves + 1.675, 0.024, '#503830')
  k.box(0, eaves + 1.032, 0.035, 0.217, 0.077, 0.139, band)
}

function flues(k: Kit, w: number) {
  // The crown positions coincide with six local maxima on the 2022 EA ridge.
  for (const d of [5.1, 17.6, 30.0, 42.2, 54.8, 69.7]) {
    k.at(d - w / 2, 0, -4.24, 0, () => {
      k.box(0, ridge + 0.56, 0, 1.274, 2.514, 0.716, brick)
      for (const s of [-1, 1])
        for (const dx of [-0.45, 0, 0.45]) k.box(dx, ridge + 0.766, s * 0.363, 0.272, 2.12, 0.137, brick)
      for (const h of [1.478, 1.843]) k.box(0, ridge + h, 0, 1.472, 0.171, 0.944, h > 1.6 ? brick : band)
      k.box(0, ridge + 1.966, 0, 1.292, 0.087, 0.739, '#574738')
      for (const side of [-1, 1])
        k.box(0, ridge - 0.36, side * 0.462, 1.455, 0.077, 0.445, 'metal:#867d71', side * 0.801)
    })
  }
}

function face(k: Kit, w: number, base: number, i: number) {
  const projected = i === 2 || i === 6 || i === 10
  const bays = i === 0 || i === 17 ? 1 : projected ? 2 : i === 4 ? 7 : 8
  const ends = i === 17
  const n = projected || ends ? 3 : 2
  const openings: Hole[] = []
  for (let j = 0; j < bays; j++) {
    const x = projected ? (j - 0.5) * 2.416 : ((j + 0.5 - bays / 2) * w) / bays
    for (const [storey, [sill, height]] of [
      [0.463, 1.57],
      [3.164, 1.67],
      [5.99, 1.534],
    ].entries()) {
      const head = storey === 1 && (projected || ends)
      const g = hole(x, n === 3 ? 2.064 : 1.421, sill, head ? 1.976 : height, 0.12)
      openings.push(g)
      casements(k, g, n, head, 3 * i + 7 * j + 2 * storey)
    }
  }
  pierced(k, [-w / 2, w / 2], [base, eaves], openings, brick)
  for (const h of [2.592, 5.513]) k.box(0, h, 0.028, w, 0.115, 0.112, band)
  if (projected) end(k, w)
  if (i === 0) climber(k, [-w / 2 - 0.05, -w / 2 + 0.5], [base, 3.982], { rooted: true, seed: 30, leaves: 9 })
  if (ends) climber(k, [w / 2 - 1.811, w / 2], [base, 3.582], { rooted: true, seed: 31, leaves: 8 })
  if (i === 4 || i === 8)
    for (let p = 1; p < bays; p += 2) {
      const x = (p / bays - 0.5) * w
      k.cyl(x, (eaves + base) / 2, 0.124, 0.052, 0.064, eaves - base, iron, 6)
    }
}

export function newWing(k: Kit, site: Feature) {
  return ranges(k, site, {
    eaves,
    ridge,
    wall: brick,
    cover,
    later: true,
    bays: { 13: 2, 15: '..wwwwwwwwwwwwwww' },
    roofs: [[15, 8.42, 2.5, 14.42]],
    side(k, { w }, base, i) {
      if (i === 15) flues(k, w)
      if (![0, 2, 4, 6, 8, 10, 17].includes(i)) return false
      face(k, w, base, i)
      return true
    },
  })
}
