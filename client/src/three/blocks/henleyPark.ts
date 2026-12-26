import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, type P3 } from '../regional/placeParts'
import type { Elevation } from './types'

// Cambridge Retail Park, units 7–9. Sources, including the changing shop signs,
// are recorded against the individual units. Heights are above each foundation.
export const frame = 'metal:#363c40'
const aluminium = 'metal:#bfc5ca'
const glass = 'glass:#455562'
const soffit = '#98522f'
const dark = 'metal:#51595e'

// The two high points run from the front of a shed towards Henley Road.
// Take the short roof facets all the way into each notch in the footprint.
export function retailRoof(
  k: Kit,
  site: Feature,
  h: number,
  rise: number,
  front: Vec2,
  back: Vec2,
  rearVertices: number[]
) {
  const ridge = (i: number): P3 => {
    const [x, z] = rearVertices.includes(i) ? back : front
    return [x, h + rise, z]
  }
  site.points.forEach(([x, z], i) => {
    const j = (i + 1) % site.points.length
    const [u, v] = site.points[j]
    sheet(k, [[x, h, z], [u, h, v], ridge(j), ridge(i)], 'metal:#9ba2a4')
  })
}

// Recess the display back by 43 cm. The outer glass, jambs and floor all
// meet the mapped building line, including at the re-entrant corners.
export function showWall(k: Kit, w: number, h: number, base: number) {
  k.box(0, (base + h) / 2, -0.485, w, h - base, 0.12, '#384042')
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.053), (base + h) / 2, -0.19, 0.11, h - base, 0.56, frame)
}

export function cladding(k: Kit, w: number, top: number, base: number) {
  k.box(0, (base + top) / 2, -0.09, w + 0.018, top - base, 0.18, aluminium)
  const n = Math.max(1, Math.round(w / 2.35))
  for (let i = 1; i < n; i++)
    k.box(w * (i / n - 0.5), (base + top) / 2, 0.004, 0.019, top - base, 0.014, '#838e96')
  for (let y = top - 1.18; y > base; y -= 1.18) k.box(0, y, 0.007, w, 0.017, 0.016, '#78868d')
  k.box(0, top, 0.005, w + 0.02, 0.082, 0.23, dark)
}

// Only use stock behind clear glass. The units changing hands have empty
// windows, with the rear of the display backed in a light neutral finish.
export function display(k: Kit, x: number, w: number, paint: () => void, back = '#574c43') {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.31, -0.395, w, 2.5, 0.045, back)
    k.box(0, -0.032, -0.14, w, 0.38, 0.46, 'stone:#c8c5bd')
    k.box(0, 2.525, -0.145, w, 0.12, 0.49, frame)
    paint()
    k.box(0, 1.31, 0.038, w - 0.012, 2.32, 0.011, 'plateGlass:#b3c6cb')
    k.box(0, 0.154, 0.055, w, 0.072, 0.097, frame)
  })
}

export function slidingDoors(k: Kit, x: number, w: number, y: number) {
  const h = 2.52 - y
  k.at(x, y, 0, 0, () => {
    k.box(0, h / 2, -0.176, w, h, 0.17, 'glass:#27343c')
    k.box(0, 0.021, -0.034, w, 0.105, 0.42, 'stone:#b7b9b5')
    for (let i = -2; i <= 2; i++) k.box((w * i) / 4, h / 2, -0.038, 0.07, h, 0.175, frame)
    for (const height of [0.125, 1.045, h - 0.08])
      k.box(0, height, 0.018, w, height === 1.045 ? 0.043 : 0.157, 0.063, frame)
    for (const s of [-1, 1]) {
      k.box(s * w * 0.124, 1.36, -0.073, w * 0.232, 0.048, 0.02, '#ccd0c7')
      k.box(s * w * 0.395, 1.59, -0.068, 0.315, 0.42, 0.024, '#adb6b0')
    }
    k.box(0, h - 0.064, 0.05, w, 0.182, 0.19, 'metal:#848c8b')
    k.box(0, h - 0.123, 0.179, 0.205, 0.1, 0.084, frame)
  })
}

export function serviceDoor(k: Kit, x: number, y: number, paint = '#666b67') {
  k.at(x, y, 0, 0, () => {
    k.box(0, 1.088, 0.048, 1.28, 2.24, 0.132, frame)
    k.box(0, 1.063, 0.127, 1.112, 2.133, 0.051, paint)
    k.box(0.39, 1.036, 0.186, 0.19, 0.039, 0.063, aluminium)
    k.box(0, 2.49, 0.124, 0.41, 0.128, 0.209, '#d9d3b8')
  })
}

export function deliveries(
  k: Kit,
  site: Feature,
  face: Elevation,
  base: number,
  loading: number[],
  door: number
) {
  const { w, h } = face
  const joint = 2.18
  k.box(0, (base + joint) / 2, -0.1, w + 0.027, joint - base, 0.2, 'brick:#ad836b')
  k.box(0, (h + joint) / 2, -0.104, w + 0.027, h - joint, 0.208, 'metal:#a1aaab')
  for (const y of [joint, h - 0.087]) k.box(0, y, 0.02, w, 0.144, 0.196, dark)
  const n = Math.ceil(w / 3.9)
  for (let j = 0; j <= n; j++)
    k.box((w - 0.152) * (j / n - 0.5), (h + joint) / 2, 0.044, 0.061, h - joint - 0.2, 0.112, 'metal:#859091')
  for (const x of loading) {
    const y = threshold(k, site, face, x)
    k.at(x, y, 0, 0, () => {
      k.box(0, 2.142, 0.059, 3.98, 4.45, 0.16, frame)
      k.box(0, 2.08, 0.145, 3.63, 4.285, 0.044, 'metal:#888f8e')
      for (let j = 0; j < 12; j++) k.box(0, 0.15 + 0.348 * j, 0.175, 3.62, 0.028, 0.028, 'metal:#646b6c')
      k.box(0, 4.383, 0.219, 4, 0.292, 0.398, dark)
      for (const s of [-1, 1]) k.box(s * 1.894, 0.387, 0.167, 0.144, 0.85, 0.116, '#dfb643')
    })
  }
  serviceDoor(k, door, threshold(k, site, face, door))
  for (const s of [-1, 1]) k.cyl(s * (w / 2 - 0.23), (h + base) / 2, 0.078, 0.074, 0.074, h - base, frame, 7)
  k.box(door, 5.56, 0.03, 1.27, 0.74, 0.113, frame)
  for (let j = 0; j < 5; j++) k.box(door, 5.28 + j * 0.137, 0.103, 1.2, 0.048, 0.124, dark, -0.35)
}

// The unbroken wave dips at the common rainwater pipe. Distances d run
// outwards from that pipe, in opposite directions on the two shop fronts.
export function waveFront(
  k: Kit,
  site: Feature,
  face: Elevation,
  base: number,
  side: -1 | 1,
  stock?: (index: number, w: number) => void
) {
  const { w, h } = face
  const x = (d: number) => side * (d - w / 2)
  const y = (d: number) => (side === 1 ? 7.29 : 7.25) + 0.91 * (1 - Math.cos((Math.PI * d) / (w - 1.8)))
  const top = 6.48
  const panel = 4.47
  const pitch = (w - panel - 0.09) / 8
  showWall(k, w, h, base)
  const quad = (p: P3[], tint: string) => sheet(k, side > 0 ? p : p.reverse(), tint)
  // Mitre the projecting lip where the footprints change bearing by 1.5°.
  const point = (d: number, z: number, r = 0): P3 => [x(d) - (d === 0 ? side * 0.013 * z : 0), y(d) + r, z]
  for (let i = 0; i < 18; i++) {
    const a = (w * i) / 18,
      b = (w * (i + 1)) / 18
    quad([[x(a), top, 0.036], [x(b), top, 0.036], point(b, 0.036), point(a, 0.036)], glass)
    const front = 1.91
    quad([point(a, -0.48), point(b, -0.48), point(b, front), point(a, front)], soffit)
    quad([point(a, front), point(b, front), point(b, front, 0.37), point(a, front, 0.37)], dark)
    quad(
      [point(a, front, 0.37), point(b, front, 0.37), point(b, -0.48, 0.37), point(a, -0.48, 0.37)],
      'metal:#989f9f'
    )
    quad([point(a, -0.48, 0.37), point(b, -0.48, 0.37), [x(b), 7.16, -0.48], [x(a), 7.16, -0.48]], dark)
  }
  quad([point(w, 1.91), point(w, -0.48), point(w, -0.48, 0.37), point(w, 1.91, 0.37)], dark)
  k.box(x(panel / 2), (top + base) / 2, -0.048, panel, top - base, 0.184, '#ae5c2c')
  for (let j = 1; j <= 5; j++) k.box(x(panel / 2), top - j * 1.09, 0.049, panel, 0.019, 0.023, '#854424')
  k.box(x(panel / 2), top / 2, 0.052, 0.021, top, 0.031, '#8d4825')
  if (side > 0) {
    const door = x(1.61)
    serviceDoor(k, door, threshold(k, site, face, door), '#96502d')
    k.cyl(x(0.069), (y(0) + base) / 2, 0.116, 0.115, 0.115, y(0) - base, frame, 10)
    k.box(x(0.14), y(0) - 0.372, 0.16, 0.488, 0.65, 0.436, dark)
  } else k.box(x(panel * 0.64), 3.79, 0.092, 0.166, 0.18, 0.082, '#dfdbc8')
  const centre = x(panel + pitch * 4)
  k.box(centre, (top + 2.52) / 2, -0.015, 8 * pitch, top - 2.52, 0.1, 'glass:#404e57')
  for (const height of [2.525, 4.54, top]) k.box(centre, height, 0.079, 8 * pitch, 0.074, 0.126, frame)
  k.box(x(panel / 2), top, 0.07, panel, 0.084, 0.133, frame)
  const doors = side > 0 ? [4, 6] : [4]
  for (let i = 0; i <= 8; i++) {
    const d = panel + pitch * i,
      u = x(d)
    const sill = doors.includes(i) ? 2.52 : base
    k.box(u, (y(d) + sill) / 2, 0.032, 0.085, y(d) - sill, 0.202, frame)
    if (doors.includes(i)) slidingDoors(k, u, pitch * 2 - 0.079, threshold(k, site, face, u))
    if (i < 8 && !doors.some((j) => j === i || j === i + 1)) {
      display(
        k,
        x(d + pitch / 2),
        pitch,
        () => stock?.(i, pitch),
        stock ? '#514c40' : i % 2 ? '#858989' : '#929696'
      )
      if (!stock) k.box(x(d + pitch / 2), 1.28, -0.1, pitch - 0.062, 2.24, 0.042, 'glass:#52616a')
    }
  }
  k.box(x(w - 0.048), (y(w) + base) / 2, 0.057, 0.13, y(w) - base, 0.21, frame)
}

// A narrow glazed corner returns under the high end of the wave, then
// silver panels turn back towards the adjoining, recessed shop windows.
export function waveReturn(k: Kit, w: number, base: number, edge: -1 | 1) {
  cladding(k, w, 8.95, base)
  const corner = edge * (w / 2 - 0.8)
  k.box(corner, (8.95 + base) / 2, 0.035, 1.6, 8.95 - base, 0.065, glass)
  for (const s of [-1, 1]) k.box(corner + s * 0.79, (8.95 + base) / 2, 0.072, 0.101, 8.95 - base, 0.143, frame)
  for (const y of [2.525, 4.54, 6.48]) k.box(corner, y, 0.084, 1.58, 0.074, 0.119, frame)
  k.box(corner + edge * 0.42, 9.02, 0.153, 2.44, 0.251, 0.524, dark)
}
