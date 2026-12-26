import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, ashlar, iron, paint, panes, quad, reveal, sides, slate } from './oldPress'

// Henry Dawson's three-gabled addition. Drawing and street photographs in
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=37
// Roof valleys, dressings and ball finials in the 2025 repair photographs.
// https://brownandralph.co.uk/projects/mill-lane-cambridge
const brick = 'brick:#be7861'
const rubbed = 'brick:#965744'
const coping = 'portland:#c1b49b'
const eaves = 11.98

function trefoil(k: Kit, x: number, y: number, r: number) {
  // Three pierced lobes and the dark eye at the centre of the plate.
  for (let i = 0; i < 3; i++) {
    const angle = (2 * i * Math.PI) / 3
    k.cyl(
      x + Math.sin(angle) * r * 0.73,
      y + Math.cos(angle) * r * 0.73,
      0.153,
      r,
      r,
      0.034,
      reveal,
      8,
      Math.PI / 2
    )
  }
}

function plate(k: Kit, x: number, base: number, rise: number) {
  // The pointed ground-floor heads are considerably taller than the
  // flattened arches above them.
  const point = (t: number, outer: number, z: number): [number, number, number] => [
    x + t * (1.21 + outer),
    base + (rise + outer) * Math.sqrt((1 - Math.abs(t)) * (1 + 0.42 * Math.abs(t))),
    z,
  ]
  for (let i = 0; i < 14; i++) {
    const a = i / 7 - 1,
      b = (i + 1) / 7 - 1
    k.tri([x, base, 0.12], point(b, 0, 0.12), point(a, 0, 0.12), aged)
    quad(
      k,
      point(a, 0, 0.18),
      point(b, 0, 0.18),
      point(b, 0.21, 0.18),
      point(a, 0.21, 0.18),
      i % 3 ? rubbed : brick
    )
    quad(k, point(a, 0, 0.117), point(b, 0, 0.117), point(b, 0, 0.18), point(a, 0, 0.18), reveal)
  }
  trefoil(k, x, base + rise * 0.6, rise * 0.135)
  for (const s of sides) {
    const u = x + s * 0.585
    trefoil(k, u, base + rise * 0.29, rise * 0.098)
    k.box(u, base + 0.012, 0.073, 1.14, 0.097, 0.149, ashlar)
  }
}

function pair(k: Kit, x: number, sill: number, h: number, rise: number) {
  const y = sill + h / 2
  k.box(x, sill - 0.08, 0.065, 2.58, 0.165, 0.248, ashlar)
  for (const s of sides) {
    panes(k, x + s * 0.592, y, 1.021, h, 2, 4, paint, s === 1 ? 'glass:#627283' : 'glass:#515c68')
    k.box(x + s * 1.165, y, 0.072, 0.138, h, 0.149, aged)
    k.box(x + s * 1.229, sill + h - 0.061, 0.09, 0.258, 0.153, 0.193, ashlar)
  }
  k.box(x, y, 0.061, 0.161, h, 0.192, ashlar)
  k.box(x, y + 0.23, 0.065, 2.41, 0.137, 0.2, aged)
  plate(k, x, sill + h, rise)
}

// The three pointed lights above the transom are visible from inside
// the 2024 project. The high centre light extends into the gable.
function lightHead(k: Kit, x: number, y: number) {
  const point = (i: number, r: number, z: number): [number, number, number] => [
    x + i * r,
    y + r * 1.13 * Math.sqrt((1 - Math.abs(i)) * (1 + 0.3 * Math.abs(i))),
    z,
  ]
  for (let i = 0; i < 8; i++) {
    const a = i / 4 - 1,
      b = (i + 1) / 4 - 1
    k.tri([x, y, 0.087], point(b, 0.347, 0.087), point(a, 0.347, 0.087), 'glass:#7a8693')
    quad(
      k,
      point(a, 0.347, 0.132),
      point(b, 0.347, 0.132),
      point(b, 0.473, 0.132),
      point(a, 0.473, 0.132),
      ashlar
    )
  }
  k.box(x, y + 0.172, 0.1, 0.028, 0.344, 0.028, paint)
}

function gable(k: Kit, x: number, pitch: number) {
  const half = pitch / 2
  const peak = 14.03
  // The three short slate roofs run back from Silver Street to the
  // lower, nearly level centre of the block. The party walls diverge.
  const ridge: [number, number, number] = [x, peak - 0.056, -0.165]
  const rear: [number, number, number] = [x - 0.58, peak - 0.42, -9.4]
  k.tri([x - half, eaves - 0.015, 0], [x + half, eaves - 0.015, 0], [x, peak, 0], brick)
  for (const s of sides) {
    const corner: [number, number, number] = [x + s * half, eaves, -0.16]
    const back: [number, number, number] = [x + s * half - 0.58, eaves, -9.4]
    // Measure along the skew eave and up the rake, allowing for the
    // fall of the ridge. Both triangles share the same diagonal UVs.
    const dx = back[0] - corner[0],
      dz = back[2] - corner[2]
    const length = Math.hypot(dx, dz)
    const ridgeUV = (p: [number, number, number]): [number, number] => {
      const u = p[0] - corner[0],
        v = p[2] - corner[2]
      return [(s * (u * dx + v * dz)) / length, Math.hypot((u * dz - v * dx) / length, p[1] - eaves)]
    }
    const frontUV = ridgeUV(ridge),
      rearUV = ridgeUV(rear)
    const backUV: [number, number] = [s * length, 0]
    if (s > 0) {
      k.tri(ridge, corner, back, slate, [frontUV, [0, 0], backUV])
      k.tri(ridge, back, rear, slate, [frontUV, backUV, rearUV])
    } else {
      k.tri(corner, ridge, rear, slate, [[0, 0], frontUV, rearUV])
      k.tri(corner, rear, back, slate, [[0, 0], rearUV, backUV])
    }
    k.box(
      x + (s * half) / 2,
      (eaves + peak) / 2,
      -0.056,
      Math.hypot(half, peak - eaves) + 0.061,
      0.168,
      0.412,
      coping,
      0,
      0,
      -s * Math.atan2(peak - eaves, half)
    )
    if (s > 0) k.box(x + half - 0.29, eaves + 0.044, -4.74, 0.17, 0.088, 9.42, iron, 0, 0.062)
  }
  k.tri([x + half - 0.58, eaves, -9.4], [x - half - 0.58, eaves, -9.4], rear, brick)
  k.cyl(x, peak + 0.06, -0.06, 0.065, 0.125, 0.32, coping, 8)
  k.cyl(x, peak + 0.27, -0.06, 0.1, 0.121, 0.155, ashlar, 8)
  const sill = 8.48
  for (const i of [-1, 0, 1]) {
    const u = x + i * 0.822,
      h = i === 0 ? 3.843 : 2.956
    panes(k, u, sill + h / 2, 0.701, h, 2, i === 0 ? 6 : 4, paint, 'glass:#667485')
    lightHead(k, u, sill + h - 0.021)
    for (const s of sides) {
      if (i === 0 || s === i) k.box(u + s * 0.412, sill + h / 2, 0.037, 0.127, h + 0.049, 0.209, aged)
    }
  }
  k.box(x, sill + 1.465, 0.067, 2.564, 0.128, 0.208, ashlar)
  k.box(x, sill + 2.873, 0.063, 0.903, 0.104, 0.2, ashlar)
}

export default {
  id: 'w136330920',
  name: 'Dawson’s Gothic printing works on Silver Street',
  view: [-28.52, 185.98, -26.19, 193.455, 6.54],
  wall: brick,
  roof: slate,
  roofRise: 0,
  eaves,
  facade(k, { w, z }) {
    if (z > 195) return true
    const pitch = w / 3
    k.box(0, 0.124, 0.019, w, 1.345, 0.121, aged)
    for (const y of [0.78, 4.944, 8.32]) k.box(0, y, 0.047, w, 0.146, 0.203, coping)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * pitch
      const u = i === 0 ? x + 0.154 : i === 3 ? x - 0.154 : x
      k.box(u, 5.94, 0.056, 0.413, 12.212, 0.279, rubbed)
      k.box(u, 2.33, 0.133, 0.449, 4.54, 0.196, brick)
      for (const y of [0.72, 4.7, 8.215, 11.948]) {
        k.box(u, y, 0.09, 0.551, 0.168, 0.311, ashlar)
        k.box(u, y + 0.14, 0.105, 0.465, 0.126, 0.275, aged, -0.396)
      }
      if (i < 3) {
        const centre = x + pitch / 2
        pair(k, centre, 0.951, 2.463, 1.109)
        pair(k, centre, 5.153, 2.108, 0.625)
        gable(k, centre, pitch)
      }
    }
    return true
  },
} satisfies BuildingDetail
