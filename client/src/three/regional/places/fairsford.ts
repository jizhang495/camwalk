import type { Feature, Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { homes, paintHome } from '../fairsford'
import type { Place } from '../placePainters'
import { along, boardFence, pave, shrub } from '../placeParts'
import plan, {
  corner,
  east,
  ends,
  fences,
  garden,
  lamps,
  lawns,
  mouth,
  paving,
  railing,
  shrubs,
  south,
  terraces,
  west,
} from './plans/fairsford'

// Fairsford Place: red-brown and buff block paving from wall to wall, a pale edging in
// front of the doors, and black lamps with a swan neck.
//
// Paving, edging, the cobbled corner beside 1 and the lamp in front of 21:
// https://www.geograph.org.uk/photo/5512027 (26 August 2017). The front garden of 22 with
// its hoop railings: https://www.rightmove.co.uk/properties/168394178 (2025), looked at only.
// Estimated: the edging before 1 to 12, the second lamp, all back gardens and the fences.
const blocks = 'herringbone:#ece4d2',
  edging = 'portland:#b9b2a4',
  black = '#1f2022'

/** Lamp under a wide shade that hangs from a swan neck. The neck leans along local +Z. */
function lamp(k: Kit) {
  k.cyl(0, 0.62, 0, 0.066, 0.078, 1.36, black, 10)
  k.cyl(0, 1.32, 0, 0.05, 0.075, 0.08, black, 10)
  k.cyl(0, 2.95, 0, 0.04, 0.048, 3.3, black, 8)
  k.cyl(0, 4.6, 0, 0.055, 0.055, 0.08, black, 8)
  const r = 0.27,
    neck = Array.from({ length: 8 }, (_, i): [number, number] => {
      const t = Math.PI * (1 - (i / 7) * 1.02)
      return [r + r * Math.cos(t) + 0.02, 4.95 + r * Math.sin(t)]
    })
  k.rod(0, 4.55, 0, 0, 4.95, 0.02, 0.024, black, 6)
  neck.slice(1).forEach(([z, y], i) => k.rod(0, neck[i][1], neck[i][0], 0, y, z, 0.024, black, 6))
  const z = 0.56
  k.cyl(0, 4.86, z, 0.05, 0.07, 0.16, black, 8)
  k.cyl(0, 4.72, z, 0.08, 0.13, 0.14, black, 12)
  k.cyl(0, 4.6, z, 0.13, 0.29, 0.11, '#2b2d2e', 14)
  k.cyl(0, 4.535, z, 0.29, 0.29, 0.025, '#d9d6c8', 14)
  k.cyl(0, 4.42, z, 0.15, 0.09, 0.2, 'glass:#cfcab6', 10)
}

/** Low railings with a hoop over every two bars. */
function hoops(k: Kit, line: Vec2[]) {
  along(k, line, 2.4, (size) => {
    k.box(-size / 2, 0.45, 0, 0.05, 1.06, 0.05, black)
    for (const y of [0.12, 0.7]) k.box(0, y, 0, size, 0.03, 0.014, black)
    const n = Math.max(2, Math.round(size / 0.26)),
      s = size / n
    for (let i = 0; i < n; i++) {
      const x = -size / 2 + (i + 0.5) * s,
        w = s * 0.27
      for (const u of [-w, w]) k.rod(x + u, 0.08, 0, x + u, 0.78, 0, 0.0075, black, 4)
      k.rod(x - w, 0.78, 0, x - w * 0.6, 0.85, 0, 0.0075, black, 4)
      k.rod(x - w * 0.6, 0.85, 0, x + w * 0.6, 0.85, 0, 0.0075, black, 4)
      k.rod(x + w * 0.6, 0.85, 0, x + w, 0.78, 0, 0.0075, black, 4)
    }
  })
}

const curbs: Vec2[][] = [
  // Beside 21, round its corner and along the row
  [
    east(-1.35, -9.5),
    east(-1.35, 0.3),
    east(-1, 1),
    east(-0.3, 1.4),
    east(32, 1.4),
    east(33, 1.15),
    east(33.7, 0.5),
  ],
  // Before 5 to 1 and round to Abbey Walk
  [
    west(-0.2, 1.15),
    west(24.2, 1.15),
    corner(4, 1.15),
    corner(7.2, 1.35),
    corner(8.6, 1.1),
    mouth(-0.5, 1.6),
    mouth(1.4, 1.5),
    mouth(13.9, 1.4),
  ],
  [south(-7.2, 1.15), south(34, 1.15)],
]
const cobbles: Vec2[] = [
  corner(4.6, 0.12),
  corner(4.6, 1.05),
  corner(7.2, 1.22),
  corner(8.3, 1),
  corner(8.3, 0.12),
]

const place: Place = {
  *paint(k) {
    pave(k, paving, -0.014, blocks)
    yield
    for (const line of curbs) {
      along(k, line, 1.83, (size) => k.box(0, -0.03, 0, size - 0.008, 0.08, 0.13, edging))
      yield
    }
    pave(k, cobbles, 0.004, 'cobble:#b8b2a6')
    // Iron covers in the middle of the lane
    for (const [u, v] of [
      [2.6, 3.4],
      [7.4, 4.2],
    ])
      pave(
        k,
        [
          east(u - 0.35, v - 0.24),
          east(u + 0.35, v - 0.24),
          east(u + 0.35, v + 0.24),
          east(u - 0.35, v + 0.24),
        ],
        -0.004,
        'matte:#4b4845'
      )
    yield
    pave(k, garden, 0.002, 'aggregate:#7a6650')
    for (const part of lawns) pave(k, part, -0.012, 'grass:#78a556')
    for (const part of terraces) pave(k, part, -0.012, 'flags:#c5bba9')
    yield
    for (const { at, to } of lamps)
      terrain(k, () => k.at(at[0], 0, at[1], Math.atan2(to[0] - at[0], to[1] - at[1]), () => lamp(k)))
    hoops(k, railing)
    yield
    for (const line of [...fences, ...ends]) {
      boardFence(k, line, 1.7)
      yield
    }
    for (const [at, size, tint] of shrubs) {
      shrub(k, ...at, size, tint)
      yield
    }
  },
  homes: Object.fromEntries(
    plan.homes.map((id) => [id, (k: Kit, site: Feature) => paintHome(k, site, homes[id])])
  ),
}
export default place
