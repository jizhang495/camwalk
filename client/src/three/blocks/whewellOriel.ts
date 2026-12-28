import type { Kit } from '../kit'
import { masonry, opening, panel, sheet, stroke, type Point } from './botolphMasonry'
import { arch } from './sidneyCourts'

// N Chadwick, 21 June 2015. The two tiers share eight facets, with six
// exposed around the street corner. Local +x and +z point out of the walls.
// https://commons.wikimedia.org/?curid=132404207
const honey = 'portland:#d2bc9a',
  light = 'portland:#eee3c9',
  white = 'portland:#fff4db',
  shade = 'stone:#baac96',
  lead = 'metal:#a1bfd0',
  seam = 'metal:#889ba8',
  bars = 'metal:#484641'
const turn = Math.PI / 4,
  radius = 1.1,
  face = radius * Math.cos(turn / 2),
  half = radius * Math.sin(turn / 2)

// Carry the stone profile around each corner without making a new
// cylinder batch for every bevel. Heights and outer radii are in metres.
function moulding(k: Kit, profile: [number, number, string?][]) {
  const point = (angle: number, y: number, r: number): Point => [r * Math.sin(angle), y, r * Math.cos(angle)]
  for (let j = 1; j < profile.length; j++) {
    const [y, r] = profile[j - 1],
      [top, edge, tint = light] = profile[j]
    for (let i = 0; i < 8; i++) {
      const a = i * turn,
        b = a + turn
      const p = point(a, y, r),
        q = point(b, y, r),
        v = point(b, top, edge),
        u = point(a, top, edge)
      // Metres along the perimeter keep the stone from stretching around the sides.
      const left = i * 2 * half,
        right = left + 2 * half
      k.tri(p, q, v, tint, [
        [left, y],
        [right, y],
        [right, top],
      ])
      k.tri(p, v, u, tint, [
        [left, y],
        [right, top],
        [left, top],
      ])
    }
  }
}

// A pair of pierced quatrefoils sits between the cornice and the lead cap.
// Each opening has a real inner return in front of the darker roof core.
function piercedStone(k: Kit, x: number) {
  const point = (i: number, outer: boolean, z: number): Point => {
    const t = (i * Math.PI) / 8,
      u = Math.cos(t),
      v = Math.sin(t)
    const r = outer ? half / (2 * Math.max(Math.abs(u), Math.abs(v))) : 0.143 + 0.026 * Math.cos(t * 4)
    return [x + r * u, 11.263 + r * v, z]
  }
  for (let i = 0; i < 16; i++) {
    const a = point(i, false, 0),
      b = point(i + 1, false, 0)
    sheet(k, a, point(i, true, 0), point(i + 1, true, 0), b, light)
    sheet(k, b, a, point(i, false, -0.101), point(i + 1, false, -0.101), shade)
  }
}

// The street photograph shows repeated pointed shadows in the pale
// lower glazing. Suggest the leading without an image of the room.
function lowerGlass(k: Kit, w: number) {
  const line = '#77898d'
  for (const y of [5.568, 5.962, 6.397, 6.877]) {
    for (const s of [-1, 1]) {
      stroke(k, s * 0.035, y - 0.025, s * 0.126, y - 0.109, -0.134, 0.024, line)
      stroke(k, s * 0.126, y - 0.109, s * 0.145, y - 0.23, -0.134, 0.019, line)
      stroke(k, (s * w) / 2, y - 0.035, s * 0.126, y - 0.109, -0.134, 0.021, line)
    }
    panel(k, 0, y - 0.031, -0.132, 0.065, 0.049, line)
  }
}

function lightFace(k: Kit, high: boolean) {
  const bottom = high ? 8.464 : 4.141,
    top = high ? 10.868 : 7.657,
    sill = high ? 8.674 : 5.158,
    spring = high ? 10.059 : 7.066,
    head = spring + 0.426,
    w = high ? 0.392 : 0.441,
    tint = high ? light : honey
  const hole = opening(0, w, sill, head, 0.144)
  masonry(k, 2 * half, bottom, top, tint, [hole], tint)
  panel(
    k,
    0,
    (sill + head) / 2,
    -hole.depth,
    w,
    head - sill,
    high ? 'glass:#445265' : 'glass:#e2f3fa',
    1,
    high ? 0.64 : 0.79
  )
  // Splayed pale sill sloping forward from the back of the rebate.
  const l = w / 2,
    r = l + 0.075
  sheet(k, [-r, sill, 0.032], [r, sill, 0.032], [l, sill + 0.094, -0.14], [-l, sill + 0.094, -0.14], white)
  sheet(k, [-r, sill - 0.037, 0.006], [r, sill - 0.037, 0.006], [r, sill, 0.032], [-r, sill, 0.032], light)
  arch(k, 0, w / 2, spring, 0.307, head, 0, -hole.depth, tint, high ? white : light, 'pointed')
  for (const y of high ? [9.118, 9.564] : [5.568, 5.962, 6.877]) panel(k, 0, y, -0.133, w, 0.018, bars)
  if (!high) {
    lowerGlass(k, w)
    k.box(0, 6.419, -0.055, w + 0.04, 0.093, 0.195, honey)
    k.box(0, 6.471, -0.038, w + 0.055, 0.027, 0.224, light)
  }
  for (const s of [-1, 1]) {
    // Small cusps inside the pointed head. The second tier has a projecting
    // ogee hood which meets the shaft on each arris.
    const jamb: Point = [s * w * 0.5, spring - 0.05, -0.057]
    const tip: Point = [s * w * 0.25, spring + 0.078, -0.057]
    const crown: Point = [s * w * 0.49, spring + 0.098, -0.057]
    k.tri(jamb, s < 0 ? tip : crown, s < 0 ? crown : tip, tint)
    k.box(
      s * (l + 0.015),
      (sill + spring) / 2,
      0.008,
      0.031,
      spring - sill,
      0.033,
      high ? light : 'portland:#c6ae90'
    )
    if (!high) continue
    k.rod(s * half, 10.044, 0.04, s * 0.31, 10.317, 0.04, 0.05, white, 6)
    k.rod(s * 0.31, 10.317, 0.04, s * 0.083, 10.519, 0.04, 0.05, white, 6)
    k.rod(s * 0.083, 10.519, 0.04, 0, 10.721, 0.04, 0.05, white, 6)
    piercedStone(k, (s * half) / 2)
  }
  if (high) {
    for (const x of [-half, 0]) k.box(x, 11.263, 0.015, 0.043, half, 0.055, light)
    for (const y of [11.077, 11.45]) k.box(0, y, 0.023, 2 * half + 0.015, 0.06, 0.072, light)
  }
}

function spire(k: Kit) {
  const start = 11.741,
    top = 15.693,
    edge = 1.231
  k.cyl(0, (start + top) / 2, 0, 0.043, edge, top - start, lead, 8)
  for (let i = 0; i < 8; i++) {
    const s = Math.sin(i * turn),
      c = Math.cos(i * turn)
    k.rod(edge * s, start, edge * c, 0.043 * s, top, 0.043 * c, 0.013, seam, 6)
  }
  for (const t of [0.24, 0.48, 0.72]) {
    const r = edge + (0.043 - edge) * t + 0.009
    k.cyl(0, start + (top - start) * t, 0, r, r, 0.012, seam, 8)
  }
  k.rod(0, top - 0.04, 0, 0, 17.408, 0, 0.028, bars, 6)
  k.ball(0, 16.024, 0, 0.103, 0.112, 0.103, bars)
  k.at(0, 16.711, 0, 0.48, () => {
    for (const s of [-1, 1])
      for (const v of [-1, 1]) {
        k.rod(0, 0, 0, s * 0.212, v * 0.155, 0, 0.018, bars, 6)
        k.rod(s * 0.212, v * 0.155, 0, s * 0.119, v * 0.235, 0, 0.018, bars, 6)
        k.rod(s * 0.119, v * 0.235, 0, 0, 0, 0, 0.018, bars, 6)
      }
  })
}

export function whewellOriel(k: Kit) {
  // The support stands slightly proud of both wall faces. Splay its foot
  // into the plinth and return the drip over the top of the buttress.
  k.box(-0.14, 1.43, -0.054, 0.678, 2.946, 0.676, honey)
  k.box(-0.14, 0.299, -0.054, 0.759, 0.689, 0.759, 'stone:#d3c9b6')
  function splay(a: Point, base: number, b: Point, top: number, tint: string) {
    const ring = ([x, y, z]: Point, d: number): Point[] => [
      [x - d, y, z],
      [x, y, z],
      [x, y, z - d],
      [x - d, y, z - d],
    ]
    const low = ring(a, base),
      high = ring(b, top)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      sheet(k, low[i], low[j], high[j], high[i], tint)
    }
  }
  splay([0.239, 0.64, 0.325], 0.757, [0.198, 0.913, 0.283], 0.674, light)
  k.box(-0.14, 2.886, -0.054, 0.78, 0.127, 0.78, light)
  splay([0.249, 2.947, 0.335], 0.777, [0.139, 3.328, 0.268], 0.284, honey)
  k.cyl(0, 3.344, 0, 0.497, 0.497, 0.099, shade, 8)
  moulding(k, [
    [3.386, 0.497],
    [3.442, 0.578, honey],
    [3.512, 0.578, shade],
    [3.603, 0.721, honey],
    [3.681, 0.721, shade],
    [3.948, 1.062, honey],
    [4.013, 1.143, shade],
    [4.092, 1.143, honey],
    [4.141, radius],
  ])
  moulding(k, [
    [7.657, radius],
    [7.781, 1.189, shade],
    [7.826, 1.189, seam],
    [7.885, radius, honey],
    [8.281, radius, honey],
    [8.342, 1.166],
    [8.421, 1.166],
    [8.464, radius, white],
  ])
  moulding(k, [
    [10.868, radius],
    [10.953, 1.157, shade],
    [11.019, 1.157],
    [11.263 - half / 2, radius],
  ])
  k.cyl(0, 11.259, 0, 0.874, 0.874, 0.467, bars, 8)
  moulding(k, [
    [11.263 + half / 2, radius],
    [11.54, 1.153, shade],
    [11.612, 1.153, bars],
    [11.674, 1.237, seam],
    [11.744, 1.237, bars],
  ])
  for (let i = -2; i < 4; i++) {
    const yaw = (i + 0.5) * turn
    k.at(face * Math.sin(yaw), 0, face * Math.cos(yaw), yaw, () => {
      lightFace(k, false)
      lightFace(k, true)
    })
  }
  for (let i = -2; i <= 4; i++) {
    const x = radius * Math.sin(i * turn),
      z = radius * Math.cos(i * turn)
    k.cyl(x, 9.305, z, 0.068, 0.068, 1.68, light, 8)
    for (const y of [8.558, 9.953, 10.067]) {
      k.cyl(x, y, z, 0.102, 0.102, 0.071, y === 9.953 ? shade : white, 8)
    }
  }
  spire(k)
}
