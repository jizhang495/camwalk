import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { graphite, silver } from '../regional/babbageParts'
import { sheet, threshold, type P3 } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import { length, yawOf } from '../streetPlan'
import type { Elevation } from './types'

// John Sutton, 31 January 2021. N Chadwick, 26 October 2018.
// https://www.geograph.org.uk/photo/6743373
// https://www.geograph.org.uk/photo/6438086
const black = 'enamel:#262a2e',
  bolt = 'metal:#adb5b4',
  bright = 'plateGlass:#b3cfcf',
  shade = 'glass:#688389',
  cream = 'render:#f1e7cd',
  sill = 2.52,
  rail = 3.39,
  top = 8.575,
  shoulder = 11.002

// The surviving brick wing has two continuous bands of dark casements.
// Its pitched tile skirt and roof lights end beside the new south wall.
function oldWing(k: Kit, w: number, foot: number) {
  const l = -w / 2,
    r = w / 2
  k.box(0, (5.982 + foot) / 2, -0.099, w, 5.982 - foot, 0.198, 'stock:#dfc292')
  for (const [bottom, head, count] of [
    [0.824, 2.319, 18],
    [3.998, 6.033, 15],
  ]) {
    const a = l + 0.364,
      b = r - 1.897,
      h = head - bottom
    panel(k, (a + b) / 2, (head + bottom) / 2, 0.028, b - a, h, 'glass:#41473f')
    for (let i = 0; i <= count; i++) {
      const x = a + ((b - a) * i) / count
      k.box(x, (bottom + head) / 2, 0.056, 0.056, h, 0.103, black)
      if (i % 3 === 2 && i < count)
        panel(k, x + 0.324, (bottom + head) / 2, 0.052, 0.521, h - 0.174, bottom > 3 ? '#b7b19c' : '#67685d')
    }
    for (const y of [bottom, head]) k.box((a + b) / 2, y, 0.064, b - a + 0.076, 0.095, 0.148, black)
  }
  for (const x of [l + 0.378, l + 7.913, 0, r - 4.876, r - 1.907])
    k.cyl(x, 2.962, 0.153, 0.054, 0.054, 6.379, black, 6)
  // Dark service door at the junction with the glazed extension.
  k.box(r - 0.982, 1.184, 0.022, 1.536, 2.591, 0.147, black)
  for (const s of [-1, 1]) {
    panel(k, r - 0.982 + s * 0.359, 1.481, 0.116, 0.619, 1.776, 'glass:#53615e')
    k.box(r - 0.982 + s * 0.097, 1.051, 0.137, 0.064, 0.481, 0.095, bolt)
  }
  const roof = 'slate:#756150'
  sheet(
    k,
    [
      [l, 6.043, 1.225],
      [r, 6.043, 1.225],
      [r, 7.982, 0],
      [l, 7.982, 0],
    ],
    roof
  )
  k.box(0, 6.016, 0.598, w, 0.118, 1.261, graphite)
  k.box(0, 7.928, -0.045, w, 0.103, 0.139, black)
  k.box(0, 6.988, -0.065, w, 1.897, 0.13, '#594b3f')
  for (const dir of [l, r])
    sheet(
      k,
      [
        [dir, 6.043, 1.225],
        [dir, 6.043, 0],
        [dir, 7.982, 0],
      ],
      roof
    )
  // Glazed strip just below the dark plant enclosure.
  k.at(r - 3.014, 7.261, 0.527, 0, () => {
    k.box(0, 0, 0, 4.725, 0.739, 0.037, shade, -0.564)
    for (let i = -3; i <= 3; i++) k.box(i * 0.782, 0, 0.024, 0.036, 0.769, 0.06, silver, -0.564)
    for (const s of [-1, 1]) k.box(0, s * 0.318, 0.024 - s * 0.201, 4.79, 0.044, 0.047, silver, -0.564)
  })
  k.box(-1.812, 8.344, -2.134, 7.451, 0.87, 2.559, '#55483b')
  for (let i = 0; i < 5; i++) k.box(-1.812, 7.995 + i * 0.152, -0.832, 7.482, 0.05, 0.071, '#87785d')
}

// The screen-printed glass is divided into triangles with alternate
// rows offset by half a pitch. Its fixings are concealed. See pp. 29–30.
// https://www.gruppoivas.com/files/cms/249875867depliant-16x21_2025_low.pdf#page=29
const ice = ['glass:#555e67', 'glass:#535962', 'glass:#566069', 'glass:#555c62', 'glass:#505863']
function skin(k: Kit, a: number, b: number, bottom: number, head: number) {
  const rows = Math.round((head - bottom) / 0.436),
    rise = (head - bottom) / rows,
    step = (rise * 2) / Math.sqrt(3)
  panel(k, (a + b) / 2, (head + bottom) / 2, 0, b - a, head - bottom, ice[4])
  for (let i = 0; i < rows; i++) {
    for (let j = 0; a + step * (j * 0.5 + 1) < b; j++) {
      const u = a + (j * step) / 2,
        v = bottom + i * rise,
        up = (i + j) % 2 === 0
      const low = up ? v + 0.005 : v + rise - 0.005,
        high = up ? v + rise - 0.007 : v + 0.007
      // Six triangles around a lattice point belong to one panel.
      const col = Math.ceil(j / 3),
        row = i + Number((j % 3 === 2) === up)
      const tint = ice[(col * 2 + row * 3 + Math.floor(row / 3)) % ice.length]
      const l: P3 = [u + 0.008, low, 0.015],
        r: P3 = [u + step - 0.008, low, 0.015],
        tip: P3 = [u + step / 2, high, 0.015]
      k.tri(up ? l : r, up ? r : l, tip, tint)
    }
  }
}
function cross(k: Kit, a: number, b: number, floor: number) {
  for (const x of [a, (a + b) / 2, b]) k.box(x, (sill + floor) / 2, 0.028, 0.066, sill - floor, 0.119, black)
  for (const y of [floor + 0.074, sill - 0.546, sill - 0.051])
    k.box((a + b) / 2, y, 0.034, b - a, 0.071, 0.131, black)
  for (const x of [(a + b) / 2 - 0.114, (a + b) / 2 + 0.114])
    k.rod(x, floor + 0.827, 0.132, x, floor + 1.401, 0.132, 0.019, bolt, 6)
}
function south(k: Kit, w: number, ground: number) {
  const inner = -w + 3.76,
    end = inner + 1.615,
    diag = -4.212,
    heel = -2.838
  const low = ground - 0.389
  skin(k, -w, 0, sill, top)
  skin(k, -w, -3.697, top, shoulder)
  sheet(
    k,
    [
      [-3.697, top, 0],
      [-2.464, top, 0],
      [-3.697, shoulder, 0],
    ],
    ice[3]
  )
  k.box((-3.697 - w) / 2, (top + shoulder) / 2, -4.542, w - 3.697, shoulder - top, 9.066, 'metal:#626763')
  sheet(
    k,
    [
      [-3.697, shoulder, 0],
      [-2.464, top, 0],
      [-2.464, top, -9.075],
      [-3.697, shoulder, -9.075],
    ],
    graphite
  )
  k.box((-3.697 - w) / 2, shoulder, -0.016, w - 3.697, 0.087, 0.163, graphite)
  k.rod(-3.697, shoulder, 0, -2.464, top, 0, 0.062, graphite, 5)
  k.box(-1.232, top, -0.016, 2.464, 0.089, 0.166, graphite)
  skin(k, -w, inner, low, sill)
  skin(k, end, diag, low, sill)
  panel(k, inner + 0.808, (low + sill) / 2, 0, 1.616, sill - low, bright)
  cross(k, inner, end, ground)
  k.box((inner + end) / 2, -0.041, 0.017, end - inner, 0.368, 0.236, graphite)
  k.box((inner + end) / 2, 0.146, -0.016, end - inner, 0.027, 0.347, bolt)
  // The cut across the corner descends in line with the roof step.
  sheet(
    k,
    [
      [diag, low, 0],
      [heel, sill, 0],
      [diag, sill, 0],
    ],
    ice[3]
  )
  sheet(
    k,
    [
      [diag, low, 0],
      [0, low, 0],
      [0, sill, 0],
      [heel, sill, 0],
    ],
    bright
  )
  k.rod(diag, low, 0.023, heel, sill, 0.023, 0.073, black, 6)
  k.box(heel + 0.327, 1.182, -0.164, 0.654, 2.794, 0.267, 'render:#e1e6e5', 0, 0, -0.46)
  for (const u of [heel + 0.678, -1.197, -0.016])
    k.box(u, (low + sill) / 2, 0.016, 0.067, sill - low, 0.084, black)
  k.box(heel / 2, sill - 0.045, 0.016, -heel, 0.09, 0.121, black)
  k.box(diag / 2, ground + 0.031, 0.019, -diag, 0.104, 0.126, black)
}

function foyer(k: Kit) {
  const white = 'render:#e2dfd4',
    navy = 'enamel:#265074'
  // The south wall tapers by 38 cm towards the rear. Cut the
  // floor and soffit to that line so neither projects past the glass.
  sheet(
    k,
    [
      [0, 0, -0.016],
      [7.401, 0, -0.016],
      [7.401, 0, -12.714],
      [-0.371, 0, -12.714],
    ],
    'honedStone:#bfb4a7'
  )
  sheet(
    k,
    [
      [-0.371, 2.297, -12.714],
      [7.401, 2.297, -12.714],
      [7.401, 2.297, -0.016],
      [0, 2.297, -0.016],
    ],
    white
  )
  // The back lining finishes behind the angled return. Its other
  // end dies into the first screened bay, behind the roller blinds.
  k.box(3.504, 1.096, -12.746, 7.704, 2.396, 0.128, white)
  k.box(7.395, 1.096, -6.448, 0.148, 2.396, 12.592, white)
  // Only furnish the shallow areas visible through the closed screens.
  k.box(3.657, 0.489, -4.801, 3.243, 0.978, 0.795, navy)
  k.box(3.657, 0.993, -4.752, 3.389, 0.061, 0.924, '#c6ab84')
  for (const x of [2.798, 4.339]) {
    k.box(x, 1.132, -4.835, 0.073, 0.238, 0.063, black)
    k.box(x, 1.358, -4.761, 0.563, 0.349, 0.072, black, -0.085)
  }
  for (const x of [1.402, 4.701])
    for (const z of [-2.185, -7.278, -10.933]) k.cyl(x, 2.284, z, 0.121, 0.121, 0.039, 'light:#ffeccd', 8)
  k.box(2.242, 1.139, -10.164, 0.082, 2.276, 4.843, navy)
  for (const z of [-11.05, -9.95, -8.85]) {
    k.box(2.175, 1.407, z, 0.052, 0.958, 0.697, white)
    k.box(2.139, 1.504, z, 0.035, 0.548, 0.506, shade)
  }
}
// The deep first-floor reveal opens at the south end. A glass balustrade
// runs across the base of the recess and two rows of small studs fix
// the fascia below. The lower glazing is largely screened from the road.
function gallery(k: Kit, w: number) {
  const depth = 1.681,
    edge = w - 0.554
  const lintel = top - 0.936
  k.box(w / 2, (sill + rail) / 2, -0.701, w, rail - sill, 1.445, graphite)
  k.box(w / 2, (lintel + top) / 2, -0.912, w, top - lintel, 1.82, 'metal:#78908e')
  k.box(w / 2, top, -0.039, w, 0.11, 0.168, black)
  k.box(w / 2, lintel, -depth / 2, w, 0.074, depth, silver)
  k.box(w - 0.277, (top + rail) / 2, -depth / 2, 0.554, top - rail, depth, silver)
  k.box(w / 2, rail, -depth / 2, w, 0.093, depth, bolt)
  panel(k, edge / 2, (lintel + rail) / 2, -depth, edge, lintel - rail, shade)
  const n = 14,
    step = edge / n
  for (let i = 0; i <= n; i++) {
    k.box(i * step, (lintel + rail) / 2, -depth + 0.024, 0.074, lintel - rail, 0.101, graphite)
    if (i === n) continue
    const u = step * (i + 0.5)
    k.box(u, 6.088, -depth + 0.042, step - 0.047, 0.372, 0.095, 'metal:#858d92')
    if (i % 3 !== 1) k.box(u, 7.282, -depth + 0.028, step - 0.052, 0.058, 0.095, silver)
  }
  for (const y of [3.51, 5.914, 6.29, 7.565]) k.box(edge / 2, y, -depth + 0.036, edge, 0.063, 0.093, black)
  // Pale side lining and angled joints under the canopy.
  for (let i = 0; i < 5; i++) {
    const y = rail + i * 0.842
    const a: P3 = [edge - 0.011, y, -depth],
      b: P3 = [edge - 0.011, y + 0.842, -depth]
    const c: P3 = [edge - 0.011, y + 0.421, -0.844]
    k.tri(b, a, c, 'metal:#b8c3bf')
    k.rod(a[0], a[1], a[2], c[0], c[1], c[2], 0.009, '#828784', 4)
    k.rod(b[0], b[1], b[2], c[0], c[1], c[2], 0.009, '#828784', 4)
    k.rod(c[0], c[1], c[2], c[0], c[1], -0.029, 0.009, '#919b9a', 4)
  }
  for (let i = 0; i < 10; i++) {
    const u = (i * edge) / 10
    k.tri(
      [u, lintel + 0.055, 0.013],
      [u + edge / 10, lintel + 0.055, 0.013],
      [u + edge / 20, top - 0.068, 0.013],
      i % 2 ? 'metal:#879b99' : 'metal:#849896'
    )
  }
  // Separate the glass rail from the recessed windows.
  panel(k, edge / 2, rail + 0.534, 0.033, edge, 1.049, bright)
  k.box(edge / 2, rail + 1.058, 0.041, edge, 0.031, 0.049, silver)
  for (let i = 0; i <= 15; i++) {
    const x = (i * edge) / 15
    k.box(x, rail + 0.512, 0.038, 0.029, 1.064, 0.042, bolt)
    for (const y of [2.781, 3.146]) k.cyl(x, y, 0.056, 0.024, 0.024, 0.03, bolt, 5, Math.PI / 2)
  }
}
function windows(k: Kit, w: number) {
  const count = 14,
    step = w / count
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) * step
    if (i < 5) {
      panel(k, u, 1.151, -0.024, step, 2.743, bright)
      const drop = i === 2 || i === 3 ? 1.353 : 1.521
      panel(k, u, sill - drop / 2, -0.137, step, drop, '#9fb7b4')
    } else {
      // The lower rooms beyond the foyer are screened to the sill.
      panel(k, u, 1.151, -0.024, step, 2.743, i % 3 ? 'glass:#839f9f' : 'glass:#788f91')
    }
    k.box(i * step, 1.192, 0.015, 0.065, 2.726, 0.101, black)
  }
  k.box(w - 0.028, 1.186, 0.012, 0.063, 2.731, 0.098, black)
  k.box(w / 2, 2.476, 0, w, 0.075, 0.165, black)
  k.box(w / 2, 0.061, -0.012, w, 0.135, 0.159, black)
  k.box(w / 2, -0.116, -0.031, w, 0.234, 0.098, graphite)
}

export function auroraWall(k: Kit, site: Feature, face: Elevation, i: number, base: number) {
  if (i < 28 || i > 32) return false
  if (i === 28) oldWing(k, face.w, base)
  if (i === 29) {
    const floor = threshold(k, site, face, 4.566 - face.w / 2) + 0.064
    k.at(face.w / 2, 0, 0, 0, () => south(k, face.w, floor))
  }
  if (i === 32) {
    const w = face.w
    k.box(0, (top + base) / 2, -0.063, w, top - base, 0.126, 'metal:#8b9a9b')
    panel(k, 0, 1.154, 0.015, w - 0.413, 2.443, shade)
    for (let i = -4; i <= 4; i++) k.box((w * i) / 10, 1.199, 0.054, 0.057, 2.561, 0.083, graphite)
  }
  return true
}
export function auroraFront(k: Kit, site: Feature) {
  const a = site.points[30],
    b = site.points[32],
    w = length(a, b)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    windows(k, w)
    gallery(k, w)
    k.at(0, 0.158, 0, 0, () => foyer(k))
    // Finish the lower shell above the existing roof plane. Cover
    // the stepped rear portion indicated by the two survey levels.
    k.box(w / 2, 8.205, -7.109, w - 0.072, 0.567, 10.728, 'metal:#7d8588')
    k.box(w / 2, 8.075, -12.385, w - 0.011, 0.326, 1.776, graphite)
  })
}
