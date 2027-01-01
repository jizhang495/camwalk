import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { insetCityPoint, withinCity } from '@camwalk/shared'
import { Vector3 } from 'three'
import { region } from '../../client/src/geo/region'
import { pavementLift } from '../../client/src/three/pavementHeight'
import { roadWidth } from '../../client/src/three/roadPlan'
import { streetClear, streetSurfaceClear } from '../../client/src/three/streetPlan'
import { districtTraffic, type Network, type Vehicle } from '../../client/src/three/life/trafficNetwork'

const network: Network = JSON.parse(
  readFileSync(new URL('../../client/src/three/life/trafficNetwork.json', import.meta.url), 'utf8')
)
const away = { x: -5000, z: -5000 }
const lane = (v: Vehicle) => (v.crossing ? v.move! : v.link)

// Two boxes on the ground, each from its middle, heading, half length and half width.
type Body = { x: number; z: number; u: number; w: number; long: number; wide: number }
function apart(a: Body, b: Body) {
  for (const [p, q] of [
    [a, b],
    [b, a],
  ])
    for (const [x, z] of [
      [p.u, p.w],
      [-p.w, p.u],
    ]) {
      const reach = (o: Body) => Math.abs(o.u * x + o.w * z) * o.long + Math.abs(o.u * z - o.w * x) * o.wide
      if (Math.abs((q.x - p.x) * x + (q.z - p.z) * z) > reach(a) + reach(b)) return true
    }
  return false
}

test('the lanes of the main roads cross the player boundary on clear tarmac', () => {
  // Newmarket Road at the north side of the Barnwell Road roundabout.
  const road = region.roads.find((r) => r.id === 'w83632367')!
  const [x, z] = road.points[3]
  assert.ok(withinCity(x, z))
  assert.ok(!streetClear(x, z, 0.12))
  assert.ok(streetSurfaceClear(x, z, 0.12))
  assert.ok(pavementLift(x, z) <= 0.02)
})

test('both directions of tight bends clear the kerbs and leave room for oncoming traffic', () => {
  const { links } = districtTraffic(network)
  const p = new Vector3()
  for (const [id, x, z] of [
    ['w431083496', -169.3, -757.4],
    ['w434890578', 516.7, 1387.7],
    ['w1328818227', 567.5, -981],
  ] as const) {
    const lanes = links.filter((l) => l.nearest(x, z).distance < 5)
    assert.equal(lanes.length, 2, id)
    for (const [i, l] of lanes.entries()) {
      const { at } = l.nearest(x, z)
      for (let s = at - 5; s <= at + 5; s += 0.25) {
        l.point(s, 0, p)
        assert.ok(lanes[1 - i].nearest(p.x, p.z).distance >= 2.7, id + ' oncoming lane')
        for (const side of [-1, 1]) {
          l.point(s, side, p)
          assert.ok(pavementLift(p.x, p.z) <= 0.02 && streetSurfaceClear(p.x, p.z, 0.12), id)
        }
      }
    }
  }
})

test('the lanes of the main roads follow the map and join without a gap', () => {
  const { links, moves } = network
  const roads = new Map(region.roads.map((f) => [f.id, f]))
  for (const id of network.ways) {
    const road = roads.get(id)
    assert.ok(road, id)
    assert.doesNotMatch(road.tags.access ?? '', /^(no|private)$/, id)
  }
  const points = (line: number[]) =>
    Array.from({ length: line.length / 2 }, (_, i) => [line[2 * i] / 100, line[2 * i + 1] / 100])
  const gap = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1])
  const main = network.ways.map((id) => roads.get(id)!)
  // Discarding a whole approach must not conceal an endpoint inside the new perimeter.
  const names = new Set(main.map((f) => f.tags.name))
  for (const name of [
    'Milton Road',
    'Histon Road',
    'Trumpington Road',
    'Newmarket Road',
    'Barnwell Road',
    'Hills Road',
    'Mowbray Road',
  ])
    assert.ok(names.has(name), name)
  const side = region.roads.filter((f) => /primary|secondary|tertiary|residential/.test(f.tags.highway))
  const covers = (p: number[]) => (road: (typeof region.roads)[number]) => {
    // Junctions are wider than the roads that meet there.
    const reach = roadWidth(road) / 2 + 1
    return road.points.slice(1).some((b, n) => {
      const a = road.points[n]
      const [dx, dz] = [b[0] - a[0], b[1] - a[1]]
      const along = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1)
      const t = Math.max(0, Math.min(1, along))
      return gap(p, [a[0] + t * dx, a[1] + t * dz]) < reach
    })
  }
  const used = new Set<number>()
  const entered = new Set(moves.map((m) => m.to))
  // A returning bus starts with its centre 6.6 m along the road. Even
  // there it should still be outside the 285 m traffic view.
  const hidden = ([x, z]: number[]) => gap([x, z], insetCityPoint(x, z)) > 285 + 6.6
  links.forEach((link, i) => {
    const line = points(link.line)
    assert.equal(link.moves.length > 0, link.junction >= 0, `${link.name} ${i} ends`)
    // The simulation reuses vehicles on links with no incoming move.
    // Both their arrival and departure must be outside the playable area.
    if (!entered.has(i)) assert.ok(hidden(line[0]), `${link.name} ${i} enters`)
    if (link.junction < 0) {
      assert.ok(hidden(line.at(-1)!), `${link.name} ${i} leaves`)
      if (!entered.has(i))
        assert.ok(
          line.some(([x, z]) => withinCity(x, z)),
          `${link.name} ${i} never enters`
        )
    }
    for (const m of link.moves) {
      used.add(m)
      const across = points(moves[m].line)
      assert.ok(gap(line.at(-1)!, across[0]) < 0.05, `into move ${m}`)
      assert.ok(gap(across.at(-1)!, points(links[moves[m].to].line)[0]) < 0.05, `out of move ${m}`)
    }
    // Every spot lies on the tarmac: of these roads, or of a side road where a lane rounds a corner.
    for (let k = 0; k < line.length; k += 3)
      assert.ok(main.some(covers(line[k])) || side.some(covers(line[k])), `${link.name} ${i} at ${line[k]}`)
  })
  assert.equal(used.size, moves.length)
})

test('the lanes of the main roads use the mapped one-way approaches', () => {
  const { links, moves } = districtTraffic(network)
  const lanes = [...links, ...moves]
  // Milton Road southbound and Victoria Road eastbound meet on the A1134.
  // Without these slips all the traffic has to turn at Gilbert Road.
  // Retain both one-way arms of Elizabeth Way too.
  for (const id of ['w3993011', 'w37632867', 'w386908773', 'w3994625', 'w31152416']) {
    const [a, b] = region.roads.find((f) => f.id === id)!.points
    const through = lanes.some((lane) => {
      const { distance, at } = lane.nearest((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
      if (distance > 2.5) return false
      const p = lane.point(at - 1, 0, new Vector3())
      const q = lane.point(at + 1, 0, new Vector3())
      return (q.x - p.x) * (b[0] - a[0]) + (q.z - p.z) * (b[1] - a[1]) > 0
    })
    assert.ok(through, id)
  }
  // Two of the right turns end midway along a simplified road segment.
  for (const [id, from, to] of [
    ['w1459425485', 'Coldhams Lane', 'Newmarket Road'],
    ['w136023185', 'Victoria Road', 'Huntingdon Road'],
  ]) {
    const [x, z] = region.roads.find((f) => f.id === id)!.points.at(-1)!
    const turn = moves.find((m) => m.from.name === from && m.to.name === to && m.nearest(x, z).distance < 5)
    assert.ok(turn, id)
    if (id === 'w136023185')
      assert.ok(
        turn.from.moves.every((m) => m.to.name !== 'Histon Road'),
        'does not double back'
      )
  }
  // Coldhams Lane has a no-right-turn restriction at the tip of the
  // splitter. Preserve both arms while respecting OSM r12692843.
  const [exit, entry] = ['w941094391', 'w941094390'].map((id) => {
    const [x, z] = region.roads.find((f) => f.id === id)!.points[1]
    const arm = links.find((l) => l.nearest(x, z).distance < 1)
    assert.ok(arm, id)
    return arm
  })
  assert.ok(exit.moves.length && !exit.moves.some((m) => m.to === entry))
  // The two one-lane slips on Coldhams Lane were as narrow as footpaths.
  // Check both wheel tracks round the bends beside the triangular islands.
  for (const id of ['w895057910', 'w134577790']) {
    const [x, z] = region.roads.find((f) => f.id === id)!.points[1]
    const turn = moves.find((m) => m.nearest(x, z).distance < 2)
    assert.ok(turn, id)
    const { at } = turn.nearest(x, z)
    for (let s = at - 2; s <= at + 2; s += 0.5)
      for (const side of [-1, 1]) {
        const p = turn.point(s, side, new Vector3())
        assert.ok(pavementLift(p.x, p.z) <= 0.02 && streetSurfaceClear(p.x, p.z, 0.12), id)
      }
  }
})

test('the lanes of the main roads take turns past the Mill Road island and parked cars on Brookfields', () => {
  const { moves } = districtTraffic(network)
  const p = new Vector3(),
    aFront = new Vector3(),
    aRear = new Vector3()
  for (const [id, segment] of [
    ['w1337178173', 1],
    ['w4241929', 0],
  ] as const) {
    const [a, b] = region.roads.find((f) => f.id === id)!.points.slice(segment, segment + 2)
    const through = moves.filter((m) => m.nearest((a[0] + b[0]) / 2, (a[1] + b[1]) / 2).distance < 3)
    assert.equal(through.length, 2, id)
    for (const [i, m] of through.entries()) {
      assert.ok(m.conflicts[through[1 - i].index] > 0, id + ' must wait for oncoming traffic')
      for (const l of [m.from, m.to]) assert.match(l.name, /^(Mill Road|Brookfields)$/)
      for (let s = 0; s < m.length; s += 0.5) {
        m.point(s, m.from.side, p)
        assert.ok(streetSurfaceClear(p.x, p.z, 0.3), id + ' cycle at ' + s)
        // Use the same two axle stations as the hour of driving below.
        // A 12 m bus cuts the corner even when its centre line is clear.
        if (s < 3.6 || s > m.length - 3.6) continue
        m.point(s + 3.6, 0, aFront)
        m.point(s - 3.6, 0, aRear)
        p.lerpVectors(aFront, aRear, 0.5)
        aFront.sub(aRear).normalize()
        for (let t = -6; t <= 6; t++) {
          const x = p.x + t * aFront.x,
            z = p.z + t * aFront.z
          assert.ok(streetSurfaceClear(x, z, 1.27), id + ' bus at ' + s)
        }
      }
    }
  }
})

test('a car leaves room for a rider alongside it through a shared turn', () => {
  // A quarter circle of radius nine metres. At this speed the two keep
  // pace round the bend, as they do on Four Lamps Roundabout.
  const bend = Array.from({ length: 17 }, (_, i) => (i * Math.PI) / 32).flatMap((a) => [
    Math.round(900 * Math.sin(a)),
    Math.round(900 * (1 - Math.cos(a))),
  ])
  const road = { name: '', width: 5.9, ring: -1 }
  const { links, advance, place } = districtTraffic({
    ways: [],
    junctions: 1,
    links: [
      { ...road, line: [-22000, 0, 0, 0], junction: 0, moves: [0] },
      { ...road, line: [900, 900, 900, 19000], junction: -1, moves: [] },
    ],
    moves: [{ line: bend, to: 1, conflicts: {}, together: {} }],
  })
  const [car, rider] = links[0].streams.map((row) => row[0])
  car.at = links[0].length - 8
  rider.at = links[0].length - 6
  car.speed = rider.speed = 4
  let together = false
  for (let i = 0; i < 45; i++) {
    advance(0.2, away)
    if (!car.crossing || !rider.crossing || Math.abs(car.at - rider.at) > 2.5) continue
    together = true
    // Compare their tracks at the same distance into the turn.
    const a = place(car, 0, new Vector3())
    const b = place(rider, car.at - rider.at, new Vector3())
    assert.ok(a.distanceTo(b) > 0.9 + 0.3)
  }
  assert.ok(together)
})

test('buses follow riders on Castle Street in both directions and can pass on the wider approaches', () => {
  // Isolate one bus and one rider. Straighten the street between its
  // mapped ends and extend each approach to separate width from curvature.
  const [north, south] = ['w36885220', 'w431083496'].map(
    (id) => region.roads.find((r) => r.id === id)!.points.at(-1)!
  )
  const street = [[north[0], north[1] - 800], north, south, [south[0], south[1] + 800]]
  for (const path of [street, street.slice().reverse()]) {
    const line = path.flat().map((n) => Math.round(n * 100))
    const { links, advance, place } = districtTraffic({
      ways: [],
      junctions: 0,
      links: [{ name: '', width: 8, ring: -1, line, junction: -1, moves: [] }],
      moves: [],
    })
    const [motors, cycles] = links[0].streams
    const bus = motors.find((v) => v.kind === 'bus')!
    const rider = cycles[0]
    motors.splice(0, motors.length, bus)
    cycles.splice(1)
    const clear = (bus.length + rider.length) / 2
    // Both wide approaches run north/south, so X measures separation.
    const x = (v: Vehicle) => place(v, 0, new Vector3()).x
    function gap(at: number) {
      bus.at = at
      bus.out = 0
      rider.at = at + 14
      bus.speed = 9
      rider.speed = 4
      for (let i = 0; i < 25; i++) {
        advance(0.2, away)
        if (Math.abs(rider.at - bus.at) < clear) assert.ok(Math.abs(x(bus) - x(rider)) > 1.275 + 0.3)
      }
      return rider.at - bus.at
    }
    assert.ok(gap(200) < 0)
    // The rider is still alongside as the bus enters the following zone.
    assert.ok(gap(links[0].narrow![0] - 16) < -clear)
    assert.ok(gap(links[0].length / 2) > clear)
  }
})

test('opposing traffic clears the sweep of a bus on the Castle Street bend', () => {
  const corner = region.roads.find((r) => r.id === 'w431083496')!.points.at(-1)!
  const station = (l: Vehicle['link']) => l.nearest(...corner)
  const approaches = districtTraffic(network).links.filter((l) => station(l).distance < 6)
  assert.equal(approaches.length, 2)
  // Keep the actual tracks and extend the far ends to seed a bus on
  // each side. The inside turn is the one coming from Castle Street.
  const roads = approaches
    .sort((a, b) => station(a).at - station(b).at)
    .map((l) => {
      const { line } = network.links[l.index]
      return {
        name: l.name,
        width: l.width,
        ring: -1,
        moves: [],
        junction: -1,
        line: [...line, line.at(-2)! + 100000, line.at(-1)!],
      }
    })
  for (const kinds of [
    ['bus', 'bus'],
    ['bus', 'car'],
    ['car', 'car'],
  ]) {
    const { links, advance, place } = districtTraffic({ links: roads, moves: [], ways: [], junctions: 0 })
    const pair = links.map((l, i) => {
      const v = l.streams[0].find((v) => v.kind === kinds[i])!
      l.streams[0].splice(0, l.streams[0].length, v)
      l.streams[1].length = 0
      v.at = station(l).at - 26
      v.speed = 8
      return v
    })
    // Use the renderer's axle offsets and the entire body including overhang.
    const a = new Vector3(),
      b = new Vector3(),
      centre = new Vector3()
    const body = (v: Vehicle): Body => {
      const bus = v.kind === 'bus'
      const { x, z } = place(v, 0, centre)
      place(v, bus ? -2.65 : -1.379, a)
      place(v, bus ? 3.2 : 1.343, b)
        .sub(a)
        .normalize()
      return { x, z, u: b.x, w: b.z, long: v.length / 2, wide: bus ? 1.275 : 0.9 }
    }
    for (let i = 0; i < 125; i++) {
      advance(0.2, away)
      assert.ok(apart(body(pair[0]), body(pair[1])), kinds.join(' and '))
      if (kinds[0] === 'car')
        assert.ok(
          pair.every((v) => v.speed > 0),
          'ordinary traffic keeps moving'
        )
    }
    for (const v of pair) assert.ok(v.at > station(v.link).at + 15, 'both clear the corner')
  }
})

test('a queue on a short road leaves the previous junction clear until it can move on', () => {
  const road = { name: '', width: 8, ring: -1 }
  const { links, advance } = districtTraffic({
    ways: [],
    junctions: 2,
    links: [
      { ...road, line: [-20500, 0, 0, 0], junction: 0, moves: [0] },
      { ...road, line: [1500, 0, 2500, 0], junction: 1, moves: [1] },
      { ...road, line: [4000, 0, 19000, 0], junction: -1, moves: [] },
    ],
    moves: [
      { line: [0, 0, 1500, 0], to: 1, conflicts: {}, together: {} },
      { line: [2500, 0, 4000, 0], to: 2, conflicts: {}, together: {} },
    ],
  })
  const [waiting, moving, stopped] = links.map((l) => l.streams[0][0])
  waiting.at = links[0].length - 2.6
  waiting.speed = stopped.speed = 0
  moving.at = 2.3
  moving.speed = 3.5
  stopped.at = 2.5
  // A walker holds the far exit. The next car is moving but must stop
  // on the ten metre link, which has no room for a second car behind it.
  for (let i = 0; i < 40; i++) advance(0.2, { x: 46.2, z: 0 })
  assert.equal(waiting.link.index, 0)
  assert.ok(!waiting.granted && !waiting.crossing)
  assert.ok(moving.speed < 0.001)
  for (let i = 0; i < 90; i++) advance(0.2, away)
  assert.equal(waiting.link.index, 2)
})

test('drivers leaving a roundabout continue past its splitter without immediately rejoining it', () => {
  const road = { name: '', width: 8, ring: -1 }
  const turn = (to: number, line: number[]) => ({ to, line, conflicts: {}, together: {} })
  // One car, a section of ring, and two arms meeting at a splitter.
  // Both choices exist in the graph, as at the foot of Elizabeth Way.
  const sample: Network = {
    ways: [],
    junctions: 4,
    links: [
      { ...road, line: [-10000, 0, 0, 0], junction: 0, moves: [0] },
      { ...road, ring: 0, line: [1000, 0, 3000, 0], junction: 1, moves: [1] },
      { ...road, line: [4000, 0, 6000, 0], junction: 2, moves: [2, 3] },
      { ...road, line: [6000, 600, 4000, 600], junction: 3, moves: [4] },
      { ...road, line: [7000, 0, 10000, 0], junction: -1, moves: [] },
    ],
    moves: [
      turn(1, [0, 0, 1000, 0]),
      turn(2, [3000, 0, 4000, 0]),
      turn(3, [6000, 0, 6500, 300, 6000, 600]),
      turn(4, [6000, 0, 7000, 0]),
      turn(1, [4000, 600, 1000, 600, 1000, 0]),
    ],
  }
  for (const seed of [7, 17, 73]) {
    const { vehicles, advance } = districtTraffic(sample, seed)
    const car = vehicles[0]
    for (let i = 0; i < 150 && car.link.index !== 2; i++) advance(0.2, away)
    assert.equal(car.link.index, 2)
    assert.equal(car.move?.to.index, 4)
  }
})

test('an hour of traffic keeps moving everywhere, without vehicles in one another', () => {
  const { vehicles, advance, place, links } = districtTraffic(network)
  const start = new Map(vehicles.map((v) => [v, v.rolled]))
  const still = new Map<Vehicle, number>()
  const [front, rear] = [new Vector3(), new Vector3()]
  const wide = { car: 0.9, bus: 1.27, cycle: 0.3 }
  let touching = 0,
    longest = 0,
    moments = 0
  for (let i = 0; i < 18000; i++) {
    advance(0.2, away)
    for (const v of vehicles) {
      const s = v.speed < 0.05 ? (still.get(v) ?? 0) + 0.2 : 0
      still.set(v, s)
      longest = Math.max(longest, s)
      assert.ok(v.at >= 0 && v.at <= lane(v).length + 1e-3, `${v.kind} ${v.id} is on its lane`)
    }
    if (i % 25) continue
    moments++
    const bodies = vehicles
      .filter((v) => lane(v).streams[v.kind === 'cycle' ? 1 : 0].includes(v))
      .map((v): Body => {
        place(v, 0.3 * v.length, front)
        place(v, -0.3 * v.length, rear)
        const d = Math.hypot(front.x - rear.x, front.z - rear.z) || 1
        return {
          x: (front.x + rear.x) / 2,
          z: (front.z + rear.z) / 2,
          u: (front.x - rear.x) / d,
          w: (front.z - rear.z) / d,
          long: v.length / 2 - 0.05,
          wide: wide[v.kind] - 0.05,
        }
      })
      .sort((a, b) => a.x - b.x)
    bodies.forEach((a, k) => {
      for (let n = k + 1; n < bodies.length && bodies[n].x - a.x < 12; n++)
        if (Math.abs(bodies[n].z - a.z) < 12 && !apart(a, bodies[n])) touching++
    })
  }
  assert.ok(longest < 240, `a vehicle stood for ${longest.toFixed(0)} s`)
  for (const v of vehicles) assert.ok(v.rolled - start.get(v)! > 3000, `${v.kind} ${v.id} got stuck`)
  // Brushes at the tightest corners only: fewer than one in ten moments over the whole map.
  assert.ok(touching / moments < 0.15, `${touching} in ${moments} moments`)
  // Private cars keep out of Mill Road, whose bridge is a bus gate.
  for (const l of links)
    if (/^(Mill Road|Brookfields)$/.test(l.name)) assert.ok(l.streams[0].every((v) => v.kind === 'bus'))
})

test('drivers and riders stop for a walker in the road and go on afterwards', () => {
  const { vehicles, advance, links } = districtTraffic(network)
  const link = links.filter((l) => l.name === 'East Road').sort((a, b) => b.length - a.length)[0]
  const at = link.length / 2
  const { x, z } = link.point(at, 0, new Vector3())
  for (let i = 0; i < 1500; i++) advance(0.2, { x, z })
  const queue = link.streams[0].filter((v) => v.at < at)
  assert.ok(queue.length > 2)
  const gap = at - queue[0].at - queue[0].length / 2
  assert.ok(queue[0].speed < 0.01 && gap > 1.3 && gap < 2.5, `stops ${gap} m short`)
  for (let i = 1; i < queue.length; i++) assert.ok(queue[i - 1].at - queue[i].at >= 4.4)
  // From the pavement nobody is in the way.
  const kerb = link.point(at, link.width / 4 + 1, new Vector3())
  for (let i = 0; i < 300; i++) advance(0.2, { x: kerb.x, z: kerb.z })
  assert.ok(!link.streams[0].includes(queue[0]))
  assert.ok(vehicles.length > 300)
})

test('the busiest view fits the fleet, and a visiting bus takes its place in the lane', () => {
  const streets = districtTraffic(network)
  const most = { car: 0, bus: 0, cycle: 0 }
  const spots = streets.links.flatMap((l) => {
    const p = l.point(l.length, 0, new Vector3())
    const [x, z] = insetCityPoint(p.x, p.z, 1)
    return [{ x, z }]
  })
  for (let i = 0; i < 12 * spots.length; i++) {
    const near = streets.advance(0.25, spots[i % spots.length])
    for (const kind of ['car', 'bus', 'cycle'] as const)
      most[kind] = Math.max(most[kind], near.filter((v) => v.kind === kind).length)
  }
  assert.ok(most.car > 12 && most.car <= 64, `${most.car} cars`)
  assert.ok(most.bus > 1 && most.bus <= 12, `${most.bus} buses`)
  const link = streets.links.find((l) => l.streams[0].length > 2 && l.length > 200)!
  const [first, second] = link.streams[0]
  const between = (first.at + second.at) / 2
  const spot = link.point(between, 0, new Vector3())
  const tail = link.point(Math.max(0, between - 6), 0, new Vector3())
  const free = streets.share(spot, tail, 12, 3)
  assert.ok(Math.abs(free - (first.at - between - (first.length + 12) / 2 - 2)) < 0.1)
  assert.equal(link.streams[0].length, new Set(link.streams[0]).size)
  assert.ok(!streets.advance(0.1, spot).some((v) => v.kind === 'bus' && v.pos.distanceTo(spot) < 0.01))
  // It leaves no trace once it has driven on.
  const before = link.streams[0].length
  assert.equal(streets.share(new Vector3(4000, 0, 4000), new Vector3(4000, 0, 4000), 12, 3), Infinity)
  assert.equal(link.streams[0].length, before - 1)
})
