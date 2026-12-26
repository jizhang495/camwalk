import {
  box,
  coat,
  dim,
  hipped,
  lichfieldHouse,
  sheet,
  white,
  type Body,
  type House,
} from '../regional/lichfieldHouses'
import { houses, wing1a } from '../regional/lichfieldHousesPlan'
import { slope } from '../regional/defrevilleParts'

// 1a Lichfield Road, brown-buff brick with two low gables to the street. The rooms on
// the left were added in 2016: a white French window opens on a balcony behind clear
// glass over the porch, and the white front door stands under a clear canopy. From:
// https://www.geograph.org.uk/photo/8002828 (23 March 2025, also shows the number 1A)
// https://www.geograph.org.uk/photo/5130460 (25 September 2016, during the work)
// https://www.geograph.org.uk/photo/6974610 (19 September 2021)
// The map draws the plan before the work, so the left part follows the Environment
// Agency survey of 11 December 2019, which also gives the roofs. Estimates: the west
// and garden sides, the low part in the west, and the depth of the balcony.
const brick = coat('gault:#a5825e'),
  tiles = coat('concrete:#5b4d44'),
  board = '#6b5444',
  steel = 'metal:#c9cccd'
const w = 5.39,
  d = 12.6,
  back = 4.3
const { left, front, porch, low } = wing1a
const edge = 5.02,
  pitch = 0.41,
  main = 0.48,
  over = 0.28,
  wall = edge + pitch * over
const ridge = (half: number) => edge + pitch * (half + over)
const top = edge + main * ((d - back) / 2 + 0.3),
  far = -5.06

/** French window, balcony, porch and the two clear canopies of the left part. */
function entrance(h: House) {
  const { k } = h
  const right = -0.12,
    wide = right - left,
    g = h.ground([-1.4, porch - 0.4]) + 0.06
  h.side([left, porch], [right, porch], {
    top: low,
    lights: [{ at: 1.98, w: 1.42, low: g, top: g + 2.12, open: true, deep: 0.08 }],
    more() {
      frontDoor(h, 1.98, g)
      // Number and bell beside the door.
      k.box(2.98, 1.62, 0.02, 0.2, 0.15, 0.02, '#e9e7df')
      k.box(3.1, 1.8, 0.05, 0.07, 0.17, 0.08, '#2c2d2e')
      canopy(h, 1.85, g + 2.3, 2.3, 0.86)
    },
  })
  h.side([right, porch], [right, front], { top: low })
  h.side([left, front], [left, porch], { top: low })
  // Balcony floor over the porch, with its pale edge.
  k.box((left + right) / 2, low + 0.02, -(porch + front) / 2, wide + 0.06, 0.1, front - porch + 0.06, '#a8a59c')
  k.box((left + right) / 2, low + 0.075, -(porch + front) / 2, wide - 0.06, 0.02, front - porch - 0.04, '#8b8a86')
  const rail = low + 1.08
  const panes: [number, number, number, number][] = [
    [left + 0.04, porch + 0.05, left + wide / 2 - 0.05, porch + 0.05],
    [left + wide / 2 + 0.05, porch + 0.05, right - 0.04, porch + 0.05],
    [left + 0.04, porch + 0.12, left + 0.04, front - 0.04],
    [right - 0.04, porch + 0.12, right - 0.04, front - 0.04],
  ]
  for (const [a, b, c, e] of panes) {
    const long = Math.hypot(c - a, e - b),
      flat = b === e
    k.box((a + c) / 2, low + 0.6, -(b + e) / 2, flat ? long : 0.014, 0.92, flat ? 0.014 : long, 'plateGlass:#cfdcdc')
    // Frosted face, which shows as a paler sheet.
    for (const [x, v] of [
      [a, b],
      [c, e],
    ])
      k.rod(x, low + 0.05, -v, x, rail, -v, 0.022, steel, 8)
  }
  k.rod(left + 0.04, rail, -porch - 0.05, right - 0.04, rail, -porch - 0.05, 0.02, steel, 8)
  // The white pipe at the corner of the wing.
  const x = right + 0.05
  k.rod(x, edge - 0.12, -front + 0.25, x, edge - 0.45, -porch + 0.06, 0.036, white, 8)
  k.rod(x, edge - 0.43, -porch + 0.06, x, h.ground([x, porch - 0.1]), -porch + 0.06, 0.036, white, 8)
}
/** White door with a half-round light, four panels and a dark side light. */
function frontDoor({ k }: House, x: number, low: number) {
  const z = -0.08,
    tall = 2.12
  for (const u of [-0.67, 0.3, 0.67]) k.box(x + u, low + tall / 2, z + 0.045, 0.08, tall, 0.1, white)
  k.box(x, low + tall - 0.04, z + 0.045, 1.26, 0.08, 0.1, white)
  sheet(k, x + 0.33, x + 0.64, low + 0.05, low + tall - 0.08, z + 0.02, 'glass:#39424a')
  const c = x - 0.185,
    front = z + 0.052
  k.box(c, low + 1.02, z + 0.025, 0.9, 2.04, 0.05, '#f2f1ec')
  const shade = '#cfcec8'
  for (const s of [-1, 1])
    for (const [a, b] of [
      [0.16, 0.72],
      [0.92, 1.42],
    ]) {
      const [l, r] = [c + s * 0.21 - 0.14, c + s * 0.21 + 0.14]
      sheet(k, l, r, low + a, low + b, front, shade)
      sheet(k, l + 0.025, r - 0.025, low + a + 0.025, low + b - 0.025, front + 0.003, '#f2f1ec')
    }
  const n = 8,
    foot = low + 1.56
  for (let i = 0; i < n; i++) {
    const p = (r: number, j: number, z: number): [number, number, number] => {
      const t = (j * Math.PI) / n
      return [c + r * Math.cos(t), foot + r * Math.sin(t), z]
    }
    k.tri([c, foot, front], p(0.32, i, front), p(0.32, i + 1, front), shade)
    k.tri([c, foot, front + 0.003], p(0.29, i, front + 0.003), p(0.29, i + 1, front + 0.003), 'glass:#2f3a49')
  }
  for (const t of [0.7, 1.57, 2.44])
    k.box(c + 0.15 * Math.cos(t), foot + 0.15 * Math.sin(t), front + 0.008, 0.28, 0.02, 0.01, '#f2f1ec', 0, 0, t)
  k.box(c, low + 0.82, front + 0.008, 0.26, 0.05, 0.02, '#3b3c3e')
  k.box(c + 0.36, low + 1, front + 0.02, 0.04, 0.24, 0.05, '#3b3c3e')
  k.box(x, low - 0.06, 0.16, 1.6, 0.12, 0.56, '#6e6a66')
}
/** Bent sheet of clear plastic on two brackets. */
function canopy({ k }: House, x: number, y: number, wide: number, out: number) {
  const n = 5,
    at = (i: number): [number, number] => [out * Math.sin((i * Math.PI) / 2 / n), 0.3 * Math.cos((i * Math.PI) / 2 / n)]
  for (let i = 0; i < n; i++) {
    const [[z0, y0], [z1, y1]] = [at(i), at(i + 1)]
    k.box(x, y + (y0 + y1) / 2, (z0 + z1) / 2, wide, 0.012, Math.hypot(z1 - z0, y1 - y0) + 0.01, 'plateGlass:#dbe3e2', Math.atan2(y0 - y1, z1 - z0))
  }
  for (const s of [-1, 0, 1]) {
    const u = x + s * (wide / 2 - 0.06)
    k.rod(u, y + 0.28, 0.01, u, y + 0.02, out - 0.04, 0.016, white, 6)
    k.rod(u, y - 0.2, 0.01, u, y + 0.04, out * 0.7, 0.014, white, 6)
  }
  k.box(x, y + 0.31, 0.02, wide, 0.04, 0.04, white)
  k.box(x, y, out, wide, 0.035, 0.025, '#e6e8e6')
}

function paint(h: House): Body[] {
  const { k } = h
  // The gabled wing with a wide window on each floor.
  h.side([0, 0], [w, 0], {
    top: [
      [0, wall - 0.03],
      [w / 2, ridge(w / 2) - 0.03],
      [w, wall - 0.03],
    ],
    lights: [
      { at: 2.75, w: 2.7, low: 3.42, top: 4.66, lights: 3 },
      { at: 2.75, w: 2.7, low: 0.98, top: 2.22, lights: 3 },
    ],
    more() {
      // Dark awning case over the upper window, alarm box in the gable.
      k.box(2.75, 4.93, 0.07, 3.9, 0.09, 0.13, '#3c3a39')
      k.cyl(w / 2 + 0.1, 5.62, 0.04, 0.12, 0.12, 0.1, '#d9ad3a', 10)
      k.box(1.95, 0.72, 0.03, 1, 0.12, 0.05, '#4b4744')
    },
  })
  const gable = (from: number, to: number, v: number) =>
    h.verge(
      [from, v],
      [to, v],
      [
        [-over, edge],
        [(to - from) / 2, ridge((to - from) / 2)],
        [to - from + over, edge],
      ],
      0.28
    )
  gable(0, w, 0)
  h.side([0, front], [0, 0], {
    top: edge - 0.02,
    more() {
      // Trellis on the side of the wing.
      for (let i = 0; i < 3; i++) k.box(0.45 + i * 0.22, 1.05, 0.03, 0.025, 1.9, 0.02, '#4a3527')
      for (let i = 0; i < 9; i++) k.box(0.67, 0.2 + i * 0.22, 0.045, 0.56, 0.025, 0.02, '#4a3527')
    },
  })
  // Rooms of 2016.
  h.side([left, front], [0, front], {
    top: [
      [0, wall - 0.03],
      [-left / 2, ridge(-left / 2) - 0.03],
      [-left, wall - 0.03],
    ],
    lights: [
      { at: 1.55, w: 1.75, low: low + 0.1, top: 4.92, lights: 2, glazing: 'plain', sill: false },
      { at: 0.4, w: 0.42, low: low + 0.1, top: 4.92, glazing: 'plain', sill: false },
    ],
    more: () => {
      // Clear canopy along the whole width, falling to the front.
      const y = 5.08
      k.box(-left / 2, y, 0.46, -left - 0.1, 0.014, 0.96, 'plateGlass:#dbe3e2', 0.16)
      for (let i = 0; i < 4; i++) {
        const x = 0.15 + (i * (-left - 0.3)) / 3
        k.rod(x, y + 0.06, 0.02, x, y - 0.09, 0.92, 0.016, white, 6)
      }
      k.rod(0.05, y - 0.1, 0.94, -left - 0.05, y - 0.1, 0.94, 0.035, white, 8)
      k.box(-left / 2, y + 0.08, 0.02, -left - 0.1, 0.05, 0.05, white)
    },
  })
  gable(left, 0, front)
  entrance(h)
  h.side([left, back], [left, front], {
    top: edge - 0.02,
    lights: [{ at: 1.4, w: 0.6, low: 3.7, top: 4.7 }],
  })
  // Main range behind, with a hip in the west and a gable in the east.
  const mid = (back + d) / 2
  h.side([w, 0], [w, d], {
    top: [
      [0, edge - 0.02],
      [back - 0.3, edge - 0.02],
      [mid, top - 0.03],
      [d, edge + main * 0.3 - 0.03],
    ],
    lights: [
      { at: 2.2, w: 0.7, low: 3.6, top: 4.6 },
      { at: 8.2, w: 1.1, low: 3.55, top: 4.65, lights: 2 },
      { at: 6.4, w: 0.9, low: 1.1, top: 2.15 },
    ],
  })
  h.verge(
    [w, 0],
    [w, d],
    [
      [back - 0.3, edge],
      [mid, top],
      [d + 0.3, edge],
    ],
    0.27
  )
  h.side([w, d], [left, d], {
    top: edge - 0.02,
    lights: [
      { at: 1.7, w: 1.6, low: 3.55, top: 4.7, lights: 2 },
      { at: 5.2, w: 1.6, low: 3.55, top: 4.7, lights: 2 },
      { at: 2.3, w: 2.6, low: 0.12, top: 2.15, lights: 3, glazing: 'plain' },
      { at: 6.6, w: 1.5, low: 1, top: 2.15, lights: 2 },
    ],
  })
  h.side([left, d], [left, back], { top: edge - 0.02, base: 2.5 })
  lean(h)

  const bodies: Body[] = [
    { ring: box([0, w], [0, 7.3], [0.29, over, 0, over]), pitch: [0, pitch, 0, pitch], edge, over },
    { ring: box([left, 0], [front, 7.3], [0.29, over, 0, over]), pitch: [0, pitch, 0, pitch], edge, over },
    { ring: box([left, w], [back, d], [0.3, 0.28, 0.3, over]), pitch: [main, 0, main, main], edge, over: [0.3, 0, 0.3, over] },
  ]
  hipped(k, bodies, { deep: 0.17, paint: tiles, board, crest: '#594b42', ridge: 0.09 })
  h.pave(
    [
      [far - 0.6, back],
      [far - 0.6, -2.6],
      [2.6, -3.75],
      [2.6, -1],
      [-0.12, -1],
      [-0.12, porch],
      [left, porch],
      [left, back],
    ],
    'asphalt:#9d9992'
  )
  h.pave([[-0.12, 0], [-0.12, -1], [2.6, -1], [2.6, -3.3], [7, -3.4], [7, 0]], 'aggregate:#8c7a62')
  return bodies
}
/** Low rooms along the west side under one slope. */
function lean(h: House) {
  const { k } = h
  const [high, foot] = [3.35, 2.45]
  const at = (u: number) => high + ((foot - high) * (left - u)) / (left - far)
  h.side([far, back], [left, back], {
    top: [
      [0, foot - 0.03],
      [left - far, high - 0.03],
    ],
    lights: [{ at: 0.8, w: 0.9, low: 1, top: 2.1 }],
  })
  h.side([far, d], [far, back], { top: foot - 0.03, lights: [{ at: 3, w: 1.1, low: 1.05, top: 2.1, lights: 2 }] })
  h.side([left, d], [far, d], {
    top: [
      [0, high - 0.03],
      [left - far, foot - 0.03],
    ],
  })
  const u = far - 0.22
  slope(
    k,
    [
      [u, at(u), -back + 0.2],
      [left, high, -back + 0.2],
      [left, high, -d - 0.2],
      [u, at(u), -d - 0.2],
    ],
    tiles
  )
  k.box(u + 0.01, at(u) - 0.09, -(back + d) / 2, 0.03, 0.16, d - back + 0.4, dim(board, 0.95))
  k.rod(u - 0.05, at(u) - 0.03, -back + 0.2, u - 0.05, at(u) - 0.03, -d - 0.2, 0.05, white, 8)
  h.verge([far, back], [left, back], [[-0.22, at(u)], [left - far, high]], 0.2)
  k.box(left - 0.03, high + 0.03, -(back + d) / 2, 0.06, 0.12, d - back, '#6d7276')
}

export default lichfieldHouse(
  houses.oneA,
  '1a Lichfield Road',
  [1966.4, 1638.6, 1970.8, 1624.6, 3.2],
  { wall: brick, frame: white, sill: '#e6e4dc', trim: board, eaves: edge, rise: top - edge, roof: 'concrete:#5b4d44' },
  paint
)
