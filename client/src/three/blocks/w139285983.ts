import type { Vec2 } from '../../geo'
import type { P3 } from '../regional/placeParts'
import {
  band,
  both,
  brick,
  chimney,
  cornice,
  doorHole,
  eavesLine,
  gaps,
  lead,
  lowEaves,
  lowWall,
  lowWindows,
  onWall,
  pair,
  plainDoor,
  plinth,
  quoin,
  rangeRoof,
  ridgeTiles,
  rooflight,
  sashes,
  slit,
  slope,
  stairWindow,
  stone,
  tallEaves,
  tallRidge,
  turnedRoof,
  upper,
  wall,
  type FloorName,
  type Side,
} from '../regional/memorialCourt'
import { linkEnd, linkFront, linkRidge, southEnd, southFront } from '../regional/memorialPlan'
import type { BuildingDetail } from './types'

// Thirkill Court, Sir Giles Gilbert Scott, 1953 to 1955, in memory of the members of
// Clare College who died in the Second World War. The west range with the dated door
// follows John Sutton's view of 20 October 2016 and the 1 m survey. The part south of the
// door is the mirror image of the one north of it, which that view shows. No photograph
// of the south range was found. Its two northern doors are mapped, its heights and stacks
// surveyed, and its bays repeat those of the court. The outer sides are estimates too.
// https://www.geograph.org.uk/photo/5161899
const model: BuildingDetail = {
  id: 'w139285983',
  name: 'Thirkill Court',
  aliases: ['Clare College Thirkill Court'],
  partOf: 'w139285980',
  view: [-556.5, -77.5, -574.6, -80.9, 4],
  wall: brick,
  eaves: tallEaves,
  roofRise: tallRidge - tallEaves,
  mass(k, site) {
    const p = site.points
    const edge = (i: number): [Vec2, Vec2] => [p[i], p[(i + 1) % p.length]]
    const three = ['ground', 'first', 'second'] as const
    const row = (floor: FloorName, at: number[]) =>
      sashes(k, floor, at, undefined, undefined, floor === 'first' ? upper.tall : undefined)
    const tall = (o: Side, x0: number, x1: number, doors: { x: number; floor: number; w: number }[] = []) => {
      wall(k, x0, x1, o.base, tallEaves, doors.map(doorHole))
      for (const line of gaps(
        x0 - 0.12,
        x1 + 0.12,
        doors.map((d) => ({ x: d.x, w: d.w + 0.84 }))
      ))
        plinth(k, o.base, line)
      band(k, [x0 - 0.12, x1 + 0.12], 'tall')
      cornice(k, [x0 - 0.12, x1 + 0.12])
    }

    // Door of the memorial in its recess, below the stone strip for the inscription.
    onWall(k, site, [-574.45, southEnd], [-574.55, linkEnd], (o) => {
      const door = { x: 3.9, floor: 0.22, w: 1.25 }
      wall(k, 0, o.w, o.base, lowEaves, [doorHole(door)])
      for (const line of gaps(0, o.w, [{ x: door.x, w: 2.1 }])) plinth(k, o.base, line)
      band(k, [0, o.w], 'thirkill')
      k.box(door.x, 3.84, 0, 5, 0.29, 0.3, stone)
      plainDoor(k, door, o.ground(door.x), '1939-1945')
      sashes(k, 'first', [door.x], 1.16, 4, upper.thirkill)
      for (const s of both) {
        pair(k, door.x + s * 2.55, 'ground', 1.24, { sill: 1.45, h: 1.42 })
        pair(k, door.x + s * 2.55, 'first', 1.24, upper.thirkill)
      }
      for (const x of [-2.5, -0.1, 2.3]) rooflight(k, door.x + x, 3.5, lowEaves, 8.9, 0.5, 1.05)
    })
    onWall(k, site, ...edge(13), (o) => {
      const at = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => 1.5 + (n * (o.w - 3)) / 7)
      lowWall(k, o, at, { ends: [0, 1], frieze: 'thirkill' })
    })
    for (const i of [0, 8])
      onWall(k, site, ...edge(i), (o) => lowWall(k, o, o.w > 2.6 ? [o.w / 2] : [], { frieze: 'thirkill' }))
    // The part south of the door mirrors the photographed one north of it.
    onWall(k, site, [-572.7, -64.4], [southFront, southEnd], (o) => {
      const at = [2.48, 4.4, 6.28, 8.2, 10.1].map((d) => o.w - d)
      lowWall(k, o, at, { ends: [0, 1], size: 1.02, frieze: 'thirkill' })
      for (const x of [2.9, 6.6]) rooflight(k, o.w - x, 5.1, lowEaves, 8.9, 0.4, 1.05)
    })
    onWall(k, site, [southFront, southEnd], [-574.45, southEnd], (o) => {
      lowWall(k, o, [], { frieze: 'thirkill' })
      quoin(k, 0, 0.6, 'left')
    })
    onWall(k, site, [-579.9, -89.2], p[13], (o) => lowWall(k, o, [], { frieze: 'thirkill' }))

    // North side of the south range, with the two mapped doors.
    onWall(k, site, ...edge(6), (o) => {
      const at = (x: number) => p[6][0] - x,
        doors = [-546.1, -565.7].map((x) => ({ x: at(x), floor: 0.22, w: 1.4 }))
      tall(o, 0, o.w, doors)
      for (const d of doors) {
        plainDoor(k, d, o.ground(d.x))
        for (const s of both) slit(k, d.x + s * 1.5)
        row('first', [d.x])
        sashes(k, 'second', [d.x])
      }
      const step = (doors[1].x - doors[0].x) / 7.6
      const bays = [2.0, 4.6, ...[1.3, 2.3, 3.3, 4.3, 5.3, 6.3].map((n) => doors[0].x + n * step), o.w - 2.1]
      for (const floor of three) row(floor, bays)
      quoin(k, 0, 0.95, 'left')
    })
    // South side towards the garden. Three storeys, then the low end of the court.
    onWall(k, site, ...edge(2), (o) => {
      const at = (x: number) => x - p[2][0],
        stop = at(-538.85),
        stairs = [-565.7, -546.1].map(at)
      tall(o, 0, stop)
      const step = (stairs[1] - stairs[0]) / 8
      const bays = [-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 9, 10]
        .map((n) => stairs[0] + n * step)
        .filter((x) => x > 1 && x < stop - 1)
      for (const floor of three) row(floor, bays)
      for (const x of stairs) {
        stairWindow(k, x, 2.6, 5.35)
        sashes(k, 'second', [x])
      }
      quoin(k, 0, 0.95, 'left')
      quoin(k, stop - 0.95, stop, 'right')
      lowWall(k, o, [stop + 1.7, o.w - 1.7], { from: stop, ends: [0, 1], frieze: 'thirkill' })
    })
    onWall(k, site, ...edge(1), (o) => {
      const stop = 4.5
      lowWall(k, o, [2.3], { to: stop, frieze: 'thirkill' })
      tall(o, stop, o.w)
      for (const floor of three)
        row(
          floor,
          [-3.3, -1.1, 1.1, 3.3].map((d) => (stop + o.w) / 2 + d)
        )
      quoin(k, stop, stop + 0.95, 'left')
      quoin(k, o.w - 0.95, o.w, 'right')
    })
    onWall(k, site, ...edge(7), (o) => {
      tall(o, 0, o.w)
    })
    onWall(k, site, ...edge(3), (o) =>
      lowWall(k, o, [1.7, 4.7, 7.7, 10.7], { ends: [1, 1], frieze: 'thirkill' })
    )
    onWall(k, site, ...edge(4), (o) => lowWall(k, o, [1.6, 4.5], { ends: [1, 1], frieze: 'thirkill' }))
    onWall(k, site, ...edge(5), (o) => lowWall(k, o, [2.4], { ends: [1, 0], frieze: 'thirkill' }))
    // Ends of the three storeys above the low roofs.
    onWall(k, site, [-538.85, -54.9], [-538.85, -62.7], ({ w }) => {
      wall(k, 0, w, 5.6, tallEaves)
      cornice(k, [-0.1, w + 0.1])
    })
    onWall(k, site, p[8], [-578.2, -64.4], ({ w }) => {
      wall(k, 0, w, 5.6, tallEaves)
      cornice(k, [-0.1, w + 0.1])
      sashes(k, 'second', [2.2, 5.2])
    })

    // Roofs. The ridge of the long south range turns north above its west end.
    const high = ([x, z]: Vec2, y: number): P3 => [x, y, z]
    const bend: Vec2 = [-574.35, -58.55],
      spur: Vec2 = [-574.35, -60.55],
      far: Vec2 = [-542.75, -58.8]
    turnedRoof(
      k,
      [[-538.85, -62.7], p[7], p[8], [-578.2, -64.4], p[2], [-538.85, -54.95]],
      [[bend, far], [spur, bend], [spur], [bend, spur], [far, bend], [far]],
      tallEaves,
      12.5,
      3.9
    )
    // West range. Its ridge runs on behind both parts beside the door, whose longer slopes
    // end in small hips above the recess.
    const top = 8.9,
      line = -578.05,
      back: [Vec2, Vec2] = [
        [line, -72.3],
        [line, -89.2],
      ],
      hips: [Vec2, Vec2] = [
        [line, southEnd + 2.2],
        [line, linkEnd - 2.2],
      ],
      link: [Vec2, Vec2] = [
        [linkRidge, linkEnd - 2.2],
        [linkRidge, -89.2],
      ]
    const [w0, w1, w2] = eavesLine([p[13], p[0], [-572.95, p[0][1]]])
    slope(k, [w0, w1], [...back], lowEaves, top, 3.4)
    slope(k, [w1, w2], [back[0]], lowEaves, top, 3.5)
    const front = eavesLine([
      [southFront, -68.8],
      [southFront, southEnd],
      [-574.45, southEnd],
      [-574.55, linkEnd],
      [linkFront, linkEnd],
      [linkFront, -89.2],
    ])
    slope(k, [front[0], front[1]], [hips[0], back[0]], lowEaves, top, 5.1)
    slope(k, [front[1], front[2]], [hips[0]], lowEaves, top, 2.2)
    slope(k, [front[2], front[3]], [hips[1], hips[0]], lowEaves, top, 3.55)
    slope(k, [front[3], front[4]], [link[0], hips[1]], lowEaves, top, 2.2)
    slope(k, [front[4], front[5]], [link[1], link[0]], lowEaves, top, 4.1)
    ridgeTiles(k, high(back[0], top), high(back[1], top))
    ridgeTiles(k, high(front[1], lowEaves - 0.1), high(hips[0], top))
    ridgeTiles(k, high(front[4], lowEaves - 0.1), high(link[0], top))
    ridgeTiles(k, high(link[0], top), high(link[1], top))
    ridgeTiles(k, high(w1, lowEaves - 0.12), high(back[0], top))
    // Lead between both ridges, and brick at the end beside the roof of the link.
    const z = -89.2,
      foot = -580.05
    k.tri(high(hips[1], top), high(link[1], top), high(link[0], top), lead)
    k.tri(high(hips[1], top), high(back[1], top), high(link[1], top), lead)
    k.tri([p[13][0], lowEaves, z], [foot, lowEaves, z], [line, top, z], brick)
    k.tri([line, top, z], [foot, lowEaves, z], [linkRidge, top, z], brick)
    rangeRoof(k, {
      ring: [
        [-578.25, -72.6],
        [-578.25, -64],
        [-572.85, -64],
        [-572.85, -72.6],
      ],
      eaves: lowEaves,
      ridge: 8.6,
      hips: [0, 2.6],
    })
    // Low end of the south range, whose roof turns north round one corner.
    const low = eavesLine([[-539.4, p[3][1]], p[3], p[4], p[5], p[6], [-539.4, p[6][1]]]),
      turn: Vec2 = [-535.85, -58.87],
      north: Vec2 = [-535.85, -64.4],
      start: Vec2 = [-539.4, -58.87]
    slope(k, [low[0], low[1]], [turn, start], lowEaves, 8.8, 3.8)
    slope(k, [low[1], low[2]], [north, turn], lowEaves, 8.8, 3.1)
    slope(k, [low[2], low[3]], [north], lowEaves, 8.8, 3)
    slope(k, [low[3], low[4]], [turn, north], lowEaves, 8.8, 3)
    slope(k, [low[4], low[5]], [start, turn], lowEaves, 8.8, 3.8)
    ridgeTiles(k, high(start, 8.8), high(turn, 8.8))
    ridgeTiles(k, high(turn, 8.8), high(north, 8.8))
    ridgeTiles(k, high(low[1], lowEaves - 0.12), high(turn, 8.8))
    for (const c of [low[2], low[3]]) ridgeTiles(k, high(c, lowEaves - 0.12), high(north, 8.8))
    for (const x of [-571.5, -561, -550.5, -543.6]) chimney(k, x, -58.7, 0, 11.7, 14.2)
    chimney(k, -578.1, -78.8, Math.PI / 2, 8.1, 10.7)
    return true
  },
}
export default model
