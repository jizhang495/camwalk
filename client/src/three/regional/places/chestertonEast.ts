import { terrain, type Kit } from '../../kit'
import { rooflight } from '../defrevilleParts'
import type { Place } from '../placePainters'
import {
  along,
  gardenWall,
  glazed,
  gravelUV,
  hedge,
  houseDoor,
  pave,
  pitched,
  sheet,
  shrub,
} from '../placeParts'
import {
  corner,
  end,
  endWall,
  flats,
  footpath,
  garden,
  gate,
  landing,
  lane,
  pair,
  pathRail,
  porchGarden,
  recess,
  steps,
  stump,
} from './plans/chestertonEast'

// East Chesterton from the sale details of 197–223 High Street. Local
// evidence and estimates are in tools/buildings/sites. The roof heights
// come from the EA composite after aligning the rows with the map.
const buff = 'stock:#fff9e0:#b8a88c:0.5'
const band = 'stock:#c0765b:#bcab99:0.46'
const stone = 'stone:#b1a99d'
const enamel = 'enamel:#53353a'
const iron = 'metal:#453639'
const tile = 'concreteTile:#63544a'

function rail(k: Kit, x: number, y: number, z: number, dx: number, dy = 0, dz = 0) {
  for (const lift of [0.227, 0.45, 0.676, 0.911]) {
    k.box(
      x + dx / 2,
      y + dy / 2 + lift,
      z + dz / 2,
      Math.hypot(dx, dy, dz),
      0.049,
      0.037,
      iron,
      0,
      dz ? -Math.PI / 2 : 0,
      Math.atan2(dy, dx || dz)
    )
  }
  for (const t of [0, 1]) k.box(x + dx * t, y + dy * t + 0.451, z + dz * t, 0.054, 0.959, 0.054, iron)
}

function stair(k: Kit) {
  // The two flights turn round the landing on the right. Slender open
  // stringers make the outline of the glazed door visible underneath.
  const mid = 1.417,
    high = 2.74
  for (const [x, y, z, dx, dy] of [
    [3.882, 0.07, 1.568, 1.603, mid - 0.07],
    [4.36, high, 0.558, 1.125, mid - high],
  ]) {
    for (let i = 0; i < 8; i++)
      k.box(x + (dx * (i + 0.5)) / 8, y + (dy * (i + 0.5)) / 8, z, dx / 8 + 0.027, 0.066, 0.902, iron)
    for (const offset of [-0.452, 0.452]) {
      k.box(
        x + dx / 2,
        y + dy / 2 - 0.058,
        z + offset,
        Math.hypot(dx, dy),
        0.173,
        0.057,
        iron,
        0,
        0,
        Math.atan2(dy, dx)
      )
      rail(k, x, y, z + offset, dx, dy)
    }
  }
  k.box(5.949, mid - 0.07, 1.05, 0.949, 0.138, 1.996, iron)
  k.box(3.653, high - 0.071, 0.559, 1.446, 0.142, 1.043, iron)
  for (const x of [2.987, 4.314]) k.box(x, 1.247, 1.014, 0.083, 2.936, 0.083, iron)
  for (const z of [0.119, 2.018]) k.box(6.372, 0.642, z, 0.079, 1.577, 0.079, iron)
  rail(k, 2.973, high, 1.037, 1.401)
  rail(k, 2.973, high, 0.07, 0, 0, 0.967)
  rail(k, 5.468, mid, 2.018, 0.922)
  rail(k, 6.39, mid, 0.109, 0, 0, 1.909)
}

function apartments(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = flats
  const w = 5.947,
    d = 7.806,
    h = 5.234
  k.at(x, 0, z, yaw, () => {
    k.box(w / 2, (h - 0.5) / 2, -d / 2, w, h + 0.5, d, buff)
    k.at(w / 2, 0, -d / 2, Math.PI / 2, () =>
      pitched(k, {
        w: d / 2,
        d: w / 2,
        eaves: h,
        ridge: 6.787,
        wall: buff,
        finish: tile,
        trim: iron,
        over: 0.117,
        verge: 0.06,
      })
    )
    k.box(w / 2, 2.76, 0.011, w, 0.181, 0.029, band)
    for (const rise of [0, 2.683]) {
      glazed(k, 1.771, 1.008 + rise, 1.672, 1.204, { lights: 3, frame: enamel, sill: enamel })
      houseDoor(k, 3.971, 0.095 + rise, enamel, iron)
      for (const u of [-0.156, 0, 0.156]) k.box(3.971 + u, 1.694 + rise, 0.087, 0.021, 0.597, 0.028, enamel)
      for (const y of [1.568, 1.794]) k.box(3.971, y + rise, 0.088, 0.518, 0.023, 0.028, enamel)
      k.box(4.994, 1.036 + rise, 0.067, 0.482, 0.64, 0.134, '#dad6c9')
      k.box(5.109, 1.014 + rise, 0.144, 0.043, 0.094, 0.028, iron)
    }
    k.at(w, 0, 0, Math.PI / 2, () => {
      k.box(d / 2, 2.76, 0.01, d, 0.182, 0.029, band)
      for (const u of [0.141, d - 0.14]) k.cyl(u, 2.46, 0.068, 0.057, 0.057, 5.359, iron, 7)
      for (const u of [1.483, 5.591]) {
        glazed(k, u, 3.73, 1.209, 1.16, { frame: enamel })
        glazed(k, u, 1.102, 1.209, 1.11, { frame: enamel })
      }
    })
    k.at(w, 0, -d, Math.PI, () => {
      for (const u of [1.33, 4.441])
        for (const y of [0.91, 3.65]) glazed(k, u, y, 1.578, 1.264, { frame: enamel })
    })
    stair(k)
  })
}

function forecourt(k: Kit) {
  pave(
    k,
    [
      landing(-2.211, 3.505),
      landing(3.246, 3.505),
      landing(3.246, 0.07),
      landing(4.631, 0.07),
      landing(4.518, 9.166),
      landing(-2.211, 7.944),
    ],
    -0.017,
    stone
  )
  hedge(k, lane, 1.289, 1.036, '#637939')
  hedge(k, [landing(0.616, 0.514), landing(2.523, 0.514)], 1.024, 0.805, '#465233')
  for (const [u, v, h] of [
    [-0.881, 1.568, 2.393],
    [-1.154, 2.637, 1.839],
    [0.817, 1.273, 0.647],
    [2.076, 1.348, 0.53],
  ])
    shrub(k, ...landing(u, v), h, '#536b2d')
}

const white = 'enamel:#ecece3'
const downpipe = 'metal:#343232'
const honey = 'stock:#fff5d6:#c0a987:0.44'
const glass = 'glass:#555d63'

function drain(k: Kit, x: number, h: number) {
  k.cyl(x, h / 2, 0.068, 0.055, 0.055, h, downpipe, 8)
  for (const y of [0.33, 2.466, h - 0.423]) k.cyl(x, y, 0.068, 0.071, 0.071, 0.033, downpipe, 8)
}

function satellite(k: Kit, x: number, y: number, paint: string) {
  k.rod(x - 0.118, y - 0.21, 0, x - 0.068, y - 0.042, 0.209, 0.032, iron)
  k.rod(x - 0.021, y - 0.009, 0.222, x, y, 0.26, 0.302, paint, 14)
  k.rod(x, y - 0.26, 0.312, x + 0.074, y - 0.114, 0.561, 0.016, iron, 5)
  k.rod(x + 0.071, y - 0.116, 0.54, x + 0.104, y - 0.093, 0.6, 0.041, iron, 6)
}

// The front of 203 is flush. At the others the front door is roughly
// 0.73 m back inside a rectangular opening with a narrow light.
function entry(k: Kit, row: number, paint: string, flush: boolean) {
  const u = row + 0.867
  if (flush) {
    houseDoor(k, u, 0.061, white, white)
    glazed(k, u + 0.771, 0.107, 0.62, 2.064, { lights: 1, frame: white, glass, sill: '' })
    return
  }
  k.at(u, 0, -0.734, 0, () => {
    houseDoor(k, 0, 0.083, paint, downpipe)
    glazed(k, 0.78, 1.392, 0.5, 0.748, { lights: 1, glass, transom: 0.528, sill: '' })
    k.box(0.79, 0.752, 0.068, 0.49, 1.254, 0.157, 'stock:#d8c8a7')
  })
  k.box(row + 1.091, -0.006, -0.344, 1.541, 0.203, 0.771, stone)
}

function meter(k: Kit, x: number) {
  k.box(x, 0.753, 0.048, 0.558, 0.714, 0.102, white)
  k.box(x, 0.746, 0.101, 0.496, 0.627, 0.017, '#e6e2d8')
  k.box(x + 0.184, 0.743, 0.116, 0.02, 0.041, 0.012, downpipe)
  k.cyl(x, 0.178, 0.046, 0.037, 0.037, 0.461, '#b9af9e', 6)
}

function terrace(k: Kit, w: number, d: number, h: number, ridge: number, loft: boolean) {
  const span = w / 3
  const roof = loft ? 'concreteTile:#766051' : 'concreteTile:#685545'
  k.box(w / 2, h / 2 - 0.251, -(d + 0.731) / 2, w, h + 0.502, d - 0.731, honey)
  k.box(w / 2, (h + 2.26) / 2, -0.366, w, h - 2.26, 0.732, honey)
  k.at(w / 2, 0, -d / 2, 0, () =>
    pitched(k, {
      w: w / 2,
      d: d / 2,
      eaves: h,
      ridge,
      wall: honey,
      finish: roof,
      trim: '#534638',
      over: 0.117,
      verge: 0.04,
    })
  )
  for (let i = 0; i < 3; i++) {
    const row = i * span
    const flush = !loft && i === 1
    if (flush) k.box(row + span / 2, 0.879, -0.366, span, 2.762, 0.732, honey)
    else {
      k.box(row + 0.161, 0.879, -0.366, 0.322, 2.762, 0.732, honey)
      k.box(row + (span + 1.86) / 2, 0.879, -0.366, span - 1.86, 2.762, 0.732, honey)
    }
    entry(k, row, loft ? (i === 2 ? '#20202b' : '#e3e2da') : i === 0 ? '#302328' : '#e5e3dc', flush)
    glazed(k, row + 1.223, h - 1.814, 0.979, 1.411, { lights: 1, glass, transom: flush ? 0.754 : 0.239 })
    glazed(k, row + span - 1.187, h - 1.217, 0.933, 0.574, { lights: 1, glass })
    glazed(k, row + span - 1.401, 1.102, 0.959, 1.041, { lights: 1, glass, transom: i ? 0.673 : 0 })
    meter(k, row + 2.269)
    if (!loft || i > 0) meter(k, row + span - 0.451)
    if (i) drain(k, row, h - 0.031)
  }
  k.at(w, 0, -d, Math.PI, () => {
    for (let i = 0; i < 3; i++) {
      const base = i * span
      glazed(k, base + 2.065, 3.666, 1.552, 1.2, { transom: 0.661 })
      glazed(k, base + 3.04, 1.032, 1.406, 1.156, { transom: 0.682 })
      houseDoor(k, base + 1.01, 0.047, white)
    }
  })
}

function cornerRow(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = corner
  k.at(x, 0, z, yaw, () => {
    terrace(k, 14.15, 8.292, 5.353, 7.621, false)
    satellite(k, 7.841, 4.888, '#e3e3dc')
    satellite(k, 13.651, 3.105, '#868274')
    k.cyl(13.531, 6.499, -3.591, 0.018, 0.018, 3.862, iron, 5)
    k.box(13.446, 8.186, -3.591, 1.34, 0.019, 0.021, iron)
    for (let i = 0; i < 6; i++) k.box(12.914 + i * 0.225, 8.186, -3.591, 0.024, 0.022, 0.556, iron)
    // Narrow lean-to on the service side.
    k.box(-0.763, 0.951, -1.506, 1.547, 2.187, 3.229, 'weatheredOak:#807462')
    k.box(-0.763, 2.123, -1.439, 1.665, 0.123, 3.508, '#706558', 0, 0, 0.101)
    for (let i = 0; i < 9; i++)
      k.box(-1.419 + 0.153 * i, 0.979, 0.129, 0.14, 1.973, 0.033, 'weatheredOak:#776756')
  })
}

// Both sales and lettings photographs show the same cut limbs. Treat the
// pollard as a fixed part of the front garden, clear of the service lane.
function pollard(k: Kit) {
  const bark = 'bark:#655345'
  k.cyl(0, 1.024, 0, 0.261, 0.294, 2.452, bark, 10)
  for (const [x, y, z, radius] of [
    [-0.371, 3.784, 0.114, 0.193],
    [0.059, 4.069, -0.251, 0.172],
    [0.756, 3.459, 0.1, 0.157],
    [0.261, 3.474, 0.432, 0.103],
  ]) {
    k.rod(0, 1.911, 0, x, y, z, radius, bark)
    k.cyl(x, y, z, radius * 1.212, radius, 0.31, bark, 8)
    for (let j = 0; j < 4; j++) {
      const u = Math.cos(1.55 * j + x) * radius,
        v = Math.sin(1.55 * j + x) * radius
      k.rod(x, y - 0.09, z, x + u, y + 0.168 + u * 0.281, z + v, radius * 0.5, bark, 7)
    }
  }
}

function cornerGarden(k: Kit) {
  const p = garden
  terrain(k, () => k.at(stump[0], 0, stump[1], corner.yaw, () => pollard(k)))
  for (const x of [0.871, 10.302]) {
    pave(k, [p(x - 0.423, 0), p(x + 0.423, 0), p(x + 0.423, 7.874), p(x - 0.423, 7.874)], -0.014, stone)
  }
  pave(k, [p(4.769, 0), p(9.38, 0), p(9.35, 8.281), p(4.748, 7.954)], -0.014, 'aggregate:#ba9b78', gravelUV)
  for (const [u, v, h] of [
    [2.54, 0.849, 0.791],
    [3.28, 1.646, 0.956],
    [4.021, 1.894, 0.756],
    [3.054, 2.5, 0.781],
    [11.811, 2.447, 0.814],
    [13.355, 0.732, 1.143],
    [12.292, 3.764, 0.848],
    [12.43, 5.411, 0.676],
    [13.097, 6.268, 0.984],
    [11.834, 6.168, 0.633],
  ])
    shrub(k, ...p(u, v), h, u < 5 ? '#667736' : '#597246')
}

function pathRow(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = footpath
  const eaves = 5.471,
    ridge = 7.946,
    d = 8.267,
    w = 13.761
  k.at(x, 0, z, yaw, () => {
    terrace(k, w, d, eaves, ridge, true)
    const pitch = Math.atan2(ridge - eaves, d / 2)
    for (const u of [0.59, 2.25, 3.44, 5.851, 8.221]) {
      const run = 2.613
      rooflight(k, u, eaves + run * Math.tan(pitch) + 0.031, run, 0, pitch, 0.781, 1.048)
    }
    // The rear returns below the rooflights show a broad flat band in
    // the measured surface. Keep the low roofs just below the ridge.
    for (const u of [2.312, 6.831]) {
      k.box(u, 6.618, -5.973, 4.183, 2.329, 3.746, 'weatheredOak:#5b5350')
      k.box(u, 7.789, -5.973, 4.287, 0.096, 3.837, '#464343')
      k.at(u, 0, -7.846, Math.PI, () => glazed(k, 0, 6.089, 1.974, 1.168, { transom: 0.731 }))
    }
  })
}

function pathGarden(k: Kit) {
  for (const u of [0.872, 5.462, 10.054])
    pave(
      k,
      [gate(u - 0.451, 0), gate(u + 0.451, 0), gate(u + 0.451, 7.631), gate(u - 0.451, 7.631)],
      -0.015,
      stone
    )
  // The two open boards stop on the lawn, short of the footpath mouth.
  along(k, pathRail, 1.913, (d, _, last) => {
    for (const x of last ? [-d / 2, d / 2] : [-d / 2])
      k.box(x, 0.303, 0, 0.102, 0.964, 0.116, 'weatheredOak:#483931')
    for (const y of [0.203, 0.623]) k.box(0, y, 0.067, d, 0.134, 0.044, 'weatheredOak:#513c33')
  })
}

const timber = 'weatheredOak:#362e2c'
const timberEdge = '#201e1e'
const slate = 'slate:#525356'

function boards(k: Kit, x: number, w: number, h: number, slope: 1 | -1) {
  // Diagonal boards are clipped at the jamb and at the bottom edge.
  for (let i = 0.171; i < h + w; i += 0.207) {
    const low = Math.max(0.022, i - w)
    const high = Math.min(h - 0.021, i)
    if (high <= low) continue
    const centre = (low + high) / 2
    k.box(
      x + w / 2 + slope * (centre - i + w / 2),
      centre,
      0.008,
      (high - low) * Math.SQRT2,
      0.021,
      0.013,
      '#67584e',
      0,
      0,
      (slope * Math.PI) / 4
    )
  }
}

function porchDoor(k: Kit, x: number, paint: string, twin: boolean) {
  k.box(x, 1.231, 0.029, 1.045, 2.251, 0.067, timberEdge)
  k.box(x, 1.224, 0.075, 0.931, 2.145, 0.037, paint)
  const w = twin ? 0.283 : 0.663
  for (const offset of twin ? [-0.167, 0.167] : [0])
    k.box(x + offset, 1.617, 0.102, w, 1.036, 0.026, paint === white ? 'glass:#a3a7a0' : 'glass:#343334')
  k.box(x, 0.973, 0.121, 0.292, 0.061, 0.025, '#c6b9a4')
  k.box(x + 0.402, 1.161, 0.129, 0.081, 0.036, 0.067, white)
  k.box(x, 0.047, 0.17, 1.092, 0.147, 0.399, stone)
}

// The lean-to and its wide zinc flashing recur at Primary Court. The
// two sides of a shared porch have opposite diagonal boarding.
function timberPorch(k: Kit, x: number, w: number, d: number, left: string, right?: string, slateRoof = false) {
  const low = 2.47,
    high = 3.321
  k.at(x, 0, 0, 0, () => {
    k.box(w / 2, 1.043, d / 2, w, 2.854, d, timber)
    const rise = high - low,
      run = d + 0.116
    const angle = Math.atan2(rise, run)
    k.box(
      w / 2,
      (high + low) / 2,
      run / 2,
      w + 0.199,
      0.098,
      Math.hypot(rise, run),
      slateRoof ? slate : tile,
      angle
    )
    k.box(w / 2, high - 0.006, 0.103, w + 0.208, 0.127, 0.271, 'metal:#978f83', angle)
    k.box(w / 2, low - 0.043, run + 0.026, w + 0.21, 0.104, 0.105, downpipe)
    sheet(
      k,
      [
        [0, low, 0],
        [0, low, d],
        [0, high, 0],
      ],
      timber
    )
    sheet(
      k,
      [
        [w, low, d],
        [w, low, 0],
        [w, high, 0],
      ],
      timber
    )
    k.at(0, 0, d, 0, () => {
      if (right) {
        const gap = w / 2 - 1.148
        boards(k, 0, gap, low, 1)
        boards(k, w - gap, gap, low, -1)
        porchDoor(k, w / 2 - 0.594, left, left !== white)
        porchDoor(k, w / 2 + 0.594, right, right !== white)
      } else {
        const edge = w > 2.2 ? 1.224 : 1.067
        boards(k, edge, w - edge, low, -1)
        porchDoor(k, edge - 0.521, left, left !== white)
      }
      drain(k, right ? w / 2 : w - 0.061, low)
    })
  })
}

function dormer(k: Kit, x: number, eave: number, top: number, paired = false) {
  const d = 2.223,
    w = 1.373
  k.at(x, 0, 0.059, 0, () => {
    const h = top - eave
    k.box(0, eave + h / 2 - 0.311, -d / 2, w, h - 0.219, d, timber)
    k.at(0, 0, -d / 2, Math.PI / 2, () =>
      pitched(k, {
        w: d / 2,
        d: w / 2,
        eaves: top - 0.419,
        ridge: top,
        wall: timber,
        finish: tile,
        trim: timberEdge,
        over: 0.046,
        verge: 0.094,
      })
    )
    glazed(k, 0, eave + 0.048, 1.085, h - 0.669, { lights: paired ? 2 : 1, transom: paired ? 0 : 0.518 })
  })
}

function shell(k: Kit, w: number, d: number, eaves: number, ridge: number, finish = tile) {
  k.box(w / 2, (eaves - 0.524) / 2, -d / 2, w, eaves + 0.524, d, honey)
  k.at(w / 2, 0, -d / 2, 0, () =>
    pitched(k, {
      w: w / 2,
      d: d / 2,
      eaves,
      ridge,
      wall: honey,
      finish,
      trim: timberEdge,
      over: 0.115,
      verge: 0.044,
    })
  )
}

function tallEnd(k: Kit, w: number, d: number, finish: string) {
  const h = 5.461
  shell(k, w, d, h, 8.339, finish)
  glazed(k, 1.371, 4.047, 0.682, 1.065, { lights: 1 })
  glazed(k, 3.231, 4.047, 1.271, 1.065)
  glazed(k, 3.244, 1.247, 1.28, 1.026)
  timberPorch(k, 0.172, 2.36, 1.261, '#2d2927', undefined, finish === slate)
  drain(k, w - 0.145, h)
  k.at(w, 0, -d, Math.PI, () => {
    glazed(k, w * 0.49, 3.694, 1.74, 1.314)
    glazed(k, w * 0.304, 0.913, 1.423, 1.297)
    houseDoor(k, w * 0.762, 0.1, white)
  })
}

function smallHouse(k: Kit, w: number, d: number, east: boolean) {
  const h = east ? 3.647 : 3.816
  shell(k, w, d, h, 6.548)
  dormer(k, w * 0.523, h, east ? 5.176 : 5.722, east)
  glazed(k, w - 0.88, 1.12, 1.095, 1.078, { lights: east ? 2 : 1, transom: east ? 0 : 0.6 })
  timberPorch(k, 0.049, 1.81, 1.203, white)
  drain(k, w - 0.134, h)
  k.at(w, 0, -d, Math.PI, () => {
    glazed(k, 1.996, 0.871, 1.317, 1.286)
    houseDoor(k, 0.625, 0.113, white)
  })
}

function solar(k: Kit, x: number, y: number, z: number, pitch: number) {
  k.at(x, y, z, 0, () => {
    k.box(0, 0.082, 0, 4.31, 0.119, 3.753, 'metal:#25262e', pitch)
    for (let i = -1; i <= 1; i++) {
      const run = 1.217 * i
      for (let j = 0; j < 4; j++) {
        const tint = (j + i) % 2 === 0 ? '#333c4e' : '#3a4357'
        k.box(
          (j - 1.5) * 1.034,
          0.181 - run * Math.sin(pitch),
          run * Math.cos(pitch),
          0.994,
          0.055,
          1.176,
          tint,
          pitch
        )
      }
    }
  })
}

function paired(k: Kit, w: number, d: number, panels: boolean) {
  const h = 5.255,
    peak = 8.146
  shell(k, w, d, h, peak)
  for (const side of [-1, 1]) {
    const x = (w * (1 + 0.68 * side)) / 2
    glazed(k, x, 3.935, 1.572, 1.062, { lights: 3 })
    glazed(k, x, 1.153, 1.583, 1.128, { lights: 3 })
    glazed(k, w / 2 + side * 0.956, 3.91, 0.516, 1.046, { lights: 1 })
  }
  timberPorch(k, w / 2 - 1.903, 3.806, 1.293, '#412522', '#9a2a2b')
  if (panels) {
    solar(k, w * 0.754, (h + peak) / 2, -d / 4, Math.atan2(peak - h, d / 2))
    satellite(k, w / 2 - 2.432, 3.257, '#7e8079')
  }
  drain(k, w - 0.121, h)
  k.at(w, 0, -d, Math.PI, () => {
    for (const x of [w * 0.187, w * 0.811]) {
      glazed(k, x, 3.597, 1.57, 1.218)
      glazed(k, x, 0.911, 1.51, 1.267)
    }
    for (const side of [-1, 1]) houseDoor(k, w / 2 + 0.782 * side, 0.09, white)
  })
}

function endHouse(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = end
  k.at(x, 0, z, yaw, () => {
    tallEnd(k, 4.828, 8.596, slate)
    k.box(1.816, 1.075, 1.293, 0.304, 0.091, 0.078, white)
    k.box(1.807, 1.973, 1.335, 0.124, 0.305, 0.148, '#b39b71')
    for (const y of [1.836, 2.118]) k.box(1.807, y, 1.33, 0.207, 0.061, 0.194, iron)
    k.sign(1.812, 1.704, 1.296, 0.261, 0.115, '213', 'transparent', '#dbceae', 0, { height: 0.78 })
    k.at(4.836, 0, -2.371, 0, () => smallHouse(k, 3.045, 6.198, false))
  })
}

function solarPair(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = pair
  k.at(x, 0, z, yaw, () => paired(k, 9.798, 8.298, true))
}

function easternGroup(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = steps
  k.at(x, 0, z, yaw, () => {
    tallEnd(k, 4.872, 8.224, tile)
    k.at(4.88, 0, -2.391, 0, () => smallHouse(k, 3.126, 5.833, true))
    k.at(8.015, 0, 0, 0, () => paired(k, 7.672, 8.224, false))
  })
}

function porches(k: Kit) {
  // Tiled cap, sloped handrail and sunken beds at 213. The low wall
  // ends on the house side of both the pavement and the footpath.
  gardenWall(k, endWall, 0.631, honey, 'stock:#a45f45', 0.255)
  terrain(k, () =>
    k.at(end.origin[0], 0, end.origin[1], end.yaw, () => {
      for (const [v, h] of [
        [1.33, 1.64],
        [2.959, 0.764],
      ])
        k.box(0.163, (h + 0.541) / 2, v, 0.047, h - 0.541, 0.047, iron)
      k.rod(0.163, 1.648, 1.31, 0.163, 0.711, 3.021, 0.029, iron, 7)
      for (const v of [1.654, 1.989, 2.324])
        k.rod(0.163, 0.643, 1.547, 0.163, 1.648 - (v - 1.31) * 0.548, v, 0.017, iron, 6)
    })
  )
  for (const [u, v, h] of [
    [3.59, 1.783, 1.444],
    [3.898, 1.481, 1.23],
    [6.479, 1.213, 1.324],
    [7.224, 1.048, 1.24],
    [7.697, 0.91, 1.194],
    [9.531, -1.012, 2.394],
    [10.605, -0.891, 1.279],
  ])
    shrub(k, ...porchGarden(u, v), h, v > 0 ? '#687933' : '#344f2f')
  for (const [u, v, d] of [
    [0.911, 1.213, 3.352],
    [5.343, -1.261, 2.585],
    [11.987, -1.961, 1.289],
    [13.273, -1.954, 0.921],
  ])
    pave(
      k,
      [
        porchGarden(u - 0.476, v),
        porchGarden(u + 0.476, v),
        porchGarden(u + 0.476, d),
        porchGarden(u - 0.476, d),
      ],
      -0.017,
      stone
    )
  for (const u of [5.713, 6.401, 7.128]) shrub(k, ...recess(u, 0.273), 0.791, '#496432')
  for (const u of [0.841, 11.317, 12.479])
    pave(
      k,
      [recess(u - 0.457, 1.16), recess(u + 0.457, 1.16), recess(u + 0.457, 2.26), recess(u - 0.457, 2.26)],
      -0.016,
      stone
    )
}

export default {
  homes: {
    w135746513: apartments,
    w135746507: cornerRow,
    w135752230: pathRow,
    w135752224: endHouse,
    w135752226: solarPair,
    w135756163: easternGroup,
  },
  *paint(k) {
    forecourt(k)
    yield
    cornerGarden(k)
    yield
    pathGarden(k)
    yield
    porches(k)
  },
} satisfies Place
