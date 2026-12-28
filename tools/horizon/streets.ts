import { terrainHeight } from '@camwalk/shared'
import { Color, ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../client/src/geo'
import { regionalDeck } from '../../client/src/three/regional/bridgeDecks'
import { isEddingtonSquare, paveEddingtonSquare } from '../../client/src/three/regional/eddington'
import { onHillsApproach, raisedFootway } from '../../client/src/three/regional/footways'
import { on } from '../../client/src/three/regional/places/plans/stationRoad'
import { footWidth, roadSection, streets } from '../../client/src/three/regional/roadSection'
import { roadFinish, walkFinish } from '../../client/src/three/regional/roadFinish'
import {
  footTar,
  north,
  northBack,
  slabs,
  south,
  southBack,
  tar,
} from '../../client/src/three/regional/stationRoadParts'
import {
  isStationSquare,
  paveStationSquare,
  stationRoadApron,
} from '../../client/src/three/regional/stationSquare'
import { terrainBreaks, drapeTriangle } from '../../client/src/three/terrainDrape'
import { representative } from '../materials/representative'
import type { Point, RGB, TriangleSink } from './types'

type Span = { f: Feature; index: number; start: number; rail: boolean }

// A mapped segment can be longer than the centimetre grid of a tile.
// Keep the owner intact, but distribute its existing survey triangles by
// centroid. No duplicate faces or artificial seams at the tile edges.
export function locateStreet(
  span: Span,
  width: number,
  place: (x: number, z: number, paint: (emit: TriangleSink) => void) => void
) {
  const a = span.f.points[span.index],
    b = span.f.points[span.index + 1]
  if (Math.abs(a[0] - b[0]) <= width && Math.abs(a[1] - b[1]) <= width) {
    place((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (emit) => reduceStreet(span, emit))
    return
  }
  reduceStreet(span, (p, q, r, rgb) => {
    place((p[0] + q[0] + r[0]) / 3, (p[2] + q[2] + r[2]) / 3, (emit) => emit(p, q, r, rgb))
  })
}
const colours = new Map<string, RGB>()
function reflectance(finish: string) {
  let rgb = colours.get(finish)
  if (!rgb) {
    const [map, tint] = finish.split(':')
    rgb = representative(map, new Color(tint))
    colours.set(finish, rgb)
  }
  return rgb
}

// The ground infill is 85–100 mm below grade. A chord across a crest can
// disappear into it. Check the actual breaks of the survey, including its
// diagonals. Keep straight runs flat and split uneven ones across the road.
function uneven(a: Point, b: Point) {
  let split = false
  terrainBreaks({ x: a[0], z: a[2] }, { x: b[0], z: b[2] }, (t) => {
    const x = a[0] + (b[0] - a[0]) * t
    const z = a[2] + (b[2] - a[2]) * t
    if (Math.abs(terrainHeight(x, z) - a[1] - (b[1] - a[1]) * t) > 0.04) split = true
  })
  return split
}

function ribbon(
  row: (t: number) => Point[],
  finishes: string[],
  from: number,
  to: number,
  length: number,
  emit: TriangleSink
) {
  const colours = finishes.map(reflectance)
  const at = (t: number) => row(t).map(([x, , z]): Point => [x, terrainHeight(x, z), z])
  function patch(t: number, u: number, a: Point[], b: Point[]) {
    // The two kerbs and both backs of pavement share each cut. This avoids
    // long, thin triangles and keeps adjoining materials free of T junctions.
    if ((u - t) * length > 3 && a.some((p, i) => uneven(p, b[i]) || (i > 0 && uneven(a[i - 1], b[i])))) {
      const v = (t + u) / 2,
        mid = at(v)
      patch(t, v, a, mid)
      patch(v, u, mid, b)
      return
    }
    for (let i = 0; i < colours.length; i++) {
      emit(a[i], a[i + 1], b[i + 1], colours[i])
      emit(a[i], b[i + 1], b[i], colours[i])
    }
  }
  patch(from, to, at(from), at(to))
}

// Closed highways at the station, Eddington and Quayside are areas. The
// mapped perimeter isn't another street (at Quayside it overhangs the Cam).
const quayside = 'w128363757'
export function reduceSquare(f: Feature, emit: TriangleSink) {
  // Only eight irregular areas, so follow the same surveyed ground faces
  // as their close-range painters without retaining UVs or accessory strips.
  const k = {
    tri(a: Point, b: Point, c: Point, finish: string) {
      const colour = reflectance(finish)
      drapeTriangle(a, b, c, (p, q, r) => emit(p, q, r, colour))
    },
  }
  if (isStationSquare(f)) {
    paveStationSquare(k, f)
    if (f.id === 'w1442894849') {
      // Just the principal apron. Omit the inset drain and narrow kerb.
      stationRoadApron({
        tri(a, b, c, finish) {
          if (a[1] === 0) k.tri(a, b, c, finish)
        },
      })
    }
  } else if (isEddingtonSquare(f)) paveEddingtonSquare(k, f)
  else if (f.id === quayside) {
    const ring = f.points.map(([x, z]) => new Vector2(x, z))
    const points = f.points.map(([x, z]): Point => [x, -0.034, z])
    for (const [a, b, c] of ShapeUtils.triangulateShape(ring, []))
      k.tri(points[a], points[c], points[b], 'flags:#e3dacc')
  }
}

// Station Road has asymmetric surveyed kerbs. The standard mapped width
// misses the south side by nearly three metres from Hills Road to Tenison.
function stationRoad(start: number, end: number, emit: TriangleSink) {
  function row(s: number) {
    return [northBack, north, south, southBack].map((offset): Point => {
      const [x, z] = on(s, offset(s))
      return [x, 0, z]
    })
  }
  let from = start
  for (const s of [12, 45.2, 60, 165, 180, 200, 222, end]) {
    if (s <= from || s > end) continue
    ribbon(row, [slabs, tar, footTar], from, s, 1, emit)
    from = s
  }
}

// Keep the same span ownership and mitres as Region.ribbon. At hundreds
// of metres one broad surface replaces sleepers, markings and kerb faces.
export function reduceStreet({ f, index, start, rail }: Span, emit: TriangleSink) {
  const { id, tags } = f
  if (tags.tunnel === 'yes' || id === quayside || isStationSquare(f) || isEddingtonSquare(f)) return
  // Already covered by the central courts, boardwalk or Hills Road deck.
  if (id === 'w136330917' || id === 'w165737343' || id === 'w1421108252' || onHillsApproach(f, index)) return
  const finish = roadFinish(f, rail, index)
  const deck = regionalDeck(f, index)
  if (deck) {
    // The ground survey deliberately removes bridges. These points already
    // include the absolute deck level, crossfall and approach ramps.
    const colour = reflectance(finish)
    for (const { a, b, c, d } of deck) {
      emit(a, b, c, colour)
      emit(a, c, d, colour)
    }
    return
  }
  const section = roadSection(f, index, rail)
  const { point, d, half, bends } = section
  if (id === 'w134578407') return stationRoad(start, start + d, emit)
  const road = !rail && streets.has(tags.highway)
  const bridge = tags.bridge && tags.bridge !== 'no'
  const width =
    road && !bridge && !/^(trunk|motorway)/.test(tags.highway) && !/^(no|separate)$/.test(tags.sidewalk)
      ? footWidth(f)
      : 0
  const offsets = [-half, half],
    finishes = [finish]
  if (width && tags.sidewalk !== 'right') {
    const walk = walkFinish(id, index, -1)
    if (id === 'w3217814' && (index === 8 || index === 9)) {
      // The lower Carter ramp diverges by over a metre. Replace the fixed
      // strip with the walking surface, flattening the divider into the walk.
      raisedFootway(f, index, -1, section, undefined, (a, b, c, d) => {
        const along = (p: Point, q: Point, t: number): Point => [
          p[0] + (q[0] - p[0]) * t,
          0,
          p[2] + (q[2] - p[2]) * t,
        ]
        const length = Math.hypot(d[0] - a[0], d[2] - a[2])
        ribbon((t) => [along(b, c, t), along(a, d, t)], [walk], 0, 1, length, emit)
      })
    } else {
      offsets.unshift(-half - width)
      finishes.unshift(walk)
    }
  }
  if (width && tags.sidewalk !== 'left') {
    offsets.push(half + width)
    finishes.push(walkFinish(id, index, 1))
  }
  const row = (t: number) => offsets.map((r) => point(t, r, 0))
  let from = 0
  for (const to of bends ? [...bends, 1] : [1]) {
    ribbon(row, finishes, from, to, d, emit)
    from = to
  }
}
