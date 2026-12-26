import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { roofs, sashes } from '../regional/ainsworthParts'
import {
  door,
  eavesBoard,
  lintel,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  stack,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 26A Ainsworth Street, until the 1990s the Malt & Hops: three floors of brown brick on the
// corner of Stone Street, with the corner cut off for the door of the pub.
// History: https://capturingcambridge.org/sturton-town/26-ainsworth-street-the-malt-hops-inn
// No photograph of the present house was found. Floors, roof and cut corner follow the map
// and the 2019 survey. Openings, blocks and sashes are estimates after the terraces next to it.
const brick = coat('gault:#8c7a59'),
  slates = coat('slate:#63646a')
const bands: Bands = [[99, brick]]
const stone = '#ddd8ca',
  white = '#eeebe2',
  green = '#2f463d',
  iron = '#232427'
const eaves = 8.5,
  top = 10.1,
  middle = -3.19,
  rise = (top - eaves) / -middle
const over = 0.2
/** Height of the front slope over a point. */
const over0 = (z: number) => eaves - z * rise

const ground = (x: number, w = 1.12) => opening(x, w, 0.98, 2.72, 0.12),
  first = (x: number, w = 1.05) => opening(x, w, 3.95, 5.5, 0.12),
  second = (x: number, w = 1.05) => opening(x, w, 6.5, 7.82, 0.12)
const look = { frame: white, lights: 2, stone }

function doorway(k: Kit, o: Opening) {
  door(k, o, { paint: green, frame: white, over: 0.42 })
  lintel(k, o, stone, 0.24)
}

function fronts(k: Kit, s: Site) {
  const [, east, north, west, cut] = s.ring
  const bays = [1.75, 4.75, 7.8, 10.95]
  // Stone Street. The door stands in the second bay.
  const way = opening(bays[1], 1, s.grade(bays[1], 0.3) + 0.16, 2.72, 0.16)
  const low = [bays[0], bays[2], bays[3]].map((x) => ground(x))
  const high = bays.flatMap((x) => [first(x), second(x)])
  wall(k, s, [0, 0], east, { tops: eaves, bands, ops: [way, ...low, ...high] }, (w) => {
    sashes(k, [...low, ...high], look)
    doorway(k, way)
    for (const x of [0.12, w - 0.12]) pipe(k, x, s.foot([0, 0], east) + 0.1, eaves - 0.2, 0.07, iron)
  })
  // The cut corner with the old way in, one window over it.
  const wide = Math.hypot(...cut)
  const old = opening(wide / 2, 1.15, s.grade(-1, -0.6) + 0.16, 2.72, 0.16),
    over1 = first(wide / 2)
  wall(
    k,
    s,
    cut,
    [0, 0],
    {
      tops: [
        [0, over0(cut[1])],
        [wide, eaves],
      ],
      bands,
      ops: [old, over1],
      phase: 14,
    },
    () => {
      // prettier-ignore
      sashes(k, [over1], look)
      doorway(k, old)
    }
  )
  const span = Math.hypot(cut[0] - west[0], cut[1] - west[1])
  const x = 2.35
  const flank = [ground(x), first(x), second(x)]
  wall(
    k,
    s,
    west,
    cut,
    {
      tops: [
        [0, eaves],
        [west[1] * -1 + middle, top],
        [span, over0(cut[1])],
      ],
      bands,
      ops: flank,
      phase: 17,
    },
    () => sashes(k, flank, look)
  )
  const rear = [opening(1.9, 0.95, 3.95, 5.3, 0.12), opening(4, 0.8, 5.4, 6.6, 0.12)]
  wall(k, s, north, west, { tops: eaves, bands, ops: rear, phase: 24 }, () => sashes(k, rear, look))
  wall(k, s, east, north, { tops: eaves, bands, phase: 40 })
}
function roof(k: Kit, s: Site) {
  const [, east, north, west, cut] = s.ring
  const y = eaves - over * rise,
    tip = 0.06
  const A: Point = [0.12, y, over],
    B: Point = [east[0] + over, y, over],
    C: Point = [north[0] + over, y, north[1] - over],
    D: Point = [west[0] - tip, y, west[1] - over],
    E: Point = [cut[0] - tip, over0(cut[1]), cut[1]]
  const near: Point = [10.55, top, middle],
    far: Point = [west[0] - tip, top, middle]
  roofs(k, s, [[E, A, B, near, far], [B, C, near], [C, D, far, near]], slates, eaves) // prettier-ignore
  ridge(k, far, near, '#54565a')
  for (const p of [B, C]) ridge(k, p, near, '#54565a', 0.07)
  const board = { trim: '#d9d5c9', gutter: iron, out: over, drop: over * rise }
  eavesBoard(k, [0, 0], east, eaves, board)
  eavesBoard(k, east, north, eaves, { ...board, ends: [over, over] })
  eavesBoard(k, north, west, eaves, board)
  onEdge(
    k,
    west,
    cut,
    (w) =>
    verge(k, [[-over, y], [-west[1] + middle, top], [w, over0(cut[1])]], 0.03, '#d9d5c9', 0.14, 0.07) // prettier-ignore
  )
  onEdge(k, cut, [0, 0], (w) => verge(k, [[0, over0(cut[1])], [w, eaves]], 0.06, '#d9d5c9', 0.14, 0.12)) // prettier-ignore
  stack(k, { x: west[0] + 0.42, z: middle, long: 1.25, low: 9, top: 11.2, pots: 4, brick })
}

const model: BuildingDetail = {
  id: 'w37654923',
  name: '26A Ainsworth Street',
  aliases: ['Former Malt & Hops'],
  view: [1688.6, 108.3, 1695.2, 103.5, 4.4],
  mass(k, building) {
    onFront(k, building, 0, (s) => {
      fronts(k, s)
      roof(k, s)
    })
    return true
  },
}
export default model
