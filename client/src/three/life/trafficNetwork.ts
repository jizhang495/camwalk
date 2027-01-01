import { Vector3 } from 'three'
import { carriageHeight } from './trafficRoutes'
import { onStreet, type StreetObserver } from './streetObserver'

// The main roads outside the centre as single lanes: links between junctions
// and the moves across them. tools/streets/traffic.mts plans the lanes.
export type Network = {
  links: {
    name: string
    width: number
    /** Index of the junction at the end, or -1 where the road leaves the map. */
    junction: number
    /** Index of the large roundabout that this link is a part of, or -1. */
    ring: number
    moves: number[]
    /** x and z in centimetres, by turns. */
    line: number[]
  }[]
  moves: {
    to: number
    /** Other moves in the way, each until its vehicle has passed this many metres. */
    conflicts: Record<string, number>
    /** Metres that this move shares with others from the same lane. */
    together: Record<string, number>
    /** A refuge or kerb prevents moving out to pass a rider. */
    tight?: boolean
    line: number[]
  }[]
  junctions: number
  ways: string[]
}

type Kind = 'car' | 'bus' | 'cycle'
const lengths = { car: 4.4, bus: 12, cycle: 1.8 }
const nearby = 285

// Only buses, taxis, cycles and permit holders have crossed Mill Road bridge since March 2025.
// https://www.cambridgeshire.gov.uk/news/mill-road-bridge-bus-gate-fines-begin
const busGate = /^(Mill Road|Brookfields)$/
// Numbers of vehicles per kilometre of lane are estimates for a weekday, thinned for a
// clear view of the street. Most of these streets have a limit of 20 mph, the wide ones 30.
const density = { car: 7, bus: 0.6, cycle: 3 }

function lane(line: number[], limit: number) {
  const n = line.length / 2
  const x = new Float32Array(n),
    z = new Float32Array(n),
    along = new Float32Array(n)
  const box = { west: Infinity, east: -Infinity, north: Infinity, south: -Infinity }
  for (let i = 0; i < n; i++) {
    x[i] = line[2 * i] / 100
    z[i] = line[2 * i + 1] / 100
    if (i) along[i] = along[i - 1] + Math.hypot(x[i] - x[i - 1], z[i] - z[i - 1])
    box.west = Math.min(box.west, x[i])
    box.east = Math.max(box.east, x[i])
    box.north = Math.min(box.north, z[i])
    box.south = Math.max(box.south, z[i])
  }
  const length = along[n - 1]
  function segment(at: number) {
    let lo = 0,
      hi = n - 1
    while (hi - lo > 1) {
      const i = (lo + hi) >> 1
      if (at < along[i]) hi = i
      else lo = i
    }
    return lo
  }
  /** The spot `at` metres along and `side` metres to the left. */
  function point(at: number, side: number, out: Vector3) {
    const i = segment(at)
    const d = along[i + 1] - along[i] || 1
    const t = (at - along[i]) / d,
      dx = (x[i + 1] - x[i]) / d,
      dz = (z[i + 1] - z[i]) / d
    return out.set(x[i] + dx * d * t + dz * side, 0, z[i] + dz * d * t - dx * side)
  }
  // A comfortable speed for every two metres, from the bend over a car's length.
  const steps = Math.max(2, Math.ceil(length / 2) + 1)
  const pace = new Float32Array(steps).fill(limit)
  const [a, b, c] = [new Vector3(), new Vector3(), new Vector3()]
  for (let i = 0; i < steps; i++) {
    const at = Math.max(2.2, Math.min((i * length) / (steps - 1), length - 2.2))
    if (length < 5) break
    point(at - 2.2, 0, a)
    point(at, 0, b)
    point(at + 2.2, 0, c)
    const turn = b.clone().sub(a).angleTo(c.sub(b))
    pace[i] = Math.min(limit, Math.max(2.6, Math.sqrt(1.9 / Math.max(turn / 2.2, 0.005))))
  }
  const step = length / (steps - 1)
  const slowDown = (next: number) => {
    let v = next
    for (let i = steps - 1; i >= 0; i--) pace[i] = v = Math.min(pace[i], Math.sqrt(v * v + 2 * 1.5 * step))
  }
  function nearest(px: number, pz: number) {
    let best = Infinity,
      at = 0
    for (let i = 1; i < n; i++) {
      const dx = x[i] - x[i - 1],
        dz = z[i] - z[i - 1]
      const t = Math.max(0, Math.min(1, ((px - x[i - 1]) * dx + (pz - z[i - 1]) * dz) / (dx * dx + dz * dz)))
      const d = (px - x[i - 1] - t * dx) ** 2 + (pz - z[i - 1] - t * dz) ** 2
      if (d < best) {
        best = d
        at = along[i - 1] + t * (along[i] - along[i - 1])
      }
    }
    return { at, distance: Math.sqrt(best) }
  }
  return {
    length,
    box,
    point,
    nearest,
    slowDown,
    pace: (at: number) => pace[Math.max(0, Math.min(steps - 1, Math.round(at / step)))],
    /** Tightest bend, as the comfortable speed through it. */
    slowest: Math.min(...pace),
    // Two streams keep their own order: motor vehicles, and cycles beside the kerb.
    streams: [[], []] as [Vehicle[], Vehicle[]],
    block: Infinity,
  }
}
type Lane = ReturnType<typeof lane>
type Link = Lane &
  Omit<Network['links'][number], 'line' | 'moves'> & {
    index: number
    moves: Move[]
    side: number
    /** Metres along a wider link where buses follow cyclists. */
    narrow?: [number, number]
    bend?: { stop: number; other: Approach }
  }
type Approach = { link: Link; entry: number; exit: number; inner: boolean }
type Move = Lane & {
  index: number
  from: Link
  to: Link
  conflicts: Record<string, number>
  together: Record<string, number>
  tight?: boolean
}

export type Vehicle = {
  id: number
  kind: Kind
  length: number
  link: Link
  /** The chosen move across the junction ahead, or the one under way. */
  move?: Move
  /** The junction behind, until the tail has left it. */
  past?: Move
  crossing: boolean
  granted: boolean
  asked: boolean
  at: number
  speed: number
  braking: boolean
  /** Metres that a driver moves out around a cycle. */
  out: number
  rolled: number
  crank: number
  visible: boolean
  doors: number
  /** The blind of a bus shows the city centre on the way in. */
  inbound: boolean
  wait: number
  served: number
  tick: number
  pos: Vector3
  front: Vector3
  rear: Vector3
}

// Repeatable choices, so that a test meets the same traffic every time.
function chance(seed: number) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function districtTraffic(network: Network, seed = 7) {
  const random = chance(seed)
  const links = network.links.map(
    ({ line, moves: _, ...rest }, index): Link => ({
      ...lane(line, rest.width >= 7 ? 11.6 : 8.7),
      ...rest,
      index,
      moves: [],
      // From the middle of the lane to a cycle beside the kerb.
      side: rest.width >= 7.5 ? 1.42 : 1.12,
    })
  )
  const moves = network.moves.map((m, index): Move => {
    const from = links.find((_, i) => network.links[i].moves.includes(index))!
    const move = {
      ...lane(m.line, 8),
      index,
      from,
      to: links[m.to],
      conflicts: m.conflicts,
      together: m.together,
      tight: m.tight,
    }
    from.moves.push(move)
    return move
  })
  for (const m of moves) m.slowDown(m.to.pace(0))
  const castle: Approach[] = []
  // Slow down for the junction itself, even with a clear way through.
  for (const l of links) {
    l.slowDown(l.junction < 0 ? 11.6 : 7.4)
    // The 5.9 m two-way part of Castle Street shares a link with the
    // wider Chesterton Road. Locate both directions once from the ends
    // of w36885220 and w431083496. Allow 60 m to finish an existing pass
    // and wait for the back of the bus to leave the bend at the far end.
    const north = l.nearest(-390.87, -1051.61)
    const south = l.nearest(-166.74, -751.18)
    if (north.distance < 6 && south.distance < 6) {
      l.narrow = [Math.min(north.at, south.at) - 60, Math.max(north.at, south.at) + 8]
      // A 12 m bus on the inside of the turn swings into the other lane.
      // These are the limits of its swept path on each approach, measured
      // at the front bumper on entry and the rear bumper on exit.
      const inner = north.at < south.at
      castle.push({ link: l, inner, entry: south.at - (inner ? 7 : 11), exit: south.at + (inner ? 3 : 16) })
    }
  }
  for (const a of castle) for (const b of castle) if (a !== b) a.link.bend = { stop: a.entry, other: b }
  const ways: ReadonlySet<string> = new Set(network.ways)
  const sources = links.filter((l) => !moves.some((m) => m.to === l))
  const junctions = Array.from({ length: network.junctions }, () => ({
    inside: [] as { v: Vehicle; move: Move }[],
    waiting: [] as Vehicle[],
  }))
  // A ring moves on as long as one place on it is free, so nobody enters a full one.
  // The first that had to wait for a place is the next to enter.
  const rings = new Map<number, { places: number; taken: number; next?: Vehicle }>()
  for (const { ring, length } of links) {
    if (ring < 0) continue
    const r = rings.get(ring) ?? { places: 0, taken: 0 }
    rings.set(ring, { ...r, places: r.places + Math.max(1, Math.floor(length / 7)) })
  }
  const places = (v: Vehicle) => (v.kind === 'bus' ? 2 : v.kind === 'cycle' ? 0 : 1)
  const enters = ({ from, to }: Move) => to.ring >= 0 && from.ring !== to.ring
  // Along a ring road the blind stays as it is.
  const inwards = (l: Link) => {
    const end = l.point(l.length, 0, new Vector3()).length(),
      start = l.point(0, 0, new Vector3()).length()
    return Math.abs(end - start) > 0.4 * l.length ? end < start : undefined
  }
  const stream = (v: Vehicle) => (v.kind === 'cycle' ? 1 : 0)
  // The gate, and the short arms that lead nowhere else.
  const gated = new Set(links.filter((l) => busGate.test(l.name)))
  for (let n = -1; n !== gated.size; ) {
    n = gated.size
    for (const l of links) if (l.moves.length && l.moves.every((m) => gated.has(m.to))) gated.add(l)
  }
  const allowed = (kind: Kind, l: Link) => kind !== 'car' || !gated.has(l)

  const vehicles: Vehicle[] = []
  function choose(v: Vehicle) {
    let options = v.link.moves.filter((m) => allowed(v.kind, m.to))
    // The arms of Elizabeth Way meet just beyond the roundabout.
    // A driver who just left it continues down the road instead of
    // doubling back into the same queue at the splitter.
    const ring = v.past?.from.ring ?? -1
    if (ring >= 0 && v.link.ring < 0 && options.length > 1) {
      const onward = options.filter((m) => !m.to.moves.length || m.to.moves.some((n) => n.to.ring !== ring))
      if (onward.length) options = onward
    }
    // A long bus keeps to the wide turns.
    if (v.kind === 'bus') {
      const easy = Math.max(...options.map((m) => m.slowest))
      options = options.filter((m) => m.slowest > Math.min(easy - 0.01, 4.6))
    }
    // Most traffic stays on the larger road.
    const weights = options.map((m) => m.slowest * (m.to.width >= 7.5 ? 2 : 1))
    let pick = random() * weights.reduce((a, b) => a + b, 0)
    v.move = options.find((_, i) => (pick -= weights[i]) <= 0) ?? options.at(-1)
  }
  function vehicle(kind: Kind, link: Link, at: number) {
    const v: Vehicle = {
      id: vehicles.length + 1,
      kind,
      length: lengths[kind],
      link,
      crossing: false,
      granted: false,
      asked: false,
      at,
      speed: link.pace(at) * (kind === 'cycle' ? 0.42 : 0.8),
      braking: false,
      out: 0,
      rolled: at,
      crank: vehicles.length,
      visible: true,
      doors: 0,
      inbound: inwards(link) ?? true,
      wait: 0,
      served: -1,
      tick: 0,
      pos: new Vector3(),
      front: new Vector3(),
      rear: new Vector3(),
    }
    if (link.junction >= 0) choose(v)
    vehicles.push(v)
    return v
  }
  // Start with the traffic spread along every road, the first in each row furthest along.
  let carry = { car: 0.5, bus: 0.3, cycle: 0.4 }
  for (const link of links) {
    if (link.ring >= 0) continue
    const motor: { kind: Kind; at: number }[] = []
    for (const kind of ['car', 'bus', 'cycle'] as const) {
      if (!allowed(kind, link)) continue
      if (kind === 'bus' && link.length < 90) continue
      // Mill Road is busy with cycles, and buses are most of what is left of its traffic.
      const gate = gated.has(link) ? 2 : 1
      const want = (link.length / 1000) * density[kind] * gate + carry[kind]
      const count = Math.floor(want)
      carry = { ...carry, [kind]: want - count }
      const row = Array.from({ length: count }, (_, i) => ({
        kind,
        at: link.length * ((i + 0.25 + 0.5 * random()) / count),
      }))
      if (kind === 'cycle') for (const r of row.reverse()) link.streams[1].push(vehicle(kind, link, r.at))
      else motor.push(...row)
    }
    motor.sort((a, b) => b.at - a.at)
    let limit = link.length - 3
    for (const { kind, at } of motor) {
      const half = lengths[kind] / 2
      const spot = Math.min(at, limit - half)
      if (spot < half + 1) continue
      link.streams[0].push(vehicle(kind, link, spot))
      limit = spot - half - 4
    }
  }

  // Does a vehicle that already has its turn, or came first, still stand in the way?
  const collide = (a: Vehicle, b: Vehicle, n = b.move!) => {
    const m = a.move!
    if (m.from !== n.from) {
      const until = m.conflicts[n.index]
      if (until === undefined) return false
      const at =
        b.past === n && b.link === n.to && !b.crossing ? n.length + b.at : b.crossing && b.move === n ? b.at : 0
      return at - b.length / 2 < until
    }
    // A cycle beside the kerb and a turning car from the same lane cut across each other.
    // A bus needs the whole width.
    if (stream(a) === stream(b)) return false
    return m !== n || a.kind === 'bus' || b.kind === 'bus'
  }
  // Never wait inside a junction: go once there is space for the whole vehicle behind it.
  function room(v: Vehicle, inside: { v: Vehicle; move: Move }[]) {
    const { to } = v.move!
    const s = stream(v)
    const last = to.streams[s].at(-1)
    let used = 0
    for (const o of inside)
      if (o.move.to === to && stream(o.v) === s && o.v.link !== to) used += o.v.length + 2.5
    if (!last && !used) return true
    // On short links such as Victoria Road the queue may stop at the
    // next junction. Don't forecast more room than the queue can leave
    // behind it at rest. Roundabouts count their own free places.
    if (last && !last.granted && to.junction >= 0 && to.ring < 0 && to.length < 45) {
      let queue = 0.4
      for (const o of to.streams[s]) if (!o.granted) queue += o.length + (s ? 1.2 : 2)
      if (to.length - queue - used <= v.length) return false
    }
    const free = last ? last.at - last.length / 2 + last.speed * 1.6 : to.length
    return free - used > v.length + 1.5
  }
  const busCanPass = ({ link, at }: Vehicle) =>
    link.width >= 7.5 && (!link.narrow || at < link.narrow[0] || at > link.narrow[1])
  // A bus and a cycle that cannot pass each other go in the order in which they stand.
  const blocked = (v: Vehicle) =>
    v.kind === 'cycle'
      ? v.link.streams[0].some((o) => o.kind === 'bus' && !o.granted && o.at - o.length / 2 > v.at)
      : v.kind === 'bus' &&
        !busCanPass(v) &&
        v.link.streams[1].some((o) => !o.granted && o.at > v.at + v.length / 2)
  function manage() {
    for (const j of junctions) {
      if (!j.waiting.length) continue
      const first: Vehicle[] = []
      for (let i = 0; i < j.waiting.length; i++) {
        const v = j.waiting[i]
        // Nobody overtakes in the queue for a junction.
        const ahead = v.link.streams[stream(v)]
        const k = ahead.indexOf(v)
        const behind = (k > 0 && !ahead[k - 1].granted) || blocked(v)
        const ring = enters(v.move!) ? rings.get(v.move!.to.ring)! : undefined
        let free = !behind && room(v, j.inside)
        if (ring && free) {
          free = (!ring.taken || ring.taken + places(v) < ring.places) && (!ring.next || ring.next === v)
          if (!free) ring.next ??= v
        }
        const clear =
          !behind && !j.inside.some((o) => collide(v, o.v, o.move)) && !first.some((o) => collide(v, o)) && free
        if (clear) {
          v.granted = true
          if (ring) {
            ring.taken += places(v)
            ring.next = undefined
          }
          j.inside.push({ v, move: v.move! })
          j.waiting.splice(i--, 1)
        } else if (free && !behind) first.push(v)
      }
    }
  }

  function enter(v: Vehicle, link: Link) {
    v.link = link
    v.crossing = v.granted = false
    v.asked = false
    v.served = -1
    v.inbound = inwards(link) ?? v.inbound
    v.move = undefined
    link.streams[stream(v)].push(v)
    if (link.junction >= 0) choose(v)
  }
  // Leave the map and come back on another road when there is space at its edge.
  const outside: Vehicle[] = []
  function rejoin(v: Vehicle) {
    const options = sources.filter((l) => {
      const last = l.streams[stream(v)].at(-1)
      return allowed(v.kind, l) && (!last || last.at - last.length / 2 > v.length + 9)
    })
    if (!options.length) return false
    const total = options.reduce((s, l) => s + l.width, 0)
    let pick = random() * total
    const link = options.find((l) => (pick -= l.width) <= 0) ?? options[0]
    v.at = v.length / 2 + 0.6
    v.speed = link.pace(0) * (v.kind === 'cycle' ? 0.4 : 0.85)
    v.past = undefined
    enter(v, link)
    return true
  }

  let walkerX = NaN,
    walkerZ = NaN
  const marked: Lane[] = []
  /** Where the walker stands in the way, once for each lane nearby. */
  function mark(walker: StreetObserver) {
    if (walker.x === walkerX && walker.z === walkerZ) return
    walkerX = walker.x
    walkerZ = walker.z
    for (const l of marked) l.block = Infinity
    marked.length = 0
    if (!onStreet(walker, ways)) return
    for (const group of [links, moves])
      for (const l of group) {
        const { west, east, north, south } = l.box
        if (walker.x < west - 2 || walker.x > east + 2 || walker.z < north - 2 || walker.z > south + 2) continue
        const { at, distance } = l.nearest(walker.x, walker.z)
        // The kerb of a narrow road is only 1.5 m from the middle of a lane.
        if (distance > 1.5) continue
        l.block = at
        marked.push(l)
      }
  }

  // How far until something in the way, at most 45 m ahead.
  function clearance(v: Vehicle, here: Lane, before?: Vehicle) {
    const s = stream(v),
      half = v.length / 2,
      space = s ? 1.2 : 2
    let gap = Infinity
    if (here.block > v.at) gap = here.block - v.at - half - 1.5
    if (before) gap = Math.min(gap, before.at - v.at - (before.length + v.length) / 2 - space)
    // Yield to the nearer driver until their tail clears the turn. Break
    // a tie the same way on both sides. Riders can use the kerbside space.
    if (!v.crossing && !s && v.link.bend) {
      const { stop, other } = v.link.bend
      const distance = stop - half - v.at
      if (distance >= 0 && distance < 45)
        for (const o of other.link.streams[0]) {
          if ((other.inner ? o : v).kind !== 'bus' || o.at - o.length / 2 > other.exit) continue
          const ahead = other.entry - o.length / 2 - o.at
          if (ahead < distance || (ahead === distance && o.id < v.id)) gap = Math.min(gap, distance)
        }
    }
    const rest = here.length - v.at
    if (rest > 45) return gap
    if (!v.crossing) {
      if (v.link.junction < 0) return gap
      if (!v.granted) {
        gap = Math.min(gap, rest - half - 0.4)
        // One that has just crossed the line may still stand on it.
        for (const { v: o, move: m } of junctions[v.link.junction].inside)
          if (o.crossing && o.move === m && m.from === v.link && stream(o) === s)
            gap = Math.min(gap, rest + o.at - (o.length + half * 2) / 2 - space)
        return gap
      }
    }
    const move = v.move!
    let left = rest
    if (!v.crossing) {
      if (move.block < Infinity) gap = Math.min(gap, rest + move.block - half - 1.5)
      left += move.length
    }
    // Others crossing the same junction: on the first metres from the same lane,
    // and on the last ones into the same road.
    for (const { v: o, move: m } of junctions[move.from.junction].inside) {
      if (o === v || stream(o) !== s) continue
      let d = -1
      if (!o.crossing || o.move !== m) {
        // Only the tail is still here.
        if (o.past === m && o.link === m.to && m.from === move.from && m !== move)
          if (o.at + m.length - o.length / 2 < (move.together[m.index] ?? 0))
            d = (v.crossing ? 0 : rest) + o.at + m.length - (v.crossing ? v.at : 0)
      } else if (m.from === move.from && (m === move || o.at - o.length / 2 < (move.together[m.index] ?? 0)))
        d = v.crossing ? o.at - v.at : o.at + rest
      else if (m.to === move.to) d = left - (m.length - o.at)
      if (d > 0 && (m !== move || o !== before)) gap = Math.min(gap, d - (o.length + v.length) / 2 - space)
    }
    if (move.to.block < Infinity) gap = Math.min(gap, left + move.to.block - half - 1.5)
    const last = move.to.streams[s].at(-1)
    if (last) gap = Math.min(gap, left + last.at - (last.length + v.length) / 2 - space)
    return gap
  }

  // Bus stops lie some way behind the junctions, about 330 m apart. Exact stops are estimates.
  const nextStop = (v: Vehicle) => {
    const n = Math.floor((v.at - 62) / 330) + 1
    const at = 62 + 330 * Math.max(0, n)
    return at < v.link.length - 45 ? { n: Math.max(0, n), at } : undefined
  }
  const pull = { car: 2.2, bus: 1.3, cycle: 1.1 }
  // Drivers move out around a cycle. A bus has space for that on the wide roads only: elsewhere it
  // stays behind. Cycles wait behind a bus.
  function beside(v: Vehicle, here: Lane, dt: number) {
    const wide = v.kind === 'bus' ? busCanPass(v) : v.link.width >= 7.5
    let gap = Infinity
    if (v.kind === 'cycle') {
      for (const o of here.streams[0]) {
        const d = o.at - v.at - (o.length + v.length) / 2
        if (o.kind === 'bus' && d > -0.6 && (!v.granted || o.granted)) gap = Math.min(gap, d - 1)
      }
      return Math.max(0, gap)
    }
    const reach = 3 + v.length / 2
    // Leave space for filtering riders before coming to rest. A stopped
    // car cannot move sideways when a rider catches up with the queue.
    const queuing = v.move && !v.granted && !v.move.tight && here.length - v.at < 38
    let target = v.kind === 'car' && !wide && queuing ? 0.16 : 0
    for (const c of here.streams[1]) {
      const d = c.at - v.at
      if (d > reach + 9 || d < -reach) continue
      if (v.kind === 'car') target = wide || v.crossing ? 0.25 : 0.42
      else if (wide) target = 0.6
      else {
        // A bus already passing when the road narrows must not pull
        // back onto the rider. Keep some space until they are clear.
        if (v.link.narrow && d < reach) target = Math.min(v.out, 0.42)
        if (d > v.length / 2) gap = Math.min(gap, d - (c.length + v.length) / 2 - 1.5)
      }
    }
    v.out += Math.max(-0.35 * dt, Math.min(0.5 * dt, target - v.out)) * Math.min(1, v.speed)
    return Math.max(0, gap)
  }

  function drive(v: Vehicle, here: Lane, before: Vehicle | undefined, dt: number, weather: number) {
    const cycle = v.kind === 'cycle'
    let gap = clearance(v, here, before)
    // A car and a rider can take the same turn together. Keep room
    // between them through the bend. Buses get the turn to themselves.
    if (v.crossing && (v.kind !== 'car' || v.move!.tight)) v.out *= 1 - Math.min(1, dt)
    else gap = Math.min(gap, beside(v, here, dt))
    let pace = here.pace(v.at + v.speed * 0.3) * weather
    if (cycle) pace = Math.min(pace, (4.1 + (v.id % 7) * 0.24) * weather)
    else pace *= (v.kind === 'bus' ? 0.86 : 0.93) + (v.id % 5) * 0.025
    if (v.kind === 'bus' && !v.crossing) {
      const stop = nextStop(v)
      if (stop && stop.n !== v.served) {
        gap = Math.min(gap, stop.at - v.at)
        if (stop.at - v.at < 0.15 && v.speed < 0.1) {
          v.wait += dt
          const stay = 8 + (v.id % 3) * 2
          v.doors = Math.max(0, Math.min(1, (v.wait - 0.4) * 1.5, (stay - v.wait - 0.55) * 1.5))
          if (v.wait > stay) {
            v.served = stop.n
            v.wait = v.doors = 0
          }
        }
      }
    }
    const speed = Math.min(
      pace,
      v.speed + dt * pull[v.kind],
      Math.sqrt(Math.max(0, gap) * (v.kind === 'car' ? 5.2 : 3.4))
    )
    // Never brake harder than a driver can, unless there is no other way.
    const next = gap < 0.5 ? speed : Math.max(speed, v.speed - 6 * dt)
    v.braking = next < v.speed - 0.012 || next < 0.1
    v.speed = next
    const moved = Math.min(next * dt, Math.max(0, gap))
    v.at += moved
    v.rolled += moved
    if (cycle && !v.braking) v.crank += moved / (0.68 + (v.id % 4) * 0.025)

    if (!v.crossing && v.link.junction >= 0) {
      const j = junctions[v.link.junction]
      const rest = v.link.length - v.at - v.length / 2
      if (!v.granted && !v.asked && rest < 26) {
        v.asked = true
        j.waiting.push(v)
      }
    }
    if (v.past && !v.crossing && v.at > v.length / 2) cleared(v)
    if (v.at < here.length) return
    v.at -= here.length
    here.streams[stream(v)].shift()
    if (v.crossing) {
      const { from, to } = (v.past = v.move!)
      if (from.ring >= 0 && from.ring !== to.ring) rings.get(from.ring)!.taken -= places(v)
      enter(v, to)
    } else if (v.link.junction < 0) {
      if (v.past) cleared(v)
      outside.push(v)
    } else {
      if (v.past) cleared(v)
      v.crossing = true
      v.move!.streams[stream(v)].push(v)
    }
  }
  function cleared(v: Vehicle) {
    const { inside } = junctions[v.past!.from.junction]
    inside.splice(
      inside.findIndex((o) => o.v === v && o.move === v.past),
      1
    )
    v.past = undefined
  }

  // A long vehicle reaches back over the lane behind and forward to the next.
  function place(v: Vehicle, offset: number, out: Vector3) {
    const at = v.at + offset
    const here: Lane = v.crossing ? v.move! : v.link
    const side = v.kind === 'cycle' ? v.link.side : -v.out
    if (at < 0) {
      const before = v.crossing ? v.move!.from : v.past
      if (before) return before.point(Math.max(0, before.length + at), side, out)
    }
    if (at > here.length) {
      const after = v.crossing ? v.move!.to : v.granted ? v.move : undefined
      if (after) return after.point(Math.min(after.length, at - here.length), side, out)
    }
    return here.point(at, side, out)
  }

  // The U1 has its own timetable and route, but shares a lane on Trumpington Road.
  let guest: { v: Vehicle; link: Link } | undefined
  /** Takes in a vehicle from elsewhere for this step. Returns the free road ahead of it. */
  function share(pos: Vector3, tail: Vector3, length: number, speed: number) {
    if (guest) {
      const row = guest.link.streams[0]
      row.splice(row.indexOf(guest.v), 1)
      guest = undefined
    }
    for (const link of links) {
      const { west, east, north, south } = link.box
      if (tail.x < west - 1 || tail.x > east + 1 || tail.z < north - 1 || tail.z > south + 1) continue
      const back = link.nearest(tail.x, tail.z)
      if (back.distance > 1.4) continue
      const here = link.nearest(pos.x, pos.z)
      const at = here.distance < 1.4 ? here.at : Math.min(link.length, back.at + length / 2)
      const v = { ...visitor, length, speed, at, link }
      const row = link.streams[0]
      const next = row.findIndex((o) => o.at < at)
      const k = next < 0 ? row.length : next
      row.splice(k, 0, v)
      guest = { v, link }
      if (!k || here.distance > 1.4) return Infinity
      return row[k - 1].at - at - (row[k - 1].length + length) / 2 - 2
    }
    return Infinity
  }
  const visitor = { ...vehicles.find((v) => v.kind === 'bus')!, granted: true }

  const near: Vehicle[] = []
  const all: Lane[][] = [links, moves]
  let tick = 0
  function advance(delta: number, walker: StreetObserver, rain = false, night = false) {
    const dt = Math.min(0.25, delta)
    const weather = (rain ? 0.85 : 1) * (night ? 0.95 : 1)
    mark(walker)
    manage()
    tick++
    if (guest) guest.v.tick = tick
    for (const lanes of all)
      for (const here of lanes)
        for (const row of here.streams)
          for (let i = 0; i < row.length; ) {
            const v = row[i]
            // The first in a row may have come from another lane within this step.
            if (v.tick !== tick) {
              v.tick = tick
              drive(v, here, row[i - 1], dt, weather)
            }
            if (row[i] === v) i++
          }
    for (let i = outside.length; i--; ) if (rejoin(outside[i])) outside.splice(i, 1)
    near.length = 0
    const { x, z } = walker
    for (const lanes of all)
      for (const here of lanes) {
        const { west, east, north, south } = here.box
        if (x < west - nearby || x > east + nearby || z < north - nearby || z > south + nearby) continue
        for (const row of here.streams) for (const v of row) show(v, x, z)
      }
    return near
  }
  function show(v: Vehicle, x: number, z: number) {
    if (v === guest?.v) return
    place(v, 0, v.pos)
    if ((v.pos.x - x) ** 2 + (v.pos.z - z) ** 2 > nearby ** 2) return
    if (v.kind === 'cycle') {
      for (const [offset, hub] of [
        [-0.53, v.rear],
        [0.53, v.front],
      ] as const)
        hub.y = carriageHeight(place(v, offset, hub).x, hub.z, ways)
    }
    v.pos.y = carriageHeight(v.pos.x, v.pos.z, ways)
    near.push(v)
  }
  return { vehicles, near, advance, place, share, links, moves, junctions, rings, ways, sources }
}
export type DistrictTraffic = ReturnType<typeof districtTraffic>

let load: Promise<unknown> | undefined, loaded: DistrictTraffic | undefined
/** The one simulation of a visit, as soon as the lanes have arrived. */
export function districtStreets() {
  load ??= import('./trafficNetwork.json').then(
    (m) => (loaded = districtTraffic(m.default as unknown as Network)),
    () => (load = undefined)
  )
  return loaded
}
