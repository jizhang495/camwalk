import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onEdge, wall, type Site } from '../regional/gwydirParts'
import {
  archedWindow,
  drain,
  front,
  glazed,
  inYard,
  letterBox,
  newSlate,
  north,
  outer,
  outside,
  plainDoor,
  plinth,
  ridgeLine,
  run,
  skylight,
  slates,
  white,
  windowAt,
  yardDoor,
  type Dormer,
} from '../regional/sturtonYardParts'
import { stair } from '../regional/sturtonYardPlan'
import type { BuildingDetail } from './types'

// North range of The Courtyard, west part: an outside stair with yellow
// nosings to a loft door under a small gable, then the ground-floor openings
// of one workshop. Seen in the letting brochures named in sturtonYardParts.ts.
const from = 6.78,
  to = 14.82
const loft: Dormer = {
  at: 7.45,
  half: 0.5,
  reach: 0.74,
  apex: 6.2,
  foot: 5.36,
  out: 0.55,
  tile: newSlate,
  boarded: 5.2,
}
const iron = '#191c1f',
  yellow = '#e8b91f'

function steps(k: Kit, s: Site) {
  const ground = outside(s, run('south', stair.south, stair.landing, stair.east), stair.east - 0.3)
  const n = 15,
    rise = (stair.top - ground) / n,
    going = (stair.east - stair.landing) / (n - 1)
  const deep = stair.south - stair.north,
    mid = (stair.north + stair.south) / 2
  // Landing, then the treads with their yellow edges.
  k.box((stair.west + stair.landing) / 2, stair.top - 0.05, mid, stair.landing - stair.west, 0.1, deep, iron)
  k.box(stair.landing - 0.03, stair.top + 0.004, mid, 0.08, 0.02, deep - 0.04, yellow)
  for (let i = 1; i < n; i++) {
    const y = stair.top - i * rise,
      u = stair.landing + (i - 0.5) * going
    k.box(u, y - 0.03, mid, going + 0.03, 0.06, deep, iron)
    k.box(u - going / 2 + 0.012, y + rise / 2, mid, 0.024, rise, deep - 0.03, iron)
    k.box(u + going / 2 - 0.012, y - 0.036, mid, 0.075, 0.085, deep - 0.04, yellow)
  }
  // Saw-toothed plate on the open side.
  const slope = Math.atan(rise / going),
    run_ = Math.hypot(stair.east - stair.landing, stair.top - ground)
  k.box(
    (stair.landing + stair.east) / 2,
    (stair.top + ground) / 2 - 0.2,
    stair.south - 0.02,
    run_ - 0.14,
    0.2,
    0.03,
    iron,
    0,
    0,
    -slope
  )
  // White brick store under the flight.
  const wallTop = (u: number) =>
    stair.top - 0.12 - ((Math.max(u, stair.landing) - stair.landing) * rise) / going - 0.12
  const under: [Vec2, Vec2] = [
    [stair.west, stair.south - 0.06],
    [stair.east - 0.5, stair.south - 0.06],
  ]
  wall(k, s, under[0], under[1], {
    tops: [
      [0, stair.top - 0.1],
      [stair.landing - stair.west, stair.top - 0.1],
      [under[1][0] - stair.west, Math.max(0.2, wallTop(under[1][0]))],
    ],
    bands: [
      [0.24, plinth],
      [99, white],
    ],
    phase: stair.west,
  })
  front(k, s, run('west', stair.west, stair.north, stair.south - 0.06), {
    eaves: stair.top - 0.1,
    items: [plainDoor(5.12, 5.84, 2, '#34424b')],
  })
  // Rails: posts and thin bars on the open side, one rail on the wall.
  const z = stair.south - 0.05
  const bar = (u: number, foot: number, high: number, r = 0.009) =>
    k.cyl(u, foot + high / 2, z, r, r, high, iron, 5)
  k.rod(stair.west + 0.05, stair.top + 1, z, stair.landing, stair.top + 1, z, 0.022, iron, 6)
  k.rod(
    stair.west + 0.05,
    stair.top + 1,
    stair.north + 0.08,
    stair.west + 0.05,
    stair.top + 1,
    z,
    0.022,
    iron,
    6
  )
  for (let i = 0; i <= 8; i++) bar(stair.west + 0.05 + i * 0.15, stair.top, 1, i % 4 ? 0.009 : 0.02)
  for (let i = 0; i < 6; i++)
    k.cyl(stair.west + 0.05, stair.top + 0.5, stair.north + 0.1 + i * 0.15, 0.009, 0.009, 1, iron, 5)
  k.rod(stair.landing, stair.top + 1, z, stair.east - 0.05, ground + rise + 0.95, z, 0.022, iron, 6)
  for (let i = 1; i < n; i++)
    bar(stair.landing + (i - 0.5) * going, stair.top - i * rise, 0.95 + rise / 2, i % 5 ? 0.009 : 0.02)
  k.rod(8, stair.top + 0.95, 5.12, stair.east + 0.1, ground + 1.05, 5.12, 0.02, iron, 6)
}

const model: BuildingDetail = {
  id: 'w37802812',
  name: 'The Courtyard, north range with the outside stair',
  partOf: 'w37802809',
  tenantUnverified: true,
  view: [1549.2, 256.2, 1543.7, 248.2, 2.9],
  mass(k, building) {
    inYard(k, building, (s) => {
      const yardSide = run('south', 5.05, from, to)
      front(
        k,
        s,
        yardSide,
        {
          eaves: north.eaves,
          rise: north.rise,
          dormers: [loft],
          items: [
            {
              from: 7.02,
              to: 7.88,
              low: stair.top + 0.02,
              top: 5.16,
              deep: 0.08,
              paint: (kit, o) => glazed(kit, o, 1),
            },
            archedWindow(10.18, 11.4, 1.16, 2.34, 3, 'frame'),
            yardDoor(11.73, 12.6, 2.04, { hinge: 1 }),
            windowAt(12.9, 14.12, 1.17, 2.4),
          ],
        },
        (x) => {
          const low = outside(s, yardSide, 14)
          drain(k, x(14.7), low, 4.62)
          letterBox(k, x(12.78), low + 0.95)
          k.box(x(12.05), 2.62, 0.05, 0.3, 0.08, 0.09, '#eceeed')
          k.rod(x(11.62), 2.4, 0.02, x(11.62), 4.6, 0.02, 0.012, '#d3d8d8', 4)
          for (const u of [10.65, 13.45]) skylight(k, x(u), 1.15, north)
        }
      )
      front(k, s, run('north', 0, from, to), { eaves: north.eaves, coats: [outer] })
      slates(k, s, yardSide, north, newSlate, { gaps: [loft] })
      slates(k, s, run('north', 0, from, to), north, newSlate)
      ridgeLine(k, [from, 2.5], [to, 2.5], north.eaves + north.rise * north.span, '#5b5f66')
      steps(k, s)
      // A floodlight over the loft door.
      onEdge(k, yardSide.p, yardSide.q, () => k.box(yardSide.x(7.45), 5.34, 0.1, 0.22, 0.09, 0.14, '#c9cdcc'))
    })
    return true
  },
}
export default model
