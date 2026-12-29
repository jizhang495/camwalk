import type { Kit } from '../kit'
import { slope } from '../regional/barnabasChurch'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'
import { gateRadius, gateDepth, spring } from './gibbsPassage'

// Fellows' Building. Tyack, fig. 6, and the restoration photographs.
// https://georgiangroup.org.uk/wp-content/uploads/2020/10/GGJ_2019_05_Tyack.pdf#page=9
// https://thomann-hanry.co.uk/projects/kings-college/
// https://commons.wikimedia.org/wiki/File:King%27s_College_-_Gibbs%27_Building.jpg
// The shared Portland map already supplies the warmth of the stone.
const stone = 'portland:#eef5ff'
const light = 'portland:#fcfcff'
const worn = 'portland:#c1c1c0'
const joint = 'portland:#888581'
const paint = '#ebeae6'
const sides = [-1, 1]
type Point = [number, number, number]

function pediment(k: Kit, y: number, z: number, w: number, rise: number) {
  k.tri([-w / 2, y, z], [w / 2, y, z], [0, y + rise, z], stone)
  k.tri([-w / 2, y, -0.2], [0, y + rise, -0.2], [w / 2, y, -0.2], worn)
  k.box(0, y, z - 0.18, w + 0.21, 0.24, 0.83, light)
  k.box(0, y - 0.18, z - 0.19, w, 0.12, 0.69, worn)
  for (const s of sides) {
    const angle = -s * Math.atan2(rise, w / 2)
    k.box((s * w) / 4, y + rise / 2, z / 2 - 0.1, Math.hypot(w / 2, rise), 0.16, z + 0.2, stone, 0, 0, angle)
    for (const [dy, depth, height, tint] of [
      [-0.1, 0.56, 0.14, worn],
      [0.05, 0.79, 0.18, light],
      [0.18, 0.87, 0.09, stone],
    ] as const)
      k.box(
        (s * w) / 4,
        y + rise / 2 + dy,
        z - 0.21,
        Math.hypot(w / 2, rise) + 0.12,
        height,
        depth,
        tint,
        0,
        0,
        angle
      )
  }
}

// The long elevations in chapel/west.jpg and chapel/south.jpg show nine over
// six lights above the rustication, six over six below it. Partition the glass
// at each bar so depth precision across the Backs cannot erase the grid.
function sash(k: Kit, x: number, sill: number, height: number, floor: number) {
  const w = floor === 2 ? 1.15 : 1.11
  const y = sill + height / 2
  const top = sill + height
  const rows = floor ? 5 : 4
  const rail = (j: number) => (j === 0 || j === 2 || j === rows ? 0.065 : 0.032)
  const bright = Math.abs(Math.round(x * 3 + floor)) % 4 === 1
  const glass = floor ? (bright ? 'glass:#72838f' : 'glass:#526578') : 'glass:#404d58'
  const z = 0.252
  for (let j = 0; j <= rows; j++) {
    const v = sill + (height * j) / rows
    k.box(x, v, z, w, rail(j), j === 2 ? 0.074 : 0.049, paint)
    if (j === rows) break
    const b = v + rail(j) / 2
    const t = v + height / rows - rail(j + 1) / 2
    for (let i = 0; i < 3; i++) {
      const l = x - w / 2 + (w * i) / 3 + (i ? 0.016 : 0.036)
      const r = x - w / 2 + (w * (i + 1)) / 3 - (i === 2 ? 0.036 : 0.016)
      windowGlass(k, (l + r) / 2, (b + t) / 2, z, r - l, t - b, 0, j < 2, glass)
    }
  }
  for (const s of sides) {
    k.box(x + s * (w / 2 + 0.021), y, 0.138, 0.114, height + 0.05, 0.284, paint)
    panel(k, x + (s * w) / 6, y, z, 0.032, height, paint)
    if (floor) {
      k.box(x + s * (w / 2 + 0.18), y, 0.124, 0.209, height + 0.24, 0.324, stone)
      k.box(x + s * (w / 2 + 0.255), y, 0.28, 0.083, height + 0.28, 0.093, light)
    }
  }
  k.box(x, sill - 0.103, 0.181, w + 0.65, 0.17, 0.471, light)
  k.box(x, top + 0.152, 0.132, w + 0.553, 0.243, 0.326, stone)
  if (floor === 1) {
    k.box(x, top + 0.327, 0.161, w + 0.671, 0.127, 0.396, worn)
    k.box(x, top + 0.433, 0.2, w + 0.806, 0.126, 0.501, light)
  }
  k.box(x, top + 0.225, 0.219, 0.347, 0.45, 0.398, light)
  if (floor !== 2)
    for (const s of sides) k.box(x + s * 0.185, top + 0.277, 0.242, 0.085, 0.475, 0.31, light, 0, 0, -s * 0.178)
}

function cellar(k: Kit, x: number) {
  for (const i of [-1, 0, 1]) k.box(x + i * 0.38, 0.32, 0.186, 0.343, 0.433, 0.149, 'glass:#33393b')
  for (const s of sides) panel(k, x + s * 0.19, 0.32, 0.261, 0.037, 0.433, worn)
  k.box(x, 0.553, 0.197, 1.203, 0.084, 0.236, joint)
}

function oculus(k: Kit, h: number) {
  const y = h + 1.29
  const point = (i: number, r: number, z: number): Point => [
    r * Math.cos((i * Math.PI) / 8),
    y + r * Math.sin((i * Math.PI) / 8),
    z,
  ]
  for (let i = 0; i < 16; i++) {
    const a = point(i, 0.51, 0.576)
    const b = point(i + 1, 0.51, 0.576)
    const c = point(i, 0.688, 0.691)
    const d = point(i + 1, 0.688, 0.691)
    k.tri([0, y, 0.576], a, b, 'glass:#495970')
    k.tri(a, c, d, light)
    k.tri(a, d, b, light)
    k.tri(c, point(i, 0.697, 0.465), d, worn)
    k.tri(d, point(i, 0.697, 0.465), point(i + 1, 0.697, 0.465), worn)
  }
  for (let i = 0; i < 4; i++) k.box(0, y, 0.598, 1.03, 0.031, 0.048, paint, 0, 0, (i * Math.PI) / 4)
}

// EA 1 m profiles show two low ridges with a valley between them, hipped
// ends and a higher transverse roof between the pediments. The flat deck
// stays at gutter level beneath the balustrade.
function roofs(k: Kit, h: number) {
  const tile = 'slate:#898988'
  const edge = gateDepth / 2 - 0.17
  for (const s of sides)
    for (const t of sides) {
      const ridge: Point = [s * 32.4, h + 1.72, (t * edge) / 2]
      const join: Point = [s * 1.07, h + 1.72, (t * edge) / 2]
      const far = (z: number): Point => [s * 35.7, h - 0.01, z]
      const valley = (z: number): Point => [s * 4.9, h - 0.01, z]
      slope(k, [far(0), far(t * edge), ridge], tile)
      for (const z of [0, t * edge]) slope(k, [valley(z), far(z), ridge, join], tile)
      // Keep transverse courses parallel to the ridge up to each valley.
      const crown: Point = [0, h + 2.2, join[2]]
      for (const z of [0, t * edge]) slope(k, [[0, h + 2.2, z], crown, join, valley(z)], tile)
    }

  // The east photograph and survey support fewer stacks on the court pitch.
  for (const s of sides)
    for (const t of sides)
      for (const x of t > 0 ? [3.7, 11.55, 19.38, 27.2] : [3.7, 19.38]) {
        const z = (t * edge) / 2
        const top = h + (t > 0 ? 4.5 : 3.94)
        k.box(s * x, (top + h) / 2, z, 1.27, top - h, 0.94, stone)
        k.box(s * x, top - 0.21, z, 1.42, 0.154, 1.054, worn)
        k.box(s * x, top - 0.064, z, 1.57, 0.128, 1.21, joint)
      }
}

function stairDoor(k: Kit, x: number) {
  for (let j = 0; j < 3; j++)
    k.box(x, 0.078 + j * 0.154, 0.618 - j * 0.15, 2.86 - j * 0.2, 0.159, 1.315 - j * 0.304, worn)
  k.box(x, 1.975, 0.109, 1.93, 3.06, 0.22, '#241f1c')
  for (const s of sides) {
    const u = x + s * 0.407
    k.box(u, 1.717, 0.223, 0.803, 2.515, 0.084, '#48362c')
    for (const y of [0.923, 1.713, 2.503]) {
      k.box(u, y, 0.267, 0.611, 0.65, 0.036, '#251d19')
      k.box(u, y, 0.285, 0.513, 0.551, 0.054, '#574031')
    }
    k.ball(x + s * 0.121, 1.363, 0.352, 0.055, 0.055, 0.062, 'metal:#c8a266')
    for (let j = 0; j < 7; j++)
      k.box(x + s * 1.071, 0.664 + j * 0.434, 0.188, j % 2 ? 0.32 : 0.49, 0.411, 0.436, stone)
  }
  k.box(x, 3.247, 0.219, 1.638, 0.446, 0.044, 'glass:#536366')
  for (let j = -2; j <= 2; j++) k.box(x + j * 0.323, 3.247, 0.26, 0.032, 0.456, 0.044, paint)
  k.box(x, 3.644, 0.178, 2.404, 0.329, 0.404, stone)
  k.box(x, 3.858, 0.226, 2.707, 0.149, 0.554, light)
}

// The gatehall is open to the back lawn. Each side builds half its vault.
// Above the Doric order the lunette is divided into three lights.
function arch(k: Kit, y: number, z: number, r: number, tint?: string) {
  let p: Point = [r, y, z]
  for (let i = 1; i <= 24; i++) {
    const angle = (i * Math.PI) / 24
    const q: Point = [r * Math.cos(angle), y + r * Math.sin(angle), z]
    if (tint) k.tri([0, y, z], p, q, tint)
    else {
      const top = y + r + 0.08
      k.tri(p, q, [p[0], top, z], stone)
      k.tri([p[0], top, z], q, [q[0], top, z], stone)
      const end = -gateDepth / 2 - 0.055
      k.tri(p, [p[0], p[1], end], q, joint, [
        [0, i * 0.365],
        [end, i * 0.365],
        [0, (i + 1) * 0.365],
      ])
      k.tri(q, [p[0], p[1], end], [q[0], q[1], end], joint, [
        [0, (i + 1) * 0.365],
        [end, i * 0.365],
        [end, (i + 1) * 0.365],
      ])
      for (const depth of [-0.14, -3.54]) k.rod(p[0], p[1], depth, q[0], q[1], depth, 0.091, worn, 8)
    }
    k.rod(...p, ...q, 0.161, light)
    const mid = angle - Math.PI / 48
    k.box(
      (r + 0.258) * Math.cos(mid),
      y + (r + 0.258) * Math.sin(mid),
      z - 0.092,
      0.288,
      (r + 0.28) * 0.132,
      0.332,
      stone,
      0,
      0,
      mid
    )
    p = q
  }
}

function centre(k: Kit, h: number) {
  const r = gateRadius
  arch(k, spring, 0.337, r)
  for (const s of sides) {
    k.box(s * (r + 0.104), spring / 2, -gateDepth / 4, 0.21, spring, gateDepth / 2 + 0.065, joint)
    for (const depth of [-0.14, -3.54]) {
      k.box(s * r, spring / 2, depth, 0.235, spring, 0.247, worn)
      k.box(s * r, spring - 0.07, depth, 0.378, 0.15, 0.422, stone)
    }
    k.box(s * r, 0.234, -gateDepth / 4, 0.243, 0.468, gateDepth / 2, worn)
    k.box(s * r, spring / 2, 0.333, 0.337, spring, 0.416, light)
    k.box(s * (r + 0.126), spring, 0.383, 0.751, 0.234, 0.577, stone)
    const x = s * 3.977
    k.box(x, 0.313, 0.589, 1.264, 0.626, 1.176, worn)
    k.cyl(x, 3.809, 0.624, 0.414, 0.537, 6.174, stone, 20)
    for (const [y, radius] of [
      [0.65, 0.605],
      [0.817, 0.565],
      [6.656, 0.459],
      [6.834, 0.545],
    ])
      k.cyl(x, y, 0.624, radius, radius, 0.158, light, 20)
    k.box(x, 6.998, 0.624, 1.203, 0.201, 1.183, light)
  }
  k.box(0, 6.729, 0.436, 0.537, 0.754, 0.573, light)
  k.box(0, 7.606, 0.591, 9.225, 1.052, 1.189, stone)
  k.box(0, 7.401, 0.649, 9.336, 0.124, 1.264, light)
  for (let j = -4; j <= 4; j++) {
    k.box(j, 7.709, 1.204, 0.388, 0.507, 0.112, worn)
    for (const d of [-0.126, 0, 0.126]) k.box(j + d, 7.709, 1.262, 0.074, 0.506, 0.065, light)
  }
  pediment(k, 8.221, 1.221, 9.681, 1.873)
  arch(k, 10.773, 0.321, 2.33, 'glass:#65777e')
  k.box(0, 10.711, 0.352, 5.411, 0.214, 0.411, light)
  for (let j = -5; j <= 5; j++) {
    const x = j * 0.397
    const dy = Math.sqrt(2.33 ** 2 - x * x)
    const pier = Math.abs(j) === 2
    k.box(x, 10.773 + dy / 2, 0.37, pier ? 0.201 : 0.039, dy, pier ? 0.19 : 0.051, pier ? stone : paint)
  }
  for (const dy of [0.48, 0.96, 1.44, 1.92])
    k.box(0, 10.773 + dy, 0.351, 2 * Math.sqrt(2.33 ** 2 - dy * dy), 0.043, 0.047, paint)
  pediment(k, h + 0.128, 0.471, 15.717, 2.894)
}

function balustrade(k: Kit, x: number, w: number, h: number) {
  for (const y of [h + 0.117, h + 1.058]) k.box(x, y, 0.031, w, 0.199, 0.477, stone)
  const n = Math.round(w / 0.483)
  for (let j = 0; j <= n; j++) {
    const u = x + w * (j / n - 0.5)
    if (j % 9 === 0 || j === n) {
      k.box(u, h + 0.594, 0.028, 0.594, 0.839, 0.483, stone)
      k.box(u, h + 1.103, 0.03, 0.684, 0.183, 0.588, light)
    } else {
      k.cyl(u, h + 0.609, 0.037, 0.083, 0.135, 0.795, stone, 8)
      k.cyl(u, h + 0.472, 0.037, 0.133, 0.173, 0.221, light, 8)
    }
  }
}

export default {
  id: 'w12688565',
  name: "Gibbs' Building",
  view: [-58.4, -21.3, -99.45, -30.83, 7.62],
  wall: stone,
  roofRise: 0,
  extra(k, _site, h) {
    // Same centreline as gibbsPassage. Along +X towards the south, +Z to the Backs.
    k.at(-106.36, 0, -28.75, Math.atan2(-71.7, 7.6), () => roofs(k, h))
  },
  facade(k, { w, h, yaw }) {
    const long = w > 55
    const court = Math.sin(yaw) > 0.85
    const band = (y: number, z: number, height: number, depth: number, tint: string) => {
      if (!long) return k.box(0, y, z, w, height, depth, tint)
      const half = w / 2 - gateRadius
      for (const s of sides) k.box(s * (gateRadius + half / 2), y, z, half, height, depth, tint)
    }
    band(2.216, 0.018, 4.432, 0.139, joint)
    for (let j = 0; j < 11; j++) band((j + 0.5) * 0.402, 0.078, 0.372, 0.151, j < 2 ? worn : stone)
    // Break the plinth and string course at the actual openings.
    function course(y: number, from: number, to: number) {
      const x = (from + to) / 2
      k.box(x, y, 0.116, to - from, 0.185, 0.338, worn)
      k.box(x, y + 0.144, 0.118, to - from, 0.157, 0.483, light)
    }
    const end = w / 2 + 0.194
    for (const y of [h - 0.727, h - 0.174]) course(y, -end, end)
    if (!long) {
      course(0.697, -end, end)
      course(4.436, -end, end)
    }
    for (const s of sides) {
      if (long) {
        const run = (y: number, a: number, b: number) => course(y, s > 0 ? a : -b, s > 0 ? b : -a)
        run(4.436, 3.922, end)
        if (court) {
          run(0.697, 3.922, 14.24)
          run(0.697, 16.328, 27.629)
          run(0.697, 29.717, end)
        } else run(0.697, 3.922, end)
      }
      for (const u of long ? [w / 2 - 0.436, 7.373] : [w / 2 - 0.436])
        for (let j = 0; j < 17; j++)
          k.box(s * u, 4.694 + (j + 0.5) * 0.526, 0.074, j % 2 ? 0.712 : 1.075, 0.497, 0.307, stone)
      if (long) balustrade(k, s * (w / 4 + 3.761), w / 2 - 7.972, h)
    }
    if (long) {
      centre(k, h)
      if (!court) oculus(k, h)
    } else balustrade(k, 0, w - 0.481, h)

    // Keep the surveyed stair axes E/F and G/H on the court. Across the
    // lawn each wing has seven evenly spaced windows outside the quoins.
    const offsets = !long
      ? [0, 4.369]
      : court
        ? [5.992, 9.722, 12.476, 15.284, 19.723, 24.191, 28.673, 33.132]
        : [5.6, 9.72, 13.63, 17.54, 21.45, 25.36, 29.27, 33.18]
    for (const offset of offsets)
      for (const s of offset ? sides : [0]) {
        const x = s * offset
        if (court && (offset === offsets[3] || offset === offsets[6])) stairDoor(k, x)
        else {
          sash(k, x, 1.166, 2.325, 0)
          if (long) cellar(k, x)
        }
        sash(k, x, 5.427, 3.064, 1)
        sash(k, x, 10.692, 2.245, 2)
      }
    return true
  },
} satisfies BuildingDetail
