import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, panel, type Point } from '../regional/homeFinish'
import {
  along,
  board,
  door,
  eavesBoard,
  lights,
  lintel,
  onFront,
  opening,
  ridge,
  sash,
  sill,
  slope,
  stack,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { black, fascia, grimy, pilaster, slates, sooty } from '../regional/norfolkWestParts'
import { domestic, downpipe, sheers } from './norfolkDomestic'
import { clearPane, norfolkDoor } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// 67 Norfolk Street, the former Tailor’s Arms. The house kept its old
// shop surround, white infill and angled entrance after conversion.
// https://capturingcambridge.org/petersfield/norfolk-street/67-norfolk-street-the-tailors-arms/
// https://www.dearreader.blog/hunting-the-ghosts-of-local-businesses/
const eaves = 5.719,
  peak = 7.962,
  soffit = 2.649
const paint = '#484541',
  dark = '#393734',
  white = '#e6dfd2'
const gault = coat('gault:#876c52:#a28b72:0.78')
const wash = coat('painted:#ede6dd')
const cut = 1.138,
  start = 5.087,
  end = 8.831,
  flank = 7.181

// Only the bottom lines of the ghost sign are still readable. Break
// up the painted letters at the mortar joints and across their faces.
function ghost(k: Kit) {
  panel(k, 8.067, 9.832, 3.136, 5.527, 0.004, coat('gault:#90624c:#a78d75:0.84'))
  board(
    k,
    8.953,
    3.735,
    0.012,
    1.748,
    1.081,
    (c, w, h) => {
      c.scale(w / 480, h / 296)
      c.fillStyle = '#b69a78'
      c.font = 'bold 88px Georgia, serif'
      c.fillText('ALES &', 229, 154, 431)
      c.fillText('STOUT.', 248, 244, 458)
      c.strokeStyle = '#c3a688'
      c.lineWidth = 2
      c.strokeText('ALES &', 229, 154, 431)
      c.strokeText('STOUT.', 248, 244, 458)
      for (let row = 0; row < 14; row++) {
        const y = 5 + row * 21
        c.clearRect(0, y, 480, 3)
        for (let x = (row % 2) * 31; x < 480; x += 62) c.clearRect(x, y, 3, 21)
      }
      for (let i = 0; i < 1480; i++) {
        c.clearRect((i * 173) % 481, (i * 101 + (i % 11) ** 2) % 295, 1 + (i % 9), 2 + (i % 4))
      }
    },
    { scale: 276, clear: true }
  )
}

// Gathered sheers behind the retained glass. A small mauve bouquet
// appears on the sill in both photographs.
function formerDisplay(k: Kit, o: Opening, front: boolean) {
  const { x, w, deep, low } = o
  lights(k, o, { parts: 1, transom: 1.877, frame: dark, glass: clearPane })
  sheers(k, o, paint)
  sill(k, o, paint, 0.095, 0.096, 0.112)
  if (!front) return
  k.box(x, 2.136, -deep + 0.036, 0.072, 0.477, 0.071, dark)
  const z = -deep - 0.132
  k.box(x, low + 0.087, z, w - 0.105, 0.093, 0.249, '#4b443d')
  for (const u of [-0.159, 0.157]) k.cyl(x + u, low + 0.207, z, 0.033, 0.035, 0.153, '#342b24', 7)
  k.cyl(x, low + 0.181, z, 0.073, 0.056, 0.151, '#805b59', 8)
  for (let i = 0; i < 7; i++)
    k.ball(
      x + 0.074 * Math.sin(i * 2.39),
      low + 0.294 + 0.037 * Math.cos(i * 3.074),
      z + 0.028 * Math.cos(i * 2.39),
      0.048,
      0.048,
      0.04,
      i % 3 ? '#b7808a' : '#d4a4ad'
    )
}

// The moulding turns around the square upper storey, above the
// oblique entrance. The consoles remain over the two end uprights.
function casing(k: Kit, l: number, r: number, w: number, side = false) {
  const first = side ? 0 : l,
    last = side ? r : w
  fascia(k, [first, last], [soffit, 3.018], paint, { out: 0.093, crown: 0.084, over: 0.127, flash: 0.039 })
  k.box((l + r) / 2, 2.528, 0.031, r - l, 0.254, 0.124, paint)
  for (const x of [l + 0.083, r - 0.083]) {
    pilaster(k, x, 0.161, [-0.084, 2.63], paint, { out: 0.108, panel: false, foot: 0.251 })
    k.box(x, 2.881, 0.132, 0.164, 0.303, 0.143, dark)
    k.box(x, 2.826, 0.194, 0.121, 0.19, 0.103, paint, -0.371)
    for (const y of [2.724, 2.996]) k.cyl(x, y, 0.198, 0.058, 0.058, 0.143, paint, 8, 0, 0, Math.PI / 2)
  }
}

function street(k: Kit, s: Site) {
  const [, , , left, right] = s.ring
  const a = opening(2.687, 1.047, 3.647, 5.337, 0.139)
  const b = opening(7.512, 1.037, 3.278, 5.418, 0.136)
  wall(k, s, left, right, { base: soffit, tops: eaves, bands: [[99, gault]], ops: [a, b] }, (w) => {
    domestic(k, a, white, 0.327)
    domestic(k, b, white)
    sheers(k, b)
    for (const o of [a, b]) lintel(k, o, white, 0.233, 0.038, o === a ? 0 : 0.098)
    k.rod(7.488, 3.371, -0.219, 7.596, 3.818, -0.219, 0.008, '#635639', 5)
    for (let i = 0; i < 4; i++)
      k.ball(7.555 + i * 0.017, 3.613 + i * 0.061, -0.209, 0.027, 0.035, 0.026, i % 2 ? '#9a6f70' : '#bf8797')
    k.rod(4.985, 3.217, 0.016, 4.979, eaves - 0.133, 0.016, 0.011, '#c29f71', 5)
    ghost(k)
    casing(k, start, end, w)
  })
  const leaf = opening(2.678, 1.102, s.grade(2.678, 0.21) + 0.101, 2.62, 0.141)
  wall(
    k,
    s,
    left,
    [start, 0],
    {
      tops: soffit,
      bands: [
        [0.193, grimy],
        [99, gault],
      ],
      ops: [leaf],
    },
    () => {
      norfolkDoor(k, leaf, 2.239, '#4c4748', 1.041, 2.126)
      k.box(leaf.x, 1.603, -0.336, leaf.w, 1.372, 0.024, '#393e43')
      k.box(leaf.x, 2.426, -0.204, leaf.w, 0.365, 0.026, '#a49783')
      for (let i = 0; i < 6; i++)
        k.box(leaf.x, 2.316 + i * 0.042, -0.18, leaf.w - 0.084, 0.014, 0.025, '#d4c9b1')
      k.box(leaf.x, leaf.low - 0.065, 0.061, 1.198, 0.13, 0.388, '#968371')
      lintel(k, leaf, white, 0.252, 0.169, 0, 0.043)
      k.box(3.722, 2.746, 0.133, 0.358, 0.23, 0.264, '#8b4235')
      k.box(3.685, 2.763, 0.268, 0.123, 0.088, 0.017, '#c27559')
      k.box(0.696, 0.318, 0.097, 0.209, 0.281, 0.189, '#806f59')
      k.box(0.696, 0.318, 0.196, 0.168, 0.208, 0.031, '#548080')
    }
  )
  const front = opening(7.512 - start, 1.642, 0.923, 2.42, 0.162)
  wall(
    k,
    s,
    [start, 0],
    [end, 0],
    {
      tops: soffit,
      bands: [
        [0.833, flat('#e3d9cd')],
        [99, wash],
      ],
      ops: [front],
    },
    () => {
      formerDisplay(k, front, true)
      k.box((end - start) / 2, 0.247, 0.011, end - start, 0.032, 0.028, white)
      for (const x of [0.994, 3.413]) {
        k.box(x, 0.099, 0.02, 0.244, 0.191, 0.039, '#aca292')
        for (let i = 0; i < 5; i++) k.box(x - 0.081 + i * 0.041, 0.099, 0.043, 0.017, 0.134, 0.019, '#766c60')
      }
      k.box(3.519, 2.247, 0.074, 0.181, 0.273, 0.154, white)
      k.box(3.519, 2.14, 0.151, 0.177, 0.035, 0.022, '#252324')
      k.box(3.519, 2.303, 0.152, 0.092, 0.026, 0.019, '#74716e')
    }
  )
}

function entrance(k: Kit, s: Site, turn: Vec2) {
  const corner: Vec2 = [end, 0]
  const mid = Math.hypot(turn[0] - end, turn[1]) / 2
  const entry = opening(mid, 1.064, s.grade(9.552, -0.412) + 0.147, 2.623, 0.181)
  wall(k, s, corner, turn, { tops: soffit, bands: [[99, flat(paint)]], ops: [entry] }, () => {
    door(k, entry, { paint: '#625650', frame: paint, over: 0.414, step: false, glass: clearPane })
    for (const side of [-1, 1]) {
      k.box(mid + side * 0.221, 1.786, -0.13, 0.353, 0.041, 0.028, '#453c37')
      k.box(mid + side * 0.689, 1.312, 0.028, 0.196, 2.69, 0.136, paint)
    }
    k.box(mid, 2.41, -0.304, 1.059, 0.431, 0.024, '#b09476')
    k.box(mid, entry.low - 0.105, 0.042, mid * 2 + 0.094, 0.212, 0.621, '#b1a392')
    k.box(mid - 0.33, 1.107, -0.084, 0.132, 0.027, 0.045, 'metal:#bdad9a')
    k.box(mid, 0.917, -0.119, 0.268, 0.059, 0.035, 'metal:#b1906c')
    k.box(mid, 0.917, -0.101, 0.203, 0.019, 0.012, '#312827')
    k.box(mid, 1.598, -0.113, 0.081, 0.112, 0.054, '#413a38')
    k.sign(mid, 1.739, -0.063, 0.178, 0.098, '67', 'transparent', '#e2ceb1', 0, { border: false })
  })
  k.tri([end, soffit, 0], [turn[0], soffit, turn[1]], [s.width, soffit, 0], dark)
}

function terrace(k: Kit, s: Site) {
  const [, , , , a, b] = s.ring
  const turn = along(a, b, cut),
    breakAt = along(a, b, flank)
  const upper = [opening(1.718, 1.053, 3.267, 5.381, 0.131), opening(5.475, 1.022, 3.267, 5.381, 0.131)]
  wall(k, s, a, b, { base: soffit, tops: eaves, bands: [[99, sooty]], ops: upper }, (w) => {
    for (const o of upper) {
      domestic(k, o, white, 0.217)
      sheers(k, o)
      lintel(k, o, white, 0.238, 0.047, 0.041)
    }
    casing(k, cut, flank, w, true)
    downpipe(k, flank + 0.174, eaves)
  })
  const side = opening(3.95 - cut, 1.647, 0.933, 2.409, 0.156)
  wall(
    k,
    s,
    turn,
    breakAt,
    {
      tops: soffit,
      bands: [
        [0.824, flat('#dfd4c8')],
        [99, wash],
      ],
      ops: [side],
    },
    () => {
      formerDisplay(k, side, false)
      for (const [x, y] of [
        [0.336, 0.182],
        [5.349, 0.567],
      ])
        k.box(x, y, 0.023, 0.237, 0.142, 0.054, '#c6b7a6')
    }
  )
  wall(k, s, breakAt, b, { tops: soffit, bands: [[99, sooty]] })
  entrance(k, s, turn)
}

function roof(k: Kit, s: Site) {
  const [a, b, c, d, e, f] = s.ring
  const tip = along(d, c, 3.645),
    span = Math.hypot(...c)
  const p: Point = [tip[0], peak, tip[1]],
    q: Point = [7.959, peak, tip[1]],
    m: Point = [3.324, peak, tip[1]]
  const lift = ([x, z]: Vec2): Point => [x, eaves, z]
  // Keep the step in the rear wall and bring the front plane around
  // onto the hip above Blossom Street.
  for (const [u, v, t] of [
    [d, e, q],
    [e, f, q],
    [f, a, q],
    [a, b, m],
    [b, c, p],
  ] as const) {
    slope(k, s, [lift(u), lift(v), t], slates, eaves)
    eavesBoard(k, u, v, eaves, { trim: '#453c36', gutter: black, out: 0.118, drop: 0.012 })
  }
  for (const [u, t, v] of [
    [d, q, p],
    [a, m, q],
    [b, p, m],
  ] as const)
    slope(k, s, [lift(u), t, v], slates, eaves)
  for (const edge of [p, lift(e), lift(f)]) ridge(k, q, edge, '#585657', 0.072)
  stack(k, { x: 5.446, z: -3.716, long: 1.237, top: 9.003, low: 6.143, pots: 2, brick: grimy })
  wall(k, s, c, d, {
    tops: [
      [0, eaves],
      [span - 3.645, peak],
      [span, eaves],
    ],
    bands: [[99, grimy]],
  })
  for (const [u, v, n] of [
    [f, a, 3],
    [b, c, 1],
  ] as const) {
    const len = Math.hypot(u[0] - v[0], u[1] - v[1])
    const ops = Array.from({ length: n }, (_, i) => opening(((i + 0.5) * len) / n, 0.918, 3.439, 5.228))
    ops.push(opening(0.936, 1.126, 0.856, 2.441))
    wall(k, s, u, v, { tops: eaves, bands: [[99, sooty]], ops }, () => {
      for (const o of ops) {
        sash(k, o, { frame: white })
        sill(k, o, white)
      }
    })
  }
  wall(k, s, a, b, { tops: eaves, bands: [[99, grimy]] })
}

export default {
  id: 'w134381424',
  name: '67 Norfolk Street',
  view: [1309.805, -78.998, 1312.056, -69.484, 3.071],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      street(k, s)
      terrace(k, s)
      roof(k, s)
    })
    return true
  },
} satisfies BuildingDetail
