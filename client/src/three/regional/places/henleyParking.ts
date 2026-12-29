import type { Vec2 } from '../../../geo'
import { absolute, terrain, type Kit } from '../../kit'
import { yawOf } from '../../roadPlan'
import { clipTerrainPolygon, type GroundPoint } from '../../terrainDrape'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { panelVan } from '../panelVan'
import { paintYard, stripe } from '../yardParts'
import {
  aisles,
  at,
  bollards,
  cars,
  crossStart,
  depth,
  front,
  lamps,
  left,
  pitch,
  vans,
} from './plans/henleyParking'

// In front of Halfords and Furniture Village, 25 June 2021.
// https://www.geograph.org.uk/photo/6883140. The EA 1 m ground falls
// about 0.34 m from the aisle to the doors. Drape every paving run and
// keep the mapped service and footway ribbons above the infill.
const lane = 'asphalt:#c6c1b7'
const tarmac = 'asphalt:#aeaaa3'
const worn = 'marking:#b1a998'
const chalk = 'marking:#c4bda8'
const bend = left.u + left.count * pitch

function court(k: Kit, l: number, r: number, a: number, b: number, y = -0.032, finish = lane) {
  k.convexGround([at(l, a), at(l, b), at(r, b), at(r, a)], y, finish)
}

function forecourt(k: Kit) {
  // The shop line turns slightly at the unit boundary. A flush concrete
  // channel fronts the walkway with a break along the asphalt cross path.
  const slabs: Vec2[] = [at(left.u, 0), front[0], front[1], at(50.65, -1.32), at(50.65, 8.04), at(left.u, 8.04)]
  pave(k, slabs, -0.031, 'flags:#e3dacc')
  terrain(k, () => {
    for (const [l, r] of [
      [left.u, 23.87],
      [25.82, 50.65],
    ]) {
      court(k, l, r, 8.04, 8.23, -0.022, 'pavement:#c1b9a9')
      court(k, l, r, 8.23, 8.33, -0.022, 'asphalt:#787672')
    }
    court(k, 23.87, 25.82, 8.04, 8.33)
    court(k, left.u, 50.65, 8.33, left.v)
    // The two service aisles turn into w1361715777 near the camera.
    // Stop the double row before that turn. Leave a continuous path
    // for w118626538 between the perpendicular rows and the cross aisle.
    court(k, left.u, bend, left.v + 2 * depth, 31.72)
    court(k, bend, 50.65, left.v, crossStart)
    court(k, bend, 50.65, crossStart + 4 * pitch, 31.72)
    let from = bend
    for (const [u, n] of aisles) {
      court(k, from, u, crossStart, crossStart + 4 * pitch)
      from = u + n * depth
    }
    court(k, from, 50.65, crossStart, crossStart + 4 * pitch)
  })
  stripe(k, front, [-11.63, 15.13], 25.32, { dash: 2.76, gap: 3.24, wide: 0.11, y: -0.01, finish: worn })
}

// Shade the asphalt itself. The centre is dark under the chassis and
// each side falls off to the ordinary asphalt tint at the painted line.
// Carry the light through terrain cuts as in the Clare Hall forecourt.
const vehicles = [...cars, ...vans]
function stall(k: Kit, u: number, v: number, across: boolean) {
  const [x, z] = at(u, v)
  const vehicle = vehicles.find(({ at: [a, b] }) => Math.abs(x - a) + Math.abs(z - b) < 0.01)
  const corners = (w: number, d: number) => [
    at(u - w, v - d),
    at(u - w, v + d),
    at(u + w, v + d),
    at(u + w, v - d),
  ]
  const ring = (width: number, length: number) =>
    across ? corners(length / 2, width / 2) : corners(width / 2, length / 2)
  const rim = ring(pitch, depth)
  if (!vehicle) return k.convexGround(rim, -0.012, tarmac)
  const inner = ring(1.65, 'scale' in vehicle ? 3.6 * vehicle.scale : 4.04).map(
    ([a, b]): GroundPoint => [a, 0.13, b]
  )
  const outer = rim.map(([a, b]): GroundPoint => [a, 1, b])
  const onGround = ([a, , b]: GroundPoint): GroundPoint => [a, k.ground(a, b) - 0.012, b]
  const draw = (a: GroundPoint, b: GroundPoint, c: GroundPoint) =>
    k.tri(onGround(a), onGround(b), onGround(c), tarmac, undefined, [a[1], b[1], c[1]])
  absolute(k, () => {
    clipTerrainPolygon(inner, draw)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      clipTerrainPolygon([outer[i], outer[j], inner[j], inner[i]], draw)
    }
  })
}

// Worn white paint at the heads and ends of the bays, with the
// dividers trimmed against it. The bays lie just below tyre level.
function parking(k: Kit, u: number, v: number, count: number, banks: number, across: boolean) {
  const wide = count * pitch,
    deep = banks * depth
  const pad = (l: number, r: number, a: number, b: number, colour: string) =>
    across
      ? court(k, u + a, u + b, v + l, v + r, -0.004, colour)
      : court(k, u + l, u + r, v + a, v + b, -0.004, colour)
  terrain(k, () => {
    const r = u + (across ? deep : wide),
      b = v + (across ? wide : deep)
    const rim = [at(u, v), at(u, b), at(r, b), at(r, v)]
    for (let i = 0; i < count; i++)
      for (let j = 0; j < banks; j++) {
        const l = (i + 0.5) * pitch,
          d = (j + 0.5) * depth
        stall(k, u + (across ? d : l), v + (across ? l : d), across)
      }
    rim.forEach(([x, z], i) => {
      const [p, q] = rim[(i + 1) % 4]
      k.groundWall([x, -0.012, z], [x, -0.032, z], [p, -0.032, q], [p, -0.012, q], 'asphalt:#817c76')
    })
    for (let i = 0; i <= banks; i++)
      pad(0, wide, Math.max(0, i * depth - 0.042), Math.min(deep, i * depth + 0.042), worn)
    for (let i = 0; i <= count; i++) {
      const left = Math.max(0, i * pitch - 0.043),
        right = Math.min(wide, i * pitch + 0.043)
      for (let d = 0; d < deep; d += depth)
        pad(left, right, d + 0.042, d + depth - 0.042, i % 4 === 1 ? chalk : worn)
    }
  })
}

export default {
  *paint(k) {
    forecourt(k)
    yield
    parking(k, left.u, left.v, left.count, 2, false)
    yield
    for (const [u, banks] of aisles) {
      parking(k, u, crossStart, 4, banks, true)
      yield
    }
    terrain(k, () => {
      for (const [x, z] of bollards) {
        k.cyl(x, 0.419, z, 0.078, 0.082, 1, 'enamel:#262b31', 8)
        k.cyl(x, 0.93, z, 0.072, 0.081, 0.032, 'metal:#757a7c', 8)
      }
    })
    const yaw = yawOf(front[0], front[1])
    for (const { centre, height } of lamps) lampColumn(k, ...centre, yaw, height, 'enamel:#404449')
    yield* paintYard(k, { cars })
    for (const van of vans) {
      panelVan(k, van.at, van.yaw - Math.PI / 2, -0.012, van.body)
      yield
    }
  },
} satisfies Place
