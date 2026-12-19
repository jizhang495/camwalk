import { city, type Vec2 } from '../../geo'
import { camHeadroom } from '../bridgeProfile'
import { anchorPunts, dock, millGate, millLanding, millPoint, mooredPunts } from './millBerth'

export { camHeadroom as puntClearance }

// Half extents in boat space. The bow points towards local -Z.
const beam = 0.67,
  length = 3.7,
  radius = Math.hypot(beam, length)

type Edge = { a: Vec2; b: Vec2 }
const row = (z: number) => Math.floor(z / 16)

function indexBanks() {
  // OSM splits the water at Silver Street. Drop the shared edge so the
  // bow and stern can occupy different polygons during the crossing.
  const edges = new Map<string, Edge>()
  for (const f of city.water) {
    if (f.id !== 'w148187173' && f.id !== 'r1943297') continue
    let a = f.points.at(-1)!
    for (const b of f.points) {
      if (!edges.delete(`${b}:${a}`)) edges.set(`${a}:${b}`, { a, b })
      a = b
    }
  }
  // A single row covers the whole hull, including tips in adjacent rows.
  const rows = new Map<number, Edge[]>()
  for (const edge of edges.values()) {
    const { a, b } = edge
    const start = row(Math.min(a[1], b[1]) - radius)
    const end = row(Math.max(a[1], b[1]) + radius)
    for (let i = start; i <= end; i++) {
      if (!rows.has(i)) rows.set(i, [])
      rows.get(i)!.push(edge)
    }
  }
  return rows
}
const banks = indexBanks()

// Separating axes of a bank segment and a rectangle, in hull coordinates.
// Testing just the corners would let sharp bends cut through a gunwale.
function cutsHull(u: number, v: number, p: number, q: number) {
  if (Math.min(u, p) > beam || Math.max(u, p) < -beam) return false
  if (Math.min(v, q) > length || Math.max(v, q) < -length) return false
  return Math.abs(u * q - p * v) <= beam * Math.abs(q - v) + length * Math.abs(p - u)
}

function obstacle(x: number, z: number, yaw: number, u: number, v: number) {
  return { x, z, c: Math.cos(yaw), s: Math.sin(yaw), u, v }
}
const half = millLanding.length / 2
const fixtures = [
  obstacle(...millPoint(half, millGate.edge / 2), millLanding.yaw, half, -millGate.edge / 2),
  obstacle(-107.02, 276.89, 0, 1.95, 3.07), // Mill Lane kiosk
  obstacle(dock.x, dock.z, dock.yaw, 2.7, 1.76),
  // The fixed boats have 7.43 m cap rails. Allow the Anchor's spring
  // moorings another few centimetres to swing in the current.
  ...mooredPunts.map(({ x, z, yaw }) => obstacle(x, z, yaw, 0.671, 3.715)),
  ...anchorPunts.map(([x, z, yaw]) => obstacle(x, z, yaw, 3.73, 0.72)),
]
const firstMooring = Math.min(...fixtures.map(({ z, u, v }) => z - Math.hypot(u, v))) - radius

// Project onto the two axes of each hull. A positive gap on any axis
// separates the player's punt (c,s) from another hull or fixture (fc,fs).
export function hullGap(
  dx: number,
  dz: number,
  c: number,
  s: number,
  fc: number,
  fs: number,
  u: number,
  v: number
) {
  const cos = Math.abs(c * fc + s * fs),
    sin = Math.abs(s * fc - c * fs)
  return Math.max(
    Math.abs(dx * fc - dz * fs) - (u + cos * beam + sin * length),
    Math.abs(dx * fs + dz * fc) - (v + sin * beam + cos * length),
    Math.abs(dx * c - dz * s) - (beam + cos * u + sin * v),
    Math.abs(dx * s + dz * c) - (length + sin * u + cos * v)
  )
}

export function canFloat(x: number, z: number, yaw: number) {
  // Stay within the surveyed central reaches, before the low outer bridges.
  if (!Number.isFinite(x + z + yaw) || z < city.bounds[0][1] + radius || z > city.bounds[1][1] - radius)
    return false
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  let inside = false
  for (const { a, b } of banks.get(row(z)) ?? []) {
    const ax = a[0] - x,
      az = a[1] - z,
      bx = b[0] - x,
      bz = b[1] - z
    if (az > 0 !== bz > 0 && ax + (az * (bx - ax)) / (az - bz) > 0) inside = !inside
    if (Math.min(ax, bx) > radius || Math.max(ax, bx) < -radius) continue
    if (cutsHull(ax * c - az * s, ax * s + az * c, bx * c - bz * s, bx * s + bz * c)) return false
  }
  if (!inside) return false
  if (z >= firstMooring) {
    for (const f of fixtures) {
      if (hullGap(x - f.x, z - f.z, c, s, f.c, f.s, f.u, f.v) <= 0) return false
    }
  }

  // Check both gunwales at sub-metre intervals under arches. Include the
  // standing punter all the way to the stern, even when travelling astern.
  if (camHeadroom(x, z, radius) < Infinity) {
    for (let i = -4; i <= 4; i++) {
      const X = x + (i * length * s) / 4,
        Z = z + (i * length * c) / 4
      if (camHeadroom(X + beam * c, Z - beam * s) < 2.3) return false
      if (camHeadroom(X - beam * c, Z + beam * s) < 2.3) return false
    }
  }
  return true
}
