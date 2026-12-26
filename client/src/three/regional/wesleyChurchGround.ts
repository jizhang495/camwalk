import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { yawOf } from '../streetPlan'
import { bedEdge, courtAt } from './epworthCourtPlan'
import { plate, reveal, type Pt } from './bodleyMasonry'
import { along, cycleStand, hedge, pave, shrub } from './placeParts'
import {
  at,
  bush,
  cycles,
  forecourtPosts,
  gardenRail,
  lawnHedge,
  lobby,
  olive,
  paling,
  slab,
  streetWall,
} from './wesleyChurchPlan'

// Ground of the Wesley Methodist Church. Flags and bollards before the north front: geograph.org.uk/photo/8137470
// (22 August 2025) and 6958133 (5 October 2020). Brick paving of the car park: 5145286 (9 April 2016). Wall on
// Short Street: 5795916 (11 February 2018) and 6744027 (30 November 2019). Lawn, hedge, slate and railings:
// 4008227 (2 June 2014), 6922988 and 7646309 (3 March 2023). Edges of the paving and beds are estimates.
const flags = 'flags:#cbc3b5',
  bricks = 'herringbone:#b9a08c',
  setts = 'herringbone:#b3a698',
  soil = 'aggregate:#5d4d3f',
  black = 'enamel:#1d1e20',
  coping = 'stone:#aaa599'

export function churchGround(k: Kit) {
  paving(k)
  posts(k)
  wall(k)
  railings(k)
  garden(k)
}

function paving(k: Kit) {
  // Low layer up to the kerbs, under the mapped pavements.
  const [west, east] = [at(9.95, -0.12), at(-9.95, -0.12)]
  const back = at(-10.15, 4)
  pave(
    k,
    [
      west,
      [631.4, -392],
      [633, -399],
      [639, -402.3],
      [645, -407],
      [656, -407.5],
      [662.5, -400],
      [662.5, -390],
      [662.4, -384],
      [661, -378.4],
      [660, -378],
      back,
      east,
    ],
    -0.036,
    flags
  )
  // The islands of the junction are paved too: geograph.org.uk/photo/8137470. They lie between the mapped lanes.
  pave(
    k,
    [
      [645, -407],
      [650, -417.4],
      [666, -421.2],
      [662.6, -409],
      [662.5, -400],
      [656, -407.5],
    ],
    -0.034,
    flags
  )
  pave(
    k,
    [
      [630.9, -392.2],
      [626.4, -391.4],
      [621, -388.9],
      [619.4, -388.8],
      [621.5, -392.6],
      [628, -396.8],
      [633, -399],
      [631.4, -392],
    ],
    -0.036,
    setts
  )
  // The flags of the forecourt run over the mapped square, inside the bollards.
  pave(
    k,
    [
      west,
      [631.4, -392],
      [637, -394.3],
      [642, -395.9],
      [647.5, -395.9],
      [651, -394.2],
      [654.5, -391.2],
      [657.8, -387],
      [659, -382.4],
      [659.2, -378.6],
      back,
      east,
    ],
    0.012,
    flags
  )
  // Car park, and the way between the two buildings.
  pave(
    k,
    [
      west,
      [630.9, -392.2],
      [626.4, -391.4],
      [621, -388.9],
      [619.3, -388.2],
      ...bedEdge,
      [602.6, -372.9],
      // Way to the shared door of Epworth Court.
      courtAt(-4.86, -25),
      courtAt(-4.86, -22.2),
      [606, -371.2],
      [618.4, -366.2],
      [618.9, -350],
      [631.4, -350],
      at(14.9, 37.2),
      at(14.95, 19.2),
      at(8.24, 19.2),
      at(8.24, 4.1),
      at(9.8, 4.2),
    ],
    0.012,
    setts
  )
  // East side, from the porch to the garden.
  pave(
    k,
    [
      back,
      [659.2, -378.6],
      [659.2, -375.6],
      [658.2, -372],
      [658.9, -364.5],
      [659.3, -357.6],
      [655, -355.4],
      at(-16.95, 28.7),
      at(-16.95, 20.1),
      at(lobby.l, 20.1),
      at(lobby.l, lobby.front),
      at(-7.7, lobby.front),
      at(-7.7, 4.2),
    ],
    -0.03,
    bricks
  )
  pave(
    k,
    [
      [659.2, -378.6],
      [660, -378],
      ...streetWall.slice(1, 4),
      [659.3, -357.6],
      [658.9, -364.5],
      [658.2, -372],
      [659.2, -375.6],
    ],
    -0.034,
    soil
  )
}

/** Iron bollards with a collar and a round head. */
function posts(k: Kit) {
  terrain(k, () => {
    for (const [x, z] of forecourtPosts) {
      k.cyl(x, 0.45, z, 0.065, 0.09, 0.95, black, 10)
      k.cyl(x, 0.86, z, 0.095, 0.095, 0.07, black, 10)
      k.ball(x, 0.98, z, 0.085, 0.085, 0.085, black)
    }
    for (const [x, z] of cycles) cycleStand(k, x, z)
  })
}

function wall(k: Kit) {
  const brick = 'stock:#eee3cc'
  along(k, streetWall, 3.4, (size, i, last) => {
    k.box(0, 0.36, 0, size + 0.01, 1.02, 0.23, brick)
    k.box(0, 0.9, 0, size + 0.01, 0.08, 0.32, coping)
    for (const x of last ? [-size / 2, size / 2] : i ? [] : [-size / 2]) {
      k.box(x, 0.45, 0, 0.36, 1.2, 0.36, brick)
      k.box(x, 1.09, 0, 0.46, 0.09, 0.46, coping)
    }
  })
}

/** Iron bars with spear heads between two rails. */
function railings(k: Kit) {
  along(k, gardenRail, 2.3, (size, i) => {
    const n = Math.round(size / 0.135)
    for (const y of [0.16, 1.08]) k.box(0, y, 0, size, 0.035, 0.012, black)
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) / n - 0.5) * size
      k.box(x, 0.65, 0, 0.016, 1.22, 0.016, black)
      k.cyl(x, 1.31, 0, 0.002, 0.026, 0.12, black, 4)
      k.box(x, 1.24, 0, 0.04, 0.02, 0.02, black)
    }
    k.box(-size / 2, 0.66, 0, 0.045, 1.42, 0.045, black)
    k.ball(-size / 2, 1.41, 0, 0.04, 0.04, 0.04, black)
    if (i % 2 === 0) k.rod(-size / 2, 0.95, -0.02, -size / 2, 0, -0.45, 0.013, black, 5)
  })
}

function garden(k: Kit) {
  hedge(k, lawnHedge, 0.4, 0.36, '#4c7038')
  // Pointed pales painted dark green.
  const green = 'enamel:#2f4738'
  along(k, paling, 1.9, (size, _, last) => {
    for (const y of [0.3, 0.75]) k.box(0, y, -0.03, size, 0.07, 0.035, green)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.5, -0.07, 0.09, 1.1, 0.09, green)
    const n = Math.round(size / 0.15)
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) / n - 0.5) * size,
        w = 0.042
      plate(
        k,
        [
          [x - w, 0.06],
          [x + w, 0.06],
          [x + w, 0.93],
          [x, 1],
          [x - w, 0.93],
        ],
        [],
        0,
        green
      )
    }
  })
  slate(k)
  // Pale variegated shrubs behind the railings, lavender before the hedge.
  for (let i = 0; i < 12; i++) {
    const t = i / 11,
      x = 649 + t * 12
    shrub(
      k,
      x,
      -349.4 - (x > 657 ? (x - 657) * 0.12 : 0) + 0.25 * Math.sin(i * 2.4),
      0.72 + 0.12 * Math.sin(i * 1.7),
      i % 3 ? '#9aa862' : '#869a55'
    )
  }
  for (const [x, z] of [
    [652.6, -351.6],
    [653, -350.6],
    [653.9, -350.4],
    [661.3, -353.6],
    [661.4, -355.2],
  ])
    shrub(k, x, z, 0.5, '#7a7f92')
  const [x, z] = olive
  rigid(k, k.ground(x, z), () => {
    for (const [a, b, h] of [
      [0.35, 0.2, 1.5],
      [-0.3, 0.25, 1.45],
      [0.02, -0.35, 1.6],
    ])
      k.rod(x + a * 0.15, -0.1, z + b * 0.15, x + a, h, z + b, 0.05, 'matte:#7b6f60', 6)
    leafyShrub(k, [x, 0.75, z], 3, 2.3, foliage('#73844c'), { seed: 2 })
  })
  const [u, v] = bush
  shrub(k, u, v, 1.55, '#4f6a3a')
  for (const [a, b, size] of [
    [659.7, -376, 0.7],
    [659.4, -369.8, 0.8],
    [660, -367.4, 0.7],
    [660.6, -359, 0.8],
    [660.3, -365.3, 0.6],
  ])
    shrub(k, a, b, size, '#66804a')
}

/** Dark green slate with a pierced cross near its head and one waved edge. */
function slate(k: Kit) {
  const [x, z] = slab,
    tint = 'matte:#3f4d47',
    thick = 0.13
  const ring: Pt[] = [
    [-0.25, -0.2],
    [0.27, -0.2],
    [0.235, 0.55],
    [0.265, 1],
    [0.225, 1.45],
    [0.26, 1.98],
    [0.05, 2.02],
    [-0.27, 2.1],
    [-0.235, 1.5],
    [-0.27, 1],
    [-0.235, 0.5],
  ]
  // Four quarters between the arms of the cross.
  const holes = [0, 1, 2, 3].map((i): Pt[] => {
    const t = (i * Math.PI) / 2,
      arc = Array.from({ length: 5 }, (_, j): Pt => {
        const a = t + 0.24 + (j * (Math.PI / 2 - 0.48)) / 4
        return [0.15 * Math.cos(a), 1.68 + 0.15 * Math.sin(a)]
      })
    return [[0.05 * Math.cos(t + Math.PI / 4), 1.68 + 0.05 * Math.sin(t + Math.PI / 4)], ...arc]
  })
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf([0, 0] as Vec2, [0.94, -0.35]), () => {
      for (const s of [thick / 2, -thick / 2]) plate(k, ring, holes, s, tint)
      reveal(k, ring, ring, thick / 2, thick, tint, 0.85)
      for (const h of holes) reveal(k, h, h, thick / 2, thick, tint, 0.75)
    })
  )
}
