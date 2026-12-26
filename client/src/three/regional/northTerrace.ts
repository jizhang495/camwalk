import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { darkSlate, elevation, hung, lead, mansard, plainDoor, tilted, white, type Pane } from './parsonageParts' // prettier-ignore
import { coat, deck, onWall, type Look } from './causewayParts' // prettier-ignore

// Houses of 1972 at the end of North Terrace and on Parsonage Street: brown and buff brick
// between narrow piers, concrete lintels, slated mansards and flat roofs with domes.
export const seventies: Look = { brick: coat('gault:#b19c7d'), red: coat('gault:#9f8b6d'), stone: '#c5bfb2', frame: white } // prettier-ignore
const concrete = '#aba596'

/** Brick pier which stands before a front, up to a height. */
export function fin(k: Kit, x: number, top: number, out = 0.34, w = 0.24, foot = -1) {
  k.box(x, (top + foot) / 2, out / 2 - 0.06, w, top - foot, out + 0.12, seventies.brick.tint)
}
/** Concrete lintel over a wide opening. */
export const lintel = (k: Kit, x: number, y: number, w: number, z = 0.03) => k.box(x, y + 0.11, z, w, 0.22, 0.12, concrete) // prettier-ignore

/** White dome of plastic on its kerb, on a flat roof. */
export function dome(k: Kit, u: number, v: number, y: number) {
  k.box(u, y + 0.09, -v, 0.95, 0.18, 0.95, '#8d8f8e')
  k.ball(u, y + 0.18, -v, 0.45, 0.28, 0.45, '#e8eae9')
}

/** Glass blocks in a panel, as wide and high as whole blocks. */
export function blocks(k: Kit, x: number, low: number, cols: number, rows: number, z = 0.012, size = 0.19) {
  const [w, h] = [cols * size, rows * size]
  k.box(x, low + h / 2, z - 0.02, w + 0.08, h + 0.08, 0.05, '#c9c7bd')
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const [a, b] = [x + (i - (cols - 1) / 2) * size, low + (j + 0.5) * size]
      k.box(a, b, z + 0.008, size - 0.022, size - 0.022, 0.03, (i * 3 + j * 5) % 4 ? 'glass:#6f8a90' : 'glass:#8aa3a5')
      k.box(a, b, z + 0.02, size - 0.09, size - 0.09, 0.016, 'glass:#54707a')
    }
}

/** A house of the row, with its party walls, on the plan of its north front. */
export function northHouse(k: Kit, w: number, deep: number, { end = false, back = true } = {}) {
  const top = 8,
    brick = 5.6
  if (end) return endHouse(k, w, deep)
  // Windows in two bands between the piers, and a window that leans back in the slates.
  const wide = (low: number, high: number, x = w / 2, l = w - 1.3): Pane => ({ x, w: l, low, top: high, lights: [1, 1.6, 1], frame: white, sill: concrete }) // prettier-ignore
  elevation(k, [0, 0], [w, 0], brick, seventies, {
    base: -1,
    panes: [wide(3.25, 4.85), { x: 1.5, w: 1.6, low: 0.7, top: 2.3, lights: [1, 1], frame: white, sill: concrete }],
    doors: [{ x: w - 1.25, w: 0.95, foot: 0.05, top: 2.3, deep: 0.5 }],
    more: () => {
      for (const x of [0.12, w - 0.12]) fin(k, x, brick)
      lintel(k, w / 2, 2.32, w - 0.5)
      lintel(k, w / 2, 4.87, w - 0.5)
      plainDoor(k, w - 1.25, 0.95, 0.05, 2.3, '#8a5a3a', { z: -0.44, boards: 6, pane: [0.6, 0.84] })
    },
  })
  if (back)
    elevation(k, [w, deep], [0, deep], brick, seventies, {
      base: -1,
      panes: [wide(3.3, 4.8), wide(0.2, 2.25)],
      more: () => {
        lintel(k, w / 2, 2.32, w - 0.5)
        lintel(k, w / 2, 4.87, w - 0.5)
      },
    })
  elevation(k, [w, 0], [w, deep], top, seventies, { base: -1 })
  elevation(k, [0, deep], [0, 0], brick, seventies, { base: 2 })
  mansard(k, [0.03, w - 0.03], [0, deep], [brick, top], { front: 0.95, back: 0.95 }, darkSlate)
  onWall(k, [0, 0], [w, 0], () => tilted(k, w / 2, 2.4, [5.95, 7.45], brick, 0.95 / 2.4, [1, 1]))
  onWall(k, [w, deep], [0, deep], () => tilted(k, w / 2, 2.4, [5.95, 7.45], brick, 0.95 / 2.4, [1, 1]))
  dome(k, w * 0.3, deep / 2, top)
  dome(k, w * 0.7, deep / 2, top)
}

/** No. 19: a balcony above a recess on the front, and slates, glass blocks and cedar doors to the lane. */
function endHouse(k: Kit, w: number, deep: number) {
  const top = 8,
    edge = w - 2.6,
    inner = 1.7
  const { brick } = seventies
  // The lane side runs from the south (x = 0) to the common.
  const cedar = '#a87f55'
  elevation(k, [0, deep], [0, 0], [[0, 4.6], [3.2, 4.6], [3.21, 5.6], [deep, 5.6]], seventies, { // prettier-ignore
    base: -1,
    doors: [{ x: 6.8, w: 2.8, foot: -0.05, top: 2.3, deep: 0.22 }],
    more: () => {
      blocks(k, 4.57, 0.9, 3, 15)
      blocks(k, 7.65, 3.1, 10, 9)
      // Boarded garage doors under a dark beam.
      k.box(6.8, 2.38, 0.03, 3.1, 0.2, 0.12, '#4d5357')
      k.box(6.8, 1.12, -0.17, 2.785, 2.34, 0.06, cedar)
      for (let i = 1; i < 20; i++) k.box(5.4 + i * 0.14, 1.12, -0.135, 0.014, 2.34, 0.012, '#7d5a38')
      k.box(6.8, 1.12, -0.13, 0.03, 2.34, 0.02, '#5c432b')
      k.box(5.12, 1.72, 0.03, 0.16, 0.24, 0.08, '#d9d8d2')
      k.box(4.98, 3.05, 0.05, 0.12, 0.2, 0.12, '#2b2e30')
    },
  })
  const slates = (l: number, r: number, low: number) =>
    onWall(k, [0, deep], [0, 0], () => hung(k, l, r, low, top, -0.02, darkSlate))
  slates(0, 3.05, 4.6)
  slates(3.36, deep - inner, 5.6)
  onWall(k, [0, deep], [0, 0], () => {
    k.box(3.2, 6.72, -0.03, 0.3, 2.5, 0.06, white)
    k.box(3.2, 6.72, -0.002, 0.18, 2.34, 0.02, 'glass:#5a6c74')
    k.box(1.6, 4.61, 0.0, 3.2, 0.06, 0.1, lead)
    k.box(6.4, 5.61, 0.0, 6.4, 0.06, 0.1, lead)
  })
  // Front to the common: a closed bay by the lane, the balcony and a broad pier with a window.
  elevation(k, [0, 0], [edge, 0], 2.55, seventies, {
    base: -1,
    panes: [{ x: 1.25, w: 0.62, low: 1.1, top: 2.05, frame: white, sill: concrete }],
  })
  onWall(k, [0, 0], [edge, 0], () => {
    // Slab of the balcony over the recess on the first floor.
    k.box(edge / 2 + 0.1, 5.3, -inner / 2 + 0.2, edge - 0.25, 0.2, inner + 0.4, concrete)
    k.box(edge / 2, 2.58, -inner / 2, edge - 0.03, 0.1, inner - 0.03, '#a39d90')
    for (const [y, tint] of [[6.35, '#5c6166'], [5.9, '#5c6166'], [5.55, '#5c6166']] as const) k.box(edge / 2 + 0.1, y, 0.38, edge - 0.25, 0.035, 0.035, tint) // prettier-ignore
    for (let i = 0; i <= 30; i++) k.box(0.24 + (i / 30) * (edge - 0.3), 5.88, 0.38, 0.016, 0.95, 0.016, '#5c6166')
    k.box(edge / 2, 2.75, -0.1, edge, 0.26, 0.22, brick.tint)
  })
  // Recessed walls behind the balcony and below it.
  elevation(k, [0, inner], [edge, inner], top, seventies, {
    base: 2.5,
    panes: [
      { x: 0.75, w: 0.62, low: 6.55, top: 7.15, frame: white, t: 0.1 },
      { x: 3.1, w: 1.35, low: 5.42, top: 7.5, lights: [1, 1], frame: white, t: 0.1, sill: false },
      { x: 3, w: 2.6, low: 2.75, top: 4.9, lights: [1, 1, 1], frame: white, sill: false },
    ],
  })
  k.box(0.125, 4.05, -inner / 2, 0.22, 3.08, inner - 0.02, brick.tint)
  // Broad part beside No. 18.
  elevation(k, [edge, inner], [edge, 0], top, seventies, { base: 2.5 })
  elevation(k, [edge, 0], [w, 0], 5.6, seventies, {
    base: -1,
    panes: [
      { x: 1.35, w: 1.5, low: 3.2, top: 4.9, lights: [1, 1], frame: white, sill: concrete },
      { x: 1.35, w: 1.6, low: 0.1, top: 2.3, lights: [1, 1], frame: white, sill: concrete },
    ],
    more: (l) => {
      lintel(k, l / 2, 2.32, l)
      lintel(k, l / 2, 4.95, l)
      fin(k, 0.14, 7.7)
      fin(k, l - 0.1, 5.6)
    },
  })
  mansard(k, [edge + 0.03, w - 0.03], [0, deep - 0.03], [5.6, top - 0.03], { front: 0.95 }, darkSlate)
  onWall(k, [edge, 0], [w, 0], () => tilted(k, 1.35, 1.5, [5.9, 7.45], 5.6, 0.95 / 2.4, [1, 1]))
  // Roof deck with a pale edge, and the domes.
  const outline: Vec2[] = [[0, inner], [edge, inner], [edge, deep], [0, deep]] // prettier-ignore
  deck(k, outline, top, '#77797a')
  for (const [a, b] of [[outline[0], outline[1]], [outline[3], outline[0]], [[w, deep], [0, deep]]] as [Vec2, Vec2][]) onWall(k, a, b, (l) => k.box(l / 2, top + 0.02, -0.02, l + 0.1, 0.16, 0.16, '#b9b5aa')) // prettier-ignore
  // Seen from the south and from No. 18.
  elevation(k, [w, deep], [0, deep], top, seventies, {
    base: -1,
    panes: [
      { x: 2, w: 1.8, low: 3.3, top: 4.8, lights: [1, 1], frame: white, sill: concrete },
      { x: 5.4, w: 1.8, low: 3.3, top: 4.8, lights: [1, 1], frame: white, sill: concrete },
      { x: 3.4, w: 2.4, low: 5.9, top: 7.3, lights: [1, 1, 1], frame: white, sill: concrete },
    ],
  })
  elevation(k, [w, 0.9], [w, deep], top, seventies, { base: -1 })
  for (const [u, v] of [[1.4, 4], [3.3, 4], [5.9, 4.2], [3, 7]]) dome(k, u, v, top) // prettier-ignore
}
