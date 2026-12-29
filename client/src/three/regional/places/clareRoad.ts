import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub } from '../../plants'
import { lantern } from '../kiteFurniture'
import type { Place } from '../placePainters'
import { along, gravelUV, pave, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { wheeledBin } from '../yardParts'
import { bin, boards, houseHedge, lamp, lane, trunks, west } from './plans/clareRoad'

// Clare Road towards St Mark's and back to No. 5, Sebastian Ballard, 14 April 2008.
// https://www.geograph.org.uk/photo/783125 and https://www.geograph.org.uk/photo/783106
// The lane off Barton Road, N Chadwick, 12 January 2014, https://www.geograph.org.uk/photo/3837671
// Gravel and the lamp by No. 5, John Sutton, 20 October 2016, https://www.geograph.org.uk/photo/5161966
// and Smb1001, 12 March 2022, https://commons.wikimedia.org/wiki/File:Street_lamp_alongside_5_Clare_Road,_Cambridge.jpg
// Estimate the width from the single track between verges. The drives,
// extent of the boards, lamp position and ivy are approximate.
const gravel = 'aggregate:#969288',
  shoulder = 'aggregate:#786958',
  turf = 'grass:#67934a'

// The buff aggregate at No. 5 gets carried down the wheel tracks. Keep
// the same grain and vary the two tints across the existing sections.
const wear = [
  ['aggregate:#908b80', gravel],
  ['aggregate:#968e7f', 'aggregate:#9c9485'],
  ['aggregate:#9c917e', 'aggregate:#a29682'],
  ['aggregate:#a2947d', 'aggregate:#a79880'],
  ['aggregate:#a8977b', 'aggregate:#ac9b7e'],
  ['aggregate:#ae9a79', 'aggregate:#b09c7b'],
  ['aggregate:#b39e79', 'aggregate:#b39e79'],
]
const tintsAt = (z: number) => wear[Math.max(0, Math.min(wear.length - 1, Math.round((697 - z) / 2.5)))]

// One world-space projection from Barton Road to the Summerfield path,
// including both tapered panels below the cycleway.
const uv = ([x, , z]: P3) => gravelUV([x, z])
function panel(k: Kit, tint: string, a: P3, b: P3, c: P3, d: P3) {
  k.tri(a, b, c, tint, tint === turf ? undefined : [uv(a), uv(b), uv(c)])
  k.tri(a, c, d, tint, tint === turf ? undefined : [uv(a), uv(c), uv(d)])
}

// Map Z, west and east edges of the worn centre in metres from the
// mapped line. The aggregate spreads out at individual drive entrances.
const sections = [
  [810.6, -1.92, 1.92],
  [808.6, -1.76, 1.79],
  [800.2, -1.45, 1.61],
  [791, -1.53, 1.72],
  [789.5, -1.47, 4.12],
  [785, -1.55, 4.12],
  [783, -1.51, 1.64],
  [779, -1.42, 1.56],
  [777.6, -1.53, 4.12],
  [773.5, -1.55, 4.12],
  [772, -1.57, 1.72],
  [763, -1.5, 1.66],
  [760, -1.64, 3.7],
  [753.5, -1.72, 3.57],
  [750, -1.6, 1.48],
  [740, -1.44, 1.61],
  [727, -1.63, 1.55],
  [721, -1.55, 1.65],
  [712, -1.54, 1.48],
  [705, -1.49, 1.61],
  [701, -1.65, 1.45],
  [693, -1.56, 1.5],
  [687, -1.49, 1.57],
  [683, -1.74, 1.86],
  [680, -2.04, 3.51],
  [663, -2.15, 3.35],
  [657, -1.79, 2.87],
  [639, -1.67, 2.69],
  [630.2, -1.65, 2.53],
]
const ivy = {
  core: ['#435833', '#39533c', '#445937'],
  tints: ['#9aa879', '#7b9874', '#84a269', '#96aa76'],
  sprays: 6,
  size: 0.49,
}

// The grain runs up the overlapping boards. Silvered heads contrast with
// the damp foot of the fence. The dark rail closes the narrow joints.
function fencing(k: Kit, line: Vec2[]) {
  const colours = ['#a08a79', '#998072', '#b09885', '#887766', '#907769']
  along(k, line, 1.83, (width, bay, last) => {
    for (const x of last ? [-width / 2, width / 2] : [-width / 2])
      k.box(x, 0.93, 0.01, 0.074, 2.08, 0.092, '#857163')
    k.box(0, 0.91, -0.022, width, 2, 0.064, '#57463e')
    k.box(0, 0.045, 0.012, width, 0.15, 0.056, '#776f5e')
    const n = Math.round(width / 0.136)
    rigid(k, k.ground(0, 0), () => {
      for (let j = 0; j < n; j++) {
        const i = j + bay * 17,
          l = width * (j / n - 0.5),
          r = l + width / n - 0.005,
          top = 1.927 + 0.017 * Math.sin(i * 4.73)
        const a: P3 = [l, 0.1, 0.022],
          b: P3 = [r, 0.1, 0.037],
          c: P3 = [r, top, 0.037],
          d: P3 = [l, top, 0.022]
        const tint = 'weatheredOak:' + colours[Math.floor(i * 1.76) % colours.length],
          foot = 0.58 + 0.15 * Math.sin(i * 2.34)
        k.tri(a, b, c, tint, undefined, [foot, foot, 1.16])
        k.tri(a, c, d, tint, undefined, [foot, 1.16, 1.21])
      }
    })
  })
}

// Keep the trunk visible through sprays winding round the bark. A tall,
// solid hedge in front of the first trees would hide their branching.
function climber(k: Kit, x: number, z: number, height: number) {
  rigid(k, k.ground(x, z), () => {
    for (let j = 0; j < height * 64; j++) {
      const a = j * 2.39996,
        y = j / 64,
        size = 0.27 + 0.08 * Math.sin(j * 3.37),
        radius = 0.31 - y * 0.036
      const c = Math.cos(a),
        s = Math.sin(a)
      leafCard(
        k,
        (u, v) => [
          x + c * (radius + v * size * 0.5) - s * u * size * 0.39,
          y + v * size,
          z + s * (radius + v * size * 0.5) + c * u * size * 0.39,
        ],
        ivy.tints[j % ivy.tints.length]
      )
    }
  })
}

// The earth margins encroach unevenly on the gravel. The paired, paler
// wheel tracks fade into the wider court by No. 5.
function profile(z: number, west: number, east: number, tracks: boolean) {
  const left = west + 0.086 * Math.sin(z * 1.62),
    right = east + 0.065 * Math.cos(z * 2.76),
    drift = 0.094 * Math.cos(z * 0.61)
  return [
    -3.36,
    left - 0.24 - 0.134 * Math.cos(z * 2.4),
    left,
    ...(tracks
      ? [
          -1.01 + drift,
          -0.53 + 0.07 * Math.sin(z) + drift,
          0.52 + drift,
          0.97 + 0.08 * Math.sin(z * 1.4) + drift,
        ]
      : []),
    right,
    right + 0.17 + 0.094 * Math.sin(z * 2.3),
    4.48,
  ]
}

export default {
  ribbon(k, f, i, section) {
    // Meet the asphalt below Barton Road and its separate cycleway.
    const point = section.point
    if (!i)
      return panel(
        k,
        gravel,
        point(0, -2.61, -0.025),
        point(0, 2.61, -0.025),
        point(1, 1.92, -0.025),
        point(1, -1.92, -0.025)
      )
    const from = f.points[i][1],
      run = from - f.points[i + 1][1]
    for (let j = 1; j < sections.length; j++) {
      const a = sections[j - 1],
        b = sections[j],
        t = (from - a[0]) / run,
        u = (from - b[0]) / run
      if (j === 1) {
        const end = profile(b[0], b[1], b[2], false)
        panel(
          k,
          gravel,
          point(t, a[1], -0.025),
          point(t, a[2], -0.025),
          point(u, end[3], -0.014),
          point(u, end[2], -0.014)
        )
        continue
      }
      const tracks = a[0] > 683
      const n = Math.ceil((a[0] - b[0]) / 1.65)
      const sectionAt = (v: number) => {
        const mix = (i: number) => a[i] + (b[i] - a[i]) * v
        const z = mix(0)
        // Settle the court 6 mm below the entrance paths of the three
        // houses at Summerfield. The paths lap the edge of the gravel.
        const level = -0.014 - 0.006 * Math.max(0, Math.min(1, (687 - z) / 4))
        return profile(z, mix(1), mix(2), tracks).map((off) => point(t + (u - t) * v, off, level))
      }
      let row = sectionAt(0)
      for (let m = 1; m <= n; m++) {
        const next = sectionAt(m / n)
        // Gravel spreads farther from the drives on the east. Stagger
        // the change so there is no line right across the carriageway.
        const z = a[0] + ((b[0] - a[0]) * (m - 0.5)) / n
        const [left, leftTrack] = tintsAt(z + 1.1),
          [centre] = tintsAt(z),
          [right, rightTrack] = tintsAt(z - 1.1)
        const paints = tracks
          ? [turf, shoulder, left, leftTrack, centre, rightTrack, right, shoulder, turf]
          : [turf, shoulder, centre, shoulder, turf]
        paints.forEach((tint, p) => panel(k, tint, row[p], row[p + 1], next[p + 1], next[p]))
        row = next
      }
    }
  },
  *paint(k) {
    // Short paths through the openings, up to the existing garden lines.
    for (const [z, reach] of [
      [690.9, 4],
      [703.4, 4.58],
      [714.3, 4.63],
      [724.3, 4.63],
    ]) {
      const apron = [
        lane(z - 1.2, 1.47),
        lane(z - 0.86, 2.03),
        lane(z - 0.83, reach),
        lane(z + 0.83, reach),
        lane(z + 0.97, 2.05),
        lane(z + 1.29, 1.47),
      ]
      pave(k, apron, -0.007, tintsAt(z - 1.1)[1], gravelUV)
    }
    for (const line of boards) {
      fencing(k, line)
      yield
    }
    // Clipped leafy garden hedge, paler and finer than the ivy opposite.
    thicket(k, houseHedge, 0.92, 2.13, { rough: 0.11, sprays: 24, size: 0.32 })
    // Small crowns peep over the top of the fence near the bin.
    for (const z of [694.3, 695.3, 699.6, 700.7]) {
      const [x] = lane(z, 3.08)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.04, z], 1.2, 2.41, foliage('#566b42'), { seed: z, cards: 84, size: 0.39 })
      )
    }
    yield
    for (const { line, height } of west) {
      if (height > 1) thicket(k, line, 0.91, height, ivy)
      yield
    }
    for (const i of [0, 2, 3, 5, 7]) {
      const [x, z] = trunks[i]
      climber(k, x, z, i === 0 ? 3.1 : 4.4)
      yield
    }
    // Low vegetation between the first two trunks and the worn margin.
    const rand = rng(3997876)
    for (let j = 0; j < 36; j++) {
      const [x, z] = lane(688 + 0.5 * j + rand(0.3), -2.95 + rand(0.67))
      const h = 0.18 + rand(0.35)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.03, z], 0.82, h, foliage('#718b49'), { seed: j, cards: 23, size: 0.23 })
      )
      const [u, v] = lane(z, -1.78 - rand(0.52))
      rigid(k, k.ground(u, v), () =>
        clump(k, [u, 0, v], 0.04 + rand(0.08), 0.24 + rand(0.38), '#a9c981', { seed: j, cards: 6 })
      )
      if (j % 10 === 9) yield
    }
    lantern(k, lamp, -0.06, 3.65)
    wheeledBin(k, ...bin, -1.54, '#263d3c')
  },
} satisfies Place
