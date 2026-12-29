import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { elevation, masonry, opening, panel, sheet, stroke, type Opening, type Point } from './botolphMasonry'
import { eaves, lead, plum, steel, type Wall } from './downingLabs'

// Genetics, north service elevation. Robert Lamb, 13 November 2021.
// https://www.geograph.org.uk/photo/7018284
// The narrow casements in the four eastern bays are separate openings.
// Their steel glazing bars sit behind the stone crosses and deep jambs.
const trim = 'portland:#dad0bb'
const edge = 'portland:#b1a38e'
const shadow = '#514b47'
const panes = ['glass:#39404a', 'glass:#51606a', 'glass:#47494a', 'glass:#677076']

// The shaded, weathered lower storey is markedly greyer than the
// segmental pediments above it. Turn its double plinth around the corner
// without drawing either course across a service entrance.
export function laneFace(k: Kit, site: Feature, i: number, j: number, draw: (wall: Wall) => void) {
  elevation(k, site, site.points[i], site.points[j], (w, base, grade) => {
    const holes: Opening[] = []
    draw({ k, w, base, grade, holes, stone: 'portland:#d7cbb9' })
    masonry(
      k,
      w,
      base,
      5.95,
      'portland:#aaafb6',
      holes.filter((o) => o.head <= 5.95),
      '#888580'
    )
    masonry(
      k,
      w,
      5.95,
      eaves,
      plum,
      holes.filter((o) => o.sill >= 5.95),
      '#ac9f90'
    )
    let from = -w / 2
    const plinth = (to: number) => {
      const x = (from + to) / 2
      k.box(x, 1.379, 0.041, to - from, 0.123, 0.243, 'portland:#c5c5c2')
      k.box(x, 1.277, 0.049, to - from, 0.082, 0.173, 'portland:#818184')
      k.box(x, 1.189, 0.037, to - from, 0.094, 0.231, 'portland:#b4b2ad')
      k.box(x, (base + 0.25) / 2, 0.017, to - from, 0.25 - base, 0.078, 'portland:#747477')
    }
    for (const o of holes.filter((o) => o.sill < 1.45).sort((a, b) => a.x - b.x)) {
      plinth(o.x - o.w / 2 - 0.084)
      from = o.x + o.w / 2 + 0.084
    }
    plinth(w / 2)
  })
}

// A deep corbel and a thinner projecting moulding follow the shallow
// arch of each ground-floor window. The narrow adjacent sash has neither.
function apron(k: Kit, x: number, w: number) {
  const half = w / 2 + 0.102
  const bottom = (u: number) => 6.397 - 0.213 * (u / half) ** 2
  for (let j = -3; j < 3; j++) {
    const a = (j * half) / 3,
      b = ((j + 1) * half) / 3
    const l = x + a,
      r = x + b,
      low = bottom(a),
      high = bottom(b)
    sheet(k, [l, low, 0.176], [r, high, 0.176], [r, 6.729, 0.176], [l, 6.729, 0.176], edge, 0.71, 0.96)
    sheet(k, [r, high, 0.176], [l, low, 0.176], [l, low, 0], [r, high, 0], shadow)
    stroke(k, l, low + 0.044, r, high + 0.044, 0.187, 0.086, '#8b8072')
    stroke(k, l, low - 0.193, r, high - 0.193, 0.205, 0.153, '#494646')
    stroke(k, l, low - 0.317, r, high - 0.317, 0.217, 0.114, 'portland:#d1ccc0')
  }
  for (const s of [-1, 1]) {
    const u = x + s * (half - 0.065)
    k.box(u, 6.463, 0.093, 0.131, 0.559, 0.19, edge)
    k.box(u, 6.681, 0.131, 0.184, 0.115, 0.223, trim)
  }
  k.box(x, 6.74, 0.11, w + 0.231, 0.092, 0.273, 'portland:#867d74')
  k.box(x, 6.84, 0.146, w + 0.248, 0.146, 0.343, 'portland:#c2b9ad')
  panel(k, x, 6.54, 0.187, 0.205, 0.13, '#515255')
}

export function casements(
  wall: Wall,
  x: number,
  w: number,
  foot: number,
  head: number,
  n: number,
  corbel = false
) {
  const { k, holes } = wall
  const h = head - foot,
    split = foot + h * 0.512,
    y = foot + h / 2,
    step = w / n
  holes.push(opening(x, w, foot, head))
  for (let i = 0; i < n; i++) {
    const u = x + step * (i + 0.5 - n / 2)
    const seed = Math.abs(Math.round(x * 79 + foot * 37) + 3 * i)
    panel(k, u, (foot + split) / 2, -0.16, step, split - foot, panes[seed % 4], 0.69, 0.93)
    panel(k, u, (split + head) / 2, -0.16, step, head - split, panes[(seed + 1) % 4], 0.94, 0.74)
    panel(k, u, y, -0.13, 0.034, h, steel)
    if (i) k.box(u - step / 2, y, -0.038, 0.105, h, 0.219, trim)
  }
  for (const s of [-1, 1]) {
    const jamb = x + s * (w / 2 + 0.053)
    k.box(jamb, y, 0.018, 0.135, h, 0.131, trim)
    panel(k, x + s * (w / 2 - 0.033), y, -0.099, 0.07, h, steel)
    for (const dy of [0.165, 0.334]) panel(k, x, split + h * dy * s, -0.126, w, 0.032, steel)
    panel(k, x, split + s * 0.078, -0.107, w, 0.056, steel)
  }
  k.box(x, split, -0.033, w, 0.112, 0.194, trim)
  k.box(x, head + 0.076, 0.017, w + 0.248, 0.153, 0.166, trim)
  if (corbel) return apron(k, x, w)
  k.box(x, foot - 0.065, 0.025, w + 0.25, 0.138, 0.376, trim)
  k.box(x, foot - 0.16, 0.081, w + 0.24, 0.057, 0.239, edge)
}

// Lead capping, projecting drip, recessed soffit and small dentils in
// the curved pediments over the lane and the east return. The plain
// limestone field on this side has no carved arms.
export function labPediment(k: Kit, x: number, span: number, rise: number) {
  const half = span / 2
  const radius = (half * half + rise * rise) / (2 * rise)
  const angle = Math.asin(half / radius)
  const cy = 15.58 + rise - radius
  const point = (a: number, inset: number, z: number): Point => [
    x + (radius - inset) * Math.sin(a),
    cy + (radius - inset) * Math.cos(a),
    z,
  ]
  const count = 20
  for (let i = 0; i < count; i++) {
    const a = angle * ((2 * i) / count - 1),
      b = angle * ((2 * (i + 1)) / count - 1)
    k.tri([x, 15.56, 0.08], point(b, 0, 0.08), point(a, 0, 0.08), trim)
    const strip = (u: number, z: number, v: number, depth: number, tint: string) =>
      sheet(k, point(b, u, z), point(a, u, z), point(a, v, depth), point(b, v, depth), tint)
    strip(0, -2.8, 0, 0.46, lead)
    strip(0, 0.46, 0.084, 0.46, lead)
    strip(0.084, 0.46, 0.135, 0.368, edge)
    strip(0.135, 0.368, 0.25, 0.368, trim)
    strip(0.25, 0.368, 0.25, 0.141, shadow)
    strip(0.25, 0.141, 0.43, 0.141, '#796e60')
    strip(0.43, 0.141, 0.49, 0.08, edge)
    if (i > 0 && i < count - 1) {
      const mid = (a + b) / 2
      k.box(...point(mid, 0.318, 0.228), 0.16, 0.153, 0.19, edge, 0, 0, -mid)
    }
  }
  k.box(x, 15.64, 0.158, span - 0.14, 0.126, 0.275, trim)
}

// Broken horizontal mouldings and a deep triangular hood over the north
// doorway. Leave the south portal's carving and Gibbs surround intact.
export function hood(k: Kit, x: number) {
  k.box(x, 10.88, 0.018, 4.44, 1.476, 0.112, trim)
  k.box(x, 10.24, 0.081, 1.976, 0.421, 0.165, edge)
  k.box(x, 10.233, 0.178, 0.378, 0.505, 0.178, trim)
  k.box(x, 10.501, 0.217, 2.609, 0.124, 0.435, edge)
  k.box(x, 10.591, 0.253, 2.742, 0.092, 0.48, trim)
  const tip: Point = [x, 11.14, 0.226]
  k.tri([x - 1.26, 10.59, 0.226], [x + 1.26, 10.59, 0.226], tip, edge)
  for (const s of [-1, 1]) {
    const u = x + s * 1.688
    k.box(u, 10.213, 0.09, 1.063, 0.142, 0.264, edge)
    k.box(u, 10.322, 0.114, 1.137, 0.073, 0.292, trim)
    k.box(x + s * 1.105, 8.24, 0.073, 0.167, 3.688, 0.172, edge)
    k.box(x + s * 1.105, 6.619, 0.164, 0.295, 0.211, 0.245, trim)
    k.box(x + s * 1.105, 9.925, 0.164, 0.324, 0.16, 0.242, trim)
    const turn = -s * Math.atan2(0.539, 1.325)
    k.box(x + s * 0.66, 10.875, 0.283, 1.452, 0.138, 0.357, trim, 0, 0, turn)
    k.box(x + s * 0.68, 10.97, 0.277, 1.528, 0.072, 0.495, lead, 0, 0, turn)
  }
}
