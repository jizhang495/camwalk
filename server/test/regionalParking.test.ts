import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import { terrainHeight, withinCity } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { openGround } from '../../client/src/three/regional/estatePlan'
import { parkedCar } from '../../client/src/three/regional/parking'
import { parkedCars, burleighStands, parkingGuards } from '../../client/src/three/regional/parkingPlan'
import { placeGuards, places, unraised } from '../../client/src/three/regional/places'
import { footWidth, localFootway, roadSection } from '../../client/src/three/regional/roadSection'
import { backAt, kerbAt } from '../../client/src/three/regional/sturtonEdges'
import {
  collisionRing,
  length,
  nearest,
  regionalFurniture,
  streetClear,
} from '../../client/src/three/streetPlan'

// Mapped outlines which cover a footway, with or without parked cars. The homes
// beside Langham Road are drawn too far north, so w172791799 stands on the south
// side. The corner houses w172791766 and w172788328 reach the carriageway of Gisborne
// Road. 2A Vinery Road, w134016453, and Vinery House, w132854414, reach the kerb,
// and so do corners of w579045606 and w580266526 on Manhattan Drive, and the older
// terrace w170463190 at the Coleridge Road end of Hobart Road. On Ross Street the
// corner building of Mill Road, w1093985822, is drawn up to the kerb.
// Albert House, w52528294, stands in the north footway of Young Street.
const onPavement = (way: string, side: number, x: number, z: number) =>
  (way === 'w4196885' && side > 0 && x > 2467 && x < 2480.5) ||
  (way === 'w4196884' && side > 0 && ((x > 2165.5 && x < 2172.5) || (x > 2252 && x < 2261))) ||
  (way === 'w775132614' && side < 0 && z > 757 && z < 784) ||
  // The street is drawn a little wider than the gap between its old houses.
  (way === 'w143954794' && z > 448 && z < 536) ||
  (way === 'w3994652' && side < 0 && ((x > 1063 && x < 1064) || (x > 1140 && x < 1141.2))) ||
  (way === 'w4196804' && side < 0 && x > 2040 && x < 2049) ||
  (way === 'w143755562' && side > 0 && z > 732.5 && z < 745.5) ||
  (way === 'w3987020' && side < 0 && x > 1456 && x < 1469) ||
  // The corner of w1040561424 is drawn in the bend of Seymour Street, 1.3 m from its middle.
  (way === 'w3959621' && side < 0 && x > 2602 && z > 810 && z < 815.3) ||
  // The mapped line of Cowper Road lies too far west at its south end, 3.6 m from w171768719.
  // The height survey has 11 m from house to house there, enough for the road and both pavements.
  (way === 'w3995583' && side > 0 && z > 1804.5 && z < 1818.6) ||
  // A planted bed before the west end of Doll's Close takes up the pavement of Willow Walk:
  // https://www.geograph.org.uk/photo/8226630 (26 December 2025)
  (way === 'w3986869' && side < 0 && x < 683)
// Old houses, gardens and street trees reach into the drawn footways of Hobart,
// Mawson and Glisson Roads and Norwich Street. On Sturton Street north of Sleaford Street the fronts of
// w134271460 and w50926432 do, and the garden walls of Oswald Terrace. The flats
// w1000934605 stand 1.1 m from the kerb of the Corrie Road loop. The map draws
// the fronts of 31 to 45 Suez Road up to 1 m too near the kerb. The same two homes on
// Manhattan Drive and three rows of St Matthew's Gardens stand in the footway.
// The poles of York Street stand on a footway which is 1.2 m wide on the map.
// So do the poles and lamps of Young Street, where the lecture theatre, the old
// school and the railings on the north side narrow the other footway.
// Geldart Street is drawn 1.4 m wider than it is, so the old wall at the Sturton Street
// corner and the vicarage w52116758 stand in its south footway.
// Somewhere across each of them there has to be room for a walker.
const narrowed = new Set([
  'w1014648362',
  'w4196808',
  'w1113762765',
  'w1113730546',
  'w4241932',
  'w3994652',
  'w884149320',
  'w143954794',
  'w3241020',
  'w4040799',
  'w3987020',
  'w54373347',
])
// The same holds for a few short lengths, each a circle on the map. On Hobart Road:
// w170463197, which faces that terrace, and the hedge at the closed junction with Suez Road.
// On Gisborne Road: the corner gardens of w172791766, w172788363 and w172788328. The height
// survey has those houses 3.5 m further from the road than the map.
const narrows: [x: number, z: number, reach: number][] = [
  [2043, 1097.4, 4.6],
  [2212, 1131.2, 2.2],
  [2166, 1484.3, 1.5],
  [2174.5, 1473.4, 1.5],
  [2241, 1398.2, 2],
  [2251.2, 1384.8, 2.5],
  // The block w133619931 on Seymour Street and the fronts from w430040834 to w430040887 on
  // Malta Road leave 0.9 m.
  [2457.2, 597.2, 5.4],
  [2150.5, 884.9, 5],
  [2147.7, 893.3, 5],
  // The end wall of w172664150 leaves 1 to 1.3 m beside Cowper Road.
  [2144.2, 1585.4, 2.3],
  // Petworth Street begins in the middle of Sturton Street, beside a parked car.
  [1493.7, -267.2, 0.6],
  // The three canted bays of Bill Briggs Court leave about a metre of the pavement on Ross Street.
  [2108.7, 491.3, 2.2],
  [2114.8, 476.1, 2.4],
  [2122.2, 457.5, 2.2],
  // The low addition of 84 Hemingford Road leaves a metre of the pavement on Romsey Road.
  [2202.9, 506.1, 5],
]
const narrowedAt = (x: number, z: number) => narrows.some(([u, v, r]) => Math.hypot(x - u, z - v) < r)

// York Terrace, York Street and Ross Street run beside the mapped line. Measure their footways,
// lanes and cars from the kerbs that they are drawn with.
const ownKerbs = new Map(
  [...places.values()].flatMap(({ kerbs = {}, onto = 0 }) =>
    Object.entries(kerbs).map(([id, edges]) => [id, { edges, onto }] as const)
  )
)
/** Metres from the start of a way to one of its points. */
const station = (points: Vec2[], i: number) =>
  points.slice(1, i + 1).reduce((sum, p, j) => sum + length(points[j], p), 0)

test('The parked rows keep both footways, through lanes and the Burleigh aisle open', () => {
  for (const obstacle of parkingGuards) {
    assert.ok(regionalFurniture.includes(obstacle))
    assert.equal(streetClear(...obstacle.centre), false)
  }
  for (const id of new Set(parkedCars.map((car) => car.way))) {
    const road = region.roads.find((f) => f.id === id)!
    const edges = ownKerbs.get(id)?.edges
    for (let i = 0; i < road.points.length - 1; i++) {
      const { d, point, half } = roadSection(road, i)
      const start = station(road.points, i)
      for (let j = 0; j < d; j += 0.25)
        for (const side of [-1, 0, 1] as const) {
          // Without a raised pavement people walk on the lane, and cars stand in bays beside it.
          if (side && unraised.has(id)) continue
          const edge = side ? edges?.[side] : undefined
          const kerb = edge ? kerbAt(edge, start + j) : half
          const foot = edge ? backAt(edge, start + j) - kerb : footWidth(road)
          // Along a wall there can be a kerb and no pavement.
          if (foot < 0.3) continue
          const [x, , z] = point(j / d, side * (kerb + foot / 2), 0)
          if (onPavement(id, side, x, z) && !streetClear(x, z, 0.46, true)) continue
          const room = side ? 0.46 : 0.77
          // A street can run on past the edge of the map, where nobody walks.
          if (!withinCity(x, z, room)) continue
          // Step round a pillar box by the wall or a signal post by the kerb.
          // A footway behind a verge can narrow to the kerb at a house on the corner.
          const offsets = [0.5, 0.42, 0.67].map((t) => foot * t)
          if (foot > 2) offsets.push(localFootway / 2)
          const across =
            side && (narrowed.has(id) || narrowedAt(x, z))
              ? // On the pavement, and not through a gap in what stands behind it.
                Array.from({ length: 29 }, (_, n) => 0.05 * (n + 1)).filter((off) => off + 0.33 < foot + 0.03)
              : []
          const open = (from: number[], r: number) =>
            from.some((off) => {
              const [u, , v] = point(j / d, off, 0)
              return streetClear(u, v, r)
            })
          const beside = (offs: number[]) => offs.map((off) => side * (kerb + off))
          let free = open(beside(offsets), room) || open(beside(across), 0.33)
          if (!side && edges) {
            const [left, right] = ([-1, 1] as const).map((e) => kerbAt(edges[e], start + j) - room)
            free = open(
              Array.from({ length: Math.ceil((left + right) / 0.1) }, (_, n) => 0.1 * n - left),
              room
            )
          }
          assert.ok(free, [id, i, j, side, x, z].join())
        }
    }
  }
  const aisle = region.roads.find((f) => f.id === 'w134757107')!
  for (const rack of burleighStands)
    for (const p of rack.points) assert.ok(nearest(...p, aisle.points[0], aisle.points[1]) > 2.04 ** 2)
})

test('No parked car stands in a building or in a place of its own', () => {
  const ring = (points: Vec2[]) => ({
    points,
    west: Math.min(...points.map((p) => p[0])),
    east: Math.max(...points.map((p) => p[0])),
    north: Math.min(...points.map((p) => p[1])),
    south: Math.max(...points.map((p) => p[1])),
  })
  // Where a mapped outline is wrong, or the ground under a building is open, the walls count.
  const solid = [
    ...region.buildings.flatMap((f) =>
      (openGround.get(f)?.solid ?? [collisionRing(f)]).map((points) => ({ id: f.id, ...ring(points) }))
    ),
    ...placeGuards.map((f) => ({ id: f.id, ...ring(f.points) })),
  ]
  const within = ([x, z]: Vec2, points: Vec2[]) =>
    points.reduce((odd, [a, b], i) => {
      const [c, d] = points[(i + 1) % points.length]
      return b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a ? !odd : odd
    }, false)
  const crosses = (a: Vec2, b: Vec2, c: Vec2, d: Vec2) => {
    const turn = (p: Vec2, q: Vec2, r: Vec2) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    return turn(a, b, c) * turn(a, b, d) < 0 && turn(c, d, a) * turn(c, d, b) < 0
  }
  for (const { way, centre, yaw, scale } of parkedCars) {
    const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
    const car = ring(
      [
        [-0.88, -2.2],
        [0.88, -2.2],
        [0.88, 2.2],
        [-0.88, 2.2],
      ].map(([u, v]): Vec2 => [centre[0] + c * u + s * v * scale, centre[1] - s * u + c * v * scale])
    )
    for (const f of solid) {
      if (f.west > car.east || f.east < car.west || f.north > car.south || f.south < car.north) continue
      const free =
        !car.points.some((p) => within(p, f.points)) &&
        !f.points.some((p) => within(p, car.points)) &&
        !car.points.some((p, i) =>
          f.points.some((q, j) => crosses(p, car.points[(i + 1) % 4], q, f.points[(j + 1) % f.points.length]))
        )
      assert.ok(free, `a car on ${way} at ${centre.map((n) => n.toFixed(1))} stands in ${f.id}`)
    }
  }
})

test('All four tyres sit on the grade and the static car shell stays inside its kerb', () => {
  for (const car of parkedCars) {
    const k = new Kit()
    const {
      centre: [x, z],
      yaw,
      scale,
    } = car
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    const road = region.roads.find((f) => f.id === car.way)!
    const { half } = roadSection(road, car.segment)
    const [p, q] = [road.points[car.segment], road.points[car.segment + 1]],
      own = ownKerbs.get(car.way)
    /** Whether a point lies between the kerbs, or no further over them than the marks of a bay. */
    const inKerbs = (X: number, Z: number) => {
      if (unraised.has(car.way)) return true
      if (!own) return nearest(X, Z, p, q) < (half + 0.025) ** 2
      const d = length(p, q),
        [dx, dz] = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
      const s = station(road.points, car.segment) + (X - p[0]) * dx + (Z - p[1]) * dz,
        r = (Z - p[1]) * dx - (X - p[0]) * dz
      return Math.abs(r) < kerbAt(own.edges[r < 0 ? -1 : 1], s) + own.onto + 0.025
    }
    const contacts = new Set<number>()
    let n = 0
    k.at = (u, y, v, turn, draw) => {
      assert.deepEqual([u, v, turn], [x, z, yaw])
      draw()
    }
    const corner = new Vector3()
    k.stamp = ({ attributes: { position } }, place) => {
      for (let i = 0; i < position.count; i++) {
        const [u, y, v] = corner.fromBufferAttribute(position, i).applyMatrix4(place).toArray()
        n++
        const X = x + c * u + s * v,
          Z = z - s * u + c * v
        assert.ok(Number.isFinite(X + y + Z))
        assert.ok(inKerbs(X, Z), car.way)
        assert.ok(Math.abs(v) < 2.205 * scale)
        const clearance = y - terrainHeight(X, Z) + 0.009
        assert.ok(clearance > -0.01 && clearance < 1.61)
        if (clearance < 0.01) contacts.add(Math.sign(u) + Math.sign(v) * 10)
      }
    }
    parkedCar(k, car)
    assert.equal(contacts.size, 4)
    assert.ok(n > 500 && n / 3 < 920)
  }
})
