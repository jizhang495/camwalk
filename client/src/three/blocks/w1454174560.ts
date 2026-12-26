import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, walls } from '../regional/placeParts'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail, Elevation } from './types'

// The 2022 height sample predates this single-storey pavilion. The lower
// entrance follows the new garden walk, which falls towards the car park.
const eaves = 3.16
const rise = 1.24
const dark = 'metal:#393938'
const brick = 'brick:#bc6954'
const fin = 'enamel:#e0ded0'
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
  const outline = rim(site.points)
  const top = eaves + rise
  const p = (i: number, y: number): [number, number, number] => [outline[i].x, y, outline[i].y]
  for (const [a, b, c] of ShapeUtils.triangulateShape(outline, [])) {
    k.tri(p(a, eaves), p(b, eaves), p(c, eaves), '#a19281')
    k.tri(p(c, top), p(b, top), p(a, top), 'foliage:#7d905b')
  }
  for (let i = 0; i < outline.length; i++) {
    const j = (i + 1) % outline.length
    // Start the UV axis vertically for the narrow cream facing units.
    sheet(k, [p(j, eaves), p(j, top - 0.095), p(i, top - 0.095), p(i, eaves)], 'paintedStock:#f4e4c4')
    sheet(k, [p(i, top - 0.095), p(j, top - 0.095), p(j, top), p(i, top)], dark)
  }
}

// Low timber tables and the upholstered banquette behind the glass.
function seating(k: Kit, x: number, sill: number, w: number, i: number) {
  k.at(x, sill, 0, 0, () => {
    k.box(0, 0.51, -0.298, w - 0.032, 0.814, 0.142, i % 3 ? '#c79848' : '#b17d44')
    k.box(0, 0.399, -0.231, w - 0.041, 0.153, 0.244, '#cb974a')
    k.box(0, 0.308, -0.087, 0.068, 0.635, 0.064, dark)
    k.box(0, 0.671, -0.084, w * 0.674, 0.082, 0.204, '#c9a06d')
    if (i % 2 === 0) {
      k.cyl(0, (eaves - sill + 2.064) / 2, -0.19, 0.012, 0.012, eaves - sill - 2.064, dark, 6)
      k.cyl(0, 2.064, -0.19, 0.168, 0.168, 0.063, 'light:#f8d492', 10)
    }
  })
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
  k.box((left + right) / 2, (base + eaves) / 2, -0.464, width, eaves - base, 0.145, '#463e35')
  for (const [a, b] of [
    [-w / 2, left],
    [right, w / 2],
  ])
    k.box((a + b) / 2, (base + eaves) / 2, -0.12, b - a + 0.035, eaves - base, 0.24, brick)
  for (let i = 0; i <= count; i++) {
    const u = left + i * pitch
    if (i !== door + 1 || door < 0) {
      k.box(u, (sill + eaves) / 2, -0.083, 0.093, eaves - sill, 0.653, fin)
      k.box(u + 0.058, (sill + eaves) / 2, 0.048, 0.042, eaves - sill, 0.075, dark)
    }
    if (i === count) continue
    if (i === door) {
      const y = threshold(k, site, face, u + pitch)
      k.at(u + pitch, y, -0.122, 0, () => glazedEntrance(k, 2 * pitch - 0.114, eaves - y, dark, true))
      k.box(
        u + pitch,
        (y + 2.435 + eaves) / 2,
        0.003,
        2 * pitch - 0.11,
        eaves - y - 2.435,
        0.115,
        'glass:#4d5554'
      )
      k.box(u + pitch, y + 2.428, 0.049, 2 * pitch, 0.119, 0.121, dark)
    } else if (door < 0 || i !== door + 1) {
      const x = u + pitch / 2
      k.box(x, (base + sill) / 2, -0.152, pitch, sill - base, 0.397, brick)
      k.box(x, sill, -0.129, pitch, 0.089, 0.406, dark)
      seating(k, x, sill, pitch, i)
      k.box(x, (sill + eaves) / 2, 0.065, pitch - 0.066, eaves - sill, 0.013, 'plateGlass:#c2d5d0')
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
  for (let i = 0; i < 9; i++) {
    const tint = ['#596947', '#748053', '#526a4a', '#617845'][i % 4]
    k.box(-4.31 + i * 0.882, 1.605, 0.137, 0.88, 2.55, 0.142, 'foliage:' + tint)
  }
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
        windowLine(k, site, face, base, -6.39, 5.16, 9, 0.065, 1)
        k.sign(-1.52, 3.767, overhang + 0.026, 5.266, 0.797, 'STARBUCKS', 'transparent', '#14553d', 0, {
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
      } else if (i === 0) windowLine(k, site, face, base, 0.26, w / 2 - 0.94, 4, -0.438)
      else if (i === 4) windowLine(k, site, face, base, -w / 2 + 0.76, w / 2 - 0.74, 3, 0.225)
      else {
        k.box(0, (base + eaves) / 2, -0.12, w + 0.041, eaves - base, 0.24, brick)
        if (i === 1) back(k, site, face, base)
        if (i === 2) k.box(0, 1.632, 0.06, 2.34, 1.8, 0.129, 'paintedStock:#f3e7d0')
        if (i === 3) k.cyl(-1.68, (base + eaves) / 2, 0.086, 0.071, 0.071, eaves - base, dark, 8)
      }
    })
    return true
  },
} satisfies BuildingDetail
