import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { spray } from '../blocks/planting'
import { clump, foliage, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import {
  figPlanter,
  gardenHeight,
  gardenRail,
  gardenWall,
  houseHedges,
  planterHeight,
  railHeight,
} from './castleEndPlan'
import { thicket } from './ruralParts'

// The visitor yard behind Castle Street, laid with buff-brown bricks, and the
// low garden wall that divides it from St Peter’s churchyard.
// https://www.geograph.org.uk/photo/5679728 (14 February 2018)
// https://www.geograph.org.uk/photo/5905716 (23 August 2018)
const red = 'herringbone:#e2d3b4',
  stock = 'stock:#cbbf9f',
  cap = 'stock:#aa9d81',
  slab = 'flags:#e3dacc',
  iron = 'metal:#202224'

export const visitorYard: Vec2[] = [
  [-216.6, -775.1],
  [-216.1, -773.6],
  [-214, -769.3],
  [-214.5, -768.4],
  [-217, -771.8],
  [-219.6, -771.1],
  [-217.6, -768.6],
  [-224.6, -763.7],
  [-226.7, -766.7],
  [-225.8, -768.4],
  [-225.1, -769.4],
]

function low(k: Kit, a: Vec2, b: Vec2, h: number, tint = stock) {
  const w = length(a, b),
    n = Math.ceil(w / 2.5)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + ((i + 0.5) * w) / n
      k.box(x, h / 2 - 0.1, 0, w / n + 0.02, h + 0.2, 0.3, tint)
      k.box(x, h + 0.035, 0, w / n + 0.02, 0.08, 0.37, cap)
    }
  })
}

export function yardGround(k: Kit) {
  terrain(k, () => {
    // Fan from the inner corner of the entrance, which sees every vertex of
    // the bay between the galleries and the old cottage.
    const bays: Vec2[][] = [
      [visitorYard[6], visitorYard[7], visitorYard[8], visitorYard[9], visitorYard[10], visitorYard[5]],
      [visitorYard[5], visitorYard[10], visitorYard[0], visitorYard[4]],
      [visitorYard[0], visitorYard[1], visitorYard[2], visitorYard[3], visitorYard[4]],
    ]
    for (const bay of bays)
      for (let i = 2; i < bay.length; i++) {
        const [a, b, c] = [bay[0], bay[i - 1], bay[i]].map(([x, z]): [number, number, number] => [x, 0.021, z])
        const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
        if (up > 0) k.tri(a, b, c, red)
        else k.tri(a, c, b, red)
      }
    // Bricks run round the foot of the planter to the cottage wall.
    k.convexGround(
      [
        [-224.3, -769.9],
        [-224.6, -768.4],
        [-225.8, -768.4],
        [-227.7, -769.1],
        [-227.5, -769.6],
        [-225.2, -770.2],
      ],
      -0.034,
      red
    )
    // Slabs close the joints where the steps meet the two paths.
    for (const [x, z] of [
      [-225.2, -770.2],
      [-227.6, -769.5],
    ])
      k.convexGround(
        Array.from({ length: 8 }, (_, i): Vec2 => {
          const angle = (-i * Math.PI) / 4
          return [x + 0.84 * Math.cos(angle), z + 0.84 * Math.sin(angle)]
        }),
        -0.028,
        slab
      )
    for (let i = 1; i < gardenWall.length; i++) low(k, gardenWall[i - 1], gardenWall[i], gardenHeight)
    planter(k)
  })
}

function planter(k: Kit) {
  const p = figPlanter
  for (let i = 1; i < p.length; i++) low(k, p[i - 1], p[i], planterHeight)
  k.convexGround(
    [
      [-225.25, -768.15],
      [-226.55, -768.62],
      [-224.65, -769.15],
    ],
    0.66,
    '#4d4031'
  )
  k.at(-225.3, 0.62, -768.72, 0.3, () => {
    const bark = '#8b8174'
    for (const [x, y, z, X, Y, Z, r] of [
      [0, 0, 0, -0.45, 0.75, 0.1, 0.06],
      [0, 0, 0, 0.35, 0.8, 0.16, 0.06],
      [0, 0, 0, 0.02, 0.95, 0.3, 0.05],
      [-0.45, 0.75, 0.1, -0.85, 1.5, 0.1, 0.035],
      [-0.45, 0.75, 0.1, -0.2, 1.6, 0.2, 0.035],
      [0.35, 0.8, 0.16, 0.8, 1.55, 0.2, 0.035],
      [0.35, 0.8, 0.16, 0.3, 1.75, 0.1, 0.035],
    ])
      k.rod(x, y, z, X, Y, Z, r, bark, 6)
    // Broad leaves hang over the wall in front of the shuttered window.
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4,
        r = 0.3 + 0.045 * i
      k.at(0, 0, 0, a, () =>
        spray(k, 0.08 * Math.sin(i * 5), 0.75 + 1.25 * ((i * 0.618) % 1), Math.min(r, 0.85) - 0.3, 0.5)
      )
    }
  })
}

// Railings on the plinth beside the steps and along the garden of the House.
export function railing(k: Kit, a: Vec2, b: Vec2, h = 1.05) {
  const w = length(a, b),
    n = Math.round(w / 0.13)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    for (const y of [0.12, h - 0.1]) k.box(0, y, 0, w, 0.035, 0.03, iron)
    for (let i = 0; i <= n; i++) k.box(-w / 2 + (i * w) / n, h / 2, 0, 0.018, h, 0.018, iron)
  })
}

export function houseGarden(k: Kit) {
  terrain(k, () => {
    for (let i = 1; i < gardenRail.length; i++) {
      const a = gardenRail[i - 1],
        b = gardenRail[i]
      railing(k, a, b, railHeight)
      low(k, a, b, 0.12, 'stock:#b9ae94')
    }
    const [x, z] = gardenRail[3]
    k.at(x, 0, z, yawOf(gardenRail[2], gardenRail[3]), () => {
      k.box(0, 0.72, 0, 0.46, 1.64, 0.46, 'stock:#c39a80')
      k.box(0, 1.58, 0, 0.56, 0.1, 0.56, cap)
    })
  })
  // John Sutton, Geograph 6308667, 2019. Low, broken growth between the
  // hedges shows through the rail. A denser patch sits inside the return.
  for (const [x, z, width, h] of [
    [-244.62, -762.92, 0.97, 0.62],
    [-244.05, -762.81, 0.74, 0.44],
    [-242.21, -762.54, 0.64, 0.39],
    [-235.17, -761.24, 1.12, 0.68],
    [-234.68, -761.89, 0.87, 0.86],
  ])
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.04, z], width, h, foliage('#628047'), { seed: x, size: 0.28, cards: 45 })
    )
  for (const [x, z, h] of [
    [-244.33, -762.67, 0.51],
    [-243.7, -762.62, 0.42],
    [-243.44, -762.78, 0.36],
    [-242.85, -762.43, 0.49],
    [-242.48, -762.56, 0.65],
    [-242, -762.36, 0.47],
  ])
    rigid(k, k.ground(x, z), () => clump(k, [x, -0.02, z], h, 0.45, '#879451', { seed: z, cards: 8 }))
  for (const { a, b, h, depth } of houseHedges)
    thicket(k, [a, b], depth, h, { rough: 0.055, size: 0.29, sprays: 15 })
}
