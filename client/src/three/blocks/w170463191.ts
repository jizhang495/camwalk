import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side } from '../regional/catharineParts'
import { broadTree } from '../regional/castleEndTrees'
import {
  boards,
  floor,
  gutter,
  leaf,
  pane,
  quoins,
  roofs,
  shell,
  verge,
} from '../regional/coleridgeVillasParts'
import { corner as plan } from '../regional/coleridgeVillasPlan'
import { onFront, ridge, stack, type Bands, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { at, P } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// 113 Coleridge Road on the corner of Radegund Road: gault brick with red corners and heads, a
// gable to the road, hipped tiles, a tile-hung dormer to the north and a tall red chimney on
// the south wall. A copper beech stands in the corner of its boarded garden.
//   https://www.vanguard-online.co.uk/suburban-architecture-in-cambridge/ (February 2019, north-west corner)
//   https://www.geograph.org.uk/photo/7927100 (21 November 2024, south side and beech)
//   https://www.geograph.org.uk/photo/6855254 (2 June 2021)
//   https://www.geograph.org.uk/photo/3650761 (10 September 2013, while it was converted)
// all but the first by John Sutton, CC BY-SA 2.0. The survey of 2019 shows a house 11 m long under
// a ridge of 8 m, so the south part is added to the outline. Upper windows behind the beech, the
// east side and the inside of the porch are estimates.
const brick = coat('gault:#c0aa79'),
  red = coat('brick:#9c5540'),
  tiles = coat('pantile:#82503f'),
  hung = coat('tile:#5c4036'),
  white = '#eeeee9'
const bands: Bands = [[99, brick]]
const eaves = 5.65,
  pitch = 0.55,
  hip = 0.75,
  { wide, deep, porch, stack: chimney } = plan,
  gable = 5.6,
  top = eaves + (gable / 2) * hip

function walls(k: Kit, s: Site) {
  side(
    k,
    s,
    P([0, 0]),
    P([gable, 0]),
    {
      tops: [
        [0, eaves],
        [gable / 2, top],
        [gable, eaves],
      ],
      bands,
      items: [pane(2.8, 2.1, 3.85, 5.15, { parts: 3, head: red, transom: 0.72 })],
    },
    () => {
      quoins(k, 0, 1, 0, eaves - 0.1, red)
      verge(
        k,
        [
          [-0.2, eaves - 0.2 * hip],
          [gable / 2, top],
          [gable, eaves],
        ],
        '#6d4636'
      )
    }
  )
  side(
    k,
    s,
    P([gable, 0]),
    P([wide, 0]),
    {
      tops: eaves,
      phase: gable,
      bands,
      items: [
        pane(1.45, 1.35, 0.75, 2.25, { parts: 3, transom: 0.7, head: red }),
        pane(3.95, 1.35, 0.75, 2.25, { parts: 3, transom: 0.7, head: red }),
        pane(2.8, 1.8, 3.9, 5.2, { parts: 3, transom: 0.72 }),
      ],
    },
    (w) => quoins(k, w, -1, 0, eaves - 0.1, red)
  )
  shell(k, s, [0, wide], [0, deep], bands, {
    right: {
      tops: eaves,
      bands: [[99, coat('gault:#cdb88b')]],
      items: [
        pane(5.35, 0.6, 3.75, 5.15, { parts: 1, transom: 0.7 }),
        pane(6.15, 1.15, 1.05, 2.2, { transom: 0.7, head: red }),
      ],
      paint: () => {
        quoins(k, 0, 1, 0, eaves - 0.1, red)
        downpipe(k, 4.95, s.grade(wide + 0.2, -4.95), eaves - 0.2, 0.08)
        k.rod(4.95, 5.45, 0.08, 4.95, 6.3, 0.32, 0.045, '#26282a', 6)
        downpipe(k, 7.5, s.grade(wide + 0.2, -7.5), eaves - 0.2, 0.08)
      },
    },
    back: {
      tops: eaves,
      items: [
        pane(2.2, 1.5, 3.9, 5.2, { parts: 3 }),
        pane(5.6, 0.7, 4.1, 5.2, { parts: 1 }),
        pane(9, 1.5, 3.9, 5.2, { parts: 3 }),
        pane(3.2, 2.6, 0.12, 2.2, { parts: 4, sill: false, head: red }),
        pane(8.6, 1.5, 0.95, 2.2, { parts: 3, head: red }),
      ],
    },
    left: {
      tops: eaves,
      items: [
        pane(3, 0.62, 4, 5.2, { parts: 1, transom: 0.7 }),
        pane(5.5, 0.62, 4, 5.2, { parts: 1, transom: 0.7 }),
        pane(5.4, 0.5, 1.3, 2.1, { parts: 1, head: red }),
        leaf(2.6, 0.9, 2.1, '#e6e6e0'),
      ],
      paint: (w) => {
        quoins(k, w, -1, 0, eaves - 0.1, red)
        downpipe(k, 7.4, s.grade(-0.2, -1.2), eaves - 0.2, 0.08)
      },
    },
  })
}

/** White porch and bay below one tiled roof. */
function porchRoom(k: Kit, s: Site) {
  const [l, r] = porch.u,
    out = porch.out,
    low = 2.5
  const panels: Bands = [[99, coat('board:#e9e8e1')]]
  shell(k, s, [l, r], [-out, 0], panels, {
    front: {
      tops: low,
      items: [
        pane(1.35, 2.3, 0.72, 2.3, { parts: 4, transom: 0.72, sill: white }),
        leaf(3.75, 0.95, 2.12, '#e4e4de', { side: 0 }),
      ],
    },
    left: {
      tops: low,
      items: [pane(out / 2, out - 0.24, 0.72, 2.3, { parts: 1, transom: 0.72, sill: white })],
    },
    right: { tops: low },
  })
  const e = 0.24,
    [y, Y] = [low - 0.04, 3.32],
    [a, b] = [l - e, r + e],
    f = -out - e,
    cut = 0.75
  plane(k, s, tiles, low, at([a, f], y), at([b, f], y), at([b - cut, 0], Y), at([a + cut, 0], Y))
  plane(k, s, tiles, low, at([b, f], y), at([b, 0], y), at([b - cut, 0], Y))
  plane(k, s, tiles, low, at([a, 0], y), at([a, f], y), at([a + cut, 0], Y))
  ridge(k, at([a, f], y), at([a + cut, 0], Y), '#a3593c', 0.07)
  ridge(k, at([b, f], y), at([b - cut, 0], Y), '#a3593c', 0.07)
  k.box((a + b) / 2, low - 0.06, out + e / 2, b - a, 0.12, e, '#eceae2')
  for (const x of [a + e / 2, b - e / 2]) k.box(x, low - 0.061, out / 2, e, 0.118, out, '#eceae2')
}

function dormer(k: Kit, s: Site) {
  const [f, b] = [0.75, 5.35],
    // The roof rises to the ridge of the gable and ends there.
    [l, r] = [0.35, 2.78],
    [y, Y] = [6.92, 7.82],
    clad: Bands = [[99, hung]]
  side(k, s, P([l, b]), P([l, f]), { tops: y, base: 5.6, bands: clad })
  for (const [p, q, tops] of [
    [
      [l, f],
      [r, f],
      [
        [0, y],
        [r - l, Y],
      ],
    ],
    [
      [r, b],
      [l, b],
      [
        [0, Y],
        [r - l, y],
      ],
    ],
  ] as [Vec2, Vec2, Vec2[]][])
    side(k, s, P(p), P(q), { tops, base: 5.6, bands: clad }, () =>
      verge(
        k,
        tops.map(([x, h]): Vec2 => [x, h + 0.04]),
        '#eceae2',
        { z: 0.06, high: 0.16, deep: 0.05 }
      )
    )
  k.box(l - 0.06, y, -(f + b) / 2, 0.06, 0.16, b - f + 0.2, '#eceae2')
  k.box(r + 0.07, Y - 0.05, -(f + b) / 2, 0.06, 0.24, b - f + 0.12, '#eceae2')
}

export default {
  id: plan.id,
  name: '113 Coleridge Road',
  view: [2000.8, 1197.1, 2012.9, 1207.8, 3.6],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      walls(k, s)
      porchRoom(k, s)
      dormer(k, s)
      const ends = eaves + wide * hip
      roofs(k, s, [
        {
          u: [-0.3, wide + 0.3],
          v: [-0.3, deep + 0.3],
          slopes: [
            [0, pitch, eaves],
            [0, -pitch, eaves + deep * pitch],
            [hip, 0, eaves],
            [-hip, 0, ends],
          ],
          paint: tiles,
          eaves,
        },
        {
          u: [-0.3, gable + 0.3],
          v: [-0.12, 5],
          slopes: [
            [hip, 0, eaves],
            [-hip, 0, eaves + gable * hip],
          ],
          paint: tiles,
          eaves,
        },
        {
          u: [0.25, 2.88],
          v: [0.68, 5.42],
          loose: true,
          slopes: [[0.37, 0, 6.845]],
          paint: coat('felt:#56585a'),
          eaves: 6.9,
        },
      ])
      const crest = '#a85d3d',
        peak = eaves + (deep / 2) * pitch,
        in1 = (peak - eaves) / hip
      ridge(k, at([in1, deep / 2], peak), at([wide - in1, deep / 2], peak), crest)
      for (const [u, v] of [
        [wide + 0.3, -0.3],
        [wide + 0.3, deep + 0.3],
        [-0.3, deep + 0.3],
      ]) {
        const near = u > 5 ? wide - in1 : in1
        ridge(k, at([u, v], eaves - 0.2), at([near, deep / 2], peak), crest)
      }
      ridge(k, at([gable / 2, -0.12], top), at([gable / 2, 3.8], top), crest)
      const trim = { trim: '#eceae2', tint: '#2a2b2c', out: 0.3 }
      gutter(k, [gable + 0.2, 0], [wide, 0], eaves, pitch, { ...trim, ends: [0, 0.3] })
      gutter(k, [wide, 0], [wide, deep], eaves, hip, { ...trim, out: 0.28 })
      gutter(k, [wide, deep], [0, deep], eaves, pitch, { ...trim, ends: [0.3, 0.3] })
      gutter(k, [0, deep], [0, 0], eaves, hip, { ...trim, out: 0.28 })
      // Chimney in red brick, wide at the foot and set in above the ground floor.
      const x = wide + chimney.out / 2
      k.box(x, 1.45, -chimney.v, chimney.out, 3.1, 2 * chimney.half, red.tint)
      k.box(x - 0.02, 3.08, -chimney.v, chimney.out - 0.03, 0.18, 2 * chimney.half - 0.14, red.tint)
      stack(k, {
        x: x - 0.01,
        z: -chimney.v,
        wide: chimney.out - 0.04,
        long: 0.94,
        low: 3.1,
        top: 9.05,
        pots: 1,
        brick: red,
        clay: '#b0583c',
      })
      floor(
        k,
        [
          [-1.9, 1.5],
          [2.2, 1.5],
          [2.2, 3.5],
          [-1.9, 3.5],
        ],
        0.008,
        'pavers:#a3978a'
      )
      floor(
        k,
        [
          [3.75, 1],
          [4.75, 1],
          [4.75, 1.6],
          [3.75, 1.6],
        ],
        0.012,
        'flags:#b7b2a6'
      )
    })
    if (k.scope !== 'building') {
      boards(k, plan.low, plan.lowHigh, '#8d8063')
      boards(k, plan.tall, plan.tallHigh, '#6d5140')
      broadTree(k, {
        ...plan.beech,
        h: 7.1,
        clear: 1.7,
        r: 2.9,
        tight: 0.95,
        // The scanned leaf is green, so a purple crown needs a mauve tint.
        tints: ['#84436f', '#74395f', '#8e4c6c', '#663452'],
        bark: '#8a8576',
        limbs: 18,
        sprays: 78,
        size: 0.62,
        stems: 2,
      })
    }
    return true
  },
} satisfies BuildingDetail
