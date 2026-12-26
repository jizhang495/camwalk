import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { blockwork } from '../regional/fawcettCourt'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { length, yawOf } from '../streetPlan'
import { cladding, frame, light, panel, screen, steel } from './franklinCourt'
import type { BuildingDetail, Elevation } from './types'

// The west and south elevations are visible in the September 2017 West
// Cambridge Design and Access Statement, fig. 75, and Geograph 38530.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=41
// https://www.geograph.org.uk/photo/38530
// https://www.geograph.org.uk/photo/7929059 (August 2024, weathered boards)
// Main wings rise one storey above the link like their neighbours to the east.
const wing = 11.4,
  link = 8.55,
  soffit = 2.7
const roof = 'matte:#686b69'

// Distances measured from the left on the west block, mirrored on the east.
// The narrow lights are separate openings, beside the projecting boxes.
type Stack = [along: number, width: number, divider?: number]
const flank: Stack[] = [
  [1.65, 1.68, 0.2],
  [3.46, 0.44],
  [8.05, 1.82],
  [13.22, 1.72, 0.2],
  [18.44, 1.82],
  [23.35, 1.83, 0.23],
]
const court: Stack[] = [
  [1.05, 2.02, 0.07],
  [4.42, 1.6, 0.2],
  [8.58, 1.84],
  [12.04, 1.22],
]
const end: Stack[] = [
  [1.28, 1.83, 0.21],
  [6.03, 0.46],
  [11.12, 1.77, -0.17],
]
const rear: Stack[] = [
  [1.38, 1.72, -0.21],
  [6.4, 0.45],
  [10.78, 1.82],
]
const innerLink: Stack[] = [
  [2.55, 0.45],
  [5.66, 1.86, 0.21],
  [10.65, 1.88],
]
const outerLink: Stack[] = [
  [1.62, 1.6],
  [4.13, 0.46],
  [6.35, 1.66, 0.21],
  [8.56, 0.46],
  [11.12, 1.6],
]

// One entry per original outline edge, starting on the west side of the court.
const layout: [Stack[], number][] = [
  [court, 19.3],
  [innerLink, 14.23],
  [court, 19.3],
  [end, 12.12],
  [flank, 25],
  [rear, 12.8],
  [[], 3.73],
  [outerLink, 12.8],
  [[], 3.64],
  [rear, 12.8],
  [flank, 25],
  [end, 12.12],
]

function upper(k: Kit, w: number, edge: number, top: number) {
  const inner = edge === 0 || edge === 2
  const flip = edge >= 2 && edge <= 5 ? -1 : 1
  const [stacks, span] = layout[edge]
  cladding(k, w, soffit, top, edge * 13)
  // The stair glazing runs through all three storeys above the court door.
  const stair = flip * w * 0.362
  if (inner) k.box(stair, (soffit + top) / 2, 0.043, 1.59, top - soffit - 0.15, 0.074, frame)
  for (let floor = 0; floor < (top === wing ? 3 : 2); floor++) {
    const sill = 3.68 + floor * 2.75
    k.box(0, sill - 0.035, 0.038, w + 0.065, 0.085, 0.055, frame)
    stacks.forEach(([along, width, divider], i) => {
      const x = flip * w * (along / span - 0.5)
      light(k, x, sill, width, (divider ?? 0) * flip, divider !== undefined, edge * 17 + floor * 7 + i * 4)
    })
    if (inner) {
      panel(k, stair, sill - 0.82, 0.094, 1.36, 1.62, 'glass:#70828a')
      panel(k, stair, sill + 0.88, 0.094, 1.36, 0.92, 'glass:#455869')
      k.box(stair, sill + 0.46, 0.11, 0.068, 2.62, 0.046, steel)
    }
  }
}

function ground(k: Kit, site: Feature, face: Elevation, base: number, edge: number) {
  const { w } = face
  const flip = edge >= 2 && edge <= 5 ? -1 : 1
  const x = (along: number) => flip * (along - w / 2)
  const step = (u: number) => threshold(k, site, face, u)
  if (edge === 3 || edge === 11) {
    // Retain a shadowed corner and inset entrance but keep the closed faces
    // close to the collision line. The path across the court stays open.
    const at = (u: number, v: number) => blockwork(k, Math.min(x(u), x(v)), Math.max(x(u), x(v)), base, soffit)
    at(1.9, 6.64)
    at(8.85, w)
    for (const [u, d] of [
      [0.95, 1.9],
      [7.745, 2.21],
    ]) {
      const y = step(x(u))
      k.box(x(u), (soffit + base) / 2, -0.21, d, soffit - base, 0.055, '#393939')
      k.box(x(u), soffit - 0.04, -0.094, d, 0.09, 0.245, steel)
      screen(k, x(u), y, -0.18, d - 0.14, 2.29, 2, flip > 0 ? 1 : 0)
      k.box(x(u), y - 0.045, -0.055, d, 0.1, 0.32, 'portland:#ccc6b9')
    }
    screen(k, x(3.08), 1.11, 0, 1.03, 1.45, 1)
    screen(k, x(9.96), 1.18, 0, 0.42, 1.32, 1)
    k.box(x(6.13), 1.45, 0.027, 0.74, 0.49, 0.056, frame)
    k.sign(x(6.13), 1.45, 0.066, 0.73, 0.46, 'Franklin Court', '#272b2d', '#ece9de', 0, {
      font: 'Arial,sans-serif',
      height: 0.09,
      border: false,
      pixelsPerMetre: 600,
    })
    return
  }
  blockwork(k, -w / 2, w / 2, base, soffit)
  if (edge === 0 || edge === 2) {
    for (const d of [2.48, 7.36, 11.2]) screen(k, x(d), 1.1, 0, 1.93, 1.37, 3)
    const door = flip * w * 0.362
    screen(k, door, step(door), 0, 1.59, 2.36, 2, flip > 0 ? 0 : 1)
  } else if (edge === 4 || edge === 10) {
    for (const [u, width, count] of [
      [1.54, 1.56, 2],
      [4.18, 0.45, 1],
      [8.67, 3.45, 4],
      [13.53, 3.43, 4],
      [18.1, 1.16, 1],
      [20.24, 2.03, 2],
    ]) {
      screen(k, x(u), 1.29, 0, width, 1.24, count)
    }
  } else if (edge === 1 || edge === 7) {
    for (const t of [-0.31, 0.31]) screen(k, w * t, 1.12, 0, 2.04, 1.34, 3)
    if (edge === 1) screen(k, 0.26, step(0.26), 0, 1.22, 2.29, 1, 0)
  } else if (edge === 5 || edge === 9) {
    for (const d of [1.98, 9.58]) screen(k, x(d), 1.23, 0, 1.86, 1.26, 2)
  }
}

export default {
  id: 'w164348263',
  name: 'Franklin Court',
  view: [-1937.8, -625.8, -1932.84, -661.61, 4.7],
  wall: 'portland:#ece5d6',
  roof,
  eaves: wing,
  roofRise: 0,
  mass(k, site) {
    walls(k, site, wing, (face, base, i) => {
      const top = i === 1 || (i >= 6 && i <= 8) ? link : wing
      ground(k, site, face, base, i)
      upper(k, face.w, i, top)
    })
    const p = site.points
    // The two extra walls start on the link roof, above the shared edges.
    for (const [a, b] of [
      [1, 9],
      [6, 2],
    ]) {
      const u = p[a],
        v = p[b]
      k.at((u[0] + v[0]) / 2, 0, (u[1] + v[1]) / 2, yawOf(u, v), () =>
        cladding(k, length(u, v), link - 0.11, wing, a)
      )
    }
    function lid(h: number, ...indices: number[]) {
      sheet(
        k,
        indices.map((i): P3 => [p[i][0], h - 0.095, p[i][1]]),
        roof
      )
    }
    lid(wing, 11, 0, 1, 9, 10)
    lid(wing, 4, 5, 6, 2, 3)
    lid(link, 1, 2, 6, 9)
    lid(link, 9, 6, 7, 8)
    return true
  },
} satisfies BuildingDetail
