import { terrainHeight } from '@camwalk/shared'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { bay, bays, door, dragonPoint, end, origin, rails, yaw } from '../regional/greenDragonPlan'
import { greenDragonRooms } from '../regional/greenDragonRooms'
import { greenDragonRoofs, tiles } from '../regional/greenDragonRoofs'
import { glazedLeaf, kiteGlass } from '../regional/kiteJoinery'
import { basket, hangingSign, lantern, windowBox } from '../regional/mitreParts'
import { houseDoor } from '../regional/placeParts'
import { masonry, opening, panel, stroke, type Opening } from './botolphMasonry'
import { spray } from './planting'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The Green Dragon, 5 Water Street, and the adjoining cottages, nos. 7–11.
// https://historicengland.org.uk/listing/the-list/list-entry/1126024
// From the bridge, 13 August 2024: https://www.geograph.org.uk/photo/7853272
// East approach, 14 September 2023: https://www.geograph.org.uk/photo/7658883
// West gable and the old carriage doors: https://www.geograph.org.uk/photo/6754242
const chalk = 'render:#f1ede7'
const ochre = 'render:#e9dfca'
const trim = '#eee9e1'
const iron = 'enamel:#292826'
const green = 'enamel:#163931'
const base = -0.48
const jetty = 2.672

function panes(k: Kit, o: Opening, cols: number) {
  const { x, w, sill, head, depth } = o,
    z = -depth,
    h = head - sill
  panel(k, x, sill + h / 2, z, w, h, kiteGlass)
  for (let i = 0; i <= cols; i++) {
    const edge = i === 0 || i === cols
    k.box(x + w * (i / cols - 0.5), sill + h / 2, z + 0.031, edge ? 0.061 : 0.026, h, 0.076, trim)
  }
  for (let i = 0; i <= 4; i++) k.box(x, sill + (h * i) / 4, z + 0.033, w, i % 2 ? 0.025 : 0.058, 0.08, trim)
  k.box(x, sill - 0.056, 0.029, w + 0.078, 0.096, 0.193, 'honedStone:#c9bca6')
}

function frontBay(k: Kit, x: number) {
  const points = bay(x)
  for (let i = 1; i < points.length; i++) {
    const [u, v] = points[i - 1],
      [a, b] = points[i],
      w = Math.hypot(a - u, b - v)
    k.at((u + a) / 2, 0, (v + b) / 2, Math.atan2(v - b, a - u), () => {
      const o = opening(0, w - 0.092, 1.041, 2.516, 0.078)
      masonry(k, w, base, jetty, chalk, [o])
      panes(k, o, i === 2 ? 4 : 1)
      panel(k, 0, -0.057, 0.019, w, 0.812, '#363435')
    })
  }
  k.box(x, 2.641, 0.241, 1.394, 0.076, 0.502, trim)
  k.at(x, 0, 0.459, 0, () => windowBox(k, 0, 0.827, 1.22, '#414135'))
  flowers(k, x, 0.993, 0.747, 1.3)
}

function flowers(k: Kit, x: number, y: number, z: number, w: number) {
  // Larger summer clusters hide most of the window boxes. Let a few
  // trails of leaves and flowers fall over the ironwork.
  const petals = ['#af295c', '#ed6395', '#c82e65', '#f6e4d3', '#d87cae', '#982e69']
  for (let i = -2; i <= 2; i++) spray(k, x + i * w * 0.186, y + 0.13 * Math.cos(i * 2.4), z, 0.277)
  for (const s of [-1, 1]) spray(k, x + s * w * 0.113, y - 0.273, z + 0.096, 0.231)
  for (let i = 0; i < 117; i++) {
    const a = i * 2.4 + x,
      r = 0.64 + 0.31 * Math.sin(i * 0.56)
    const u = x + Math.cos(a) * w * r * 0.53,
      v = y + Math.sin(a) * r * 0.396 - (i % 8 === 0 ? 0.162 : 0),
      d = z + 0.198 + 0.095 * Math.sin(i * 0.97)
    const colour = petals[(i + Math.floor(x)) % petals.length],
      s = 0.032 + 0.007 * (i % 4)
    k.tri([u - s, v, d], [u, v + s, d + 0.036], [u + s, v, d], colour)
    k.tri([u - s, v, d], [u, v - s, d - 0.021], [u + s, v, d], colour)
  }
}

function entrance(k: Kit) {
  for (const s of [-1, 1]) {
    k.box(door + s * 0.579, 1.083, -0.039, 0.084, 2.639, 0.163, green)
    k.box(door + s * 0.624, 1.106, 0.028, 0.063, 2.704, 0.077, trim)
  }
  k.box(door, 2.375, -0.033, 1.219, 0.128, 0.158, green)
  k.box(door, 2.473, 0.029, 1.34, 0.092, 0.115, trim)
  k.at(door - 0.575, -0.151, -0.68, Math.PI / 2, () =>
    glazedLeaf(k, 0, 0, 0, 1.031, 2.359, green, 0.751, 1.021, 1.14, true)
  )
  for (const x of rails) {
    k.rod(x, 1.017, 0.012, x, 0.715, 1.158, 0.022, iron, 6)
    k.rod(x, 0.715, 1.158, x, -0.24, 1.158, 0.023, iron, 6)
    k.rod(x, 0.903, 0.423, x, -0.203, 0.423, 0.02, iron, 6)
  }
  // Compress the step nosings into the walking surface.
  terrain(k, () => {
    for (let i = 0; i < 3; i++) {
      const z = i * 0.394
      k.convexGround(
        [
          [door - 0.724, z - 0.032],
          [door - 0.724, z + 0.35],
          [door + 0.724, z + 0.35],
          [door + 0.724, z - 0.032],
        ],
        0.065 - i * 0.013,
        'honedStone:#beb09a'
      )
    }
  })
  k.box(3.168, 1.2, 0.031, 0.346, 0.636, 0.065, '#dfd8c8')
  for (let i = 0; i < 7; i++) panel(k, 3.164, 1.409 - i * 0.07, 0.067, i % 3 ? 0.266 : 0.157, 0.017, '#79644d')
  houseDoor(k, 13.45, 0.199, green, '#ddd3c0')
  k.box(13.448, -0.086, 0.164, 1.068, 0.412, 0.325, 'honedStone:#938671')
  k.box(13.448, -0.162, 0.451, 1.056, 0.261, 0.367, 'honedStone:#ad9980')
  for (const x of [12.91, 13.98]) {
    k.rod(x, 1.009, 0.092, x, 0.772, 0.811, 0.018, iron, 6)
    k.rod(x, 0.772, 0.811, x, -0.261, 0.811, 0.021, iron, 6)
  }
}

function signs(k: Kit) {
  const style = { font: 'Arial, sans-serif', weight: 800, border: false, height: 0.949, raised: true }
  k.box(9.17, 4.472, 0.384, 3.056, 0.041, 0.054, '#e4dfd6')
  k.sign(9.17, 4.227, 0.306, 0.796, 0.39, 'THE', 'transparent', '#224137', 0, style)
  k.sign(9.17, 3.826, 0.306, 3.038, 0.396, 'GREEN DRAGON', 'transparent', '#224137', 0, style)
  k.at(3.91, 0, 0.264, 0, () => hangingSign(k, 0, 3.744, 1.068, 1.33, '#194034', iron))
  for (const z of [0.697, 1.421]) k.rod(3.91, 4.416, z, 3.91, 4.529, z, 0.021, iron, 6)
  k.cyl(3.91, 4.636, 1.606, 0.024, 0.069, 0.216, 'metal:#bc914d', 6)
  for (const s of [-1, 1])
    k.at(3.91 + s * 0.044, 3.744, 1.061, (s * Math.PI) / 2, () => {
      panel(k, 0, -0.077, 0, 0.86, 0.982, '#ede8d4')
      // A simple wing, curling tail and head on each face of the board.
      k.tri([-0.18, 0.036, 0.017], [-0.341, 0.342, 0.017], [0.112, 0.058, 0.017], '#34493c')
      k.tri([-0.166, 0.112, 0.017], [-0.071, 0.314, 0.017], [0.112, 0.058, 0.017], '#34493c')
      stroke(k, -0.218, 0.066, 0.201, 0.012, 0.019, 0.077, '#34493c')
      stroke(k, 0.196, 0.001, 0.177, 0.253, 0.019, 0.057, '#34493c')
      stroke(k, 0.156, 0.237, 0.317, 0.211, 0.022, 0.069, '#34493c')
      stroke(k, -0.17, 0.054, -0.333, -0.079, 0.02, 0.029, '#34493c')
      k.sign(0, -0.191, 0.018, 0.692, 0.175, 'GREEN', 'transparent', '#244038', 0, style)
      k.sign(0, -0.373, 0.018, 0.786, 0.175, 'DRAGON', 'transparent', '#244038', 0, style)
    })
  // A temporary kitchen banner in the bridge photo. The operator still
  // advertises Lebanese street food at https://greendragoncambridge.co.uk/
  k.box(9.01, 2.086, 0.024, 2.367, 1.135, 0.048, '#8eb9c2')
  panel(k, 9.01, 2.217, 0.052, 2.352, 0.848, '#244356')
  for (const [x, colour] of [
    [8.38, '#cfac62'],
    [9.67, '#65804b'],
  ] as const) {
    k.cyl(x, 2.221, 0.062, 0.404, 0.404, 0.015, '#eee7d7', 14, Math.PI / 2)
    k.cyl(x, 2.221, 0.079, 0.304, 0.304, 0.019, colour, 14, Math.PI / 2)
    for (let i = 0; i < 6; i++)
      k.cyl(
        x + 0.216 * Math.sin(i),
        2.221 + 0.216 * Math.cos(i),
        0.094,
        0.044,
        0.044,
        0.014,
        i % 2 ? '#b85435' : '#f8daa4',
        6,
        Math.PI / 2
      )
  }
  k.sign(9.01, 1.673, 0.053, 1.861, 0.246, 'Lebanese Street Food', 'transparent', '#263b4f', 0, {
    border: false,
  })
  k.sign(9.025, 2.29, 0.093, 0.473, 0.236, 'Open', 'transparent', '#f6f1ce', 0, {
    font: 'cursive',
    border: false,
  })
}

function pub(k: Kit) {
  const side = opening(11.843, 1.658, 1.102, 2.543, 0.117)
  const holes = [...bays.map((x) => opening(x, 2.06, 0.011, 2.589)), opening(door, 1.181, -0.338, 2.38), side]
  k.at(end / 2, 0, 0, 0, () =>
    masonry(
      k,
      end,
      base,
      jetty,
      chalk,
      holes.map((o) => ({ ...o, x: o.x - end / 2 }))
    )
  )
  panes(k, side, 4)
  for (const [l, r] of [
    [0, 0.92],
    [2.98, 3.408],
    [4.691, 4.79],
    [6.85, 12.932],
    [13.967, end],
  ])
    panel(k, (l + r) / 2, -0.057, 0.011, r - l, 0.812, '#363435')
  for (const x of bays) frontBay(k, x)
  k.at(11.84, 0, 0.021, 0, () => windowBox(k, 0, 0.837, 1.322, '#47463a'))
  flowers(k, 11.84, 0.991, 0.341, 1.387)
  const lights = [
    opening(2.035, 1.143, 3.543, 4.625),
    opening(6.449, 1.754, 3.57, 4.655),
    opening(11.514, 1.115, 3.553, 4.614),
  ]
  k.at(end / 2, 0, 0.273, 0, () =>
    masonry(
      k,
      end,
      jetty,
      4.98,
      chalk,
      lights.map((o) => ({ ...o, x: o.x - end / 2 }))
    )
  )
  k.box(end / 2, jetty, 0.088, end, 0.106, 0.444, trim)
  for (const o of lights) {
    const paired = o.w > 1.5
    for (const offset of paired ? [-0.25, 0.25] : [0])
      sashWindow(
        k,
        o.x + offset * o.w,
        (o.sill + o.head) / 2,
        0.143,
        paired ? o.w / 2 : o.w,
        o.head - o.sill,
        paired ? 3 : 4,
        trim
      )
    k.box(o.x, o.sill - 0.049, 0.237, o.w + 0.103, 0.082, 0.208, '#c6b9a6')
    if (!paired) k.box(o.x, 4.087, 0.221, 0.064, o.head - o.sill, 0.062, trim)
  }
  for (const x of [0.803, 13.12]) {
    k.at(x, 0, 0.265, 0, () => lantern(k, 0, 3.613, 0.508, 1.322))
    k.box(x, 3.196, 0.292, 0.098, 0.241, 0.061, iron)
    k.rod(x, 3.134, 0.294, x, 3.401, 0.772, 0.023, iron, 5)
    k.cyl(x, 4.277, 0.773, 0.032, 0.054, 0.172, iron, 6)
    basket(k, x, 2.016, 0.603)
    flowers(k, x, 1.872, 0.671, 0.842)
  }
  entrance(k)
  signs(k)
}

// The eastern part of the same survey outline is domestic. Keep its
// darker window frames, pale plinth and closed paired carriage doors.
function houses(k: Kit) {
  const w = 28.475 - end,
    x = end + w / 2
  k.box(x, 1.083, -0.071, w, 3.181, 0.142, ochre)
  k.box(x, 3.797, 0.151, w, 2.424, 0.248, ochre)
  k.box(x, 2.67, 0.189, w, 0.123, 0.242, '#484339')
  k.box(x, -0.073, 0.024, w, 0.846, 0.049, 'stock:#c6ab8d')
  for (const u of [15.744, 20.922, 25.514])
    for (const y of [1.727, 4.014]) {
      k.at(u, y, y > 3 ? 0.274 : 0.048, 0, () => {
        k.box(0, 0, 0.02, 1.2, 1.153, 0.056, iron)
        sashWindow(k, 0, 0, 0.052, 1.068, 1.025, 4, '#e6dfce')
      })
    }
  for (const s of [-1, 1]) {
    const u = 18.071 + s * 0.578
    k.box(u, 1.063, 0.078, 1.14, 2.653, 0.106, '#864e43')
    for (let i = -3; i <= 3; i++) k.box(u + 0.136 * i, 1.045, 0.133, 0.014, 2.52, 0.011, '#6e3c31')
    k.box(u + s * 0.604, 1.086, 0.083, 0.101, 2.74, 0.125, iron)
  }
  k.box(18.071, 2.437, 0.112, 2.571, 0.133, 0.126, iron)
  houseDoor(k, 23.091, -0.114, '#54473e', trim, false)
  houseDoor(k, 27.522, -0.153, '#453f37', trim)
  for (const u of [14.19, 22.741, 28.324]) k.cyl(u, 2.312, 0.336, 0.043, 0.046, 5.222, iron, 6)
}

function returns(k: Kit) {
  for (const [x, s, finish] of [
    [0.073, -1, chalk],
    [28.392, 1, ochre],
  ] as const) {
    k.at(x, 0, -3.056, (s * Math.PI) / 2, () => {
      k.box(0, 2.238, 0, 6.627, 5.468, 0.147, finish)
      if (s < 0) sashWindow(k, -1.801, 4.039, 0.084, 1.016, 0.96, 3, trim)
    })
  }
  // Leave the public way into the deeper bar open inside the west return.
  k.box(17.933, 2.221, -6.312, 21.044, 5.483, 0.14, chalk)
  k.box(3.739, 3.779, -6.312, 7.384, 2.394, 0.14, chalk)
  for (const [u, w, z, h, paint] of [
    [3.865, 7.216, -11.832, 3.171, chalk],
    [10.453, 6.074, -11.833, 4.978, chalk],
    [25.036, 6.183, -11.929, 4.978, ochre],
  ] as const) {
    k.at(u, 0, z, Math.PI, () => {
      k.box(0, (h + base) / 2, 0, w, h - base, 0.133, paint)
      for (const dx of [-1.619, 1.619]) {
        sashWindow(k, dx, 1.534, 0.074, 1.117, 1.23, 3, trim)
        if (h > 4) sashWindow(k, dx, 3.841, 0.074, 1.117, 1.23, 3, trim)
      }
    })
  }
  for (const x of [7.479, 13.443, 22.004, 28.087])
    k.box(x, 2.239, -9.129, 0.159, 5.421, 5.714, x < 14 ? chalk : ochre)
  k.box(0.275, 1.32, -9.132, 0.147, 3.637, 5.655, chalk)
}

export default {
  id: 'w135978066',
  name: 'The Green Dragon',
  aliases: ['Green Dragon Inn', '5 Water Street', 'Chesterton Green Dragon'],
  view: [1928.24, -1521.22, 1912.91, -1543.28, 3.54],
  eaves: 4.98,
  roofRise: 3.41,
  roof: tiles,
  wall: chalk,
  mass(k, site) {
    if (site.points.length !== 8) return false
    const level = foundationLevel(site)
    const grade = (x: number, z: number) =>
      k.scope === 'building' ? 0 : terrainHeight(...dragonPoint(x, z)) - level + 0.031
    k.at(origin[0], 0, origin[1], yaw, () => {
      returns(k)
      houses(k)
      pub(k)
      greenDragonRoofs(k)
      greenDragonRooms(k, grade)
    })
    return true
  },
} satisfies BuildingDetail
