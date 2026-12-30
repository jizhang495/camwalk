import type { Vec2 } from '../../geo'
import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { buildingLevel, wallFooting } from '../foundations'
import { length, yawOf } from '../streetPlan'
import { block, disc, face, rect, ring } from '../regional/judgeParts'
import {
  balcony,
  brick,
  cap,
  cornice,
  courseStone,
  drain,
  dress,
  guildCourses,
  guildWall,
  lowerLight,
  upperBay,
} from '../guildhallBays'

// Cowles-Voysey's seven projecting bays and two wings, looking south.
// Hogweard, September 2020, and N Chadwick, November 2017 and December 2021.
// https://commons.wikimedia.org/wiki/File:Cambridge_Guildhall.jpg
// https://www.geograph.org.uk/photo/5711938
// https://www.geograph.org.uk/photo/7193748
const coping = 'metal:#70675f'
const sides = [-1, 1]
// The short returns sit just ahead of the surveyed shell's end caps.
const returnDepth = 0.091
const courseDepth = 0.077
const sillDepth = 0.192
const north = guildCourses(3.175, 4.064, 1.11)

// Roman indices stand proud of the light dial. The two hands, like
// the flag above, are fixed architectural details.
function clock(k: Kit, x: number) {
  const y = 17.742
  const ink = 'metal:#443930'
  // The dial sits in a low pair of scrolls, clearest from the east.
  for (const s of sides) {
    const point = (u: number, h: number): [number, number, number] => [x + s * u, h, 0.249]
    const shoulders = [point(0.42, 16.424), point(1.91, 16.424), point(1.487, 17.603), point(0.982, 17.991)]
    face(k, s > 0 ? shoulders : shoulders.reverse(), dress)
    const u = x + s * 1.426
    disc(k, u, 17.452, 0.258, 0.211, cap, 10)
    ring(k, u, 17.452, 0.263, 0.095, 0.146, 'honedStone:#8b795e', 10)
  }
  k.cyl(x, y, 0.169, 1.255, 1.255, 0.316, dress, 32, Math.PI / 2)
  // Green flashing over the projecting housing, seen edge-on from the
  // west of the square in the 2020 photograph.
  const cover = 'metal:#648078'
  const hood = (i: number, z: number): [number, number, number] => [
    x + Math.cos((i * Math.PI) / 16) * 1.286,
    y + Math.sin((i * Math.PI) / 16) * 1.286,
    z,
  ]
  for (let i = 0; i < 16; i++)
    face(k, [hood(i, 0.013), hood(i + 1, 0.013), hood(i + 1, 0.359), hood(i, 0.359)], cover)
  ring(k, x, y, 0.359, 1.214, 1.286, cover, 16, Math.PI)
  disc(k, x, y, 0.341, 1.113, 'honedStone:#ccc8b9', 32)
  ring(k, x, y, 0.35, 1.084, 1.153, ink, 32)
  ring(k, x, y, 0.352, 0.72, 0.746, ink, 32)
  const hours = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  for (const [i, letters] of hours.entries()) {
    const a = (i * Math.PI) / 6
    const at = (u: number, v: number): [number, number, number] => [
      x + Math.sin(a) * v + Math.cos(a) * u,
      y + Math.cos(a) * v - Math.sin(a) * u,
      0.366,
    ]
    for (let j = 0; j < letters.length; j++) {
      const u = (j - (letters.length - 1) / 2) * 0.104
      const glyph = letters[j]
      const stroke = (l: number, r: number) =>
        face(k, [at(l - 0.015, 0.77), at(l + 0.015, 0.77), at(r + 0.015, 1.037), at(r - 0.015, 1.037)], ink)
      if (glyph === 'I') stroke(u, u)
      else for (const s of sides) stroke(glyph === 'X' ? u - s * 0.045 : u, u + s * 0.045)
    }
  }
  for (const [a, r] of [
    [0.347, 0.622],
    [1.324, 0.91],
  ])
    k.box(
      x + Math.sin(a) * r * 0.43,
      y + Math.cos(a) * r * 0.43,
      0.414,
      0.066,
      1.14 * r,
      0.038,
      'enamel:#872f28',
      0,
      0,
      -a
    )
  disc(k, x, y, 0.452, 0.089, ink)
}

function attic(k: Kit, w: number, step: number, front: boolean) {
  const mid = w / 2
  const parapet = (a: number, b: number, top: number) => {
    k.box((a + b) / 2, (17.58 + top) / 2, -0.35, b - a, top - 17.58, 0.7, brick)
    k.box((a + b) / 2, top, 0.025, b - a + 0.08, 0.106, 0.28, coping)
  }
  // The easternmost balusters sit below a step in the high parapet.
  if (front) {
    const edge = mid - 2.5 * step
    parapet(0, edge, 18.53)
    parapet(edge, w, 19.1)
  } else parapet(0, w, 18.53)
  cornice(k, 0, w, front ? 16.31 : 16.19)
  if (!front) return
  // Six short sections of balustrade punctuate the brick parapet.
  for (let j = -3; j <= 3; j++) {
    if (!j) continue
    const x = mid + step * j
    rect(k, x - 1, x + 1, 16.463, 17.418, 0.077, '#373a37')
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.391
      block(k, [u - 0.071, u + 0.071], [16.485, 17.415], [0.054, 0.168], dress, 'flr')
      block(k, [u - 0.119, u + 0.119], [16.703, 16.992], [0.069, 0.194], cap, 'flru')
    }
    block(k, [x - 1.065, x + 1.065], [16.39, 16.485], [0.067, 0.242], dress, 'ft')
  }
  block(k, [0, w], [17.389, 17.509], [-0.01, 0.189], dress, 'ftu')
  clock(k, mid)
  k.rod(mid, 18.6, -0.277, mid, 24.6, -0.277, 0.043, 'metal:#c7bfb6')
  k.tri([mid, 24.49, -0.277], [mid, 23.37, -0.277], [mid + 2.03, 23.11, -0.42], '#507f9d')
  k.tri([mid, 24.49, -0.277], [mid + 2.03, 23.11, -0.42], [mid + 1.87, 24.2, -0.368], '#507f9d')
}

// Keep the porch, door leaves and passage through the rail on the same
// axis as the old physical detail. The crest is simplified in relief.
// https://www.geograph.org.uk/photo/3901416
function porch(k: Kit, mid: number) {
  k.box(mid, 2.042, 0.8, 6.06, 4.084, 1.668, cap)
  k.box(mid, 1.611, 1.634, 2.817, 3.22, 0.05, '#221e1d')
  for (const s of sides) {
    k.box(mid + s * 1.53, 1.68, 1.707, 0.344, 3.32, 0.27, cap)
    k.box(mid + s * 0.636, 1.596, 1.68, 1.204, 3.064, 0.083, '#46302a')
    for (const y of [0.74, 2.27])
      k.box(mid + s * 0.636, y, 1.728, 1.011, 1.195, 0.05, y === 0.74 ? '#342220' : 'glass:#454546')
    k.box(mid + s * 0.132, 1.517, 1.806, 0.046, 0.42, 0.073, 'metal:#dbb981')
    for (let j = 0; j < north.beds.length - 1; j++) {
      const u = mid + s * 2.367
      const stone = courseStone(j, 3 + s)
      const bed: Vec2 = [north.beds[j] + 0.012, north.beds[j + 1] - 0.012]
      block(k, [u - 0.628, u + 0.628], bed, [1.609, 1.678], stone, 'flrt')
      const edge = mid + s * 3.035
      block(k, [edge - 0.026, edge + 0.026], bed, [0.055, 1.678], stone, s < 0 ? 'lf' : 'rf')
    }
    k.box(mid + s * 2.36, 0.16, 1.604, 1.35, 0.351, 0.273, 'honedStone:#88796b')
  }
  k.box(mid, 3.251, 1.711, 3.6, 0.202, 0.301, cap)
  k.sign(mid, 3.63, 1.675, 2.55, 0.337, 'THE GUILDHALL', '#cebf9e', '#342d25')
  balcony(k, mid - 3.83, mid + 3.83, 2.1, 1)
  balcony(k, mid - 14.61, mid - 3.83, 0.89, 3, true, false)
  balcony(k, mid + 3.83, mid + 14.61, 0.89, 3, false, true)
  // The city shield on the centre of the bronze rail.
  k.box(mid, 4.7, 2.175, 0.688, 0.648, 0.111, 'enamel:#365469')
  k.box(mid, 4.95, 2.24, 0.68, 0.147, 0.031, 'enamel:#934439')
  k.tri([mid - 0.34, 4.389, 2.237], [mid, 4.222, 2.237], [mid + 0.34, 4.389, 2.237], 'enamel:#365469')
  const gold = 'metal:#d5b577'
  for (const s of sides) {
    k.box(mid + s * 0.456, 4.697, 2.188, 0.123, 0.687, 0.107, gold, 0, 0, s * 0.193)
    k.box(mid + s * 0.479, 4.685, 2.244, 0.377, 0.097, 0.05, gold, 0, 0, s * 0.78)
    k.box(mid + s * 0.222, 4.693, 2.238, 0.076, 0.215, 0.022, gold)
  }
  k.box(mid, 4.59, 2.241, 0.585, 0.07, 0.026, gold)
  k.box(mid, 4.712, 2.24, 0.132, 0.249, 0.03, gold)
}

function elevation(k: Kit, w: number, base: number, front: boolean) {
  const mid = w / 2
  // Allow for the broader piers flanking the central balcony.
  const pitch = front ? (w - 3.827) / 7 : w
  const end = front ? 3 : 0
  const wrap = front ? returnDepth + courseDepth : 0
  guildWall(k, -wrap, w + wrap, base, north, 17.62, front ? [1, 1] : [0, 0])
  for (let i = -end; i <= end; i++) {
    const x = mid + pitch * i
    if (!front || i !== 0) lowerLight(k, x, front ? 1.804 : 1.394, north.head, 7 + i)
    upperBay(k, x, pitch, 4 + i, front, !front)
  }
  // The sill course returns around the narrower, higher-set end lights.
  if (front)
    for (const side of sides) {
      const end = returnDepth + sillDepth
      block(k, side < 0 ? [-end, 1.941] : [w - 1.941, w + end], [4.856, 4.961], [0.033, sillDepth], cap, 'ftu')
    }
  else block(k, [0, w], [4.856, 4.961], [0.033, 0.192], cap, 'ftu')
  attic(k, w, pitch, front)
  if (!front) return
  for (const s of sides) drain(k, mid + s * pitch * 2.5, base, 16.11)
  porch(k, mid)
}

export default {
  id: 'w5094872',
  name: 'Cambridge Guildhall',
  // The eastern wing already supplies its own brick backing.
  shopOpenings: [{ from: [115.91, -39.06], to: [135.14, -50.29], span: [0.173, 0.686], head: 2.98 }],
  aliases: ['guildhall', 'guild hall', 'cambridge guild hall'],
  view: [91, -120, 121, -107, 9.275],
  wall: brick,
  extra(k, site) {
    const point = site.points
    const level = buildingLevel(site.id)
    // Indices 13–21 are subdivisions around the entrance. The seven
    // bays share one datum and pitch across this whole section.
    const wall = (a: Vec2, b: Vec2, main = false) => {
      const base = k.scope === 'building' ? 0 : wallFooting(a, b, level, 0)
      k.at(a[0], 0, a[1], yawOf(a, b), () => elevation(k, length(a, b), base, main))
    }
    wall(point[10], point[11])
    wall(point[12], point[22], true)
    wall(point[23], point[24])
    for (const [i, j] of [
      [11, 12],
      [22, 23],
    ]) {
      const a = point[i],
        b = point[j],
        w = length(a, b)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        k.at(0, 0, returnDepth, 0, () => {
          const corner: Vec2 = i === 11 ? [0, 1] : [1, 0]
          const span = (depth: number): Vec2 => [-corner[0] * depth, w + corner[1] * depth]
          guildWall(k, ...span(courseDepth), -0.112, north, 18.472, corner)
          block(k, span(sillDepth), [4.856, 4.961], [0.033, sillDepth], cap, 'ftu')
        })
        cornice(k, 0, w, 16.224)
      })
    }
  },
} satisfies BuildingDetail
