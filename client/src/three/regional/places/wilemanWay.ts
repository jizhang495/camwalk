import { region } from '../../../geo/region'
import { lining, shelves } from '../../blocks/displayJoinery'
import { rigid, terrain, type Kit } from '../../kit'
import { balustrade } from '../homeModern'
import { sheet } from '../homeFinish'
import { pavementEdge } from '../../pavementEdge'
import { raisedBack } from '../footways'
import { blockPlans } from '../homeBlockPlan'
import { toLocal, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { stand } from '../yardParts'
import { posts, pitch } from './plans/wilemanWay'
import type { P3 } from '../placeParts'
import { footWidth, roadSection } from '../roadSection'

// Hugh Venables, 16 March 2024. Continuous buff hardstanding from the
// glazing to the footway. Aggregate finish and eastern limit estimated.
// https://www.geograph.org.uk/photo/7729277
export default {
  paint(k) {
    const p = blockPlans.get('w501347108')!
    const { frame, volumes, under } = p
    const [south, north] = p.site.points.slice(1, 3)
    const yaw = Math.atan2(south[1] - north[1], north[0] - south[0])
    const front = volumes[0].walls.find((wall) => wall.source.includes(0))!
    if (!p.far)
      rigid(k, p.datum, () => {
        const east = volumes[0].walls.find((wall) => wall.source.includes(1))!
        k.at(south[0], 0, south[1], yaw, () => {
          eastShopfronts(k)
          for (const { x, low, w } of east.openings)
            balustrade(k, x - w / 2, x + w / 2, low, -0.07, '#403a32', 0.97)
        })
        k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
          for (const { x, w, letter } of front.openings) if (letter === 'W') sideWindow(k, x, w)
        })
      })
    const door = front.openings.find((o) => o.letter === 'D')!
    const [left, right] = under.find((floor) => floor.through)!.ring
    // Start against the 1.35 m path to the door. Bidwells image 7
    // shows the paving continuing to the corner of the shop.
    const west = door.x + 1.35 / 2
    const east = front.bays.at(-1)!
    const link = region.roads.find((road) => road.id === 'w501347200')!
    const way = region.roads.find((road) => road.id === 'w501347175')!
    const { point, half } = roadSection(way, 0)
    const offset = -half - footWidth(way)
    // The footway back runs straight to the mitre at Burkitt Lane.
    const [a, b] = [0, 1].map((t) => {
      const [x, , z] = point(t, offset, raisedBack)
      return toLocal(frame, [x, z])[0]
    })
    const back = (u: number) => point((u - a) / (b - a), offset, raisedBack)
    const base = (u: number, v = 0): P3 => {
      const [x, z] = toWorld(frame, [u, v])
      return [x, 0.012, z]
    }
    terrain(k, () => {
      // Meet the asphalt of w1153597166 at its actual edge, 5 cm in
      // front of the wall. All three pieces share world-metre UVs.
      const finish = 'aggregate:#c7ae90'
      const l = base(...left)
      const r = base(...right)
      const p = back(left[0])
      const q = back(right[0])
      const w = base(west)
      const e = base(east)
      k.tri(w, back(west), p, finish)
      k.tri(w, p, l, finish)
      k.tri(w, l, base(left[0]), finish)
      k.tri(l, p, q, finish)
      k.tri(l, q, r, finish)
      k.tri(e, base(right[0]), r, finish)
      k.tri(e, r, q, finish)
      // The Market Square flags end on the diagonal between this corner
      // and the footway. Fill the wedge left of that walk as far as the
      // pavement back, dropping to the level of the flags at its edge.
      const end = back(b)
      const [x, z] = link.points[1]
      const tip: P3 = [x, -0.034, z]
      const shoulder: P3 = [-2095.05, -0.017, -1568.92]
      k.tri(e, q, end, finish)
      k.tri(e, end, shoulder, finish)
      k.tri(e, shoulder, tip, finish)
      pavementEdge(k, w, back(west))
      pavementEdge(k, end, shoulder)
      pavementEdge(k, shoulder, tip)
      pavementEdge(k, tip, e)
    })
    for (const pos of posts)
      stand(k, pos, pitch, () => {
        // Market Square flags are 34 mm below local terrain.
        k.box(0, 0.413, 0, 0.16, 1.016, 0.16, 'castConcrete:#c3bba8')
        k.box(0, 0.807, 0, 0.164, 0.029, 0.164, '#f0eee2')
      })
  },
} satisfies Place

// No. 5 also faces the parking spaces, between the service doors and
// the corner pier. The glass carries small safety dots.
function sideWindow(k: Kit, x: number, w: number) {
  const a = x - w / 2,
    b = x + w / 2
  for (const u of [a, x, b]) k.box(u, 2.01, -0.116, 0.159, 4.16, 0.383, bronze)
  sheet(k, a, b, 0.1, 3.657, -0.15, glass)
  k.box(x, 3.845, -0.164, w, 0.458, 0.452, bronze)
  for (const y of [0.109, 2.395]) k.box(x, y, -0.095, w, 0.115, 0.246, frame)
  for (let j = 0; j < 10; j++) {
    const u = a + ((j + 0.5) * w) / 10
    k.box(u, 1.06, -0.12, 0.063, 0.063, 0.019, light)
  }
}

// Block 2D seen from Wileman Way, Bidwells image 7. Align the bronze
// liners to the four shop openings. The fifth pier meets a
// solid wall. The 2021 floor plan suggests a passage north of that, but
// onward access is unconfirmed. Keep that doorway closed.
// https://homes.bidwells.co.uk/properties/eddington-cambridge-cb3-0qz/341190/
// https://www.riba.org/media/dekfrvv5/east_2021_keyworker_groundfloor.jpg?autoorient=true&format=webp
const bronze = 'enamel:#504039'
const frame = '#322c29'
const glass = 'plateGlass:#b1c7cd'
const steel = 'metal:#a19d90'
const light = '#e7decb'
const wood = 'plank:#c49f79'
// This end of the site rises 23 cm along the display glass. Let both
// floors clear their own strip of terrain, including the far partitions.
const clinicFloor = 0.298,
  studioFloor = 0.382
const piers = [0.17, 7.33, 13.46, 19.59, 25.66]
export function eastShopfronts(k: Kit) {
  for (const x of piers) k.box(x, 2.03, -0.378, 0.36, 4.06, 0.862, bronze)
  for (let i = 0; i < 4; i++) {
    const l = piers[i] + 0.18,
      r = piers[i + 1] - 0.18
    const mid = (l + r) / 2
    const door = i === 1 || i === 3
    k.box(mid, 3.764, -0.334, r - l, 0.601, 0.785, bronze)
    k.box(mid, 3.417, -0.819, r - l, 0.098, 1.757, frame)
    const level = i < 2 ? clinicFloor : studioFloor
    k.box(mid, level / 2, -0.427, r - l, level, 0.91, '#988674')
    for (const y of [3.614, 3.977]) sheet(k, l, r, y, y + 0.018, 0.064, frame)
    const pane = -0.49
    function lights(a: number, b: number, z: number, leaves: number, entrance = false) {
      const centre = (a + b) / 2
      sheet(k, a, b, level, 3.381, z, glass)
      for (const y of [level + 0.028, 2.449, 3.307]) k.box(centre, y, z + 0.022, b - a, 0.086, 0.117, frame)
      for (let j = 0; j <= leaves; j++)
        k.box(a + ((b - a) * j) / leaves, 1.765, z + 0.023, 0.083, 3.203, 0.122, frame)
      if (entrance) {
        for (const s of [-1, 1]) {
          const x = centre + s * 0.121
          k.box(x, level + 1.138, z + 0.11, 0.033, 0.559, 0.042, steel)
          for (const y of [0.884, 1.396]) k.box(x, level + y, z + 0.08, 0.028, 0.03, 0.092, steel)
        }
        return
      }
      if (i < 2) {
        for (let j = 0; j < leaves * 4; j++)
          k.box(a + ((b - a) * (j + 0.5)) / (leaves * 4), 1.062, z + 0.029, 0.063, 0.063, 0.021, light)
      } else sheet(k, a, b, 0.412, 1.745, z + 0.026, '#d0cfc6')
    }
    if (i === 0) k.box(0.886, 1.743, -0.296, 1.444, 3.454, 0.619, bronze)
    if (door) {
      lights(r - 2.342, r - 0.021, -0.94, 2, true)
      for (const x of [r - 2.396, r - 0.031]) k.box(x, 1.731, -0.521, 0.123, 3.364, 1.04, bronze)
    }
    lights(l + (i === 0 ? 1.315 : 0.061), r - (door ? 2.46 : 0.056), pane, i === 0 ? 3 : 2)
    if (i === 0) {
      k.sign(mid + 0.626, 1.83, pane + 0.03, 1.34, 0.41, 'NO.5', 'transparent', '#50443f', 0, {
        font: 'Georgia',
        height: 0.8,
      })
      k.sign(mid + 0.626, 1.541, pane + 0.03, 1.524, 0.123, 'THE SKIN CLINIC', 'transparent', '#50443f', 0, {
        tracking: 0.15,
        height: 0.77,
      })
    } else if (i === 3) {
      k.sign(r - 1.174, 2.825, -0.909, 1.616, 0.311, 'R3FORM', 'transparent', light, 0, {
        height: 0.78,
        weight: 700,
        tracking: 0.14,
      })
    }
  }
  // Core and recessed service door. The north side is not a confirmed public route.
  k.box(28.643, 2.027, -0.131, 5.666, 4.065, 0.249, 'brick:#bb9f7d')
  k.box(33.309, 2.032, -0.607, 3.71, 4.042, 0.118, frame)
  for (const x of [31.56, 35.064]) k.box(x, 2.028, -0.29, 0.235, 4.068, 0.679, bronze)
  k.box(33.326, 3.834, -0.297, 3.446, 0.454, 0.721, bronze)
  for (const x of [32.539, 34.101]) k.box(x, 1.382, -0.51, 1.492, 2.72, 0.085, 'plank:#5c4c43')
  for (const x of [33.219, 33.417]) k.box(x, 1.175, -0.419, 0.027, 0.493, 0.083, steel)
  k.at(6.705, clinicFloor, -0.529, 0, () => clinic(k))
  k.at(20.132, studioFloor, -0.532, 0, () => studio(k))
}

// No. 5 opened at 11 Eddington Square beside Wileman Way. Model the
// naturally lit waiting area only. The treatment rooms remain screened.
// https://no5theskinclinic.co.uk/location/
// https://no5theskinclinic.co.uk/wp-content/uploads/2025/03/IMG_7763.jpg
function clinic(k: Kit) {
  k.box(0, -0.031, -2.682, 13.02, 0.062, 5.346, 'plank:#bb9871')
  k.box(0, 3.411, -2.71, 13.02, 0.081, 5.378, light)
  k.box(0, 1.726, -5.317, 13.06, 3.506, 0.127, '#c2a780')
  k.box(6.55, 1.71, -2.676, 0.065, 3.48, 5.32, light)
  k.box(2.12, 1.722, -3.586, 0.139, 3.478, 3.441, light)
  k.box(4.285, 1.722, -1.891, 4.392, 3.478, 0.111, '#c5ae8d')
  k.box(3.049, 1.279, -1.813, 1.299, 2.507, 0.053, wood)
  const white = '#eadfcf'
  k.box(-0.61, 0.569, -4.414, 2.898, 1.108, 0.681, '#966640')
  for (let i = -18; i <= 18; i++) k.box(-0.61 + i * 0.077, 0.549, -4.059, 0.028, 1.078, 0.048, wood)
  k.box(-0.61, 1.156, -4.414, 2.958, 0.084, 0.72, light)
  k.box(-0.622, 1.38, -4.3, 0.483, 0.357, 0.066, frame)
  k.at(1.126, 0, -5.109, 0, () => shelves(k, 1.663, light, [white, '#9d7e58', '#d9c3aa'], 4))
  for (const [x, z, r] of [
    [-5.761, -2.326, Math.PI / 2],
    [-3.913, -4.472, 0],
  ])
    k.at(x, 0, z, r, () => {
      k.box(0, 0.242, -0.03, 2.203, 0.39, 0.773, white)
      k.box(0, 0.52, -0.263, 2.106, 0.581, 0.232, white, 0.084)
      for (const j of [-1, 1]) {
        k.cyl(j * 1.057, 0.342, -0.08, 0.232, 0.238, 0.598, white, 12)
        k.ball(j * 0.536, 0.391, 0.112, 0.571, 0.133, 0.403, white)
      }
      k.cyl(0, 0.19, 1.118, 0.232, 0.193, 0.38, '#7a6445', 12)
      k.cyl(0, 0.41, 1.118, 0.404, 0.404, 0.066, light, 12)
    })
  for (const x of [-1.647, -0.575, 0.459]) {
    k.cyl(x, 2.957, -4.317, 0.011, 0.011, 0.83, bronze, 4)
    k.ball(x, 2.391, -4.317, 0.144, 0.186, 0.144, 'light:#ffdfad')
  }
}

// R3FORM opened in 2025. Estimate the front row spacing and the
// reception desk. The equipment supplier gives 23 beds for the studio
// as a whole. Only the machines nearest the glazing are visible.
// https://r3formstudio.co.uk/eddington
// https://peakpilates.co.uk/peak-pilates-projects/cambridge-studio/
function studio(k: Kit) {
  lining(k, 13.152, 3.371, 6.589, '#d4cbb7', 'plank:#bc996f')
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 2.51
    k.box(x, 1.029, -6.513, 1.96, 2.037, 0.048, '#806e5a')
    for (let j = 0; j < 10; j++) {
      const a = (j * Math.PI) / 10,
        b = ((j + 1) * Math.PI) / 10
      k.tri(
        [x, 2.037, -6.49],
        [x + 0.98 * Math.cos(a), 2.037 + 0.98 * Math.sin(a), -6.49],
        [x + 0.98 * Math.cos(b), 2.037 + 0.98 * Math.sin(b), -6.49],
        '#806e5a'
      )
    }
    k.box(x, 3.264, -3.219, 0.076, 0.056, 4.853, 'light:#ffdaa4')
  }
  k.box(-0.093, 0.51, -4.522, 3.736, 1.013, 0.779, wood)
  k.box(-0.093, 1.051, -4.523, 3.829, 0.074, 0.855, light)
  for (let j = -21; j <= 21; j++) k.box(j * 0.086 - 0.093, 0.526, -4.121, 0.052, 0.973, 0.062, '#b9916b')
  k.box(-0.741, 1.217, -4.449, 0.41, 0.255, 0.041, frame)
  for (let i = 0; i < 6; i++)
    for (const z of [-1.803, -4.721]) {
      const x = -5.416 + i * 2.157
      if (Math.abs(x) < 2.274) continue
      k.at(x, 0, z, 0, () => {
        k.box(0, 0.56, 0.128, 0.689, 0.149, 1.284, frame)
        for (const s of [-1, 1]) {
          k.box(s * 0.372, 0.423, 0, 0.099, 0.203, 2.321, wood)
          k.box(0, 0.409, s * 1.104, 0.691, 0.188, 0.108, wood)
          for (const t of [-1, 1]) k.box(s * 0.34, 0.197, t * 0.966, 0.11, 0.393, 0.11, wood)
          k.box(s * 0.307, 0.668, 0.988, 0.038, 0.456, 0.041, steel, 0.355)
          k.box(s * 0.199, 0.73, -0.465, 0.122, 0.234, 0.137, frame)
        }
        k.box(0, 0.872, 1.066, 0.652, 0.068, 0.069, frame)
      })
    }
}
