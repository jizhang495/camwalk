import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { alongParts, gardenWall, pave, shrub, type P3 } from '../placeParts'
import { footWidth, roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { paintYard } from '../yardParts'
import plan, { boundary, fronts, piers, plant, villas, yard } from './plans/fitzwilliamVillas'

// North side of Fitzwilliam Road, Mr Ignavy, 17 April 2022, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/7162011
// The forecourt, clipped hedge, low wall with a rail, spiky planting and
// parking dashes are visible. Their limits, species and colours are estimates.
// The verge belongs to the street study. Keep its raised pavement intact.
const road = region.roads.find((f) => f.id === 'w4040829')!
const stock = 'stock:#cebb91:#ab9d89:0.79'
const coping = 'honedStone:#ccbfa4'
const iron = 'enamel:#42433e'

function apron(k: Kit) {
  const west = roadSection(road, 1),
    east = roadSection(road, 2)
  const back = (section: typeof west, s: number): Vec2 => {
    const [x, , z] = section.point(s / section.d, -section.half - footWidth(road), 0)
    return [x, z]
  }
  // Both doorways of w171046410 open on to one broad hardstanding.
  // Meet the two mitred sections at the back of the continuous tarmac.
  const [, [inside, corner]] = plan.walls[0]
  // The start of the farther facade is 22.17 m into segment 2.
  const outside = (u: number) => back(east, u + 22.17)
  const start = back(west, west.d - 2.53),
    turn = back(west, west.d),
    end = outside(fronts[0][0])
  // A worn joint runs just inside the old crossover. Share its edges
  // with the warmer inner paving and the strip along the public walk.
  const gable: Vec2 = [949.7, 1551.3]
  const inset = ([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + t * (u - x), z + t * (v - z)]
  const a = inset(start, gable, 0.229),
    b = inset(corner, inside, 0.247),
    c = inset(start, gable, 0.237),
    d = inset(corner, inside, 0.257)
  pave(k, [gable, [970.1, 1542.5], inside, d, c], -0.014, 'asphalt:#ebd1ae')
  pave(k, [c, d, b, a], -0.014, 'asphalt:#9a8b79')
  pave(k, [a, b, corner, end, turn, start], -0.014, 'asphalt:#d9c4a9')
  // Short return of the walk along each garden wall. Leave the normal
  // paths in the two open gaps between the piers.
  for (const [a, b] of fronts)
    pave(k, [villas.at(a, boundary), villas.at(b, boundary), outside(b), outside(a)], -0.017, 'asphalt:#bab3a6')
}

function parking(k: Kit) {
  const west = roadSection(road, 1),
    east = roadSection(road, 2)
  // The outer broken line is about 1.85 m inside the north kerb.
  // Two short returns bracket the yellow gap at the open drive.
  const bay = (section: typeof west, end: number, direction: number, count: number) => {
    const { half, d } = section
    const edge = -half + 1.85
    const paint = 'marking:#c7c4b6'
    strip(k, section, edge - 0.62, edge, paint, -0.002, (end - 0.034) / d, (end + 0.034) / d)
    for (let i = 0; i < count; i++) {
      const a = end + direction * (0.034 + i * 1.22)
      const b = a + direction * 0.584
      strip(k, section, edge - 0.071, edge, paint, -0.002, Math.min(a, b) / d, Math.max(a, b) / d)
    }
  }
  bay(west, west.d - 3.26, -1, 4)
  bay(east, 2.88, 1, 14)
  for (const inset of [0.195, 0.327]) {
    const offset = -west.half + inset
    strip(k, west, offset, offset + 0.049, 'marking:#b49c59', -0.002, 1 - 3.26 / west.d, 1)
    strip(k, east, offset, offset + 0.049, 'marking:#b49c59', -0.002, 0, 2.88 / east.d)
  }
}

// Sparse longer blades on the worn margins of the existing verge.
// Keep both ends of the crossover and the through walk clear.
function grass(k: Kit) {
  const section = roadSection(road, 2)
  for (const s of [6.72, 7.1, 7.61, 8.29, 10.02, 12.51, 15.63, 18.74]) {
    const behind = Math.sin(s * 7) > 0 ? 0.29 : 0.67
    // Match the verge crossfall in birchVerges. Keep the varying tint
    // of each blade on a rigid card above its own ground sample.
    const y = 0.042 + (behind * 0.036) / footWidth(road)
    const p = section.point(s / section.d, -section.half - behind, y)
    rigid(k, k.ground(p[0], p[2]), () =>
      clump(k, p, 0.087 + 0.032 * Math.cos(s * 6), 0.33, s < 7.3 ? '#998753' : '#789043', {
        cards: 5,
        seed: s,
      })
    )
  }
}

function* enclosure(k: Kit) {
  for (const [name, line, depth, h] of plan.walls) {
    if (name === 'return') {
      gardenWall(k, line, 0.16, stock, coping, depth)
      clippedHedge(k, line, h, depth - 0.094, '#486934')
    } else {
      const base = 0.734
      gardenWall(k, line, base, stock, coping, depth)
      yield* alongParts(k, line, 2.12, (w) => {
        for (const y of [base + 0.108, h - 0.026]) k.box(0, y, 0, w, 0.044, 0.05, iron)
        k.box(-w / 2, (base + h) / 2, 0, 0.041, h - base, 0.047, iron)
        const bars = Math.round(w / 0.14)
        for (let i = 1; i < bars; i++)
          k.box(w * (i / bars - 0.5), (base + h) / 2, 0, 0.014, h - base, 0.021, iron)
      })
    }
    yield
  }
  for (const [x, z] of piers) {
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, villas.yaw(0), () => {
        k.box(0, 0.748, 0, 0.454, 1.84, 0.454, stock)
        k.box(0, 1.602, 0, 0.492, 0.083, 0.492, stock)
        k.box(0, 1.706, 0, 0.514, 0.084, 0.514, coping)
      })
    )
    yield
  }
}

// A forked yucca-like plant behind the hedge. Long blades arc past
// each tight crown and the older leaves hang along the stems.
function yucca(k: Kit) {
  const [x, z] = plant
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, villas.yaw(0), () => {
      const bark = 'bark:#89715a'
      k.rod(0, -0.1, 0, 0, 1.42, 0, 0.126, bark, 7)
      for (const [u, v, h] of [
        [0, -0.067, 2.683],
        [-0.312, 0.239, 1.932],
        [0.419, 0.028, 2.085],
      ]) {
        k.rod(0, 1.27, 0, u, h, v, 0.078, bark, 7)
        clump(k, [u, h, v], 0.77, 0.94, '#708247', { cards: 16, spikes: true, seed: h })
        for (let i = 0; i < 32; i++) {
          const a = h + i * 2.4,
            s = Math.sin(a),
            c = Math.cos(a)
          const reach = 0.48 + 0.62 * Math.sin((i * Math.PI) / 38)
          const tip = 1.155 - i * 0.063
          const p = (r: number, y: number, t: number): P3 => [u + c * r - s * t, h + y, v + s * r + c * t]
          const l = p(reach * 0.52, tip / 2 + 0.184, -0.043)
          const r = p(reach * 0.52, tip / 2 + 0.184, 0.043)
          const tint = i > 28 ? '#74623b' : i % 3 ? '#455c28' : '#819346'
          k.tri(p(0, 0, 0), r, l, tint)
          k.tri(l, r, p(reach, tip, 0), tint)
        }
      }
    })
  )
}

export default {
  *paint(k) {
    apron(k)
    yield
    terrain(k, () => parking(k))
    grass(k)
    yield
    yield* paintYard(k, yard)
    yield* enclosure(k)
    yucca(k)
    yield
    for (const s of [-0.8, 0.27, 1.24, 2.51, 3.22]) {
      const bright = s === 0.27
      shrub(
        k,
        ...villas.at(s, 8.12),
        bright ? 1.412 : 1.071 + 0.194 * Math.sin(s * 3),
        bright ? '#c5b535' : '#506332'
      )
      yield
    }
  },
} satisfies Place
