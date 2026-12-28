import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import type { Place } from '../placePainters'
import { hedge, pave, shrub, type P3 } from '../placeParts'
import { lavender } from '../rayDolbyPlants'
import {
  approach,
  boards,
  braces,
  church,
  gate,
  handrail,
  headstone,
  hedges,
  north,
  northEast,
  northGap,
  path,
  pier,
  southWest,
  walls,
  west,
  yew,
} from './plans/roundChurchyard'

// Churchyard of the Round Church behind its low brick wall.
// Gate, box hedges and yew: photographs of 10 October 2025 by Hassocks5489 and of
// 6 July 2026 by ECetc Church Photos on Wikimedia Commons. Wall, boards and beds on
// Round Church Street: Geograph 5906336 (25 August 2018), and October 2025 for the
// boards. Path side with its lantern: Geograph 3472379 (23 May 2013).
// Spread of the upper yew boughs and weathered mortar on Round Church Street:
// https://www.geograph.org.uk/photo/5145450 (N Chadwick, 10 April 2016).
// Estimated: the gap for the path on Round Church Street, the exact line of the
// wall within about 0.3 m, and the kind and place of single plants.
const brick = 'stock:#bdbab2:#655f55:0.58',
  capstone = 'stone:#9099a1',
  flags = 'flags:#d3ccbe',
  soil = 'aggregate:#6f5b49',
  oak = 'matte:#625c52',
  post = 'matte:#57504a',
  red = '#a51f28',
  iron = '#1f2224'
const level = { soil: -0.022, flags: -0.014, edge: -0.012, under: -0.026 }

// Section of the wall from the pavement over the top to the churchyard: metres
// from its middle and above the ground.
const brickTop = 0.8,
  cap = Array.from({ length: 9 }, (_, i): Vec2 => {
    const t = (Math.PI * i) / 8
    return [-0.215 * Math.cos(t), brickTop + 0.2 * Math.sin(t)]
  })
/** Brown brick under a rounded coping. One skin follows the ground and the bends. */
function* churchWall(k: Kit, line: Vec2[]) {
  const stops = line.slice(1).flatMap((b, j) => {
    const a = line[j],
      n = Math.max(1, Math.round(length(a, b) / 2.4))
    return Array.from(
      { length: n },
      (_, i): Vec2 => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]
    )
  })
  stops.push(line[line.length - 1])
  const n = stops.length
  let run = 0
  const posts = stops.map((p, i) => {
    const turn = ([a, b]: Vec2[]): Vec2 => [(a[1] - b[1]) / length(a, b), (b[0] - a[0]) / length(a, b)]
    const [m, q] = [
        turn(i ? [stops[i - 1], p] : [p, stops[1]]),
        turn(i < n - 1 ? [p, stops[i + 1]] : [stops[i - 1], p]),
      ],
      mitre = 1 / (1 + m[0] * q[0] + m[1] * q[1]),
      ground = k.ground(...p)
    if (i) run += length(stops[i - 1], p)
    return {
      run,
      at: ([u, v]: Vec2): P3 => [
        p[0] + (m[0] + q[0]) * u * mitre,
        ground + v,
        p[1] + (m[1] + q[1]) * u * mitre,
      ],
    }
  })
  const bed = -0.3
  absolute(k, () => {
    const face = (i: number, low: Vec2, high: Vec2, tint: string, from: number, to: number) => {
      const [a, b] = [posts[i - 1], posts[i]],
        [p, q, r, t] = [a.at(low), b.at(low), b.at(high), a.at(high)]
      k.tri(p, q, r, tint, [
        [a.run, from],
        [b.run, from],
        [b.run, to],
      ])
      k.tri(p, r, t, tint, [
        [a.run, from],
        [b.run, to],
        [a.run, to],
      ])
    }
    for (let i = 1; i < n; i++) {
      for (const u of [-0.18, 0.18]) face(i, [u, bed], [u, brickTop], brick, 0, brickTop - bed)
      for (const u of [-1, 1]) face(i, [u * 0.18, brickTop], [u * 0.215, brickTop], capstone, 0, 0.05)
      for (let j = 1; j < cap.length; j++) face(i, cap[j - 1], cap[j], capstone, j * 0.08, j * 0.08 + 0.08)
    }
    for (const post of [posts[0], posts[n - 1]]) {
      const [a, b, c, d] = [
        post.at([-0.18, bed]),
        post.at([0.18, bed]),
        post.at([0.18, brickTop]),
        post.at([-0.18, brickTop]),
      ]
      const uv: Vec2[] = [
        [0, 0],
        [0.36, 0],
        [0.36, brickTop - bed],
        [0, brickTop - bed],
      ]
      k.tri(a, b, c, brick, uv.slice(0, 3))
      k.tri(a, c, d, brick, [uv[0], uv[2], uv[3]])
      for (let j = 1; j < cap.length - 1; j++)
        k.tri(post.at(cap[0]), post.at(cap[j]), post.at(cap[j + 1]), capstone, [cap[0], cap[j], cap[j + 1]])
    }
  })
  yield
}

/** Weathered timber post at the end of a wall. */
function stump(k: Kit, [x, z]: Vec2, yaw: number, lean: number) {
  k.at(x, 0, z, yaw, () => k.box(0, 0.55, 0, 0.17, 1.5, 0.15, oak, 0, 0, lean))
}

// Looking out to St John's, John Sutton, 19 March 2026, https://www.geograph.org.uk/photo/8273979
// The top landing runs slightly askew to the gate. The walk drops only 7 cm in
// 2.5 m here. Fit the two treads to that fall, keeping the visible nosings low.
function gateSteps(k: Kit) {
  const [x, z] = approach(0, 1.57)
  const stone = ['#7f7e76', '#8d8a7e', '#81827a', '#8b8b82', '#858478']
  k.at(x, 0, z, yawOf(gate[1], gate[0]) - 0.17, () => {
    const course = (back: number, front: number, lift: number, joints: number[]) => {
      for (let i = 1; i < joints.length; i++) {
        const u = (joints[i - 1] + joints[i]) / 2,
          w = joints[i] - joints[i - 1] - 0.012,
          y = k.ground(u, front) + lift
        k.box(u, y - 0.04, (front + back) / 2, w, 0.08, front - back - 0.009, 'honedStone:' + stone[i - 1])
        if (front >= 0) k.box(u, y - 0.033, front - 0.004, w, 0.056, 0.01, 'honedStone:#524f42')
      }
    }
    course(-1.06, -0.55, 0.005, [-1.78, -1.21, -0.38, 0.35, 1.24, 1.78])
    course(-0.55, 0, 0.016, [-1.78, -0.86, -0.05, 0.8, 1.6, 1.88])
    course(0, 0.59, 0.012, [-2.05, -1.22, -0.35, 0.52, 1.31, 2.14])
    course(0.59, 1.2, 0.01, [-2.05, -1.05, -0.19, 0.73, 1.58, 2.14])
  })

  // A single rail on the north side, with both feet let into the flags.
  const [a, b] = handrail,
    rail = 'enamel:#343832',
    start = k.ground(...a) + 0.86,
    end = k.ground(...b) + 0.73,
    run = length(a, b)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (const [s, top] of [
      [0, start],
      [run, end],
    ]) {
      const foot = k.ground(s, 0) - 0.05
      k.box(s, (top + foot) / 2, 0, 0.025, top - foot, 0.025, rail)
      k.box(s, top - 0.034, 0, 0.073, 0.035, 0.042, rail)
    }
    k.box(
      run / 2,
      (start + end) / 2,
      0,
      Math.hypot(run, end - start) + 0.1,
      0.032,
      0.056,
      rail,
      0,
      0,
      Math.atan2(end - start, run)
    )
  })
  for (const [a, b] of braces) {
    const run = length(a, b),
      foot = k.ground(...b) + 0.065,
      rise = k.ground(...a) + 0.75 - foot
    k.at(a[0], foot, a[1], yawOf(a, b), () => {
      k.box(run, -0.015, 0, 0.13, 0.15, 0.14, oak)
      k.box(run / 2, rise / 2, 0, Math.hypot(run, rise), 0.105, 0.095, '#625f56', 0, 0, -Math.atan2(rise, run))
    })
  }
}

// Light passes underneath the clipped crowns. The short forked stems stand
// in a low bed, leaving the diagonal stays visible through the last branches.
function gateBox(k: Kit, line: Vec2[], depth: number, height: number) {
  const leaves = foliage('#526845')
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i],
      run = length(a, b),
      first = i === 1 ? 0.44 : 0,
      last = i === line.length - 1,
      end = last ? run - 0.44 : run,
      n = Math.max(1, Math.round((end - first) / 0.78))
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      if (last) terrain(k, () => k.box(run / 2, 0.055, depth * 0.42, run, 0.19, 0.12, 'honedStone:#565247'))
      for (let j = 0; j < n + Number(last); j++) {
        const x = first + (end - first) * (j / n),
          seed = x + a[0],
          bark = 'bark:#524336'
        rigid(k, k.ground(x, 0), () => {
          k.rod(x, -0.06, 0, x + 0.04, 0.33, 0, 0.052, bark, 6)
          for (const side of [-1, 1])
            k.rod(x + 0.04, 0.28, 0, x + side * 0.29, 0.81, side * 0.27, 0.031, bark, 5)
          leafyShrub(k, [x, 0.24, 0], depth * 1.23, height, leaves, {
            seed,
            size: 0.26,
            cards: j === 0 || j === n ? 510 : 300,
            sides: 8,
          })
        })
      }
    })
  }
}

function board(k: Kit, a: Vec2, b: Vec2) {
  // A and B are its ends from left to right, as read from the street.
  const w = length(a, b)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    k.box(0, 1.46, 0, w - 0.1, 0.84, 0.05, post)
    k.box(0, 1.46, 0.02, w - 0.22, 0.72, 0.03, red)
    for (const [y, h, text, wide] of [
      [1.71, 0.07, 'DISCOVER', 0.5],
      [1.565, 0.16, 'THE CAMBRIDGE STORY', w - 0.3],
      [1.41, 0.065, 'TOURS  |  EXHIBITION  |  FILM', 0.95],
      [1.2, 0.055, 'ROUND CHURCH VISITOR CENTRE', 0.9],
    ] as const)
      k.sign(0, y, 0.037, wide, h, text, red, '#f3ebdf', 0, {
        border: false,
        height: 0.82,
        font: 'Georgia, serif',
        pixelsPerMetre: 700,
      })
    k.box(0, 1.31, 0.037, 0.16, 0.008, 0.004, '#f3ebdf')
  })
}

/** The yew forks low and fans out over the pavement. Fill the open parts
 * of the surveyed crown with upright sprays, clear of the path beneath. */
function yewBoughs(k: Kit) {
  const [x, z, height, spread] = yew,
    r = rng(157),
    greens = ['#68775e', '#657355', '#596b53', '#536546']
  rigid(k, k.ground(x, z), () => {
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4,
        radius = spread * (0.25 + r(0.07)),
        dx = radius * Math.cos(a),
        dz = radius * Math.sin(a) - 0.35,
        shoot = height - 1.1 - r(1.25),
        bend: P3 = [x + dx * 0.72, 3.7 + r(0.65), z + dz * 0.72],
        // The 2016 view along Round Church Street shows the southern
        // shoulder dropping below the louvres. Keep the broad low fork.
        shoulder = Math.min(1, Math.max(0, (dz + 0.47) / 1.34)),
        top = Math.max(bend[1] + 0.36, shoot - shoulder * (1.57 - 0.22 * dx)),
        tip: P3 = [x + dx, top, z + dz - 0.225 * shoulder]
      k.rod(x, 1.55, z, ...bend, 0.048, 'bark:#44392d', 5)
      k.rod(...bend, ...tip, 0.024, 'bark:#44392d', 4)
      // Start inside the lower canopy. Each spray inclines away from its parent.
      for (let j = 0; j < 72; j++) {
        const t = (j + r()) / 72,
          d = t < 0.4 ? 0.36 + 0.9 * t : 0.72 + 0.28 * ((t - 0.4) / 0.6),
          y = t < 0.4 ? 2.65 + (bend[1] - 2.65) * (t / 0.4) : bend[1] + (top - bend[1]) * ((t - 0.4) / 0.6),
          turn = a + j * 2.4,
          c = Math.cos(turn),
          s = Math.sin(turn),
          taper = shoulder * Math.max(0, (t - 0.4) / 0.6),
          lean = (0.78 - 0.49 * t + r(0.24)) * (1 - 0.28 * taper),
          high = 0.55 + 0.28 * t + r(0.32),
          wide = 0.23 + r(0.17)
        leafCard(
          k,
          (u, v) => [
            x + dx * d + c * (0.19 + v * lean) - s * u * wide,
            y + high * v,
            z + dz * d - 0.225 * taper + s * (0.19 + v * lean) + c * u * wide,
          ],
          greens[j % greens.length],
          [0.45, 0.79 + t * 0.35]
        )
      }
    }
  })
}

function* paint(k: Kit) {
  // Flagged court from the gate to the west door
  const round = [-40, -27, -13, 0, 13, 27, 40].map((deg): Vec2 => {
    const a = (deg * Math.PI) / 180
    return church(-7.6 * Math.cos(a), -7.6 * Math.sin(a))
  })
  pave(
    k,
    [
      southWest(0.3, -0.35),
      southWest(0.3, 2.2),
      church(-9.6, 5.1),
      ...round,
      church(-9.6, -5.4),
      west(10.4, 2.2),
      west(10.4, -0.35),
    ],
    level.flags,
    flags
  )
  // Narrow edge between the raised pavements and the wall
  const edge = (line: Vec2[]) => pave(k, line, level.edge, 'flags:#cfc7b8')
  edge([west(10.7, -0.9), west(3.1, -0.9), west(3.1, 0), west(10.7, 0)])
  edge([north(3.1, -0.9), north(18.7, -0.9), north(18.7, 0), north(3.1, 0)])
  edge([northEast(0, -0.9), northEast(9.9, -0.9), northEast(9.9, 0), northEast(0, 0)])
  edge([southWest(0, -0.9), southWest(9.3, -0.9), southWest(9.3, 0), southWest(0, 0)])
  // Round the corner of the two streets, under the ends of their pavements
  pave(
    k,
    [west(3.1, -0.8), west(-1.1, -0.9), north(3.1, -0.8), ...walls[0].slice(1, -1).reverse()],
    level.under,
    'flags:#cfc7b8'
  )
  // From the end of that wall to the path
  pave(
    k,
    [
      [94.6, -513.6],
      [96.2, -514.6],
      [97.4, -513.5],
      [95.6, -512.5],
    ],
    level.under,
    'flags:#cfc7b8'
  )
  // Slabs on both sides of the narrow path, up to the wall and the houses
  const slabs = 'flags:#c9c5bc'
  pave(k, [path(0.4, 0), path(18.4, 0.1), path(24, 0), path(24, -0.95), path(0.4, -0.95)], level.under, slabs)
  pave(k, [path(0.2, -2.4), path(17, -2.4), path(17, -3.7), path(0.2, -3.7)], level.under, slabs)
  yield
  // Beds behind the walls
  const beds = [
    [
      north(1.4, 0.1),
      north(15.8, 0.1),
      north(15.8, 2.1),
      north(4.4, 2.1),
      west(4.6, 2),
      west(8.2, 1.9),
      west(8.2, 0.1),
      west(1.4, 0.1),
    ],
    [
      northEast(1.4, 0.1),
      northEast(9.7, 0.1),
      church(3.4, -14.8),
      church(1.2, -13.6),
      church(1.2, -10.6),
      northEast(1.6, 3.2),
    ],
    [
      southWest(2.9, 0.1),
      southWest(8.9, 0.1),
      path(0.4, 0.1),
      path(17.5, 0.1),
      church(2.4, 7.6),
      church(-0.4, 8.1),
      path(10, 2),
      path(3, 3.6),
      southWest(3, 2.6),
    ],
  ]
  for (const ring of beds) {
    pave(k, ring, level.soil, soil)
    yield
  }
  for (const line of walls) yield* churchWall(k, line)

  terrain(k, () => {
    stump(k, gate[0], -0.8, 0.06)
    stump(k, gate[1], 0.9, -0.05)
    for (const at of northGap) stump(k, at, 0.6, 0)
    // Street name and water plate on the outside of the wall
    const street = yawOf(north(2, 0), north(0, 0)),
      on = (s: number, y: number, draw: () => void) => {
        const [x, z] = north(s, -0.19)
        k.at(x, y, z, street, draw)
      }
    on(4.3, 0.52, () => {
      k.box(0, 0, 0.012, 1.3, 0.15, 0.02, '#e9e8e2')
      k.sign(0, 0, 0.024, 1.26, 0.13, 'ROUND CHURCH STREET', '#e9e8e2', '#26282a', 0, {
        border: false,
        height: 0.8,
        font: 'Georgia, serif',
        pixelsPerMetre: 700,
      })
    })
    on(6.5, 0.5, () => {
      k.box(0, 0, 0.012, 0.16, 0.19, 0.02, '#2f79a8')
      k.box(0, 0, 0.024, 0.12, 0.004, 0.004, '#dfe9ee')
    })
    for (const [x, z] of boards) k.at(x, 0, z, street, () => k.box(0, 0.9, 0, 0.12, 2.05, 0.12, post))
    board(k, boards[1], boards[0])
    board(k, boards[2], boards[1])
  })
  yield
  terrain(k, () => {
    // Pier at the end of the wall, with a black lantern on scrolled legs
    k.at(pier[0], 0, pier[1], yawOf(path(0, 0), path(1, 0)), () => {
      k.box(0, 0.8, 0, 0.66, 1.9, 0.66, 'stock:#b3ada0')
      k.box(0, 1.79, 0, 0.8, 0.12, 0.8, capstone)
      k.box(0, 1.88, 0, 0.66, 0.08, 0.66, capstone)
      for (const s of [-1, 1]) {
        k.rod(s * 0.16, 1.92, 0, s * 0.05, 2.2, 0, 0.016, iron, 6)
        k.rod(0, 1.92, s * 0.16, 0, 2.2, s * 0.05, 0.016, iron, 6)
      }
      k.cyl(0, 2.32, 0, 0.035, 0.035, 0.32, iron, 8)
      k.cyl(0, 2.68, 0, 0.17, 0.1, 0.4, '#d9d8cc', 4, 0, Math.PI / 4)
      for (const [s, t] of [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ])
        k.rod(s * 0.075, 2.48, t * 0.075, s * 0.125, 2.88, t * 0.125, 0.014, iron, 5)
      k.cyl(0, 2.47, 0, 0.12, 0.09, 0.05, iron, 4, 0, Math.PI / 4)
      k.cyl(0, 2.97, 0, 0.06, 0.23, 0.18, iron, 4, 0, Math.PI / 4)
      k.cyl(0, 3.1, 0, 0.02, 0.05, 0.14, iron, 6)
    })
    // Old headstone by the buttress
    k.at(headstone[0], 0, headstone[1], yawOf(path(1, 0), path(0, 0)) + 0.2, () => {
      k.box(0, 0.25, 0, 0.62, 0.8, 0.1, 'stone:#a39985', -0.05)
      k.cyl(0, 0.63, -0.02, 0.31, 0.31, 0.1, 'stone:#a39985', 18, Math.PI / 2 - 0.05)
    })
  })
  yield
  absolute(k, () => gateSteps(k))
  for (const [name, line, depth, height] of hedges) {
    if (name === 'turret') hedge(k, line, height, depth, '#6d8d4b')
    else gateBox(k, line, depth, height)
    yield
  }
  yield
  // Grey-blue sage and evergreen shrubs along Round Church Street
  const greens = ['#58793f', '#46683a', '#6b8747', '#527344']
  for (let i = 0, s = 2.6; s < 15.6; i++, s += 1.05) {
    const [x, z] = north(s, i % 2 ? 1.5 : 0.95)
    if (i % 5 < 2) shrub(k, x, z, 0.95 + (i % 3) * 0.12, greens[i % 4])
    else lavender(k, x, k.ground(x, z) - 0.02, z, 1.5 + (i % 3) * 0.2, i)
    if (i % 3 === 2) {
      const [u, v] = north(s + 0.4, 0.55)
      shrub(k, u, v, 0.5, '#8d9a45')
    }
    if (i % 4 === 3) yield
  }
  // Low gold and green leaves on Bridge Street, then a mixed bed towards the path
  for (const [i, s] of [3.6, 4.7, 5.8, 6.9, 7.8].entries())
    shrub(k, ...west(s, i % 2 ? 0.9 : 0.7), 0.62 + (i % 2) * 0.16, i % 2 ? '#94a048' : greens[i % 4])
  yield
  for (const [i, s] of [3.6, 4.9, 6.1, 7.3].entries()) {
    const [x, z] = southWest(s, 0.95)
    if (i % 2) shrub(k, x, z, 0.8, greens[i])
    else lavender(k, x, k.ground(x, z) - 0.02, z, 1.5, i + 3)
  }
  for (const [i, [s, d]] of [
    [4.2, 1.1],
    [6.6, 0.9],
    [9.4, 1],
    [12.2, 0.75],
    [15.2, 0.8],
  ].entries())
    shrub(k, ...path(s, d), i < 3 ? 1 + (i % 2) * 0.2 : 0.65, greens[(i + 1) % 4])
  yield
  for (const [i, [s, d]] of [
    [3.2, 0.8],
    [5.4, 0.9],
    [7.4, 0.8],
    [9, 1],
  ].entries())
    shrub(k, ...northEast(s, d), 0.7 + (i % 2) * 0.15, greens[i])
  yield
  // Low boughs of the yew on the side away from the path
  yewBoughs(k)
  for (const [i, [s, d]] of [
    [1.5, 2.4],
    [2.9, 1.5],
    [3.3, 2.9],
  ].entries())
    shrub(k, ...northEast(s, d), 1.5 + i * 0.2, '#3f5a36')
  yield
}

export default { paint } satisfies Place
