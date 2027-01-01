import type { Feature, Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, terrain, type Kit } from '../../kit'
import {
  opening,
  onFront,
  pitch,
  ridge,
  sash,
  slope,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../gwydirParts'
import { frontage } from '../hardwickBays'
import { coat, type Point } from '../homeFinish'
import { bikes } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { gardenWall } from '../placeParts'
import plan, { cycles, ranges, type Range } from './plans/hardwickWest'

// East-facing bays on the west side of Hardwick Street. The taller
// apricot house sits between the red terrace and the lower gault row.
// EA composite 1 m (2022), checked from inside the street.
// https://www.geograph.org.uk/photo/7937199
// https://www.geograph.org.uk/photo/5681769
// https://www.geograph.org.uk/photo/7023369
const white = 'painted:#f6f5ee',
  dark = 'slate:#525255',
  backBrick = 'gault:#b4a182:#9e8c77:.71'

// Last house in each roof, eaves, ridge and chimneys along the street.
type Section = [last: number, eaves: number, crest: number, stacks: number[]]
const roofs: Record<string, Section[]> = {
  w174752188: [
    [1, 5.989, 7.962, [-24.95, -19.51]],
    [5, 6.37, 8.37, [-6.37]],
    [6, 7.14, 10.245, [5.78, 11.81]],
    [9, 5.935, 7.721, [16.43, 24.06]],
  ],
  w174752215: [[0, 5.935, 7.721, [28.53]]],
  w174752189: [
    [0, 5.856, 7.6, [31.23]],
    [1, 6.09, 8.23, [36.34]],
  ],
  w174752187: [[1, 5.982, 8.342, [42.63, 54.16]]],
  w174752216: [[1, 5.839, 8.031, [60.45]]],
  w174752194: [[0, 5.895, 7.988, [66.83]]],
  w174752217: [[0, 6.471, 8.52, [74.34]]],
}

function main(k: Kit, s: Site, range: Range) {
  const { id, homes, south, depth } = range
  const half = depth / 2,
    brick = coat(backBrick)
  let first = 0
  for (const [last, h, crest, stacks] of roofs[id]) {
    const l = homes[last].l,
      r = homes[first].r
    const y = s.grade((l + r) / 2, 0.126),
      eaves = y + h,
      peak = y + crest
    for (let i = first; i <= last; i++) frontage(k, s, homes[i], id, eaves)
    const slate = {
      run: half,
      rise: crest - h,
      eaves,
      out: 0.138,
      paint: coat(dark),
      trim: '#353233',
      gutter: '#28282b',
    }
    pitch(k, s, [l, 0], [r, 0], slate)
    pitch(k, s, [r, -depth], [l, -depth], slate)
    ridge(k, [l, peak, -half], [r, peak, -half], '#564c47')
    const end = coat(id === 'w174752189' ? white : backBrick)
    const gable: Vec2[] = [
      [0, eaves],
      [half, peak],
      [depth, eaves],
    ]
    const bands: Bands = [[12, end]]
    wall(k, s, [r, 0], [r, -depth], { tops: gable, bands, base: first ? eaves - 2 : undefined })
    wall(k, s, [l, -depth], [l, 0], {
      tops: gable,
      bands,
      base: last < homes.length - 1 ? eaves - 2 : undefined,
    })
    const ops: Opening[] = []
    for (let i = first; i <= last; i++) {
      const home = homes[i]
      const x = [home.l + 1.092, home.r - 1.092].find((x) =>
        range.wings.every(([a, b]) => south - x < a - 0.71 || south - x > b + 0.71)
      )
      if (x !== undefined) ops.push(opening(r - x, 1.06, eaves - 1.838, eaves - 0.467))
    }
    wall(k, s, [r, -depth], [l, -depth], { tops: eaves, bands: [[12, brick]], ops }, () => {
      for (const o of ops) sash(k, o, { lights: 1 })
    })
    const red = homes[first].form === 'battlement'
    for (const u of stacks)
      stack(k, {
        x: south - u,
        z: -half,
        wide: 0.626,
        long: red ? 1.267 : 1.028,
        low: peak - 0.756,
        top: peak + (red ? 1.299 : 0.844),
        pots: red ? 4 : 3,
        brick: red ? coat('brick:#813e2d') : brick,
        clay: red ? '#bda286' : '#854f39',
      })
    first = last + 1
  }
}

// Lower additions at the rear. Roofs slope away from the back wall.
// The short southern return of w174752217 looks out over the yard.
function additions(k: Kit, s: Site, range: Range) {
  const { depth, south, front, wings, southWing } = range
  const bands: Bands = [[8, coat(backBrick)]]
  for (const [a, b, d] of wings) {
    const r = south - a,
      l = south - b,
      run = d - front - depth
    const base = s.grade((l + r) / 2, front - d),
      eaves = base + 4.493,
      high = base + 5.435
    const p: Vec2 = [r, front - d],
      q: Vec2 = [l, front - d]
    const pane = opening((r - l) / 2, 1.106, base + 0.914, base + 2.276)
    wall(k, s, p, q, { tops: eaves, bands, ops: [pane] }, () => sash(k, pane, { lights: 1 }))
    wall(k, s, [r, -depth], p, {
      tops: [
        [0, high],
        [run, eaves],
      ],
      bands,
    })
    wall(k, s, q, [l, -depth], {
      tops: [
        [0, eaves],
        [run, high],
      ],
      bands,
    })
    pitch(k, s, p, q, { eaves, run, rise: high - eaves, out: 0.098, trim: '#373638', paint: coat(dark) })
  }
  if (southWing) {
    const [span, d] = southWing
    const p: Vec2 = [-span, front - d],
      q: Vec2 = [-span, -depth],
      eaves = 5.538
    const high = opening(span / 2, 1.168, 3.645, 5.012)
    wall(k, s, p, [0, front - d], { tops: eaves, bands, ops: [high] }, () => sash(k, high, { lights: 2 }))
    wall(k, s, [0, -depth], q, { tops: eaves, bands })
    wall(k, s, q, p, { tops: eaves, bands })
    const peak: Point = [0, eaves + 0.963, (p[1] + q[1]) / 2]
    const outline: Vec2[] = [[0, -depth], q, p, [0, front - d]]
    for (let i = 1; i < outline.length; i++) {
      const at = ([x, z]: Vec2): Point => [x, eaves, z]
      slope(k, s, [at(outline[i - 1]), at(outline[i]), peak], coat(dark), eaves)
    }
  }
}

const draw = (range: Range) => (k: Kit, site: Feature) => {
  const corrected = { ...site, points: range.main }
  rigid(k, foundationLevel(corrected), () =>
    onFront(k, corrected, 0, (s) => {
      main(k, s, range)
      additions(k, s, range)
      const out = range.front - 4.288
      terrain(k, () =>
        k.convexGround(
          [
            [0, 0],
            [0, out],
            [s.width, out],
            [s.width, 0],
          ],
          0.013,
          'asphalt:#80776b'
        )
      )
    })
  )
}

export default {
  homes: Object.fromEntries(ranges.map((range) => [range.id, draw(range)])),
  *paint(k) {
    for (const [, line, d, h] of plan.walls) {
      gardenWall(k, line, h - 0.06, 'stock:#bca888', 'stone:#a0937a', d)
      yield
    }
    bikes(k, cycles)
  },
} satisfies Place
