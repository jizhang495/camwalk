import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { rigid } from '../kit'
import { climber } from '../climber'
import { foundationLevel } from '../foundations'
import {
  archRing,
  door,
  eavesBoard,
  lights,
  lintel,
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
} from './gwydirParts'
import { coat, dim, face, sheet, type Point } from './homeFinish'
import { cantedBay } from './newnhamBays'
import { bay, daisy as plot } from './places/plans/mertonSouth'

// No. 1 is nearest Grantchester Street. A closer look west shows two
// circular landing lights, the name tablet and the stepped down roofs.
// https://www.geograph.org.uk/photo/6013654
// https://www.geograph.org.uk/photo/6504484
const chalk = '#f6f5eb',
  iron = '#28292a'
const yellow = 'gault:#a59475:#ada68e:.78'
const rear: Bands = [[Infinity, coat('gault:#c5ae86:#aaa38b:.68')]]
const slate = coat('slate:#505058')
const painted = (colour: string): Bands => [[Infinity, coat('painted:' + colour)]]

/** In this line the two houses of a pair have doors together, but
 * the windows change size, paint and glazing even within a single roof. */
function windowLight(k: Kit, o: Opening, trim: string, seed: number, parts = 0, head = chalk) {
  const glass = room(seed)
  if (parts) lights(k, o, { parts, transom: o.top - 0.39, glass })
  else sash(k, o, { lights: seed % 3 === 1 ? 2 : 1, glass, blind: seed % 5 === 1 ? 0.368 : undefined })
  sill(k, o, trim, 0.073, 0.093, 0.083)
  lintel(k, o, head, 0.218, 0.048, 0.091, 0.026)
}

function panelDoor(k: Kit, o: Opening, paint: string) {
  door(k, o, { paint, over: 0.298 })
  lintel(k, o, chalk)
}

// The two curves meet in a point over each fanlight. Close the corners of
// the rectangular opening in the wall colour and carry the pale soffit
// all the way back to the timber frame, including under the point.
function cottageDoor(k: Kit, o: Opening, paint: string, finish: string) {
  const rise = 0.603,
    foot = o.top - rise,
    radius = o.w / 2
  const at = (i: number, trim: number, z: number): Point => {
    const t = 1 - Math.abs(i) / 6
    return [o.x + Math.sign(i) * (radius + trim) * (1 - t * t), foot + t * (rise + trim), z]
  }
  const wall = coat('painted:' + finish)
  for (let i = -6; i < 6; i++) {
    const a = at(i, 0, 0),
      b = at(i + 1, 0, 0)
    const corner: Point = [o.x + (i < 0 ? -radius : radius), o.top, 0]
    face(
      k,
      [a, b, corner],
      wall,
      [a, b, corner].map(([x, y]): Vec2 => [x, y])
    )
    const l = at(i, 0, 0.036),
      r = at(i + 1, 0, 0.036)
    const p = at(i, 0.176, 0.036),
      q = at(i + 1, 0.176, 0.036)
    k.tri(l, r, q, chalk)
    k.tri(l, q, p, chalk)
    k.tri(p, q, at(i, 0.176, 0), '#dbd9ce')
    k.tri(q, at(i + 1, 0.176, 0), at(i, 0.176, 0), '#dbd9ce')
    k.tri(l, at(i, 0, -o.deep), at(i + 1, 0, -o.deep), '#c8c5bd')
    k.tri(l, at(i + 1, 0, -o.deep), r, '#c8c5bd')
  }
  for (const side of [-1, 1])
    k.box(o.x + side * (radius + 0.076), foot - 0.062, 0.036, 0.261, 0.125, 0.097, chalk)
  door(k, { ...o, round: true }, { paint, over: rise })
}

type Cottage = {
  no: number
  face: string
  door: string
  left: boolean
  casement?: boolean
}

const stanley: Cottage[] = [
  { no: 9, face: '#faf2d3', door: '#273b50', left: false, casement: true },
  { no: 11, face: '#efd4de', door: '#3f3033', left: true },
  { no: 13, face: '#f3f1df', door: '#3e383a', left: false },
  { no: 15, face: '#a7c4df', door: '#6c93b3', left: true },
]

function cottage(k: Kit, s: Site, home: Cottage, l: number, r: number, y: number, h: number) {
  const { no, face, door: paint, left, casement } = home
  const w = r - l,
    dx = left ? 0.87 : w - 0.87
  const window = left ? w * 0.638 : w * 0.362
  const lower = opening(window, 1.196, y + 0.733, y + 2.251, 0.147, chalk)
  const upstairs = [dx, window].map((x) => opening(x, 1.078, y + 3.285, h - 0.434, 0.128, chalk))
  const entry = opening(dx, 1.048, y + 0.035, y + 2.693, 0.219, chalk)
  const bands: Bands = [[y + 0.18, coat('painted:' + dim(face, 0.72))], ...painted(face)]
  wall(k, s, [l, 0], [r, 0], { tops: h, bands, phase: l, ops: [entry, lower, ...upstairs] }, () => {
    cottageDoor(k, entry, paint, face)
    for (const [i, o] of [lower, ...upstairs].entries()) windowLight(k, o, chalk, no + i, casement ? 1 : 0)
    if (no === 11 || no === 15) {
      const x = lower.x
      k.box(x, lower.low + 0.038, 0.069, 0.83, 0.135, 0.177, '#a26a4f')
      for (const a of [-0.27, -0.075, 0.101, 0.29]) {
        k.box(x + a, lower.low + 0.156, 0.08, 0.196, 0.115, 0.14, '#425035')
        k.box(x + a, lower.low + 0.225, 0.103, 0.076, 0.065, 0.089, no === 11 ? '#ac4051' : '#ceb581')
      }
    }
    if (no === 15 || no === 9) pipe(k, w - 0.079, y - 0.05, h - 0.03, 0.066, no === 9 ? iron : chalk)
    if (no === 11 || no === 17) pipe(k, w - 0.072, y - 0.05, h - 0.03, 0.066, iron)
  })
}

// The wider cottage with turquoise stone dressings is a separate early
// house. The higher, wider ground-floor windows distinguish its two halves.
function weymouth(k: Kit, s: Site, y: number, h: number) {
  const w = s.width,
    trim = '#45959a'
  const entry = opening(w * 0.506, 1.209, y + 0.047, y + 2.812, 0.237, chalk)
  const above = [0.103, 0.302, 0.5, 0.698, 0.897].map((a) => opening(w * a, 1.079, y + 3.875, h - 0.607, 0.16))
  const lower = [0.118, 0.313, 0.694, 0.884].map((a) => opening(w * a, 1.195, y + 0.841, y + 2.713, 0.16))
  wall(k, s, [0, 0], [w, 0], { tops: h, bands: painted('#f7f5ed'), ops: [entry, ...above, ...lower] }, () => {
    door(k, entry, { paint: '#216b74', over: 0.486 })
    lintel(k, entry, trim, 0.256, 0.066, 0.102)
    for (const [i, o] of [...above, ...lower].entries()) windowLight(k, o, trim, i, 0, trim)
    k.box(w / 2, h - 0.194, 0.043, w, 0.127, 0.143, trim)
    k.box(w / 2, h - 0.078, 0.07, w, 0.107, 0.21, '#82aaa3')
    pipe(k, 0.082, y - 0.02, h - 0.07, 0.068, iron)
  })
}

function daisy(k: Kit, s: Site, y: number, h: number) {
  const w = s.width
  const entry = opening(w - 0.768, 1.013, y + 0.059, y + 2.392, 0.162)
  const upper = [1.309, w - 1.065].map((x) => opening(x, 1.171, y + 3.451, h - 0.487, 0.128))
  wall(k, s, [0, 0], [w, 0], { tops: h, bands: painted('#faf8f3'), ops: [entry, ...upper] }, () => {
    door(k, entry, { paint: '#edece6', over: 0.294 })
    lintel(k, entry, chalk, 0.139, 0.078, 0.017)
    for (const [i, o] of upper.entries()) windowLight(k, o, '#ededeb', i, 1)
    pipe(k, w - 0.061, y, h - 0.028, 0.054, '#3d3d3a')
  })
  cantedBay(k, s, bay, {
    head: y + 2.76,
    rise: 0.42,
    stone: '#f3f2ed',
    windows: [[y + 0.71, y + 2.49]],
    casement: true,
  })
}

// The small landing windows are circular, with a deep painted reveal.
// Use a dark pane and two concentric bands to leave the brick visible
// in the corners between each light and its rainwater pipe.
function roundel(k: Kit, x: number, y: number, r: number, stone: string, glass: string) {
  const pt = (i: number, radius: number, z: number): Point => [
    x + Math.cos((i * Math.PI) / 9) * radius,
    y + Math.sin((i * Math.PI) / 9) * radius,
    z,
  ]
  for (let i = 0; i < 18; i++) {
    const a = pt(i, r, 0.021),
      b = pt(i + 1, r, 0.021)
    k.tri([x, y, 0.021], a, b, glass)
    const rim = pt(i, r, 0.081),
      next = pt(i + 1, r, 0.081)
    k.tri(a, b, rim, '#9e9686')
    k.tri(b, next, rim, '#9e9686')
    k.tri(rim, pt(i, r + 0.064, 0.081), next, stone)
    k.tri(next, pt(i, r + 0.064, 0.081), pt(i + 1, r + 0.064, 0.081), stone)
  }
}

function crofton(k: Kit, s: Site, y: number, h: number, no: number) {
  const w = s.width,
    one = no === 1
  const edge = (x: number) => (one ? w - x : x)
  const dx = edge(1.022)
  const front = opening(dx, 1.078, y + 0.053, y + (one ? 2.377 : 2.611), 0.197, chalk)
  front.round = !one
  const ground = opening(edge(4.022), 1.478, y + 0.639, y + 2.447, 0.168, chalk)
  const upper = [
    opening(edge(3.989), 1.184, y + 3.468, y + 5.124, 0.155),
    opening(edge(4.06), 1.149, y + 6.257, h - 0.318, 0.154),
  ]
  const attic = opening(edge(1.014), 0.938, y + 6.28, h - 0.318, 0.139)
  wall(
    k,
    s,
    [0, 0],
    [w, 0],
    { tops: h, bands: [[Infinity, coat(yellow)]], ops: [front, ground, ...upper, attic] },
    () => {
      door(k, front, { paint: one ? '#61302b' : '#7c2b2d', over: one ? 0.301 : front.w / 2, frame: chalk })
      if (one) lintel(k, front, chalk, 0.172)
      else archRing(k, front, '#8c7d64', 0.151, 0.106, 0.039)
      windowLight(k, ground, chalk, no, one ? 0 : 2)
      for (const [i, o] of upper.entries()) windowLight(k, o, chalk, 16 + no + i)
      sash(k, attic, { lights: 1 })
      sill(k, attic, chalk)
      roundel(k, edge(0.931), y + 4.296, 0.372, chalk, room(18 + no))
      pipe(k, edge(0.126), y - 0.08, h, 0.066, iron)
      if (!one) {
        // The circular blue plaque is visible above the entrance of No. 3.
        roundel(k, dx, y + 3.08, 0.216, '#94afba', '#3b83ac')
        for (const [dy, span] of [
          [0.069, 0.16],
          [0.013, 0.242],
          [-0.036, 0.153],
          [-0.088, 0.198],
        ])
          sheet(k, dx - span / 2, dx + span / 2, y + 3.07 + dy, y + 3.084 + dy, 0.033, '#d9e5df')
      }
      k.box(edge(0.656), y + 5.643, 0.024, 0.734, 0.185, 0.053, '#a49578')
      k.sign(edge(0.656), y + 5.643, 0.056, 0.681, 0.155, one ? 'CROFTON' : '1877', '#c8ba9c', '#433e36')
      // Train the summer foliage up the pier and along the clear bands
      // between sashes. The circular windows and plaque sit nearer the door.
      climber(k, [
        [edge(2.574), y + 0.017],
        [edge(2.397), y + 1.047],
        [edge(2.578), y + 2.28],
        [edge(2.36), y + 3.655],
        [edge(one ? 2.75 : 2.546), y + 5.26],
        [edge(one ? 3.862 : 2.003), y + 5.759],
      ])
      climber(k, [
        [edge(2.54), y + 2.529],
        [edge(3.134), y + 2.957],
        [edge(one ? 4.502 : 3.711), y + 2.911],
      ])
    }
  )
}

// The face of 33 Grantchester Street is round the corner. Its long
// Merton Street flank has a shut upper loading door and two red pipes,
// with only two small windows to the west. The original mature creeper
// was replaced, as noted by the South Newnham appraisal.
// https://www.geograph.org.uk/photo/6017269
function porch(k: Kit, s: Site, y: number, h: number) {
  const w = s.width
  const french = opening(7.29, 1.606, y + 2.434, y + 5.267, 0.186)
  const pair = [
    opening(11.938, 1.028, y + 2.232, y + 3.315, 0.138),
    opening(11.938, 1.028, y + 4.125, h - 0.326, 0.139),
  ]
  const corner = opening(3.267, 1.224, y + 4.083, h - 0.411, 0.127)
  const bands: Bands = [[Infinity, coat('gault:#af9c78:#beb199:.7')]]
  wall(k, s, [0, 0], [w, 0], { tops: h, bands, ops: [french, corner, ...pair] }, () => {
    for (const [i, o] of [corner, ...pair].entries()) windowLight(k, o, chalk, 6 + i)
    const x = french.x,
      b = french.low
    lights(k, french, { parts: 2, bars: 3 })
    for (const dx of [-0.37, 0.37]) {
      k.box(x + dx, b + 1.249, -0.072, 0.721, 0.911, 0.044, '#e6e6df')
      for (const dir of [-1, 1])
        k.rod(
          x + dx - 0.343,
          b + 1.24 - 0.416 * dir,
          -0.032,
          x + dx + 0.343,
          b + 1.24 + 0.416 * dir,
          -0.032,
          0.037,
          chalk,
          4
        )
    }
    for (let i = -5; i <= 5; i++) k.box(x + i * 0.15, b + 0.461, 0.112, 0.029, 0.896, 0.026, chalk)
    for (const offset of [0.065, 0.871]) k.box(x, b + offset, 0.109, 1.772, 0.044, 0.045, chalk)
    sill(k, french, chalk, 0.16)
    for (const [a, b] of [
      [0, x - 0.824],
      [x + 0.824, 11.25],
      [12.619, w],
    ]) {
      k.box((a + b) / 2, y + 3.742, 0.026, b - a, 0.127, 0.103, '#827458')
      for (let t = a + 0.126; t < b - 0.072; t += 0.212)
        k.box(t, y + 3.641, 0.047, 0.098, 0.092, 0.111, '#b49d78')
    }
    for (const x of [6.37, 13.012]) pipe(k, x, y - 0.071, h - 0.047, 0.081, '#823e32', 0.066)
    k.box(10.784, y + 1.169, 0.076, 4.053, 0.036, 0.037, '#736652')
    // A timber side gate under a small lean-to at the garden end.
    const p = 16.575
    k.box(p, y + 1.09, 0.02, 1.856, 2.17, 0.112, '#6a4e3d')
    for (let i = 0; i < 13; i++)
      k.box(p - 0.869 + i * 0.137, y + 1.064, 0.089, 0.121, 2.066, 0.032, i % 3 ? '#705244' : '#745849')
    k.box(p, y + 2.303, 0.272, 2.167, 0.128, 0.883, 'slate:#48474a', 0, 0.38)
    k.box(p, y + 2.113, 0.67, 2.173, 0.132, 0.081, '#874f42')
    climber(k, [
      [14.033, y],
      [14.108, y + 1.268],
      [14.466, y + 2.373],
      [14.336, y + 3.269],
      [14.728, y + 3.594],
    ])
    climber(k, [
      [14.173, y + 1.57],
      [13.806, y + 2.623],
      [13.928, y + 3.285],
    ])
  })
}

type Range = {
  depth: number
  eaves: number
  top: number
  stacks: [x: number, height: number, pots: number][]
  wings?: [l: number, r: number, far: number][]
  skew?: number
}

// Eaves, chimney positions and return depths estimated in metres from
// the 2022 EA 1 m composite and the two lengthwise views. Retain the
// original mapped alignment so that narrow side paths stay open.
const roofs: Record<string, Range> = {
  w174752210: {
    depth: 6.473,
    eaves: 6.109,
    top: 8.933,
    stacks: [
      [2.1, 9.594, 3],
      [13.327, 9.505, 2],
    ],
  },
  w175664016: { depth: 7.315, eaves: 8.129, top: 9.888, skew: -0.421, stacks: [[0.372, 10.68, 3]] },
  w175664014: {
    depth: 7.312,
    eaves: 8.129,
    top: 9.888,
    skew: 0.414,
    stacks: [[5.933, 10.685, 3]],
    wings: [[2.36, 7.101, 11.465]],
  },
  w175664019: {
    depth: 8.65,
    eaves: 6.761,
    top: 9.843,
    stacks: [
      [0.441, 10.337, 3],
      [9.698, 10.626, 4],
    ],
    wings: [[0, 7.675, 13.876]],
  },
  w175664018: {
    depth: 7.19,
    eaves: 5.928,
    top: 7.947,
    stacks: [[4.261, 8.851, 2]],
    wings: [[1.793, 4.619, 14.792]],
  },
  w174752219: {
    depth: 7.554,
    eaves: 5.476,
    top: 7.741,
    stacks: [
      [0.338, 8.719, 3],
      [9.796, 9.314, 4],
      [19.208, 8.977, 3],
    ],
    wings: [
      [2.872, 8.294, 10.656],
      [12.314, 18.307, 14.77],
    ],
  },
  w174752223: {
    depth: 7.736,
    eaves: 5.832,
    top: 8.052,
    stacks: [[5.304, 9.131, 2]],
    wings: [[-0.122, 5.614, 12.864]],
  },
  w174752193: {
    depth: 7.606,
    eaves: 5.819,
    top: 8.112,
    stacks: [[5.346, 9.136, 2]],
    wings: [[2.551, 5.748, 15.487]],
  },
}

function gable(k: Kit, s: Site, p: Vec2, q: Vec2, h: number, peak: number, side: number) {
  const len = Math.hypot(q[0] - p[0], q[1] - p[1])
  const ops: Opening[] = []
  const east = s.site.id === 'w174752210' && side > 0
  if (east) {
    const middle = len / 2
    ops.push(opening(middle, 1.086, h - 5.987, h - 3.511, 0.219))
    for (const x of [1.186, len - 1.186]) {
      ops.push(opening(x, 1.307, h - 5.423, h - 3.574, 0.138))
      ops.push(opening(x, 1.057, h - 2.139, h - 0.487, 0.162))
    }
    ops.push(opening(middle, 0.776, h + 0.212, h + 1.356, 0.132))
  }
  wall(
    k,
    s,
    p,
    q,
    {
      bands: rear,
      tops: [
        [0, h],
        [len / 2, peak],
        [len, h],
      ],
      ops,
    },
    () => {
      if (east) {
        panelDoor(k, ops[0], '#56463b')
        for (let i = 1; i < ops.length; i++) windowLight(k, ops[i], chalk, 3 + i)
      }
    }
  )
}

function returnWing(k: Kit, s: Site, l: number, r: number, start: number, end: number, y: number) {
  const eaves = y + 4.637,
    high = y + 5.656
  const p: Vec2 = [r, -end],
    q: Vec2 = [l, -end]
  const o = opening((r - l) * 0.51, 1.061, y + 2.681, y + 4.044)
  const lower = opening((r - l) * 0.47, 1.195, y + 0.747, y + 2.021)
  wall(k, s, p, q, { bands: rear, tops: eaves, ops: [o, lower] }, () => {
    sash(k, o, { lights: 1 })
    sash(k, lower, { lights: 2 })
  })
  wall(k, s, [r, -start], p, {
    bands: rear,
    tops: [
      [0, high],
      [end - start, eaves],
    ],
  })
  wall(k, s, q, [l, -start], {
    bands: rear,
    tops: [
      [0, eaves],
      [end - start, high],
    ],
  })
  pitch(k, s, p, q, { eaves, run: end - start, rise: high - eaves, out: 0.132, paint: slate, trim: iron })
}

function cottageShell(k: Kit, s: Site, range: Range, y: number) {
  const { depth: d, skew = 0, stacks, wings = [] } = range
  const w = s.width,
    h = y + range.eaves,
    high = y + range.top
  const a: Vec2 = [0, 0],
    b: Vec2 = [w, 0],
    c: Vec2 = [w + skew, -d],
    e: Vec2 = [skew, -d]
  gable(k, s, b, c, h, high, -1)
  gable(k, s, e, a, h, high, 1)
  const count = Math.max(1, Math.floor(w / 2.48))
  const panes: Opening[] = []
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) * w) / count
    // No imaginary windows buried inside an adjoining kitchen roof.
    if (wings.some(([l, r]) => w + skew - x > l - 0.62 && w + skew - x < r + 0.62)) continue
    panes.push(opening(x, 1.057, y + 0.928, y + 2.324), opening(x, 1.061, h - 1.962, h - 0.51))
  }
  wall(k, s, c, e, { tops: h, bands: rear, ops: panes }, () => {
    for (const o of panes) sash(k, o, { lights: 1, glass: room(o.x + o.low) })
  })
  const left: Point = [skew / 2, high, -d / 2],
    right: Point = [w + skew / 2, high, -d / 2]
  const rise = range.top - range.eaves
  const drop = (rise * 0.264) / d
  slope(k, s, [[0, h - drop, 0.132], [w, h - drop, 0.132], right, left], slate, h)
  slope(k, s, [[w + skew, h - drop, -d - 0.132], [skew, h - drop, -d - 0.132], left, right], slate, h)
  for (const [p, q] of [
    [a, b],
    [c, e],
  ])
    eavesBoard(k, p, q, h, { trim: '#59544e', gutter: iron, out: 0.132, drop })
  ridge(k, left, right, '#615e59', 0.076)
  for (const [x, top, pots] of stacks)
    stack(k, {
      x: x + skew / 2,
      z: -d / 2,
      wide: 0.598,
      long: 0.333 * pots,
      low: high - 0.836,
      top: y + top,
      pots,
      brick: coat(yellow),
      clay: '#bf9b75',
      tall: 0.417,
    })
  for (const [l, r, end] of wings) returnWing(k, s, l, r, d, end, y)
}

// No. 21 is the gable of the long range on West View. Its sculleries
// return east in three steps with two narrow yard gaps. The four
// first floor lights have red heads underneath a single attic arch.
// https://www.geograph.org.uk/photo/773763
function croft(k: Kit, s: Site, y: number) {
  const w = s.width,
    l = 4.638,
    run = (w - l) / 2,
    high = y + 8.495,
    h = y + 6.461
  const bands = painted('#f3ede4'),
    d = 24.109
  const a: Vec2 = [l, 0],
    b: Vec2 = [w, 0],
    c: Vec2 = [w, -d],
    e: Vec2 = [l, -d]
  const caps: Vec2[] = [
    [0, h],
    [run, high],
    [run * 2, h],
  ]
  const windows = [1.035, 2.836, 4.852, 6.706].flatMap((x) => [
    opening(x, 1.012, y + 0.976, y + 2.519, 0.155),
    opening(x, 1.012, y + 3.728, y + 5.311, 0.155),
  ])
  const arch = opening(run, 0.994, y + 6.128, y + 7.677, 0.198)
  arch.round = true
  wall(k, s, a, b, { tops: caps, bands, ops: [...windows, arch] }, () => {
    for (const [i, o] of windows.entries()) windowLight(k, o, chalk, i, 1, '#a26151')
    lights(k, arch, { parts: 1, frame: '#523733' })
    archRing(k, arch, '#924d3d', 0.167, 0.32)
    sill(k, arch, '#b0a491')
  })
  wall(k, s, c, e, { tops: caps, bands: rear })
  const side: Opening[] = []
  for (let i = 0; i < 5; i++) {
    const x = 2.318 + 4.781 * i
    side.push(opening(x, 1.204, y + 3.718, y + 5.331, 0.146), opening(x, 1.229, y + 0.963, y + 2.459, 0.144))
  }
  wall(k, s, b, c, { tops: h, bands: rear, ops: side }, () => {
    for (const [i, o] of side.entries()) windowLight(k, o, '#d2c6ac', i, 0, '#a05948')
    pipe(k, 0.172, y, h)
    pipe(k, d - 0.228, y, h)
  })
  wall(k, s, e, a, { tops: h, bands: rear })
  for (const [p, q] of [
    [b, c],
    [e, a],
  ])
    pitch(k, s, p, q, { eaves: h, run, rise: high - h, paint: slate, trim: iron, out: 0.116 })
  ridge(k, [l + run, high, 0], [l + run, high, -d])
  for (const z of [-6.166, -17.741])
    stack(k, { x: l + run, z, long: 1.021, low: high - 0.717, top: high + 0.831, pots: 3, brick: coat(yellow) })

  for (const [u, v, x] of [
    [0, 5.89, 0],
    [7.435, 12.098, -0.345],
    [14.622, 22.241, -0.547],
  ]) {
    const front = u === 0,
      base = front ? y + 5.551 : y + 4.669,
      peak = base + 0.867
    const p: Vec2 = [x, -u],
      q: Vec2 = [l, -u],
      r: Vec2 = [l, -v],
      t: Vec2 = [x, -v]
    const tops: Vec2[] = [
      [0, base],
      [l - x, peak],
    ]
    const leaf = opening(3.653, 1.012, y + 0.032, y + 2.421, 0.172)
    const panes = [
      opening(1.456, 1.658, y + 0.851, y + 2.352, 0.137),
      opening(1.336, 1.114, y + 3.343, y + 4.883),
      opening(3.443, 1.074, y + 3.343, y + 4.883),
    ]
    wall(k, s, p, q, { tops, bands: front ? bands : rear, ops: front ? [leaf, ...panes] : [] }, () => {
      if (!front) return
      panelDoor(k, leaf, '#364837')
      for (const [i, o] of panes.entries()) windowLight(k, o, chalk, i, 1)
    })
    wall(k, s, r, t, {
      tops: [
        [0, peak],
        [l - x, base],
      ],
      bands: rear,
    })
    const ctr = (v - u) / 2
    const pane = opening(ctr, 1.128, y + 2.77, y + 4.156, 0.166)
    wall(k, s, t, p, { tops: base, bands: rear, ops: [pane] }, () => sash(k, pane))
    pitch(k, s, t, p, { eaves: base, run: l - x, rise: peak - base, paint: slate, trim: iron })
  }
}

export function mertonHome(k: Kit, site: Feature) {
  const id = site.id,
    edge = site.points.length - 2
  const frame =
    id === 'w175664018'
      ? { ...site, points: [...site.points.slice(0, edge), plot(0, 0), plot(Math.hypot(4.6, 0.7), 0)] }
      : site
  rigid(k, foundationLevel(frame), () =>
    onFront(k, frame, edge, (s) => {
      const y = s.grade(s.width / 2, 0.127)
      if (id === 'w174752227') return croft(k, s, y)
      const range = roofs[id],
        h = y + range.eaves

      cottageShell(k, s, range, y)
      switch (id) {
        case 'w174752210':
          return porch(k, s, y, h)
        case 'w175664016':
          return crofton(k, s, y, h, 1)
        case 'w175664014':
          return crofton(k, s, y, h, 3)
        case 'w175664019':
          return weymouth(k, s, y, h)
        case 'w175664018':
          return daisy(k, s, y, h)
        case 'w174752219':
          for (const [i, house] of stanley.entries())
            cottage(k, s, house, (s.width * i) / 4, (s.width * (i + 1)) / 4, y, h)
          return
        case 'w174752223':
          return cottage(k, s, { no: 17, face: '#e6efea', door: '#3a4747', left: true }, 0, s.width, y, h)
        case 'w174752193':
          return cottage(
            k,
            s,
            { no: 19, face: '#e9e7d7', door: '#3b4243', left: false, casement: true },
            0,
            s.width,
            y,
            h
          )
      }
    })
  )
}
