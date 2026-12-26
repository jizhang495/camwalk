import type { Kit } from '../kit'

// Wilkins used warm ashlar inside New Court and much darker gault brick with
// pale dressings towards Old Court. See the two views in w148880390's record.
export const ashlar = 'stone:#eddec3'
export const coping = 'portland:#f3e7cf'
export const weathered = 'stone:#beab8c'
export const gault = 'stock:#ada397'
export const iron = 'metal:#454344'
export const lead = 'leaded:#454b55'
export const tile = 'slate:#a18d7a'
export const oak = '#684633'
export const shadow = '#372f29'
export const joinery = '#eeeadd'

type Point = [number, number, number]

// A shallow two-centred head. Bands are strips of stone rather than a
// separate rod at every turn. Travel from right impost to left, looking in.
function head(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  rise: number,
  band: number,
  tint: string,
  fill?: string
) {
  const steps = r < 0.5 ? 4 : 10
  let a: Point = [x + r, y, z]
  let b: Point = [x + r + band, y, z + 0.036]
  for (let j = 1; j <= steps; j++) {
    const t = (Math.PI * j) / steps
    const u = Math.cos(t)
    const v = 0.62 * Math.sin(t) + 0.38 * (1 - Math.abs(u))
    const c: Point = [x + r * u, y + rise * v, z]
    const d: Point = [x + (r + band) * u, y + (rise + band) * v, z + 0.036]
    if (fill) k.tri([x, y, z], a, c, fill)
    k.tri(a, b, c, tint)
    k.tri(c, b, d, tint)
    a = c
    b = d
  }
}

// Full-size opening, excluding stonework. The small pointed heads and
// Y branches sit on a single field of diamond-leaded glazing.
export function lancet(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  lights: number,
  glass = lead,
  dress = ashlar
) {
  const rise = Math.min(h * 0.3, w * 0.42)
  const spring = sill + h - rise
  const y = (sill + spring) / 2
  const pitch = w / lights
  k.box(x, y, 0.038, w + 0.12, spring - sill, 0.08, shadow)
  k.box(x, y, 0.071, w - 0.04, spring - sill, 0.036, glass)
  head(k, x, spring, 0.089, w / 2, rise, 0.143, h > 2.7 ? weathered : dress, glass)
  if (h > 2.7) head(k, x, spring, 0.148, w / 2 + 0.102, rise + 0.102, 0.058, coping)
  k.box(x, sill - 0.064, 0.09, w + 0.38, 0.132, 0.257, dress)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.064), y, 0.092, 0.135, spring - sill, 0.196, dress)
    if (h > 1.8) k.box(x + s * (w / 2 + 0.112), spring, 0.104, 0.213, 0.084, 0.203, coping)
  }
  for (let j = 0; j < lights; j++) {
    const u = x - w / 2 + pitch * (j + 0.5)
    if (j) k.box(u - pitch / 2, y, 0.133, 0.084, spring - sill, 0.091, dress)
    head(k, u, spring - 0.056, 0.121, pitch / 2 - 0.034, pitch * 0.433, 0.046, dress)
    if (h > 2.7) {
      // Two narrow lights spring out of each main light under the hood.
      // The outside pair terminate much lower than those next to the key.
      const bar = (v: number, bottom: number) => {
        const q = Math.min(1, Math.abs((v - x) / (w / 2)))
        const top = spring + rise * (0.62 * Math.sqrt(1 - q * q) + 0.38 * (1 - q))
        if (top > bottom) k.box(v, (top + bottom) / 2, 0.139, 0.047, top - bottom, 0.058, dress)
      }
      // Hall lights split at the second transom. Elsewhere each pair
      // begins at the little arch above the main casement.
      bar(u, h > 4 ? sill + (spring - sill) * 0.72 : spring - 0.064 + pitch * 0.409)
      if (j) bar(u - pitch / 2, spring - 0.033)
    }
  }
  if (h > 2.4 && h < 3.1) k.box(x, y, 0.105, w, 0.032, 0.039, iron)
  if (h > 4) {
    for (const f of [0.36, 0.72]) {
      const v = sill + (spring - sill) * f
      k.box(x, v, 0.129, w, 0.077, 0.117, dress)
      for (let j = 0; j < lights; j++)
        head(k, x - w / 2 + (j + 0.5) * pitch, v - 0.188, 0.107, pitch / 2 - 0.031, 0.18, 0.036, dress)
    }
  }
}

export function lights(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  count = 2,
  surround = ashlar,
  glass = lead,
  transom?: number
) {
  const y = sill + h / 2
  k.box(x, y, 0.038, w + 0.19, h + 0.188, 0.132, surround)
  k.box(x, y, 0.105, w, h, 0.024, shadow)
  k.box(x, y, 0.12, w - 0.082, h - 0.087, 0.022, glass)
  for (let i = 1; i < count; i++) k.box(x + w * (i / count - 0.5), y, 0.126, 0.073, h, 0.085, surround)
  if (transom) k.box(x, transom, 0.131, w, 0.072, 0.085, surround)
  k.box(x, sill - 0.063, 0.089, w + 0.276, 0.132, 0.237, surround)
}

export function hood(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.105, w + 0.36, 0.102, 0.23, coping)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.134), y - 0.136, 0.09, 0.099, 0.224, 0.206, weathered)
}

// Closed doors and grilles at the existing footprint, including the
// stairhall where the visible through-passage has no collision opening.
export function portal(
  k: Kit,
  x: number,
  w: number,
  h: number,
  kind: 'gate' | 'panel' | 'board' = 'panel',
  dress = ashlar
) {
  const rise = 0.43 * w
  const y = h - rise
  const wood = kind === 'gate' ? '#231f1e' : kind === 'panel' ? oak : '#45342b'
  k.box(x, y / 2, 0.026, w, y + 0.07, 0.086, wood)
  head(k, x, y, 0.069, w / 2, rise, 0.17, dress, wood)
  head(k, x, y, 0.123, w / 2 + 0.127, rise + 0.127, 0.078, coping)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.082), y / 2, 0.07, 0.155, y, 0.176, dress)
    k.box(x + s * (w / 2 + 0.125), 0.372, 0.082, 0.286, 0.77, 0.205, weathered)
    k.box(x + s * (w / 2 + 0.125), y, 0.107, 0.273, 0.114, 0.216, coping)
  }
  for (let i = -3; i <= 3; i++) {
    const top = h - rise * (0.044 * Math.abs(i) + 0.029 * i * i) - 0.052
    k.box(
      x + (w * i) / 7.5,
      top / 2,
      0.083,
      kind === 'gate' ? 0.037 : 0.028,
      top,
      0.054,
      kind === 'gate' ? 'metal:#777774' : shadow
    )
  }
  for (const v of [0.28, 1.17]) k.box(x, v, 0.104, w, 0.093, 0.057, kind === 'gate' ? iron : shadow)
  if (kind !== 'gate') k.ball(x + 0.22 * w, 1.08, 0.148, 0.048, 0.05, 0.061, 'metal:#d9bd81')
  k.box(x, 0.057, 0.1, w + 0.13, 0.135, 0.246, weathered)
}

export function battlement(
  k: Kit,
  x: number,
  top: number,
  w: number,
  wall = ashlar,
  n = Math.max(1, Math.round(w / 1.29))
) {
  k.box(x, top - 0.41, 0.02, w, 0.13, 0.231, weathered)
  k.box(x, top, -0.005, w, 0.114, 0.275, coping)
  const pitch = w / n
  for (let i = 0; i < n; i++) {
    const u = x - w / 2 + (i + 0.5) * pitch
    k.box(u, top + 0.238, -0.057, pitch * 0.527, 0.448, 0.253, wall)
    k.box(u, top + 0.486, -0.05, pitch * 0.572, 0.076, 0.304, coping)
  }
}

// The four large upstairs windows and pinnacled piers repeat on either
// side of the Chapel. Their rhythm and the doorway positions differ.
export function newCourtBay(k: Kit, x: number, door = false) {
  if (door) portal(k, x, 1.69, 3.04)
  else lancet(k, x, 0.895, 1.503, 2.05, 2)
  lancet(k, x, 4.127, 2.115, 2.993, 3, 'glass:#565663')
}

export function pinnacle(k: Kit, x: number) {
  k.box(x, 2.074, 0.076, 0.532, 4.148, 0.259, weathered)
  k.box(x, 0.42, 0.087, 0.711, 0.864, 0.296, ashlar)
  k.box(x, 3.8, 0.105, 0.65, 0.315, 0.239, ashlar, -0.29)
  k.box(x, 6.074, 0.057, 0.452, 4.252, 0.23, ashlar)
  k.box(x, 8.198, 0.067, 0.586, 0.258, 0.293, weathered)
  k.cyl(x, 8.849, 0.053, 0.273, 0.293, 1.15, coping, 8)
  k.cyl(x, 10.14, 0.053, 0.036, 0.324, 1.484, coping, 8)
  for (const s of [-1, 1]) k.cyl(x + s * 0.223, 9.531, 0.211, 0.014, 0.084, 0.667, coping, 6)
  k.box(x, 10.92, 0.053, 0.092, 0.356, 0.088, weathered)
  k.box(x, 10.988, 0.053, 0.247, 0.08, 0.088, weathered)
}

export function plinth(k: Kit, w: number, door?: number) {
  const run = (a: number, b: number) => {
    if (b - a < 0.05) return
    k.box((a + b) / 2, 0.261, 0.057, b - a, 0.577, 0.158, weathered)
    k.box((a + b) / 2, 0.565, 0.075, b - a, 0.102, 0.213, coping)
  }
  if (door === undefined) run(-w / 2, w / 2)
  else {
    run(-w / 2, door - 0.931)
    run(door + 0.931, w / 2)
  }
}

export function newCourtCourses(k: Kit, w: number, door?: number) {
  plinth(k, w, door)
  k.box(0, 3.923, 0.061, w, 0.129, 0.248, weathered)
  k.box(0, 7.927, 0.068, w, 0.135, 0.238, ashlar)
  battlement(k, 0, 8.5, w)
}

export function drain(k: Kit, x: number, h: number) {
  k.cyl(x, h / 2, 0.132, 0.048, 0.048, h, iron, 7)
  for (const y of [0.72, h / 2, h - 0.595]) k.box(x, y, 0.095, 0.139, 0.066, 0.19, iron)
}

export function stack(k: Kit, x: number, z: number, bottom: number, top: number, w: number, brick = gault) {
  k.box(x, (bottom + top) / 2, z, w, top - bottom, 0.804, brick)
  k.box(x, top - 0.207, z, w + 0.136, 0.139, 0.94, brick)
  k.box(x, top, z, w + 0.225, 0.104, 1, weathered)
  for (const s of [-1, 1]) k.cyl(x + s * w * 0.252, top + 0.19, z, 0.108, 0.122, 0.329, '#ad8465', 8)
}

export function dormer(k: Kit, x: number, sill: number, z: number, glass = 'glass:#676f77') {
  k.at(x, sill, z, 0, () => {
    k.box(0, 0.424, -0.786, 1.201, 1.233, 1.588, joinery)
    k.box(0, 0.512, 0.026, 1.028, 0.867, 0.05, glass)
    k.box(0, 0.51, 0.064, 0.081, 0.935, 0.038, joinery)
    k.box(0, 0.51, 0.061, 1.086, 0.035, 0.034, joinery)
    k.box(0, 0.005, 0.051, 1.342, 0.068, 0.236, joinery)
    k.box(0, 1.056, -0.788, 1.351, 0.096, 1.826, joinery)
    k.box(0, 1.119, -0.792, 1.366, 0.042, 1.837, iron)
  })
}
