import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { roofs, sashes } from '../regional/ainsworthParts'
import {
  door,
  eavesBoard,
  lintel,
  onFront,
  opening,
  pipe,
  ridge,
  stack,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 28 Ainsworth Street, once the Bee Hive, a beerhouse with a bakery: two floors under a
// slate roof hipped at both ends, with its long side to Stone Street.
// History: https://pubwiki.co.uk/Cambridgeshire/Cambridge/Beehive.shtml
// No photograph was found. Walls and roof follow the map and the 2019 survey, openings and
// paint are estimates after the terraces of the two streets.
const brick = coat('gault:#a18e6a'),
  slates = coat('slate:#66686d')
const bands: Bands = [[99, brick]]
const stone = '#e0dbcd',
  white = '#eeebe2',
  iron = '#232427'
const eaves = 5.7,
  top = 7,
  over = 0.2
const look = { frame: white, lights: 2, stone }
const low = (x: number, w = 1.1) => opening(x, w, 0.95, 2.6, 0.12),
  high = (x: number, w = 1) => opening(x, w, 3.75, 5.2, 0.12)

function walls(k: Kit, s: Site) {
  const [east, , north, west] = s.ring
  // Stone Street, from the yard end on the left to the corner on the right.
  const side = opening(5.2, 0.95, s.grade(5.2, 0.3) + 0.14, 2.6, 0.14)
  const lights = [low(2), low(8.4), low(11.5), ...[2, 5.2, 8.4, 11.5].map((x) => high(x))]
  wall(k, s, [0, 0], north, { tops: eaves, bands, ops: [side, ...lights] }, () => {
    sashes(k, lights, look)
    door(k, side, { paint: '#4b5a45', frame: white, over: 0.36 })
    lintel(k, side, stone)
    pipe(k, 6.8, s.foot([0, 0], north) + 0.1, eaves - 0.2, 0.07, iron)
  })
  // Ainsworth Street: the door by the corner and the wide window of the old bar.
  const way = opening(1.2, 1, s.grade(north[0], -1.2) + 0.14, 2.6, 0.14)
  const bar = opening(3.65, 1.75, 0.95, 2.6, 0.12),
    beds = [high(1.3), high(4.2)]
  wall(k, s, north, west, { tops: eaves, bands, ops: [way, bar, ...beds], phase: 14 }, (w) => {
    sashes(k, beds, look)
    sashes(k, [bar], { ...look, lights: 3 })
    door(k, way, { paint: '#4b5a45', frame: white, over: 0.36 })
    lintel(k, way, stone)
    pipe(k, w - 0.12, s.foot(north, west) + 0.1, eaves - 0.2, 0.07, iron)
  })
  const yard = [high(10.4, 0.9)]
  wall(k, s, west, east, { tops: eaves, bands, ops: yard, phase: 22 }, () => sashes(k, yard, look))
  wall(k, s, east, [0, 0], { tops: eaves, bands, phase: 36 })
}
function roof(k: Kit, s: Site) {
  const [east, , north, west] = s.ring
  const y = eaves - 0.1
  const ring: Vec2[] = [[0, 0], north, west, east]
  const [A, B, C, D] = ring.map(([x, z]): Point => [x + (x > 5 ? over : -over), y, z + (z > -3 ? over : -over)])
  const right: Point = [10.55, top, -2.8],
    left: Point = [2.85, top, -2.8]
  roofs(k, s, [[A, B, right, left], [B, C, right], [C, D, left, right], [D, A, left]], slates, eaves) // prettier-ignore
  ridge(k, left, right, '#54565a')
  for (const [p, q] of [
    [A, left],
    [D, left],
    [B, right],
    [C, right],
  ])
    ridge(k, p, q, '#54565a', 0.07)
  for (let i = 0; i < 4; i++)
    eavesBoard(k, ring[i], ring[(i + 1) % 4], eaves, { trim: '#d9d5c9', gutter: iron, out: over, drop: 0.1, ends: [over, over] }) // prettier-ignore
  stack(k, { x: 7, z: -2.8, long: 1, low: 6.3, top: 8.1, pots: 3, brick, across: true })
}

const model: BuildingDetail = {
  id: 'w37655515',
  name: '28 Ainsworth Street',
  aliases: ['Former Bee Hive'],
  view: [1687.6, 106.4, 1693.6, 112.2, 3],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      walls(k, s)
      roof(k, s)
    })
    return true
  },
}
export default model
