import { withinCity } from '@camwalk/shared'
import type { Feature, Marker, Vec2 } from '../geo'
import { rng } from '../art/pixel'
import { region } from '../geo/region'
import { plane } from './Architecture'
import { buildingDetails } from './blocks'
import { homeRow, partyWalls, regionalBuilding } from './regionalBuilding'
import { paintHome } from './regional/suburbanHome'
import { streetFrontage } from './regional/frontage'
import { isStationSquare, paveStationSquare, stationRoadApron } from './regional/stationSquare'
import { isEddingtonSquare, paveEddingtonSquare } from './regional/eddington'
import { streetParking, cycleStands } from './regional/parking'
import { sidgwickBoundary } from './regional/sidgwickBoundary'
import { burleighPaving, burleighWay } from './regional/burleighStreet'
import { cemeteryDrive, petersfieldStreet } from './regional/millPetersfield'
import { millFootways, millJunction } from './regional/millStreet'
import {
  andrewStart,
  localFootway,
  onHillsApproach,
  raisedFootway,
  roadSection,
  streets,
} from './regional/footways'
import { boardwalkApron, bridgeRibbon, lammasDeck } from './regional/bridges'
import { roadFinish } from './regional/roadFinish'
import { histonRoad } from './regional/histonRoad'
import { hobsonWater } from './regional/places/plans/hobsonVerge'
import { saxonSetts } from './regional/saxonStreet'
import { expandDeckBounds, regionalDeck } from './regional/bridgeDecks'
import { railFenceJoins } from './regional/railBoundary'
import { stationRails, stationTracks } from './regional/stationRails'
import { perimeter, paintPerimeter } from './Perimeter'
import { parkMouth } from './regional/parkStreet'
import { blockPlans } from './regional/homeBlockPlan'
import { homePlans } from './regional/homePlan'
import { footWidth } from './regional/roadSection'
import { packsFor, painters } from './regional/placePainters'
import { placeHomes, places, placeTrees, placeWays } from './regional/places'
import { bridgeRails } from './regional/places/plans/chestertonRailBridge'
import { oldFieldPaint } from './regional/places/plans/grangeRefuge'
import { collegeGrounds, collegeSpan, collegeTile, collegeWays } from './regional/stEdmundsGrounds'
import { collegeTrees } from './regional/stEdmundsPlan'
import { absolute, inSections, rigid, terrain, type Kit } from './kit'
import { foundationLevel } from './foundations'
import { camLevel } from './regional/upperCam'
import { camWater, dryGrass } from './terrainMesh'
import { lammasSpan, length, nearest, occupies, roadWidth } from './streetPlan'

type Span = { f: Feature; index: number; start: number; rail: boolean }

// Retain the standard track until its raised replacement is loaded. The
// railway continues well past the bridge at both ends of these ways.
function spanPlace({ f, index, rail }: Span) {
  if (rail) return bridgeRails[f.id] === index ? 'chestertonRailBridge' : undefined
  return placeWays.get(f.id)
}

// Quayside follows the Cam bank for 51 m. A road-width outline would
// project half the paving over the water.
const quayside = 'w128363757'
function ribbon(k: Kit, span: Span) {
  const { f, index, rail, start } = span
  // Ground already paves Anchor Terrace and the Trinity Hall court all
  // the way to the bank. A second 5 m path around either boundary would
  // float above the Cam. Keep the original ways for names and navigation.
  if (f.id === 'w136330917' || f.id === 'w165737343') return
  // The Senate House walk and landing are closed outlines paved as core plazas.
  if (f.id === 'w95404091' || f.id === 'w241715124') return
  // The boardwalk and alley apron already cover this short link.
  if (f.id === 'w1421108252') return
  if (onHillsApproach(f, index) || f.id === quayside) return
  const place = painters.get(spanPlace(span) ?? '')
  if (place) return place.ribbon?.(k, f, index, roadSection(f, index))
  const { points, tags } = f,
    a = points[index],
    b = points[index + 1]
  const section = roadSection(f, index, rail)
  if (collegeWays.has(f.id)) return collegeSpan(k, f, section)
  const { d, half, exit } = section
  const turn = parkMouth(f, index)
  const point = turn
    ? (t: number, r: number, h: number) =>
        t === turn.end && r >= 0 ? turn.point(r, h) : section.point(t, r, h)
    : section.point
  const bridge = (!!tags.bridge && tags.bridge !== 'no') || !!regionalDeck(f, index)
  const road = streets.has(tags.highway),
    cycle = tags.highway === 'cycleway'
  // The outline of a square passes below the paths, drives and steps that
  // cross it. Two finishes at one height would flicker.
  const square = tags.highway === 'pedestrian'
  const y = bridge ? 0.031 : rail ? -0.023 : road ? -0.009 : cycle ? -0.017 : square ? -0.027 : -0.021
  function band(left: number, right: number, height: number, finish: string, t = 0, u = 1) {
    const p = point(t, left, height),
      q = point(t, right, height)
    const s = point(u, left, height),
      r = point(u, right, height)
    k.tri(p, q, r, finish)
    k.tri(p, r, s, finish)
  }
  // Keep a constant metric pitch along the whole way, including across a
  // chunk boundary. At a split, the last sleeper or dash is shared.
  function repeat(step: number, size: number, startAt: number, paint: (a: number, b: number) => void) {
    let t = Math.floor((start - startAt) / step) * step + startAt - start
    for (; t < d; t += step) if (t + size > 0) paint(Math.max(0, t / d), Math.min(1, (t + size) / d))
  }
  const finish = roadFinish(f, rail, index)
  if (rail) {
    const ballast = stationTracks.has(f.id)
    const sleeper = ballast ? 'aggregate:#473e35' : 'marking:#64564c'
    repeat(0.71, 0.222, 0, (s, t) => band(-1.204, 1.204, y + 0.006, sleeper, s, t))
    if (ballast) return stationRails(k, section, y, finish)
    band(-half, half, y, finish)
    for (const r of [-0.7175, 0.7175]) {
      band(r - 0.078, r + 0.078, y + 0.009, 'marking:#674738')
      band(r - 0.037, r + 0.037, y + 0.015, 'marking:#b3ac9e')
    }
    return
  }
  if (isEddingtonSquare(f)) return
  if (f.id === 'w1590428804') sidgwickBoundary(k, index)
  if (f.id === burleighWay) {
    cycleStands(k)
    return burleighPaving(k, section)
  }
  streetParking(k, f.id, index)
  if (f.id === 'w3992997' && !index) {
    const t = boardwalkApron(k, section, y, finish)
    return band(-half, half, y, finish, t)
  }
  // Keep a narrow foundation below the mapped surfaces at the edges of
  // the plazas, where the estimated road widths can miss the kerb.
  if (isStationSquare(f)) {
    band(-half, half, -0.061, finish)
    return
  }
  // A contrasting flush band follows the cycle route through the hotel
  // plaza. Keep the original strip beneath the carriageway at both ends.
  if (f.id === 'w455716257') {
    band(-half, half, y, finish)
    const from = index === 0 ? 3.32 / d : 0
    const end = index === points.length - 2 ? 1 - 3.55 / d : 1
    band(-half, half, 0.003, 'flags:#c8c4b6', from, end)
    for (const side of [-1, 1]) band(side * (half - 0.12), side * half, 0.006, 'flags:#aba69a', from, end)
    return
  }
  const arterial = /^(trunk|primary|secondary|tertiary|motorway)$/.test(tags.highway)
  // Willis Road has no centre dashes. The Ditchburn crossing has its own approach markings.
  const millParade =
    f.id === 'w1530338643' &&
    [a, b].some(([x, z]) => (x === 1072.5 && z === 262) || (x === 1349.8 && z === 439.1))
  // Green End Road has an unmarked centre between the cycle lanes.
  // https://www.geograph.org.uk/photo/6754034
  const dashed =
    !millParade &&
    f.id !== 'w53019315' &&
    arterial &&
    half > 2.64 &&
    tags.oneway !== 'yes' &&
    tags.junction !== 'roundabout'
  if (bridge && bridgeRibbon(k, f, index, section, finish, dashed)) return
  // The asphalt service lane at the south end of the ticket hall is
  // separately mapped across the paved area. The walking paths are flush.
  const jesus = f.id === 'w53580498'
  const andrew = f.id === 'w43407810'
  if (f.id === 'w4040788') saxonSetts(k, f.points, section, finish)
  else if (f.id === 'w42871027' && (index === 1 || index === 3 || index === 4))
    histonRoad(k, section, index, start, finish)
  else if (turn) {
    // The outside corner has a separate mitre. Split at the axis like coreRoads.
    band(-half, 0, y, finish)
    band(0, half, y, finish)
  } else if (section.bends) {
    let from = 0
    for (const to of section.bends) {
      band(-half, half, y, finish, from, to)
      from = to
    }
    band(-half, half, y, finish, from)
  } else band(-half, half, f.id === 'w636422252' ? 0.003 : y, finish)
  if (jesus) {
    // Estimate the continuation to Malcolm Street from the western
    // approach. Keep its dash pitch and both pairs of yellow strokes.
    repeat(4.26, 1.94, 2.38, (s, t) => band(-0.0455, 0.0455, -0.002, 'marking:#dfddd3', s, t))
    for (const side of [-1, 1])
      for (const inset of [0.31, 0.445]) {
        const r = side * (half - inset)
        const limit = side === 1 && index === points.length - 2 ? 1 - 2.45 / d : 1
        band(r - 0.025, r + 0.025, 0.001, 'marking:#d7b653', 0, limit)
      }
  } else if (dashed && tags.lane_markings !== 'no') {
    // The short worn runs on Broadway and by Lacies Farm are still
    // visible in the 2026 views cited in their street studies.
    const worn =
      (f.id === 'w4159702' && index >= 2 && index <= 7) ||
      (f.id === 'w4159701' && index >= 5 && index <= 8)
    repeat(6, 1.985, 1.86, (s, t) => {
      // The kerb island at Old Field has tapered lines instead of centre dashes.
      const at = start + s * d
      if (f.id === oldFieldPaint.road && at >= oldFieldPaint.from && at < oldFieldPaint.to) return
      // The parked row opposite Clare Road and the approach to its crossing.
      if (f.id === 'w44960951' && ((index === 3 && s * d > d - 18) || (index === 4 && s * d < 87))) return
      if (worn) band(-0.039, 0.039, y + 0.006, 'marking:#8d8c82', s, t)
      else band(-0.055, 0.055, y + 0.006, 'marking:#d9d7c7', s, t)
    })
  }
  // Drop the pavement at junctions. Keep separately modelled approaches
  // flush so their own crossings and apron surfaces take priority.
  if (road && !bridge && !/^(trunk|motorway)/.test(tags.highway)) {
    for (const side of [-1, 1]) {
      const r = half * side
      if (!raisedFootway(f, index, side, section, k)) {
        if (
          tags.sidewalk !== 'no' &&
          tags.sidewalk !== 'separate' &&
          tags.sidewalk !== (side < 0 ? 'right' : 'left')
        )
          band(r, r + side * (arterial ? 1.88 : localFootway), -0.037, 'pavement:#cbc5b9')
        band(r, r + side * 0.198, -0.031, 'stone:#a49b8e')
        band(r, r + side * 0.039, -0.026, 'asphalt:#655f58')
      }
      if (exit)
        for (const inset of exit.lines) {
          const offset = side * (half - inset)
          const from = andrew && !index ? andrewStart(side) / d : 0
          band(offset - 0.023, offset + 0.023, y + 0.01, 'marking:#ccb15e', from)
        }
    }
  }
  if (f.id === 'w1530338643') {
    millFootways(k, a, b, half, point, start)
    petersfieldStreet(k, a, b, half, point)
  }
  if (f.id === 'w3987082' && index === 1) cemeteryDrive(k, a, b)
  if (f.id === 'w3987087' && index === points.length - 2) millJunction(k, b, a, half, false)
  if (f.id === 'w3987083' && index === 0) millJunction(k, a, b, half, true)
}

function frontage(b: Feature, nearby: Span[]) {
  const { front, road } = streetFrontage(b, nearby, partyWalls, buildingDetails.has)
  if (road) {
    const { f, index } = road
    const { highway, sidewalk, bridge } = f.tags
    if (highway === 'residential' && sidewalk !== 'no' && sidewalk !== 'separate' && !bridge) {
      return {
        front,
        pavement: {
          p: f.points[index],
          q: f.points[index + 1],
          edge: roadWidth(f) / 2 + footWidth(f),
          sidewalk,
        },
      }
    }
  }
  return { front }
}

type Tile = {
  buildings: Feature[]
  grass: Feature[]
  water: Feature[]
  squares: Feature[]
  spans: Span[]
  fences: [Vec2, Vec2][]
  edges: [Vec2, Vec2][]
  places: string[]
  left: number
  right: number
  back: number
  forward: number
}

const cells = new Map<string, Tile>()
const roads = new Map<string, Span[]>()

function distanceSq(c: Tile, x: number, z: number) {
  const dx = Math.max(c.left - x, 0, x - c.right),
    dz = Math.max(c.back - z, 0, z - c.forward)
  return dx * dx + dz * dz
}

function nearbyRoads(key: string) {
  return roads.get(key.split(':')[1]) ?? []
}

// Keep the survey, exports and individual buildings on the full painter.
// Checking membership here mustn't plan any houses outside the selection.
function streetSections(c: Tile, sections: (k: Kit, distant: boolean) => Iterator<void>) {
  const homes = c.buildings.some((b) => !placeHomes.has(b.id) && homePlans.has(b.id))
  return {
    ...inSections((k) => sections(k, false)),
    distantSections: homes ? (k: Kit) => sections(k, true) : undefined,
    terraceBounds: homes
      ? {
          x: (c.left + c.right) / 2,
          z: (c.back + c.forward) / 2,
          radius: Math.hypot(c.right - c.left, c.forward - c.back) / 2,
        }
      : undefined,
  }
}

function paintBuilding(k: Kit, b: Feature, nearby: Span[]) {
  const home = painters.get(placeHomes.get(b.id) ?? '')?.homes?.[b.id]
  if (home) return home(k, b)
  const { front, pavement } = frontage(b, nearby)
  regionalBuilding(k, b, front, pavement)
}

// Keep the district's street context for doorways without painting scenery.
export function paintRegionalBuilding(k: Kit, id: string) {
  for (const [key, cell] of cells) {
    const b = cell.buildings.find((b) => b.id === id)
    if (b) return paintBuilding(k, b, nearbyRoads(key))
  }
}

function chunks() {
  const size = 135
  function bucket(left: number, back: number, right: number, forward: number) {
    const x = Math.floor(((left + right) * 0.5) / size),
      z = Math.floor(((back + forward) * 0.5) / size)
    // A long river polygon should never keep a dense city block resident.
    return tile(
      (right - left > size || forward - back > size ? 'area:' : 'block:') + x + ',' + z,
      left,
      back,
      right,
      forward
    )
  }
  function tile(key: string, left: number, back: number, right: number, forward: number) {
    let cell = cells.get(key)
    if (!cell) {
      cell = {
        buildings: [],
        grass: [],
        water: [],
        squares: [],
        spans: [],
        fences: [],
        edges: [],
        places: [],
        left,
        right,
        back,
        forward,
      }
      cells.set(key, cell)
    } else {
      cell.left = Math.min(cell.left, left)
      cell.right = Math.max(cell.right, right)
      cell.back = Math.min(cell.back, back)
      cell.forward = Math.max(cell.forward, forward)
    }
    return cell
  }
  for (const [a, b] of perimeter) {
    bucket(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])).edges.push([
      a,
      b,
    ])
  }
  const squares = region.roads.filter((f) => isStationSquare(f) || isEddingtonSquare(f) || f.id === quayside)
  for (const kind of ['buildings', 'grass', 'water', 'squares'] as const) {
    for (const f of kind === 'squares' ? squares : region[kind]) {
      if (f.points.length < 3) continue
      let left = Infinity,
        back = Infinity,
        right = -Infinity,
        forward = -Infinity
      for (const [x, z] of f.points) {
        left = Math.min(x, left)
        back = Math.min(z, back)
        right = Math.max(x, right)
        forward = Math.max(z, forward)
      }
      bucket(left, back, right, forward)[kind].push(f)
    }
  }
  for (const rail of [false, true])
    for (const f of rail ? region.railways : region.roads) {
      if (f.tags.tunnel === 'yes') continue
      let start = 0
      for (let index = 0; index < f.points.length - 1; index++) {
        const a = f.points[index],
          b = f.points[index + 1],
          d = length(a, b)
        if (d < 0.01) continue
        const span = { f, index, start, rail }
        start += d
        const left = Math.min(a[0], b[0]),
          back = Math.min(a[1], b[1])
        const right = Math.max(a[0], b[0]),
          forward = Math.max(a[1], b[1])
        const owner = bucket(left, back, right, forward)
        owner.spans.push(span)
        // Keep the mapped span's bucket and road lookup. The same bucket
        // paints its extended ramps and must be ready on arrival there.
        if (!rail) expandDeckBounds(owner, f, index)
        if (rail || (!streets.has(f.tags.highway) && f.tags.highway !== 'pedestrian')) continue
        for (let x = Math.floor((left - 24) / size); x <= Math.floor((right + 24) / size); x++)
          for (let z = Math.floor((back - 24) / size); z <= Math.floor((forward + 24) / size); z++) {
            const key = x + ',' + z
            if (!roads.has(key)) roads.set(key, [])
            roads.get(key)!.push(span)
          }
      }
    }
  // Each ground streams by itself. A painter that arrives late then redraws
  // its own ground and leaves the houses beside it alone.
  for (const [name, { bounds }] of places) if (bounds) tile('place:' + name, ...bounds).places.push(name)
  // The reserve polygons have transverse caps at crossings. Leave
  // those open for the tracks and restore the fence below raised decks.
  for (const [a, b] of railFenceJoins)
    bucket(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])).fences.push([
      a,
      b,
    ])
  const tracks = region.railways.flatMap((f) => f.points.slice(1).map((q, i) => [f.points[i], q] as const))
  for (const f of region.railReserves)
    for (const ring of [f.points, ...(f.holes ?? [])]) {
      ring.forEach((a, i) => {
        const b = ring[(i + 1) % ring.length],
          d = length(a, b)
        if (d < 0.1) return
        const left = Math.min(a[0], b[0]),
          back = Math.min(a[1], b[1])
        const right = Math.max(a[0], b[0]),
          forward = Math.max(a[1], b[1])
        if (
          tracks.some(([p, q]) => {
            if (
              Math.max(p[0], q[0]) < left - 1.6 ||
              Math.min(p[0], q[0]) > right + 1.6 ||
              Math.max(p[1], q[1]) < back - 1.6 ||
              Math.min(p[1], q[1]) > forward + 1.6
            )
              return false
            const cross = (u: Vec2, v: Vec2, w: Vec2) =>
              (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0])
            return (
              (cross(a, b, p) * cross(a, b, q) < 0 && cross(p, q, a) * cross(p, q, b) < 0) ||
              nearest(...p, a, b) < 2.25 ||
              nearest(...q, a, b) < 2.25 ||
              nearest(...a, p, q) < 2.25 ||
              nearest(...b, p, q) < 2.25
            )
          })
        )
          return
        bucket(left, back, right, forward).fences.push([a, b])
      })
    }
  return Array.from(cells, ([key, c]) => ({
    key,
    detail: buildingDetails.tile(
      c.buildings,
      packsFor([
        ...c.places,
        ...c.buildings.flatMap((b) => placeHomes.get(b.id) ?? []),
        ...c.spans.flatMap((span) => spanPlace(span) ?? []),
      ])
    ),
    // The neighbourhood centre moves in 45 m increments. Keep one extra
    // interval beyond the visible fog range so a walking turn never reveals
    // a missing strip. Distance uses the complete bounds of each feature.
    near(x: number, z: number, radius = 344) {
      return distanceSq(c, x, z) < radius ** 2
    },
    distance(x: number, z: number) {
      return Math.sqrt(distanceSq(c, x, z))
    },
    ...streetSections(c, function* (k, distant) {
      // Clipping a whole neighbourhood to the survey can take longer than
      // a streaming slice, even on a tile with no buildings. Keep each
      // yield outside the height frame so work can be paused or cancelled.
      for (const f of c.grass) {
        terrain(k, () => {
          const field = ['meadow', 'farmland', 'grassland'].includes(f.tags.landuse)
          // The rough grass east of Horse Chestnut Avenue is paler than
          // the lawns. Its tall margins are in places/chestnutMeadow.ts.
          const finish = f.id === 'w1178636690' ? 'grass:#9cb774' : field ? 'grass:#9cac59' : 'grass:#78a556'
          for (const part of dryGrass(f)) plane(k, part, field ? -0.054 : -0.046, finish)
        })
        yield
      }
      for (const f of c.water) {
        if (camWater(f)) {
          // Match the central water plane at the upstream survey joint.
          const offset = f.points[0][1] > 1310 ? 0.015 : 0.025
          absolute(k, () => plane(k, f, (x, z) => camLevel(z, x) - offset, 'water:#365854'))
        } else
          terrain(k, () => {
            if (f.id !== 'w784275647') return plane(k, f, -0.025, 'water:#365854')
            for (const part of hobsonWater(f))
              plane(k, part, -0.025, part.id === f.id ? 'water:#365854' : 'water:#3f4b38')
          })
        if (f.id === lammasSpan) terrain(k, () => lammasDeck(k, f))
        yield
      }
      for (const f of c.squares) {
        terrain(k, () => {
          if (f.id === quayside) plane(k, f, -0.034, 'flags:#e3dacc')
          else if (isEddingtonSquare(f)) paveEddingtonSquare(k, f)
          else paveStationSquare(k, f)
          if (f.id === 'w1442894849') stationRoadApron(k)
        })
        yield
      }
      for (const name of c.places) {
        const parts = painters.get(name)?.paint?.(k)
        if (parts) yield* parts
        yield
      }
      for (let i = 0; i < c.spans.length; ) {
        terrain(k, () => {
          // A place can add kerbs, bays and paint to its own ways, so take fewer of those at once.
          for (let work = 0; work < 8 && i < c.spans.length; i++) {
            work += placeWays.has(c.spans[i].f.id) ? 4 : 1
            ribbon(k, c.spans[i])
          }
        })
        yield
      }
      if (key === collegeTile) yield* collegeGrounds(k)
      if (c.edges.length || c.fences.length) {
        terrain(k, () => {
          if (c.edges.length) paintPerimeter(k, c.edges, cells)
          for (const [a, b] of c.fences) {
            const d = length(a, b),
              count = Math.ceil(d / 3.2),
              iron = 'metal:#354145'
            // Follow the grade between posts, including on long rail reserves.
            const dx = (b[0] - a[0]) / count,
              dz = (b[1] - a[1]) / count
            const yaw = Math.atan2(-dz, dx)
            for (let i = 0; i < count; i++) {
              const x = a[0] + i * dx,
                z = a[1] + i * dz
              for (const h of [0.46, 1.04])
                k.box(x + dx / 2, h, z + dz / 2, d / count + 0.023, 0.062, 0.051, iron, 0, yaw)
              k.box(x, 0.504, z, 0.084, 1.221, 0.077, iron, 0, yaw)
            }
          }
        })
        yield
      }
      const nearby = nearbyRoads(key)
      // The first home of a street needs those beside it. Plan them all before the first is drawn.
      yield* homePlans.prepare(c.buildings)
      yield* blockPlans.prepare(c.buildings)
      for (const b of c.buildings) {
        const level = foundationLevel(b)
        // One long terrace would hold up several frames.
        const row = placeHomes.has(b.id) ? undefined : homeRow(b)
        if (row?.length)
          for (const home of row) {
            rigid(k, level, () => paintHome(k, home, distant))
            yield
          }
        else {
          rigid(k, level, () => paintBuilding(k, b, nearby))
          yield
        }
      }
    }),
  }))
}

export const regionalDistricts = chunks()

// Keep the offline modeller on the same ownership map and frontage as the
// streaming districts. This iterator is tree-shaken out of the player.
export function* regionalModels() {
  for (const [key, { buildings, spans, squares }] of cells) {
    const nearby = nearbyRoads(key)
    yield { key, buildings, spans, squares, paint: (k: Kit, b: Feature) => paintBuilding(k, b, nearby) }
  }
}

// The OSM extract contains both individual trees and larger wooded areas.
// Fill in the latter only behind the playable edge. Reuse the road tiles
// above so that a path running through a wood still has a clear sightline.
// The surveyed college trees also stand inside the edge. Add them first so
// that the fill keeps clear of them.
export function outerWood(i: number, j: number, width: number, measured: Marker[]) {
  const x0 = i * width,
    z0 = j * width
  // A surveyed tree takes the place of the plain mapped one at the same spot.
  for (const tree of placeTrees) {
    const [x, z] = tree.point
    if (x < x0 || x >= x0 + width || z < z0 || z >= z0 + width) continue
    const mapped = measured.findIndex(
      ({ id, point: [a, b] }) => id[0] === 'r' && (x - a) ** 2 + (z - b) ** 2 < 1.44
    )
    if (mapped < 0) measured.push(tree)
    else measured[mapped] = tree
  }
  for (const tree of collegeTrees) {
    const [x, z] = tree.point
    if (x >= x0 && x < x0 + width && z >= z0 && z < z0 + width) measured.push(tree)
  }
  if (withinCity(x0 + width / 2, z0 + width / 2, width * 0.71)) return
  const nearby = Array.from(cells.values()).filter(
    (c) => c.left < x0 + width + 11 && c.right > x0 - 11 && c.back < z0 + width + 11 && c.forward > z0 - 11
  )
  const woods = nearby.flatMap((c) =>
    c.grass.filter(({ tags: t }) => t.natural === 'wood' || t.natural === 'scrub' || t.landuse === 'forest')
  )
  if (!woods.length) return
  const r = rng(i * 4096 + j)
  const step = width / 8
  for (let u = 0; u < 8; u++)
    for (let v = 0; v < 8; v++) {
      const x = x0 + (u + 0.17 + r(0.66)) * step,
        z = z0 + (v + 0.17 + r(0.66)) * step
      if (withinCity(x, z)) continue
      const wood = woods.find((f) => occupies(x, z, f))
      if (!wood || measured.some(({ point: [a, b] }) => (x - a) ** 2 + (z - b) ** 2 < 16)) continue
      if (
        nearby.some((c) =>
          c.spans.some(
            ({ f, index, rail }) =>
              nearest(x, z, f.points[index], f.points[index + 1]) < (rail ? 3.5 : roadWidth(f) * 0.5 + 1.6) ** 2
          )
        )
      )
        continue
      const scrub = wood.tags.natural === 'scrub'
      measured.push({
        id: 'f' + Math.floor(r(2 ** 31)),
        point: [x, z],
        tags: { height: String(scrub ? 2 + r(2.1) : 9.1 + r(5.6)) },
      })
    }
}
