import type { Feature, Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { panel, windowGlass } from '../../wallPanel'
import { plane } from '../conduitShell'
import type { Place } from '../placePainters'
import { cycleStand, glazed, sheet, walls, type P3 } from '../placeParts'
import { approachRibbon, madingleyApron } from '../madingleyApron'
import { canopies, drain, lamp, officeYaw, tickets } from './plans/madingleyParkRide'

// Madingley Road, radial layout, paved island and shelters. Transport
// Assessment, September 2025 §5.2.14 and Cambridge character study, 2009:
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.10_TRANSPORT-ASSESSMENT_September-2025_FINAL.pdf
// https://democracy.cambridge.gov.uk/Data/Environment%20Scrutiny%20Committee/20090623/Agenda/Item%2018%20-%20SUBURBS%20AND%20APPROACHES%20STUDIES_2.pdf
// Glazing, curved metal cover and small-scale forecourt, 14 May 2008:
// https://www.geograph.org.uk/photo/818881
// Office and waiting room with single 88 cm doors fore and aft:
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/madingley-road-park-ride
// The arm w32943258 has a 3 m EA composite fit. Rack spacing, frame
// colours and the entrance bays are estimates. No current livery inferred.

const trim = 'enamel:#8c3033',
  steel = 'metal:#acb2b3',
  white = 'metal:#e0e0d7'

// Southwest face, Anthony Parkes, 1 October 2022, Geograph 7300153.
// https://www.geograph.org.uk/photo/7300153
// The red steel sits outside the silver wall. Roll each rectangle up to
// a round cap, leaving a shallow skirt and a steep neck to the membrane.
const red = 'enamel:#792e32'
const zinc = 'metal:#9d9fa1'
const dark = 'enamel:#393939'

function canopy(k: Kit, { from, to, inner, outer }: (typeof canopies)[number]) {
  const x = -(from + to) / 2,
    z = (inner + outer) / 2
  const a = (to - from) / 2,
    b = (outer - inner) / 2
  k.at(x, 0, z, 0, () => {
    for (const side of [-1, 1]) {
      for (const end of [-1, 1]) {
        k.box(side * a, 1.28, end * b, 0.14, 2.82, 0.14, red)
        k.rod(side * a, 2.59, end * b, 0, 2.96, 0, 0.029, red, 5)
      }
      k.box(side * a, 2.615, 0, 0.14, 0.15, 2 * b - 0.14, red)
      k.box(0, 2.615, side * b, 2 * a - 0.14, 0.15, 0.14, red)
    }
    const corners: Vec2[] = [
      [a, b],
      [-a, b],
      [-a, -b],
      [a, -b],
    ]
    const ring = (scale: number, h: number): P3[] =>
      corners.flatMap(([u, v], i) => {
        const [p, q] = corners[(i + 1) % 4]
        return Array.from({ length: 6 }, (_, j): P3 => {
          const theta = ((i + j / 6) * Math.PI) / 2 + Math.PI / 4
          const neck = 0.147 * (1 - scale)
          return [
            (u + ((p - u) * j) / 6) * scale + neck * Math.cos(theta),
            h,
            (v + ((q - v) * j) / 6) * scale + neck * Math.sin(theta),
          ]
        })
      })
    let skirt = ring(1, 2.66)
    for (const [scale, h] of [
      [0.63, 2.78],
      [0.32, 3.02],
      [0.13, 3.31],
      [0, 3.75],
    ]) {
      const upper = ring(scale, h)
      for (let i = 0; i < skirt.length; i++) {
        const j = (i + 1) % skirt.length
        const face = [skirt[i], upper[i], upper[j], skirt[j]]
        plane(k, face, '#d7dddb')
        plane(k, face, '#c9c7bd', true)
      }
      skirt = upper
    }
    k.cyl(0, 3.345, 0, 0.039, 0.039, 0.79, steel, 6)
    k.cyl(0, 3.746, 0, 0.16, 0.166, 0.031, 'metal:#787c7b', 16)
    k.cyl(0, 3.804, 0, 0.124, 0.157, 0.088, white, 16)
    k.cyl(0, 3.87, 0, 0.046, 0.124, 0.044, white, 16)
    k.cyl(0, 3.907, 0, 0.015, 0.025, 0.032, steel)
  })
}

// A short arm and shallow oval lamp head over the inside of the sweep.
function stopLamp(k: Kit) {
  const shaft = 'metal:#5c666d'
  terrain(k, () =>
    k.at(lamp[0], 0, lamp[1], officeYaw, () => {
      k.cyl(0, 0.528, 0, 0.073, 0.085, 1.26, shaft, 10)
      k.cyl(0, 4.069, 0, 0.042, 0.064, 5.862, shaft, 10)
      k.box(0, 6.96, 0.122, 0.062, 0.069, 0.244, shaft)
      k.ball(0, 7.019, 0.277, 0.119, 0.087, 0.21, shaft)
      k.ball(0, 6.983, 0.31, 0.103, 0.059, 0.162, '#b7b8af')
      k.box(0.083, 2.48, 0.157, 0.046, 0.546, 0.339, red)
      for (const h of [2.317, 2.648]) k.cyl(0, h, 0, 0.076, 0.076, 0.03, zinc, 8)
    })
  )
}

// Physical ticket recesses, without the temporary dark covers in 2022.
function machine(k: Kit, s: number) {
  k.at(-s, 0, 0, 0, () => {
    k.box(0, 0.37, 0.27, 0.72, 0.91, 0.54, dark)
    k.box(0, 1.354, 0.16, 0.68, 1.06, 0.36, 'enamel:#474e58')
    for (const x of [-0.34, 0.34]) k.box(x, 1.35, 0.28, 0.04, 1.079, 0.56, dark)
    k.box(0, 1.915, 0.28, 0.72, 0.102, 0.56, dark, 0.11)
    k.box(0, 1.49, 0.35, 0.48, 0.344, 0.032, '#212730')
    k.box(0, 1.49, 0.37, 0.416, 0.287, 0.015, 'glass:#538294')
    k.box(-0.09, 1.117, 0.362, 0.27, 0.065, 0.051, zinc)
    k.box(-0.09, 1.117, 0.391, 0.23, 0.021, 0.01, '#292529')
    k.box(0.172, 1.14, 0.37, 0.115, 0.173, 0.075, '#202630')
    k.box(0, 0.84, 0.446, 0.645, 0.042, 0.227, zinc)
  })
}

// Glimpse of the waiting room through the three bays beside the machines.
// Depth and seating are estimates. Only one transparent layer faces the road.
function waitingBay(k: Kit) {
  k.box(-1.312, 1.16, -1.34, 2.568, 2.38, 0.06, '#282b2e')
  k.box(-2.568, 1.16, -0.67, 0.038, 2.38, 1.31, '#303338')
  k.box(-1.29, 0.029, -0.67, 2.552, 0.045, 1.31, '#575553')
  k.box(-1.29, 2.31, -0.67, 2.552, 0.045, 1.31, '#827d74')
  k.box(-1.29, 1.08, -1.285, 2.5, 0.068, 0.078, 'metal:#747c79')
  for (const x of [-0.56, -1.11, -1.66, -2.21]) {
    k.box(x, 0.47, -0.856, 0.508, 0.046, 0.421, 'enamel:#334744')
    k.box(x, 0.686, -1.094, 0.508, 0.43, 0.045, 'enamel:#334744', -0.165)
    k.box(x, 0.245, -0.849, 0.056, 0.423, 0.078, zinc)
  }
}

// Rainwater head with the small blue box, straps and return pipe visible
// at the corner. The face marking and purpose of the box are uncertain.
function downpipe(k: Kit) {
  const pipe = 'metal:#65696f'
  k.at(-drain, 0, 0, 0, () => {
    k.cyl(0, 1.217, 0.126, 0.114, 0.114, 2.628, pipe, 14)
    k.cyl(0, 2.469, 0.153, 0.168, 0.112, 0.215, pipe, 14)
    k.cyl(0, 2.574, 0.185, 0.168, 0.168, 0.048, zinc, 14)
    for (const h of [1.389, 1.698, 2.331]) k.cyl(0, h, 0.126, 0.123, 0.123, 0.035, steel, 14)
    k.box(0, 0.87, 0.25, 0.18, 0.243, 0.086, '#202630')
    k.box(0, 1.096, 0.269, 0.236, 0.343, 0.112, 'enamel:#4478a4')
    k.box(0, 0.982, 0.326, 0.174, 0.021, 0.008, '#c7d9dc')
    k.cyl(-0.282, 1.02, 0.168, 0.022, 0.022, 2.19, zinc, 8)
    k.rod(-0.282, 2.104, 0.168, -0.355, 2.17, 0.168, 0.023, steel, 8)
    k.rod(-0.352, 2.17, 0.168, -2.25, 2.17, 0.168, 0.023, steel, 8)
    for (const h of [1.389, 1.698]) k.box(-0.177, h, 0.163, 0.213, 0.035, 0.035, steel)
  })
}

// Local x runs back from vertex 0 (negative towards the far end). The
// single-leaf entrance keeps its original centre, 6.33 m from the end.
function busFront(k: Kit, w: number) {
  const stations = [
    0.035,
    0.86,
    1.86,
    2.57,
    4.1,
    5.43,
    5.834,
    6.826,
    8.16,
    9.52,
    10.86,
    12.21,
    13.55,
    14.86,
    16.18,
    w - 0.035,
  ]
  waitingBay(k)
  const panes = ['glass:#34424b', 'glass:#2c3437', 'glass:#485657']
  for (let i = 1; i < stations.length; i++) {
    const s = stations[i - 1],
      t = stations[i]
    const door = s === 5.834
    const recess = s >= 2.57 && t <= 5.43
    const x = -(s + t) / 2,
      width = t - s
    if (t <= 2.57) panel(k, x, 1.15, -0.024, width, 2.36, 'plateGlass:#708989')
    else windowGlass(k, x, 1.15, -0.03, width, 2.36, i, true, panes[i % 3])
    k.box(x, 2.442, -0.04, width, 0.256, 0.08, 'metal:#a6a6a1')
    k.box(x, 0.053, 0, width, 0.08, 0.059, zinc)
    if (!recess) {
      k.box(x, 0.983, 0, width, 0.039, 0.06, steel)
      k.box(x, 1.977, 0, width, 0.045, 0.067, steel)
    }
    if (door) {
      for (const side of [-1, 1]) k.box(x + side * 0.435, 1.105, 0.018, 0.041, 2.21, 0.079, steel)
      k.box(x, 2.198, 0.018, 0.898, 0.042, 0.079, steel)
      k.box(x + 0.32, 1.105, 0.09, 0.03, 0.54, 0.05, zinc)
      for (const h of [0.85, 1.36]) k.box(x + 0.32, h, 0.045, 0.031, 0.032, 0.112, zinc)
    }
  }
  for (const s of stations) k.box(-s, 1.243, 0, 0.061, 2.654, 0.104, zinc)
  k.box(-w / 2, 2.305, 0.014, w, 0.074, 0.096, steel)
  k.box(-w / 2, 2.575, 0.011, w, 0.106, 0.147, dark)
  k.box(-w / 2, 2.693, -0.017, w, 0.14, 0.117, zinc)
  for (const s of tickets) machine(k, s)
  downpipe(k)
  // Warm strips are tucked under the projecting edge of the metal roof.
  for (const s of [1.22, 4.6, 8.8, 11.64, 14.81]) {
    for (const side of [-1, 1]) k.box(-s + side * 0.44, 2.827, 0.568, 0.044, 0.104, 0.126, zinc)
    k.box(-s, 2.762, 0.568, 1.22, 0.11, 0.354, dark)
    k.box(-s, 2.694, 0.568, 1.132, 0.03, 0.297, 'light:#ffe2a6')
  }
}

// The glazed end returns around a pair of recessed ventilation banks.
function vents(k: Kit) {
  k.box(-0.049, 1.195, -1.628, 0.067, 2.55, 3.256, 'glass:#344e4d')
  for (const z of [-0.386, -3.25]) k.box(-0.004, 1.215, z, 0.085, 2.59, 0.048, steel)
  // Continuous blades pass behind the three intermediate cover strips.
  for (const z of [-0.937, -1.84, -2.54]) k.box(0.013, 1.215, z, 0.119, 2.59, 0.048, steel)
  const centre = -1.818,
    span = 2.812
  k.box(0.002, 1.115, centre, 0.02, 1.76, span, '#252530')
  for (let i = 0; i < 18; i++)
    k.box(0.035, 0.285 + i * 0.097, centre, 0.064, 0.024, span, 'metal:#625d60', 0, 0, -0.54)
  for (const h of [0.211, 2.019]) k.box(0.021, h, centre, 0.062, 0.053, span, zinc)
}

// EA first returns rise from 2.83 m about 2 m in from the glass to
// 3.36 m at 4 m, 4.23 m at 6 m and 4.51 m at 8 m. The edge over the
// bus stop curls back up. Overhangs and the rear lip are estimates.
function roof(k: Kit, w: number) {
  const section = [
    [0.96, 3.052],
    [0.5, 2.936],
    [0, 2.856],
    [-0.5, 2.8],
    [-1, 2.776],
    [-1.5, 2.784],
    [-2, 2.833],
    [-2.5, 2.912],
    [-3, 3.028],
    [-3.5, 3.183],
    [-4, 3.36],
    [-5, 3.816],
    [-6, 4.23],
    [-7, 4.43],
    [-8, 4.51],
    [-9.22, 4.46],
    [-9.83, 4.38],
  ]
  const l = -w - 0.36,
    r = 0.46
  for (let i = 1; i < section.length; i++) {
    const [a, y] = section[i - 1],
      [b, h] = section[i]
    const strip: P3[] = [
      [l, y, a],
      [r, y, a],
      [r, h, b],
      [l, h, b],
    ]
    sheet(k, strip, 'ribbedMetal:#79797b')
    plane(
      k,
      strip.map(([x, u, z]) => [x, u - 0.098, z]),
      'metal:#656261',
      true
    )
    for (const side of [-1, 1]) {
      const x = side === 1 ? r : l
      const fascia: P3[] = [
        [x, y, a],
        [x, h, b],
        [x, h - 0.098, b],
        [x, y - 0.098, a],
      ]
      sheet(k, side === 1 ? fascia.reverse() : fascia, zinc)
      if (a > 0 || b < -9.22) continue
      const end = side === 1 ? 0 : -w
      const glass: P3[] = [
        [end, y - 0.096, a],
        [end, h - 0.096, b],
        [end, 2.47, b],
        [end, 2.47, a],
      ]
      sheet(k, side === 1 ? glass.reverse() : glass, 'glass:#50605f')
      if (i % 2 || a === 0) k.box(end, (y + 2.35) / 2, a, 0.08, y - 2.55, 0.054, zinc)
    }
  }
  k.box((l + r) / 2, 3.003, 0.96, r - l, 0.098, 0.045, dark)
  // Exposed folds at the lip repeat at the pitch of the ribbed sheet.
  const folds = Math.round((r - l) / 0.2)
  for (let i = 0; i < folds; i++) {
    const a = l + (i * (r - l)) / folds,
      b = l + ((i + 1) * (r - l)) / folds
    const top: P3 = [(a + b) / 2, 3.074, 0.982]
    const back: P3 = [top[0], 2.936, 0.5]
    const left: P3 = [a, 3.052, 0.982],
      right: P3 = [b, 3.052, 0.982]
    k.tri(left, right, top, dark)
    k.tri(left, top, back, 'metal:#79797b')
    k.tri(top, right, back, 'metal:#79797b')
    plane(
      k,
      [
        [a, 2.821, 0.5],
        [a + 0.039, 2.821, 0.5],
        [a + 0.039, 2.947, 0.952],
        [a, 2.947, 0.952],
      ],
      zinc,
      true
    )
  }
  k.box((l + r) / 2, 4.331, -9.83, r - l, 0.098, 0.045, zinc)
}

function office(k: Kit, site: Feature) {
  const [x, z] = site.points[0]
  const w = Math.hypot(site.points[3][0] - x, site.points[3][1] - z)
  k.at(x, 0, z, officeYaw, () => {
    // Retain the rear office entrance, window bays and short brick end.
    // Only the three wall runs here are masonry. Stop them at the glazing.
    const brick = 'stock:#bea57d'
    k.box(-w / 2, 0.87, -9.133, w - 0.256, 3.2, 0.174, brick)
    k.box(-w / 2, 3.416, -9.158, w, 1.892, 0.124, 'metal:#a4a9aa')
    k.box(-w / 2, -0.34, -0.083, w, 0.76, 0.156, 'castConcrete:#999589')
    k.at(-w / 2, 0, -9.22, Math.PI, () => {
      for (const i of [-7.2, -5.6, -4, -2.4, -0.8, 0.8, 2.4, 4, 5.6, 7.2]) {
        if (i === -2.4) {
          glazed(k, -2.2, 0.03, 1.02, 2.19, { frame: trim, lights: 1, sill: '' })
          k.box(-1.91, 1.1, 0.111, 0.045, 0.64, 0.065, steel)
          k.box(-2.2, 2.43, 0.39, 1.93, 0.13, 0.84, white)
        } else if (i < 3) glazed(k, i, 0.48, 1.49, 1.97, { frame: trim, lights: 1, transom: 0.74 })
        else glazed(k, i, 1.74, 1.22, 0.63, { frame: steel, lights: 2 })
      }
      for (const u of [-8.17, -4.8, 0, 4.8, 8.17]) k.box(u, 1.31, 0.06, 0.115, 3.07, 0.16, trim)
      k.box(0, 2.7, 0.09, w, 0.21, 0.19, trim)
    })
    for (const side of [-1, 1]) {
      const near = side === 1
      k.at(near ? 0 : -w, 0, -4.61, (side * Math.PI) / 2, () => {
        const first = near ? -1.36 : -4.61
        k.box((first + 4.61) / 2, 0.875, -0.064, 4.61 - first, 3.19, 0.128, brick)
        for (const u of near ? [0.05, 2.82] : [-3.1, -1.06, 1.06, 3.1])
          glazed(k, u, 0.61, 1.87, 1.82, { frame: trim, lights: 2 })
      })
    }
    busFront(k, w)
    vents(k)
    roof(k, w)
    for (const frame of canopies) canopy(k, frame)
  })
}

function service(k: Kit, site: Feature) {
  walls(k, site, 3, ({ w }, base, i) => {
    k.box(0, (base + 2.96) / 2, -0.08, w, 2.96 - base, 0.16, 'stock:#beaa87')
    k.box(0, 2.87, 0.04, w + 0.05, 0.2, 0.16, trim)
    if (i % 2 === 0) {
      for (const x of [-3.7, -1.9, 1.9, 3.7]) glazed(k, x, 1.72, 1.42, 0.68, { frame: steel, lights: 2 })
      k.box(0, 1.13, 0.036, 1.14, 2.26, 0.08, trim)
      k.box(0, 1.08, 0.081, 0.95, 2.15, 0.04, '#696e72')
      k.box(0.37, 1, 0.114, 0.14, 0.048, 0.083, steel)
    } else glazed(k, 0, 1.78, 2.64, 0.56, { frame: trim, lights: 3 })
  })
  plane(
    k,
    site.points.map(([x, z]) => [x, 2.96, z]),
    steel
  )
}

// Pair each outside arc with the edge turned in towards the ticket office.
// Each roof section takes its own azimuth, keeping the gaps between roofs
// aligned to the mapped approaches, especially the spoke to Eddington.
function shelter(inner: number[], outer: number[]) {
  return (k: Kit, b: Feature) => {
    const points = (ids: number[]) => ids.map((i) => b.points[i])
    const inside = points(inner),
      outside = points(outer)
    function at(row: Vec2[], t: number): Vec2 {
      const u = t * (row.length - 1),
        i = Math.min(Math.floor(u), row.length - 2)
      return [
        row[i][0] + (row[i + 1][0] - row[i][0]) * (u - i),
        row[i][1] + (row[i + 1][1] - row[i][1]) * (u - i),
      ]
    }
    const count = 12
    for (let i = 0; i < count; i++) {
      const cross = (u: number, v: number): P3 => {
        const a = at(inside, u / count),
          b = at(outside, u / count)
        return [a[0] + v * (b[0] - a[0]), 2.24 + 1.74 * v * (1 - v), a[1] + v * (b[1] - a[1])]
      }
      for (let j = 0; j < 4; j++) {
        const arc = [cross(i, j / 4), cross(i + 1, j / 4), cross(i + 1, (j + 1) / 4), cross(i, (j + 1) / 4)]
        plane(k, arc, white)
        plane(
          k,
          arc.map(([x, y, z]): P3 => [x, y - 0.055, z]),
          steel,
          true
        )
        if (i % 3 === 0) k.rod(...arc[0], ...arc[3], 0.047, trim, 6)
        if (i === count - 1) k.rod(...arc[1], ...arc[2], 0.047, trim, 6)
      }
      for (const v of [0, 1]) {
        k.rod(...cross(i, v), ...cross(i + 1, v), 0.057, trim, 6)
        const [x, , z] = cross(i, v)
        if (i % 3 === 0) k.box(x, 0.95, z, 0.082, 2.6, 0.082, trim)
        if (i === count - 1) {
          const [X, , Z] = cross(count, v)
          k.box(X, 0.95, Z, 0.082, 2.6, 0.082, trim)
        }
      }
      const a = at(inside, i / count),
        c = at(inside, (i + 1) / count)
      const [x, , z] = cross(i + 0.5, 0.5)
      if (i % 2 === 0) k.at(x, 0, z, yawOf(a, c), () => cycleStand(k, 0, 0))
      const [u, , v] = cross(i, 0.88),
        [U, , V] = cross(i + 1, 0.88)
      k.at((u + U) / 2, 0, (v + V) / 2, yawOf([u, v], [U, V]), () => {
        const w = Math.hypot(U - u, V - v)
        k.box(0, 1.19, 0, w, 1.88, 0.025, 'plateGlass:#8ba3aa')
        k.box(0, 0.26, 0, w, 0.06, 0.045, steel)
        k.box(0, 1.1, 0, w, 0.03, 0.042, white)
      })
    }
  }
}

export default {
  // w502868517 towards Eddington. Its mapped axis grazes the corner of
  // w322745751. Fit the flags through the existing gap to w322745725,
  // estimating the widths from the two pairs of shelter posts.
  ribbon(k, f, index, section) {
    if (f.id !== 'w502868517') return approachRibbon(k, f, index, section)
    const { point, d, half } = section
    const y = -0.021
    const flags = (...ring: P3[]) => {
      for (let i = 2; i < ring.length; i++) k.tri(ring[0], ring[i - 1], ring[i], 'flags:#e3dacc')
    }
    // The short outer leg ends on the inside mitre of the loop w32943254.
    if (index)
      return flags(
        point(0, -half, y),
        point(0, half, y),
        [-2264.624, y, -1225.475],
        [-2264.647, y, -1225.498],
        [-2266.243, y, -1226.532]
      )
    const course = (s: number, centre: number, width: number) => [
      point(s / d, centre - width / 2, y),
      point(s / d, centre + width / 2, y),
    ]
    const [innerLeft, innerRight] = course(14.7, -0.79, 1.56)
    const [outerLeft, outerRight] = course(17.95, -0.36, 1.5)
    // Cut back to the edges of w502868512 and w502868518 at the waiting room.
    flags(
      [-2280.908, y, -1207.604],
      [-2280.483, y, -1207.271],
      [-2279.033, y, -1207.528],
      innerRight,
      innerLeft
    )
    flags(innerLeft, innerRight, outerRight, outerLeft)
    flags(outerLeft, outerRight, point(1, half, y), point(1, -half, y))
  },
  homes: {
    w32943257: office,
    w32943258: service,
    w322745725: shelter([9, 0, 1, 2], [8, 7, 6, 5, 4, 3]),
    w322745751: shelter([9, 0, 1, 2], [8, 7, 6, 5, 4, 3]),
    w322745803: shelter([9, 8, 7, 6, 5], [0, 1, 2, 3, 4]),
  },
  *paint(k) {
    madingleyApron(k)
    yield
    stopLamp(k)
    yield
  },
} satisfies Place
