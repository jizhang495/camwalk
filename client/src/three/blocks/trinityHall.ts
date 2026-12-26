import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { iron, stone } from './garretWindows'

// Keep the finest flat-painted details on two triangles apiece. Outer
// frames, sills and meeting rails still cast a shadow on the glass.
export function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, paint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], paint)
  k.tri([l, b, z], [r, t, z], [l, t, z], paint)
}

export function roundel(k: Kit, x: number, y: number, z: number, r: number, paint: string, top = false) {
  const n = top ? 12 : 14
  const step = ((top ? 1 : 2) * Math.PI) / n
  for (let i = 0; i < n; i++) {
    const a = i * step,
      b = a + step
    k.tri(
      [x, y, z],
      [x + r * Math.cos(a), y + r * Math.sin(a), z],
      [x + r * Math.cos(b), y + r * Math.sin(b), z],
      paint
    )
  }
}

export function downpipe(k: Kit, x: number, h: number) {
  k.box(x, h / 2, 0.156, 0.119, h, 0.13, iron)
  k.box(x, h - 0.23, 0.148, 0.236, 0.329, 0.212, iron)
  for (const y of [0.561, 3.946]) {
    if (y < h - 0.38) k.box(x, y, 0.157, 0.183, 0.073, 0.174, iron)
  }
}

// The 18th-century refacing wraps three sides of Front Court. The pale bands
// and the two sash heights carry across the corners to the Hall and chapel.
export const ashlar = 'stone:#e2ccaa',
  coping = 'stone:#ebddbf',
  reveal = 'stone:#a58a68',
  lead = 'metal:#5b5954',
  slate = 'slate:#938d89',
  gilt = 'metal:#e6b34e',
  ivory = '#f5f2e6'

export function cornice(k: Kit, w: number, h: number) {
  k.box(0, 7.41, 0.058, w, 0.173, 0.147, reveal)
  k.box(0, 7.55, 0.101, w, 0.123, 0.244, stone)
  k.box(0, 7.678, 0.128, w, 0.135, 0.321, coping)
  k.box(0, (h + 7.8) / 2, 0.028, w, h - 7.69, 0.113, ashlar)
  k.box(0, h + 0.065, 0.032, w, 0.087, 0.253, lead)
}

// Run the low plinth up to, but never through, a door.
export function courses(k: Kit, left: number, right: number) {
  const x = (left + right) / 2
  k.box(x, 0.199, 0.028, right - left, 0.43, 0.108, 'stone:#b69f82')
  k.box(x, 0.468, 0.043, right - left, 0.122, 0.125, stone)
  k.box(x, 3.825, 0.073, right - left, 0.214, 0.182, coping)
}

// One dark opening, the white frame behind it and individual glazing bars.
// The stairs have four rows of panes below and five in the taller upper sash.
export function sash(k: Kit, x: number, y: number, w: number, h: number, rows: number, trim = stone) {
  k.box(x, y, 0.021, w + 0.257, h + 0.22, 0.096, trim)
  k.box(x, y, 0.066, w + 0.091, h + 0.098, 0.044, '#6e5e47')
  k.box(x, y, 0.09, w, h, 0.044, ivory)
  k.box(x, y, 0.111, w - 0.127, h - 0.111, 0.027, 'glass:#3d4850')
  for (const s of [-1, 1]) panel(k, x + (s * (w - 0.127)) / 6, y, 0.144, 0.032, h - 0.105, ivory)
  for (let i = 1; i < rows; i++) {
    const meeting = i === Math.floor(rows / 2)
    const level = y + (i / rows - 0.5) * (h - 0.111)
    if (meeting) k.box(x, level, 0.136, w - 0.107, 0.061, 0.05, ivory)
    else panel(k, x, level, 0.137, w - 0.107, 0.028, ivory)
  }
  k.box(x, y - h / 2 - 0.05, 0.107, w + 0.298, 0.103, 0.227, coping)
  k.box(x, y + h / 2 + 0.099, 0.066, w + 0.324, 0.076, 0.164, trim)
}

export function courtBay(k: Kit, x: number) {
  sash(k, x, 2.061, 1.188, 2.046, 4)
  sash(k, x, 5.877, 1.212, 2.338, 5)
}

export function dormer(k: Kit, x: number, h: number, w = 1.394) {
  k.box(x, h + 0.517, -1.095, w, 1.114, 1.688, '#5e514a')
  panel(k, x, h + 0.603, -0.219, w - 0.208, 0.842, 'leaded:#737078')
  k.box(x, h + 0.623, -0.213, 0.104, 0.838, 0.089, '#433b38')
  k.box(x, h + 1.093, -1.025, w + 0.293, 0.128, 1.911, lead)
  k.box(x, h + 1.165, -1.025, w + 0.36, 0.048, 1.947, 'metal:#9b9997')
}

export function pediment(k: Kit, x: number, y: number, w: number, rise: number) {
  k.tri([x - w / 2, y, 0.234], [x + w / 2, y, 0.234], [x, y + rise, 0.234], ashlar)
  k.box(x, y, 0.139, w + 0.077, 0.149, 0.412, coping)
  const pitch = Math.atan2(rise, w / 2)
  for (const s of [-1, 1]) {
    k.box(
      x + (s * w) / 4,
      y + rise / 2,
      0.133,
      Math.hypot(w / 2, rise) + 0.088,
      0.124,
      0.43,
      stone,
      0,
      0,
      -s * pitch
    )
    k.box(
      x + (s * w) / 4,
      y + rise / 2 + 0.081,
      0.146,
      Math.hypot(w / 2, rise) + 0.15,
      0.049,
      0.488,
      lead,
      0,
      0,
      -s * pitch
    )
  }
}

export function lantern(k: Kit, x: number, y: number) {
  k.rod(x, y + 0.31, 0.144, x, y + 0.31, 0.66, 0.028, iron)
  k.cyl(x, y, 0.622, 0.189, 0.126, 0.394, 'glass:#b9b09a', 6)
  k.cyl(x, y + 0.247, 0.622, 0.067, 0.22, 0.135, iron, 6)
  k.cyl(x, y - 0.232, 0.622, 0.149, 0.046, 0.097, iron, 6)
  for (const s of [-1, 1]) k.rod(x + s * 0.096, y - 0.2, 0.695, x + s * 0.149, y + 0.193, 0.722, 0.016, iron)
  k.box(x, y + 0.354, 0.622, 0.082, 0.082, 0.08, gilt, 0, 0, Math.PI / 4)
}

export function leaves(k: Kit, x: number, w: number, h: number, paint = '#744026') {
  k.box(x, h / 2, 0.098, w + 0.08, h, 0.092, '#33271e')
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 4
    k.box(u, h / 2, 0.135, w / 2 - 0.021, h - 0.039, 0.048, paint)
    for (const at of [0.205, 0.555, 0.845]) {
      const height = (at > 0.8 ? 0.181 : 0.27) * h
      k.box(u, h * at, 0.157, w / 2 - 0.159, height, 0.026, '#462916')
      k.box(u, h * at, 0.173, w / 2 - 0.211, height - 0.06, 0.025, paint)
    }
  }
  k.cyl(x + 0.067, 1.127, 0.199, 0.038, 0.038, 0.06, gilt, 8, Math.PI / 2)
  k.box(x, 0.063, 0.11, w + 0.319, 0.128, 0.272, stone)
}

export function stairDoor(k: Kit, x: number) {
  k.box(x, 1.463, 0.039, 1.949, 2.94, 0.106, reveal)
  leaves(k, x, 1.353, 2.62)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.847, 1.407, 0.113, 0.198, 2.806, 0.204, stone)
    k.box(x + s * 0.847, 2.792, 0.137, 0.302, 0.143, 0.244, coping)
    k.box(x + s * 0.847, 0.214, 0.102, 0.291, 0.438, 0.237, reveal)
  }
  k.box(x, 2.765, 0.11, 1.551, 0.103, 0.161, coping)
  k.box(x, 3.043, 0.1, 1.949, 0.296, 0.264, stone)
  pediment(k, x, 3.262, 2.263, 0.46)
  lantern(k, x, 3.043)
}

// The crescent on the college arms is picked out in white. The cartouches
// in the two stone fronts have different proportions and blue and gilt trim.
export function shield(k: Kit, x: number, y: number, r: number, z: number) {
  const black = '#232731'
  roundel(k, x, y, z + 0.028, r, gilt)
  roundel(k, x, y, z + 0.043, 0.866 * r, '#7b9eae')
  k.box(x, y + 0.044 * r, z + 0.077, 1.072 * r, 0.946 * r, 0.05, ivory)
  k.tri(
    [x - 0.536 * r, y - 0.42 * r, z + 0.099],
    [x, y - 0.79 * r, z + 0.099],
    [x + 0.536 * r, y - 0.42 * r, z + 0.099],
    ivory
  )
  k.box(x, y + 0.04 * r, z + 0.109, 0.861 * r, 0.74 * r, 0.035, black)
  k.tri(
    [x - 0.431 * r, y - 0.33 * r, z + 0.124],
    [x, y - 0.606 * r, z + 0.124],
    [x + 0.431 * r, y - 0.33 * r, z + 0.124],
    black
  )
  roundel(k, x, y - 0.04 * r, z + 0.141, 0.339 * r, ivory)
  roundel(k, x, y + 0.119 * r, z + 0.158, 0.299 * r, black)
  for (const s of [-1, 1])
    k.box(x + s * 0.67 * r, y + 0.67 * r, z + 0.072, 0.352 * r, 0.212 * r, 0.075, gilt, 0, 0, -s * 0.631)
}

// Espalier and climbers kept tight to the masonry, clear of the gravel paths.
export function climber(k: Kit, x: number, w: number, h: number, colour = '#799348') {
  const { tints, light = 1 } = foliage(colour)
  const n = Math.max(28, Math.round(8 * w * h))
  const sway = 0.089 * w * Math.sin(x * 19)
  const trunk = '#695232'
  k.tri([x - 0.051, -0.228, 0.102], [x + 0.043, -0.228, 0.102], [x + sway, h * 0.907, 0.146], trunk)
  for (let i = 0; i < n; i++) {
    const a = 2.4 * i + x * 18.71,
      v = (i + 0.5) / n
    const s = Math.sin(a),
      c = Math.cos(a)
    const u = x + sway * v + 0.193 * w * s
    const y = v * h * 0.877 - 0.167
    const z = 0.117 + 0.042 * c
    const size = 0.51 + 0.189 * Math.cos(x + 5.27 * i)
    leafCard(
      k,
      (across, up) => [
        u + w * (0.142 * across + 0.201 * s * up),
        y + size * up - 0.084 * across * s,
        z + 0.048 * up + 0.026 * c * across,
      ],
      tints[i % 4],
      [0.873 * light, 1.31 * light]
    )
  }
}
