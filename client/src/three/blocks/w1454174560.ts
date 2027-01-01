import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, walls } from '../regional/placeParts'
import { plantedWall } from '../regional/newmarketFoliage'
import { coffeeLounge } from './coffeeLounge'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail, Elevation } from './types'

// The 2022 height sample predates this single-storey pavilion. The lower
// entrance follows the new garden walk, which falls towards the car park.
const eaves = 3.16
const rise = 1.24
const dark = 'metal:#393938'
const brick = 'stock:#997c6b'
const floor = 0.084
const overhang = 2.08

// Offset each edge, then round the corners of the projecting fascia.
// Leave the re-entrant angle on the short, road-facing end of the plan.
function rim(points: Vec2[]) {
  const offset = [0.42, 0.22, 0.21, 0.2, 0.26, overhang]
  const normal = points.map(([x, z], i) => {
    const [u, v] = points[(i + 1) % points.length]
    const w = Math.hypot(u - x, v - z)
    return new Vector2((z - v) / w, (u - x) / w)
  })
  const corners = points.map(([x, z], i) => {
    const prev = (i + points.length - 1) % points.length
    const a = normal[prev],
      b = normal[i],
      det = a.cross(b)
    return new Vector2(
      x + (offset[prev] * b.y - offset[i] * a.y) / det,
      z + (offset[i] * a.x - offset[prev] * b.x) / det
    )
  })
  const curve: Vector2[] = []
  corners.forEach((point, i) => {
    const setback = [2.27, 1.04, 0.23, 0.16, 0, 0.45][i]
    if (!setback) return curve.push(point)
    const towards = (j: number) => corners[j].clone().sub(point).setLength(setback)
    const a = towards((i + 5) % 6),
      b = towards((i + 1) % 6)
    const n = setback > 1 ? 7 : 3
    for (let j = 0; j <= n; j++) {
      const t = j / n
      curve.push(
        point
          .clone()
          .addScaledVector(a, (1 - t) ** 2)
          .addScaledVector(b, t * t)
      )
    }
  })
  return curve
}

function roof(k: Kit, site: Feature) {
  const ring = site.points.map(([x, z]) => new Vector2(x, z))
  const at = (i: number): [number, number, number] => [ring[i].x, floor, ring[i].y]
  for (const [a, b, c] of ShapeUtils.triangulateShape(ring, [])) k.tri(at(c), at(b), at(a), '#bfb19a')
  const outline = rim(site.points)
  const top = eaves + rise
  const p = (i: number, y: number): [number, number, number] => [outline[i].x, y, outline[i].y]
  for (const [a, b, c] of ShapeUtils.triangulateShape(outline, [])) {
    k.tri(p(a, eaves), p(b, eaves), p(c, eaves), '#a19281')
    k.tri(p(c, top), p(b, top), p(a, top), 'foliage:#7d905b')
  }
  for (let i = 0; i < outline.length; i++) {
    const j = (i + 1) % outline.length
    // The as-built fascia has vertical brickwork, including on the curved corner.
    sheet(k, [p(j, eaves), p(j, top - 0.095), p(i, top - 0.095), p(i, eaves)], 'stock:#958375')
    sheet(k, [p(i, top - 0.095), p(j, top - 0.095), p(j, top), p(i, top)], dark)
  }
}

function windowLine(
  k: Kit,
  site: Feature,
  face: Elevation,
  base: number,
  left: number,
  right: number,
  count: number,
  sill: number,
  door = -1
) {
  const { w } = face
  // A standalone block preview uses a flat floor at zero, even on a slope.
  if (k.scope === 'building') sill = Math.max(sill, 0.06)
  const width = right - left,
    pitch = width / count
  for (const [a, b] of [
    [-w / 2, left],
    [right, w / 2],
  ])
    k.box((a + b) / 2, (base + eaves) / 2, -0.12, b - a + 0.035, eaves - base, 0.24, brick)
  for (let i = 0; i <= count; i++) {
    const u = left + i * pitch
    if (i !== door + 1 || door < 0) {
      k.box(u, (sill + eaves) / 2, -0.016, 0.081, eaves - sill, 0.227, dark)
    }
    if (i === count) continue
    if (i === door) {
      const y = threshold(k, site, face, u + pitch)
      k.at(u + pitch, y, -0.122, 0, () => glazedEntrance(k, 2 * pitch + 0.019, eaves - y, dark, true, true))
      k.box(u + pitch, (base + y) / 2, -0.058, 2 * pitch, y - base, 0.121, brick)
      k.box(u + pitch, (floor + y) / 2, -0.139, 2 * pitch, floor - y + 0.027, 0.207, '#655949')
      k.box(u + pitch, floor + 0.009, -0.826, 2 * pitch, 0.017, 1.283, '#53504a')
    } else if (door < 0 || i !== door + 1) {
      const x = u + pitch / 2
      k.box(x, (base + sill) / 2, -0.152, pitch, sill - base, 0.397, brick)
      k.box(x, sill, -0.129, pitch, 0.089, 0.406, dark)
      k.box(x, (sill + eaves) / 2, -0.047, pitch - 0.011, eaves - sill, 0.013, 'plateGlass:#c2d5d0')
      k.box(x, 2.398, 0.061, pitch, 0.058, 0.055, dark)
      k.box(x, sill + 0.789, -0.035, 0.163, 0.014, 0.01, '#b6c0b3')
    }
  }
}

function back(k: Kit, site: Feature, face: Elevation, base: number) {
  // The contractor records a green wall, solar panels and a planted roof.
  // Their extent and the screened service side are estimated.
  const x = 5.98,
    y = threshold(k, site, face, x)
  k.box(x, y + 1.155, 0.033, 1.42, 2.368, 0.084, dark)
  k.box(x, y + 1.132, 0.091, 1.264, 2.253, 0.061, 'enamel:#605b4f')
  k.box(x - 0.464, y + 1.046, 0.153, 0.196, 0.032, 0.084, 'metal:#bbbcb4')
  k.box(x, 2.586, 0.068, 1.165, 0.409, 0.081, dark)
  for (let i = 0; i < 4; i++) k.box(x, 2.436 + i * 0.099, 0.117, 1.114, 0.032, 0.063, 'metal:#7d8079')
  k.box(-0.782, 1.61, 0.048, 8.07, 2.695, 0.127, dark)
  k.at(-4.778, 0.322, 0.094, 0, () => plantedWall(k, 0, 0, 7.981, 2.53, 84))
  for (const s of [-1, 1]) {
    const u = s * 7.863
    k.cyl(u, (base + eaves) / 2, 0.076, 0.062, 0.062, eaves - base, dark, 7)
  }
}

export default {
  id: 'w1454174560',
  name: 'Starbucks at Cambridge Retail Park',
  aliases: ['Starbucks Newmarket Road'],
  view: [1902.717, -638.842, 1913.845, -648.69, 2.13],
  eaves,
  roofRise: rise,
  mass(k, site) {
    roof(k, site)
    walls(k, site, eaves, (face, base, i) => {
      const w = face.w
      if (i === 5) {
        windowLine(k, site, face, base, -5.736, 4.838, 11, floor, 2)
        k.at(0, floor, 0, 0, () => coffeeLounge(k))
        // The brick stack and illuminated lettering are visible in the
        // October 2025 Railpen photograph of the completed garden frontage.
        k.box(-6.821, 4.772, -0.354, 1.362, 3.492, 1.057, brick)
        k.box(-6.821, 6.511, -0.354, 1.42, 0.118, 1.093, dark)
        k.cyl(-2.709, 3.754, overhang + 0.054, 0.424, 0.424, 0.081, '#146a50', 24, Math.PI / 2)
        k.sign(-2.709, 3.754, overhang + 0.101, 0.674, 0.676, '✦', 'transparent', '#f6f3e5', 0, {
          height: 0.893,
        })
        k.sign(0.485, 3.767, overhang + 0.026, 5.266, 0.797, 'STARBUCKS', 'transparent', '#fffef1', 0, {
          font: 'Arial,sans-serif',
          weight: 900,
          tracking: 0.062,
          height: 0.89,
          raised: true,
        })
        for (let j = 0; j < 2; j++)
          for (let col = 0; col < 5; col++) {
            const x = (col - 2) * 1.19
            k.box(x, 4.54, -5.58 - 2.15 * j, 1.15, 0.102, 1.88, dark, 0.088)
            k.box(x, 4.598, -5.58 - 2.15 * j, 1.075, 0.038, 1.792, 'glass:#253245', 0.088)
          }
      } else if (i === 0) windowLine(k, site, face, base, 0.26, w / 2 - 0.94, 4, floor)
      else if (i === 4) windowLine(k, site, face, base, -w / 2 + 0.76, w / 2 - 0.74, 3, 0.225)
      else {
        k.box(0, (base + eaves) / 2, -0.12, w + 0.041, eaves - base, 0.24, brick)
        if (i === 1) back(k, site, face, base)
        if (i === 2) k.box(0, 1.632, 0.06, 2.34, 1.8, 0.129, 'paintedStock:#9d968c')
        if (i === 3) k.cyl(-1.68, (base + eaves) / 2, 0.086, 0.071, 0.071, eaves - base, dark, 8)
      }
    })
    return true
  },
} satisfies BuildingDetail
