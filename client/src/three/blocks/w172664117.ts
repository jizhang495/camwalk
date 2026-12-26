import type { Vec2 } from '../../geo'
import {
  coat,
  door,
  hipped,
  lichfieldHouse,
  panel,
  roofOver,
  type Body,
  type House,
} from '../regional/lichfieldHouses'
import { houses } from '../regional/lichfieldHousesPlan'
import { on } from '../regional/defrevilleParts'

// 30a Lichfield Road, a large bungalow in the bend of the road with rooms in its steep
// roof of brown pantiles. The caption of 7037310 says that it was built on garden land
// in the 1980s. From these views:
// https://www.geograph.org.uk/photo/7037310 (6 December 2021)
// https://www.geograph.org.uk/photo/7386123 (19 January 2023)
// https://www.geograph.org.uk/photo/7973818 (11 February 2025)
// The roof has two ranges at an angle, as in the Environment Agency survey of
// 11 December 2019: eaves at 2.4 m and ridges at 6 m. Estimates: windows on the sides
// away from the road, the front door, and the exact places of the front windows.
const brick = coat('gault:#c7a678'),
  tiles = coat('pantile:#4c4039'),
  frame = '#33241e',
  board = '#3a2d27'
const edge = 2.38,
  pitch = 1.08,
  over = 0.4,
  soffit = edge - 0.18
/** Walls, from the left end of the front round the plot. */
const front: Vec2 = [11.39, 0],
  turn: Vec2 = [15.85, 4.39],
  end: Vec2 = [11.97, 8.62],
  inner: Vec2 = [8.71, 5.3],
  rear: Vec2 = [0.02, 6.07]
/** Corners of the eaves. The verges stand 0.3 m out. */
const C: Vec2 = [11.554, -over],
  D: Vec2 = [16.345, 4.315],
  E: Vec2 = [11.903, 9.115],
  H: Vec2 = [14.369, 6.47],
  K: Vec2 = [2.236, -over]
const bodies: Body[] = [
  {
    ring: [[-0.3, -over], C, D, H, [-0.3, 6.47]],
    pitch: [pitch, pitch, 0, pitch, 0],
    edge,
    over: [over, over, 0, 1.25, 0],
  },
  // The range in the bend shares its front slopes with the first.
  { ring: [K, C, D, E], pitch: [pitch, pitch, 0, pitch], edge, over: [over, over, 0, 0.5] },
]
const height = roofOver(bodies)

/** Roof window which lies on a slope: plan point, direction up the slope and size. */
function rooflight({ k }: House, [u, v]: Vec2, [x, y]: Vec2, w: number, long: number) {
  const slope = Math.atan(pitch),
    yaw = Math.atan2(-x, y)
  k.at(u, height([u, v]), -v, yaw, () => {
    // Local -z runs up the slope.
    k.box(0, 0.04, 0, w + 0.16, 0.1, long + 0.16, '#4b4d4e', slope)
    k.box(0, 0.075, 0, w, 0.07, long, '#8f8b84', slope)
    k.box(0, 0.1, 0, w - 0.14, 0.05, long - 0.14, 'glass:#9fb0bb', slope)
  })
}

function paint(h: House): Body[] {
  const { k } = h
  const porch = { at: 8.2, w: 1.75, deep: 1.15 }
  const g = h.ground([porch.at, -0.3]) + 0.05
  h.side([0, 0], front, {
    top: soffit + 0.02,
    lights: [
      { at: 2.1, w: 1.75, low: 0.98, top: 2.06, lights: 2, glazing: 'plain' },
      { at: 5.1, w: 0.62, low: 0.98, top: 2.06, glazing: 'plain' },
      { at: 6.2, w: 0.62, low: 0.98, top: 2.06, glazing: 'plain' },
      { at: porch.at, w: porch.w, low: g, top: 2.16, open: true, deep: porch.deep },
      { at: 10.15, w: 0.5, low: 1.2, top: 2.06, glazing: 'plain' },
    ],
    more() {
      const z = -porch.deep,
        [l, r] = [porch.at - porch.w / 2, porch.at + porch.w / 2]
      panel(k, l, r, g, 2.16, z, { ...brick, gain: brick.gain * 0.72 })
      door(k, porch.at - 0.2, g, 0.98, 2.04, z + 0.01, {
        paint: '#4c2f22',
        frame,
        panels: [
          [0.12, 0.46, 0.06, 0.45],
          [0.54, 0.88, 0.06, 0.45],
        ],
        panes: [
          [0.12, 0.46, 0.55, 0.92],
          [0.54, 0.88, 0.55, 0.92],
        ],
      })
      k.box(porch.at, g - 0.06, z / 2 + 0.05, porch.w - 0.02, 0.1, porch.deep + 0.12, '#96664f')
      // Two black lamps beside the porch.
      for (const x of [l - 0.32, r + 0.3]) {
        k.box(x, 1.78, 0.05, 0.05, 0.12, 0.1, '#1f1f20')
        k.box(x, 1.7, 0.13, 0.11, 0.2, 0.11, '#1f1f20')
        k.box(x, 1.69, 0.13, 0.085, 0.13, 0.118, 'glass:#d5cda9')
      }
      dentils(h, front[0])
    },
  })
  const w = Math.hypot(turn[0] - front[0], turn[1])
  h.side(front, turn, {
    top: soffit + 0.02,
    lights: [
      { at: 2.55, w: 1.2, low: 0.92, top: 2.0, lights: 1, glazing: 'plain' },
      { at: 4.95, w: 1.2, low: 0.92, top: 2.0, lights: 1, glazing: 'plain' },
    ],
    more() {
      quoins(h)
      dentils(h, w)
    },
  })
  on(k, [0, 0], front, () => h.pipe(front[0] - 0.12, edge - 0.04, h.ground([11.2, -0.3]), over + 0.02, '#2a2422'))
  // South-western gable.
  const long = Math.hypot(end[0] - turn[0], end[1] - turn[1])
  h.side(turn, end, {
    top: h.under(height, turn, end, [long / 2]),
    lights: [
      { at: long / 2, w: 1.5, low: 3.15, top: 4.25, lights: 2, glazing: 'plain' },
      { at: long / 2, w: 2.2, low: 0.1, top: 2.1, lights: 3, glazing: 'plain' },
    ],
  })
  h.verge(turn, end, [[-over, edge], [long / 2, edge + pitch * (long / 2 + over)], [long + over, edge]], 0.29)
  h.side(end, inner, { top: soffit + 0.02, lights: [{ at: 2.2, w: 1.6, low: 0.95, top: 2.05, lights: 2, glazing: 'plain' }] })
  h.side(inner, rear, {
    top: soffit + 0.02,
    lights: [
      { at: 2, w: 2.1, low: 0.1, top: 2.1, lights: 2, glazing: 'plain' },
      { at: 5.8, w: 1.3, low: 0.95, top: 2.05, lights: 2, glazing: 'plain' },
    ],
  })
  // Eastern gable.
  const deep = rear[1]
  h.side(rear, [0, 0], {
    top: h.under(height, rear, [0, 0], [deep - 3.035]),
    lights: [
      { at: 3.05, w: 1.3, low: 3.2, top: 4.3, lights: 2, glazing: 'plain' },
      { at: 4.4, w: 0.8, low: 1.1, top: 2.05, glazing: 'plain' },
    ],
  })
  h.verge(rear, [0, 0], [[-over, edge], [deep - 3.035, edge + pitch * 3.435], [deep + over, edge]], 0.29)
  hipped(k, bodies, { deep: 0.18, paint: tiles, board, crest: '#51443c', ridge: 0.11 })
  rooflight(h, [9.6, 1.35], [0, 1], 0.78, 1.18)
  rooflight(h, [8.5, 1.35], [0, 1], 0.78, 1.18)
  rooflight(h, [4, 1.35], [0, 1], 0.78, 1.18)
  rooflight(h, [12.35, 3.05], [-0.7015, 0.7127], 0.78, 0.98)
  // Brick path behind the wall, and the drive at the east end.
  h.pave([[2.4, 0], [2.4, -3.2], [8.2, -2.95], [11.5, -2.7], [11.4, 0]], 'grass:#8fa463', -0.02)
  h.pave([[2.4, 0.02], [2.4, -1.25], [11.5, -1.25], [11.5, 0.02]], 'pavers:#b39a86')
  h.pave([[-2.6, 2], [-2.6, -3.9], [2.4, -3.75], [2.4, 2]], 'asphalt:#a5a19a')
  return bodies
}
/** Dark holes of the vented course under the eaves. */
function dentils({ k }: House, w: number) {
  const n = Math.round(w / 0.225)
  for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, soffit - 0.045, 0.004, 0.05, 0.05, 0.014, '#5d4a37')
}
/** Bricks of the obtuse corner stand out in turn. */
function quoins({ k }: House) {
  for (let y = 0.15; y < soffit - 0.1; y += 0.15) k.box(0.03, y, 0.012, 0.1, 0.066, 0.05, brick.tint)
}

export default lichfieldHouse(
  houses.thirtyA,
  '30a Lichfield Road',
  [2099.6, 1547.4, 2110.6, 1558.4, 2.6],
  { wall: brick, frame, sill: '#8a6a4c', trim: board, eaves: edge, rise: 3.7, roof: 'pantile:#4c4039' },
  paint
)
