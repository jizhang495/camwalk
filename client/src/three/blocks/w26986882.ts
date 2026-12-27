import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { along, atHeight, gables, hawthornWall, outerDoor, pitch, type Threshold } from './hawthornCourt'
import type { BuildingDetail } from './types'

// Hester Adrian Centre. The EA surface has a low connecting roof between
// four much higher peaks. The flats directly to the south are w26986881.
// https://democracy.cambridge.gov.uk/documents/s4607/11-0078-FUL.pdf#page=2
const h = 2.97,
  brick = 'stock:#edd9b9',
  roof = 'slate:#bfb8b0',
  cap = 'metal:#5c5750',
  frame = 'enamel:#57514a'

function roofs(k: Kit, p: Vec2[]) {
  function pavilion(a: Vec2, b: Vec2, c: Vec2, d: Vec2, top: number) {
    const peak = atHeight(along(along(a, c), along(b, d)), top)
    const corners = [a, b, c, d]
    corners.forEach((u, i) => {
      pitch(k, u, corners[(i + 1) % 4], h, roof, peak)
      k.rod(...atHeight(u, h), ...peak, 0.077, cap, 5)
    })
  }
  function link(...ring: Vec2[]) {
    for (let i = 2; i < ring.length; i++)
      k.tri(atHeight(ring[0], h), atHeight(ring[i - 1], h), atHeight(ring[i], h), 'metal:#858683')
  }
  // Continue the inside of the west range through point 1 to the north wall.
  const west = along(p[12], p[11], 0.538709)
  const north = along(p[10], p[9], 0.368)
  const centre: Vec2 = [p[11][0] + north[0] - p[10][0], p[11][1] + north[1] - p[10][1]]
  const east: Vec2 = [p[11][0] + p[9][0] - p[10][0], p[11][1] + p[9][1] - p[10][1]]
  gables(k, p[0], west, p[12], p[13], h, 5.11, brick, roof)
  gables(k, p[10], p[11], centre, north, h, 5.28, brick, roof)
  pavilion(centre, east, p[9], north, 6.09)
  link(east, p[6], p[7], p[8])
  link(p[11], p[6], east)
  link(p[1], p[2], p[6], p[11], west)
  const end = along(p[3], p[4], 0.55),
    back = along(p[2], p[6], 0.79)
  pavilion(p[3], end, back, p[2], 6.12)
  link(end, p[4], p[5], p[6], back)
}

// Centres measured from the left end of each elevation. Short high-level
// openings distinguish the flat-roofed service rooms on the two returns.
const bays: [centre: number, width: number, high?: boolean][][] = [
  [
    [2.25, 2.9],
    [6.01, 2.9],
    [10.42, 3.45],
    [13.9, 1.64],
  ],
  [
    [2.75, 3.6],
    [7.6, 3.65],
    [14.15, 3.9],
  ],
  [
    [1.55, 1.6, true],
    [5.52, 2.04],
  ],
  [
    [2.55, 3.86],
    [7.34, 3.9],
    [17.89, 2.4, true],
    [20.72, 1.58, true],
  ],
  [
    [2.15, 2.34],
    [5.15, 2.34],
    [9.92, 3.42],
  ],
  [[2.91, 3.4, true]],
  [
    [2.66, 3.36],
    [7.04, 3.35],
    [11.86, 3.52],
  ],
  [[1.95, 1.9, true]],
  [],
  [
    [2.75, 3.43],
    [7.75, 4.1],
    [11.67, 1.85, true],
    [16.34, 2.9],
    [19.35, 1.6],
  ],
  [
    [2.72, 2.89],
    [6.54, 2.88],
    [11.56, 2.31, true],
  ],
  [
    [3.16, 3.4, true],
    [11.21, 4.18],
  ],
  [
    [2.28, 2.9],
    [5.98, 2.9],
    [10.02, 2.99],
    [14.93, 3.6],
    [19.61, 3.57],
    [23.94, 2.82],
  ],
  [
    [2.12, 2.54],
    [6.12, 2.53],
  ],
]
function reception(k: Kit, x: number, grade: Threshold) {
  const bottom = grade(x)
  outerDoor(k, x, bottom, 'enamel:#36596a', true)
  for (const s of [-1, 1]) {
    k.box(x + s * 1.41, 1.33, 0.036, 0.65, 1.85, 0.112, frame)
    k.box(x + s * 1.41, 1.33, 0.094, 0.52, 1.72, 0.035, 'glass:#596775')
    k.box(x + s * 1.85, 1.22, 0.089, 0.193, 2.49, 0.245, brick)
  }
  k.box(x, 2.44, 0.52, 4.64, 0.132, 1.33, 'stone:#cfccc0')
  k.box(x, 2.554, 0.553, 4.73, 0.123, 1.376, cap)
  k.box(x - 2.68, 1.61, 0.058, 1.31, 0.47, 0.137, '#efece1')
  k.sign(x - 2.68, 1.61, 0.133, 1.14, 0.254, 'Papworth Trust', 'transparent', '#285c78')
}

export default {
  id: 'w26986882',
  name: 'Papworth Trust Centre',
  aliases: ['Hester Adrian Centre'],
  view: [1102.21, -1417.904, 1116.61, -1432.1, 2.38],
  wall: brick,
  roof,
  eaves: h,
  roofRise: 3.15,
  mass(k, site) {
    const p = site.points
    roofs(k, p)
    p.forEach((a, i) =>
      // The flat links span the full plan. Seat the brickwork just below
      // them and carry the fascia slightly above their exposed edges.
      hawthornWall(k, site, a, p[(i + 1) % p.length], h - 0.026, brick, (w, grade) => {
        k.box(0, h - 0.096, 0.055, w + 0.04, 0.253, 0.32, cap)
        k.box(0, 0.085, 0.012, w - 0.045, 0.36, 0.048, 'brick:#947763')
        if (w > 10) k.box(0.27 - w / 2, 1.35, 0.082, 0.114, 3, 0.136, cap)
        if (i === 3) reception(k, 1.95, grade)
        if (i === 1 || i === 11) {
          const u = i === 1 ? 2.46 : -0.34
          outerDoor(k, u, grade(u), frame)
        }
        for (const [u, width, high] of bays[i]) {
          const x = u - w / 2,
            s = high ? 1.61 : 0.73,
            y = (2.41 + s) / 2
          const n = Math.round(width / 1.14)
          k.box(x, y, 0.024, width, 2.41 - s, 0.092, frame)
          k.box(
            x,
            y,
            0.073,
            width - 0.148,
            2.25 - s,
            0.031,
            (i + u) % 3 < 1 ? 'glass:#53606a' : 'glass:#374851'
          )
          for (let j = 1; j < n; j++) k.box(x + width * (j / n - 0.5), y, 0.091, 0.067, 2.35 - s, 0.075, frame)
          if (!high) k.box(x, 1.981, 0.095, width - 0.078, 0.063, 0.095, frame)
          k.box(x, s - 0.037, 0.09, width + 0.139, 0.096, 0.22, 'stone:#d1c4b1')
          k.box(x, 2.451, 0.077, width + 0.18, 0.123, 0.204, 'metal:#777365')
        }
      })
    )
    return true
  },
} satisfies BuildingDetail
