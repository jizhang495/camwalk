import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { face, masonry, slope, strip } from '../regional/barnabasChurch'
import { fill, lining, outline, type Arch } from '../regional/mawsonWestParts'
import { threshold, type P3 } from '../regional/placeParts'
import { yawOf } from '../streetPlan'
import { westBoard, wilkinSign } from './salisburySigns'
import { bar, cornerRoom, glass as clear, hearth, pendant, roundTable, settle } from './petersfieldBars'
import type { BuildingDetail } from './types'

// The Salisbury Arms, 76 Tenison Road, a corner public house of the 1880s with
// a long low range on Wilkin Street. The pub trades under this name in 2026.
// https://www.salisburyarmscambridge.co.uk/
// Blue walls, dormers and west gable, 28 May 2024:
// https://www.geograph.org.uk/photo/7784268
// White front, bay and doors, 2015 and 2018, and the wide gable in 2008:
// https://www.geograph.org.uk/photo/4904886
// https://www.geograph.org.uk/photo/5885003
// https://www.geograph.org.uk/photo/829613
// https://www.geograph.org.uk/photo/7873405 (July 2023, before the blue paint)
//
// Measured: eaves, both ridges, the flat top of the gable and the low west end
// from the Environment Agency 1 m height survey of 11 December 2019.
// Estimated: openings of the Wilkin Street range on the ground floor, all sizes
// scaled from oblique photographs, the colour of the Tenison Road front since
// 2024, and the plain back.
const blue = 'paintedStock:#4982ac',
  wilkin = 'paintedStock:#408ab5',
  hood = '#377aa1',
  white = 'paintedStock:#efede6',
  gault = 'stock:#cfcbb7',
  slate = 'slate:#aeabae',
  trim = '#e9e7df',
  navy = '#1f3d5c',
  red = '#8a3f3d',
  black = '#22252a',
  gold = '#e7c87a'
const long = 27,
  deep = 6.2,
  house = 9.1,
  foot = -0.5,
  eaves = 5.5,
  ridge = 7.15,
  split = 3.25
const slant = (ridge - eaves) / (deep / 2)

/** An opening with a flat head where `rise` is 0. */
const ring = (o: Arch): Vec2[] =>
  o.rise
    ? outline(o)
    : [
        [o.x - o.w / 2, o.sill],
        [o.x + o.w / 2, o.sill],
        [o.x + o.w / 2, o.spring],
        [o.x - o.w / 2, o.spring],
      ]
const flat = (x: number, sill: number, w: number, h: number): Arch => ({
  x,
  sill,
  spring: sill + h,
  w,
  rise: 0,
})

/** Recess, sash and painted surround of one window. */
function sash(k: Kit, o: Arch, paint: string, wall: string, surround = '', back = -0.13) {
  const { x, sill, spring, w, rise } = o,
    top = spring + rise,
    pane = sill < 3 ? clear : 'glass:#46525a'
  if (rise) {
    lining(k, o, o, 0, back, wall)
    fill(k, o, back, pane)
  } else {
    k.box(x, (sill + spring) / 2, back - 0.01, w, spring - sill, 0.02, pane)
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 + 0.01), (sill + spring) / 2, back / 2, 0.02, spring - sill, -back, wall)
    k.box(x, spring + 0.01, back / 2, w, 0.02, -back, wall)
  }
  const z = back + 0.025,
    mid = (sill + spring) / 2 + rise * 0.4
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - 0.035), (sill + spring) / 2, z, 0.07, spring - sill, 0.05, paint)
  for (const v of [sill + 0.05, mid]) k.box(x, v, z, w - 0.1, v === mid ? 0.05 : 0.1, 0.05, paint)
  if (rise) strip(k, outline(o).slice(2), 0.045, back, 0.05, paint)
  else k.box(x, spring - 0.035, z, w - 0.1, 0.07, 0.05, paint)
  if (w > 0.9) k.box(x, (sill + top) / 2, z, 0.03, top - sill - 0.1, 0.03, paint)
  k.box(x, sill - 0.05, 0.05, w + 0.24, 0.1, 0.2, surround || paint)
  if (!surround) return
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 + 0.1), (sill + spring) / 2, 0.01, 0.2, spring - sill, 0.05, surround)
  if (rise) strip(k, outline({ ...o, w: w + 0.2, rise: rise + 0.1 }).slice(2), 0.1, 0, 0.04, surround)
  else k.box(x, spring + 0.1, 0.01, w + 0.4, 0.2, 0.05, surround)
}

/** Panelled door with a light over it. */
function door(k: Kit, o: Arch, paint: string, step: number, wall: string) {
  const { x, spring, w, rise } = o,
    back = -0.16
  if (rise) lining(k, o, o, 0, back, wall)
  const head = Math.min(spring, step + 2.05)
  k.box(x, (step + head) / 2, back, w, head - step, 0.05, paint)
  for (const s of [-1, 1])
    for (const [v, h] of [
      [0.5, 0.6],
      [1.35, 0.85],
    ])
      k.box(x + s * w * 0.22, step + v, back + 0.03, w * 0.3, h, 0.02, paint, 0)
  fill(k, { ...o, sill: head }, back, wall === white ? 'glass:#4d5960' : clear)
  k.box(x, head, back + 0.03, w, 0.07, 0.06, paint)
  k.box(x + w * 0.36, step + 1.02, back + 0.05, 0.05, 0.12, 0.05, 'metal:#c9b26a')
  k.box(x, step - 0.1, 0.08, w + 0.24, 0.2, 0.46, 'stone:#bdb5a6')
}

/** Black lantern on a bracket. */
function lantern(k: Kit, x: number, y: number) {
  k.rod(x, y, 0, x, y + 0.1, 0.55, 0.018, black, 5)
  k.rod(x, y - 0.35, 0, x, y + 0.06, 0.4, 0.014, black, 5)
  k.cyl(x, y - 0.22, 0.55, 0.15, 0.09, 0.36, '#cfc8ae', 6)
  k.cyl(x, y + 0.02, 0.55, 0.03, 0.18, 0.14, black, 6)
}

/** Curved black swan neck with a warm reflector in a tapering cage. */
function wilkinLantern(k: Kit, x: number) {
  k.at(x, 2.792, 0, Math.PI / 2, () => {
    const metal = 'enamel:#24262a'
    k.box(-0.044, 0.179, 0, 0.092, 0.39, 0.089, metal)
    const bracket: Vec2[] = [
      [-0.088, 0.215],
      [-0.135, 0.439],
      [-0.26, 0.571],
      [-0.45, 0.628],
      [-0.61, 0.598],
      [-0.74, 0.47],
      [-0.774, 0.252],
    ]
    strip(k, bracket, 0.018, -0.019, 0.038, metal)
    k.cyl(-0.774, 0.193, 0, 0.035, 0.246, 0.187, metal, 6)
    k.cyl(-0.774, 0.083, 0, 0.226, 0.164, 0.051, '#f4cc74', 6)
    k.cyl(-0.774, -0.048, 0, 0.132, 0.057, 0.221, '#dfc991', 6)
    for (const s of [-1, 1]) k.rod(-0.774 + s * 0.209, 0.089, 0, -0.774, -0.283, 0, 0.016, metal, 5)
    k.cyl(-0.774, -0.286, 0, 0.052, 0.029, 0.086, metal, 6)
  })
}

/** Sign seen from both ends of the street. */
function hanging(k: Kit, x: number, y: number) {
  k.rod(x, y + 0.72, 0, x, y + 0.72, 1.2, 0.025, black, 6)
  k.box(x, y, 0.68, 0.06, 1.2, 0.88, navy)
  k.box(x, y + 0.5, 0.68, 0.075, 0.2, 0.92, black)
  for (const s of [-1, 1])
    k.at(x + s * 0.042, y, 0.68, (s * Math.PI) / 2, () => {
      k.sign(0, 0.5, 0, 0.84, 0.17, 'WELLS & CO', black, trim, 0, { border: false, height: 0.6, weight: 600 })
      k.sign(0, -0.1, -0.006, 0.8, 0.26, 'SALISBURY', navy, gold, 0, {
        border: false,
        height: 0.6,
        weight: 700,
      })
      k.sign(0, -0.36, -0.006, 0.8, 0.26, 'ARMS', navy, gold, 0, { border: false, height: 0.6, weight: 700 })
      k.cyl(0, 0.21, 0.004, 0.13, 0.13, 0.012, gold, 8, Math.PI / 2)
    })
}

const gable: Vec2[] = [
  [house, 6.1],
  [6.7, 8.75],
  [4, 8.75],
  [0, 6.2],
]

/** Wide gable of the corner house on Wilkin Street. */
function flank(k: Kit, step: number) {
  const windows: Arch[] = [
    { x: 1.75, sill: 1.05, spring: 2.35, w: 1.25, rise: 0.25 },
    { x: 8.1, sill: 1.05, spring: 2.3, w: 0.95, rise: 0.22 },
    flat(6.75, 1.25, 0.6, 1.1),
    flat(5, 3.7, 0.8, 1.6),
    flat(8.1, 3.75, 0.72, 1.45),
    flat(3.75, 6.55, 0.78, 1.25),
    flat(6.2, 6.5, 0.72, 1.15),
  ]
  const way: Arch = { x: 5.2, sill: foot, spring: 2.35, w: 0.95, rise: 0 }
  masonry(k, [[0, foot], [house, foot], ...gable], [...windows, way].map(ring), blue)
  for (const o of windows) sash(k, o, navy, blue, blue)
  door(k, way, navy, step, blue)
  for (const s of [-1, 1]) k.box(5.2 + s * 0.58, 1.15, 0.02, 0.2, 2.5, 0.07, blue)
  k.box(5.2, 2.48, 0.03, 1.36, 0.24, 0.09, blue)
  k.sign(2.2, 5.15, 0.02, 3.7, 0.72, 'THE SALISBURY ARMS', 'transparent', '#f0ede3', 0, {
    border: false,
    height: 0.62,
    weight: 800,
  })
  // Coping of the clipped gable, and the pipe down its middle.
  strip(k, gable, 0.07, -0.06, 0.12, trim)
  k.cyl(5.75, 5.8, 0.08, 0.05, 0.05, 5.8, blue, 7)
  wilkinLantern(k, 4.4)
}

/** The range beside it: white above, blue below, with dormers through the eaves. */
const dormers = [11.5, 15.4, 19.3, 23.2]
function range(k: Kit, step: (x: number) => number) {
  const half = 0.68,
    wall = 6.35,
    peak = 6.98
  const lights = dormers.map((x) => flat(x, 4.589, 0.874, 1.492))
  masonry(
    k,
    [
      [house, split],
      [long, split],
      [long, eaves],
      ...dormers
        .slice()
        .reverse()
        .flatMap((x): Vec2[] => [
          [x + half, eaves],
          [x + half, wall],
          [x, peak],
          [x - half, wall],
          [x - half, eaves],
        ]),
      [house, eaves],
    ],
    lights.map(ring),
    'paintedStock:#fcfcfb'
  )
  for (const o of lights) {
    // The jambs are shallow enough to see the sashes along the lane.
    sash(k, o, trim, white, '', -0.052)
    for (const s of [-1, 1]) {
      const x = o.x + s * 0.524
      k.box(x, 5.33, 0.027, 0.164, 1.498, 0.077, '#faf9f2')
      k.box(x, 5.999, 0.068, 0.219, 0.103, 0.148, '#f9f8f6')
    }
    k.box(o.x, 6.173, 0.092, 1.306, 0.174, 0.208, '#e1ded7')
    k.box(o.x, 6.311, 0.126, 1.38, 0.102, 0.258, '#faf9f2')
    k.box(o.x, 6.069, 0.123, 1.33, 0.048, 0.231, '#f7f3eb')
    k.box(o.x, 4.51, 0.062, 1.326, 0.114, 0.258, '#f5f2e9')
  }
  const windows = [10.8, 15, 17.6, 22].map((x): Arch => ({ x, sill: 1.1, spring: 2.3, w: 1.15, rise: 0.22 }))
  const doors = [13, 19.8, 24.6].map((x): Arch => ({ x, sill: foot, spring: 2.3, w: 0.98, rise: 0.22 }))
  masonry(
    k,
    [
      [house, foot],
      [long, foot],
      [long, split],
      [house, split],
    ],
    [...windows, ...doors].map(ring),
    wilkin
  )
  for (const o of windows) sash(k, o, navy, wilkin)
  for (const o of doors) door(k, o, navy, step(o.x), wilkin)
  for (const o of [...windows, ...doors]) {
    const arch = { ...o, w: o.w + 0.218, rise: o.rise + 0.103 }
    const low = Math.max(o.sill, 0.193)
    for (const s of [-1, 1])
      k.box(o.x + (s * arch.w) / 2, (low + o.spring) / 2, 0.038, 0.209, o.spring - low, 0.094, hood)
    strip(k, outline(arch).slice(2), 0.107, 0, 0.101, hood)
    const cap = { ...arch, w: arch.w + 0.229, rise: arch.rise + 0.123 }
    strip(k, outline(cap).slice(2), 0.042, 0.016, 0.124, hood)
  }
  k.box((house + long) / 2, split, 0.02, long - house, 0.12, 0.07, white)
  for (const x of dormers) {
    const at = (y: number) => -(y - eaves) / slant
    for (const s of [-1, 1]) {
      const u = x + s * half,
        out = x + s * (half + 0.13),
        low = wall - 0.13 * ((peak - wall) / half)
      // Cheeks in the slate of the roof.
      const cheek: [number, number, number][] = [
        [u, eaves, 0],
        [u, wall, 0],
        [u, wall, at(wall)],
      ]
      if (s < 0) cheek.reverse()
      k.tri(cheek[0], cheek[2], cheek[1], slate, [
        [0, 0],
        [1.6, 0.9],
        [0, 0.9],
      ])
      slope(
        k,
        [
          [out, low + 0.03, 0.13],
          [out, low + 0.03, at(low)],
          [x, peak + 0.04, at(peak) - 0.05],
          [x, peak + 0.04, 0.13],
        ],
        slate
      )
      strip(
        k,
        [
          [out, low],
          [x, peak],
        ],
        0.055,
        0.02,
        0.1,
        black
      )
    }
  }
  // Gutters stop at each dormer.
  const stops = [house, ...dormers.flatMap((x) => [x - half, x + half]), long]
  for (let i = 0; i < stops.length; i += 2) {
    const x = (stops[i] + stops[i + 1]) / 2,
      w = stops[i + 1] - stops[i]
    k.box(x, eaves - 0.05, 0.12, w, 0.1, 0.13, black)
    k.box(x, eaves - 0.15, 0.056, w, 0.103, 0.132, '#f6f5f0')
  }
  // The downpipe at the kitchen corner changes colour at the paint line.
  const pipe = long - 0.052
  k.cyl(pipe, (split + eaves) / 2, 0.101, 0.044, 0.044, eaves - split, trim, 7)
  k.cyl(pipe, (split - 0.18) / 2, 0.101, 0.044, 0.044, split + 0.18, hood, 7)
  for (const y of [1.29, 3.19]) k.box(pipe, y, 0.072, 0.127, 0.052, 0.163, navy)
  wilkinLantern(k, 19.8)
  wilkinSign(k)
}

/** Single panes with drawn curtains, above individual dark projecting sills. */
function kitchenLight(k: Kit, { x, sill, spring, w }: Arch, glass: string) {
  const y = (sill + spring) / 2,
    h = spring - sill
  // Fold the tint behind a continuous plane of reflective glass.
  const z = -0.076
  for (let i = 0; i < 12; i++) {
    const a = x - w / 2 + (w * i) / 12,
      b = a + w / 12
    const left = i % 2 ? 0.54 : 1,
      right = i % 2 ? 1 : 0.54
    k.tri([a, sill, z], [b, sill, z], [b, spring, z], glass, undefined, [left, right, right])
    k.tri([a, sill, z], [b, spring, z], [a, spring, z], glass, undefined, [left, right, left])
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.037), y, -0.019, 0.134, h, 0.127, hood)
    k.box(x, y + s * (h / 2 + 0.035), -0.021, w + 0.208, 0.129, 0.124, hood)
  }
  k.box(x, sill - 0.084, 0.078, w + 0.245, 0.091, 0.194, navy)
  k.box(x, sill - 0.025, 0.041, w + 0.199, 0.036, 0.243, '#87b0c6')
}

// Low roof beyond the west gable. The 2019 returns level out around
// 3.6–3.7 m before dropping at the gate. The two pitches and eight
// exposed courses are estimates. Keep the gate ironwork clear below.
function kitchen(k: Kit) {
  const end = 30.4,
    drip = end + 0.15,
    change = 29.05
  const fall = (3.63 - 2.95) / (drip - change)
  const level = (x: number) => 2.95 + (drip - x) * fall
  const parapet = 2.323,
    shoulder = drip - long - (split - 2.95) / fall
  face(k, [long, 0], [end, 0], (w) => {
    const small = [1.126, 2.539].map((x) => flat(x, 1.221, 0.988, 0.798))
    masonry(
      k,
      [
        [0, foot],
        [w, foot],
        [w, level(end)],
        [shoulder, split],
        [0, split],
      ],
      small.map(ring),
      'paintedStock:#66a7cc'
    )
    // The white band rises to a short parapet, then dies into the verge.
    k.box(parapet / 2, (split + 3.95) / 2, -0.074, parapet, 3.95 - split, 0.148, white)
    k.box(parapet / 2, 3.974, -0.061, parapet + 0.035, 0.067, 0.233, trim)
    const top = level(long + parapet)
    k.tri([parapet, split, 0], [shoulder, split, 0], [parapet, top, 0], white)
    strip(
      k,
      [
        [parapet, top],
        [w - 0.026, level(end - 0.026)],
      ],
      0.057,
      -0.085,
      0.129,
      hood
    )
    kitchenLight(k, small[0], 'glass:#d6cbb5')
    kitchenLight(k, small[1], 'glass:#afa898')
  })
  face(k, [end, 0], [end, -5.8], (w) =>
    k.box(w / 2 + 0.005, (level(end) + foot) / 2, -0.1, w - 0.01, level(end) - foot, 0.2, gault)
  )
  const front = -0.014,
    rear = -5.9,
    width = front - rear
  slope(
    k,
    [
      [change, 3.63, front],
      [change, 3.63, rear],
      [long, 3.74, rear],
      [long, 3.74, front],
    ],
    'slate:#99979b'
  )
  k.box(long + 0.043, 3.777, -2.977, 0.089, 0.091, 5.83, 'metal:#858786')
  // Continuous metre UVs up the pitch. Each slate lip shades the head below it.
  const run = (drip - change) / 8,
    gauge = Math.hypot(run, run * fall)
  for (let i = 0; i < 8; i++) {
    const x = drip - i * run,
      y = level(x)
    const a: P3 = [x, y + 0.014, front],
      b: P3 = [x, y + 0.014, rear]
    const c: P3 = [x - run, level(x - run), rear],
      d: P3 = [x - run, level(x - run), front]
    const lo = gauge * i,
      hi = lo + gauge
    const tint = 'slate:#84848b'
    k.tri(a, b, c, tint, [
      [0, lo],
      [width, lo],
      [width, hi],
    ])
    k.tri(a, c, d, tint, [
      [0, lo],
      [width, hi],
      [0, hi],
    ])
    k.tri([x, y, front], [x, y, rear], b, black)
    k.tri([x, y, front], b, a, black)
  }
  k.box(end + 0.075, 2.914, -2.955, 0.149, 0.085, 5.873, black)
}

/** Canted bay through both floors on Tenison Road, with the pub doors in it. */
function bay(k: Kit, step: number) {
  const plan: Vec2[] = [
    [1.85, 0],
    [2.5, 0.6],
    [4.2, 0.6],
    [4.85, 0],
  ]
  for (let i = 0; i < 3; i++)
    face(k, plan[i], plan[i + 1], (w) => {
      const x = w / 2,
        middle = i === 1
      const high = flat(x, 3.95, middle ? 1.05 : 0.56, 1.75),
        low = middle ? flat(x, foot, 1.25, 2.75 - foot) : flat(x, 0.75, 0.56, 1.95)
      masonry(
        k,
        [
          [0, foot],
          [w, foot],
          [w, 6.3],
          [0, 6.3],
        ],
        [ring(high), ring(low)],
        white
      )
      sash(k, high, trim, white)
      if (!middle) sash(k, low, trim, white)
      else {
        const z = -0.14
        for (const s of [-1, 1]) {
          const leaf = x + s * 0.31
          k.box(leaf, step + 0.4475, z, 0.62, 0.895, 0.05, red)
          k.box(leaf, step + 2.0225, z, 0.62, 0.155, 0.05, red)
          for (const edge of [-1, 1]) k.box(leaf + edge * 0.25, step + 1.42, z, 0.12, 1.05, 0.05, red)
          k.box(leaf, step + 1.42, z + 0.012, 0.38, 1.05, 0.009, clear)
          k.box(x + s * 0.63, (2.75 + foot) / 2, z / 2, 0.02, 2.75 - foot, -z, white)
        }
        k.box(x, (step + 2.1 + 2.75) / 2, z, 1.25, 0.65 - step, 0.01, clear)
        k.box(x, step + 2.13, z + 0.03, 1.25, 0.08, 0.06, red)
        k.box(x, step - 0.1, 0.1, 1.5, 0.2, 0.5, 'stone:#bdb5a6')
      }
      // Panels between the floors under a moulded sill.
      k.box(x, 3.4, 0.015, w * 0.66, 0.34, 0.04, white)
      k.box(x, 3.02, 0.05, w + 0.06, 0.14, 0.16, white)
      k.box(x, 6.12, 0.05, w + 0.06, 0.1, 0.14, white)
      k.box(x, 6.34, 0.07, w + 0.1, 0.16, 0.2, white)
    })
  slope(
    k,
    [
      [1.85, 6.4, 0],
      [2.5, 6.4, 0.6],
      [4.2, 6.4, 0.6],
      [4.85, 6.4, 0],
    ],
    'metal:#8d9296'
  )
}

function front(k: Kit, step: number) {
  const way: Arch = { x: 0.8, sill: foot, spring: 2.1, w: 0.92, rise: 0.46 }
  masonry(
    k,
    [
      [0, foot],
      [deep, foot],
      [deep, 6.2],
      [0, 6.2],
    ],
    // The canted bay opens into the bar below its inter-storey panels.
    [ring(way), ring(flat(3.35, 0, 2.98, 2.84))],
    white
  )
  door(k, way, red, step, white)
  strip(k, outline({ ...way, w: 1.14, rise: 0.57 }).slice(1), 0.1, 0, 0.07, white)
  k.box(0.8, 2.72, 0.05, 0.22, 0.3, 0.12, white)
  bay(k, step)
  for (const [a, b] of [
    [0, 0.28],
    [1.32, 1.85],
    [4.85, deep],
  ])
    k.box((a + b) / 2, 0.15, 0.015, b - a, 1, 0.05, black)
  k.box(deep / 2, 5.95, 0.04, deep, 0.12, 0.1, white)
  k.box(deep / 2, 6.14, 0.14, deep + 0.05, 0.1, 0.13, black)
  lantern(k, 5.4, 3)
  hanging(k, 5.5, 4.5)
}

// Public rooms along Wilkin Street. Set the oven into a tiled
// surround in the last bay, inside the gable before the low kitchen.
function saloon(k: Kit) {
  cornerRoom(
    k,
    [
      [0.04, -6.08],
      [0.04, -4.35],
      [-0.56, -3.68],
      [-0.56, -2.02],
      [0.04, -1.35],
      [0.04, -0.04],
      [26.76, -0.04],
      [26.76, -6.08],
    ],
    6,
    2.88,
    '#dcd3bb',
    '#855942'
  )
  k.at(9.93, 0, -5.931, 0, () => bar(k, 5.8, '#364b5b', 9, 'CASK & KEG'))
  k.at(3.14, 0, -5.93, 0, () => settle(k, 3.68, red))
  k.at(5.91, 0, -5.93, 0, () => hearth(k, 2.88, '#a76847'))
  k.at(18.46, 0, -5.93, 0, () => settle(k, 7.26, navy))
  k.at(3.86, 0, -0.29, Math.PI, () => settle(k, 1.38, red))
  for (const [x, z] of [
    [1.58, -1.56],
    [2.21, -4.43],
    [4.33, -4.43],
    [8.02, -1.62],
    [10.78, -1.62],
    [15.2, -4.42],
    [17.72, -4.42],
    [21.55, -4.42],
    [22.59, -1.82],
  ]) {
    k.at(x, 0, z, 0, () => roundTable(k, x < 13 ? red : navy))
    pendant(k, x, z, 2.88, 'metal:#9b6444')
  }
  k.at(25.54, 0, -3.53, -Math.PI / 2, () => {
    k.box(0, 0.51, 0, 2.59, 1.02, 1.52, '#714431')
    k.box(0, 1.069, 0.49, 2.67, 0.098, 2.28, 'stone:#d5c4a8')
    k.cyl(0, 1.54, 0, 0.48, 0.94, 0.85, '#b96648', 12)
    k.cyl(0, 2.42, 0, 0.24, 0.26, 0.92, black, 8)
    k.box(0, 1.38, 0.81, 1.04, 0.51, 0.23, black)
    k.box(0, 1.31, 0.931, 0.89, 0.34, 0.022, 'light:#ef8032')
    for (const x of [-0.37, 0.33]) {
      k.cyl(x, 1.13, 1.27, 0.221, 0.22, 0.023, '#deb578', 10)
      k.cyl(x, 1.145, 1.27, 0.18, 0.18, 0.013, '#cb5836', 10)
    }
  })
}

const model: BuildingDetail = {
  id: 'w134707033',
  name: 'The Salisbury Arms',
  aliases: ['Salisbury Arms', '76 Tenison Road'],
  view: [1238.2, 622.2, 1227.6, 630.6, 4],
  wall: blue,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 4) return false
    const [a, b] = [site.points[1], site.points[2]],
      yaw = yawOf(a, b)
    const side = { a, b, w: long, h: eaves, x: a[0], z: a[1], yaw }
    const step = (x: number) => threshold(k, site, side, x)
    k.at(a[0], 0, a[1], yaw, () => {
      k.at(0, 0.07, 0, 0, () => saloon(k))
      flank(k, step(5.2))
      range(k, step)
      face(k, [0, -deep], [0, 0], () => {
        const [c] = [site.points[0]]
        front(k, threshold(k, site, { a: c, b: a, w: deep, h: 6.2, x: c[0], z: c[1], yaw: yawOf(c, a) }, 3.3))
      })
      // West gable over the low kitchen.
      face(k, [long, 0], [long, -deep], (w) => {
        const small = [1.785, 4.285].map((x) => flat(x, 4.668, 0.412, 0.775))
        masonry(
          k,
          [
            [0, foot],
            [w, foot],
            [w, eaves],
            [w / 2, ridge],
            [0, eaves],
          ],
          small.map(ring),
          blue
        )
        for (const { x, w, sill, spring } of small) {
          const y = (spring + sill) / 2
          k.box(x, y, -0.092, w, spring - sill, 0.033, 'glass:#96948b')
          for (const s of [-1, 1]) {
            k.box(x + (s * w) / 2, y, -0.022, 0.074, 0.868, 0.152, hood)
            k.box(x, y + (s * (spring - sill)) / 2, -0.022, w, 0.063, 0.158, hood)
          }
          k.box(x, sill - 0.056, 0.033, w + 0.128, 0.052, 0.179, navy)
        }
        strip(
          k,
          [
            [0, eaves],
            [w / 2, ridge],
            [w, eaves],
          ],
          0.046,
          0.013,
          0.103,
          '#544b44'
        )
        k.at(w / 2 - 0.053, 0, 0, 0, () => westBoard(k))
      })
      // The low end lies outside the outline of the map. A place keeps feet off it.
      kitchen(k)
      // Back wall, and the part of it above the roof of the next house.
      face(k, [long, -deep], [0, -deep], (w) =>
        masonry(
          k,
          [
            [0, foot],
            [w, foot],
            [w, 6.2],
            [w - 4, 8.75],
            [w - 6.7, 8.75],
            [w - house, 6.1],
            [w - house, eaves],
            [0, eaves],
          ],
          [],
          gault
        )
      )
      const half = -deep / 2
      slope(
        k,
        [
          [house, eaves - 0.1, 0.2],
          [long + 0.1, eaves - 0.1, 0.2],
          [long + 0.1, ridge, half],
          [8.1, ridge, half],
        ],
        slate
      )
      slope(
        k,
        [
          [long + 0.1, eaves - 0.1, -deep - 0.2],
          [8.1, eaves - 0.1, -deep - 0.2],
          [8.1, ridge, half],
          [long + 0.1, ridge, half],
        ],
        slate
      )
      const [n, s] = [-0.02, -deep]
      slope(
        k,
        [
          [-0.2, 6.08, s],
          [-0.2, 6.08, n],
          [4, 8.75, n],
          [4, 8.75, s],
        ],
        slate
      )
      slope(
        k,
        [
          [4, 8.75, s],
          [4, 8.75, n],
          [6.7, 8.75, n],
          [6.7, 8.75, s],
        ],
        'matte:#6d6f6e'
      )
      slope(
        k,
        [
          [house + 0.1, 6, n],
          [house + 0.1, 6, s],
          [6.7, 8.75, s],
          [6.7, 8.75, n],
        ],
        slate
      )
      // Broad stack on the wall to the next house.
      k.box(4.6, 9.1, -deep + 0.35, 1.5, 2, 0.6, gault)
      k.box(4.6, 9.95, -deep + 0.35, 1.62, 0.2, 0.72, gault)
      for (let i = 0; i < 8; i++)
        k.cyl(4.05 + (i % 4) * 0.37, 10.25, -deep + (i < 4 ? 0.2 : 0.5), 0.09, 0.11, 0.42, '#c8b58a', 7)
    })
    return true
  },
}
export default model
