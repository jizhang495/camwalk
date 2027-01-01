import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { foundationLevel, wallProfile } from '../../foundations'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { brick, dark, edge, quad, rail, steel, stone } from '../mathsCentreParts'
import type { Place } from '../placePainters'
import { along, gardenWall, hedge, pave, sheet, shrub, walls, type P3 } from '../placeParts'
import { roadSection } from '../roadSection'
import { noWaiting } from '../yardParts'
import {
  belt,
  benches,
  bridgeEnd,
  hallWalks,
  institute,
  lawnWalls,
  lights,
  newtonYaw,
  palisade,
  parapets,
  pitRail,
  posts,
  screen,
  sculpture,
  seatAngles,
  stands,
  stairs,
} from './plans/mathsCentre'

// Courts and grounds of the Centre for Mathematical Sciences. York stone, cobbles,
// lawn walls, bollard lights and benches: CMS_Central_Core_01.jpg and
// Betty_Gordon_Moore_Lib_Cambridge.jpg on Wikimedia Commons. Belt of shrubs, gravel
// bays and the walled well by the northern lane: aerial view and road view on
// cullinanstudio.com/project-cms, about 2003 to 2010. Sculpture: Wikimedia Commons,
// Isaac_Newton_Institute_building.jpg, 13 March 2008.
// The survey ground is smoother than the real one. The lawns fall by about a metre to
// the common room, where they are level in fact, and the sunk gardens are shallower.
// Estimated: planting, the size of the gravel bays, and the three service buildings.
const york = 'flags:#e6dcc6',
  cobble = 'cobble:#d9cbb4',
  gravel = 'aggregate:#cdbb96'
const plaza = region.roads.find((f) => f.id === 'w135774064')!.points.slice(0, -1)

/** Keep the mapped width and mitre the flags at the turns in front of E and F. */
function hallWalk(k: Kit, { way, bends, cobbles, foot }: (typeof hallWalks)[number]) {
  const route = region.roads.find((f) => f.id === way)!
  const path = { ...route, points: [route.points[0], ...bends, route.points.at(-1)!] }
  terrain(k, () => {
    for (let i = 0; i < path.points.length - 1; i++) {
      const { point, half, d: length } = roadSection(path, i)
      // Both east ends meet the crossing paving at an angle. Lap the flags
      // over it so the outer corner does not leave a wedge of grass.
      const start = i ? 0 : -0.24 / length
      const a = point(start, -half, -0.016),
        b = point(start, half, -0.016)
      const c = point(1, half, -0.016),
        d = point(1, -half, -0.016)
      k.tri(a, b, c, york)
      k.tri(c, d, a, york)
    }
  })
  pave(k, cobbles, -0.03, cobble)
  pave(k, foot, -0.024, york)
}

/** Solid brick steps, each from the ground to its tread, with a rail on the outside. */
function stair(k: Kit, { line, edge: to }: (typeof stairs)[number]) {
  const lengths = line.slice(1).map((b, i) => Math.hypot(b[0] - line[i][0], b[1] - line[i][1])),
    total = lengths.reduce((a, b) => a + b),
    low = k.ground(...line[0]),
    high = 9.33,
    n = 22
  const on = (t: number): [Vec2, number] => {
    let left = t * total,
      i = 0
    while (i < lengths.length - 1 && left > lengths[i]) left -= lengths[i++]
    const [a, b] = [line[i], line[i + 1]],
      f = left / lengths[i]
    return [[a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], Math.atan2(b[0] - a[0], b[1] - a[1])]
  }
  absolute(k, () => {
    for (let i = 0; i < n; i++) {
      const [[x, z], turn] = on((i + 0.5) / n),
        y = low + ((high - low) * (i + 1)) / n,
        foot = k.ground(x, z) - 0.3
      k.at(x, 0, z, turn, () => {
        k.box(0, (foot + y - 0.06) / 2, 0, 1.3, y - 0.06 - foot, total / n + 0.12, brick)
        k.box(0, y - 0.03, 0, 1.36, 0.06, total / n + 0.14, stone)
        if (i % 3 === 1) for (const s of [-0.62, 0.62]) k.box(s, y + 0.5, 0, 0.045, 1, 0.045, steel)
      })
    }
    // Landing over the walk, level with the terrace
    const [x, z] = line[line.length - 1],
      far = Math.hypot(to[0] - x, to[1] - z)
    k.at((x + to[0]) / 2, 0, (z + to[1]) / 2, Math.atan2(to[0] - x, to[1] - z), () => {
      k.box(0, high - 0.13, 0, 1.4, 0.26, far + 1.3, stone)
      // One side stays open where the steps arrive
      const [p, q] = line.slice(-2),
        from = (q[0] - p[0]) * (to[1] - z) - (q[1] - p[1]) * (to[0] - x) > 0 ? -1 : 1,
        [start, end] = [-far / 2 - 0.6, far / 2 + 0.5]
      for (const s of [-1, 1]) {
        const low = s === from ? -far / 2 + 0.75 : start
        k.box(s * 0.66, high + 1, (low + end) / 2, 0.05, 0.06, end - low, steel)
        for (const v of [low, end]) k.box(s * 0.66, high + 0.5, v, 0.045, 1, 0.045, steel)
      }
      k.box(0, high + 1, start, 1.36, 0.06, 0.05, steel)
    })
    for (let i = 1; i < 12; i++)
      for (const s of [-0.62, 0.62]) {
        const p = (j: number): [number, number, number] => {
          const [[x, z], turn] = on(j / 12)
          return [x + s * Math.cos(turn), low + (high - low) * (j / 12 + 0.02) + 1.05, z - s * Math.sin(turn)]
        }
        k.rod(...p(i - 0.98), ...p(i), 0.026, steel, 5)
      }
  })
}

/** Garden bench in five short lengths round a circle. */
function bench(k: Kit, x: number, z: number, turn: number) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, turn, () => {
      for (const angle of seatAngles)
        k.at(0, 0, 0, angle, () => {
          k.box(0, 0.41, 1.45, 1.12, 0.09, 0.42, 'matte:#b98a55')
          for (const s of [-0.42, 0.42]) k.box(s, 0.16, 1.45, 0.14, 0.42, 0.34, 'matte:#a37747')
        })
    })
  )
}

/** Waist-high light on a steel post. */
function bollard(k: Kit, [x, z]: Vec2) {
  terrain(k, () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 0.36, 0, 0.085, 0.085, 0.8, edge, 10)
      k.cyl(0, 0.84, 0, 0.08, 0.08, 0.16, '#efe9d6', 10)
      k.cyl(0, 0.95, 0, 0.09, 0.09, 0.06, edge, 10)
    })
  )
}

/** Brick walls round an open pit, seen from the air and in the survey. Its use and the steel gate are estimates. */
function well(k: Kit, site: Feature) {
  const high = 2.1
  walls(k, site, high, ({ w }, base) => {
    k.box(0, (high + base) / 2, -0.15, w + 0.02, high - base, 0.3, brick)
    k.box(0, high + 0.04, -0.15, w + 0.1, 0.09, 0.4, stone)
    if (w > 9 && w < 10) {
      k.box(0, 1.1, 0.03, 3.2, 2, 0.08, steel)
      for (let i = 0; i < 9; i++) k.box(0, 0.25 + i * 0.21, 0.08, 3, 0.05, 0.05, edge)
    }
  })
  const ring = site.points
  // Louvred cover a little below the coping
  for (const part of [
    [0, 1, 2, 7],
    [7, 2, 3, 4],
    [7, 4, 5, 6],
  ])
    sheet(
      k,
      part.map((i): [number, number, number] => [ring[i][0], high - 0.35, ring[i][1]]),
      'metal:#777c7e'
    )
}

/** Small brick enclosure with a steel shutter beside the library. */
function kiosk(k: Kit, site: Feature) {
  const high = 2.5
  walls(k, site, high, ({ w }, base, i) => {
    quad(k, -w / 2, w / 2, base, high, 0, brick)
    k.box(0, high, -0.05, w + 0.2, 0.16, 0.3, edge)
    if (i !== 3) return
    k.box(0, 1.15, 0.03, w - 0.7, 2.2, 0.06, steel)
    for (let j = 0; j < 8; j++) k.box(0, 0.25 + j * 0.26, 0.07, w - 0.8, 0.04, 0.03, edge)
  })
  sheet(
    k,
    site.points.map(([x, z]): [number, number, number] => [x, high + 0.06, z]),
    'matte:#7f8486'
  )
}

/** Long low building beside the cycle way. Nothing but its outline is known, so all of it is an estimate. */
function store(k: Kit, site: Feature) {
  const level = foundationLevel(site),
    [a, b, c, d] = site.points,
    low = 2.5,
    high = 3
  const top = (p: Vec2, h: number): [number, number, number] => [p[0], h, p[1]]
  walls(k, site, low, ({ a: p, b: q, w }, _, i) => {
    const base = wallProfile(p, q, level, -0.12).base,
      [l, r] = [i === 0 || i === 3 ? (i ? high : low) : i === 1 ? low : high, i === 1 || i === 2 ? high : low]
    sheet(
      k,
      [
        [-w / 2, base, 0],
        [w / 2, base, 0],
        [w / 2, r, 0],
        [-w / 2, l, 0],
      ],
      'stock:#f0d2a8'
    )
    if (i % 2) return
    // Doors to the car park, lights to the cycle way
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 3.1
      if (i) {
        k.box(x, 1.05, 0.03, 1.7, 2.1, 0.07, 'matte:#59605f')
        k.box(x, 1.05, 0.075, 0.04, 2, 0.02, edge)
      } else k.box(x, 1.95, 0.02, 1.6, 0.55, 0.05, dark)
    }
  })
  sheet(k, [top(a, low + 0.08), top(b, low + 0.08), top(c, high + 0.08), top(d, high + 0.08)], 'matte:#777b7c')
  for (const [p, q, h] of [
    [a, b, low],
    [c, d, high],
  ] as [Vec2, Vec2, number][])
    k.rod(p[0], h + 0.02, p[1], q[0], h + 0.02, q[1], 0.09, edge, 5)
}

const greens = ['#5d7f45', '#6b8450', '#4f7040', '#7c8a4a']

// Newton Institute forecourt. John Sutton's photograph, Geograph 7058758
// (see plan), shows Robinson's Intuition on three courses of buff brick.
// Estimate the returns of the interlocking bands and leave the plaque blank.
function intuition(k: Kit) {
  const [x, z] = sculpture
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, newtonYaw, () => {
      k.box(0, 0.04, 0, 1.22, 0.26, 1, 'stock:#f4d4a6')
      // The top course turns the brick ends towards the lawn.
      k.box(0, 0.219, 0, 1.23, 0.102, 1.01, 'honedStone:#d7ccb3')
      const clay = ['#c18761', '#cc986a', '#c48158', '#bb805d']
      for (let i = 0; i < 4; i++)
        k.at(0, 0, 0, (i * Math.PI) / 2, () => {
          const width = i % 2 ? 0.995 : 1.24,
            depth = i % 2 ? 0.615 : 0.505
          const n = Math.round(width / 0.078)
          for (let j = 0; j < n; j++)
            k.box(
              width * ((j + 0.5) / n - 0.5),
              0.227,
              depth,
              width / n - 0.007,
              0.102,
              0.012,
              'castConcrete:' + clay[(i + 3 * j + Math.floor(j / 3)) % 4]
            )
        })
      k.box(0, 0.273, 0, 1.219, 0.014, 0.999, 'plaster:#d0a687')
      k.box(0, 0.096, 0.506, 0.21, 0.099, 0.015, 'metal:#d0bea1')
      k.box(0, 0.096, 0.515, 0.186, 0.079, 0.006, 'metal:#809790')
      for (let i = 0; i < 3; i++)
        k.at(0, 0, 0, (i * 2 * Math.PI) / 3, () => {
          const corner: Vec2[] = [
            [-0.41, 1.12],
            [0.35, 0.98],
            [0.11, 0.275],
          ]
          const ring = (size: number, depth: number) =>
            corner.map(([x, y]): P3 => {
              const h = 0.8 + (y - 0.8) * size
              return [x * size, h, 0.25 - (h - 0.28) * 0.52 + depth]
            })
          const front = ring(1, 0.023),
            opening = ring(0.69, 0.023)
          const back = ring(1, -0.023),
            inner = ring(0.69, -0.023)
          for (let j = 0; j < 3; j++) {
            const n = (j + 1) % 3
            sheet(k, [front[j], front[n], opening[n], opening[j]], 'metal:#d7e1e8')
            sheet(k, [back[n], back[j], inner[j], inner[n]], 'metal:#b0bcc8')
            sheet(k, [front[n], front[j], back[j], back[n]], edge)
            sheet(k, [opening[j], opening[n], inner[n], inner[j]], steel)
          }
        })
    })
  )
}

// First returns fall from 3.1 m beside the stair bay to 2 m at the eaves.
// The open side of the lattice faces the building. Its western hip and
// the positions of the ribs are estimated from the visible glazing bars.
function cycleShelter(k: Kit) {
  const iron = 'metal:#49504c',
    pane = 'glass:#838361'
  const a: P3 = [-14.7, 1.98, 13.4],
    b: P3 = [-12.1, 3.13, 13.4]
  const c: P3 = [-7.55, 3.13, 13.4],
    d: P3 = [-7.55, 1.98, 17]
  const e: P3 = [-14.7, 1.98, 17]
  const bar = (p: P3, q: P3) => k.rod(...p, ...q, 0.032, iron, 5)
  const mid = (p: P3, q: P3): P3 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]
  sheet(k, [a, b, e], pane)
  sheet(k, [b, c, d, e], pane)
  bar(a, b)
  bar(a, e)
  bar(b, c)
  bar(b, e)
  bar(c, d)
  bar(d, e)
  bar(mid(a, b), mid(b, e))
  bar(mid(b, e), mid(c, d))
  for (let i = 1; i < 12; i++) {
    const x = e[0] + ((d[0] - e[0]) * i) / 12
    const t = Math.min(1, (x - e[0]) / (b[0] - e[0]))
    bar([x, e[1], e[2]], [x, e[1] + t * (b[1] - e[1]), e[2] - t * (e[2] - b[2])])
  }
  for (let i = 1; i < screen.length; i++) {
    const [x, z] = screen[i - 1],
      [X, Z] = screen[i]
    const w = Math.hypot(X - x, Z - z)
    k.at(x, 0, z, Math.atan2(z - Z, X - x), () => {
      k.box(w / 2, 0.17, 0, w, 0.76, 0.24, 'stock:#eace9e')
      k.box(w / 2, 0.56, 0, w, 0.055, 0.26, stone)
      k.box(w / 2, 1.87, 0, w, 0.09, 0.1, iron)
      const n = Math.ceil(w / 1.7)
      for (let j = 0; j <= n; j++) {
        if (i > 1 && !j) continue
        // Limit the west posts by the steeper hip at the end.
        const inset = i === 1 ? Math.min(0.22, w * (1 - j / n)) : i === 3 ? (w * j) / n : 0
        const h = 2.055 + 0.32 * inset
        k.box((w * j) / n, (h + 0.55) / 2, 0, 0.095, h - 0.55, 0.095, iron)
      }
      // Cut both diagonal runs flush with the jambs and sill.
      for (let x = -1.12; x < w - 0.02; x += 0.28) {
        const l = Math.max(x, 0),
          r = Math.min(w, x + 1.28)
        for (const sign of [-1, 1]) {
          const y = (u: number) => 1.22 + sign * (u - x - 0.64)
          k.rod(l, y(l), 0.014 * sign, r, y(r), 0.014 * sign, 0.018, iron, 4)
        }
      }
    })
  }
}

/** Flank the existing 1.64 m ribbon of w37617246 and meet the two
 * transverse walks. The slabs end at the back of the raised pavement. */
function approach(k: Kit) {
  const slabs = (points: Vec2[]) => pave(k, points, -0.031, 'pavement:#c7beb0')
  slabs([
    [-4.7, 12.4],
    [2.21, 12.4],
    [2.21, 14.17],
    [-4.7, 14.17],
  ])
  slabs([
    [-4.7, 14.17],
    [-4.39, 14.17],
    [-4.13, 21.05],
    [-5.31, 21.05],
    [-5.31, 16.88],
  ])
  slabs([
    [-5.33, 21.84],
    [-4.15, 21.84],
    [-4.39, 30.84],
    [-5.32, 30.84],
  ])
  slabs([
    [-2.76, 15.73],
    [-0.05, 15.73],
    [-0.05, 30.83],
    [-2.8, 30.83],
    [-2.54, 21.04],
  ])
  slabs([
    [-14.42, 12.45],
    [-7.73, 12.45],
    [-7.73, 16.77],
    [-14.42, 16.77],
  ])
  pave(
    k,
    [
      [-16.5, 19],
      [-8.5, 19],
      [-8.5, 20.4],
      [-16.5, 20.4],
    ],
    -0.033,
    'aggregate:#ada18b'
  )
}

// The 1 m DTM shows a drain at 26–27 m. The walking terrain here is on
// a 16 m grid. Give the cut banks a little relief above a dark grass bed,
// fading into the lawn and stopping against the outside parapets.
function drain(k: Kit, west: number, east: number) {
  const count = Math.ceil((east - west) / 0.56)
  const rand = rng(west < 0 ? 7058758 : 7058759)
  const section = (i: number): P3[] => {
    const u = west + ((east - west) * i) / count,
      shift = 0.13 * Math.sin(1.42 * u) + rand(0.11)
    const end = (i === 0 && west < 0) || (i === count && east > 0)
    const bank = end ? -0.08 : 0.123 + rand(0.048)
    const bed = end ? -0.08 : -0.031
    return [
      [u, -0.066, 24.68 + shift],
      [u, bank, 25.74 + shift],
      [u, bank * 0.54, 25.92 + shift + rand(0.16)],
      [u, bed, 26.21 + shift],
      [u, bed, 26.86 + shift],
      [u, bank * 0.34, 27.35 + shift],
      [u, -0.066, 28.56 + shift],
    ]
  }
  const finish = [
    'grass:#92a64e',
    'grass:#ad9c55',
    'looseGravel:#6f633b',
    'grass:#496138',
    'grass:#65813d',
    'grass:#749245',
  ]
  let a = section(0)
  for (let i = 1; i <= count; i++) {
    const b = section(i)
    terrain(k, () => {
      for (let j = 0; j < finish.length; j++) {
        k.tri(a[j], a[j + 1], b[j + 1], finish[j])
        k.tri(a[j], b[j + 1], b[j], finish[j])
      }
    })
    // Short rough tufts break up the cut face, with taller growth at
    // the shaded foot of the parapet. Roots start inside the bank.
    for (const j of [1, 2, 3, 5]) {
      const t = 0.12 + rand(0.76)
      const [u, h, v] = a[j].map((x, n) => x + (b[j][n] - x) * t)
      const nearWall = Math.abs(u - (west < 0 ? east : west)) < 1.2
      const tint = j === 2 ? '#a49350' : j === 3 ? '#53652f' : '#7d943d'
      rigid(k, k.ground(u, v), () =>
        clump(k, [u, h - 0.065, v], (nearWall ? 0.23 : 0.115) + rand(0.08), 0.4 + rand(0.26), tint, {
          seed: u * j,
          cards: 4,
        })
      )
    }
    a = b
  }
}

function stand(k: Kit) {
  // Rounded elbows either side of the Sheffield stand's straight crown.
  const tube = 'metal:#b7bcb8'
  k.rod(0, 0.716, -0.22, 0, 0.716, 0.22, 0.021, tube, 6)
  for (const sign of [-1, 1]) {
    k.rod(0, -0.085, 0.35 * sign, 0, 0.586, 0.35 * sign, 0.021, tube, 6)
    const bend = (i: number): P3 => [
      0,
      0.586 + 0.13 * Math.sin((i * Math.PI) / 6),
      sign * (0.22 + 0.13 * Math.cos((i * Math.PI) / 6)),
    ]
    for (let i = 0; i < 3; i++) k.rod(...bend(i), ...bend(i + 1), 0.021, tube, 6)
  }
}

function parapet(k: Kit, u: number, start: number) {
  // September 2024, AccessAble. The cross path ends in weathered
  // brickwork. The tablet on the central pier carries the house number.
  const facing = ['stock:#a18d75:#928165:0.71', 'stock:#8b7f6b:#86765f:0.64', 'stock:#a69579:#8a7c66:0.76']
  along(k, [institute(u, start), institute(u, bridgeEnd)], 2.22, (size, i, last) => {
    k.box(0, 0.246, 0, size, 0.932, 0.23, facing[i % 3])
    k.box(0, 0.743, 0, size, 0.063, 0.236, 'stock:#d2b990:#948162:0.66')
    if (!last || u < -2) return
    k.at(size / 2, 0.571, 0, Math.PI / 2, () => {
      k.box(0, 0, 0, 0.222, 0.209, 0.018, 'honedStone:#d6c9b5')
      if (u < 0)
        k.sign(0, 0, 0.013, 0.13, 0.083, '20', 'transparent', '#685f54', 0, { border: false, weight: 500 })
    })
  })
}

function lawn(k: Kit) {
  // Keep the turf out of the transverse path and carry the damp edge
  // up to the foot of the plinth and west parapet.
  pave(
    k,
    [
      [-19.5, 22.03],
      [-5.34, 22.03],
      [-5.34, 26.02],
      [-19.5, 26.02],
    ],
    -0.046,
    'grass:#97b554'
  )
  pave(
    k,
    [
      [-19.5, 26.95],
      [-5.34, 26.95],
      [-5.34, 30.7],
      [-19.5, 30.42],
    ],
    -0.047,
    'grass:#729747'
  )
  pave(
    k,
    [
      [-9.36, 23.12],
      [-7.94, 23.14],
      [-7.93, 24.21],
      [-8.12, 24.31],
      [-9.29, 24.33],
      [-9.37, 24.1],
    ],
    -0.036,
    'grass:#566b31'
  )
  drain(k, -19.5, -5.45)
  drain(k, 0.1, 8.7)
}

// The kerb and crossfall stay in place. Carry the turf from the edge of
// the stone lip down to the lawn only on the photographed frontage.
function clarksonVerge(k: Kit) {
  const road = region.roads.find((f) => f.id === 'w3997929')!
  const { point, half, d } = roadSection(road, 0)
  noWaiting(k, road.points, [d - 19, d - 1.9], -half)
  terrain(k, () => {
    const rim = (s: number, low = false) => [
      point(1 - s / d, -half - 0.17, 0.042),
      point(1 - s / d, -half - 1.48, 0.074),
      point(1 - s / d, -half - (low ? 1.52 : 2.13), -0.063),
    ]
    let l = rim(19, true)
    for (const r of [rim(18.6), rim(2.1), rim(1.78, true)]) {
      for (let i = 0; i < 2; i++) {
        k.tri(l[i], r[i], r[i + 1], 'grass:#90ac5b')
        k.tri(l[i], r[i + 1], l[i + 1], 'grass:#90ac5b')
      }
      l = r
    }
  })
}

function* newtonGarden(k: Kit) {
  intuition(k)
  const [x, z] = institute(0, 0)
  k.at(x, 0, z, newtonYaw, () => {
    approach(k)
    lawn(k)
  })
  clarksonVerge(k)
  yield
  for (const [u, start] of parapets) parapet(k, u, start)
  // Three square timber posts with tape in opposite colours on the two walks.
  for (const [i, [x, z]] of posts.entries())
    rigid(k, k.ground(x, z), () => {
      if (i < 3) {
        k.at(x, 0, z, newtonYaw, () => {
          const wood = 'weatheredOak:#ae9d8a'
          k.box(0, 0.334, 0, 0.126, 0.821, 0.128, wood)
          k.cyl(0, 0.77, 0, 0.031, 0.073, 0.072, wood, 8)
          for (const y of [0.527, 0.687]) {
            k.box(0, y, 0, 0.132, 0.053, 0.133, 'enamel:#e0ddd4')
            k.box(0, y, 0.069, 0.049, 0.048, 0.006, i === 2 ? '#387f63' : '#b84942', 0, 0, -0.56)
          }
        })
        return
      }
      k.cyl(x, 0.34, z, 0.073, 0.076, 0.84, edge, 12)
      k.cyl(x, 0.786, z, 0.055, 0.073, 0.055, edge, 12)
      k.cyl(x, 0.82, z, 0.021, 0.055, 0.019, edge, 12)
      for (const y of [0.69, 0.717, 0.744]) k.cyl(x, y, z, 0.075, 0.075, 0.01, steel, 12)
    })
  yield
  rigid(k, k.ground(...institute(-11, 15)), () => k.at(x, 0, z, newtonYaw, () => cycleShelter(k)))
  for (const u of stands) {
    const [a, b] = institute(u, 19.5)
    rigid(k, k.ground(a, b), () => k.at(a, 0, b, newtonYaw, () => stand(k)))
  }
  yield
  // Low mixed border between the trellis and the stands. Keep w37611022
  // open to the bridge and leave both sides of the secondary walk clear.
  for (const [from, to, v, size] of [
    [-15, -7.2, 17.68, 0.79],
    [1.3, 6.6, 22.86, 1.5],
  ]) {
    for (let u = from; u < to; u += 1.02) {
      shrub(
        k,
        ...institute(u, v + 0.2 * Math.cos(3 * u)),
        size + 0.16 * Math.sin(2 * u),
        greens[Math.floor((u + 16) * 3) % 4]
      )
      yield
    }
  }
}

const place: Place = {
  homes: { w135773999: well, w135774098: kiosk, w157567650: store },
  *paint(k) {
    for (const walk of hallWalks) {
      hallWalk(k, walk)
      yield
    }
    // Terrace before the common room: York stone, with cobbles at both ends
    const wide: Vec2[] = [
      [-1036.9, -688.4],
      [-1042.9, -667.2],
      [-1052, -670.4],
      [-1048.6, -673.9],
      [-1046.2, -678.1],
      [-1045.6, -682.2],
      [-1045.7, -687.4],
    ]
    pave(k, wide, -0.032, york)
    yield
    pave(
      k,
      [
        [-1036.9, -688.4],
        [-1045.7, -687.4],
        [-1046, -690],
        [-1048.4, -694.4],
        [-1035.7, -692.52],
      ],
      -0.032,
      cobble
    )
    pave(
      k,
      [
        [-1042.9, -667.2],
        [-1044.4, -661.8],
        [-1056.8, -667],
        [-1053.2, -669.4],
        [-1052, -670.4],
      ],
      -0.032,
      cobble
    )
    yield
    // Bands of cobble in the paving at the doors
    for (let i = 0; i < 5; i++) {
      const x = -1044.6 + i * 0.95
      pave(
        k,
        [
          [x, -684],
          [x + 0.32, -684],
          [x - 1.3 + 0.32, -677.6],
          [x - 1.3, -677.6],
        ],
        -0.02,
        cobble
      )
    }
    yield
    // Entrance court between gatehouse, library and lawns
    pave(k, plaza, -0.034, york)
    yield
    // Paved ring in front of the library
    pave(
      k,
      [
        [-999.7, -683.3],
        [-998.2, -690],
        [-992.2, -689],
        [-989.7, -683],
        [-985.5, -678.1],
        [-979, -675],
      ],
      -0.034,
      york
    )
    // Bays between the Newton Institute and its lane
    pave(
      k,
      [
        [-972.4, -625],
        [-978, -626.8],
        [-976, -633.4],
        [-970.8, -635.6],
      ],
      -0.034,
      'asphalt:#c6c1b7'
    )
    yield
    // Gravel bays along the northern lane, with hedges between them
    const lane = (x: number, z: number): Vec2 => [x, z + (x + 1050) * 0.13]
    for (const [l, r] of [
      [-1055.5, -1049],
      [-1043.5, -1029.5],
      [-1026.5, -1015],
      [-1008, -997],
    ]) {
      pave(k, [lane(l, -730.8), lane(r, -730.8), lane(r, -742.4), lane(l, -742.4)], -0.036, gravel)
      hedge(k, [lane(r + 0.9, -732.4), lane(r + 0.9, -741.8)], 1.1, 0.8, '#5b7a41')
      yield
    }
    for (const line of lawnWalls) {
      gardenWall(k, line, 0.42, brick, stone, 0.34)
      yield
    }
    terrain(k, () => rail(k, pitRail, () => 0))
    yield
    along(k, palisade, 2.6, (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 1, 0, 0.09, 2.2, 0.09, edge)
      for (const y of [0.3, 1.75]) k.box(0, y, 0, size, 0.05, 0.04, edge)
      const n = Math.round(size / 0.17)
      for (let i = 1; i < n; i++) k.box((i / n - 0.5) * size, 1.02, 0.03, 0.06, 1.95, 0.015, edge)
    })
    yield
    for (const spot of lights) bollard(k, spot)
    yield
    for (const [x, z, turn] of benches) bench(k, x, z, turn)
    yield
    for (const each of stairs) {
      stair(k, each)
      yield
    }
    yield* newtonGarden(k)
    yield
    // Loose shrubs along Clarkson Road
    for (const [j, b] of belt.slice(1).entries()) {
      const a = belt[j],
        d = Math.hypot(b[0] - a[0], b[1] - a[1]),
        n = Math.round(d / 2.3),
        [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) * (d / n),
          side = i % 2 ? 0.75 : -0.75
        shrub(
          k,
          a[0] + u * t - v * side,
          a[1] + v * t + u * side,
          1.7 + 0.5 * Math.sin(i * 2.3 + j),
          greens[(i * 3 + j) % 4]
        )
        if (i % 3 === 2) yield
      }
    }
    // Beds at the foot of the pavilions and the institute
    for (const [x, z, size, tint] of [
      [-1009.6, -683.2, 0.9, 1],
      [-1012.6, -684.1, 0.8, 0],
      [-1022.4, -650.6, 0.9, 3],
      [-1013.6, -621.2, 1.4, 0],
      [-982.4, -651.4, 1.2, 1],
    ])
      shrub(k, x, z, size, greens[tint])
    yield
    // Border before the institute, east of the walk across the drain.
    for (let i = 2; i < 10; i++) {
      const s = 13.4 + i * 1.5,
        out = 3.6 + (i % 2) * 0.7
      shrub(
        k,
        -1014.2 + s * 0.9406 - out * 0.3392,
        -616.9 + s * 0.3392 + out * 0.9406,
        0.95 + 0.25 * Math.sin(i * 1.9),
        ['#5d7f45', '#8a8455', '#6b8450', '#77704f'][(i * 3) % 4]
      )
      if (i % 3 === 2) yield
    }
    yield
  },
}
export default place
