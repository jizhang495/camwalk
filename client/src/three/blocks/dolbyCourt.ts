import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { lining, shelves } from './displayJoinery'
import type { ShopOpening } from './shopBacking'

// Phase 2. Howarth's views 2, 11 and 64 and the architects' roof plan and sections AA / BB.
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
// RIBA Journal published Howarth's street and court photographs on 16 July 2026.
// https://www.ribaj.com/riba-awards/2026/east/haworth-tompkins-pembroke-mill-lane-education-cambridge/
// https://democracy.cambridge.gov.uk/documents/s46253/181930FUL%20-%20Report.pdf#page=5
export const red = 'brick:#dfaa90'
export const limestone = 'portland:#eed4ae'
export const copper = 'metal:#7c7068'
const oak = 'matte:#a5754c'
const dark = '#392b26'
const sides = [-1, 1]

// The dark opening leaf sits next to a full height light. It has a
// horizontal break well below the centre, absent on the south block.
export function casement(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  frame: boolean,
  lights: 1 | 2 = 2,
  vent = 0
) {
  const edge = frame ? 0.112 : 0
  k.box(x, y, 0.018, w - edge, h - edge, 0.07, dark)
  k.box(
    x,
    y,
    0.06,
    w - 2 * edge - 0.09,
    h - 2 * edge - 0.09,
    0.04,
    y < 3 ? 'glass:#606665' : y < 7 ? 'glass:#7d8185' : 'glass:#8a929d'
  )
  if (frame) {
    for (const s of sides) {
      k.box(x + (s * (w - edge)) / 2, y, 0.077, edge, h - 2 * edge, 0.21, limestone)
      k.box(x, y + (s * (h - edge)) / 2, 0.078, w, edge, 0.212, limestone)
    }
  } else k.box(x, y - h / 2, 0.062, w + 0.055, 0.055, 0.19, limestone)
  if (lights === 2) {
    k.box(x, y, 0.093, 0.085, h - 2 * edge, 0.085, frame ? limestone : dark)
    if (vent) k.box(x + vent * (w / 4 - edge / 2), y - 0.25 * h, 0.091, w / 2 - edge, 0.056, 0.05, dark)
  }
}

export function courtDoor(k: Kit, x: number, w: number) {
  k.box(x, -0.232, 0.056, w + 0.047, 0.624, 0.193, limestone)
  k.box(x, 1.46, 0.052, w, 3.2, 0.13, limestone)
  k.box(x, 1.31, 0.128, w - 0.32, 2.92, 0.053, dark)
  k.box(x, 1.265, 0.154, w - 0.41, 2.63, 0.05, oak)
  k.box(x, 1.337, 0.18, w - 0.62, 2.073, 0.022, 'glass:#525955')
  for (const s of sides) k.box(x + (s * (w - 0.62)) / 6, 1.34, 0.196, 0.037, 2.1, 0.024, oak)
  k.box(x + w / 2 - 0.235, 1.19, 0.208, 0.034, 0.42, 0.045, 'metal:#b59355')
}

export function courtLamp(k: Kit, x: number, y: number) {
  k.box(x, y, 0.105, 0.036, 0.034, 0.205, dark)
  k.cyl(x, y - 0.135, 0.2, 0.064, 0.064, 0.27, dark, 8)
  k.cyl(x, y - 0.315, 0.2, 0.058, 0.058, 0.123, '#ffedc7', 8)
}

// Faceted brick cheeks project in front of the parapet, the little
// side light at right looking past the face of the adjacent bay.
function oriel(k: Kit, x: number) {
  k.box(x, 11.944, 0.217, 2.085, 3.25, 0.568, red)
  for (const s of sides) {
    k.at(x + s * 1.363, 11.944, 0.248, s * 0.64, () => {
      k.box(0, 0, -0.085, 0.84, 3.248, 0.17, red)
      if (s > 0) {
        k.box(0, -0.126, 0.018, 0.67, 1.77, 0.064, dark)
        k.box(0, -0.126, 0.062, 0.553, 1.63, 0.035, 'glass:#81838a')
      }
    })
  }
  k.at(x, 0, 0.497, 0, () => casement(k, 0, 11.705, 1.53, 2.365, true, 1))
  k.box(x, 10.34, 0.242, 2.075, 0.067, 0.574, copper)
}

export function roomBay(k: Kit, x: number, vent: number, ground = false) {
  if (ground) casement(k, x, 1.555, 2.01, 2.37, true)
  casement(k, x, 5.065, 1.987, 2.292, true, 2, vent)
  casement(k, x, 8.405, 1.987, 2.292, true, 2, vent)
  oriel(k, x)
}

// Two shop shells on Mill Lane. Keep the brick piers between the oak
// screens and cut only the masonry behind the glazing. The old plot
// division coincides with the party wall between the retail units.
export type ShopBay = [centre: number, width: number, door: -1 | 0 | 1]

export function shopOpenings(from: Vec2, to: Vec2, level: number, bays: ShopBay[]): ShopOpening[] {
  const w = Math.hypot(to[0] - from[0], to[1] - from[1])
  return bays.map(([x, width]) => ({
    from,
    to,
    head: level + 3.03,
    span: [0.5 + (x - width / 2 + 0.05) / w, 0.5 + (x + width / 2 - 0.05) / w],
  }))
}

function shopWindow(k: Kit, [x, w, door]: ShopBay) {
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.037), 1.49, -0.029, 0.074, 3.7, 0.204, dark)
    k.box(x + s * (w / 2 - 0.109), 1.52, 0.041, 0.093, 3.505, 0.148, oak)
    k.box(x + s * w * 0.157, 1.727, 0.115, 0.077, 2.518, 0.145, oak)
  }
  k.box(x, 3.146, 0.022, w - 0.13, 0.388, 0.091, dark)
  k.box(x, 3.112, 0.071, w - 0.145, 0.321, 0.072, oak)
  for (const y of [3.026, 3.201]) k.box(x, y, 0.131, w - 0.07, 0.092, 0.097, oak)
  const leaf = door ? w * 0.305 : 0
  const fixed = w - 0.277 - leaf
  const mid = x - (door * leaf) / 2
  k.box(mid, 0.044, -0.042, fixed + 0.08, 0.93, 0.195, dark)
  k.box(mid, 0.128, 0.071, fixed + 0.08, 0.76, 0.072, oak)
  k.box(mid, 0.441, 0.131, fixed + 0.08, 0.092, 0.097, oak)
  panel(k, mid, 1.732, 0.093, fixed, 2.47, 'plateGlass:#9aa7aa')
  if (door) {
    const u = x + door * (fixed / 2)
    k.box(u, -0.036, 0.088, leaf + 0.052, 0.664, 0.235, oak)
    k.box(u, 2.841, 0.178, leaf, 0.263, 0.066, oak)
    for (const s of sides) k.box(u + s * (leaf / 2 - 0.044), 1.5, 0.147, 0.088, 2.426, 0.117, oak)
    panel(k, u, 1.5, 0.145, leaf - 0.166, 2.426, 'plateGlass:#8da1a8')
    k.box(u - door * w * 0.129, 1.245, 0.22, 0.038, 0.585, 0.039, 'metal:#bda16e')
  }
}

// The planning report identifies two units. The fit-out is an estimate.
// Keep the displays bare until an occupant is confirmed. Stop short of
// the wall to the covered walk along the court side of the building.
export function retailShell(k: Kit, w: number, bays: ShopBay[]) {
  const east = bays.length === 3
  lining(k, w - 0.35, 3.12, 8.67, '#d8d1c0', east ? '#918378' : '#a6a39d')
  for (const bay of bays) {
    shopWindow(k, bay)
    const [x, , door] = bay
    k.box(x, 2.955, -4.28, 0.159, 0.33, 8.51, oak)
    for (const z of [-1.4, -3.96, -6.52]) {
      k.cyl(x, 2.702, z, 0.092, 0.106, 0.182, dark, 8)
      k.cyl(x, 2.608, z, 0.086, 0.086, 0.01, '!#fff0d8', 8)
    }
    if (east) {
      k.at(x, 0, -8.396, 0, () => shelves(k, 3.17, oak, [], 5))
      // Leave the two end doorways clear.
      const u = x - 0.516 * door
      k.box(u, 0.862, -1.42, 1.725, 0.076, 0.842, oak)
      for (const s of sides) k.box(u + s * 0.656, 0.414, -1.42, 0.06, 0.828, 0.729, oak)
    } else {
      for (const [i, h] of [0.68, 0.993].entries()) {
        const u = x - 0.6 * door + 0.687 * (i - 0.5)
        k.box(u, h / 2, -1.2 - i * 0.361, 0.672, h, 0.669, limestone)
        k.box(u, h, -1.2 - i * 0.361, 0.691, 0.044, 0.69, oak)
      }
    }
  }
  if (!east) {
    k.box(-1.48, 1.56, -6.78, 4.555, 3.12, 0.113, '#b9b4a8')
    for (let i = 0; i < 9; i++) k.box(-3.41 + 0.457 * i, 1.56, -6.68, 0.069, 3.12, 0.14, oak)
  }
}

// The north rooms span the cloister. The map follows the inner wall.
// Carry the ribs to the outer edge above head height, with brick piers
// against the mapped wall so the whole undercroft stays walkable.
export function cloister(k: Kit, w: number, centres: number[], entrance: number) {
  k.box(0, 8.424, 1.452, w + 0.063, 10.249, 3.02, red)
  k.box(0, 3.296, 1.462, w + 0.067, 0.12, 2.987, limestone)
  k.box(0, 0.14, 0.035, w, 0.76, 0.093, 'brick:#bd8a73')
  for (let i = 0; i < centres.length; i++) {
    const x = centres[i]
    const u = i ? (centres[i - 1] + x) / 2 : -w / 2 + 0.175
    k.box(u, 1.465, 0.066, 0.51, 3.613, 0.28, red)
    k.box(u, 3.184, 1.537, 0.498, 0.156, 2.795, limestone)
    courtLamp(k, u + 0.345, 2.933)
    if (i === entrance) courtDoor(k, x, 1.71)
    else {
      k.box(x, 1.917, 0.057, 1.81, 1.612, 0.137, dark)
      k.box(x, 1.921, 0.131, 1.664, 1.467, 0.036, 'glass:#636461')
      k.box(x, 1.917, 0.157, 0.061, 1.513, 0.032, oak)
      k.box(x, 1.087, 0.088, 1.876, 0.108, 0.237, limestone)
      // The row of oak benches in Howarth's view along the cloister.
      // Shallow seats leave the full mapped walking line clear.
      k.box(x, 0.464, 0.122, 1.724, 0.091, 0.217, oak)
      for (const y of [0.719, 0.842, 0.965]) k.box(x, y, 0.097, 1.594, 0.088, 0.048, oak)
      for (const s of sides) {
        k.box(x + s * 0.797, 0.369, 0.135, 0.073, 1.282, 0.068, oak)
        k.box(x + s * 0.797, 0.692, 0.164, 0.085, 0.057, 0.144, oak)
      }
    }
    k.at(0, 0, 2.962, 0, () => roomBay(k, x, i % 2 ? 1 : -1))
  }
}

// Hit-and-miss brick above the roof. Strips form a lattice on the
// exposed faces, so each void reads as a shadow even at street level.
export function brickVent(k: Kit, x: number, y: number, z: number, w: number, h: number, brick: string) {
  k.at(x, y, z, 0, () => {
    k.box(0, h / 2, 0, w, h, w, brick)
    for (let i = 0; i < 4; i++) {
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        const rows = w > 1 ? 11 : 5
        const step = (h * 0.75) / rows
        k.box(0, h * 0.55, w / 2, w * 0.75, step * rows, 0.019, '#493931')
        for (let j = 1; j < rows; j++)
          k.box(0, 0.175 * h + j * step, w / 2 + 0.015, w * 0.774, step * 0.47, 0.028, brick)
        for (const s of w > 1 ? [-1, 0, 1] : [0])
          k.box(s * w * 0.19, h * 0.55, w / 2 + 0.021, w * 0.082, step * rows, 0.027, brick)
      })
    }
  })
}

// Cross-section AA. The off-centre ridge and solar arrays sit behind
// the faceted attic. Local X follows the ridge, Z faces into the court.
export function courtRoof(k: Kit, w: number, westGable: boolean, eastGable: boolean, panelsBoth = false) {
  for (const s of sides) {
    const run = s < 0 ? 2.82 : 4.56
    const depth = Math.hypot(run, 2.46)
    const r = s * Math.atan2(2.46, run)
    k.box(0, 14.699, (s * run) / 2, w, 0.153, depth + 0.04, copper, r)
    if (s === 1 || panelsBoth) {
      k.box(0, 14.834, (s * run) / 2, w - 0.544, 0.078, depth - 0.59, 'glass:#42515f', r)
      const bays = Math.round(w / 1.2)
      for (let i = 1; i < bays; i++)
        k.box(
          (i / bays - 0.5) * (w - 0.544),
          14.89,
          (s * run) / 2,
          0.032,
          0.043,
          depth - 0.61,
          'metal:#8d9597',
          r
        )
    }
  }
  k.box(0, 15.987, 0, w + 0.052, 0.112, 0.158, copper)
  function gable(s: number) {
    const x = s * (w / 2 - 0.065)
    const a = s > 0 ? -2.82 : 4.56,
      b = s > 0 ? 4.56 : -2.82
    k.tri([x, 13.514, a], [x, 15.974, 0], [x, 13.514, b], red, [
      [a, 0],
      [0, 2.46],
      [b, 0],
    ])
  }
  if (eastGable) gable(1)
  if (westGable) gable(-1)
}

export function northRoof(k: Kit, left: number, right: number, level: number) {
  // One continuous ridge on the three mapped construction plots.
  k.at(-36.35, level, 269.5, 0.2575, () => {
    k.at((left + right) / 2, 0, 0, 0, () => courtRoof(k, right - left, left === 0, right > 24))
  })
}
