import { opening, panel, stroke } from '../blocks/botolphMasonry'
import { bookcase } from '../blocks/pressDisplay'
import type { Kit } from '../kit'
import { glass, quad, type Hole } from './wychfieldParts'

// The case and chair face +Z. Show the individual spines near the aisle
// and group distant runs of books in matching bindings.
function bindings(k: Kit, w: number, bay: number, back = false) {
  const jackets = ['#8a513e', '#3e5c56', '#78684f', '#4b545f', '#ac8564']
  const n = Math.ceil(w / (back ? 0.86 : 0.46))
  for (let j = 0; j < 6; j++) {
    const y = 0.36 + j * 0.362
    for (let i = 0; i < n; i++) {
      const x = (i / n - 0.5) * w
      const choice = (bay + i * 3 + j * 7) % jackets.length
      quad(k, x, x + w / n - 0.022, y, y + 0.229 + choice * 0.017, -0.012, jackets[choice])
    }
    quad(k, -w / 2, w / 2, y - 0.053, y, 0, '#775139')
  }
}

export function casework(k: Kit, w: number, bay: number, wood: string, double = false) {
  k.box(0, 1.275, -0.22, w, 2.55, 0.39, wood)
  if (bay === 4) bookcase(k, opening(0, w - 0.08, 0, 2.53, 0.018), bay, 6)
  else bindings(k, w - 0.08, bay)
  if (double) k.at(0, 0, -0.445, Math.PI, () => bindings(k, w - 0.08, bay + 2, true))
  for (let x = 0.93 - w / 2; x < w / 2 - 0.42; x += 0.91) panel(k, x, 1.28, 0.003, 0.043, 2.5, wood)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.035), 1.27, 0, 0.07, 2.55, 0.11, wood)
  k.box(0, 2.56, -0.17, w + 0.07, 0.1, 0.54, wood)
  k.box(0, 0.14, -0.17, w + 0.02, 0.28, 0.46, wood)
}

// Small square legs can use a pair of intersecting faces in these
// closed rooms. Visible from the long aisle and through the windows.
export function upright(k: Kit, x: number, y: number, z: number, w: number, h: number, frame: string) {
  k.at(x, y, z, 0, () => {
    panel(k, 0, 0, 0, w, h, frame)
    k.at(0, 0, 0, Math.PI / 2, () => panel(k, 0, 0, 0, w, h, frame))
  })
}

export function table(k: Kit, w: number, d: number, top: string, frame: string, h = 0.74) {
  k.box(0, h - 0.024, 0, w, 0.048, d, top)
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      upright(k, a * (w / 2 - 0.09), (h - 0.05) / 2, b * (d / 2 - 0.09), 0.051, h - 0.05, frame)
}

export function chair(k: Kit, seat: string, frame: string) {
  k.box(0, 0.45, 0, 0.436, 0.05, 0.424, seat)
  for (const s of [-1, 1]) {
    upright(k, s * 0.18, 0.22, 0.175, 0.037, 0.44, frame)
    upright(k, s * 0.18, 0.45, -0.201, 0.037, 0.9, frame)
  }
  if (seat === frame) {
    k.box(0, 0.864, -0.222, 0.427, 0.082, 0.044, seat, -0.066)
    for (const x of [-0.1, 0, 0.1]) panel(k, x, 0.67, -0.21, 0.026, 0.4, frame)
  } else k.box(0, 0.8, -0.217, 0.405, 0.226, 0.039, seat, -0.066)
}

function quarry(k: Kit, x: number, y: number, z: number, r: number, tint: string) {
  k.tri([x - r, y, z], [x, y - r, z], [x, y + r, z], tint)
  k.tri([x, y - r, z], [x + r, y, z], [x, y + r, z], tint)
}

// Small coloured quarries centred on the otherwise clear panes.
export function readingLights(k: Kit, pane: Hole, n: number, frame: string, stanley = false) {
  const { l, r, y, Y, deep = 0.24 } = pane
  const pitch = (r - l) / n
  const tint = 'plateGlass:#a2b3bd'
  if (stanley) glass(k, pane, -deep, { tint, frame, lights: n, bars: [0.631], bar: 0.087 })
  else {
    quad(k, l, r, y, Y, -deep, tint)
    for (let i = 1; i < n; i++) k.box(l + i * pitch, (y + Y) / 2, -deep + 0.025, 0.123, Y - y, 0.146, frame)
    k.box((l + r) / 2, y + (Y - y) * 0.36, -deep + 0.025, r - l, 0.123, 0.152, frame)
  }
  for (let j = 0; j < n; j++) {
    const x = l + (j + 0.5) * pitch
    const z = 0.014 - deep
    const half = pitch / 2
    for (const s of [-1, 1]) {
      const a = x + s * half
      k.tri([x, Y - 0.063, z], [a, Y, z], [x + 0.66 * s * half, Y - 0.178, z], frame)
      k.tri([a, Y, z], [a, Y - 0.53, z], [x + 0.66 * s * half, Y - 0.178, z], frame)
      if (stanley) {
        const u = x + s * (half - 0.101)
        panel(k, u, (Y + y) / 2 - 0.14, z, 0.074, Y - y - 0.43, 'glass:#739478')
        for (let v = y + 0.26; v < Y - 0.34; v += 0.243) quarry(k, u, v, z - 0.004, 0.047, 'glass:#c58a4a')
      }
      // Clip each diagonal came to the edge of its light. The Stanley
      // windows have clear lower panels below the coloured glass.
      const low = stanley ? y + (Y - y) * 0.34 : y + 0.065
      const span = pitch - (stanley ? 0.27 : 0.123)
      for (let b = low - span; b < Y - 0.087; b += stanley ? 0.151 : 0.325) {
        const start = Math.max(0, low - b),
          end = Math.min(span, Y - 0.087 - b)
        if (end - start > 0.02)
          stroke(
            k,
            x + s * (start - span / 2),
            b + start,
            x + s * (end - span / 2),
            b + end,
            z + 0.003,
            0.013,
            '#524c40'
          )
      }
    }
    for (const t of stanley ? [0.486, 0.765] : [0.72]) {
      const mid = y + t * (Y - y)
      const size = Math.min(0.14, pitch * 0.21)
      panel(k, x, mid, z + 0.005, size * 2, size * 2, 'glass:#3c698d')
      for (const s of [-1, 1]) {
        quarry(k, x, mid, z + 0.005 + s * 0.004, size * 0.98, 'glass:#a46d45')
        quarry(k, x, mid, z + 0.005 + s * 0.008, size * 0.78, 'glass:#efe4c4')
      }
    }
  }
}
