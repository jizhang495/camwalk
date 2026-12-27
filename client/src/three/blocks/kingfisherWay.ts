import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { cedar, copper, deck, frame, guard, opening, sliders } from '../regional/accordiaParts'
import { pierced, type Opening } from '../regional/ironworksParts'
import { threshold, walls } from '../regional/placeParts'

// ACRA, Accordia Design Guide (March 2020), FCB02 and FCB03, pp.21–22.
// https://www.greatercambridgeplanning.org/media/30wjtk0q/accordia-design-guide.pdf
// Both have a granite gabion parking storey. The plan follows its outer
// face. The timber grid and the glazed rooms sit above the parking deck.
const wire = 'metal:#82857e'
export const oak = 'matte:#b39c7f'

function foyer(k: Kit, w: number, h: number, depth: number) {
  sliders(3)(k, w, h, depth)
  for (const s of [-1, 1]) {
    k.box(s * 0.38, 1.09, 0.086, 0.044, 0.66, 0.055, 'metal:#c1c5c1')
    k.box(s * (w / 2 + 0.087), h / 2, 0.18, 0.18, h, 0.44, copper)
  }
  k.box(0, h + 0.073, 0.39, w + 0.36, 0.146, 0.97, copper)
  k.box(w / 2 + 0.083, 1.34, 0.42, 0.13, 0.27, 0.06, frame)
  panel(k, w / 2 + 0.083, 1.4, 0.455, 0.094, 0.085, 'metal:#bdbbad')
}

function gate(k: Kit, w: number, h: number) {
  panel(k, 0, h / 2, 0.012, w, h, 'matte:#262723')
  for (let j = 0; j < 26; j++) k.box(w * ((j + 0.5) / 26 - 0.5), h / 2, 0.064, 0.049, h, 0.072, frame)
  for (const y of [0.11, h - 0.11]) k.box(0, y, 0.112, w, 0.079, 0.039, frame)
}

export function podium(k: Kit, site: Feature, y: number, doors: number[], parking: number) {
  walls(k, site, y, (face, base, i) => {
    const { w } = face
    const cuts: Opening[] = []
    if (i === 1) {
      for (const x of doors) {
        const sill = threshold(k, site, face, x) + 0.025
        cuts.push(opening(x, sill, 3, y - 0.38 - sill, foyer, 0.21, copper))
      }
      cuts.push(opening(parking, base, 4.45, y - 0.28 - base, gate, 0.19, frame))
    }
    pierced(k, [-w / 2, w / 2], [base, y], 'rubble:#c1c1b8', cuts)
    // Coarser basket joints, with the fine wire omitted at city scale.
    let l = -w / 2
    const mesh = (r: number) => {
      const n = Math.ceil((r - l) / 0.52)
      for (let j = 0; j < n; j++)
        panel(k, l + ((r - l) * (j + 0.5)) / n, (base + y) / 2, 0.014, j % 4 ? 0.014 : 0.035, y - base, wire)
      for (let top = y - 0.43; top > base; top -= 0.36) panel(k, (l + r) / 2, top, 0.018, r - l, 0.021, wire)
    }
    for (const o of cuts.sort((a, b) => a.x - b.x)) {
      mesh(o.x - o.w / 2)
      l = o.x + o.w / 2
    }
    mesh(w / 2)
    k.box(0, y - 0.094, -0.028, w + 0.022, 0.21, 0.19, frame)
  })
  deck(k, site.points, y, 'matte:#93836e')
}

// The two map quadrilaterals run SW, SE, NE, NW. Match the taper of the
// long sides when cutting the rooms back behind the open terraces.
export function plan([sw, se, ne, nw]: Vec2[]) {
  return (x: number, north: number): Vec2 => [
    (sw[0] * (1 - x) + se[0] * x) * (1 - north) + (nw[0] * (1 - x) + ne[0] * x) * north,
    (sw[1] * (1 - x) + se[1] * x) * (1 - north) + (nw[1] * (1 - x) + ne[1] * x) * north,
  ]
}

export function slabs(k: Kit, site: Feature, floors: number[], h: number) {
  for (const y of [...floors.slice(1), h]) {
    deck(k, site.points, y, y === h ? 'matte:#777974' : 'matte:#a08971')
    deck(k, site.points, y - 0.215, cedar, true)
  }
}

// Open edges of each terrace. Outer rails and glass are independent of the
// oak uprights so the recessed, copper-faced corner can omit those posts.
export function terrace(k: Kit, l: number, r: number, floors: number[], h: number, posts: number[]) {
  const w = r - l,
    x = (l + r) / 2
  for (const y of floors) {
    if (y > floors[0]) k.box(x, y - 0.1075, -0.048, w, 0.239, 0.19, posts.length ? oak : copper)
    guard(k, x, y + 0.015, -0.148, w - 0.09, true)
    const n = Math.ceil(w / 1.6)
    for (let j = 1; j < n; j++) panel(k, l + (w * j) / n, y + 0.53, -0.129, 0.044, 1, frame)
  }
  k.box(x, h - 0.1075, -0.038, w, 0.247, 0.26, copper)
  for (const u of posts) k.box(u, (floors[0] + h) / 2 - 0.11, 0.027, 0.235, h - floors[0] - 0.22, 0.26, oak)
}

// Windows are given as centre along the elevation, width in metres, lights.
// Folded horizontal copper seams stop at the reveals.
export function bays(
  k: Kit,
  w: number,
  floors: number[],
  h: number,
  lights: [number, number, number][],
  timber = false
) {
  const cuts: Opening[] = []
  for (const [i, y] of floors.entries()) {
    const dy = (floors[i + 1] ?? h) - y
    let left = -w / 2
    const seam = (right: number) => {
      if (timber || right - left < 0.1) return
      for (let n = 1; n <= 5; n++)
        panel(k, (left + right) / 2, y + (dy * n) / 6, 0.008, right - left, 0.016, 'metal:#594638')
    }
    for (const [j, [x, width, n]] of lights.entries()) {
      seam(x - width / 2)
      left = x + width / 2
      const shade = (3 * j + i) % 7 === 1 ? 0.53 : 0
      cuts.push(
        opening(
          x,
          y + (timber ? 0.027 : 0.13),
          width,
          dy - (timber ? 0.29 : 0.49),
          sliders(n, shade),
          0.125,
          frame
        )
      )
    }
    seam(w / 2)
    if (!timber) panel(k, 0, y + dy - 0.055, 0.008, w, 0.022, 'metal:#614735')
  }
  pierced(k, [-w / 2, w / 2], [floors[0], h], timber ? 'matte:#977056' : copper, cuts)
}
