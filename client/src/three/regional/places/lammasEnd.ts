import type { Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import {
  door,
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  room,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Site,
} from '../gwydirParts'
import { coat, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { end, green, low, paths } from './plans/lammasEnd'

// The stagger, blank brick gables, wall and hedge survive behind the
// trees. Casements and entrances on the hidden faces are estimates.
// https://www.geograph.org.uk/photo/5054749
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf#page=26
const trim = '#433d38',
  tile = coat('concrete:#655d52')
const bands: Bands = [[10, coat('gault:#a28b6f:#ac987e:.58')]]

function elevation(k: Kit, s: Site, a: Vec2, b: Vec2, y: number, top: number, left: boolean, front: boolean) {
  const width = Math.hypot(a[0] - b[0], a[1] - b[1])
  const at = (x: number) => (left ? x : width - x)
  const entry = opening(at(1.192), 0.984, y, y + 2.104, 0.143)
  const broad = width > 5.6
  const lightsAt = [
    opening(at(width - 1.624), broad ? 2.025 : 1.796, y + 0.788, y + 2.113),
    opening(at(width - 1.538), 1.627, y + 3.391, y + 4.663),
    opening(at(1.262), broad ? 1.188 : 0.861, y + 3.497, y + 4.663),
  ]
  wall(k, s, a, b, { tops: top, bands, ops: [entry, ...lightsAt] }, () => {
    door(k, entry, { paint: front ? '#374a43' : '#56504c', kind: 'glazed', glass: room(7) })
    for (const [i, o] of lightsAt.entries()) {
      lights(k, o, { parts: i ? 2 : 3, frame: '#e4e0d6', glass: room(width + i), transom: o.top - 0.318 })
      sill(k, o, '#8c765b', 0.069, 0.069, 0.045)
    }
    pipe(k, at(width - 0.169), -0.06, top, 0.073, trim, 0.041)
  })
}

function house(k: Kit, s: Site, last: boolean) {
  const [rearRight, rearLeft, a, b] = s.ring
  const floor = s.grade(s.width / 2, 0.037) + 0.058
  const peak = floor + 7.655,
    eaves = floor + 5.196,
    back = floor + 6.122
  // The street pitch runs further back than the rear pitch. The
  // measured rise is just under half a metre per metre of run.
  const run = 5.26
  const crest = (front: Vec2, rear: Vec2): Point => [
    front[0] + ((rear[0] - front[0]) * run) / -rear[1],
    peak,
    -run,
  ]
  const l = crest(a, rearLeft),
    r = crest(b, rearRight)
  elevation(k, s, a, b, floor, eaves, last, true)
  elevation(k, s, rearRight, rearLeft, floor, back, !last, false)
  const side = (p: Vec2, q: Vec2, h: number, t: number, front: boolean) => {
    const w = Math.hypot(p[0] - q[0], p[1] - q[1])
    const x = front ? (w * run) / -q[1] : w * (1 - run / -p[1])
    const tops: Vec2[] = [
      [0, h],
      [x, peak],
      [w, t],
    ]
    wall(k, s, p, q, { tops, bands }, () => verge(k, tops, 0.023, trim, 0.123, 0.064))
  }
  side(b, rearRight, eaves, back, true)
  side(rearLeft, a, back, eaves, false)
  const roof = (p: Vec2, q: Vec2, t: number, near: Point, far: Point) => {
    const over = 0.178
    const extend = ([x, z]: Vec2, crest: Point): Point => {
      const f = over / Math.abs(z - crest[2])
      return [x + (x - crest[0]) * f, t - (peak - t) * f, z + (z - crest[2]) * f]
    }
    const left = extend(p, near),
      right = extend(q, far)
    const drop = t - left[1]
    slope(k, s, [left, right, far, near], tile, t)
    eavesBoard(k, p, q, t, { out: over, drop, trim })
  }
  roof(a, b, eaves, l, r)
  roof(rearRight, rearLeft, back, r, l)
  ridge(k, l, r, trim, 0.073)
}

export default {
  homes: {
    w174752184(k, site) {
      const building = { ...site, points: end }
      rigid(k, foundationLevel(building), () => onFront(k, building, 2, (s) => house(k, s, true)))
    },
    w174752214(k, site) {
      onFront(k, site, 2, (s) => house(k, s, false))
    },
    w174752231(k, site) {
      onFront(k, site, 2, (s) => house(k, s, false))
    },
  },
  *paint(k) {
    for (const line of low) gardenWall(k, line, 0.573, 'stock:#f3e6ca', 'stone:#ab9a7d', 0.214)
    for (const line of paths) pave(k, line, 0.018, 'pavers:#b7a58d')
    yield
    for (const line of green) thicket(k, line, 0.7, 1.434, { size: 0.235, sprays: 58, rough: 0.068 })
  },
} satisfies Place
