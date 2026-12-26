// node --import tsx tools/streets/traffic.mts [--write] [--report]
// Plans the lanes of the moving traffic on the main roads outside the centre and writes
// them to client/src/three/life/trafficNetwork.json. Run it again after a change to the
// kerbs, islands or posts of these roads. --report lists every spot where a car would
// touch a raised kerb or something solid.
import { writeFileSync } from 'node:fs'
import { withinCity } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { pavementLift } from '../../client/src/three/pavementHeight'
import { roadWidth } from '../../client/src/three/roadPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import type { Network } from '../../client/src/three/life/trafficNetwork'

const target = 'client/src/three/life/trafficNetwork.json'

// Queen's Road, Grange Road, Barton Road and Newnham keep the traffic of trafficRoutes.ts.
const names = new Set([
  'Newmarket Road',
  'East Road',
  'Gonville Place',
  'Lensfield Road',
  'Trumpington Road',
  'Hills Road',
  'Milton Road',
  'Elizabeth Way',
  'Huntingdon Road',
  'Victoria Road',
  'Histon Road',
  'Gilbert Road',
  'Castle Street',
  'Chesterton Lane',
  'Chesterton Road',
  'Croftholme Lane',
  'Victoria Avenue',
  'Four Lamps Roundabout',
  'Maids Causeway',
  'Coldhams Lane',
  'Brooks Road',
  'Perne Road',
  'Mowbray Road',
  'Barnwell Road',
  'Cherry Hinton Road',
  'Mill Road',
  'Brookfields',
  'Brooklands Avenue',
])
const main = /^(primary|secondary|tertiary|trunk)(_link)?$/

type Edge = { a: string; b: string; way: Feature; offset: number }
const key = ([x, z]: Vec2) => Math.round(x * 10) + ',' + Math.round(z * 10)
const at = new Map<string, Vec2>()
const out = new Map<string, Edge[]>()
const into = new Map<string, Edge[]>()

// Unnamed arms and rings belong to the network if both ends touch it.
const named = region.roads.filter((f) => main.test(f.tags.highway) && names.has(f.tags.name))
const touched = new Set(named.flatMap((f) => f.points.map(key)))
const joins = region.roads.filter(
  (f) => main.test(f.tags.highway) && !f.tags.name && f.points.filter((p) => touched.has(key(p))).length > 1
)
const ways = [...named, ...joins]

const oneWay = ({ tags }: Feature) => tags.oneway === 'yes' || /^(roundabout|circular)$/.test(tags.junction)
// Metres from the axis to the middle of the left lane. One-way arms run on their own axis.
function laneOffset(f: Feature) {
  if (oneWay(f)) return 0
  const w = roadWidth(f)
  return w >= 7.5 ? 1.86 : w >= 6.5 ? 1.66 : 1.45
}
let edges: Edge[] = []
for (const way of ways)
  for (let i = 1; i < way.points.length; i++) {
    const a = key(way.points[i - 1]),
      b = key(way.points[i])
    if (a === b) continue
    at.set(a, way.points[i - 1])
    at.set(b, way.points[i])
    const offset = laneOffset(way)
    edges.push({ a, b, way, offset })
    if (!oneWay(way)) edges.push({ a: b, b: a, way, offset })
  }
function index() {
  out.clear()
  into.clear()
  for (const e of edges) {
    ;(out.get(e.a) ?? out.set(e.a, []).get(e.a)!).push(e)
    ;(into.get(e.b) ?? into.set(e.b, []).get(e.b)!).push(e)
  }
}
const heading = (e: Edge) => {
  const [x, z] = at.get(e.a)!,
    [u, v] = at.get(e.b)!
  const d = Math.hypot(u - x, v - z)
  return [(u - x) / d, (v - z) / d] as Vec2
}
// No turning back on the same road, nor round the nose of a traffic island.
const follows = (e: Edge) =>
  (out.get(e.b) ?? []).filter((n) => {
    if (n.b === e.a) return false
    const [x, z] = heading(e),
      [u, v] = heading(n)
    return x * u + z * v > -0.62
  })
const leads = (e: Edge) => (into.get(e.a) ?? []).filter((n) => follows(n).includes(e))

// Cars come and go beyond the edge of the walk. Drop roads that end inside it.
index()
const outside = (k: string) => {
  const [x, z] = at.get(k)!
  return !withinCity(x, z, 0)
}
const circular = (e: Edge) => /roundabout|circular/.test(e.way.tags.junction)
for (let before = 0; before !== edges.length; ) {
  before = edges.length
  // An arm of a roundabout that only leads round its island and back is no way out.
  const onRing = new Set(edges.filter(circular).flatMap((e) => [e.a, e.b]))
  const loops = new Set<Edge>()
  for (const first of edges.filter((e) => onRing.has(e.a) && !circular(e))) {
    const arm = [first]
    while (!onRing.has(arm.at(-1)!.b)) {
      const next = follows(arm.at(-1)!)
      if (next.length !== 1 || arm.length > 60) break
      arm.push(next[0])
    }
    const { a, b } = { a: at.get(first.a)!, b: at.get(arm.at(-1)!.b)! }
    if (onRing.has(arm.at(-1)!.b) && Math.hypot(a[0] - b[0], a[1] - b[1]) < 40)
      for (const e of arm) loops.add(e)
  }
  edges = edges.filter((e) => !loops.has(e))
  index()
  const flood = (start: Edge[], next: (e: Edge) => Edge[]) => {
    const seen = new Set(start),
      queue = [...start]
    while (queue.length) for (const n of next(queue.pop()!)) if (!seen.has(n)) seen.add(n), queue.push(n)
    return seen
  }
  const entered = flood(
    edges.filter((e) => outside(e.a) && !leads(e).length),
    follows
  )
  const left = flood(
    edges.filter((e) => outside(e.b) && !follows(e).length),
    leads
  )
  edges = edges.filter((e) => entered.has(e) && left.has(e))
  index()
}

// Junctions: spots where there is a choice, joined where they lie close together or on one ring.
const nodes = [...new Set(edges.flatMap((e) => [e.a, e.b]))]
const decisions = nodes.filter(
  (k) =>
    (into.get(k) ?? []).some((e) => follows(e).length > 1) ||
    (out.get(k) ?? []).some((e) => leads(e).length > 1)
)
const parent = new Map(decisions.map((k) => [k, k]))
const root = (k: string): string => (parent.get(k) === k ? k : root(parent.get(k)!))
const far = (a: string, b: string) => Math.hypot(at.get(a)![0] - at.get(b)![0], at.get(a)![1] - at.get(b)![1])
const rings = new Map<string, Feature>()
for (const e of edges) if (circular(e)) rings.set(e.a, e.way)
const ringOf = new Map([...rings.keys()].map((k) => [k, k]))
const ringRoot = (k: string): string => (ringOf.get(k) === k ? k : ringRoot(ringOf.get(k)!))
for (const e of edges) if (circular(e) && ringOf.has(e.b)) ringOf.set(ringRoot(e.a), ringRoot(e.b))
const large = new Set<string>()
const ringSize = new Map<string, string[]>()
for (const k of rings.keys())
  (ringSize.get(ringRoot(k)) ?? ringSize.set(ringRoot(k), []).get(ringRoot(k))!).push(k)
for (const ring of ringSize.values()) {
  const span = Math.max(...ring.flatMap((a) => ring.map((b) => far(a, b))))
  const on = ring.filter((k) => parent.has(k))
  // The arms of a large ring work as junctions of their own.
  if (span < 42) for (const k of on) parent.set(root(k), root(on[0]))
  else for (const k of on) large.add(k)
}
for (const a of decisions)
  for (const b of decisions)
    if (a < b && far(a, b) < (large.has(a) || large.has(b) ? 11 : 27)) parent.set(root(a), root(b))
const cluster = new Map(decisions.map((k) => [k, root(k)]))
// Everything on a short piece of road between two spots of one junction belongs to it.
for (const k of decisions)
  for (const first of out.get(k) ?? []) {
    const chain: string[] = []
    let e = first,
      length = far(e.a, e.b)
    while (!parent.has(e.b) && length < 70 && !large.has(k)) {
      chain.push(e.b)
      const [n, ...more] = follows(e)
      if (!n || more.length) break
      e = n
      length += far(e.a, e.b)
    }
    if (parent.has(e.b) && root(e.b) === root(k) && length < 70) for (const c of chain) cluster.set(c, root(k))
  }

// A lane is a row of edges. Links join two junctions, moves cross one.
const inside = (e: Edge) => cluster.has(e.a) && cluster.get(e.a) === cluster.get(e.b)
const entries = edges.filter((e) => cluster.has(e.b) && !inside(e))
const starts = [
  ...edges.filter((e) => cluster.has(e.a) && !inside(e)),
  ...edges.filter((e) => outside(e.a) && !leads(e).length && !cluster.has(e.a)),
]
type Lane = { edges: Edge[]; from?: string; to?: string }
const links: Lane[] = starts.map((first) => {
  const row = [first]
  while (!cluster.has(row.at(-1)!.b)) {
    const n = follows(row.at(-1)!)
    if (!n.length) break
    row.push(n[0])
  }
  return { edges: row, from: cluster.get(first.a), to: cluster.get(row.at(-1)!.b) }
})
const linkFrom = new Map(links.map((l, i) => [l.edges[0], i]))
const linkTo = new Map(links.map((l, i) => [l.edges.at(-1)!, i]))
// The opposite lane of the same road, met where its arms part around an island.
function turnsBack(a: Lane, b: Lane) {
  const reach = (l: Lane, end: boolean) => {
    const row = end ? l.edges.toReversed() : l.edges
    let d = 0
    const seen: string[] = []
    for (const e of row) {
      seen.push(end ? e.a : e.b)
      d += far(e.a, e.b)
      if (d > 90) break
    }
    return seen
  }
  const x = new Set(reach(a, true))
  return reach(b, false).some((k) => x.has(k))
}
type Move = { from: number; to: number; edges: Edge[] }
const moves: Move[] = []
for (const e of entries) {
  const from = linkTo.get(e)
  if (from === undefined) continue
  const best = new Map<Edge, number>([[e, 0]]),
    before = new Map<Edge, Edge>()
  const queue = [e]
  while (queue.length) {
    queue.sort((p, q) => best.get(q)! - best.get(p)!)
    const now = queue.pop()!
    if (now !== e && !inside(now)) {
      const to = linkFrom.get(now)!
      const path: Edge[] = []
      for (let p = before.get(now)!; p !== e; p = before.get(p)!) path.unshift(p)
      if (to !== undefined && best.get(now)! < 150 && !turnsBack(links[from], links[to]))
        moves.push({ from, to, edges: path })
      continue
    }
    for (const n of follows(now)) {
      const d = best.get(now)! + (inside(n) ? far(n.a, n.b) : 0.01)
      if (d < (best.get(n) ?? Infinity)) {
        best.set(n, d)
        before.set(n, now)
        queue.push(n)
      }
    }
  }
}

// Offset a row of edges to the left and mitre the corners.
function offset(row: Edge[]) {
  const points: Vec2[] = []
  row.forEach((e, i) => {
    const [x, z] = heading(e),
      p = at.get(e.a)!
    if (!i) points.push([p[0] + z * e.offset, p[1] - x * e.offset])
    const n = row[i + 1],
      q = at.get(e.b)!
    if (!n) return void points.push([q[0] + z * e.offset, q[1] - x * e.offset])
    const [u, v] = heading(n)
    const r = (e.offset + n.offset) / 2
    const scale = r / Math.max(0.6, 1 + x * u + z * v)
    points.push([q[0] + (z + v) * scale, q[1] - (x + u) * scale])
  })
  return points
}
function resample(points: Vec2[], step: number) {
  const line: Vec2[] = [points[0]]
  let rest = step
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1],
      [u, v] = points[i]
    const d = Math.hypot(u - x, v - z)
    for (; rest < d; rest += step) line.push([x + ((u - x) * rest) / d, z + ((v - z) * rest) / d])
    rest -= d
  }
  if (Math.hypot(line.at(-1)![0] - points.at(-1)![0], line.at(-1)![1] - points.at(-1)![1]) < step * 0.4)
    line.pop()
  line.push(points.at(-1)!)
  return line
}
const size = (points: Vec2[]) =>
  points.slice(1).reduce((s, [x, z], i) => s + Math.hypot(x - points[i][0], z - points[i][1]), 0)
function cut(points: Vec2[], from: number, to: number) {
  const line: Vec2[] = []
  let s = 0
  for (let i = 0; i < points.length; i++) {
    const p = points[i],
      n = points[i + 1]
    if (s >= from && s <= to) line.push(p)
    if (!n) break
    const d = Math.hypot(n[0] - p[0], n[1] - p[1])
    for (const m of [from, to])
      if (m > s && m < s + d)
        line.push([p[0] + ((n[0] - p[0]) * (m - s)) / d, p[1] + ((n[1] - p[1]) * (m - s)) / d])
    s += d
  }
  return line
}

// What touches a car of 1.84 m at this spot: which side, or both.
function touches(x: number, z: number, dx: number, dz: number) {
  let side = 0,
    hit = false
  for (const s of [-1, 1])
    for (const r of [0.7, 1]) {
      const u = x - dz * r * s,
        v = z + dx * r * s
      if (!withinCity(u, v, 0)) continue
      if (pavementLift(u, v) > 0.02 || !streetClear(u, v, 0.12)) {
        side += s
        hit = true
        break
      }
    }
  return hit ? side || 2 : 0
}
// Rounds the corners of a lane like a driver would and moves it off kerbs and posts.
function ease(points: Vec2[], rounds: number) {
  const line = resample(points, 1)
  const last = line.length - 1
  for (let n = 0; n < rounds; n++) {
    const old = line.map((p) => [...p] as Vec2)
    for (let i = 2; i < last - 1; i++)
      for (const k of [0, 1])
        line[i][k] +=
          0.42 * ((old[i - 1][k] + old[i + 1][k]) / 2 - old[i][k]) +
          0.05 * ((old[i - 2][k] + old[i + 2][k]) / 2 - old[i][k])
    if (n < 6 || n % 2) continue
    for (let i = 2; i < last - 1; i++) {
      const dx = line[i + 1][0] - line[i - 1][0],
        dz = line[i + 1][1] - line[i - 1][1]
      const d = Math.hypot(dx, dz)
      const side = touches(line[i][0], line[i][1], dx / d, dz / d)
      if (Math.abs(side) !== 1) continue
      // Share the push between neighbours, or the line gets a notch.
      for (let j = -3; j <= 3; j++) {
        const q = line[i + j]
        if (!q || i + j < 2 || i + j > last - 2) continue
        const push = side * 0.05 * (1 - Math.abs(j) / 4)
        q[0] += (dz / d) * push
        q[1] -= (dx / d) * push
      }
    }
  }
  return line
}
function simplify(points: Vec2[], error: number): Vec2[] {
  const keep = new Set([0, points.length - 1])
  const split = (a: number, b: number) => {
    let worst = 0,
      m = 0
    const [x, z] = points[a],
      [u, v] = points[b]
    const d = Math.hypot(u - x, v - z) || 1
    for (let i = a + 1; i < b; i++) {
      const r = Math.abs((points[i][0] - x) * (v - z) - (points[i][1] - z) * (u - x)) / d
      if (r > worst) (worst = r), (m = i)
    }
    if (worst < error) return
    keep.add(m)
    split(a, m)
    split(m, b)
  }
  split(0, points.length - 1)
  return [...keep].sort((a, b) => a - b).map((i) => points[i])
}

// Stop lines lie 8 m before a junction and lanes start 7 m behind it, or nearer on a short road.
const stop = 8,
  start = 7
const raw = links.map((l) => {
  const line = offset(l.edges),
    d = size(line)
  const a = l.from ? Math.min(start, d * 0.3) : 0,
    b = l.to ? Math.min(stop, d * 0.3) : 0
  return { line, d, a, b }
})
const distance = (p: Vec2, line: Vec2[]) => {
  let best = Infinity
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1],
      [u, v] = line[i]
    const dx = u - x,
      dz = v - z
    const t = Math.max(0, Math.min(1, ((p[0] - x) * dx + (p[1] - z) * dz) / (dx * dx + dz * dz || 1)))
    best = Math.min(best, Math.hypot(p[0] - x - t * dx, p[1] - z - t * dz))
  }
  return best
}
// Keep buses in opposite lanes clear of each other round bends and beside narrow islands.
const berth = 2.75
function part(linkLines: Vec2[][]) {
  const home = linkLines.map((line) => line.map((p) => [...p] as Vec2))
  for (let n = 0; n < 40; n++) {
    const cells = new Map<string, [number, number][]>()
    const cell = (x: number, z: number) => `${Math.floor(x / 4)},${Math.floor(z / 4)}`
    linkLines.forEach((line, i) =>
      line.forEach(([x, z], k) => {
        const c = cell(x, z)
        cells.get(c)?.push([i, k]) ?? cells.set(c, [[i, k]])
      })
    )
    const pushes: [Vec2, number, number][] = []
    linkLines.forEach((line, i) => {
      for (let k = 2; k < line.length - 2; k++) {
        const [x, z] = line[k]
        let best = berth,
          other: Vec2 | undefined
        for (const u of [-4, 0, 4])
          for (const v of [-4, 0, 4])
            for (const [j, m] of cells.get(cell(x + u, z + v)) ?? []) {
              const q = linkLines[j][m]
              const d = Math.hypot(q[0] - x, q[1] - z)
              if (j !== i && d < best) (best = d), (other = q)
            }
        if (!other || best < 0.3) continue
        const dx = (x - other[0]) / best,
          dz = (z - other[1]) / best
        const push = Math.min(0.06, (berth - best) / 2)
        // Stay on the road: no push towards a kerb or post within reach.
        if (touches(x + dx * 0.1, z + dz * 0.1, -dz, dx)) continue
        for (let j = -3; j <= 3; j++) {
          const q = line[k + j]
          // Half a metre is as much as the width of these roads leaves.
          const h = home[i][k + j]
          if (q && k + j > 1 && k + j < line.length - 2 && Math.hypot(q[0] - h[0], q[1] - h[1]) < 0.5)
            pushes.push([q, dx * push * (1 - Math.abs(j) / 4), dz * push * (1 - Math.abs(j) / 4)])
        }
      }
    })
    if (!pushes.length) break
    for (const [q, dx, dz] of pushes) {
      q[0] += dx / 3
      q[1] += dz / 3
    }
  }
}
let linkLines: Vec2[][] = [],
  moveLines: Vec2[][] = []
// Where another turn sweeps over the end of a lane, its stop line moves back.
for (let pass = 0; pass < 3; pass++) {
  linkLines = raw.map(({ line, d, a, b }) => ease(cut(line, a, d - b), 90))
  part(linkLines)
  linkLines = linkLines.map((line) => ease(line, 20))
  moveLines = moves.map((m) => {
    const from = links[m.from],
      to = links[m.to]
    const row = [...from.edges, ...m.edges, ...to.edges]
    const line = offset(row)
    const before = raw[m.from],
      after = raw[m.to]
    const d = size(line)
    const body = cut(line, before.d - before.b, d - (after.d - after.a))
    const a = linkLines[m.from].at(-1)!,
      b = linkLines[m.to][0]
    const middle = body.slice(1, -1)
    return ease([a, ...middle, b], 34)
  })
  let moved = false
  linkLines.forEach((line, i) => {
    if (!links[i].to) return
    const [x, z] = line.at(-1)!
    const others = moveLines.filter(
      (m, k) => moves[k].from !== i && m.some((p) => Math.hypot(p[0] - x, p[1] - z) < 14)
    )
    let back = 0
    for (let k = 1; k < 9 && k < line.length / 3; k++)
      if (others.some((m) => distance(line.at(-k)!, m) < 2.3)) back = k
    if (!back) return
    raw[i].b += back + 1
    moved = true
  })
  if (!moved) break
}

// Two moves collide if their lanes come within a car's width, until the other vehicle has
// passed a spot this many metres along. Where both take the same way out, that is where the
// lanes have joined: from there one follows the other. Moves from one lane do so from the start.
const conflicts = moves.map((m, i) =>
  Object.fromEntries(
    moves.flatMap((n, j) => {
      if (i === j || m.from === n.from || links[m.from].to !== links[n.from].to) return []
      const close = moveLines[j].map((p) => distance(p, moveLines[i]) < 2.45)
      if (!close.includes(true)) return []
      const until = m.to === n.to ? close.lastIndexOf(false) + 1 : close.lastIndexOf(true)
      return [[j, until]]
    })
  )
)
const together = moves.map((m, i) =>
  Object.fromEntries(
    moves.flatMap((n, j) => {
      if (i === j || m.from !== n.from) return []
      const part = moveLines[i].findIndex((p) => distance(p, moveLines[j]) > 2.3)
      return [[j, part < 0 ? Math.round(size(moveLines[i])) : part]]
    })
  )
)

// Large roundabouts, whose arms are separate junctions. A full ring would never move again.
const ringNames = [...new Set([...large].map(ringRoot))]
const ringIndex = (l: Lane) =>
  l.edges.every((e) => rings.has(e.a) && rings.has(e.b)) ? ringNames.indexOf(ringRoot(l.edges[0].a)) : -1

const clusters = [...new Set(links.flatMap((l) => (l.to ? [l.to] : [])))]
const pack = (line: Vec2[]) =>
  simplify(line, 0.03).flatMap(([x, z]) => [Math.round(x * 100), Math.round(z * 100)])
const network: Network = {
  links: links.map((l, i) => {
    const length = new Map<string, number>()
    for (const e of l.edges) length.set(e.way.id, (length.get(e.way.id) ?? 0) + far(e.a, e.b))
    const [id] = [...length].sort((p, q) => q[1] - p[1])[0]
    const way = ways.find((f) => f.id === id)!
    return {
      name: way.tags.name ?? '',
      width: roadWidth(way),
      junction: l.to ? clusters.indexOf(l.to) : -1,
      ring: ringIndex(l),
      moves: moves.flatMap((m, j) => (m.from === i ? [j] : [])),
      line: pack(linkLines[i]),
    }
  }),
  moves: moves.map((m, i) => ({
    to: m.to,
    conflicts: conflicts[i],
    together: together[i],
    line: pack(moveLines[i]),
  })),
  junctions: clusters.length,
  ways: ways.filter((f) => edges.some((e) => e.way === f)).map((f) => f.id),
}
const km = (lines: Vec2[][]) => (lines.reduce((s, l) => s + size(l), 0) / 1000).toFixed(1)
console.log(
  `${links.length} links (${km(linkLines)} km), ${moves.length} moves (${km(moveLines)} km), ${clusters.length} junctions, ${network.ways.length} ways, ${(JSON.stringify(network).length / 1024).toFixed(0)} KB`
)
const lost = links.filter((l, i) => l.to && !network.links[i].moves.length)
if (lost.length)
  console.log(
    'No way out of:',
    lost.map((l) => l.edges.at(-1)!.way.tags.name + ' ' + at.get(l.edges.at(-1)!.b)).join('; ')
  )

if (process.argv.includes('--report')) {
  const spots: string[] = []
  const check = (line: Vec2[], label: string) => {
    let run = 0,
      first: Vec2 | undefined
    for (let i = 1; i < line.length - 1; i++) {
      const dx = line[i + 1][0] - line[i - 1][0],
        dz = line[i + 1][1] - line[i - 1][1],
        d = Math.hypot(dx, dz)
      if (touches(line[i][0], line[i][1], dx / d, dz / d)) {
        run++
        first ??= line[i]
      } else if (first) {
        spots.push(`${String(run).padStart(3)} m  ${label}  (${first.map((v) => v.toFixed(1)).join(', ')})`)
        run = 0
        first = undefined
      }
    }
  }
  links.forEach((_, i) => check(linkLines[i], 'link ' + i + ' ' + network.links[i].name))
  moves.forEach((m, i) =>
    check(moveLines[i], `move ${i} ${network.links[m.from].name} to ${network.links[m.to].name}`)
  )
  console.log(spots.length + ' spots touch a kerb or something solid')
  for (const s of spots.sort().reverse()) console.log(s)
}
if (process.argv.includes('--write')) writeFileSync(target, JSON.stringify(network) + '\n')
