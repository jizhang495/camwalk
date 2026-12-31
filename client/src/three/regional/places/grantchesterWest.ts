import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import {
  eavesBoard,
  onFront,
  opening,
  pitch,
  ridge,
  sash,
  slope,
  stack,
  wall,
  type Site,
  type Bands,
} from '../gwydirParts'
import { coat, type Point } from '../homeFinish'
import { cottageRoofs, gothic, paintedRow, terrace } from '../grantchesterFronts'
import { rooflight } from '../norfolkCorners'
import type { Place } from '../placePainters'
import { gardenWall } from '../placeParts'
import { thicket } from '../ruralParts'
import { back, border, corner, gable, main, runs, wallEnd, wings } from './plans/grantchesterWest'

// Roof steps and stacks from the EA composite (2022), registered on
// the change of direction in the long west row. The lower cottage roof
// has a narrow skylight in John Sutton's July 2016 photograph.
// https://www.geograph.org.uk/photo/5054749
const stock = coat('gault:#b5a181:#988469:.69')
const bands: Bands = [[13, stock]]
const slate = coat('slate:#505255'),
  trim = '#393432'

function cottages(k: Kit, s: Site, y: number) {
  const rear = -6.906,
    run = -rear / 2
  paintedRow(k, s, y)
  for (const [l, r, h, peak] of cottageRoofs) {
    const eaves = y + h,
      crest = y + peak
    const cover = { eaves, run, rise: crest - eaves, paint: slate }
    pitch(k, s, [l, 0], [r, 0], { ...cover, out: 0.096, trim })
    pitch(k, s, [r, rear], [l, rear], { ...cover, out: 0.033 })
    wall(k, s, [r, rear], [l, rear], { tops: eaves, bands })
    ridge(k, [l, crest, -run], [r, crest, -run])
    const tops: Vec2[] = [
      [0, eaves],
      [run, crest],
      [-rear, eaves],
    ]
    wall(k, s, [r, 0], [r, rear], { tops, bands })
    if (!l) wall(k, s, [0, rear], [0, 0], { tops, bands })
    if (l === 14.304)
      rooflight(k, 16.708, eaves + cover.rise * 0.52, -run * 0.52, 1.053, 1.273, cover.rise / run)
  }
  for (const [x, z, h, n] of [
    [0.31, -3.64, 9.18, 4],
    [11.26, -3.96, 9.34, 4],
    [22.12, -3.58, 8.78, 4],
    [32.42, -3.54, 9.03, 3],
    [36.74, -3.31, 8.76, 2],
  ])
    stack(k, { x, z, long: n * 0.376, top: y + h, low: y + 6.462, pots: n, brick: stock, clay: '#d4b67a' })

  // Follow the mapped rear yards, with a single lower fall away from
  // the houses. Keep the sloping end against the other row.
  const ring: Vec2[] = [[s.width, rear], ...s.ring.slice(4), ...s.ring.slice(0, 2), [0, rear]]
  const height = ([, z]: Vec2) => y + 5.362 + (z - rear) * 0.196
  for (let i = 1; i < ring.length; i++) {
    const a = ring[i - 1],
      b = ring[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    const ops = a[0] - b[0] > 2.43 ? [opening(w / 2, 1.08, y + 0.854, y + 2.341)] : []
    wall(
      k,
      s,
      a,
      b,
      {
        bands,
        tops: [
          [0, height(a)],
          [w, height(b)],
        ],
        ops,
      },
      () => {
        for (const o of ops) sash(k, o, { lights: 1 })
      }
    )
  }
  const polygon = ring.map(([x, z]) => new Vector2(x, z))
  const vertex = (i: number): Point => [ring[i][0], height(ring[i]), ring[i][1]]
  for (const t of ShapeUtils.triangulateShape(polygon, [])) slope(k, s, t.map(vertex), slate, y + 5.362)
}

function roofs(k: Kit, s: Site, y: number) {
  const { width: w, front, rear } = gable
  const cover = { eaves: y + 6.84, run: w / 2, rise: 2.44, out: 0.098, paint: slate, trim }
  for (const [a, b] of [
    [0, 0],
    [w, 1],
  ]) {
    const p: Vec2 = [a, b ? front : rear],
      q: Vec2 = [a, b ? rear : front]
    wall(k, s, p, q, { tops: cover.eaves, bands })
    pitch(k, s, p, q, cover)
  }
  ridge(k, [w / 2, y + 9.28, front], [w / 2, y + 9.28, rear])
  wall(k, s, [w, rear], [0, rear], {
    bands,
    tops: [
      [0, y + 6.84],
      [w / 2, y + 9.28],
      [w, y + 6.84],
    ],
  })

  for (const [i, [l, r, z, h, peak]] of runs.entries()) {
    const eaves = y + h,
      top = y + peak,
      mid = (z + back) / 2
    // Mitre the last two slopes to the mapped party line.
    const end = i === 3 ? 37.267 : r,
      high = (r + end) / 2
    const low = eaves - (0.113 * (peak - h)) / (z - mid)
    slope(
      k,
      s,
      [
        [l, low, z + 0.113],
        [r, low, z + 0.113],
        [high, top, mid],
        [l, top, mid],
      ],
      slate,
      eaves
    )
    slope(
      k,
      s,
      [
        [l, eaves, back],
        [end, eaves, back],
        [high, top, mid],
        [l, top, mid],
      ],
      slate,
      eaves
    )
    eavesBoard(k, [l, z], [r, z], eaves, { trim, out: 0.113, drop: eaves - low })
    ridge(k, [l, top, mid], [high, top, mid])
    const depth = Math.hypot(z - back, r - end)
    wall(k, s, [r, z], [end, back], {
      bands,
      tops: [
        [0, eaves],
        [depth / 2, top],
        [depth, eaves],
      ],
    })
    wall(k, s, [l, back], [l, z], {
      bands,
      tops: [
        [0, eaves],
        [(z - back) / 2, top],
        [z - back, eaves],
      ],
    })
    wall(k, s, [end, back], [l, back], { bands, tops: eaves })
  }
  for (const [x, z, h, n] of [
    [3.092, -6.64, 10.38, 2],
    [10.89, -5.03, 11.31, 4],
    [15.93, -5.247, 11.79, 4],
    [26.41, -5.162, 11.33, 5],
  ])
    stack(k, { x, z, long: 0.372 * n, top: y + h, low: y + 7.973, pots: n, brick: stock, clay: '#c6aa79' })
  for (const [l, r, d, h, high] of wings) {
    const eaves = y + h,
      run = back - d
    const window = opening((r - l) / 2, 1.072, y + 0.856, y + 2.217)
    wall(k, s, [r, d], [l, d], { tops: eaves, bands, ops: [window] }, () => sash(k, window))
    wall(k, s, [l, d], [l, back], {
      bands,
      tops: [
        [0, eaves],
        [run, y + high],
      ],
    })
    wall(k, s, [r, back], [r, d], {
      bands,
      tops: [
        [0, y + high],
        [run, eaves],
      ],
    })
    pitch(k, s, [r, d], [l, d], { eaves, run, rise: high - h, out: 0.075, trim, paint: slate })
  }
}

export default {
  homes: {
    w193317206(k, site) {
      const rect = { ...site, points: main }
      rigid(k, foundationLevel(rect), () =>
        onFront(k, rect, 0, (s) => {
          const y = s.grade(16, 0.021)
          gothic(k, s, y)
          terrace(k, s, y)
          roofs(k, s, y)
        })
      )
    },
    w174752197(k, site) {
      onFront(k, site, 2, (s) => cottages(k, s, s.grade(19, 0.045)))
    },
  },
  *paint(k) {
    for (const line of [corner, wallEnd]) gardenWall(k, line, 0.961, 'gault:#c0a77e', 'stone:#b5a78c', 0.231)
    yield
    thicket(k, border, 0.756, 1.831, {
      core: ['#475b31', '#596934'],
      tints: ['#618241', '#779c4c', '#54642f'],
      sprays: 116,
      size: 0.25,
    })
  },
} satisfies Place
