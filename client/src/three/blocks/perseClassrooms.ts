import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { onFacet } from '../regional/homeFronts'
import { sheet as slope, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D06 B784-01. Two linked Sheppard Robson teaching wings.
// https://www.afpconsult.co.uk/2014/03/the-perse-upper-school-cambridge/
// https://democracy.cambridge.gov.uk/Data/Planning/20060426/Agenda/Item%204.4%20-%20060175FUL%20Perse%20Upper%20School%2C%20Hills%20Road.pdf
const zinc = 'metal:#474648'
const folded = 'metal:#363639'
const steel = 'metal:#545e65'
const wall = coat('render:#e5e1d6')
const roof = 'metal:#999a9d'

// Read the long elevations as pairs of narrow lights. The alternating
// fins stand in front of the continuous louvre blades.
function glazing(k: Kit, x: number, w: number, n: number, low: number, top: number, side: number) {
  const step = w / n,
    sill = low + 0.68,
    head = top - 0.875
  sheet(k, x, x + w, low, top, 0, 'metal:#343a3c')
  for (let j = 0; j < 9; j++)
    sheet(k, x, x + w, low + 0.031 + j * 0.071, low + 0.072 + j * 0.071, 0.043, 'metal:#85847f')
  for (let i = 0; i < n; i++) {
    const a = x + step * i,
      b = a + step
    const shade = (i + side) % 5 === 2 ? 'glass:#627989' : 'streetWindow:#8395a0'
    sheet(k, a, b, sill, head, 0.016, shade)
    // A handful of hopper windows tilted out about their top rail.
    if ((3 * i + side) % 13 === 1) {
      const pivot = top - 0.416
      k.box(a + step / 2, pivot, 0.124, step - 0.047, 0.811, 0.053, 'glass:#8599a5', -0.225)
      k.box(a + step / 2, head + 0.047, 0.214, step - 0.042, 0.058, 0.068, steel)
    } else sheet(k, a, b, head + 0.043, top, 0.019, shade)
  }
  for (const h of [sill, head, top]) k.box(x + w / 2, h, 0.053, w, 0.063, 0.079, steel)
  for (let i = 0; i <= n; i++) {
    const main = i % 2 === 0
    k.box(x + step * i, (low + top) / 2, 0.068, main ? 0.132 : 0.069, top - low, main ? 0.178 : 0.096, steel)
  }
}

function lobby(k: Kit, x: number) {
  k.box(x, 1.254, 0.036, 3.816, 2.556, 0.11, folded)
  for (let j = 0; j < 4; j++) {
    const m = x + (j - 1.5) * 0.923
    sheet(k, m - 0.42, m + 0.42, 0.09, 2.092, 0.112, 'glass:#50616b')
    sheet(k, m - 0.42, m + 0.42, 2.163, 2.466, 0.112, 'glass:#8595a0')
  }
  for (const d of [-1, 1]) k.box(x + d * 0.115, 1.185, 0.171, 0.034, 0.715, 0.068, 'metal:#969b9b')
}

// Keep the entrances opposite w1513974242, w1513974243 and
// w1513929115. No piers in the footway under the projecting floor.
function lower(k: Kit, w: number, north: boolean, court: boolean) {
  panel(k, 0, w, -0.38, 2.52, 0, wall)
  const doors = court ? (north ? [11.48, 41.78] : [4.46]) : []
  for (const x of doors) lobby(k, x)
  const count = north ? 10 : 8
  const step = w / count
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * step
    let l = x - step * 0.418,
      r = x + step * 0.418
    for (const center of doors) {
      if (x < center) r = Math.min(r, center - 2.32)
      else l = Math.max(l, center + 2.32)
    }
    if (r - l < 1.43) continue
    const m = (l + r) / 2,
      sill = court ? 0.387 : 0.721
    k.box(m, (2.39 + sill) / 2, 0.019, r - l, 2.39 - sill, 0.071, steel)
    for (const d of [-1, 1]) {
      const offset = d * (r - l) * 0.25,
        half = (r - l) * 0.25 - 0.082
      sheet(k, m + offset - half, m + offset + half, sill + 0.074, 2.309, 0.061, 'streetWindow:#708086')
    }
    k.box(m, 1.997, 0.098, r - l, 0.064, 0.083, steel)
  }
  if (court) {
    const width = north ? w : 9.4
    k.box(width / 2, 2.753, 0.56, width, 0.237, 1.331, folded)
    k.box(width / 2, 2.618, 0.515, width, 0.054, 1.274, 'render:#deded2')
    for (const x of doors) k.cyl(x, 2.556, 0.725, 0.264, 0.264, 0.077, '#eee4ce', 8)
  }
}

function seams(k: Kit, w: number, base: number, top: number) {
  const n = Math.round(w / 0.538),
    h = top - base
  sheet(k, 0, w, base, top, 0.027, zinc)
  for (let i = 1; i < n; i++) {
    const x = (w * i) / n
    sheet(k, x - 0.015, x + 0.015, base, top, 0.044, folded)
    if (h > 4) {
      const y = base + h * 0.55 - (i % 3) * 0.192
      sheet(k, x - w / n, x, y, y + 0.021, 0.046, folded)
    }
  }
}

function elevations(k: Kit, p: Vec2[], eaves: number, north: boolean) {
  for (const [i, a] of p.entries()) {
    onFacet(k, a, p[(i + 1) % p.length], (w) => {
      if (i % 2 === 0) {
        panel(k, 0, w, -0.39, 2.532, 0, wall)
        seams(k, w, 2.513, eaves)
        return
      }
      lower(k, w, north, i === 3)
      const foot = 3.269,
        top = eaves - 0.695
      seams(k, w, 2.489, foot)
      seams(k, w, top, eaves)
      for (const x of [0, w - 1]) k.box(x + 0.5, (foot + top) / 2, 0.044, 1, top - foot, 0.218, zinc)
      const n = north ? 40 : 30
      k.at(0, 0, 0.062, 0, () => {
        if (north) {
          glazing(k, 1, w - 2, n, foot, 6.451, i)
          glazing(k, 1, w - 2, n, 6.451, top, 0)
        } else glazing(k, 1, w - 2, n, foot, top, i)
      })
    })
  }
}

// The first-floor link proposed in 2006 crosses w1513929110.
// The surface rises towards the eastern side. Nothing sits below
// the soffit in the connecting walk.
function bridge(k: Kit, p: Vec2[]) {
  onFacet(k, p[1], p[2], () => {
    const w = 5.28,
      x = -2.09
    k.box(x, 3.592, -8.354, w, 0.585, 8.428, folded)
    k.box(x, 5.162, -8.354, w, 2.662, 8.295, 'streetWindow:#697e88')
    k.box(x, 6.621, -8.354, w, 0.426, 8.495, zinc)
    k.box(x, 8.382, -6.786, w, 3.235, 5.283, 'metal:#585b60')
    k.box(x, 10.197, -6.786, w, 0.473, 5.442, folded)
    for (const v of [4.16, 12.531]) {
      for (let i = -2; i <= 2; i++) k.box(x + i * 0.96, 5.13, -v, 0.082, 2.649, 0.139, steel)
    }
  })
}

// Sections are measured from the east. The long roof is shallow,
// with a raised strip over the centre of the North Block.
function cover(k: Kit, p: Vec2[], eaves: number, north: boolean) {
  const point = (i: number, t: number, h: number): P3 => {
    const [x, z] = p[1 + i],
      [u, v] = p[i ? 3 : 0]
    return [x + (u - x) * t, h, z + (v - z) * t]
  }
  const profile = north
    ? [
        [0, eaves],
        [0.373, 11.336],
        [0.4, 13.057],
        [0.65, 13.182],
        [0.695, 11.41],
        [1, eaves],
      ]
    : [
        [0, eaves],
        [0.406, 11.68],
        [0.451, 12.91],
        [0.574, 12.87],
        [0.62, 11.596],
        [1, eaves],
      ]
  for (let i = 1; i < profile.length; i++) {
    const [start, h] = profile[i - 1],
      [end, y] = profile[i]
    const a = point(0, start, h),
      b = point(1, start, h),
      c = point(1, end, y),
      d = point(0, end, y)
    const raised = Math.min(h, y) > 11 && Math.abs(h - y) > 1
    slope(k, [a, b, c, d], raised ? 'glass:#64747e' : roof)
    const count = raised ? (north ? 40 : 30) : north ? 20 : 15
    if (i !== 3) {
      const mix = (l: P3, r: P3, t: number): P3 => [
        l[0] + (r[0] - l[0]) * t,
        l[1] + 0.023,
        l[2] + (r[2] - l[2]) * t,
      ]
      for (let j = 1; j < count; j++) {
        const t = j / count,
          half = raised ? 0.0012 : 0.00043
        slope(k, [mix(a, b, t - half), mix(a, b, t + half), mix(d, c, t + half), mix(d, c, t - half)], steel)
      }
    }
    for (const s of [0, 1]) {
      const l = point(s, start, eaves - 0.057),
        r = point(s, end, eaves - 0.057)
      slope(k, s ? [l, r, c, b] : [r, l, a, d], zinc)
    }
  }
}

export function classroom(
  north: boolean
): Pick<BuildingDetail, 'mass' | 'roof' | 'wall' | 'eaves' | 'roofRise'> {
  const eaves = north ? 10.763 : 8.13
  return {
    eaves,
    roofRise: (north ? 13.182 : 12.91) - eaves,
    wall: wall.tint,
    roof,
    mass(k, b) {
      elevations(k, b.points, eaves, north)
      cover(k, b.points, eaves, north)
      if (north) bridge(k, b.points)
      return true
    },
  }
}
