import type { Kit } from '../kit'
import { masonry, opening, panel, sheet, stroke } from './botolphMasonry'
import {
  arch,
  both,
  casement,
  cord,
  crowsteps,
  escutcheon,
  honey,
  iron,
  ketton,
  merlons,
  oak,
  pale,
  shadow,
} from './sidneyCourts'

export const eave = 11.05
export const ridge = 14.85

type Hand = -1 | 1

// The mapped party line cuts through both the Hall Court entrance and the
// garden balcony. Work outwards from it, keeping the back wall set behind the
// arches. The wall faces differ by less than a degree at the middle arch.
export function hallPorch(k: Kit, w: number, base: number, s: Hand) {
  const end = s * w,
    centre = end / 2
  const z = -1.375
  k.at(centre, 0, z, 0, () => {
    const upper = opening(4.1 * s - centre, 1.64, 8.43, 9.81)
    const lower = opening(
      4.17 * s - centre,
      s < 0 ? 1.4 : 1.63,
      s < 0 ? 1.17 : 0.13,
      s < 0 ? 2.56 : 2.696,
      0.099
    )
    masonry(k, w, base, eave, ketton, [lower, upper])
    if (s < 0) casement(k, lower, 2)
    else oak(k, lower.x, 0.13, -0.093, lower.w, lower.head - 0.13, true)
    casement(k, upper, 2)
    k.box(0, 10.28, 0.041, w, 0.183, 0.165, honey)
    merlons(k, s * 1.155, eave, w - 2.31, 3)
  })
  if (s < 0) {
    k.at(0, 0, z + 0.04, 0, () => {
      casement(k, opening(0, 1.64, 8.43, 9.81, -0.012), 2)
      oak(k, 0, 0.14, 0.047, 2.02, 2.64)
      crowsteps(k, 0, eave, 4.68, 5)
      k.box(0, 11.34, 0.122, 0.524, 0.524, 0.113, pale, 0, 0, Math.PI / 4)
      k.box(0, 11.34, 0.192, 0.324, 0.324, 0.051, shadow, 0, 0, Math.PI / 4)
    })
  }
  const u = 4.13 * s
  // Four piers under three Tudor arches. The outer pair continues up
  // as the octagonal corner shafts of the porch.
  for (const x of [s * 2.065, s * 6.065]) {
    const width = Math.abs(x) > 5 ? 1.256 : 1.49
    k.box(x, (base + 2.94) / 2, -0.666, width, 2.94 - base, 1.395, honey)
    k.box(x, (base + 0.422) / 2, -0.626, width + 0.135, 0.422 - base, 1.572, pale)
    k.box(x, 0.426, -0.634, width + 0.174, 0.072, 1.62, pale)
    for (const a of both) k.box(x + a * (width / 2 - 0.128), 1.716, 0.061, 0.113, 2.57, 0.078, ketton)
  }
  arch(k, 0, 1.32, 2.94, 0.545, 3.71, 0.034, z, honey, ketton, 'tudor', s)
  arch(k, u, 1.32, 2.94, 0.545, 3.71, 0.034, z, honey, ketton, 'tudor')
  cord(k, 0, s * 1.32, true)
  cord(k, u - 1.32, u + 1.32)
  for (const x of [2.065 * s, 6.063 * s]) k.box(x, 3.321, -0.017, 1.491, 0.781, 0.094, honey)
  k.box(centre, 0.041, -0.636, w, 0.149, 1.421, 'flags:#cfc6b7')
  k.at(centre, 0, 0.034, 0, () => {
    const side = opening(u - centre, 2.363, 4.987, 7.062)
    const middle = opening(s * 0.596 - centre, 1.192, 4.987, 7.062)
    masonry(k, w, 3.71, 7.85, honey, [side, middle])
    casement(k, side, 3, true, false)
    // Split a three-light opening down the middle pane.
    panel(k, middle.x, 6.0245, -0.16, 1.192, 2.075, 'glass:#394652', 0.95, 0.56)
    k.box(middle.x - s * 0.2, 6.0245, -0.094, 0.118, 2.075, 0.132, pale)
    k.box(middle.x + s * 0.539, 6.0245, -0.094, 0.114, 2.075, 0.132, pale)
    k.box(middle.x, 6.263, -0.091, 1.192, 0.135, 0.147, pale)
    k.box(middle.x, 4.932, -0.052, 1.192, 0.11, 0.333, pale)
    k.box(middle.x, 7.11, 0.04, 1.192, 0.112, 0.158, ketton)
    k.box(0, 4.859, -0.046, w, 0.104, 0.339, pale)
    k.box(0, 7.678, -0.026, w, 0.227, 0.374, shadow)
    k.box(0, 7.858, -0.677, w, 0.17, 1.769, pale)
    merlons(k, 0, 8.117, w, 4)
    k.box(0, 8.006, -0.049, w, 0.178, 0.239, ketton)
  })
  escutcheon(k, u, 4.196, 0.07, s < 0 ? '#4c5173' : '#924437', s < 0 ? '#efe9d6' : '#dab860')
  if (s < 0) escutcheon(k, 0, 4.196, 0.08, '#384451', '#ebd4a6')
  const p = s * 2.065
  k.box(p, 4.09, 0.08, 0.328, 7.423, 0.19, ketton)
  k.cyl(p, 8.164, 0.089, 0.224, 0.224, 0.818, ketton, 8)
  k.cyl(p, 8.679, 0.085, 0.266, 0.266, 0.25, pale, 8)
  for (const y of [4.82, 7.711, 8.821]) k.cyl(p, y, 0.081, 0.298, 0.298, 0.113, pale, 8)
  shaft(k, s * (w - 0.22), -0.266, 7.61, 13.58)
  k.box(s * (w - 0.13), 9.512, -0.706, 0.304, 3.09, 1.463, ketton)
}

function shaft(k: Kit, x: number, z: number, start: number, top: number) {
  k.cyl(x, (start + top) / 2, z, 0.396, 0.396, top - start, ketton, 8)
  k.cyl(x, top - 0.355, z, 0.485, 0.485, 0.74, honey, 8)
  for (const y of [start + 0.069, top - 0.679, top - 0.095, top + 0.073])
    k.cyl(x, y, z, 0.529, 0.529, 0.11, pale, 8)
}

export function stairWing(k: Kit, w: number, base: number, s: Hand) {
  const u = s * (w / 2 - 1.207),
    v = -s * 1.047
  const door = opening(u, 1.071, 0.081, 2.175)
  const windows = [
    opening(v, 2.118, 1.076, 2.704),
    opening(v, 2.268, 4.533, 6.67),
    opening(v, 1.474, 8.43, 9.81),
    opening(u, 1.252, 4.866, 6.335),
    opening(u, 1.169, 8.43, 9.81),
  ]
  masonry(k, w, base, eave, ketton, [...windows, door])
  for (const [i, o] of windows.entries()) casement(k, o, i < 2 ? 3 : 2, i === 1)
  oak(k, u, 0.081, -0.153, door.w, door.head - door.sill, true)
  k.box(u, 0.029, -0.024, 1.304, 0.137, 0.402, pale)
  escutcheon(k, u, 2.701, 0.014, '#243a40', '#e6e0cc')
  k.box(0, 4.421, 0.023, w, 0.097, 0.164, pale)
  k.box(0, 10.28, 0.041, w, 0.183, 0.165, honey)
  merlons(k, -s * 1.198, eave, w - 2.395, 2)
  crowsteps(k, u, eave, 2.429, 4)
  for (const a of both) k.box(u + 0.499 * a, 10.59, 0.105, 1.578, 0.121, 0.198, pale, 0, 0, -a * 0.827)
  shaft(k, s * (w / 2 - 2.361), -0.063, 4.38, 13.281)
  k.box(s * (w / 2 - 0.211), 4.92, 0.112, 0.072, 9.956, 0.076, iron)
}

function buttress(k: Kit, x: number, base: number) {
  k.box(x, (7.947 + base) / 2, 0.066, 0.412, 7.947 - base, 0.268, honey)
  for (const y of [0.396, 3.184, 6.394, 7.951]) {
    k.box(x, y, 0.067, 0.471, 0.127, 0.337, pale)
    k.box(x, y + 0.156, 0.069, 0.463, 0.101, 0.406, ketton, 0.534)
  }
}

export function gardenPair(k: Kit, w: number, base: number) {
  const pitch = w / 2
  const lights = both.flatMap((s) => [
    opening((s * pitch) / 2, 1.86, 1.044, 2.65),
    opening((s * pitch) / 2, 1.878, 4.509, 6.465),
    opening((s * pitch) / 2, 1.257, 8.43, 9.81),
  ])
  masonry(k, w, base, eave, ketton, lights)
  for (const [i, o] of lights.entries()) casement(k, o, i % 3 === 2 ? 2 : 3, i % 3 === 1)
  buttress(k, 0, base)
  k.box(0, 10.28, 0.041, w, 0.183, 0.165, honey)
  merlons(k, 0, eave, w, 4)
}

function galleryRail(k: Kit, w: number, y: number, z: number) {
  k.box(0, y, z, w, 0.151, 0.347, pale)
  k.box(0, y + 0.751, z, w, 0.114, 0.256, pale)
  const n = Math.round(w / 0.242)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5 - n / 2) * w) / n
    const f = z + 0.032
    sheet(
      k,
      [x - 0.082, y + 0.063, f],
      [x + 0.082, y + 0.063, f],
      [x + 0.039, y + 0.224, f],
      [x - 0.039, y + 0.224, f],
      pale
    )
    sheet(
      k,
      [x - 0.039, y + 0.224, f],
      [x + 0.039, y + 0.224, f],
      [x + 0.071, y + 0.699, f],
      [x - 0.071, y + 0.699, f],
      pale
    )
  }
}

export function gardenPorch(k: Kit, w: number, base: number, s: Hand, grade: number) {
  const z = -0.926,
    u = s * 3.706
  // P9052363 shows just a few steps above the lawn. The door threshold
  // follows this lower ground while the balcony aligns with Hall Court.
  const foot = Math.min(grade, 0.048)
  const sill = Math.min(0.169, foot + 0.55)
  const plinth = 0.151 + (sill - 0.169) * 0.5
  k.at((s * w) / 2, 0, z, 0, () => {
    const windows = [
      opening(u - (s * w) / 2, 1.81, plinth + 0.866, 2.641),
      opening(u - (s * w) / 2, 1.81, 4.037, 6.44),
      opening(u - (s * w) / 2, 1.249, 8.43, 9.81),
    ]
    masonry(k, w, base, eave, ketton, windows)
    for (const [i, o] of windows.entries()) casement(k, o, i === 2 ? 2 : 3, i === 1)
    buttress(k, s * (w / 2 - 0.277), base)
    k.box(0, 10.28, 0.041, w, 0.183, 0.165, honey)
    merlons(k, 0, eave, w, 3)
  })
  if (s < 0)
    k.at(0, 0, z + 0.044, 0, () => {
      const head = Math.min(2.614, sill + 3.114)
      panel(k, 0, (sill + 2.901) / 2, 0.009, 2.27, 2.901 - sill, '#352820', 0.85, 0.412)
      oak(k, 0, sill, 0.046, 1.953, head - sill)
      panel(k, 0, (head + 2.872) / 2, 0.026, 1.953, 2.872 - head, 'glass:#24252b')
      k.box(0, head, 0.053, 2.047, 0.121, 0.119, '#432e27')
      casement(k, opening(0, 2.017, 4.044, 6.441, -0.024), 3, true)
      casement(k, opening(0, 1.31, 8.43, 9.81, -0.024), 2)
    })
  arch(k, 0, 1.137, 2.517, 0.373, 3.175, 0, z, ketton, pale, 'tudor', s)
  arch(k, u, 1.137, 2.517, 0.373, 3.175, 0, z, ketton, pale, 'tudor')
  k.at(0, grade, 0, 0, () => {
    cord(k, 0, s * 1.137, true)
    cord(k, u - 1.137, u + 1.137)
  })
  const end = (w + Math.abs(u) + 1.137) / 2
  k.box(s * end, (3.175 + base) / 2, z / 2, w - Math.abs(u) - 1.137, 3.175 - base, -z, ketton)
  k.box(u / 2, (3.175 + base) / 2, z / 2, Math.abs(u) - 2.274, 3.175 - base, -z, ketton)
  k.box((s * w) / 2, 3.247, -0.397, w, 0.201, 1.203, pale)
  // The lawn drops well below the court datum. Carry the wall down beside
  // the steps and divide each tread at the mapped centre of the doorway.
  k.box(u, (base + plinth) / 2, -0.477, 2.287, plinth - base, 0.917, honey)
  k.box(u, plinth - 0.01, -0.409, 2.314, 0.119, 1.009, pale)
  const count = Math.max(1, Math.ceil((sill - foot) / 0.196))
  const rise = (sill - foot) / count
  for (let i = 0; i < count; i++) {
    const y = foot + rise * (i + 1),
      bottom = i ? y - rise : base,
      depth = 1.087 - (i * 0.942) / count
    // Bed each riser into the rear wall instead of sharing its face.
    k.box(s * 0.575, (y + bottom) / 2, z + depth / 2 - 0.017, 1.15, y - bottom, depth + 0.034, 'flags:#cfc6b7')
  }
  k.at((s * w) / 2, 0, 0, 0, () => galleryRail(k, w, 3.422, 0.026))
  for (const x of [u / 2, s * (w - 0.26)]) k.box(x, 3.832, 0.031, 0.262, 0.93, 0.307, ketton)
  k.box(s * (w - 0.068), 7.211, -0.424, 0.164, 7.69, 1.046, ketton)
}

// Curved garden oriels carry the two end balconies. The northern one sits
// just proud of a straight footprint. The southern one follows the five
// mapped facets of the Lodge, including the short diagonal returns.
export function bowPanel(k: Kit, w: number, base: number, lights: number) {
  const panes = [opening(0, w - 0.142, 0.999, 2.94, 0.086), opening(0, w - 0.142, 4.195, 6.412, 0.086)]
  masonry(k, w, base, 6.966, honey, panes)
  for (const o of panes) casement(k, o, lights, true)
  k.box(0, 6.725, 0.016, w + 0.066, 0.216, 0.218, shadow)
  galleryRail(k, w + 0.091, 6.957, 0.008)
  k.box(-w / 2, 3.49, 0.016, 0.108, 6.95, 0.117, ketton)
}

export function bowGable(k: Kit, w: number, base: number) {
  const top = opening(0, 1.477, 8.035, 9.515)
  // Leave the wall open behind the five facets. The two outer panes
  // are recessed slightly farther than the face of the gable.
  masonry(k, w, base, eave, ketton, [opening(0, w - 0.352, base, 6.94, 0.132), top])
  casement(k, top, 2)
  crowsteps(k, 0, eave, w * 0.803, 5)
  for (const s of both) {
    const end = s * w * 0.433
    stroke(k, end, 10.266, 0, 12.241, 0.113, 0.121, shadow)
    k.box(end, 10.152, 0.062, w * 0.121, 0.165, 0.188, pale)
  }
}
