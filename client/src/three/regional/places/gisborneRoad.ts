import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import { yawOf } from '../../streetPlan'
import { coat } from '../homeFinish'
import { homePlans } from '../homePlan'
import { kerb as stone, mown, road as tarred } from '../kerbside'
import type { Place } from '../placePainters'
import { along, boardFence, garageDoor, pave, pitched, shrub } from '../placeParts'
import * as g from './plans/gisborneRoad'

// The end of Gisborne Road and what stands along it beside the homes.
// Photographs, CC BY-SA 2.0:
// https://www.geograph.org.uk/photo/6042076 (February 2019): small round end of the road
//   with a pale kerb, grass between it and the footway, brick wall of 28 with white slabs
//   and three groups of open holes, garage beside 31, grass before it
// https://www.geograph.org.uk/photo/7222176 (July 2022): the wall again, grass and pole
// https://www.geograph.org.uk/photo/8168676 (October 2025): grass and rowans at the kerb,
//   low black post, grass behind the opposite footway
// https://www.geograph.org.uk/photo/8168686 (October 2025): ivy on the front of 7
// Measured in the survey of 11 December 2019: the garage, the conifer and the trees of
// the back gardens. Size and place of the circle follow a camera fitted to the first
// photograph, good to about half a metre.
// Estimates: the wall beyond the third group of holes with the gap for the path, the
// boards beyond it, depth and doors of the garage, where the footways meet at the
// circle, the last metres of footway to 1, and the kind of the garden fences.
const red = coat('brick:#a96a4e').tint,
  slab = 'matte:#e4e2da',
  walk = 'asphalt:#aaa6a0',
  apron = 'asphalt:#8f8c88',
  grass = 'grass:#b3c985'

/** An outline in metres past the end of the road and to the right of it. */
const outline = (...points: Vec2[]) => points.map(([a, right]) => g.past(a, right))
const { beyond, radius } = g.circle
/** Points on the kerb of the circle. Angles run from straight ahead to the right. */
const rim = (from: number, to: number, out = 0, n = 12): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const turn = from + ((to - from) * i) / n
    return [beyond + (radius + out) * Math.cos(turn), (radius + out) * Math.sin(turn)]
  })
/** Where the line of the straight kerb cuts the circle: far end and near end. */
const far = Math.asin(g.kerb / radius),
  near = Math.PI - far

function circle(k: Kit) {
  // It covers the square end of the mapped road. Both sides rise a little, to stay above
  // the last of the raised footways.
  const [start] = rim(near, near)
  pave(k, outline([start[0], -g.kerb], ...rim(-far, far), [start[0], g.kerb]), 0.004, tarred)
  terrain(k, () => {
    for (const s of [-1, 1]) {
      const edge = outline(...rim(s * far, s * near))
      const points = edge.map(([x, z], i): [number, number, number] => [x, i % 12 ? 0.018 : 0.004, z])
      for (let i = 2; i < points.length; i++)
        if (s < 0) k.tri(points[0], points[i - 1], points[i], tarred)
        else k.tri(points[0], points[i], points[i - 1], tarred)
    }
  })
  // Kerb stones, level with the road at the paths and where the straight kerbs come in.
  const low: Vec2[] = [
    [-near, -2.2],
    [2.2, near],
    [-1.42, -0.96],
    [-0.26, 0.42],
  ]
  const ring = outline(...rim(-near, near, 0.065, 48))
  ring.slice(1).forEach((b, i) => {
    const turn = -near + ((i + 0.5) / 48) * 2 * near
    const high = low.some(([l, r]) => turn > l && turn < r) ? 0.024 : 0.052
    along(k, [ring[i], b], 9, (size) => k.box(0, high / 2 - 0.06, 0, size + 0.012, high + 0.12, 0.13, stone))
  })
}

function paving(k: Kit) {
  // Grass between the circle and the footway along the wall of 28.
  pave(
    k,
    outline(
      [-5.9, -5.5],
      [-0.8, -5.5],
      // The mapped path runs in at a slant. The grass follows its edge.
      ...rim(-2.14, -0.09, 0.12),
      [11.45, 0.08],
      [12, -0.2],
      [12, -1.4],
      [7.8, -6.9],
      [5.2, -8.2],
      [-3, -8.2],
      [-4.6, -7.1]
    ),
    0.008,
    mown
  )
  // Drive to the garage of 28.
  pave(
    k,
    outline(
      [-6.85, -5.5],
      [-4.4, -5.5],
      [-4.4, -9.6],
      [-5.05, -14.4],
      [-5.05, -15.76],
      [-7.7, -15.76],
      [-7.7, -14.7],
      [-6.85, -13]
    ),
    0.006,
    apron
  )
  // Footway along the wall and on to the path, and the crossing to the gap of 28.
  pave(
    k,
    outline(
      [-7.2, -5.45],
      [-5.9, -5.45],
      [-4.6, -7.1],
      [-3, -8.2],
      [5.2, -8.2],
      [7.8, -6.9],
      [12, -1.4],
      [12, -0.2],
      [13.4, -0.8],
      [9.9, -6.1],
      [6.6, -9.4],
      [-4.2, -9.4],
      [-5, -8.2]
    ),
    0.018,
    walk
  )
  pave(k, outline([2.35, -8.2], [3.75, -8.2], ...rim(-1, -1.38, 0.12, 4)), 0.018, walk)
  // Tarmac on the other side runs from the footway to the fences and round to the path.
  pave(
    k,
    outline(
      [-0.5, 5.5],
      ...rim(2.07, 0.24, 0.12),
      [13.1, 0.98],
      [13, 1.8],
      [8.7, 2.95],
      [6.8, 5.5],
      [1.3, 7],
      [1.2, 5.5]
    ),
    0.014,
    walk
  )
  // In front of the garage beside 31.
  pave(k, outline([-8.15, 5.5], [-0.5, 5.5], [-1, 8.4], [-5.3, 9.6], [-5.8, 12], [-8.15, 12]), -0.004, apron)
  pave(k, outline([-20, 5.5], [-8.3, 5.5], [-8.3, 6.5], [-20, 6.5]), 0.006, mown)
  // The mapped road ends short of 1. The footway runs on to its drive.
  pave(
    k,
    g.toFirst.map(([s, right]) => g.beside(0, s, right)),
    0.006,
    walk
  )
}

/** Grass over the back of the raised footway, sloping to the gardens behind it. */
function bank(k: Kit, [segment, from, to]: (typeof g.banks)[number]) {
  const row = (behind: number, y: number) =>
    [from, to].map((s): [number, number, number] => {
      const [x, z] = g.beside(segment, s, g.kerb + behind)
      return [x, y, z]
    })
  const rows = [row(1.6, 0.077), row(2.5, 0.09), row(2.95, 0.004)]
  terrain(k, () =>
    rows.slice(1).forEach(([c, d], i) => {
      const [a, b] = rows[i]
      k.tri(a, d, b, grass)
      k.tri(a, c, d, grass)
    })
  )
}

/** Grass between the houses and the road, level with it. */
function lawn(k: Kit, [segment, from, to]: (typeof g.level)[number]) {
  const at = (s: number, behind: number) => g.beside(segment, s, -g.kerb - behind)
  pave(
    k,
    [
      at(from, 0.6),
      at(from + 0.12, 0.17),
      at(to - 0.12, 0.17),
      at(to, 0.6),
      at(to - 0.3, 1.38),
      at(from + 0.3, 1.38),
    ],
    0.012,
    grass
  )
}

/** Between the columns of holes, and the middle of the lowest row. */
const step = 0.19,
  low = 0.24
/** One straight of the wall of 28: a white slab on each length, over a group of holes. */
function pierced(k: Kit, [a, b]: Vec2[]) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1])
  const n = Math.max(1, Math.round(long / 2.57)),
    each = long / n,
    { high, depth } = g.wall
  const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  rigid(k, k.ground(...mid), () =>
    k.at(mid[0], 0, mid[1], yawOf(a, b), () => {
      k.box(0, high / 2 - 0.16, 0, long, high + 0.2, depth, red)
      for (let i = 0; i < n; i++) {
        const middle = (i + 0.5) * each - long / 2,
          half = Math.min(0.95, each / 2 - 0.2)
        k.box(middle, high - 0.03, 0, 2 * half, 0.07, depth + 0.08, slab)
        // Bricks stand up to the level of the slabs between them.
        for (const s of [-1, 1])
          k.box(middle + (s * (each / 2 + half)) / 2, high - 0.03, 0, each / 2 - half - 0.01, 0.06, depth, red)
        // Two holes in one column and one in the next, dark right through the wall.
        for (let c = -3; c <= 3; c++)
          for (const row of c % 2 ? [0, 2] : [1])
            k.box(middle + c * step, low + row * 0.078, 0, 0.09, 0.066, depth + 0.008, '#1d1a18')
      }
    })
  )
}

/** Garage of concrete panels. Its doors look at the circle and its ribs at the road. */
function garage(k: Kit) {
  const { beyond: a, right, long, deep, eaves, ridge } = g.garage
  const [x, z] = g.past(a, right)
  const panel = 'matte:#b9b4a8'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(g.past(a, right + 1), g.past(a, right - 1)), () => {
      k.box(0, eaves / 2 - 0.1, 0, 2 * long, eaves + 0.2, 2 * deep, panel)
      for (let i = 0; i <= 7; i++)
        k.box(
          long + 0.03,
          eaves / 2 - 0.1,
          (i / 7 - 0.5) * (2 * deep - 0.12),
          0.07,
          eaves + 0.16,
          0.1,
          '#c6c1b5'
        )
      k.at(0, 0, deep, 0, () => {
        for (const s of [-1, 1]) garageDoor(k, s * 1.32, 0, 2.3, '#a3b1bd', '#8d8a82')
      })
      pitched(k, {
        w: long,
        d: deep,
        eaves,
        ridge,
        finish: 'plain:#6d5f50',
        wall: panel,
        hips: [0, 1.3],
        over: 0.16,
        verge: 0.1,
        trim: '#4a4742',
      })
    })
  )
}

/** Ivy round the front door and the small window of 7, from the ground to the eaves. */
function ivy(k: Kit) {
  const { frame, datum } = homePlans.get('w172791847')![0]
  const { core, tints, light = 1 } = foliage('#4c6a34')
  const free = (u: number, y: number) =>
    !(u > 0.42 && u < 1.8 && y < 2.62) && !(u > 0.45 && u < 1.72 && y > 3.42 && y < 4.95)
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      // Dark growth close to the wall.
      for (const [l, r, low, top] of [
        [-0.05, 0.4, 0, 4.98],
        [0.4, 1.95, 2.72, 3.34],
        [1.76, 1.95, 3.34, 4.9],
      ])
        k.box((l + r) / 2, (low + top) / 2, 0.03, r - l, top - low, 0.1, core)
      k.box(-0.03, 2.3, -0.6, 0.09, 4.6, 1.2, core)
      let i = 0
      const card = (place: (across: number, up: number, out: number) => [number, number, number]) => {
        const lean = (((i * 0.7549) % 1) - 0.5) * 1.6,
          size = 0.42 + ((i * 0.5698) % 1) * 0.2,
          [c, s] = [Math.cos(lean) * size, Math.sin(lean) * size]
        leafCard(
          k,
          (across, up) => place(across * 0.17 + s * (up - 0.4), c * (up - 0.4), 0.09 + 0.12 * up),
          tints[i++ % tints.length],
          [0.6 * light, light]
        )
      }
      for (let y = 0.15; y < 4.95; y += 0.27)
        for (let u = 0; u < 2; u += 0.24) {
          const [du, dy] = [(((i * 0.371) % 1) - 0.5) * 0.16, (((i * 0.617) % 1) - 0.5) * 0.18]
          if (free(u + du, y + dy)) card((across, up, out) => [u + du + across, y + dy + up, out])
          else i++
        }
      for (let y = 0.2; y < 4.5; y += 0.33)
        for (let v = 0.1; v < 1.25; v += 0.32) card((across, up, out) => [-out, y + up, across - v])
    })
  )
}

const boards = ['#8d8779', '#8a7558', '#7d6f5b', '#97907f', '#857152']
export default {
  *paint(k) {
    circle(k)
    yield
    paving(k)
    yield
    for (const row of g.banks) {
      bank(k, row)
      yield
    }
    for (const row of g.level) lawn(k, row)
    for (const run of g.wall.runs) pierced(k, run)
    // Evergreen inside the left end of the wall.
    shrub(k, ...g.past(-2.4, -11), 2.1, '#4f6b3a')
    yield
    garage(k)
    terrain(k, () => k.box(g.marker[0], 0.4, g.marker[1], 0.1, 1, 0.1, '#26272a'))
    yield
    ivy(k)
    yield
    for (const [i, [, line, high]] of g.fences.entries()) {
      boardFence(k, line, high, boards[(i * 3) % 5])
      yield
    }
  },
} satisfies Place
