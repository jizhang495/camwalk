import type { Feature } from '../../geo'
import gaps from '../../geo/footwayGaps.json'
import { carterWalk } from './carterWalk'
import { chestertonWalk } from './chestertonWalk'
import { parkMouth } from './parkStreet'
import { oldFieldPaint } from './places/plans/grangeRefuge'
import type { Kit } from '../kit'
import { gateAxis, gatePavement } from '../streetPlan'
import { pavementEdge } from '../pavementEdge'
import { studies } from './streetStudies'
import { walkFinish } from './roadFinish'
import { clearance, footWidth, profiles, ramp, roadSection } from './roadSection'
export { localFootway, roadSection, streets } from './roadSection'

type Point = [number, number, number]
type Painter = Pick<Kit, 'tri'> & Partial<Pick<Kit, 'groundWall'>>
type Top = (a: Point, b: Point, c: Point, d: Point) => void

// The north approach of the Hills Road deck already carries this entire
// road span and its parallel footway. A second copy at ground level cuts
// across the guided busway and cycle track underneath the bridge.
export function onHillsApproach(f: Feature, index: number) {
  return (f.id === 'w108856417' && index === 1) || (f.id === 'w1558210077' && index === 0)
}

// Extra intersections on skew or divided roads come from the offline
// tools/terrain/footway-gaps.ts projection, in decimetres along each side.
const extra: Record<string, number[][]> = gaps
// The kerbs of De Freville Avenue and its side streets turn rounded corners (places/defrevilleStreets.ts).
// Both footways stay low up to the end of each curve, or the square corner would stand above the road.
// In decimetres too, on the left and right of the way.
const rounded: Record<string, [number[], number[]] | undefined> = {
  // Beyond Girton College the two walks meet the tapered, flush paths
  // and crossing at n7683157986 and n24655042 on the bridge approach.
  w4195894: [
    [0, 932],
    [0, 932],
  ],
  w656852421: [
    [1774, 2725],
    [1774, 2725],
  ],
  // Huntingdon Road at Mount Pleasant Halls. Drop only the outside kerbs
  // where the staggered footways w1032682167 and w141699649 meet them.
  w349325744: [[247, 283], []],
  w136023186: [[176, 211], []],
  // Both outer lips of Victoria Road, opposite the college gate.
  w136023194: [[454, 489], []],
  w3905471: [[98, 135], []],
  // Madingley Road refuge n13333546542. Keep the separate drive drop
  // at the Observatory entrance from the side-road survey.
  w44143174: [
    [387, 419],
    [387, 419],
  ],
  // The other side of Observatory Drive. Footway w923185430
  // crosses Madingley Road through the island at n4226400778.
  w33721886: [
    [7417, 7449],
    [7417, 7449],
  ],
  // The Hills Road toucan at n7592091614 is flush on both sides.
  w566807933: [
    [8039, 8071],
    [8039, 8071],
  ],
  // Chesterton High Street zebra n1490375659.
  w42222556: [
    [566, 598],
    [566, 598],
  ],
  // Newmarket Road at Ditton Fields (n19850742), the cycle crossing
  // w8302401 spanning the way joint, then Ditton Walk (n8805343057).
  w54202529: [
    [1425, 1457, 3308, 3327],
    [1425, 1457, 3308, 3327],
  ],
  w923024319: [
    [0, 18],
    [0, 18],
  ],
  w3875366: [
    [4008, 4037],
    [4008, 4037],
  ],
  // Both legs of the Newmarket Road toucan and its central refuge.
  w31159794: [
    [454, 472],
    [454, 472],
  ],
  w834727229: [
    [0, 17],
    [0, 17],
  ],
  w834731383: [
    [783, 818],
    [783, 818],
  ],
  // n20962817. The shared path crosses the east kerb at Lammas Land.
  w3997872: [[], [166, 218]],
  // Barton Road. Level entrance to Newnham College sports ground
  // w3997853, then the signal crossing n11420016212 on both sides.
  w44960951: [
    [2380, 2420, 3070, 3103],
    [3070, 3103],
  ],
  // The Premier Inn apron and accessible bays w262264248 are flush
  // with the customer aisle. Keep the kerb at Ring Fort Road.
  w8066449: [[251, 672], []],
  // Walton Way crosses the first span of Milne between mapped vertices.
  // Lower both walks across its asphalt mouth up to the rounded return.
  w777140734: [
    [0, 126],
    [0, 126],
  ],
  w1388501062: [
    [302, 316],
    [302, 316],
  ],
  w501347172: [[2801, 2924], []], // Turing Way across the Burkitt Lane cycle crossing
  w513368397: [
    [678, 799, 1714, 1828, 2765, 2886],
    [683, 808, 2765, 2886],
  ],
  w3994648: [
    [0, 66],
    [0, 66],
  ],
  w42737811: [
    [2071, 2132],
    [2057, 2132],
  ],
  w3994649: [
    [0, 66],
    [0, 66],
  ],
  w3994643: [
    [1822, 1954],
    [1822, 1954],
  ],
  // Signal crossing w3986795 at Donkey's Common. Estimate a 3.2 m drop around n9812656938.
  w52614856: [[], [2012, 2044]],
  // Brooklands Avenue. The foot and cycle crossing w1353366205 crosses
  // both sides of the northern arm. w1353366204 meets the south walk.
  // Keep the 4.6 m drops only on the inside of the fork at 38.81 m.
  w3997799: [
    [120, 155],
    [120, 154, 342, 389],
  ],
  w434890578: [[], [0, 46]],
  w87281293: [[], [99, 134]],
  // Drop both kerbs onto the flush surface between the Fen Road barriers.
  w58739416: [
    [629, 859],
    [629, 859],
  ],
}
function stationsAt(cuts: number[], extra: number[] = []) {
  const openings = cuts.map((s) => [s - clearance, s + clearance])
  for (let i = 0; i < extra.length; i += 2) openings.push([extra[i] / 10, extra[i + 1] / 10])
  openings.sort((a, b) => a[0] - b[0])
  const knots: number[] = []
  for (const [a, b] of openings) {
    const n = knots.length
    if (n && a - ramp <= knots[n - 1]) {
      knots[n - 2] = Math.max(b, knots[n - 2])
      knots[n - 1] = knots[n - 2] + ramp
    } else knots.push(a - ramp, a, b, b + ramp)
  }
  return knots
}
const bands = new Map<Feature, number[][]>()
for (const [f, { cuts }] of profiles) {
  const curves = rounded[f.id]
  const [l, r] = [0, 1].map((side) => [...(extra[f.id]?.[side] ?? []), ...(curves?.[side] ?? [])])
  const left = stationsAt(cuts, l)
  bands.set(f, [left, l.length || r.length ? stationsAt(cuts, r) : left])
}

// The surveyed hardstandings in chestertonRoad and shopPaving continue
// under the rear of the public flags. Fall to the apron along the shared
// edge. The first and last indices refer to stations on the mapped way.
const aprons: Record<string, [side: number, first: number, last: number] | undefined> = {
  w3992968: [-1, 0, 2], // Chesterton Road, Boathouse
  w27421490: [-1, 2, 3], // Tivoli and No. 22
  w894616968: [-1, 0, 1], // Hills Road
  w147495430: [1, 1, 2], // Hobson House, both branches of St Andrew's Street
  w3986748: [-1, 0, 3],
  w3987006: [-1, 6, 7], // New Street
  // The shops continue across the split in Gwydir Street. Follow the
  // same forecourt on both sides of the join in places/gwydirShops.ts.
  w1426189118: [-1, 1, 2],
  w1113762764: [-1, 0, 1], // Gwydir Street, up to the shops by Dale's Brewery
  // The back of the north walk on Brooklands Avenue drains into the
  // same asphalt as the parallel shared path w87281292.
  w3997799: [-1, 1, 3],
  w434890578: [-1, 0, 1],
}

// Feet stand on the terrain at a crossing. Keep the dropped strip 6 mm
// below the carriageway so the road runs through the junction.
const road = -0.009
export const droppedKerb = -0.015
const kerbTop = 0.03
export const raisedBack = 0.066
// The asphalt beyond the crown runs back down to the surrounding ground.
export const rearSlope = 0.43
/** Share of the ramp climbed, for street finishes following the same slope. */
export const kerbRise = (y: number, top = kerbTop) => (y - droppedKerb) / (top - droppedKerb)
const level = kerbRise(road)

// Corners of a flagged side street on a street with tarmac pavements. The
// tarmac runs through, so the flags begin behind the pavement of that street.
const corners = new Set<string>()
for (const [f] of profiles)
  if (studies.get(f.id)?.tarmac) for (const point of f.points) corners.add(point.join())

// EastPaving owns the Emmanuel fork, the college turn and the shop side
// up to the Downing Street ramp. Resume the flags and paint together.
export const collegeReturn = 8
export const andrewStart = (side: number) => (side < 0 ? collegeReturn : 57.2)

// Keep the first 4.6 metres at either end low for intersecting lanes and
// service entrances. Carry the ramp through short bends within the way.
export function raisedFootway(
  f: Feature,
  index: number,
  side: number,
  section: ReturnType<typeof roadSection>,
  k?: Painter,
  emit?: Top
) {
  if (f.id === 'w947874751') return true
  // Both inner edges at Fen Ditton wrap the memorial island. Its
  // continuous apron replaces the overlapping strips over the grass.
  if (side === 1 && ((f.id === 'w3702267' && index === 3) || (f.id === 'w1210612453' && index === 0)))
    return true
  const profile = profiles.get(f)
  if (!profile || f.tags.sidewalk === (side < 0 ? 'right' : 'left') || onHillsApproach(f, index)) return false
  const { stations } = profile
  // These two returns end at the adjoining kerb, instead of crossing
  // the third arm and dropping the overlapping portion below its road.
  const turn = side === 1 ? parkMouth(f, index) : undefined
  const cam = f.id === 'w49062879' && side === -1 && (index === 1 || index === 2)
  const carter = f.id === 'w3217814' && side === -1 && (index === 8 || index === 9)
  const widening = cam ? chestertonWalk : carter ? carterWalk : undefined
  const knots = turn ? [] : bands.get(f)![side < 0 ? 0 : 1]
  const field = f.id === oldFieldPaint.road && side === 1 ? oldFieldPaint : undefined
  const { point, d, half, gate } = section
  if (d < 0.01) return false
  const start = stations[index],
    stop = stations[index + 1]
  const width = footWidth(f)
  // The street file says that this road has no footway.
  if (!width) return true
  const flags = [f.points[0], f.points[f.points.length - 1]].map(
    (end, i) =>
      (i ? stations[stations.length - 1] : 0) +
      (corners.has(end.join()) ? (clearance + ramp) * (i ? -1 : 1) : 0)
  )
  const apron = aprons[f.id]
  const atApron = (i: number) => (apron && apron[0] === side && i >= apron[1] && i <= apron[2] ? 1 : 0)
  const apronA = atApron(index),
    apronB = atApron(index + 1)
  const rise = (s: number) => {
    for (let i = 0; i < knots.length; i += 4)
      if (s > knots[i] && s < knots[i + 3]) return Math.max(0, knots[i + 1] - s, s - knots[i + 2]) / ramp
    return 1
  }
  function band(a: number, b: number) {
    const u = (a - start) / d,
      v = (b - start) / d
    const l = rise(a),
      r = rise(b)
    if (!k && !(l || r)) return
    // Ordinarily the flags drain to the lip with a 1.9–2.4% fall. At
    // a continuous frontage the back meets the flush paving instead.
    // The kerbstone and flags split the same surface for rendering.
    const pos = (t: number, q: number, h: number) => {
      if (turn && Math.abs(t - turn.end) < 1e-8) {
        // Tie the stone lip and edge course to the two heights in EastPaving.
        if (q === width) return turn.point(turn.back, turn.low)
        return q === 0 ? turn.point(2.902, h ? 0.046 : -0.037) : turn.point(3.055, 0.043)
      }
      if (gate && t === 0) {
        // Match coreRoads' averaged mitre, kerb and Silver Street flags.
        // The regional way runs west, opposite to the gate's axis.
        const rim = (half + gatePavement.widths.get(gateAxis[0])! / 2 + 0.02) / 2
        const back = side < 0 ? gatePavement.right : gatePavement.left
        if (q === width) return point(0, side * (rim + back), 0.032)
        if (q === 0) return point(0, side * (rim - 0.065), h ? 0.046 : -0.037)
        return point(0, side * (rim + 0.135), 0.043)
      }
      const lip = droppedKerb + h * (kerbTop - droppedKerb)
      let back = droppedKerb + h * (raisedBack - droppedKerb)
      // Keep the rear edge 4 mm above the surveyed -41 mm infill, even
      // through a drop. Taper to the normal crossfall on the adjoining span.
      if (apron) back += (apronA + t * (apronB - apronA)) * (-0.037 - back)
      return point(t, side * (half + q), lip + (back - lip) * (q / width))
    }
    const frontA = pos(u, 0, l),
      frontB = pos(v, 0, r)
    // Old Field, Grange Road. Continue the same crossfall to the hedge
    // and taper back to the ordinary footway at each end of the approach.
    const backA = pos(u, field && a > field.from && a < field.to ? width + 0.54 : width, l),
      backB = pos(v, field && b > field.from && b < field.to ? width + 0.54 : width, r)
    // At a widening the two textures no longer share one plane. Split
    // the support there too, without doubling the ordinary footway mesh.
    const split = !!widening || (gate && a === start) || (turn && (turn.end ? b === stop : a === start))
    if (!split) {
      emit?.(frontA, backA, backB, frontB)
      if (!k) return
    }
    const capA = pos(u, 0.17, l),
      capB = pos(v, 0.17, r)
    const finish = walkFinish(f.id, index, side, b <= flags[0] + 0.01 || a >= flags[1] - 0.01)
    if (split) {
      emit?.(frontA, capA, capB, frontB)
      if (widening) widening(index, capA, backA, backB, capB, finish, k, emit)
      else emit?.(capA, backA, backB, capB)
    }
    if (!k) return
    function quad(p: Point, q: Point, r: Point, s: Point, material: string) {
      k!.tri(p, q, r, material)
      k!.tri(p, r, s, material)
    }
    // Cut a narrow strip from inside one 600 mm ashlar course. Unfold
    // the kerb at its lip. The same transverse joint crosses the top and
    // front even on a dropped crossing or where a way changes direction.
    const course = side < 0 ? 0.8 : 0.2
    const lipA = course + frontA[1],
      lipB = course + frontB[1]
    const meadow = side === -1 && ((f.id === 'w3997799' && index > 0) || (f.id === 'w434890578' && !index))
    const stone = cam ? 'stone:#697886' : meadow ? 'stone:#a59f95' : 'stone:#b2ada3'
    k.tri(frontA, capA, capB, stone, [
      [a, lipA],
      [a, lipA + 0.17],
      [b, lipB + 0.17],
    ])
    k.tri(frontA, capB, frontB, stone, [
      [a, lipA],
      [b, lipB + 0.17],
      [b, lipB],
    ])
    if (meadow) {
      // The worn edge of the asphalt follows the back of the stones.
      const seamA = pos(u, 0.23, l),
        seamB = pos(v, 0.23, r)
      quad(capA, seamA, seamB, capB, 'asphalt:#ab9b86')
      quad(seamA, backA, backB, seamB, finish)
    } else if (field && a >= field.from && b <= field.to) {
      // The thin verge stops before the drop to the Old Field drive.
      // Stephen Craven, 25 August 2025, https://www.geograph.org.uk/photo/8138657
      const asphalt = 'asphalt:#c6b8a1'
      if (l && r) {
        const vergeA = pos(u, a === field.from ? 0.25 : 0.52, l),
          vergeB = pos(v, b === field.to ? 0.25 : 0.52, r)
        quad(capA, vergeA, vergeB, capB, 'grass:#c5ab68')
        quad(vergeA, backA, backB, vergeB, asphalt)
      } else quad(capA, backA, backB, capB, asphalt)
    } else if (widening || finish.startsWith('asphalt:') || finish.startsWith('grass:')) {
      if (!widening) quad(capA, backA, backB, capB, finish)
    } else if (finish.startsWith('flags:') || finish.startsWith('herringbone:')) {
      // Keep the bond aligned with the kerb. Shrink the 450 mm flag
      // courses to narrow transverse blocks. Herringbone is already
      // at paving brick scale and needs only the distance along the way.
      const transverse = finish.startsWith('flags:')
      const span = (width - 0.17) * (transverse ? 3 : 1)
      const scale = transverse ? 4.5 : 1
      const u0 = a * scale
      const u1 = b * scale
      k.tri(capA, backA, backB, finish, [
        [0, u0],
        [span, u0],
        [span, u1],
      ])
      k.tri(capA, backB, capB, finish, [
        [0, u0],
        [span, u1],
        [0, u1],
      ])
    } else {
      // The 1.74 m scan has three courses. Its first joint is 2 cm
      // inside the top of the image. Fit two courses on a residential
      // pavement or three on a wider one. Measure along the whole way
      // so the joints meet at bends, dropped kerbs and streaming seams.
      const v0 = -0.021
      const v1 = v0 + (width < 1.7 ? 1.16 : 1.74)
      const phase = side < 0 ? 0.86 : 0
      k.tri(capA, backA, backB, finish, [
        [a + phase, v0],
        [a + phase, v1],
        [b + phase, v1],
      ])
      k.tri(capA, backB, capB, finish, [
        [a + phase, v0],
        [b + phase, v1],
        [b + phase, v0],
      ])
    }
    function edge(p: Point, q: Point, r: Point, s: Point, material: string, along?: [number, number, number]) {
      if (k?.groundWall) k.groundWall(p, q, r, s, material, along)
      else quad(p, q, r, s, material)
    }
    if (l || r) edge(pos(u, 0, 0), frontA, frontB, pos(v, 0, 0), 'stone:#807a6f', [a, b, course])
    // A dropped kerb lies just below the road. Close the edge of the carriageway
    // there, or the ground would show between the two.
    if (!turn && !gate && (l < level || r < level)) {
      const cross = u + ((v - u) * (level - l)) / (r - l || 1)
      const p = l < level ? u : cross,
        q = r < level ? v : cross
      edge(
        point(p, side * half, road),
        pos(p, 0, Math.min(l, level)),
        pos(q, 0, Math.min(r, level)),
        point(q, side * half, road),
        'asphalt:#c6c1b7'
      )
    }
    if (!widening) pavementEdge(k, backA, backB)
  }
  if (turn) {
    // Reach standard width within twelve metres of the wide return.
    const taper = Math.min(12, d / 2)
    const middle = turn.end ? stop - taper : start + taper
    band(start, middle)
    band(middle, stop)
    return true
  }
  let prev = f.id === 'w43407810' && !index ? andrewStart(side) : start
  if (gate) {
    // Taper back to the regional width over the old junction clearance.
    band(start, clearance)
    prev = clearance
  }
  // Split at the same bend as the asphalt, both entering a tight corner
  // (Ravensworth Gardens) and returning to the usual line (Seymour Street).
  const bends = section.bends
    ? [...knots, ...section.bends.map((t) => start + t * d)].sort((a, b) => a - b)
    : knots
  const breaks = field
    ? [...bends, field.from, field.from + 2, field.to - 2, field.to].sort((a, b) => a - b)
    : bends
  for (const s of breaks)
    if (s > prev && s < stop) {
      band(prev, s)
      prev = s
    }
  band(prev, stop)
  return true
}

export function eachRegionalFootway(emit: Top) {
  for (const [f, { stations }] of profiles)
    for (let i = 0; i < stations.length - 1; i++) {
      const section = roadSection(f, i)
      for (const side of [-1, 1]) raisedFootway(f, i, side, section, undefined, emit)
      // Outside 58 Sturton Street the gate leads on to the back slope of
      // the east pavement. Carry the walker down the same strip as kerbside.
      if (f.id === 'w1113762766' && i === 3) {
        const crown = section.half + footWidth(f)
        const start = (146 - stations[i]) / section.d
        const end = (158 - stations[i]) / section.d
        emit(
          section.point(start, crown, raisedBack),
          section.point(start, crown + rearSlope, -0.008),
          section.point(end, crown + rearSlope, -0.008),
          section.point(end, crown, raisedBack)
        )
      }
    }
}
