import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { hipped, level, pane, pierced, sash, type Hole, type Rect } from '../regional/groveParts'
import { sheet, threshold, walls } from '../regional/placeParts'

// The two blocks face into the same basin. Positions here run from the left
// jamb of each wall, looking from outside, in the order of the mapped outline.
type Stack = [centre: number, width: number, use?: 'loggia' | 'door' | 'iron']
type StackPosition = [x: number, z: number, base: number, top: number]
export type MarinaFront = {
  openings?: Stack[]
  dormers?: number[]
  vents?: number[]
  pipe?: number
}
const cream = '#f6efe0'
const rail = 'enamel:#30353a'
const paneTints = ['glass:#485861', 'glass:#62717a', 'glass:#41474f', 'glass:#515c65']
const tile = 'slate:#ffab80'
const eave = 9.32

// White barges frame two distinct kinds of triangle. The small glazed ones
// start at gutter level. The louvred ones sit well back up the hips.
function roofLight(k: Kit, x: number, louvre: boolean) {
  const z = louvre ? -2.7 : -0.48
  const y = louvre ? 10.79 : 9.56
  const w = louvre ? 1.69 : 1.35
  const rise = w * 0.94
  const apex = y + rise
  k.tri([x - w, y, z], [x + w, y, z], [x, apex, z], louvre ? '#a66a50' : 'glass:#657982')
  if (louvre) {
    for (let i = 1; i < 7; i++) {
      k.box(x, y + (i * rise) / 7, z + 0.02, 2 * w * (1 - i / 7), 0.055, 0.065, '#774332')
    }
  } else {
    for (const n of [-1, 0, 1]) {
      const h = rise * (1 - Math.abs(n) * 0.47)
      k.box(x + n * w * 0.47, y + h / 2, z + 0.03, 0.08, h, 0.09, cream)
    }
  }
  k.box(x, y - 0.035, z - 0.115, 2 * w, 0.16, 0.32, cream)
  for (const s of [-1, 1]) {
    k.box(
      x + (s * w) / 2,
      y + rise / 2,
      z - 0.04,
      Math.hypot(w, rise) + 0.19,
      0.16,
      0.25,
      cream,
      0,
      0,
      -s * Math.atan2(rise, w)
    )
    const outer: [number, number, number] = [x + s * w, y, z]
    const top: [number, number, number] = [x, apex, z]
    const ridge: [number, number, number] = [x, apex, z - 3.65]
    const back: [number, number, number] = [x + s * w, y, z - 3.65]
    sheet(k, s > 0 ? [outer, back, ridge, top] : [back, outer, top, ridge], tile)
  }
}

function guard(k: Kit, { x, w, y }: Hole, steel: boolean) {
  // The masonry sill and metal rail sit on the collision line. Keep the deep
  // recess behind them, even on the ground floor.
  k.box(x, y - 0.049, 0.015, w + 0.06, 0.134, 0.16, steel ? rail : 'stone:#cab8a1')
  for (const h of [0.13, 0.94]) k.box(x, y + h, 0.045, w, 0.053, 0.062, rail)
  const bars = Math.ceil(w / (steel ? 0.83 : 0.19))
  for (let j = 1; j < bars; j++) {
    const u = x + w * (j / bars - 0.5)
    pane(k, u - 0.016, u + 0.016, y + 0.13, y + 0.94, 0.043, rail)
  }
  if (steel) {
    k.box(x, y + 0.79, 0.045, w, 0.044, 0.062, rail)
    k.box(x - w / 2, y + 1.34, 0.06, 0.115, 2.76, 0.14, rail)
  }
}

function entrance(k: Kit, x: number, w: number, y: number) {
  k.box(x, y - 0.119, 0.01, w + 0.18, 0.213, 0.41, 'stone:#b9ae9f')
  k.box(x, y + 2.49, 0.36, w + 0.84, 0.143, 1.05, cream)
  k.box(x, y + 2.6, 0.38, w + 0.95, 0.09, 1.15, rail)
  k.box(x, y + 0.18, -0.059, w - 0.11, 0.28, 0.08, rail)
  for (const s of [-1, 1]) k.box(x + s * 0.09, y + 1, -0.063, 0.035, 0.52, 0.175, 'metal:#d3c9b3')
  k.box(x + w / 2 + 0.19, y + 1.33, 0.032, 0.15, 0.32, 0.085, rail)
  k.box(x + w / 2 + 0.19, y + 1.39, 0.08, 0.11, 0.065, 0.015, 'metal:#cccabf')
}

export function marina(
  k: Kit,
  site: Feature,
  brick: string,
  fronts: MarinaFront[],
  roofs: [Rect, number][],
  stacks: StackPosition[]
) {
  walls(k, site, eave, (face, base, i) => {
    const { w } = face
    const { openings = [], dormers = [], vents = [], pipe } = fronts[i]
    k.at(-w / 2, 0, 0, 0, () => {
      const cuts: Hole[] = []
      for (const [j, [x, width, use]] of openings.entries()) {
        for (const floor of [0, 1, 2]) {
          const entry = use === 'door' && floor === 0
          const balcony = use === 'loggia' || use === 'iron'
          const deep = balcony ? 1.29 : entry ? 0.146 : 0.097
          const y = entry
            ? threshold(k, site, face, x - w / 2) + 0.09
            : 3 * floor + (balcony || use === 'door' ? 0.31 : 1.12)
          const h = entry ? 2.27 : balcony ? 2.62 : use === 'door' ? 2.34 : 1.39
          const hole = { x, w: width, y, h, deep, lining: balcony ? 'stock:#d5ac93' : brick }
          cuts.push(hole)
          const glass = paneTints[(i + j * 2 + floor) % paneTints.length]
          sash(k, x, y, width, h, -deep, {
            cols: width > 2.35 ? 3 : width > 1.15 ? 2 : 1,
            rows: 1,
            rail: false,
            glass,
            frame: entry ? 0.112 : 0.073,
            paint: use === 'door' ? rail : cream,
          })
          if (balcony) guard(k, hole, use === 'iron')
          else if (entry) entrance(k, x, width, y)
          else if (floor === 0 || width > 1.6)
            k.box(x, y - 0.034, -0.01, width + 0.085, 0.083, 0.19, 'stone:#e8d8c1')
        }
      }
      pierced(k, [0, w], [base, eave], brick, cuts)
      k.box(w / 2, 3.12, 0.014, w + 0.05, 0.164, 0.069, 'brick:#8c7261')
      k.box(w / 2, eave - 0.05, 0.24, w + 0.98, 0.29, 0.56, '#d8cdbb')
      k.box(w / 2, eave + 0.045, 0.54, w + 1.14, 0.171, 0.11, rail)
      if (pipe !== undefined) k.cyl(pipe, (eave + base) / 2, 0.074, 0.057, 0.057, eave - base, rail, 6)
      for (const x of dormers) roofLight(k, x, false)
      for (const x of vents) roofLight(k, x, true)
    })
  })
  level(k, site.points, eave, '#66584e')
  // Both plans run 26 degrees north of east. The overlapping hipped ranges
  // continue behind the dormers and form valleys where the wings meet.
  const [x, z] = site.points[0]
  k.at(x, 0, z, 0.456, () => {
    roofs.forEach(([rect, high], i) => {
      const [left, back, right, front] = rect
      const depth = Math.min(right - left, front - back) / 2
      const over = 0.48
      const lip = eave + 0.012 + i * 0.012
      const low = lip + ((high - lip) * over) / (depth + over)
      hipped(k, rect, [low, high], tile, { over })
    })
    for (const [u, v, foot, top] of stacks) {
      k.box(u, (foot + top) / 2, v, 0.8, top - foot, 0.68, 'paintedStock:#eee5d8')
      k.box(u, top, v, 0.97, 0.18, 0.85, cream)
    }
  })
  return true
}
