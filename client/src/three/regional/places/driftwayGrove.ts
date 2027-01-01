import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { foliage, leafSprays } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { brickWall, onGround, pier } from '../brickWalls'
import { closeBoards } from '../closeBoards'
import {
  door,
  eavesBoard,
  lights,
  lintel,
  onEdge,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  room,
  sash,
  sill,
  slope,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../gwydirParts'
import { coat, type Point } from '../homeFinish'
import { cantedBay } from '../newnhamBays'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { along, boardFence, pave, shrub } from '../placeParts'
import { strip, thicket, tuft } from '../ruralParts'
import {
  at,
  drive,
  eastHedge,
  eastWall,
  gardenReturn,
  greenLine,
  greenReturn,
  grove,
  highWall,
  northHedge,
} from './plans/driftwayGrove'

// D04 B696, The Grove and the narrow part of the Driftway. Newnham
// Croft Conservation Area Appraisal, 2013, pp. 9, 15 and 55. The aerial
// in the particulars for 18 Lammas Field shows the private west elevation.
const frame = '#e6e3db',
  stone = '#c5bdab',
  iron = 'metal:#353635',
  edge = '#4d4c4a'
const brick = coat('gault:#bca987:#b5a790:.83')
const bands: Bands = [
  [0.296, coat('gault:#817045')],
  [9, brick],
]
const slate = coat('slate:#504f53')

function window(k: Kit, o: Opening, kind: 'sash' | 'grille' | 'new' | 'cast' | 'pointed' = 'sash') {
  const { x, w, low, top, deep } = o
  const glass = low > 2 ? 'glass:#979996' : room(x + top)
  if (kind === 'grille' || kind === 'cast') {
    lights(k, o, { frame: kind === 'grille' ? frame : edge, parts: 2, glass, bars: 2 })
    if (kind === 'grille') {
      for (const y of [low + 0.121, top - 0.108]) k.box(x, y, 0.015, w + 0.057, 0.028, 0.033, iron)
      for (let i = -2; i <= 2; i++)
        k.box(x + i * w * 0.18, (low + top) / 2, 0.021, 0.021, top - low, 0.021, iron)
    }
  } else if (kind === 'new') lights(k, o, { frame, parts: 2, transom: top - 0.41, glass })
  else {
    sash(k, o, { frame, lights: 4, rows: 2, glass, blind: low > 2 ? 0.162 : undefined })
    if (kind === 'pointed') {
      // The rear sash with pointed glazing bars.
      const d = (w - 0.11) / 4
      for (let i = 0; i < 4; i++) {
        const centre = x + (i - 1.5) * d
        const z = 0.05 - deep
        for (const side of [-1, 1]) {
          const foot = centre + (side * d) / 2
          const a: Point = [foot - 0.012, top - 0.393, z],
            b: Point = [centre + 0.012, top - 0.066, z]
          k.tri(a, [foot + 0.012, top - 0.393, z], b, frame)
          k.tri(a, b, [centre - 0.012, top - 0.066, z], frame)
        }
      }
    }
  }
  sill(k, o, stone, 0.076, 0.067, 0.031)
  if (kind !== 'new' && kind !== 'cast') lintel(k, o, '#b3a386', 0.141, 0.017, 0.045, 0.012)
}

// Keep the two small lights in the end wall. The garden door is in
// a projecting porch in the middle of the west elevation.
function ends(k: Kit, s: Site) {
  const r = s.ring
  const ops = [1.172, 5.134].flatMap((x) => [
    opening(x, 0.893, 0.863, 2.056, 0.117),
    opening(x, 1.12, 2.957, 4.578, 0.11),
  ])
  wall(k, s, r[14], r[15], { tops: 5.271, bands, ops }, (w) => {
    for (const o of ops) window(k, o, o.low < 2 ? 'grille' : 'sash')
    for (const x of [0.132, w - 0.138]) pipe(k, x, 0.063, 5.102, 0.066, iron)
    k.box(w * 0.644, 2.29, 0.067, 0.174, 0.14, 0.135, iron)
  })
  const westEnd = [opening(2.638, 1.209, 0.591, 2.241), opening(2.638, 1.219, 2.938, 4.604)]
  wall(k, s, r[15], r[16], { tops: 5.271, bands, ops: westEnd }, () => {
    for (const o of westEnd) window(k, o)
    k.box(0.919, 4.838, 0.051, 0.294, 0.162, 0.089, '#ddd8c8')
  })
  // South wing and the low splayed bay beyond the garden wall.
  const back = [
    opening(1.372, 1.108, 0.669, 2.338),
    opening(1.372, 1.14, 3.17, 4.784),
    opening(4.827, 1.228, 3.174, 4.837),
  ]
  wall(k, s, r[0], r[5], { tops: 5.711, bands, ops: back }, () => {
    for (const o of back) window(k, o)
  })
  cantedBay(k, s, r.slice(1, 5), {
    head: 2.477,
    rise: 0.523,
    stone: frame,
    brick: 'gault:#b7a280',
    windows: [[0.462, 2.344]],
    casement: true,
  })
  const south = [
    opening(1.683, 1.042, 0.173, 2.391),
    opening(4.073, 1.27, 0.636, 2.389),
    opening(2.734, 1.231, 3.126, 4.843),
  ]
  wall(k, s, r[23], r[0], { tops: 5.711, bands, ops: south }, (w) => {
    door(k, south[0], { paint: frame, kind: 'glazed', glass: room(6) })
    for (const o of south.slice(1)) window(k, o)
    pipe(k, w - 0.157, 0.052, 5.531, 0.067, iron)
  })
}

function west(k: Kit, s: Site) {
  const r = s.ring,
    top = 5.169
  const ops = [1.169, 4.2, 6.919].map((x) => opening(x, 1.189, 2.948, 4.609, 0.109))
  for (const x of [1.169, 6.919]) ops.push(opening(x, 1.189, 0.532, 2.308, 0.133))
  wall(k, s, r[17], r[22], { tops: top, bands, ops }, (w) => {
    for (const o of ops) window(k, o)
    for (const x of [0.126, w - 0.113]) pipe(k, x, 0.053, top - 0.113, 0.063, iron)
  })
  const leaf = opening(0.896, 1.174, 0.169, 2.316, 0.232)
  wall(k, s, r[19], r[20], { tops: 2.581, bands, ops: [leaf] }, () => {
    door(k, leaf, { paint: '#333e3b', frame, over: 0.254, kind: 'panels' })
    for (const x of [0.155, 1.636]) k.box(x, 1.311, 0.023, 0.144, 2.496, 0.132, '#bfab8b')
  })
  for (const i of [18, 20]) wall(k, s, r[i], r[i + 1], { tops: 2.581, bands })
  const [a, b, c, d] = r.slice(18, 22)
  const peak: Point = [0.356, 2.92, (b[1] + c[1]) / 2]
  const eave = ([x, z]: Vec2): Point => [x, 2.587, z]
  for (const [p, q] of [
    [a, b],
    [b, c],
    [c, d],
  ]) {
    slope(k, s, [eave(p), eave(q), peak], slate, 2.587)
    eavesBoard(k, p, q, 2.611, { trim: edge, out: 0.109, drop: 0.068 })
  }
}

function east(k: Kit, s: Site) {
  const r = s.ring
  // Mix of older casements and the plainer replacements at first floor.
  for (const [a, b, top, centres] of [
    [13, 14, 5.271, [1.371, 3.984]],
    [7, 12, 5.169, [1.32, 4.073, 6.91]],
    [5, 6, 5.711, [1.456, 4.492]],
  ] as [number, number, number, number[]][]) {
    const ops = centres.map((x) => opening(x, 1.074, top - 2.299, top - 0.799))
    for (const x of centres) if (a !== 7 || x < 3.5) ops.push(opening(x, 0.996, 0.824, 2.253))
    wall(k, s, r[a], r[b], { tops: top, bands, ops }, () => {
      for (const o of ops)
        window(k, o, o.low < 2 ? 'cast' : a === 7 ? 'new' : a === 5 && o === ops[0] ? 'pointed' : 'sash')
    })
  }
  // Narrow lean-to in the survey.
  const leaf = opening(1.543, 0.943, 0.136, 2.187, 0.141)
  wall(k, s, r[9], r[10], { tops: 2.436, bands, ops: [leaf] }, () =>
    door(k, leaf, { kind: 'plain', paint: '#475149' })
  )
  for (const i of [8, 10]) {
    const heights = i === 8 ? [2.971, 2.436] : [2.436, 2.971]
    wall(k, s, r[i], r[i + 1], {
      tops: [
        [0, heights[0]],
        [1.644, heights[1]],
      ],
      bands,
    })
  }
  pitch(k, s, r[9], r[10], {
    eaves: 2.436,
    run: 1.644,
    rise: 0.535,
    ends: [0.072, 0.072],
    paint: slate,
    trim: edge,
    out: 0.127,
  })
}

// Lower twin ridges meet in a central valley. The end wings rise to
// separate hips. All heights are above the same ground floor.
function roofs(k: Kit, s: Site) {
  const r = s.ring
  const hip = (x: number, z: number, u: number, v: number, eaves: number, top: number) => {
    const a: Point = [x, eaves, z],
      b: Point = [u, eaves, z],
      c: Point = [u, eaves, v],
      d: Point = [x, eaves, v]
    const run = Math.min(u - x, v - z) / 2
    const p: Point = [x + run, top, z + run],
      q: Point = [u - run, top, v - run]
    if (u - x > v - z) {
      slope(k, s, [a, b, q, p], slate, eaves)
      slope(k, s, [b, c, q], slate, eaves)
      slope(k, s, [c, d, p, q], slate, eaves)
      slope(k, s, [d, a, p], slate, eaves)
      ridge(k, b, q, edge, 0.037)
      ridge(k, d, p, edge, 0.037)
    } else {
      slope(k, s, [a, b, p], slate, eaves)
      slope(k, s, [b, c, q, p], slate, eaves)
      slope(k, s, [c, d, q], slate, eaves)
      slope(k, s, [d, a, p, q], slate, eaves)
      ridge(k, b, p, edge, 0.037)
      ridge(k, d, q, edge, 0.037)
    }
    ridge(k, a, p, edge, 0.037)
    ridge(k, c, q, edge, 0.037)
    ridge(k, p, q, edge, 0.061)
  }
  hip(-0.176, -19.716, 6.505, -14.051, 5.208, 6.531)
  hip(0.183, -14.279, 3.951, -5.96, 5.093, 6.094)
  hip(3.951, -14.279, 7.59, -5.96, 5.093, 6.136)
  hip(-0.151, -6.194, 7.039, 0.184, 5.65, 7.093)
  // Close the shallow steps between wings, including the taller
  // southern hip. Continue the narrow eaves where the windows return.
  for (const [p, q, high] of [
    [r[16], r[13], 5.271],
    [r[12], r[13], 5.169],
    [r[6], r[23], 5.711],
    [r[6], r[7], 5.169],
  ] as [Vec2, Vec2, number][])
    wall(k, s, p, q, { tops: high, bands })
  const edgeBoard = (a: number, b: number, y: number, out: number, dentils = false) => {
    eavesBoard(k, r[a], r[b], y, { trim: edge, gutter: iron, out, drop: 0.064, ends: [0.17, 0.17] })
    if (dentils)
      onEdge(k, r[a], r[b], (w) => {
        const n = Math.round(w / 0.269)
        for (let i = 0; i < n; i++) k.box((w * (i + 0.5)) / n, y - 0.198, 0.043, 0.112, 0.113, 0.132, '#af9a7a')
      })
  }
  edgeBoard(13, 14, 5.271, 0.175)
  edgeBoard(14, 15, 5.271, 0.214, true)
  edgeBoard(15, 16, 5.271, 0.176, true)
  edgeBoard(17, 22, 5.169, 0.173)
  edgeBoard(7, 12, 5.169, 0.172)
  edgeBoard(23, 0, 5.711, 0.151)
  edgeBoard(0, 5, 5.711, 0.184)
  edgeBoard(5, 6, 5.711, 0.159)
  const clay = '#95816a'
  for (const [x, z, top, pots] of [
    [1.116, -14.087, 6.753, 2],
    [4.003, -7.926, 7.355, 3],
    [6.349, -3.454, 7.487, 2],
    [3.219, -1.503, 7.619, 2],
  ])
    stack(k, {
      x,
      z,
      wide: 0.588,
      long: pots === 2 ? 0.788 : 1.026,
      low: 4.977,
      top,
      pots,
      brick,
      clay,
      tall: 0.325,
      across: true,
    })
}

function boundary(k: Kit) {
  // The weather-darkened wall has almost flush piers and a flat coping.
  const old = coat('gault:#827a65:#887e70:.72')
  brickWall(k, highWall, { high: 2.386, deep: 0.292, brick: old, coping: 'stone:#786c58', over: 0.013 })
  brickWall(k, eastWall, { high: 1.903, deep: 0.239, brick: old, coping: 'stone:#978873' })
  const below = coat('gault:#736b53')
  const rand = rng(209774098)
  for (let i = 1; i < highWall.length; i++) {
    const a = highWall[i - 1],
      b = highWall[i],
      n = Math.ceil(length(a, b) / 3.756)
    for (let j = 0; j < n; j++) {
      const mix = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      const p = mix(j / n),
        yaw = yawOf(a, b)
      onGround(k, p, yaw, () => {
        pier(k, 0.393, 0.377, -0.163, 2.442, old)
        k.box(0, 2.458, 0, 0.416, 0.069, 0.388, 'stone:#817258')
      })
      onGround(k, mix((j + 0.5) / n), yaw, () =>
        pier(k, length(a, b) / n, 0.303, -0.194, 0.332 + rand(0.238), below)
      )
    }
  }
  closeBoards(k, gardenReturn, 1.915, ['#6f6753', '#665746', '#715942'])
  along(k, drive, 5, (w) => {
    for (const side of [-1, 1]) {
      for (let j = 0; j < 16; j++)
        k.box((side * (j + 0.5) * w) / 32, 0.976, 0, w / 32 - 0.008, 1.827, 0.067, '#88725b')
      k.box((side * w) / 2, 0.945, 0, 0.161, 2.007, 0.167, '#6f5d4b')
      for (const y of [0.272, 1.706]) k.box((side * w) / 4, y, -0.048, w / 2, 0.088, 0.058, '#977957')
      k.rod(side * (w / 2 - 0.124), 0.304, -0.052, side * 0.045, 1.681, -0.052, 0.067, '#977957', 4)
    }
  })
  // A worn apron leads from the lane to the estimated private entrance.
  pave(k, [at(5.231, 2.019), at(10.207, 1.935), highWall[0], drive[0]], -0.008, 'gravel:#969181')
}

// Keep the road at its mapped width past every junction, including the
// public path on the west. Taper by the wall, where the survey and
// both approach photographs show a narrower, unkerbed lane.
const lane: NonNullable<Place['ribbon']> = (k, f, i, s) => {
  streetParking(k, f.id, i)
  const { half, d, point } = s
  const narrow = 2.08
  const span = (start: number, end: number, a: number, b: number, paint = false) => {
    const t = start / d,
      u = end / d
    strip(k, s, [-a, -b], [a, b], 'asphalt:#989799', -0.009, t, u)
    for (const side of [-1, 1]) {
      const offset = (n: number): Vec2 => [side * (a - n), side * (b - n)]
      strip(k, s, offset(0), offset(-0.163), 'aggregate:#898473', -0.021, t, u)
      if (paint)
        for (const inset of [0.123, 0.253])
          strip(k, s, offset(inset - 0.026), offset(inset + 0.026), 'marking:#c8ae63', 0.003, t, u)
    }
  }
  if (i === 2) {
    span(0, 5.34, half, half)
    span(5.34, d - 6.52, half, narrow)
    span(d - 6.52, d, narrow, narrow, true)
  } else if (i === 3) {
    span(0, d - 6.715, narrow, narrow, true)
    span(d - 6.715, d, narrow, half)
    // Worn white triangles on both approaches to the traffic cushion.
    // Its position is estimated from pp. 9 and 55.
    const mid = 1 - 34.234 / d
    strip(k, s, -1.737, 1.737, 'asphalt:#827d79', -0.001, mid - 1.735 / d, mid + 1.735 / d)
    for (const side of [-1, 1]) {
      const x = side * 0.954
      for (const end of [-1, 1]) {
        const a = mid + (end * 1.482) / d
        k.tri(
          point(a, x + 0.407 * end, 0.007),
          point(a, x - 0.407 * end, 0.007),
          point(mid + (end * 0.648) / d, x, 0.007),
          'marking:#d1cdc3'
        )
      }
    }
  } else span(0, d, half, half)
}

export default {
  homes: {
    w209774044(k, site) {
      const corrected = { ...site, points: grove }
      rigid(k, foundationLevel(corrected), () =>
        onFront(k, corrected, 0, (s) => {
          ends(k, s)
          west(k, s)
          east(k, s)
          roofs(k, s)
        })
      )
    },
  },
  ribbon: lane,
  *paint(k) {
    boundary(k)
    yield
    boardFence(k, greenReturn, 1.847, '#635846')
    thicket(k, greenLine, 1.377, 1.934, { core: ['#4e6131', '#566b3d'], size: 0.367, sprays: 12 })
    yield
    thicket(k, northHedge, 1.191, 1.205, {
      core: ['#536336', '#546a34'],
      size: 0.266,
      sprays: 29,
      rough: 0.073,
    })
    yield
    thicket(k, eastHedge, 0.945, 1.312, { core: ['#60733d', '#52663d'], size: 0.389, sprays: 22 })
    yield
    // Climbers rooted either side of the garden porch.
    onGround(k, grove[0], yawOf(grove[0], grove[1]), () => {
      const rand = rng(209774044)
      for (const z of [-12.128, -8.322]) {
        k.rod(0.15, 0.01, z, 0.211, 2.39, z + 0.123, 0.027, '#615039', 5)
        for (let j = 0; j < 7; j++) {
          leafSprays(k, [0.181, 0.295 + j * 0.339, z + rand(0.212)], 0.275, foliage('#607043'), rand, 38)
        }
      }
    })
    yield
    const rand = rng(44960948)
    for (let j = 0; j < 157; j++) {
      const s = 10.1 + rand(36.482)
      const [x, z] = at(s, 2.119 + rand(0.218))
      tuft(k, x, z, 0.164 + rand(0.257), j % 3 ? '#58653b' : '#5d653b')
      if (j % 4 === 1) shrub(k, x, z, 0.267 + rand(0.144), '#5c733f')
    }
  },
} satisfies Place
