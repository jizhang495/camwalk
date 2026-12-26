import { opening, panel, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { cellarLight } from './emmanuelRoadParts'
import { archRing, fanlight, flatArch, paint, panelledDoor, roundHead } from './jesusLaneHouses'
import { groove } from './parkerParts'

// Details of the smaller houses of Doll's Close by Charles Humfrey, 1815 to
// 1826: Willow Walk and Fair Street. Tints are matched by eye to photographs of
// 2000 to 2026.
export const sooty = 'stock:#b3bbb3',
  arches = 'stock:#c6ccbb',
  clean = 'stock:#dadabd',
  newer = 'stock:#ded9b8',
  chalk = '#f1efe6',
  slate = 'slate:#8b8c90',
  dark = 'metal:#1f2022',
  step = 'stone:#dedbd2',
  lead = 'matte:#8b9095',
  red = '#a05b45',
  buff = '#cfa973',
  black = '#3a3532'
const both = [-1, 1]
const panes = ['glass:#354153', 'glass:#3b444c', 'glass:#2f3a47', 'glass:#465057']

/** Sash of six over six panes in painted reveals. The upper half slides in front. */
export function sash(k: Kit, { x, w, sill: low, head, depth }: Opening, seed = 0, columns = 3, rows = 2) {
  const z = -depth,
    y = (low + head) / 2,
    h = head - low,
    glass = panes[Math.abs(seed) % 4]
  for (const s of both) {
    const upper = s > 0,
      face = z + (upper ? 0.036 : 0.014),
      mid = y + (s * (h / 2 - 0.05)) / 2
    k.box(x + s * (w / 2 - 0.039), y, z + 0.041, 0.07, h, 0.09, chalk)
    k.box(x, y + s * (h / 2 - 0.039), z + 0.036, w - 0.1, 0.07, 0.08, chalk)
    panel(k, x, mid, face, w - 0.12, h / 2 - 0.05, glass, upper ? 0.92 : 1, upper ? 0.6 : 0.92)
    for (let i = 1; i < columns; i++)
      panel(k, x + (i / columns - 0.5) * (w - 0.14), mid, face + 0.012, 0.024, h / 2 - 0.06, chalk)
    for (let j = 1; j < rows; j++)
      panel(k, x, mid + (j / rows - 0.5) * (h / 2), face + 0.011, w - 0.13, 0.022, chalk)
  }
  k.box(x, y, z + 0.05, w - 0.12, 0.05, 0.07, chalk)
  k.box(x, low - 0.035, 0.035 - depth / 2, w + 0.11, 0.075, 0.13 + depth, chalk)
}
/** Bricks on edge over an opening. */
export const gauged = (k: Kit, o: Opening, tint = arches) => flatArch(k, o, 0.26, 0.11, tint, 0.007)
/** White lintel, a little wider at the top. */
export function wedge(k: Kit, o: Opening, high = 0.2) {
  const w = o.w + 0.1
  k.box(o.x, o.head + high / 2 + 0.005, 0.012, w, high, 0.05, chalk)
  for (const s of both)
    k.box(o.x + (s * w) / 2, o.head + high * 0.62, 0.011, 0.09, high * 0.72, 0.046, chalk, 0, 0, -s * 0.32)
}

/** Light of a basement in a white frame. `o` stands just above the pavement. */
export function lowLight(k: Kit, o: Opening, bars = 3) {
  const { x, w, sill, head, depth } = o,
    y = (sill + head) / 2,
    h = head - sill,
    z = 0.02 - depth
  panel(k, x, y, z, w, h, 'glass:#2b3237', 0.9, 0.6)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.039), y, z + 0.03, 0.07, h - 0.012, 0.07, chalk)
    k.box(x, y + s * (h / 2 - 0.039), z + 0.028, w - 0.02, 0.07, 0.07, chalk)
  }
  for (let i = 1; i < bars; i++) panel(k, x + (i / bars - 0.5) * w, y, z + 0.03, 0.03, h - 0.1, chalk)
  if (h > 0.45) panel(k, x, y, z + 0.031, w - 0.1, 0.026, chalk)
}
/** A grille in the foot of the wall with its small arch. */
export const vent = (k: Kit, x: number, ground: number) =>
  k.at(0, ground + 0.12, 0, 0, () => cellarLight(k, x, -0.1, arches))

const fourPanels: [number, number][] = [
  [0.05, 0.4],
  [0.49, 0.94],
]
export type Paired = {
  at: number
  half: number
  spring: number
  rise: number
  foot: number
  tints: [string, string] | [string]
}
export const crown = ({ spring, rise }: Paired) => spring + rise
/** The hole in the wall for one or two doors under an elliptical arch. */
export const doorway = (d: Paired): Opening =>
  ({ ...opening(d.at, 2 * d.half, d.foot, crown(d), 0.16), kind: 'arch' }) as Opening
/** Doors side by side under one elliptical arch of brick, with a glazed segment over them. */
export function archedDoors(
  k: Kit,
  o: Opening,
  { half, spring, rise, tints }: Paired,
  wall: string,
  ring = arches
) {
  const { x, sill: foot, depth } = o,
    n = tints.length,
    z = -depth
  roundHead(k, x, spring, half, rise, depth, wall, chalk)
  archRing(k, x, spring, half, rise, 0.23, 0.007, ring)
  fanlight(k, x, spring + 0.03, half - 0.03, rise - 0.05, z + 0.02, 0)
  k.box(x, spring - 0.01, z + 0.05, 2 * half, 0.09, 0.11, chalk)
  if (n > 1) k.box(x, spring + rise / 2 - 0.02, z + 0.035, 0.07, rise - 0.08, 0.05, chalk)
  const w = (2 * half - 0.07 * (n + 1)) / n
  for (let i = 0; i <= n; i++)
    k.box(
      x - half + 0.035 + i * (w + 0.07),
      (foot + spring) / 2,
      z + 0.05,
      0.07 + (i && i < n ? 0.05 : 0),
      spring - foot,
      0.11,
      chalk
    )
  tints.forEach((tint, i) => {
    const u = x - half + 0.07 + w / 2 + i * (w + 0.07)
    panelledDoor(
      k,
      u,
      foot + 0.02,
      w - 0.02,
      spring - 0.07 - foot,
      z + 0.01,
      'enamel:' + tint,
      fourPanels,
      groove(tint)
    )
  })
  k.box(x, foot - 0.03, 0.02 - depth / 2, 2 * half + 0.04, 0.12, depth + 0.12, step)
}

/** Fair Street doorcase: side pilasters on blocks, a plain frieze and a flat hood. */
export function doorcase(k: Kit, o: Opening, tint: string, { frame = chalk, hood = 0.26, light = 0 } = {}) {
  const { x, w, sill: foot, head, depth } = o,
    z = -depth,
    leaf = head - light - (light ? 0.05 : 0)
  for (const s of both) {
    k.box(x + s * (w / 2 + 0.08), (foot + head) / 2, 0.03, 0.2, head - foot, 0.1, frame)
    k.box(x + s * (w / 2 + 0.08), foot + 0.16, 0.045, 0.23, 0.32, 0.12, frame)
    k.box(x + s * (w / 2 + 0.08), head + 0.02, 0.045, 0.24, 0.07, 0.13, frame)
    k.box(x + s * (w / 2 - 0.02), (foot + head) / 2, z / 2, 0.05, head - foot, depth, frame)
  }
  k.box(x, head + 0.12, 0.03, w + 0.36, 0.2, 0.1, frame)
  k.box(x, head + 0.25, hood / 2, w + 0.5, 0.06, hood + 0.04, frame)
  k.box(x, head + 0.295, hood / 2 + 0.01, w + 0.56, 0.035, hood + 0.08, lead)
  if (light) {
    panel(k, x, head - light / 2, z + 0.03, w - 0.06, light, 'glass:#2c3337', 0.9, 0.6)
    k.box(x, leaf + 0.025, z + 0.04, w - 0.04, 0.06, 0.1, frame)
  }
  panelledDoor(
    k,
    x,
    foot + 0.02,
    w - 0.06,
    leaf - foot - 0.02,
    z + 0.01,
    'enamel:' + tint,
    [
      [0.05, 0.36],
      [0.44, 0.72],
      [0.78, 0.95],
    ],
    groove(tint)
  )
}

/** Stone steps from the door down to the pavement, in front of the wall. */
export function steps(k: Kit, x: number, top: number, ground: number, wide = 1.15) {
  const n = Math.max(1, Math.round((top - ground) / 0.19)),
    rise = (top - ground) / n
  for (let i = 0; i < n; i++) {
    const y = top - i * rise,
      deep = 0.24 + i * 0.24
    k.box(
      x + (i ? 0.02 : 0),
      y - rise / 2 - 0.03,
      deep / 2 - 0.015,
      wide + i * 0.16,
      rise + 0.06,
      deep + 0.03,
      step
    )
  }
}

/** Street lantern on an iron bracket fixed to a house, 1 m out from the wall. */
export function wallLantern(k: Kit, x: number, y: number) {
  k.box(x, y + 0.2, 0.45, 0.035, 0.035, 0.9, dark)
  k.rod(x, y - 0.35, 0.02, x, y + 0.17, 0.62, 0.016, dark, 5)
  k.box(x, y - 0.05, 0.02, 0.06, 0.75, 0.03, dark)
  k.box(x, y + 0.16, 0.9, 0.05, 0.1, 0.05, dark)
  k.box(x, y - 0.13, 0.9, 0.2, 0.34, 0.2, 'glass:#c9c6b0')
  k.cyl(x, y + 0.12, 0.9, 0.06, 0.2, 0.17, dark, 4, 0, Math.PI / 4)
  k.cyl(x, y + 0.23, 0.9, 0.02, 0.06, 0.08, dark, 6)
  k.box(x, y - 0.32, 0.9, 0.22, 0.05, 0.22, dark)
  for (const s of both)
    for (const t of both) k.box(x + s * 0.105, y - 0.13, 0.9 + t * 0.105, 0.022, 0.36, 0.022, dark)
}

/** Black gutter on a painted board along the eaves. */
export function eavesLine(k: Kit, l: number, r: number, y: number, board = '#2c2b29', out = 0.12) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, y - 0.07, out / 2 - 0.01, w, 0.09, out + 0.02, board)
  k.box(x, y - 0.03, out + 0.06, w, 0.1, 0.11, dark)
}
export { paint }
