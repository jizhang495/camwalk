import type { Vec2 } from '../../geo'
import {
  band,
  both,
  brick,
  cantSlopes,
  chimney,
  columnBay,
  cornerRoofs,
  cornice,
  doorBay,
  doorHole,
  eavesLine,
  gaps,
  lowEaves,
  lowRidge,
  lowWall,
  lowWindows,
  onWall,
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
  swagDoor,
  tallEaves,
  tallRidge,
  turnedRoof,
  upper,
  wall,
  weathered,
  type FloorName,
  type Side,
} from '../regional/memorialCourt'
import { ashbyDoors as doors, ashbyPassage, linkEnd, linkFront, linkRidge } from '../regional/memorialPlan'
import type { BuildingDetail } from './types'

// Memorial Court, west range between the great court and Ashby Court, with the low
// wings at both ends, Sir Giles Gilbert Scott, 1922 to 1934. Grade II*, list entry
// 1115639. The north front with its door bays and passage is the mirror image of the north
// range, seen on 27 August 2018, and the west end that of its west end on 24 October 2012.
// The canted corner follows a view of 7 September 2013. The west link and the south-west
// corner of the three storeys follow John Sutton's view of 20 October 2016. The windows of
// the south front and of the pavilion towards Thirkill Court are estimates.
// https://www.geograph.org.uk/photo/5915686
// https://commons.wikimedia.org/wiki/File:Clare_College,_Cambridge_-_Lerner_Court.jpg
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_02.JPG
// https://www.geograph.org.uk/photo/5161899
// https://www.britishlistedbuildings.co.uk/101115639-clare-college-memorial-court-cambridge
const model: BuildingDetail = {
  id: 'w98523434',
  name: 'Memorial Court · Ashby Court Range',
  partOf: 'w139285980',
  view: [-561.5, -112.1, -549.5, -104.8, 4.6],
  wall: brick,
  eaves: tallEaves,
  roofRise: tallRidge - tallEaves,
  mass(k, site) {
    const p = site.points
    const edge = (i: number): [Vec2, Vec2] => [p[i], p[(i + 1) % p.length]]
    const storeys = ['ground', 'first', 'second'] as const
    const { x: passX, half, head } = ashbyPassage,
      way = { w: 2 * half, foot: -1, head: head + 0.02 }
    /** One floor of sashes. The course of upright bricks lies on the heads of the first. */
    const row = (floor: FloorName, at: number[], w?: number, columns?: number) =>
      sashes(k, floor, at, w, columns, floor === 'first' ? upper.tall : undefined)
    /** Three storeys with a stone cornice, open where a door or the passage goes through. */
    const tall = (
      o: Side,
      x0: number,
      x1: number,
      openings: { x: number; w: number; foot: number; head: number }[]
    ) => {
      wall(k, x0, x1, o.base, tallEaves, openings)
      for (const line of gaps(
        x0 - 0.12,
        x1 + 0.12,
        openings.map(({ x, w }) => ({ x, w: w > 3 ? 5.7 : w + 0.9 }))
      ))
        plinth(k, o.base, line)
      band(k, [x0 - 0.12, x1 + 0.12], 'tall')
      cornice(k, [x0 - 0.12, x1 + 0.12])
    }
    /** Plain stone frame at a mouth of the passage. */
    const mouth = (x: number) => {
      for (const s of both) {
        k.box(x + s * (half + 0.2), 1.05, 0, 0.4, 3.1, 0.34, stone)
        k.box(x + s * (half + 0.03), 1.05, 0.02, 0.1, 3.1, 0.36, weathered)
      }
      k.box(x, head + 0.25, 0, 2 * half + 0.8, 0.5, 0.34, stone)
      k.box(x, 3.09, 0.05, 2 * half + 1, 0.1, 0.44, weathered)
    }

    // North front towards the great court. Local x runs from east to west.
    onWall(k, site, p[15], p[17], (o) => {
      const at = (x: number) => p[15][0] - x,
        pass = at(passX),
        [j, i] = doors.map(at)
      tall(o, 0, o.w, [{ x: pass, ...way }, ...[i, j].map((x) => ({ x, w: 5.4, foot: 0.3, head: 2.97 }))])
      for (const x of [j, i]) doorBay(k, x, o.base, o.ground(x))
      mouth(pass)
      const ends = [4.1, 6.6],
        middle = [0, 1, 2, 3, 4, 5].map((n) => j + 4.15 + (n * (i - j - 8.3)) / 5)
      const outer = [...ends, ...ends.map((x) => o.w - x)]
      for (const floor of storeys) {
        row(floor, outer, 1.02, 3)
        row(floor, floor === 'ground' ? middle.filter((x) => Math.abs(x - pass) > 1.5) : middle)
      }
      quoin(k, 0, 0.95, 'left')
      quoin(k, o.w - 0.95, o.w, 'right')
    })
    // South front towards the garden of Ashby Court.
    onWall(k, site, p[4], p[5], (o) => {
      const at = (x: number) => x - p[4][0],
        pass = at(passX),
        stairs = doors.map(at)
      tall(o, 0, o.w, [{ x: pass, ...way }])
      mouth(pass)
      const bays = [-4, -3, -2, -1, 0, 1, 2, 3].map((n) => pass + 2.56 * n)
      for (const floor of storeys)
        row(floor, floor === 'ground' ? bays.filter((x) => Math.abs(x - pass) > 1.5) : bays)
      for (const x of stairs) stairWindow(k, x, 2.6, 5.35)
    })
    // Brick sides and a plastered ceiling between both mouths. Nobody has photographed the inside.
    const [far, near] = [-104.35, -96.35],
      mid = (far + near) / 2
    for (const s of both)
      k.box(passX + s * (half + 0.08), (head - 0.6) / 2, mid, 0.16, head + 0.6, near - far, brick)
    k.box(passX, head + 0.08, mid, 2 * half + 0.3, 0.1, near - far, '#d8d3c6')
    // The west end stands 2.4 m farther south, with narrow windows beside its quoin.
    onWall(k, site, [linkFront, p[3][1]], p[3], (o) => {
      tall(o, 0, o.w, [])
      for (const floor of storeys) row(floor, [0.5], 0.76, 3)
      quoin(k, 0.95, o.w, 'right')
    })
    onWall(k, site, p[3], p[4], (o) => {
      tall(o, 0, o.w, [])
      quoin(k, 0, 1.05, 'left')
    })
    // Narrow ends of the three storeys, each with a low link beside it.
    onWall(k, site, ...edge(14), (o) => {
      const start = o.w - 8.7
      lowWall(k, o, [1.6, 4], { to: start, frieze: 'stone' })
      tall(o, start, o.w, [])
      for (const floor of storeys)
        row(
          floor,
          [-2.5, 0, 2.5].map((d) => start + 4.35 + d)
        )
      quoin(k, start, start + 0.95, 'left')
      quoin(k, o.w - 0.95, o.w, 'right')
    })
    onWall(k, site, ...edge(17), (o) => {
      const stop = 10.7
      tall(o, 0, stop, [])
      for (const floor of storeys) row(floor, [3.5, 6.1, 8.6])
      quoin(k, 0, 0.95, 'left')
      quoin(k, stop - 0.95, stop, 'right')
      lowWall(k, o, [stop + 2.2], { from: stop })
    })
    // Backs of the three storeys above the low roofs.
    onWall(k, site, [-580, p[3][1]], [linkFront, p[3][1]], ({ w }) => {
      wall(k, 0, w, 5.6, tallEaves)
      cornice(k, [-0.1, w])
    })
    onWall(k, site, [-546.1, -96.1], [-537, -96.1], ({ w }) => {
      wall(k, 0, w, 5.6, tallEaves)
      cornice(k, [0, w + 0.1])
    })
    // East side of the low link, from the end that stands out in Thirkill Court to the corner.
    // The photograph of October 2016 shows all of it.
    onWall(k, site, [linkFront, linkEnd], [linkFront, p[3][1]], (o) => {
      const door = { x: o.w - 0.98, floor: 0.22, w: 0.92 },
        at = [2.48, 4.4, 6.28]
      wall(k, 0, o.w, o.base, lowEaves, [doorHole(door)])
      for (const line of gaps(-0.12, o.w, [{ x: door.x, w: 1.4 }])) plinth(k, o.base, line)
      band(k, [-0.12, o.w], 'thirkill')
      lowWindows(k, at, [...at, door.x], 1.02, 'thirkill')
      quoin(k, 0, 1.24, 'left', 1.06, 5.56, 0, 0.3)
      plainDoor(k, door, o.ground(door.x), undefined, 0.27)
      for (const x of [2.9, 6.7]) rooflight(k, x, 4.1, lowEaves, 8.9, 0.46, 1.05)
    })
    onWall(k, site, [-574.6, linkEnd], [linkFront, linkEnd], (o) => {
      lowWall(k, o, [], { frieze: 'thirkill' })
      quoin(k, o.w - 0.6, o.w, 'right', 1.06, 5.56)
    })

    // Canted corner of the great court with its door.
    onWall(k, site, ...edge(13), (o) => {
      const door = { x: o.w / 2, floor: 0.3 }
      wall(k, 0, o.w, o.base, lowEaves, [doorHole(door)])
      for (const line of gaps(0, o.w, [{ x: door.x, w: 2.5 }])) plinth(k, o.base, line)
      band(k, [0, o.w])
      swagDoor(k, door, o.ground(door.x))
      for (const s of both) slit(k, door.x + s * 1.75)
      sashes(k, 'first', [door.x - 1.75, door.x + 1.75], 1.05, 3, upper.stone)
    })
    // Pavilion towards the garden, then the walls of the re-entrant corner.
    onWall(k, site, ...edge(11), (o) => columnBay(k, o))
    for (const i of [5, 6, 7, 8, 9, 10, 12])
      onWall(k, site, ...edge(i), (o) => {
        const size = o.w > 4.4 ? 1.22 : 1.02
        lowWall(k, o, o.w < 2.4 ? [] : [o.w / 2], { frieze: 'stone', size })
      })

    // Roof of the three storeys. At the west end its ridge turns south above the projection.
    const bendW: Vec2 = [-575.9, -100.3],
      south: Vec2 = [-575.9, -97.8],
      east: Vec2 = [-541.3, -100.3]
    turnedRoof(
      k,
      [p[15], p[17], [-580.05, p[3][1]], p[3], p[4], [-537, -96]],
      [[bendW, east], [south, bendW], [south], [bendW, south], [east, bendW], [east]],
      tallEaves,
      tallRidge,
      4.3
    )
    onWall(k, site, [-580.05, p[3][1]], p[3], ({ w }) =>
      rooflight(k, w - 3.3, 4.2, tallEaves, tallRidge, 0.42, 0.9)
    )
    for (const x of [-575.3, -565, -553.6, -541.8]) chimney(k, x, -100.3, 0, tallRidge - 0.8, tallRidge + 1.8)

    // Low roofs round the south-west corner of the great court.
    const { west, southWest } = cornerRoofs()
    const [c0, c1, c2] = eavesLine([p[13], p[14], [-537, -96]])
    cantSlopes(k, edge(13), southWest, [c0, c1])
    const bend = southWest.ridge[1],
      stop: Vec2 = [bend[0], -96]
    slope(k, [c1, c2], [stop, bend], lowEaves, lowRidge, 4.6)
    const [w0, w1] = eavesLine([[west.wall[0][0], -96], southWest.valley[1]])
    slope(k, [w0, w1], [bend, stop], lowEaves, lowRidge, 4.6)
    ridgeTiles(k, [bend[0], lowRidge, bend[1]], [stop[0], lowRidge, stop[1]])
    rangeRoof(k, {
      ring: [p[8], [-541.3, p[8][1]], [-541.3, p[7][1]], p[7]],
      eaves: lowEaves,
      ridge: 9.1,
      hips: [0, 3.35],
    })
    rangeRoof(k, {
      ring: [[p[11][0], -81.5], p[11], p[12], [p[12][0], -81.5]],
      eaves: lowEaves,
      ridge: 8.9,
      hips: [3.05, 0],
    })
    chimney(k, -535.85, -79.5, Math.PI / 2, 8.2, 11.1)

    // The western link runs on into the roof of Thirkill Court.
    rangeRoof(k, {
      ring: [
        [linkFront, -89.2],
        [linkFront, -94.5],
        [-580.05, -94.5],
        [-580.05, -89.2],
      ],
      eaves: lowEaves,
      ridge: 8.9,
      hips: [0, 0],
      at: (linkFront - linkRidge) / (linkFront + 580.05),
    })
    return true
  },
}
export default model
