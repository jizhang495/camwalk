import type { Kit } from '../kit'
import { plate, reveal, ribbon, type Pt } from '../regional/bodleyMasonry'
import { arc, strip } from '../regional/trumpingtonRowParts'
import { windowGlass } from '../wallPanel'
import { panel, sheet, stroke } from './botolphMasonry'

// Downing Street, looking back towards Pembroke Arch. Positions in metres
// east of the covered drive's jamb, inferred from Geograph 632924. The
// pavement rises 0.82–1.07 m above this building's foundation.
const face = 'portland:#e3e3da'
const dress = 'portland:#ede9db'
const base = 'portland:#cbcfcf'
const worn = 'portland:#a29f94'
const joint = '#494941'
const groundGlass = ['glass:#91a09c', 'glass:#899896', 'glass:#9da9a6', 'glass:#8a9b9e']
const iron = 'metal:#252927'
const rect = (l: number, r: number, b: number, t: number): Pt[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]

// Real openings through the dressed face. The district's solid backing
// wall sits at z = 0, immediately behind the glazing.
function opening(
  k: Kit,
  x: number,
  half: number,
  bottom: number,
  spring: number,
  rise: number,
  z: number,
  back = 0.025
) {
  const ring: Pt[] = rise
    ? [[x - half, bottom], ...arc(x, spring, half, rise, 0, rise > 0.2 ? 12 : 4), [x + half, bottom]]
    : rect(x - half, x + half, bottom, spring)
  reveal(k, ring, ring, z, z - back, worn, 0.52)
  return ring
}

function grille(k: Kit, x: number, z: number, arched: boolean) {
  const r = arched ? 0.94 : 0.36,
    rise = arched ? 0.81 : 0,
    spring = arched ? 1.39 : 2.04
  const hole = opening(k, x, r, 0.98, spring, rise, z)
  plate(k, hole, [], 0.025, 'matte:#16191c')
  if (arched) {
    const inside = arc(x, spring, r, rise, 0, 12),
      outside = arc(x, spring, r, rise, 0.36, 12)
    strip(k, inside, outside, z + 0.009, base)
    for (let i = 1; i <= 12; i++) {
      stroke(k, ...outside[i - 1], ...outside[i], z + 0.016, 0.019, joint)
      if (i < 12) stroke(k, ...inside[i], ...outside[i], z + 0.017, 0.026, joint)
    }
    k.box(x, 2.55, z + 0.024, 0.36, 0.72, 0.145, dress)
  } else {
    panel(k, x, 2.21, z + 0.009, 1.02, 0.33, base)
    for (const s of [-1, 1]) stroke(k, x + s * r, 2.04, x + s * 0.46, 2.37, z + 0.017, 0.026, joint)
  }
  // The bars bow out over the lower part of the light, especially
  // conspicuous against the dark reveal when viewed along the pavement.
  const count = arched ? 13 : 5
  for (let i = 0; i < count; i++) {
    const t = ((i + 0.5) * 2) / count - 1,
      u = x + t * r
    const top = spring + rise * Math.sqrt(1 - t * t)
    const path: Pt[] = [
      [0.97, z],
      [1.25, z + 0.073],
      [1.47, z - 0.028],
      [top, z - 0.055],
    ]
    for (let j = 1; j < path.length; j++) {
      const [a, b] = path[j - 1],
        [c, d] = path[j]
      sheet(k, [u - 0.021, a, b], [u + 0.021, a, b], [u + 0.021, c, d], [u - 0.021, c, d], 'metal:#69716f')
    }
  }
  return hole
}

function sash(k: Kit, x: number, z: number, sill: number, top: number, w: number, paired = false) {
  const rise = sill < 4 ? 0.12 : 0,
    h = top - sill,
    mid = (top + sill) / 2
  const depth = z - 0.136
  const ring = opening(k, x, w / 2, sill, top - rise, rise, z, depth)
  const seed = Math.round(x * 15 + sill)
  windowGlass(k, x, mid, depth, w, h, seed, sill < 4, rise ? groundGlass[seed % groundGlass.length] : undefined)
  for (const side of [-1, 1]) {
    panel(k, x + side * (w / 2 - 0.029), mid - rise / 2, depth + 0.035, 0.058, h - rise, iron)
    panel(k, x, mid + (side * h) / 4, depth + 0.028, w, 0.039, iron)
  }
  panel(k, x, mid, depth + 0.037, w, 0.071, iron)
  if (paired) {
    k.box(x, mid, z / 2, 0.113, h, z, dress)
    for (const s of [-1, 1]) panel(k, x + (s * w) / 4, mid, depth + 0.027, 0.028, h, iron)
  } else panel(k, x, mid, depth + 0.027, 0.024, h, iron)
  if (rise) {
    const curve = arc(x, top - rise, w / 2, rise, 0, 4)
    strip(k, arc(x, top - rise - 0.07, w / 2, rise, 0, 4), curve, depth + 0.042, iron)
    const lintel = arc(x, top - rise, w / 2, rise, 0.24, 4)
    strip(k, curve, lintel, z + 0.012, face)
    for (let i = 0; i < 4; i++) stroke(k, ...lintel[i], ...lintel[i + 1], z + 0.019, 0.023, joint)
    for (const i of [0, 4]) stroke(k, ...curve[i], ...lintel[i], z + 0.019, 0.02, joint)
  }
  k.box(x, sill - 0.054, (z + 0.117) / 2, w + 0.22, 0.108, z + 0.117, worn)
  return ring
}

// Four lights in a deep stone frame under a radial fan and a projecting
// segmental hood. The rolled ends of the brackets show in the street view.
function hood(k: Kit, x: number, z: number) {
  const sill = 7.79,
    rail = 9.52,
    top = 10.7,
    r = 1.99
  const ring = opening(k, x, r, sill, top, 0.86, z)
  plate(k, ring, [], 0.025, 'glass:#363c41')
  for (let i = 0; i < 4; i++) {
    const u = x + ((i - 1.5) * r) / 2
    windowGlass(k, u, (sill + top) / 2, 0.048, r / 2, top - sill, i + Math.floor(x), true)
    panel(k, u, (sill + top) / 2, 0.072, 0.033, top - sill, iron)
    panel(k, u, rail - 0.8, 0.078, r / 2, 0.041, iron)
  }
  for (let i = -2; i <= 2; i++)
    k.box(
      x + (i * r) / 2,
      (sill + top) / 2,
      z / 2 + 0.092,
      Math.abs(i) === 2 ? 0.21 : 0.124,
      top - sill,
      z + 0.11,
      dress
    )
  for (const y of [rail, top]) k.box(x, y, z / 2 + 0.085, 2 * r + 0.27, 0.145, z + 0.131, dress)
  const fan = arc(x, top, r, 0.86)
  for (const [u, v] of fan.slice(1, -1)) stroke(k, x, top, u, v, 0.102, 0.054, dress)
  ribbon(k, arc(x, top, r, 0.86, 0.104), 0.23, z - 0.035, z + 0.193, base)
  ribbon(k, arc(x, top, r, 0.86, 0.283), 0.14, z - 0.03, z + 0.383, dress)
  k.box(x, 11.72, z + 0.15, 0.36, 0.49, 0.35, face)
  k.box(x, sill - 0.105, z + 0.107, 4.69, 0.214, 0.676, dress)
  k.box(x, sill - 0.247, z + 0.105, 4.55, 0.08, 0.596, worn)
  for (const s of [-1, 1]) {
    k.box(x + s * 2.121, (sill + top) / 2, z + 0.113, 0.208, top - sill, 0.306, face)
    k.box(x + s * 2.121, top + 0.022, z + 0.144, 0.395, 0.178, 0.46, dress)
  }
  for (const dx of [-1.62, 0, 1.62]) {
    k.box(x + dx, 7.41, z + 0.08, 0.31, 0.46, 0.36, base)
    k.cyl(x + dx, 7.4, z + 0.217, 0.168, 0.168, 0.36, dress, 8, 0, 0, Math.PI / 2)
  }
  return ring
}

// Horizontal beds return to the edge of the grille or its arch stones.
// The short staggered vertical joints are much clearer near the pavement.
function course(
  k: Kit,
  l: number,
  r: number,
  y: number,
  z: number,
  breaks: number[],
  gap: number,
  height = 0,
  offset = 0
) {
  let a = l
  for (const b of [...breaks.map((x) => x - gap), r]) {
    if (b > a) {
      panel(k, (a + b) / 2, y, z, b - a, 0.03, joint)
      if (height) {
        for (let x = a + offset; x < b - 0.17; x += 0.89)
          panel(k, x, y - height / 2, z + 0.002, 0.027, height - 0.03, joint)
      }
    }
    a = b + 2 * gap
  }
}

export function zoologyFront(k: Kit, w: number, h: number) {
  k.at(-w / 2, 0, 0, 0, () => {
    // Retain the existing spacing at the eastern end beyond the photograph.
    const east = Array.from({ length: 7 }, (_, i) => ((14.5 + i) * w) / 21)
    const bays = [
      { l: 0, r: 5.68, xs: [2.03, 4.21], vents: [2.72], round: true },
      { l: 5.68, r: 13.56, xs: [7.48, 9.82, 12.16], vents: [7.48, 9.82, 12.16], hood: 9.82 },
      { l: 13.56, r: 25.17, xs: [15.25, 17.46, 19.67, 21.88, 24.09], vents: [16.54, 21.92], round: true },
      { l: 25.17, r: 31.72, xs: [26.19, 28.28, 30.37], vents: [26.19, 28.28, 30.37], hood: 28.28 },
      { l: 31.72, r: w, xs: east, vents: east.filter((_, i) => i % 2 === 0) },
    ]
    for (const { l, r, xs, vents, hood: centre, round } of bays) {
      const z = round ? 0.326 : 0.18,
        mid = (l + r) / 2
      const basement = vents.map((x) => grille(k, x, z + 0.041, !!round))
      plate(k, rect(l, r, 0, 2.98), basement, z + 0.041, base)
      const windows = xs.map((x) => sash(k, x, z, 3.84, 6.68, 0.98))
      if (centre) windows.push(hood(k, centre, z))
      else for (const x of xs) windows.push(sash(k, x, z, 8.02, 10.97, 1.07))
      for (const x of xs) windows.push(sash(k, x, z, 12.34, 14.18, 1.38, true))
      plate(k, rect(l, r, 2.98, h), windows, z, face)
      // Return the projected stone at the ends and above the cornice.
      sheet(k, [l, h, z], [r, h, z], [r, h, 0], [l, h, 0], dress)
      if (round || r === w) {
        for (const [low, high, d] of [
          [0, 2.98, z + 0.041],
          [2.98, h, z],
        ]) {
          if (round) sheet(k, [l, low, 0], [l, low, d], [l, high, d], [l, high, 0], base)
          sheet(k, [r, low, d], [r, low, 0], [r, high, 0], [r, high, d], base)
        }
      }
      const bed = z + 0.054
      course(k, l, r, 1.49, bed, vents, round ? 1.28 : 0.36, 0.51, 0.81)
      course(k, l, r, 2.04, bed, vents, round ? 1.06 : 0.36, 0.55, 0.38)
      course(k, l, r, 2.39, bed, round ? vents : [], round ? 0.65 : 0, 0.35, 0.85)
      course(k, l, r, 2.75, bed, round ? vents : [], 0.18, 0.36, 0.41)
      for (let i = 0; i < 9; i++) {
        const y = 3.29 + i * 0.45
        if (round && i > 0) continue
        course(k, l, r, y, z + 0.009, y > 3.84 && y < 6.8 ? xs : [], 0.49)
      }
      if (round) {
        k.box(mid, 2.955, 0.32, r - l, 0.095, 0.423, worn)
        k.box(mid, 3.075, 0.382, r - l, 0.148, 0.513, 'portland:#847f6e')
        k.box(mid, 3.18, 0.345, r - l, 0.071, 0.482, base)
      }
      for (const y of [7.22, h - 0.18, ...(centre ? [] : [11.43])])
        k.box(mid, y, z / 2 + 0.052, r - l, 0.17, z + 0.165, dress)
      if (!round) k.box(mid, 2.98, 0.112, r - l, 0.133, 0.227, face)
      if (l > 0) {
        for (let i = 0; 3.298 + i * 0.45 < h - 0.24; i++)
          k.box(l, 3.298 + i * 0.45, 0.204, 0.414, 0.428, 0.37, i % 3 === 0 ? base : face)
        k.box(l, 1.49, 0.166, 0.462, 2.98, 0.396, worn)
      }
    }
    for (const x of [5.21, 18.62, 20.89, 31.32, 40.64]) {
      const z = x < 25.17 ? 0.446 : 0.314
      k.cyl(x, (h + 3.04) / 2, z, 0.056, 0.056, h - 3.04, iron, 8)
      for (const y of [3.42, 8.05, 12.08]) k.box(x, y, z - 0.036, 0.143, 0.062, 0.211, iron)
    }
  })
}
