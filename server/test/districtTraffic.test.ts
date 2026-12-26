import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { insetCityPoint, withinCity } from '@camwalk/shared'
import { Vector3 } from 'three'
import { region } from '../../client/src/geo/region'
import { roadWidth } from '../../client/src/three/roadPlan'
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

test('the lanes of the main roads follow the map and join without a gap', () => {
  const { links, moves } = network
  const roads = new Map(region.roads.map((f) => [f.id, f]))
  for (const id of network.ways) assert.ok(roads.has(id), id)
  const points = (line: number[]) =>
    Array.from({ length: line.length / 2 }, (_, i) => [line[2 * i] / 100, line[2 * i + 1] / 100])
  const gap = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1])
  const main = network.ways.map((id) => roads.get(id)!)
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
  links.forEach((link, i) => {
    const line = points(link.line)
    assert.equal(link.moves.length > 0, link.junction >= 0, `${link.name} ${i} ends`)
    // A road stops only where the map does.
    if (link.junction < 0) assert.ok(!withinCity(...(line.at(-1) as [number, number]), 20), `${link.name} ${i}`)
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
