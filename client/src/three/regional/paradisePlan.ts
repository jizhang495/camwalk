import type { Vec2 } from '../../geo'
import { terrainHeight } from '@camwalk/shared'
import { region } from '../../geo/region'
import { frameOf, solidBox, solidQuad, type Solid } from './solidSpans'

// Parts of Paradise Street, Grafton Street and James Street that stand outside
// the mapped outlines, and the ways that lead under their upper floors. Plans
// hold no drawing code, because the route planner loads them first. The
// painters use the same figures. Points of a plan are [metres along the front,
// metres behind it], from the left end of the front as seen from the street.
type Front = { id: string; edge: number; count: number }
const points = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []
/** Point of a plan to a place on the map. */
const place = (p: Vec2[], edge: number) => {
  const a = p[edge],
    b = p[(edge + 1) % p.length],
    l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return ([s, d]: Vec2): Vec2 => [a[0] + s * u + d * v, a[1] + s * v - d * u]
}

/** The six columns of Guthrie Court: their middles along the front, their width, and how far they stand out. */
export const columns = { at: [0.46, 2.92, 5.2, 13.91, 16.19, 18.65], w: 0.9, out: 0.32 }

/** 20 to 27 Paradise Street: brick bays, and between them the car ports with their round posts. */
export const mews = {
  id: 'w171152268', edge: 3, count: 7,
  ports: [[2.6, 8.5], [11.5, 18.5], [21.5, 28.5], [31.5, 37.6]] as Vec2[],
  posts: [4.6, 6.5, 13.8, 16.2, 23.8, 26.2, 33.5, 35.6],
  deep: 4.6,
  low: 2.3,
}
/** 80 to 86 Paradise Street: brick fins [left, right, front] before one long back wall. */
export const metalRow = {
  id: 'w172020423', edge: 3, count: 15,
  fins: [[-7.86, -7.44, -2.46], [-4.2, -3.76, -2.42], [-0.42, 0.02, -1.2], [3.34, 3.76, 0], [6.4, 6.84, 0.62]] as [number, number, number][],
  fin: 1.15,
  back: 3.2,
  low: 2.9,
}
/** 37 to 41 Paradise Street: the way through to the yard. */
export const passage = { id: 'w171152274', edge: 3, count: 6, l: 9.1, r: 12.1, low: 2.42 }

/** 35 to 37 James Street: the white house at the left stands back behind three lengths of railing. */
export const area = { id: 'w171900536', edge: 3, count: 4, w: 5.6, set: 1.2, rails: [[0.05, 0.95], [1.95, 4.05], [5.05, 5.5]] as Vec2[] }

/** The canopy before the south front of Grafton House, on slim posts. */
export const canopy = { id: 'w171900557', edge: 0, count: 9, l: 6.4, r: 12.6, out: 1.6, bays: 3 }
/** Two low brick planters before 37 to 41 Paradise Street: middle and width. */
export const planters: Vec2[] = [[8.2, 1.6], [19.4, 1]]

const has = ({ id, count }: Front) => {
  const p = points(id)
  return p.length === count ? p : undefined
}

/** Walking outlines of the buildings with open ground floors. */
function rings(): [string, Vec2[]][] {
  const result: [string, Vec2[]][] = []
  const m = has(mews)
  if (m) {
    const at = place(m, mews.edge),
      { deep } = mews
    result.push([mews.id, [m[3], ...mews.ports.flatMap(([l, r]) => [at([l, 0]), at([l, deep]), at([r, deep]), at([r, 0])]), m[4], m[5], m[6], m[0], m[1], m[2]]])
  }
  const q = has(metalRow)
  if (q) {
    const at = place(q, metalRow.edge)
    // From the right end of the front round the back to the left side.
    result.push([metalRow.id, [at([-7.74, metalRow.back]), at([8.33, metalRow.back]), q[8], q[9], q[10], q[11], q[12], q[13]]])
  }
  const s = has(passage)
  if (s) {
    const at = place(s, passage.edge)
    result.push([passage.id, [s[3], at([passage.l, 0]), at([passage.l, 10.76]), s[2]]])
  }
  const h = has(area)
  if (h) {
    const at = place(h, area.edge)
    result.push([area.id, [at([0, area.set]), at([area.w, area.set]), at([area.w, 0]), h[0], h[1], h[2]]])
  }
  return result
}
export const paradiseRings = rings()

/** Solids beside those outlines. */
function solids(): Solid[] {
  const result: Solid[] = []
  const g = points('w171152273')
  if (g.length === 10)
    columns.at.forEach((x, i) => {
      const w = Math.hypot(g[8][0] - g[7][0], g[8][1] - g[7][1])
      result.push(solidBox(`w171152273-column-${i}`, frameOf(g[7], g[8]), x - w / 2, columns.out / 2 - 0.1, columns.w, columns.out + 0.2, 7))
    })
  const m = has(mews)
  if (m) {
    const w = Math.hypot(m[4][0] - m[3][0], m[4][1] - m[3][1])
    mews.posts.forEach((x, i) => result.push(solidBox(`${mews.id}-post-${i}`, frameOf(m[3], m[4]), x - w / 2, -0.42, 0.34, 0.34, mews.low)))
  }
  const q = has(metalRow)
  if (q) {
    const [a, b] = [q[3], q[4]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    metalRow.fins.forEach(([l, r, d], i) =>
      result.push(solidBox(`${metalRow.id}-fin-${i}`, frameOf(a, b), (l + r) / 2 - w / 2, -d - metalRow.fin / 2, r - l, metalRow.fin, metalRow.low))
    )
    const at = place(q, metalRow.edge)
    // The gate and the wall at the west side, and the wall at the east side.
    result.push(solidQuad(`${metalRow.id}-gate`, [at([-7.86, -1.4]), at([-7.6, -1.4]), at([-7.5, 3.3]), at([-7.76, 3.3])], metalRow.low))
    result.push(solidQuad(`${metalRow.id}-corner`, [at([6.84, 0.8]), at([8.39, 1.86]), at([8.2, 2.05]), at([6.65, 1])], metalRow.low))
    result.push(solidQuad(`${metalRow.id}-east`, [at([8.05, 1.86]), at([8.39, 1.86]), at([8.33, 3.3]), at([8, 3.3])], metalRow.low))
  }
  const s = has(passage)
  if (s) {
    const at = place(s, passage.edge),
      { r } = passage
    result.push(solidQuad(`${passage.id}-west`, [at([r, 0]), at([24.82, 0]), at([24.83, 8.82]), at([r, 8.85])], 6))
    result.push(solidQuad(`${passage.id}-west-back`, [at([r, 8.7]), at([23.18, 8.7]), at([23.15, 10.71]), at([r, 10.76])], 4))
  }
  if (s) {
    const w = Math.hypot(s[4][0] - s[3][0], s[4][1] - s[3][1])
    planters.forEach(([x, wide], i) => result.push(solidBox(`${passage.id}-planter-${i}`, frameOf(s[3], s[4]), x - w / 2, 0.22, wide, 0.42, 0.9)))
  }
  const h = has(area)
  if (h) {
    const w = Math.hypot(h[0][0] - h[3][0], h[0][1] - h[3][1])
    area.rails.forEach(([l, r], i) => result.push(solidBox(`${area.id}-rail-${i}`, frameOf(h[3], h[0]), (l + r) / 2 - w / 2, -0.1, r - l, 0.1, 1.1)))
  }
  const c = has(canopy)
  if (c) {
    const w = Math.hypot(c[1][0] - c[0][0], c[1][1] - c[0][1]),
      { l, r, out, bays } = canopy
    for (let i = 0; i <= bays; i++) result.push(solidBox(`${canopy.id}-post-${i}`, frameOf(c[0], c[1]), l + 0.17 + ((r - l - 0.34) * i) / bays - w / 2, out - 0.04, 0.32, 0.12, 2.9))
  }
  return result
}
export const paradiseSolids = solids()

/** The floors over those ways, as ceilings for the camera. */
function ceilings() {
  const result: { roof: Vec2[]; low: number; high: number }[] = []
  const over = (at: (p: Vec2) => Vec2, ring: Vec2[], low: number, high: number) => {
    const roof = ring.map(at),
      floor = terrainHeight(...roof[0])
    result.push({ roof, low: floor + low, high: floor + high })
  }
  const m = has(mews)
  if (m) for (const [l, r] of mews.ports) over(place(m, mews.edge), [[l, 0.1], [r, 0.1], [r, mews.deep], [l, mews.deep]], mews.low, 6)
  const q = has(metalRow)
  if (q) {
    const at = place(q, metalRow.edge),
      { fins, back, low } = metalRow
    fins.slice(0, -1).forEach(([l, , d], i) => over(at, [[l, d + 0.2], [fins[i + 1][0], d + 0.2], [fins[i + 1][0], back], [l, back]], low, 9))
  }
  const s = has(passage)
  if (s) over(place(s, passage.edge), [[passage.l, 0.05], [passage.r, 0.05], [passage.r, 10.6], [passage.l, 10.6]], passage.low, 5.3)
  return result
}
export const paradiseCeilings = ceilings()
