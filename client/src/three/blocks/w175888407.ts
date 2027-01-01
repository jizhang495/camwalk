import type { Kit } from '../kit'
import { curtains, glass, openWall, plane, quad, upright } from '../regional/clareHallParts'
import { coat } from '../regional/homeFinish'
import { surveyFrame, type Wall } from '../regional/surveyFrame'
import { climber, hole, type Hole } from '../regional/wychfieldParts'
import { bistro } from './displayJoinery'
import type { BuildingDetail } from './types'

// Cheffins, 2026. Front, rear, aerial and floor plans in the sale particulars.
// https://www.cheffins.co.uk/residential/property/5-bed-barton-road-cambridge-cb3-34934890
// The front wing follows the surveyed garage. Its broad roof comes down to
// one storey at the road, with the garage door facing the drive on the west.
const stock = coat('gault:#dbbf98:#d1b996:0.34')
const frame = '#eeeae2',
  lead = 'metal:#676764',
  tile = 'agedClay:#695b4c'
const eaves = 5.51,
  ridge = 8.04,
  wing = 4.81,
  front = 5.77,
  end = 8.23,
  back = 14.82

function light(k: Kit, h: Hole, lights: number, drawn = 0) {
  glass(k, h, -0.127, { lights, frame, tint: 'plateGlass:#94a1a6' })
  k.box((h.l + h.r) / 2, h.y - 0.039, 0.01, h.r - h.l + 0.096, 0.078, 0.18, 'stone:#c0b29e')
  if (drawn) {
    curtains(k, h, drawn)
    quad(k, h.l, h.r, h.y, h.Y, -0.3, '#272622')
  }
}

function downpipe(k: Kit, x: number, y: number) {
  k.cyl(x, (y + 5.36) / 2, 0.124, 0.052, 0.052, 5.36 - y, frame, 8)
  for (const h of [1.07, 3.34, 4.71]) if (h > y) k.box(x, h, 0.091, 0.139, 0.036, 0.19, '#c5c2b7')
}

function entrance(k: Kit, wall: Wall) {
  wall([0, 0], [wing, 0], (w, base) => openWall(k, w, base, 3.24, [], stock.tint, [], 0.14, stock.gain))
  wall([wing, 0], [wing, front], (w, base) => {
    const door = hole(-1.362, 2.57, 0.015, 2.14)
    const side = hole(0.767, 0.56, 1.4, 0.61)
    openWall(k, w, base, 3.24, [door, side], stock.tint, [], 0.14, stock.gain)
    upright(
      k,
      [
        [-w / 2, 3.24],
        [2.38 - w / 2, 3.24],
        [2.38 - w / 2, eaves],
      ],
      stock.tint,
      0,
      stock.gain
    )
    quad(k, door.l, door.r, door.y, door.Y, -0.131, '#d7d9d5')
    for (let i = 0; i <= 18; i++) {
      const x = door.l + (i * (door.r - door.l)) / 18
      k.box(x, 1.08, -0.108, 0.012, 2.12, 0.023, '#b8bcb7')
    }
    k.box(-1.362, 2.21, -0.025, 2.67, 0.11, 0.13, frame)
    light(k, side, 1, 0.3)
    k.box(0.08, 2.82, 0.095, 0.195, 0.16, 0.191, lead, 0.21)
    k.box(0.08, 2.82, 0.19, 0.148, 0.103, 0.025, '#b3baba', 0.21)
    k.box(2.54, 1.31, 0.027, 0.068, 0.125, 0.056, lead)
  })
  wall(
    [wing, 2.38],
    [wing, front],
    (w, base) => {
      const corner = hole(w / 2 - 0.419, 0.67, 3.99, 1.29)
      openWall(k, w, base, eaves, [corner], stock.tint, [], 0.14, stock.gain)
      light(k, corner, 1, 0.09)
    },
    3.24
  )
  wall([wing, front], [end, front], (w, base) => {
    const door = hole(-1.065, 1.005, 0.132, 2.157)
    const windows = [
      hole(0.03, 0.449, 1.39, 0.61),
      hole(0.623, 0.449, 1.39, 0.61),
      hole(-1.178, 0.94, 3.99, 1.29),
    ]
    openWall(k, w, base, eaves, [door, ...windows], stock.tint, [], 0.14, stock.gain)
    windows.forEach((h, i) => light(k, h, i === 2 ? 2 : 1, i === 2 ? 0.52 : 0.96))
    quad(k, door.l, door.r, door.y, door.Y, -0.114, '#30382c')
    k.box(-1.065, 1.216, -0.096, 0.87, 2.027, 0.047, '#3e4e38')
    k.box(-1.065, 0.79, -0.052, 0.65, 1.02, 0.047, '#394732')
    k.box(-0.799, 1.119, -0.047, 0.142, 0.05, 0.086, 'metal:#b2924d')
    k.box(-0.914, 2.423, 0.57, 1.596, 0.118, 1.18, lead)
    k.box(-1.065, 0.06, 0.103, 1.156, 0.164, 0.438, 'stone:#bca990')
    downpipe(k, 1.096, base)
    k.box(1.48, 5.055, 0.072, 0.189, 0.213, 0.14, '#d2a032')
    k.box(1.48, 5.058, 0.153, 0.119, 0.094, 0.029, '#4d647e')
  })
}

// The kitchen door and both lower windows on the east elevation are also
// described in §§8.25–27 of the planning report for the adjacent plot.
// https://democracy.cambridge.gov.uk/documents/s37355/160837FUL%20-%2095%20Barton%20Road.pdf
function returns(k: Kit, wall: Wall) {
  wall([0, 2.38], [0, 0], (w, base) =>
    openWall(k, w, base, 3.24, [], stock.tint, [[-w / 2, eaves]], 0.14, stock.gain)
  )
  wall([0, back], [0, 2.38], (w, base) => {
    const lights = [
      hole(-1.36, 1.33, 3.99, 1.29),
      hole(1.75, 1.36, 3.99, 1.29),
      hole(0.24, 1.18, 1.01, 1.18),
      hole(2.94, 1.23, 1.01, 1.18),
      hole(1.58, 0.86, 0.15, 2.04),
    ]
    openWall(k, w, base, eaves, lights, stock.tint, [], 0.14, stock.gain)
    lights.forEach((h, i) => light(k, h, i === 4 ? 1 : 2, i === 1 ? 0.35 : 0.76))
    downpipe(k, 4.33, base)
  })
  wall([end, front], [end, back], (w, base) => {
    const windows = [
      hole(-3.26, 1.53, 4.05, 1.24),
      hole(-0.095, 0.59, 4.05, 1.24),
      hole(2.66, 0.55, 4.05, 1.24),
    ]
    openWall(k, w, base, eaves, windows, stock.tint, [], 0.14, stock.gain)
    windows.forEach((h, i) => light(k, h, i ? 1 : 3, i ? 0.91 : 0.36))
    k.box(-3.26, 4.825, -0.095, 0.5, 0.056, 0.048, frame)
    downpipe(k, 1.69, 2.87)
  })

  // West study and utility room. The short tiled slope over the near
  // part continues behind it over the utility room. Its outer edge is flat.
  const outer = 10.13,
    seam = 9.81,
    foot = 2.81
  wall([end, front], [outer, front], (w, base) => {
    const h = hole(-0.373, 0.76, 0.96, 1.16)
    openWall(k, w, base, foot, [h], stock.tint, [[-w / 2, 3.86]], 0.14, stock.gain)
    light(k, h, 1, 0.36)
    climber(k, [0.51, 0.84], [0.16, 2.56], {
      seed: 97,
      thick: 0.138,
      rooted: true,
      leaves: 5,
      size: 0.32,
      tints: ['#587139', '#688044', '#7f8b47'],
    })
  })
  wall([outer, front], [outer, back], (w, base) => {
    const windows = [hole(-0.78, 1.67, 0.96, 1.16), hole(2.94, 0.83, 1.01, 1.11)]
    openWall(k, w, base, foot, windows, stock.tint, [], 0.14, stock.gain)
    windows.forEach((h, i) => light(k, h, i ? 1 : 3, i ? 0.83 : 0.21))
  })
  const turn = 9.65
  wall([outer, back], [end, back], (w, base) => {
    const h = hole(0.063, 0.686, 0.953, 1.265)
    openWall(k, w, base, foot, [h], stock.tint, [], 0.14, stock.gain)
    light(k, h, 1, 0.179)
    upright(
      k,
      [
        [-w / 2 + outer - turn, foot],
        [w / 2, foot],
        [w / 2, 3.9],
      ],
      stock.tint,
      0,
      stock.gain
    )
  })
  wall([outer, seam], [end, seam], (w) =>
    upright(
      k,
      [
        [-w / 2, foot],
        [w / 2, foot],
        [w / 2, 3.86],
      ],
      stock.tint,
      0,
      stock.gain
    )
  )
  plane(
    k,
    [
      [outer + 0.12, front - 0.11, 2.79],
      [outer + 0.12, seam, 2.79],
      [end, seam, 3.93],
      [end, front - 0.11, 3.93],
    ],
    tile
  )
  plane(
    k,
    [
      [turn, seam, 2.82],
      [turn, back + 0.1, 2.82],
      [end, back + 0.1, 3.93],
      [end, seam, 3.93],
    ],
    tile
  )
  k.box((turn + outer) / 2, 2.769, -(seam + back) / 2, outer - turn + 0.08, 0.143, back - seam + 0.16, lead)
  k.box(outer + 0.076, 2.774, -(front + back) / 2, 0.135, 0.177, back - front + 0.18, lead)
  k.box(end + 0.063, 3.917, -(front + back) / 2, 0.121, 0.123, back - front + 0.07, lead)
}

function gardenRoom(k: Kit, wall: Wall) {
  // The garden room on the estate plan projects beyond the mapped house.
  // The same outline is solid in the Barton Road place plan.
  const u = -2.04,
    start = 11.6,
    d = 16.9
  for (const x of [0, u]) {
    const a = x === 0 ? back : d,
      b = x === 0 ? d : start
    wall([x, a], [x, b], (w, base) => {
      const h = hole(0, w - 0.57, 0.654, 1.593)
      openWall(k, w, base, 2.67, [h], stock.tint, [], 0.14, stock.gain)
      light(k, h, x === 0 ? 2 : 5, 0.2)
    })
  }
  wall([u, start], [0, start], (w, base) => openWall(k, w, base, 2.67, [], stock.tint, [], 0.14, stock.gain))
  wall([0, d], [u, d], (w, base) => {
    const h = hole(0, 1.62, 0.62, 1.67)
    openWall(k, w, base, 2.67, [h], stock.tint, [], 0.14, stock.gain)
    light(k, h, 3, 0.22)
  })
  k.box(u / 2, 2.67, -(start + d) / 2, -u + 0.16, 0.141, d - start + 0.18, lead)
}

// The rear French doors look into the continuous sitting and dining room.
// The sales photographs show the round table and flowers at the east end,
// and the dining table by a small tiled fireplace at the other.
function dining(k: Kit) {
  const oak = '#7d583e',
    dark = '#533b2d'
  const plaster = '#ebdfcf'
  k.box(0, -0.02, -2.06, 7.82, 0.04, 4.12, 'wood:#9a6c43')
  k.box(0, 2.59, -2.06, 7.82, 0.04, 4.12, '#ece8df')
  k.box(0, 1.285, -4.104, 7.82, 2.57, 0.04, plaster)
  for (const s of [-1, 1]) k.box(s * 3.89, 1.285, -2.06, 0.04, 2.57, 4.12, plaster)
  // The room steps round the kitchen, with a single door to the hall.
  k.box(2.61, 1.285, -3.51, 2.56, 2.57, 1.177, plaster)
  k.box(0.69, 1.047, -4.041, 1.02, 2.094, 0.092, '#a2917a')
  k.box(0.69, 1.009, -3.987, 0.91, 2.018, 0.064, '#ddd4c5')
  for (const x of [0.48, 0.9]) {
    k.box(x, 0.489, -3.944, 0.303, 0.715, 0.025, frame)
    k.box(x, 1.465, -3.944, 0.303, 0.876, 0.025, frame)
  }
  k.box(0.329, 1.008, -3.922, 0.12, 0.034, 0.086, 'metal:#987347')
  k.cyl(-1.74, 2.38, -2.22, 0.016, 0.016, 0.39, oak, 6)
  k.cyl(-1.74, 2.097, -2.22, 0.114, 0.19, 0.196, 'light:#f5dfa8', 10)
  k.box(1.91, 0.009, -2.06, 3.8, 0.018, 4.04, '#b9b5a5')
  k.box(-1.74, 0.016, -2.23, 2.68, 0.032, 2.51, '#713c3a')
  k.box(-1.74, 0.034, -2.23, 2.51, 0.015, 2.36, '#b58a68')
  k.box(-1.74, 0.048, -2.23, 2.46, 0.015, 2.31, '#7d403c')
  k.box(-1.74, 0.777, -2.22, 1.11, 0.078, 1.69, oak)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      const z = -2.22 + t * 0.459,
        x = -1.74 + s * 0.76
      k.box(-1.74 + s * 0.43, 0.39, -2.22 + t * 0.716, 0.068, 0.75, 0.068, dark)
      k.box(x, 0.482, z, 0.449, 0.067, 0.452, '#945b42')
      for (const a of [-1, 1]) {
        k.box(x - s * 0.167, 0.255, z + a * 0.176, 0.041, 0.403, 0.041, dark)
        k.box(x + s * 0.185, 0.503, z + a * 0.176, 0.041, 0.893, 0.041, dark)
      }
      for (const y of [0.738, 0.905]) k.box(x + s * 0.185, y, z, 0.043, 0.065, 0.385, oak)
    }
  }
  k.box(-3.671, 0.587, -2.12, 0.403, 1.17, 1.38, '#e1d2bc')
  k.box(-3.45, 0.441, -2.12, 0.061, 0.82, 1.01, '#372a27')
  k.box(-3.625, 1.187, -2.12, 0.49, 0.085, 1.55, frame)
  k.box(-3.715, 1.751, -2.12, 0.321, 1.065, 0.99, dark)
  k.box(-3.545, 1.75, -2.12, 0.032, 0.93, 0.853, '#7e8884')
  k.at(1.83, 0.015, -1.92, -0.26, () => bistro(k, oak, '#b3967e'))
  k.cyl(1.83, 0.911, -1.92, 0.089, 0.114, 0.297, '#829583', 9)
  for (let i = 0; i < 7; i++) {
    const a = i * 0.893
    k.box(
      1.83 + Math.sin(a) * 0.123,
      1.17 + Math.cos(a) * 0.054,
      -1.92 + Math.cos(a) * 0.107,
      0.11,
      0.15,
      0.113,
      '#d4a549'
    )
  }
  for (const x of [-1.26, -0.62]) {
    k.box(x, 1.57, -4.057, 0.49, 0.71, 0.049, dark)
    k.box(x, 1.57, -4.017, 0.414, 0.634, 0.043, '#a19783')
    k.box(x, 1.432, -3.981, 0.393, 0.257, 0.041, '#7e805a')
  }
}

function garden(k: Kit, wall: Wall) {
  wall([end, back], [0, back], (w, base) => {
    const windows = [-2.79, 0, 2.79].map((x) => hole(x, 1.047, 3.962, 1.343))
    const doors = [
      hole(-2.79, 1.019, 0.738, 1.456),
      hole(0, 1.82, 0.142, 2.052),
      hole(2.79, 1.019, 0.738, 1.456),
    ]
    openWall(k, w, base, eaves, [...windows, ...doors], stock.tint, [], 0.14, stock.gain)
    windows.forEach((h, i) => light(k, h, 2, i ? 0.61 : 0.14))
    doors.forEach((h, i) => {
      light(k, h, i === 1 ? 4 : 2)
      curtains(k, h, 0.13, ['#b89861', '#a57f4c'])
    })
    k.at(0, 0.141, -0.134, 0, () => dining(k))
    for (const x of [-3.831, -1.604, 1.513, 3.843]) {
      for (let i = -2; i <= 2; i++) k.box(x + 0.103 * i, 1.472, 0.056, 0.024, 2.803, 0.036, '#907458')
      for (let i = 0; i < 13; i++) k.box(x, 0.182 + 0.209 * i, 0.074, 0.49, 0.024, 0.024, '#847256')
    }
    k.box(0, 2.833, 0.157, 7.96, 0.104, 0.162, '#81664a')
    const tints = ['#616f35', '#777834', '#63863d']
    climber(k, [-3.91, 3.79], [2.16, 3.93], { seed: 175888407, thick: 0.34, leaves: 8, size: 0.63, tints })
    for (const x of [-1.604, 1.513])
      climber(k, [x - 0.33, x + 0.33], [0.19, 2.91], {
        seed: x,
        thick: 0.17,
        rooted: true,
        leaves: 6,
        size: 0.48,
        tints,
      })
  })
}

// Two hips intersect above the inside corner of the porch. The main one
// ends at a short flat crown, visible in the view from above the garden.
function hips(k: Kit, wall: Wall) {
  const l = -0.2,
    r = end + 0.2,
    a = front - 0.2,
    b = back + 0.2,
    h = 5.37
  const L = 2.6,
    R = end - L,
    A = a + 2.8,
    B = b - 2.8
  const c = wing / 2,
    start = 2.18,
    tip = start + c - l,
    valley = a + c - l,
    y = h + ((ridge - h) * (c - l)) / 2.8
  plane(
    k,
    [
      [l, b, h],
      [l, a, h],
      [L, A, ridge],
      [L, B, ridge],
    ],
    tile
  )
  plane(
    k,
    [
      [wing + 0.2, a, h],
      [r, a, h],
      [R, A, ridge],
      [L, A, ridge],
      [c, valley, y],
    ],
    tile
  )
  plane(
    k,
    [
      [r, a, h],
      [r, b, h],
      [R, B, ridge],
      [R, A, ridge],
    ],
    tile
  )
  plane(
    k,
    [
      [r, b, h],
      [l, b, h],
      [L, B, ridge],
      [R, B, ridge],
    ],
    tile
  )
  k.box(end / 2, ridge, -(A + B) / 2, R - L, 0.075, B - A, lead)
  plane(
    k,
    [
      [l, -0.2, 3.1],
      [wing + 0.2, -0.2, 3.1],
      [wing + 0.2, start, h],
      [c, tip, y],
      [l, start, h],
    ],
    tile
  )
  plane(
    k,
    [
      [l, a, h],
      [l, start, h],
      [c, tip, y],
      [c, valley, y],
    ],
    tile
  )
  plane(
    k,
    [
      [wing + 0.2, start, h],
      [wing + 0.2, a, h],
      [c, valley, y],
      [c, tip, y],
    ],
    tile
  )
  k.box(c, y, -(tip + valley) / 2, 0.113, 0.106, valley - tip, '#766451')
  for (const x of [-0.094, wing + 0.094])
    k.box(x, 4.171, -0.99, 0.234, 0.143, 3.313, '#76593f', Math.atan2(2.27, 2.38))
  k.box(c, 3.036, 0.13, wing + 0.4, 0.135, 0.24, frame)
  k.box(-0.092, 5.31, -(b + start) / 2, 0.24, 0.122, b - start, frame)
  k.box(wing + 0.09, 5.31, -(a + start) / 2, 0.24, 0.122, a - start, frame)
  k.box((wing + end) / 2, 5.31, -a, end - wing + 0.4, 0.122, 0.224, frame)
  k.box(end + 0.09, 5.31, -(a + b) / 2, 0.24, 0.122, b - a, frame)
  k.box(end / 2, 5.31, -b, end + 0.34, 0.122, 0.224, frame)

  for (const x of [0.263, end - 0.263]) {
    const l = x - 0.207,
      r = x + 0.207,
      a = 11.68,
      b = 12.3
    const stack = (w: number, base: number) => openWall(k, w, base, 7.99, [], stock.tint, [], 0.14, stock.gain)
    wall([l, a], [r, a], stack, 5.43)
    wall([r, a], [r, b], stack, 5.43)
    wall([r, b], [l, b], stack, 5.43)
    wall([l, b], [l, a], stack, 5.43)
    k.box(x, 7.988, -11.99, 0.477, 0.089, 0.691, 'stone:#ac9b82')
  }
}

export default {
  id: 'w175888407',
  name: '97 Barton Road',
  view: [-1374.693, 651.018, -1366.826, 668.067, 3.08],
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 6) return false
    surveyFrame(k, site, 1, (wall) => {
      entrance(k, wall)
      returns(k, wall)
      garden(k, wall)
      gardenRoom(k, wall)
      hips(k, wall)
    })
    return true
  },
} satisfies BuildingDetail
