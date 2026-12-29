import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import {
  arch,
  cornice,
  dormer,
  iron,
  ketton,
  lantern,
  pitch,
  rail,
  roof,
  sash,
  sides,
  staircase,
  strip,
  trim,
  weathered,
} from './clareOldCourt'

// Grumbold's north range. The line of the door and bell turret also passes
// through the south stair. The two halves have quite different fenestration.
// https://www.cambridge2000.com/cambridge2000/html/0009/P9062413.html
// https://commons.wikimedia.org/wiki/File:Clare_College_-_geograph.org.uk_-_3788489.jpg
const door = -0.136
const library = [-20.97, -17.16, -13.37, -9.63, -6.497, -3.414]
const hall = [4.17, 8.494, 12.838, 17.253]
// The north wall and its stacks are a muted russet with pale joints.
// Compensate for the red already present in the stretcher maps.
// https://www.geograph.org.uk/photo/7790512 and /photo/712555
const brick = 'brick:#c2f6ff:#a89e8f:0.85'
const fired = 'brick:#a8cfd8:#8e8479:0.85'

function porch(k: Kit) {
  // Compress the splayed flight into the threshold until a walkable stair
  // can be added to the collision map in front of the entrance.
  for (let i = 0; i < 6; i++)
    k.box(0, 0.032 + i * 0.157, 0.105 - 0.013 * i, 5.101 - i * 0.364, 0.164, 0.281 - 0.025 * i, trim)
  k.box(0, 1.921, 0.052, 1.625, 2.243, 0.095, '#472519')
  arch(k, 0, 3.04, 0.102, 0.815, 0.806, 0.239, '#291f1a', ketton, true)
  for (const s of sides) {
    k.box(s * 0.398, 1.936, 0.113, 0.701, 1.945, 0.056, '#69402a')
    for (const y of [1.409, 2.398]) k.box(s * 0.398, y, 0.132, 0.565, 0.811, 0.063, '#55311f')
    k.box(s * 0.121, 1.974, 0.185, 0.053, 0.301, 0.062, 'metal:#bd904b')
    k.box(s * 1.064, 2.521, 0.061, 0.446, 3.364, 0.225, ketton)
    k.box(s * 1.03, 3.079, 0.141, 0.598, 0.145, 0.297, weathered)
    k.box(s * 1.061, 4.003, 0.209, 0.607, 0.247, 0.424, trim)
    k.box(s * 1.792, 1.531, 0.209, 1.398, 0.063, 0.064, iron, 0, 0, -s * 0.566)
    for (const n of [0, 1, 2])
      k.box(s * (1.213 + n * 0.591), 1.269 - n * 0.39, 0.209, 0.052, 1.306, 0.058, iron)
    // Broken pediment either side of the arms.
    k.box(s * 0.923, 4.713, 0.318, 1.412, 0.189, 0.384, trim, 0, 0, -s * 0.447)
    k.box(s * 0.488, 4.957, 0.338, 0.195, 0.474, 0.314, ketton, 0, 0, s * 0.45)
  }
  k.box(0, 4.249, 0.194, 3.046, 0.303, 0.478, ketton)
  k.box(0, 4.412, 0.267, 3.265, 0.105, 0.559, trim)
  k.cyl(0, 4.974, 0.344, 0.357, 0.357, 0.293, weathered, 8, Math.PI / 2)
  k.cyl(0, 4.974, 0.505, 0.278, 0.278, 0.067, 'metal:#b69250', 8, Math.PI / 2)
  for (let i = 0; i < 3; i++) k.box(0, 4.839 + 0.123 * i, 0.554, 0.363, 0.053, 0.053, '#83372c')
  k.ball(0, 5.436, 0.307, 0.19, 0.249, 0.18, trim)
  k.box(-0.278, 4.343, 0.716, 0.649, 0.066, 0.496, iron)
  k.box(-0.579, 4.019, 0.886, 0.279, 0.493, 0.231, '#a4a094')
  k.box(-0.579, 4.281, 0.886, 0.364, 0.11, 0.332, iron)
}

// Taper the trained climbers towards their roots. The foliage follows a
// shallow curved trellis, with a different edge for each of the eight bays.
function climber(k: Kit, x: number, w: number) {
  type Point = [number, number, number]
  const spread = [0.41, 0.65, 0.84, 0.87, 0.94, 0.88, 1, 0.931, 0.954, 0.878, 0.958, 0.843, 0.392]
  const rows = spread.map((width, i): Point[] => {
    const phase = 1.78 * x + i * 2.768
    const y = 0.017 + (i / 12) * (4.226 + 0.134 * Math.cos(x))
    const left = (w * width) / 2 + 0.098 * Math.cos(phase)
    const right = (w * width) / 2 + 0.087 * Math.sin(phase)
    return [
      [x - left, y, 0.041],
      [x - left * 0.855, y + 0.062 * Math.sin(phase), 0.209],
      [x + 0.081 * Math.cos(phase), y + 0.075, 0.244],
      [x + right * 0.886, y + 0.063 * Math.cos(phase), 0.22],
      [x + right, y, 0.062],
    ]
  })
  // Keep the centre on the wall's texture grid and measure around each
  // curved row in plan so the narrow returns get their full width.
  const uv = rows.map((row) => {
    const span = (j: number) => Math.hypot(row[j][0] - row[j - 1][0], row[j][2] - row[j - 1][2])
    const centre = row[2][0]
    const left = centre - span(2)
    const right = centre + span(3)
    return [left - span(1), left, centre, right, right + span(4)].map((u, j): Vec2 => [u, row[j][1]])
  })
  const tint = Math.cos(x) > 0 ? 'foliage:#648138' : 'foliage:#7c8946'
  for (let i = 1; i < rows.length; i++)
    for (let j = 1; j < 5; j++) {
      const a = rows[i - 1][j - 1],
        b = rows[i - 1][j],
        c = rows[i][j],
        d = rows[i][j - 1]
      const lower = uv[i - 1],
        upper = uv[i]
      k.tri(a, b, c, tint, [lower[j - 1], lower[j], upper[j]])
      k.tri(a, c, d, tint, [lower[j - 1], upper[j], upper[j - 1]])
    }
}

function hallLight(k: Kit, x: number) {
  // Two leaded lights and a high transom, over a blind stone panel.
  k.box(x, 7.384, 0.027, 2.881, 5.344, 0.121, weathered)
  k.box(x, 7.346, 0.082, 2.519, 4.953, 0.074, 'leaded:#495563')
  for (let i = 1; i <= 6; i++) strip(k, x, 4.869 + i * 0.698, 0.132, 2.514, 0.031, iron)
  k.box(x, 7.367, 0.132, 0.151, 5.125, 0.165, trim)
  k.box(x, 8.579, 0.13, 2.631, 0.125, 0.165, trim)
  k.box(x, 4.738, 0.133, 3.014, 0.157, 0.322, trim)
  k.box(x, 2.673, 0.035, 2.802, 3.115, 0.105, weathered)
  k.box(x, 2.655, 0.088, 2.631, 2.968, 0.058, 'stone:#e1c69b')
}

function court(k: Kit, w: number) {
  rail(k, 0, w, 12)
  const chapel = 21.466
  // The ashlar bands stop at the two doorways.
  for (const [left, right] of [
    [-w / 2, door - 1.313],
    [door + 1.313, chapel - 1.094],
  ]) {
    const u = (left + right) / 2
    k.box(u, 0.048, 0.029, right - left, 1.612, 0.131, 'stone:#d9bc93')
    k.box(u, 0.874, 0.079, right - left, 0.141, 0.214, trim)
    k.box(u, 4.62, 0.112, right - left, 0.147, 0.309, trim)
  }
  const bays = [...library, door, ...hall, chapel]
  for (const [i, x] of bays.entries()) {
    const wide = hall.includes(x)
    if (i) {
      const pier = 0.5 * (bays[i - 1] + x)
      k.box(pier, 5.862, 0.035, 0.579, 9.928, 0.192, ketton)
      k.box(pier, 10.591, 0.091, 0.735, 0.142, 0.216, trim)
    }
    k.box(x, 10.231, 0.073, wide ? 3.487 : 2.412, 0.243, 0.248, ketton)
    if (wide) hallLight(k, x)
    else sash(k, x, 7.869, x === door ? 1.504 : 1.377, 4.019)
    if (x === door) k.at(door, 0, 0, 0, () => porch(k))
    else if (x === chapel) staircase(k, x, true)
    else {
      if (!wide) k.at(0, 0, i < 5 ? -0.055 : 0, 0, () => sash(k, x, 2.846, 1.351, 2.203))
      k.box(x, 0.427, 0.093, 1.419, 0.507, 0.097, '#494038')
      k.box(x, 0.424, 0.131, 0.148, 0.557, 0.134, trim)
      for (const s of sides) strip(k, x + s * 0.396, 0.426, 0.155, 0.071, 0.506, iron)
    }
    dormer(k, x, i % 3 === 0)
  }
  for (const x of library.slice(0, 5)) climber(k, x, 2.132)
  for (const x of [2.033, 10.625, 19.399]) climber(k, x, 0.943)
}

// The renovated servery and glazed stair look onto the North Passage.
// https://architecturetoday.co.uk/clare-college-cambridge-witherford-watson-mann-architects/
function screen(k: Kit, w: number, stair: boolean) {
  const bays = stair ? 4 : 13
  const oak = '#bb8753'
  k.box(0, 5.956, 0.073, w - 0.095, 8.794, 0.072, stair ? 'glass:#866858' : 'glass:#687884')
  if (!stair) {
    k.box(0, 3.298, 0.121, w - 0.142, 3.467, 0.048, '#694729')
    for (let i = 1; i < 9; i++) strip(k, 0, 1.572 + i * 0.377, 0.154, w - 0.188, 0.055, oak)
  }
  for (let i = 0; i <= bays; i++) {
    const x = (i / bays - 0.5) * (w - 0.207)
    k.box(x, 5.932, 0.133, i % 4 === 0 ? 0.155 : 0.082, 8.862, 0.21, oak)
  }
  for (const y of stair ? [1.691, 4.618, 7.532, 10.395] : [1.691, 5.041, 10.395])
    k.box(0, y, 0.152, w, 0.195, 0.19, stair ? oak : '#d4c6a9')
}

function chimney(k: Kit, x: number, z: number, width: number, count: number) {
  k.box(x, 13.367, z, width, 4.105, 1.692, brick)
  k.box(x, 15.061, z, width + 0.327, 0.278, 1.964, fired)
  k.box(x, 16.167, z, width - 0.349, 2.201, 1.38, fired)
  k.box(x, 17.245, z, width + 0.031, 0.277, 1.747, brick)
  for (let i = 0; i < count; i++) {
    const u = x + ((i + 0.5) / count - 0.5) * (width - 0.18)
    k.box(u, 16.165, z - 0.718, 0.198, 1.943, 0.267, brick)
    if (count === 2) k.cyl(u, 17.653, z, 0.15, 0.214, 0.635, '#632f24', 8)
  }
}

export default {
  id: 'w139308032',
  name: 'Hall and library of Clare Old Court',
  view: [-155.882, -108.537, -158.701, -136.455, 6.8],
  wall: ketton,
  roof,
  // Match the continuous eaves in the pre- and post-works photographs.
  // The survey places even the eaves above the adjacent stone stacks.
  eaves: cornice + 0.254,
  roofRise: 0,
  facade(k, { w, h, x, z, yaw }) {
    k.at(0, h - cornice, 0, 0, () => {
      if (w > 40) return court(k, w)
      if (z > -144) return // joins to the Lodge and the ante-chapel
      k.box(0, 5.181, 0.006, w, 12.444, 0.097, brick)
      k.box(0, 11.302, 0.041, w, 0.214, 0.277, fired)
      if (w > 19) {
        for (const u of [-6.294, -2.093, 2.132, 6.361]) {
          k.box(u, 7.462, 0.074, 2.276, 4.838, 0.078, 'leaded:#516170')
          k.box(u, 7.504, 0.115, 0.132, 5.012, 0.093, ketton)
          k.box(u, 8.583, 0.12, 2.413, 0.136, 0.103, ketton)
          k.box(u, 4.966, 0.095, 2.514, 0.148, 0.189, trim)
          dormer(k, u)
        }
        k.box(0, 1.937, 0.064, 1.518, 3.412, 0.095, '#553323')
        for (const sign of sides) {
          k.box(sign * 0.799, 1.926, 0.112, 0.192, 3.608, 0.201, ketton)
          for (const y of [1.076, 2.683]) k.box(sign * 0.356, y, 0.126, 0.526, 1.271, 0.083, '#876046')
        }
        k.box(0, 0.147, 0.112, 1.817, 0.206, 0.236, trim)
        k.box(0.105, 1.187, 0.151, 0.097, 0.326, 0.154, iron)
        k.box(0, 3.734, 0.095, 1.929, 0.227, 0.189, ketton)
      } else if (w > 11) {
        screen(k, w, false)
        for (const u of [-4.477, 0.518, 4.135]) dormer(k, u)
      } else if (z < -151 && x < -175) screen(k, w, true)
      else if (Math.abs(Math.sin(yaw)) > 0.93 && x < -174) screen(k, w, true)
      else if (w < 5 && z > -151) {
        k.box(0, 5.522, 0.097, 0.119, 11.357, 0.118, iron)
        k.box(0, 10.967, 0.121, 0.31, 0.271, 0.235, iron)
      }
    })
    return true
  },
  extra(k, { points: p }, h) {
    k.at(0, h - cornice, 0, 0, () => {
      const east: Vec2 = [-136.405, -143.93],
        west: Vec2 = [-182.125, -139.53]
      pitch(k, p[3], p[10], east, west, 2.54)
      pitch(k, p[9], p[5], west, east, 2.54)
      pitch(k, p[5], p[3], east, east, 2.54)
      pitch(k, p[10], p[9], west, west, 2.54)
      chimney(k, -159.945, -148.349, 1.939, 2)
      chimney(k, -176.971, -146.013, 3.625, 6)
      lantern(k, -159.371, -141.691, false)
    })
  },
} satisfies BuildingDetail
