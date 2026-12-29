import { rigid, terrain, type Kit } from '../../kit'
import { pavementEdge } from '../../pavementEdge'
import { clump } from '../../plants'
import type { Point } from '../homeFinish'
import { homePlans } from '../homePlan'
import { foldedHouse } from '../milneFold'
import type { Place } from '../placePainters'
import { lampColumn, shrub } from '../placeParts'
import { avenueYaw, lamps, nearTrees, poles, posts, waltonPlate } from './plans/milneAvenue'
import { at } from './plans/milneCourt'

// Looking NW from Walton Way, John Sutton, 5 August 2022.
// https://www.geograph.org.uk/photo/7246484
// Two folded fronts by Stickfast, both rows at Florey and the SW row
// to Aston. w777140734 owns the houses and all their thresholds.
const metal = { zinc: '#68716e', drip: '#535b58' }
const homes = [
  'w1127507077',
  'w860345161',
  'w640386503',
  'w906215697',
  'w906215696',
  'w906215695',
  'w640386502',
  'w906215700',
  'w906215699',
  'w906215698',
  'w906215701',
  'w906215702',
  'w906215703',
  'w640386500',
]

// Leave the stone kerb and follow the existing raised walking surface
// 6 mm above the two paving courses. Return to lawn level before the
// separate cycleways w501347214 and w906215676.
function verge(k: Kit, a: number, b: number, side: 1 | -1) {
  const finish = side === 1 ? 'grass:#a7a369' : 'grass:#879653'
  const point = (s: number, r: number, y: number): Point => {
    const [x, z] = at(s, side * r)
    return [x, y, z]
  }
  const [start, end] = side === 1 ? [a, b] : [b, a]
  const margins = [
    [3.12, 0.04],
    [4.43, 0.072],
    [4.85, -0.03],
    [side === 1 ? 5.2 : 8.03, -0.03],
  ]
  terrain(k, () => {
    for (let i = 1; i < margins.length; i++) {
      const [l, y] = margins[i - 1]
      const [r, h] = margins[i]
      const p = point(start, l, y)
      const q = point(end, r, h)
      k.tri(p, point(end, l, y), q, finish)
      k.tri(p, q, point(start, r, h), finish)
    }
  })
}

// The kerb curves from the bollard towards the Walton Way plate.
// Estimate the radius from Sutton's view across the junction. Keep
// the transverse path at s=159.1 and both cycle tracks clear.
function corner(k: Kit) {
  const point = (s: number, r: number): Point => {
    const [x, z] = at(s, -r)
    return [x, 0.052, z]
  }
  const hub = point(160.6, 7.85)
  const arc = (i: number, radius: number) => {
    const angle = (i * Math.PI) / 24
    return point(160.6 + radius * Math.sin(angle), 7.85 - radius * Math.cos(angle))
  }
  const soil = 'grass:#909b56'
  const lip = (a: Point, b: Point, innerA: Point, innerB: Point, stone: string) => {
    k.tri(a, innerA, innerB, stone)
    k.tri(a, innerB, b, stone)
    pavementEdge(k, b, a, 'stone:#a1978a')
  }
  terrain(k, () => {
    for (let i = 0; i < 12; i++) {
      const a = arc(i, 4.73)
      const b = arc(i + 1, 4.73)
      k.tri(hub, b, a, soil)
      lip(arc(i, 4.9), arc(i + 1, 4.9), a, b, i % 3 ? 'stone:#c9c4b5' : 'stone:#bcb7ab')
    }
    const end = point(165.5, 8.15)
    const inside = point(165.33, 8.15)
    const far = point(160.6, 8.15)
    lip(arc(12, 4.9), end, arc(12, 4.73), inside, 'stone:#c2bcae')
    k.tri(hub, inside, arc(12, 4.73), soil)
    k.tri(hub, far, inside, soil)
    pavementEdge(k, inside, end, 'stone:#9e9582')
    pavementEdge(k, far, inside, 'stone:#9e9582')
    pavementEdge(k, arc(0, 4.9), far, 'stone:#9e9582')
  })
}

function crossingSigns(k: Kit) {
  const silver = 'metal:#c5cbca'
  const [x, z] = waltonPlate
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, avenueYaw + Math.PI / 2, () => {
      for (const u of [-0.39, 0.39]) k.cyl(u, 0.42, 0, 0.029, 0.029, 1.02, silver, 6)
      k.box(0, 0.95, 0, 1.09, 0.165, 0.038, 'enamel:#353947')
      k.sign(0, 0.95, 0.021, 1.07, 0.147, 'WALTON WAY', '#f2f1e9', '#272a43', 0, {
        font: 'Georgia,serif',
        weight: 500,
        height: 0.76,
        border: false,
      })
    })
  )
  for (const [i, [s, r, h]] of poles.entries()) {
    const [x, z] = at(s, r)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, avenueYaw, () => {
        k.cyl(0, h / 2 - 0.06, 0, 0.041, 0.046, h + 0.12, silver, 8)
        // The photograph only resolves the back and edges of these plates.
        if (i === 0) k.cyl(0, h - 0.39, 0.059, 0.28, 0.28, 0.033, 'metal:#495053', 16, Math.PI / 2)
        else k.box(0, h - 0.12, 0.06, 0.34, 0.16, 0.032, 'metal:#73797a')
      })
    )
  }
}

// Pale arching clumps in the broader SW strip. Two interleaved bands
// sit below the raised planting edge, well inside the cycle track.
function grasses(k: Kit, s: number, r: number, length: number) {
  for (let i = 0; i * 0.29 < length; i++) {
    for (const j of [-1, 1]) {
      const phase = i * 2.39 + j + s
      const [x, z] = at(s + i * 0.29 + 0.11 * j, r + 0.24 * j + 0.15 * Math.cos(phase))
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, -0.04, z], 0.58 + 0.14 * Math.sin(phase), 0.59, i % 3 ? '#d7d4a5' : '#b7c58f', {
          seed: phase,
          cards: 9,
          light: 1.26,
        })
      )
    }
  }
}

export default {
  *paint(k) {
    // Leave both ends of Florey Terrace and the staggered crossings open.
    verge(k, 99.25, 122.5, 1)
    verge(k, 127.75, 157.8, 1)
    yield
    verge(k, 128.9, 157.8, -1)
    corner(k)
    crossingSigns(k)
    yield
    grasses(k, 132.3, -6.8, 3.6)
    grasses(k, 141.2, -5.95, 3.4)
    grasses(k, 150.1, -6.65, 3.9)
    yield
    grasses(k, 161.02, -7.04, 3.1)
    grasses(k, 161.28, -5.97, 2.12)
    grasses(k, 162.35, -5.1, 1.21)
    for (const s of [171.48, 171.97, 172.54]) {
      shrub(k, ...at(s, -6.42), 0.47, '#7e9059')
      shrub(k, ...at(s + 0.35, -5.96), 0.41, '#94a373')
    }
    for (const s of [129.8, 130.4, 138.2, 146.1, 155.5, 156.2, 161.1]) {
      shrub(k, ...at(s, -5.02), 0.41, '#697a3c')
      shrub(k, ...at(s + 0.27, -5.48), 0.54, '#778848')
    }
    yield
    // Small bare patches under the trunks follow the crossfall of the
    // planted strip. The outermost point stays inside its 4.43 m edge.
    terrain(k, () => {
      for (const [s, r] of nearTrees) {
        const edge = (angle: number): Point => {
          const offset = r + 0.17 * Math.sin(angle)
          const [x, z] = at(s + 0.27 * Math.cos(angle), offset)
          return [x, 0.047 + (offset - 3.12) * 0.0243, z]
        }
        for (let i = 1; i < 7; i++)
          k.tri(edge(0), edge((i * Math.PI) / 4), edge(((i + 1) * Math.PI) / 4), 'aggregate:#675644')
      }
    })
    // Low planting behind the young trees and under the narrow lights,
    // keeping the recessed entrances and cycleway approaches open.
    for (const s of [130.5, 131.1, 131.7, 144.4, 145.1, 146.2, 146.9, 160.1, 160.8]) {
      shrub(k, ...at(s, 9.56), 0.58 + 0.1 * Math.cos(s), '#536c37')
    }
    yield
    for (const [s, r, h] of lamps) lampColumn(k, ...at(s, r), r > 0 ? avenueYaw : Math.PI + avenueYaw, h)
    for (const [s, r] of posts) {
      const [x, z] = at(s, r)
      terrain(k, () =>
        k.at(x, 0, z, avenueYaw, () => {
          k.box(0, 0.39, 0, 0.23, 0.96, 0.23, 'weatheredOak:#b39e82')
          k.box(0, 0.75, 0, 0.234, 0.052, 0.234, 'enamel:#e4dfce')
        })
      )
    }
    yield
    for (const id of homes) {
      for (const home of homePlans.get(id) ?? []) foldedHouse(k, home, metal)
      yield
    }
  },
} satisfies Place
