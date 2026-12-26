import type { Vec2 } from '../../geo'
import {
  band,
  both,
  brick,
  cantSlopes,
  cap,
  chimney,
  columnBay,
  cornerRoofs,
  doorHole,
  eavesLine,
  gaps,
  lowEaves,
  lowRidge,
  lowWall,
  lowWindows,
  onWall,
  pair,
  plinth,
  quoin,
  rangeRoof,
  ridgeTiles,
  rooflight,
  slit,
  slope,
  stairWindow,
  stone,
  swagDoor,
  upper,
  wall,
  weathered,
} from '../regional/memorialCourt'
import type { BuildingDetail } from './types'

// Memorial Court, south-east corner and the south range between the court and the
// garden, Sir Giles Gilbert Scott, 1922 to 1924. Grade II*, list entry 1115639. The court
// side with its canted corner follows views of 7 September 2013, the columns of the
// pavilion a view of the same day. The garden side is the mirror image of the outer side
// of the north range, seen from Burrell's Walk on 12 January 2014. The windows of the
// re-entrant corner and the figure in the carved disc are estimates.
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_02.JPG
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_04.JPG
// https://www.geograph.org.uk/photo/3922438
// https://www.britishlistedbuildings.co.uk/101115639-clare-college-memorial-court-cambridge
const model: BuildingDetail = {
  id: 'w139285981',
  name: 'Memorial Court · South Range',
  partOf: 'w139285980',
  view: [-511, -98.5, -517.1, -86, 3.6],
  wall: brick,
  eaves: lowEaves,
  roofRise: lowRidge - lowEaves,
  mass(k, site) {
    const p = site.points
    const edge = (i: number): [Vec2, Vec2] => [p[i], p[(i + 1) % p.length]]
    // North side towards the court, with a door in the middle.
    onWall(k, site, ...edge(8), (o) => {
      const door = { x: o.w / 2, floor: 0.3 },
        at = [1.3, 3.9, 6.5, 9.1, 11.7, 14.3]
      wall(k, 0, o.w, o.base, lowEaves, [doorHole(door)])
      for (const line of gaps(0, o.w, [{ x: door.x, w: 2.5 }])) plinth(k, o.base, line)
      band(k, [0, o.w], 'low')
      for (const s of both) {
        slit(k, door.x + s * 1.6, 2.1)
        lowWindows(
          k,
          at.slice(1).map((d) => door.x + s * d),
          at.map((d) => door.x + s * d)
        )
        // Straight joints, where the walls of the staircase meet the front.
        k.box(door.x + s * 10.4, 3.3, 0.002, 0.03, 4.4, 0.01, 'stock:#9ea4ac')
      }
      swagDoor(k, door, o.ground(door.x))
    })
    // Canted corner with the second door of the court.
    onWall(k, site, ...edge(7), (o) => {
      const door = { x: o.w / 2, floor: 0.3 }
      wall(k, 0, o.w, o.base, lowEaves, [doorHole(door)])
      for (const line of gaps(0, o.w, [{ x: door.x, w: 2.5 }])) plinth(k, o.base, line)
      band(k, [0, o.w])
      swagDoor(k, door, o.ground(door.x))
      // Carved disc over the door.
      const disc = (r: number, z: number, finish: string) =>
        k.cyl(door.x, 4.62, z, r, r, 0.08, finish, 28, Math.PI / 2)
      disc(0.58, 0.02, stone)
      disc(0.5, 0.05, weathered)
      disc(0.42, 0.06, cap)
      k.ball(door.x, 4.62, 0.1, 0.17, 0.2, 0.07, stone)
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5
        k.ball(door.x + 0.3 * Math.sin(a), 4.62 + 0.3 * Math.cos(a), 0.1, 0.075, 0.075, 0.05, stone)
      }
      for (const s of both)
        for (const floor of ['ground', 'first'] as const)
          pair(k, door.x + s * 2.1, floor, 1.2, floor === 'first' ? upper.stone : undefined)
    })
    // Garden side with the tall window of the staircase opposite the door.
    onWall(k, site, ...edge(10), (o) => {
      const x = o.w / 2,
        at = [4.9, 7.5, 10.1, 13.4]
      lowWall(
        k,
        o,
        both.flatMap((s) => at.map((d) => x + s * d))
      )
      for (const s of both) lowWindows(k, [x + s * 2.4], [x + s * 2.4], 0.92)
      stairWindow(k, x, 2.4, 5.25)
      for (const d of [-12, -8.7, -5.4, 5.4, 8.7, 12]) rooflight(k, x + d, 4, lowEaves, lowRidge, 0.42)
    })
    for (const i of [1, 5]) onWall(k, site, ...edge(i), (o) => columnBay(k, o))
    for (const i of [0, 2, 3, 4, 6])
      onWall(k, site, ...edge(i), (o) => {
        // Most of the last wall stands inside the east range.
        if (i === 6) return lowWall(k, o, [], { frieze: 'stone', to: 2.2 })
        lowWall(k, o, [o.w / 2], { frieze: 'stone', size: i ? 1.22 : 1.05 })
        if (i === 2) quoin(k, 0, 0.9, 'left')
        if (i === 4) quoin(k, o.w - 0.9, o.w, 'right')
      })

    // The short diagonal ridge joins the ridge of the east range to that of this one.
    const { south, southEast, southWest } = cornerRoofs()
    const [n0, n1, n2] = eavesLine([p[7], p[8], p[9]])
    cantSlopes(k, edge(7), southEast, [n0, n1])
    const [west, east] = [southWest.ridge[0], southEast.ridge[1]]
    slope(k, [n1, n2], [west, east], lowEaves, lowRidge, 4)
    const [s0, s1] = eavesLine([southWest.valley[0], southEast.valley[1]])
    slope(k, [s0, s1], [east, west], lowEaves, lowRidge, 4)
    ridgeTiles(k, [west[0], lowRidge, west[1]], [east[0], lowRidge, east[1]])
    // Pavilions on both sides of the re-entrant corner, hipped above their columns.
    rangeRoof(k, {
      ring: [[p[1][0], -83.5], p[1], p[2], [p[2][0], -83.5]],
      eaves: lowEaves,
      ridge: 9.55,
      hips: [3.85, 0],
    })
    rangeRoof(k, {
      ring: [[-492.35, p[5][1]], p[5], p[6], [-492.35, p[6][1]]],
      eaves: lowEaves,
      ridge: 8.97,
      hips: [3.15, 0],
    })
    for (const x of [-523.6, -510.4]) {
      const [[x0, z0], [x1, z1]] = south.ridge
      chimney(k, x, z0 + ((x - x0) / (x1 - x0)) * (z1 - z0), 0, lowRidge - 0.8, lowRidge + 1.9)
    }
    chimney(k, -496.65, -79.5, Math.PI / 2, 8.8, 11.6)
    return true
  },
}
export default model
