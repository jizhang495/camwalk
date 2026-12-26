import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, on, panel, slope, type Point } from '../regional/defrevilleParts'
import { grounds, laths, lining, onSite, planks } from '../regional/kimberleyCornerParts'
import { verandaRoof, verandaStore, verandaWalls } from '../regional/kimberleyCorners'
import { graphite, metalWall, type Pane } from '../regional/modernParts'
import type { BuildingDetail } from './types'

// 94 Kimberley Road, a house of one storey built after planning application 18/1805/FUL.
// The officer's report gives its plan in words: bedrooms in the south wing, living room and
// kitchen in the north one, a veranda, a planted flat roof with roof windows, high windows
// towards the neighbours, a court with parking beside the drive, brick and timber walls:
// https://democracy.cambridge.gov.uk/documents/s48063/181805FUL%20-%20Report.pdf
// No photograph was found and the height survey of 2019 is older than the house. The outline
// is that of the map. Height, colours and the place of every window are estimates.
const top = 3.25,
  cill = 0.12
const brick = coat('gault:#c2a87c'),
  cedar = '#a5794f'
const look = { brick, red: brick, stone: graphite }
/** Corners of the outline, in the frame of the plot. */
const plan = verandaWalls
/** The brick runs down into the ground, which falls towards the drive. */
const about = { head: false, base: -0.45 }
const high = (x: number, w: number): Pane => ({ x, w, low: 2.2, top: 2.8, lights: Math.round(w / 0.8) })
const tall = (x: number, w: number, lights: number): Pane => ({ x, w, low: cill, top: 2.55, lights })

/** Timber boarding between two places along a brick wall, in front of it. */
const boarded = (k: Kit, a: number, b: number, low: number, high: number) => {
  planks(k, [a, b], [low, high], 0.05, cedar, { pitch: 0.12, dark: 0.55 })
  for (const x of [a, b]) k.box(x, (low + high) / 2, 0.025, 0.03, high - low, 0.06, dim(cedar, 0.7))
}

function walls(k: Kit) {
  // East side, along the path of the neighbours: only high windows.
  metalWall(k, plan[0], plan[1], top, look, [high(3.4, 1.6), high(8.8, 1.6), high(15.6, 2.4)], about)
  metalWall(k, plan[1], plan[2], top, look, [high(4, 2.4), tall(10.4, 1, 1)], about)
  metalWall(k, plan[2], plan[3], top, look, [high(3.8, 2.4)], about)
  // Living room and kitchen, open to the court under the veranda.
  metalWall(k, plan[3], plan[4], top, look, [tall(2.6, 3.6, 4), tall(5.9, 1.8, 2)], {
    ...about,
    more: (w) => boarded(k, 6.85, w, 0.02, top - 0.3),
  })
  // Bedrooms and the front door, in the west wall of the south wing.
  metalWall(k, plan[4], plan[5], top, look, [tall(3.4, 1.7, 2), tall(9.4, 1.7, 2)], {
    ...about,
    more: () => {
      boarded(k, 4.35, 7.9, 0.02, top - 0.3)
      k.box(6.4, 1.09, 0.06, 1.06, 2.16, 0.05, graphite)
      planks(k, [5.93, 6.87], [0.05, 2.12], 0.09, '#44545a', { pitch: 0.16, dark: 0.7 })
      k.box(6.75, 1.1, 0.12, 0.035, 0.5, 0.04, '#c5c8c7')
    },
  })
  // End towards the drive.
  metalWall(k, plan[5], plan[0], top, look, [high(2, 1.6), high(4.9, 1.6)], {
    ...about,
    more: () => boarded(k, 3.05, 3.75, 0.02, top - 0.3),
  })
}

function roofs(k: Kit) {
  const parts: Vec2[][] = [
    [plan[0], [0, 12.7], [-7.02, 12.3], plan[5]],
    [[0, 12.7], plan[1], plan[2], plan[3], [-7.02, 12.3]],
  ]
  // Low plants on the flat roof.
  for (const ring of parts)
    slope(
      k,
      ring.map(([u, v]): Point => [u, top + 0.02, -v]),
      { tint: 'grass:#8b915a', gain: 1, scale: 1 }
    )
  plan.forEach((a, i) =>
    on(k, a, plan[(i + 1) % plan.length], (l) => {
      k.box(l / 2, top + 0.02, 0.02, l + 0.14, 0.26, 0.14, graphite)
      k.box(l / 2, top + 0.16, -0.05, l + 0.02, 0.03, 0.3, '#6b7074')
    })
  )
  for (const [u, v] of [
    [-3.4, 4.2],
    [-3.4, 9.4],
    [-5, 15.8],
    [-10.4, 15.6],
  ]) {
    k.box(u, top + 0.16, -v, 1.3, 0.3, 1.3, graphite)
    k.box(u, top + 0.32, -v, 1.12, 0.04, 1.12, 'glass:#8297a1')
  }
}

/** Slim roof on posts along the living room. */
function veranda(k: Kit) {
  on(k, plan[3], plan[4], (l) => {
    const { out, line, posts } = verandaRoof,
      y = 2.72
    k.box(l / 2, y + 0.08, out / 2, l + 0.1, 0.12, out, '#6e7275')
    lining(
      k,
      [
        [0, y + 0.01, 0],
        [l, y + 0.01, 0],
        [l, y + 0.01, out],
        [0, y + 0.01, out],
      ],
      cedar
    )
    k.box(l / 2, y + 0.06, out, l + 0.14, 0.2, 0.06, graphite)
    for (const x of posts) k.box(x, y / 2, line, 0.09, y, 0.09, dim(cedar, 0.85))
    k.box(l / 2, 0.04, out / 2, l, 0.1, out, '#9a8a75')
    for (let i = 1; i < 10; i++) k.box(l / 2, 0.091, 0.05 + i * 0.15, l, 0.004, 0.012, '#6b5d4c')
  })
}

/** Store for bins and bicycles by the drive, of upright laths. The garden wall meets it at both ends. */
function store(k: Kit) {
  const { u, wide, front, back } = verandaStore
  const deep = back - front,
    half = wide / 2
  k.at(u, 0, -(front + back) / 2, 0, () => {
    k.at(0, 0, deep / 2, 0, () => laths(k, wide, 1.35, cedar))
    for (const s of [-1, 1]) k.at(s * half, 0, 0, Math.PI / 2, () => laths(k, deep, 1.35, cedar))
    k.box(0, 1.4, 0, wide + 0.2, 0.07, deep + 0.16, graphite)
    // Brick at the back, seen through the laths and from the house.
    for (const turn of [0, Math.PI])
      k.at(0, 0, 0.02 - deep / 2, turn, () => panel(k, -half, half, -0.45, 1.35, 0.01, brick))
  })
}

const model: BuildingDetail = {
  id: 'w1165393322',
  name: '94 Kimberley Road',
  view: [866.6, -858.2, 875.2, -864.4, 1.9],
  wall: 'stock:#cbb283',
  roof: 'grass:#8b915a',
  roofRise: 0,
  eaves: top,
  mass(k) {
    onSite(k, 'veranda', () => {
      walls(k)
      roofs(k)
      veranda(k)
      if (k.scope === 'district') store(k)
    })
    grounds(k, 'veranda', {
      brick: coat('gault:#c2a87c'),
      coping: '#5d6064',
      slats: cedar,
      paving: [
        {
          ring: [
            [-13.6, 4],
            [-6.9, -0.6],
            [-6.9, 12.2],
            [-13.4, 11.8],
          ],
          finish: 'setts:#b3a68f',
        },
        // From the gate to the lane.
        {
          ring: [
            [-9.6, 1.25],
            [-11.1, -0.5],
            [-7.6, -2.6],
            [-7.2, -0.39],
          ],
          finish: 'aggregate:#c0b294',
        },
        {
          ring: [
            [-0.2, -2.4],
            [-7, -2.4],
            [-7, 0],
            [-0.2, 0],
          ],
          finish: 'aggregate:#c0b294',
        },
      ],
      shrubs: [
        { at: [-12.7, 6.1], wide: 1.3, high: 1.4, tint: '#58753c' },
        { at: [-12.6, 8.2], wide: 1.1, high: 1, tint: '#75904e' },
        { at: [-12.7, 10.3], wide: 1.2, high: 1.7, tint: '#4d6b39' },
        { at: [-1.4, -0.6], wide: 1.1, high: 0.8, tint: '#7d9455' },
        { at: [-2.8, -0.6], wide: 1, high: 0.7, tint: '#64803f' },
      ],
    })
    return true
  },
}
export default model
