import type { Feature, Vec2 } from '../../../geo'
import { foldedPane } from '../../blocks/collegeGlazing'
import { stack } from '../../blocks/grantchesterCottages'
import { bicycle } from '../../furniture'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import {
  basket,
  door,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  sill,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../gwydirParts'
import { coat, face, type Coat, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, gravelUV, hedge, pave, shrub } from '../placeParts'
import { bike, gate, low, privet, rail, shoulder, side } from './plans/bridleCottages'
import { tuft } from '../ruralParts'

// D04 B789 and B800. The cover photographs show the two different
// dormer constructions. On No 3 the front wall rises through the
// roof on either side of a low central pitch. On the semis a single
// shallow roof crosses the change from green boarding to cream.
// https://media.onthemarket.com/properties/7337777/1062891830/document-0.pdf
// https://media.onthemarket.com/properties/2785336/doc_1_0.pdf
const old = coat('plain:#78553b')
const grey = coat('plain:#71675a')
const pink = coat('render:#ead4d2')
const white = coat('painted:#eeeade')
const buff = coat('render:#e4cea8')
const iron = 'metal:#302d2b'
const wood = 'weatheredOak:#918266'
const chalk = '#ecebe3'

function pane(k: Kit, o: Opening, n: number, frame = chalk, transom?: number) {
  lights(k, o, { parts: n, frame, transom })
  sill(k, o, '#d4d1c4', 0.058, 0.045, 0.078)
}

// A strip of the clay roof from projecting gutter to common ridge.
// The flush dormers meet the neighbouring pitches along the cheeks.
function strip(
  k: Kit,
  l: number,
  r: number,
  y: number,
  z: number,
  h: number,
  back: number,
  tile: Coat,
  trim: string | null = iron
) {
  const run = Math.hypot(h - y, back - z)
  face(
    k,
    [
      [l, y, z],
      [r, y, z],
      [r, h, back],
      [l, h, back],
    ],
    tile,
    [
      [l, 0],
      [r, 0],
      [r, run],
      [l, run],
    ]
  )
  if (trim === null) return
  k.box((l + r) / 2, y - 0.058, z - 0.126, r - l, 0.114, 0.252, trim)
  k.rod(l, y - 0.018, z + 0.034, r, y - 0.018, z + 0.034, 0.058, iron, 7)
}

function flank(k: Kit, s: Site, p: Vec2, q: Vec2, tip: number, low: number, h: number, paint: Coat) {
  const len = Math.hypot(q[0] - p[0], q[1] - p[1])
  const line: Vec2[] = [
    [0, low],
    [tip, h],
    [len, low],
  ]
  wall(k, s, p, q, { tops: line, bands: [[h + 1, paint]], base: -0.41 }, () =>
    verge(k, line, 0.027, '#a19687', 0.117, 0.082)
  )
}

function gableRoof(
  k: Kit,
  s: Site,
  w: number,
  depth: number,
  y: number,
  h: number,
  back: number,
  paint: Coat,
  tile: Coat,
  party?: 'left' | 'right'
) {
  if (party !== 'left') flank(k, s, [0, -depth], [0, 0], depth + back, y, h, paint)
  if (party !== 'right') flank(k, s, [w, 0], [w, -depth], -back, y, h, paint)
  k.at(w, 0, -depth, Math.PI, () => strip(k, 0, w, y - 0.139, 0.156, h, -depth - back, tile))
  ridge(k, [0, h, back], [w, h, back], '#705c4b')
  const rear = party === 'left' ? [] : [opening(w - 1.672, 1.429, 0.858, 2.122)]
  if (party === 'right') rear.push(opening(1.642, 1.374, 0.83, 2.14))
  wall(k, s, [w, -depth], [0, -depth], { tops: y, bands: [[y + 1, paint]], ops: rear, base: -0.413 }, () => {
    for (const o of rear) pane(k, o, 2)
  })
}

// A step above a window makes the whole frontage concave. Cut each
// side separately so a triangle cannot run from the dormer head over
// the lower tiles. The facade still shares one material phase.
function steppedFront(
  k: Kit,
  s: Site,
  offset: number,
  split: number,
  width: number,
  heights: [number, number],
  bands: Bands,
  ops: Opening[],
  finish: () => void
) {
  for (const [u, v, y] of [
    [0, split, heights[0]],
    [split, width, heights[1]],
  ]) {
    const openings = ops.filter((o) => o.x >= u && o.x < v).map((o) => ({ ...o, x: o.x - u }))
    wall(k, s, [offset + u, 0], [offset + v, 0], { tops: y, phase: u, bands, ops: openings, base: -0.44 })
  }
  k.at(offset, 0, 0, 0, finish)
}

// No 3. The map includes the deeper entrance. The rest of the
// front is inset so that the door remains inside the house plot.
function rose(k: Kit, site: Feature) {
  onFront(k, site, 3, (s) =>
    k.at(0, 0, -1.168, 0, () => {
      const w = s.width
      const back = -5.76,
        h = 7.356,
        y = 3.814
      gableRoof(k, s, w, 8.539, y, h, back, pink, old)
      const left = 3.834,
        right = 8.6,
        depth = 1.168,
        edge = 2.468
      // Dormer cheeks return to the ridge. Narrow fascia boards and
      // the hooked rainwater pipes are visible against the pink limewash.
      for (const [a, b, near, far, x] of [
        [1.341, left, 0, 1.341, 2.571],
        [right, 10.644, 10.644, w, 9.494],
      ]) {
        const end = near === 0 ? 0 : right
        const wide = near === 0 ? left : w
        const top = 5.168
        const split = (near === 0 ? a : b) - end
        const ground = opening(x - end + (near === 0 ? 0 : 0.315), 1.344, 0.714, 2.109, 0.082)
        const dormer = opening(x - end + (near === 0 ? 0 : 0.218), 1.248, 3.592, 4.895, 0.097)
        steppedFront(
          k,
          s,
          end,
          split,
          wide - end,
          near === 0 ? [y, top] : [top, y],
          [[6, pink]],
          [ground, dormer],
          () => {
            pane(k, ground, 2, chalk, 1.417)
            if (near === 0)
              for (const u of [-0.584, 0.386])
                foldedPane(k, ground.x + u, 1.417, -0.064, 0.196, 1.218, 'glass:#938469')
            pane(k, dormer, 2, chalk, 4.292)
            if (near !== 0) {
              // The right-hand top light tips out over the lower pane.
              const x = dormer.x + 0.297
              k.box(x, 4.588, 0.083, 0.537, 0.529, 0.021, 'glass:#6b7e80', -0.309)
              for (const sign of [-1, 1]) {
                k.box(x + sign * 0.264, 4.588, 0.108, 0.047, 0.557, 0.055, chalk, -0.309)
                k.box(x, 4.588 + sign * 0.251, 0.108 - sign * 0.079, 0.542, 0.052, 0.057, chalk, -0.309)
              }
            }
            pipe(k, near === 0 ? 0.166 : w - end - 0.179, -0.146, y - 0.153)
          }
        )
        const outer = near === 0 ? a : b
        const inner = near === 0 ? b : a
        strip(k, near, far, y - 0.135, 0.196, h, back, old)
        strip(k, a, b, top - 0.059, 0.201, h, back, old)
        const cheek: Point[] = [
          [outer, y, 0],
          [outer, top, 0],
          [outer, h, back],
        ]
        face(
          k,
          near === 0 ? cheek : cheek.reverse(),
          pink,
          cheek.map(([, y, z]) => [z, y])
        )
        const rise = edge + ((h - edge) * (depth + 0.237)) / (depth + 0.237 - back)
        const side: Point[] = [
          [inner, rise, 0],
          [inner, top, 0],
          [inner, h, back],
        ]
        face(
          k,
          near === 0 ? side.reverse() : side,
          pink,
          side.map(([, y, z]) => [z, y])
        )
        k.rod(inner, top - 0.067, 0.209, inner, top - 0.266, 0.043, 0.045, iron, 6)
        pipe(k, inner, rise, top - 0.266, 0.043, iron)
      }
      const head = 2.556
      const lower = opening(1.782, 1.003, 0.084, 2.226, 0.1)
      const slit = opening(3.988, 0.52, 1.551, 2.201, 0.076)
      wall(
        k,
        s,
        [left, depth],
        [right, depth],
        { tops: head, bands: [[3, pink]], ops: [lower, slit], base: -0.44 },
        () => {
          door(k, lower, { paint: '#35322c', frame: '#d7cdae', kind: 'plain' })
          for (const dx of [-0.29, -0.095, 0.095, 0.29])
            k.box(lower.x + dx, 1.462, -0.017, 0.115, 1.211, 0.025, 'glass:#887f65')
          pane(k, slit, 1)
          k.cyl(2.567, 2.113, 0.111, 0.093, 0.065, 0.198, 'metal:#b88e52', 7)
          pipe(k, right - left - 0.151, -0.161, 2.221)
        }
      )
      const line: Vec2[] = [
        [0, 3.425],
        [depth, head + 0.031],
      ]
      wall(k, s, [left, 0], [left, depth], { tops: line, bands: [[4, pink]], base: -0.44 })
      wall(k, s, [right, depth], [right, 0], {
        tops: [
          [0, head + 0.031],
          [depth, 3.425],
        ],
        bands: [[4, pink]],
        base: -0.44,
      })
      strip(k, left, right, edge, depth + 0.237, h, back, old)
      for (let i = 0; i <= 11; i++)
        k.box(left + 0.067 + i * 0.421, edge - 0.09, depth + 0.127, 0.061, 0.183, 0.288, iron, 0.356)
      stack(k, 5.747, back, 9.134, 2, 'stock:#b8aa88')
      k.box(5.747, h - 0.055, back, 0.781, 0.233, 0.864, 'metal:#636469')
      k.box(w - 0.564, y - 0.497, 0.088, 0.278, 0.213, 0.156, '#e0d6bf')
      // The narrow garden wing lies well below the rear pitch.
      k.box(w - 2.4, 1.174, -12.191, 4.807, 2.718, 7.457, pink.tint)
      k.box(w - 2.4, 2.563, -12.191, 4.967, 0.133, 7.633, '#625f59')
    })
  )
}

// Nos 10 and 12. The lower porch is on the drive at No 12. On the
// next house the footprint projects beyond the shared dormer.
function porch(k: Kit, s: Site, x: number, w: number, d: number, p: Coat, tint: string, blooms: boolean) {
  const a = x - w / 2,
    b = x + w / 2
  const glass = opening(w / 2, 0.99, 0.148, 2.304, 0.117)
  const line: Vec2[] = [
    [0, 3.29],
    [d, 2.491],
  ]
  wall(k, s, [a, 0], [a, d], { tops: line, bands: [[4, p]], base: -0.35 })
  wall(k, s, [b, d], [b, 0], {
    tops: [
      [0, 2.491],
      [d, 3.29],
    ],
    bands: [[4, p]],
    base: -0.35,
  })
  wall(k, s, [a, d], [b, d], { tops: 2.487, bands: [[3, p]], base: -0.36, ops: [glass] }, () => {
    door(k, glass, { kind: 'glazed', paint: tint, frame: tint })
    if (blooms)
      for (const u of [0.169, w - 0.169])
        basket(k, u, 1.866, 0.284, ['#7563a2', '#594379', '#7c5998', '#9079b0'])
    pipe(k, w - 0.069, -0.073, 2.402, 0.099, tint)
  })
  strip(k, a - 0.117, b + 0.117, 2.442, d + 0.121, 3.32, -0.026, coat('plain:#604e46'), tint)
  k.box(x, 3.315, 0.028, w + 0.263, 0.071, 0.129, 'metal:#797676')
}

function semi(k: Kit, site: Feature, twelve: boolean) {
  onFront(k, site, twelve ? 3 : 1, (s) => {
    const start = s.local([-2055.553, 2501.4])
    const angle = twelve ? 0 : -Math.atan2(0.1, 7.9) - Math.atan2(0.1, 7.6)
    k.at(twelve ? 0 : start[0], 0, twelve ? 0 : start[1], angle, () => {
      const w = twelve ? 7.548 : 7.816
      const h = 7.598,
        back = -3.401,
        y = 3.824
      const paint = twelve ? white : buff
      const tint = twelve ? chalk : '#603d31'
      gableRoof(k, s, w, 6.803, y, h, back, paint, grey, twelve ? 'right' : 'left')
      const split = twelve ? 4.029 : 3.721,
        top = 5.164
      const boarding = twelve ? coat('board:#b6b695') : paint
      const windows = twelve
        ? [opening(1.757, 1.532, 0.893, 2.168), opening(6.936, 1.024, 1.094, 2.176)]
        : [opening(1.872, 2.036, 0.799, 2.158), opening(6.564, 1.441, 0.911, 2.17)]
      const upper = twelve
        ? [opening(4.418, 0.579, 3.614, 4.911), opening(6.573, 1.218, 3.614, 4.911)]
        : [opening(1.893, 2.005, 3.639, 4.962)]
      steppedFront(
        k,
        s,
        0,
        split,
        w,
        twelve ? [y, top] : [top, y],
        [
          [3.531, paint],
          [6, boarding],
        ],
        [...windows, ...upper],
        () => {
          for (const o of windows) {
            pane(k, o, o.w > 1.4 ? 3 : 2, tint, o.top - 0.292)
            k.box(o.x, o.top + 0.063, 0.018, o.w + 0.099, 0.102, 0.066, twelve ? '#c4bea8' : '#c49e7a')
          }
          for (const o of upper)
            pane(k, o, o.w < 0.8 ? 1 : o.w > 1.8 ? 3 : 2, tint, twelve ? undefined : o.top - 0.291)
          if (twelve) {
            // The lapped boards continue in the narrow strip at the
            // party line. Leave the glass clear to the outer frame.
            for (const [l, r] of [
              [split, 4.129],
              [4.707, 5.964],
              [7.182, w],
            ])
              for (let i = 0; i < 9; i++)
                k.box((l + r) / 2, 3.652 + i * 0.142, 0.01, r - l, 0.024, 0.026, '#847e64')
            k.box((split + w) / 2, 3.55, 0.025, w - split, 0.066, 0.074, chalk)
          }
          pipe(k, twelve ? 0.393 : w - 0.288, -0.085, y - 0.129, 0.119, twelve ? '#dddac9' : iron)
        }
      )
      const l = twelve ? split : 0,
        r = twelve ? w : split
      strip(k, twelve ? 0 : split, twelve ? split : w, y - 0.19, 0.162, h, back, grey)
      strip(k, l, r, 5.036, 0.182, 5.878, -1.851, coat('plain:#4f443b'))
      strip(k, l, r, 5.878, -1.851, h, back, grey, null)
      const cheek: Point[] = [
        [split, y, 0],
        [split, top, 0],
        [split, 5.878, -1.851],
      ]
      face(
        k,
        twelve ? cheek : cheek.reverse(),
        paint,
        cheek.map(([, y, z]) => [z, y])
      )
      if (twelve) {
        porch(k, s, 4.527, 2.536, 1.282, white, chalk, true)
        stack(k, 0.312, back, 8.723, 1, 'brick:#905c46')
        stack(k, w, back, 8.89, 2, 'brick:#95654b')
        k.box(w, 7.488, back, 1.039, 0.412, 0.919, 'metal:#868985')
      } else {
        porch(k, s, 4.328, 2.167, 1.322, buff, tint, false)
        k.box(w / 2, 1.248, -8.736, w, 2.961, 4.009, 'render:#dcc5a1')
        k.box(w / 2, 2.821, -8.736, w + 0.233, 0.179, 4.281, '#655751')
      }
    })
  })
}

// The hedge at the near corner has rounded shoulders and yellow
// spring growth. The copper leaves above the trellis also appear in
// the later particulars. The existing tree in bridleWay supplies the
// trunk. These branches follow its western crown in the 1 m survey.
// David P Howard, 21 April 2013, https://www.geograph.org.uk/photo/3424005
function roseGarden(k: Kit) {
  hedge(k, shoulder, 2.091, 1.305, '#647238')
  const bush = (x: number, z: number, w: number, h: number, tint: string) => {
    rigid(k, k.ground(x, z), () => leafyShrub(k, [x, -0.021, z], w, h, foliage(tint), { seed: x + z }))
  }
  bush(-1965.407, 2506.024, 2.998, 2.808, '#556838')
  bush(-1967.375, 2506.728, 2.742, 2.627, '#889133')
  bush(-1969.53, 2507.731, 2.591, 2.497, '#627640')
  bush(-1971.537, 2507.819, 2.315, 2.263, '#939737')
  bush(-1973.192, 2508.928, 2.085, 2.063, '#506637')
  bush(-1975.701, 2509.159, 1.93, 2.106, '#405c30')
  bush(-1976.956, 2509.343, 1.352, 2.195, '#536c31')
  rigid(k, k.ground(-1973.7, 2508.9), () => {
    const bark = 'weatheredOak:#554031'
    k.rod(-1973.7, 1.942, 2508.9, -1975.735, 4.287, 2509.953, 0.079, bark, 6)
    for (const [x, z, h, w, colour] of [
      [-1975.188, 2509.15, 4.522, 2.932, '#693d34'],
      [-1976.614, 2509.822, 5.338, 3.494, '#773d34'],
      [-1978.632, 2511.423, 6.228, 3.176, '#7c4438'],
    ] as const) {
      k.rod(-1975.735, 4.287, 2509.953, x, h + 0.533, z, 0.043, bark, 5)
      leafyShrub(k, [x, h, z], w, 2.087, foliage(colour), { seed: x + z + 2.5, cards: 210 })
    }
  })
}

// The pasture beside No. 12 is in yellow flower in the Savills
// photograph. Keep the colour in uneven clumps behind the rail and
// leave both the gravel drive and the line of the gate open.
function* paddock(k: Kit) {
  for (let j = 0; j < 25; j++) {
    for (let i = 0; i <= 12; i++) {
      const u = i * 5.317 + j * 2.711
      const x = -2079.83 + 1.108 * i + 0.421 * Math.sin(u)
      const z = 2477.241 + 1.49 * j + 0.381 * Math.cos(4.1 * i + 1.81 * j)
      if (Math.sin(u * 0.31) < -0.51) continue
      const h = 0.214 + 0.057 * Math.sin(2.84 * u)
      tuft(k, x, z, h, i % 2 ? '#8c963e' : '#778743')
      if (Math.cos(x * 0.73 + z * 1.85) > -0.25) tuft(k, x + 0.155, z - 0.071, h * 1.047, '#bdac48')
    }
    if (j % 8 === 7) yield
  }
}

function* paint(k: Kit) {
  yield* paddock(k)
  pave(
    k,
    [rail[1], [-2056.782, 2501.392], ...side, [-2055.42, 2518.091], [-2065.938, 2519.103], rail[3], rail[2]],
    0.014,
    'looseGravel:#c0ab89',
    gravelUV
  )
  hedge(k, side, 1.874, 0.824, '#7d9641')
  shrub(k, -2056.96, 2505.187, 2.19, '#92a344')
  shrub(k, -2057.32, 2506.781, 2.227, '#8d9c38')
  shrub(k, -2056.66, 2508.861, 1.889, '#6b8a36')
  yield
  along(k, rail, 2.101, (span, _i, last) => {
    for (const dir of last ? [-1, 1] : [-1]) k.box((dir * span) / 2, 0.586, 0, 0.107, 1.68, 0.135, wood)
    for (const y of [0.115, 0.572, 1.004, 1.337]) k.box(0, y, 0, span, 0.082, 0.048, wood)
  })
  for (const [x, z] of [
    [-2064.71, 2512.65],
    [-2064.34, 2509.64],
    [-2063.94, 2503.98],
  ])
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.144, z, 0.151, 0.121, 0.307, '#756855', 8)
      k.cyl(x, 0.288, z, 0.167, 0.167, 0.042, '#998575', 8)
      for (const d of [-1, 0, 1])
        k.ball(
          x + 0.082 * d,
          0.361 - Math.abs(d) * 0.043,
          z - 0.074 * d,
          0.106,
          0.134,
          0.127,
          d ? '#667248' : '#778157'
        )
    })
  rigid(k, k.ground(...bike), () => k.at(bike[0], 0, bike[1], -0.096, () => bicycle(k, '#5c5556', false)))
  yield
  // The garden rail at No 3 is behind a clipped hedge. A small
  // trellis and two posts frame the narrow pedestrian entrance.
  roseGarden(k)
  yield
  hedge(k, privet, 1.804, 0.784, '#778636')
  hedge(k, low, 1.619, 0.524, '#83933b')
  for (const [x, z] of [privet[3], low[0]])
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, Math.PI - 0.266, () => {
        k.box(0, 0.664, 0, 0.101, 1.662, 0.107, 'weatheredOak:#6b624e')
        if (x === low[0][0]) k.sign(0, 1.274, 0.063, 0.104, 0.114, '3', '#554c36', '#ddd6bb')
      })
    )
  along(k, gate, 2, (w) => {
    for (let i = 0; i < 10; i++)
      k.box(((i - 4.5) * w) / 10, 0.611, 0, w / 10 - 0.014, 1.134, 0.047, 'weatheredOak:#a29478')
    for (const y of [0.211, 1.046]) k.box(0, y, -0.026, w, 0.077, 0.051, wood)
  })
  along(k, [privet[2], privet[3]], 1.071, (span) => {
    for (const y of [0.206, 0.825, 1.595]) k.box(0, y, 0.391, span, 0.077, 0.068, wood)
    for (const d of [-1, 1]) {
      k.rod((-d * span) / 2, 0.825, 0.402, (d * span) / 2, 1.595, 0.402, 0.023, wood, 4)
      k.rod((-d * span) / 2, 1.211, 0.401, 0, 1.595, 0.401, 0.023, wood, 4)
      k.rod(0, 0.825, 0.401, (d * span) / 2, 1.211, 0.401, 0.023, wood, 4)
    }
  })
}

export default {
  paint,
  homes: {
    w179425597: rose,
    w201629955: (k, s) => semi(k, s, true),
    w201629952: (k, s) => semi(k, s, false),
  },
} satisfies Place
