import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import type { OpenFloor } from './homePlan'

// dRMM's ground floor is three buildings beneath a continuous upper floor.
// The north bar (w1064072659) joins the two northern parts of this U.
// https://drmmstudio.com/project/turing-locke-hotel/
// https://www.frostslandscapes.co.uk/case-studies/saco-hyatt-centric-hotel-cambridge
// https://democracy.cambridge.gov.uk/documents/s45818/190156finalreport.pdf#page=6
export const hotelDatum = 3.94
export const hotelHeight = 14.36
export const hotelGround = new Map<Feature, OpenFloor>()
export const hotelOverhead: { roof: Vec2[]; low: number; high: number }[] = []

type Mouth = [Vec2, Vec2]
function plan(site: Feature) {
  const ring = site.points
  // Preserve the existing model's inset glazing and rounded SE corner.
  const p = ring.slice()
  p[4] = [-2084.684, -1654.34]
  p[5] = [-2028.01, -1655.8]
  p[6] = [-2030.62, -1738.66]
  const width = (i: number) => Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1])
  const at = (i: number, t: number, out = 0): Vec2 => {
    const [x, z] = p[i],
      [u, v] = p[i + 1]
    return [x + t * (u - x) - (out * (v - z)) / width(i), z + t * (v - z) + (out * (u - x)) / width(i)]
  }

  // Meet the outer mullions and the inner piers. Widths are estimates from
  // the mapped east diagonal (w1064072683), south and west paving polygons
  // (w1064072685/6), the landing at w1064072675 and the existing bay grid.
  const mouths = new Map<number, Mouth>()
  const opening = (i: number, a: number, b: number): Mouth => {
    const ends: Mouth = [at(i, a), at(i, b)]
    mouths.set(i, ends)
    return ends
  }
  const west = opening(1, 4.4 / 25.4, 23.6 / 25.4)
  const yard = opening(10, 1.7 / 71.2, 21.1 / 71.2)
  const sw = (bay: number) => ((width(4) + 0.244) * bay) / 32 / width(4)
  const south = opening(4, sw(9), sw(22))
  const garden = opening(8, 1 / 8, 1)
  const ne = (bay: number) => (((width(5) + 0.246) * bay) / 46 - 0.246) / width(5)
  const east = opening(5, ne(33), ne(43))
  const court = opening(7, 3 / 20, 8 / 20)

  // The short service spur w1064072660 turns north into the screened
  // parking ramp. Keep it behind the closed end of Ryle Yard.
  const solid = [
    [p[0], p[1], west[0], yard[1], p[11], p[12]],
    [west[1], p[2], p[3], p[4], south[0], garden[1], p[10], yard[0]],
    [south[1], p[5], east[0], court[1], p[8], garden[0]],
    [east[1], p[6], p[7], court[0]],
  ]
  const passages = [
    [west, yard],
    [south, garden],
    [east, court],
  ]
  const covers = passages.map(([a, b]) => [...a, ...b])
  const reveals = passages.flatMap(([[a, b], [c, d]]): Mouth[] => [
    [a, d],
    [c, b],
  ])
  // Include the public colonnade between the inset wall and overhang.
  covers.push([ring[4], ring[5], p[5], p[4]], [ring[5], ring[6], p[6], p[5]])
  // Carry the upper bays over the openings on the same round columns
  // as the south and east colonnades. The courtyard posts use the
  // floor grid and stand clear of the marked paths.
  const columns = [
    at(1, 0.43, -0.44),
    at(1, 0.72, -0.44),
    at(10, 0.11, -0.44),
    at(10, 0.218, -0.44),
    at(8, 2 / 8, -0.44),
    at(8, 3.65 / 8, -0.44),
    at(8, 6 / 8, -0.44),
    at(7, 4 / 20, -0.44),
    at(7, 7 / 20, -0.44),
  ]
  // Keep the southern row inside the north edge of Eddington Place, w501347137.
  for (let i = 1; i < 32; i += 4) columns.push(at(4, ((i + 0.5) * (width(4) + 1.52)) / (32 * width(4)), 1.915))
  // Move the penultimate post north one mullion to leave the pavement
  // across the mouth of the diagonal clear.
  for (let i = 1; i < 46; i += 4) columns.push(at(5, (i + 0.5 + (i === 41 ? 1 : 0)) / 46, 1.079))
  for (const [x, z] of columns)
    solid.push(
      Array.from(
        { length: 12 },
        (_, j): Vec2 => [x + 0.199 * Math.cos((j * Math.PI) / 6), z - 0.199 * Math.sin((j * Math.PI) / 6)]
      )
    )
  const level = foundationLevel(site)
  for (const roof of covers) hotelOverhead.push({ roof, low: level + hotelDatum, high: level + hotelHeight })
  // The timber returns at the Hyatt lobby project beyond the glazing.
  // Keep the entrance doors recessed between them. The canopy continues
  // to the line of those returns in dRMM's Eddington Avenue view.
  const entry = (u: number, out: number) => at(5, 0.25 + u / width(5), out)
  solid.push([
    entry(-2.817, 0),
    entry(-2.817, 1.539),
    entry(-2.265, 1.539),
    entry(-2.265, 0.458),
    entry(2.265, 0.458),
    entry(2.265, 1.539),
    entry(2.817, 1.539),
    entry(2.817, 0),
  ])
  hotelOverhead.push({
    roof: [entry(-2.817, 0.341), entry(-2.817, 1.539), entry(2.817, 1.539), entry(2.817, 0.341)],
    low: level + 3.427,
    high: level + 3.968,
  })
  // OpenFloor.ceilings are for the lower headroom of housing passages.
  // These broad arcades have their own soffits and mapped paving.
  hotelGround.set(site, { solid, ceilings: [], walks: [] })
  return { p, mouths, columns, reveals, covers }
}
const hotel = region.buildings.find((f) => f.id === 'w914709258')
export const hotelPlan = hotel?.points.length === 13 && hotel.points[0][0] === -2090.2 ? plan(hotel) : undefined
