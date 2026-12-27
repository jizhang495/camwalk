import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { flatRoof } from '../regional/bandedWall'
import { threshold, walls } from '../regional/placeParts'
import { reveal } from '../regional/westCambridgeLabs'
import { panel } from '../wallPanel'

// The 2017 West Cambridge Design and Access Statement, figure 76, shows the
// staggered pairs of French windows, pale panels and narrow glazed stairs.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=41
export const felt = 'matte:#797b7a'
const graphite = 'metal:#323d48',
  rail = 'metal:#acb2b6',
  baseWall = 'portland:#e8e2d6',
  panes = [
    'glass:#526274',
    'glass:#73808a',
    'glass:#384653',
    'glass:#85545e',
    'glass:#889499',
    'glass:#485966',
    'glass:#697780',
  ]

type Side = {
  w: number
  h: number
  base: number
  foot: number
  pitch: number
  step: (x: number) => number
}

// The EA 1 m composite gives 29.64–29.66 m OD over all three roofs.
// Their foundations differ by over two metres. Keep the small raised
// rectangles in the survey separate from the continuous roof slab.
export function roofHead(
  k: Kit,
  h: number,
  x: number,
  inset: number,
  width: number,
  depth: number,
  rise: number
) {
  k.box(x, h + rise / 2 - 0.04, -inset, width, rise + 0.08, depth, 'metal:#8d979d')
  k.box(x, h + rise + 0.024, -inset, width + 0.128, 0.062, depth + 0.128, graphite)
}

/** Four levels of metal cladding carried over a plinth of varying height. */
export function forsterRange(
  k: Kit,
  site: Feature,
  h: number,
  foot: number,
  finish: string,
  paint: (face: Side, edge: number) => void
) {
  const pitch = (h - foot - 0.45) / 4
  flatRoof(k, site.points, h - 0.06, felt)
  walls(k, site, h, (face, base, edge) => {
    const w = face.w
    k.box(0, (foot + base) / 2, -0.115, w + 0.012, foot - base, 0.23, baseWall)
    k.box(0, (h + foot) / 2 - 0.04, -0.092, w + 0.016, h - foot - 0.08, 0.184, finish)
    k.box(0, h - 0.048, -0.06, w + 0.11, 0.096, 0.23, 'metal:#626c74')
    k.box(0, foot - 0.03, 0.018, w + 0.07, 0.1, 0.106, graphite)
    // The shadow joints cross the whole wall behind the projecting windows.
    for (let i = 1; i <= 24; i++) panel(k, 0, foot + (i * pitch) / 6, 0.009, w, 0.017, 'matte:#59636c')
    paint({ w, h, base, foot, pitch, step: (x) => threshold(k, site, face, x) }, edge)
  })
  return true
}

/** A bedroom light and a guarded French window exchange places on alternate floors. */
export function apartments(k: Kit, face: Side, centres: number[], phase: number, lobby?: number) {
  centres.forEach((x, i) => {
    for (let j = i === lobby ? 1 : 0; j < 4; j++) {
      const s = (i + j + phase) % 2 ? 1 : -1
      const y = face.foot + face.pitch * j + 0.19
      const n = (11 * i + 3 * j + phase) % panes.length
      const bay = x + s * 0.97,
        window = x - s * 1.83
      reveal(k, window, y + 1.48, 0.028, 1.56, 1.36, 0.086, graphite, panes[n])
      // Blue cheeks either side of the opening, below a shared dark head.
      k.box(bay, y + 1.08, 0.041, 3.92, 2.16, 0.095, 'metal:#afc9dd')
      k.box(x + s * 0.16, y + 2.18, 0.088, 5.63, 0.087, 0.194, graphite)
      panel(k, bay, y + 1.06, 0.101, 2.22, 2.12, graphite)
      for (const d of [-1, 1])
        panel(k, bay + d * 0.537, y + 1.06, 0.116, 0.996, 1.99, panes[(n + j + 2 + d) % panes.length])
      // The Juliet guard is a shallow screen with a silver handrail.
      panel(k, bay, y + 0.55, 0.181, 2.26, 0.9, 'metal:#737777')
      for (const d of [-1, 0, 1]) panel(k, bay + d * 1.1, y + 0.55, 0.196, 0.051, 0.97, rail)
      k.box(bay, y + 1.04, 0.164, 2.47, 0.074, 0.146, rail)
      k.box(bay, y + 0.06, 0.148, 2.34, 0.072, 0.135, graphite)
    }
  })
}

/** High central window and small, offset slots across a narrow end. */
export function endLights(k: Kit, face: Side, mirror: number) {
  for (let j = 0; j < 4; j++) {
    const y = face.foot + j * face.pitch
    reveal(k, 0, y + 1.35, 0.028, 1.48, 2.18, 0.094, graphite, panes[j + 1])
    panel(k, 0, y + 2.61, 0.029, 1.48, 0.29, 'metal:#a7c1d4')
    for (const s of [-1, 1]) {
      const x = s * face.w * 0.216
      const short = s === mirror
      reveal(
        k,
        x,
        y + (short ? 1.77 : 1.46),
        0.024,
        0.5,
        short ? 0.71 : 1.32,
        0.063,
        graphite,
        short ? 'glass:#53636a' : 'glass:#73818c'
      )
    }
  }
}

export function entry(k: Kit, x: number, step: number, blue = false) {
  const width = blue ? 1.37 : 1.98
  k.at(x, step, 0, 0, () => {
    k.box(0, 1.18, 0.081, width, 2.36, 0.154, graphite)
    const count = blue ? 1 : 2
    for (let i = 0; i < count; i++) {
      const u = ((i - (count - 1) / 2) * (width - 0.09)) / count
      panel(k, u, 1.13, 0.171, (width - 0.18) / count, 2.03, blue ? 'enamel:#246c9c' : 'glass:#3a515b')
      k.box(blue ? 0.45 : i ? 0.13 : -0.13, 1.06, 0.207, 0.036, 0.58, 0.068, rail)
    }
    k.box(0, 2.36, 0.106, width + 0.19, 0.105, 0.272, 'metal:#5b6970')
    k.box(0, 0.002, 0.102, width + 0.12, 0.093, 0.283, 'stone:#aaa9a6')
  })
}

/** Landing lines and the diagonal flights seen through the stair window. */
export function stair(k: Kit, face: Side, x: number, door: boolean) {
  const step = face.step(x)
  const low = door ? step + 2.45 : face.foot
  const head = face.h - 0.23
  k.box(x, (head + low) / 2, 0.039, 2.04, head - low, 0.095, 'glass:#35495f')
  for (const s of [-1, 1]) k.box(x + s * 1.02, (head + low) / 2, 0.074, 0.108, head - low, 0.18, graphite)
  for (let i = 0; i < 4; i++) {
    const y = face.foot + face.pitch * i
    if (y + 0.25 < low) continue
    panel(k, x, y + 0.235, 0.111, 1.97, 0.16, graphite)
    const rise = face.pitch - 0.26
    k.box(
      x,
      y + face.pitch / 2 + 0.165,
      0.103,
      Math.hypot(rise, 1.89),
      0.156,
      0.021,
      'matte:#233545',
      0,
      0,
      -Math.atan2(rise, 1.89)
    )
  }
  if (door) entry(k, x, step)
}

// Street-level bays along the canal. Piers remain on the building line.
export function lowerBay(k: Kit, face: Side, x: number, w: number, tint: string, door?: 'blue' | 'glass') {
  const top = face.foot - 0.109
  const h = top - face.base
  panel(k, x, (top + face.base) / 2, 0.021, w, h, tint)
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - 0.109), (top + face.base) / 2, 0.038, 0.218, h, 0.151, baseWall)
  panel(k, x, top - 0.12, 0.035, w - 0.45, 0.24, graphite)
  if (door) entry(k, x, face.step(x), door === 'blue')
  else
    for (let j = 1; j < 4; j++)
      panel(k, x + w * (j / 4 - 0.5), (top + face.base) / 2 - 0.11, 0.042, 0.054, h - 0.22, 'metal:#717e86')
}
