import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { quad } from '../regional/churchillGlass'
import { lights } from '../regional/churchillCollegeParts'
import { band, lining, pierced, type Hole } from '../regional/libraryParts'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail, Elevation } from './types'

// Henning Larsen's Møller Centre, 1992, including the later additions in
// the mapped footprint. The octagon sits off the long elevation, connected
// by two glazed links round a triangular light well. Sources and estimates
// in tools/buildings/sites/r1999560.json. EA heights 9.7 / 13.4 m exclude
// the tip of the slender pyramid in this reconstruction.
const top = 9.7,
  stone = 'portland:#e4dfd1',
  brick = 'stock:#b59d80',
  frame = 'metal:#e2e4de',
  glass = 'glass:#38525d',
  zinc = 'metal:#566268'

// Full-height masonry reveals round each group of lights, with the
// two thin rails inside the reveal. Keep the bedroom ranges repetitive.
function rooms(k: Kit, w: number, base: number, count: number, seed: number) {
  const pitch = w / count,
    half = w / 2,
    holes: Hole[] = []
  for (let j = 0; j < 3; j++) {
    const sill = 0.68 + j * 3.12,
      head = sill + 1.89
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * pitch - half,
        r = Math.min(1.04, 0.33 * pitch)
      const hole: Hole = [x - r, x + r, sill, head]
      holes.push(hole)
      lining(k, hole, 0, -0.12, brick)
      quad(k, x - r, x + r, sill, head, -0.12, glass)
      if ((i * 3 + j * 5 + seed) % 7 < 2)
        quad(k, x - r, x + r, sill + (i % 3) * 0.56, head, -0.11, 'matte:#aaa99e')
      for (const u of [-r + 0.035, -r * 0.33, r - 0.035])
        quad(k, x + u - 0.035, x + u + 0.035, sill, head, -0.065, frame)
      for (const y of [sill + 0.034, head - 0.42, head - 0.034])
        quad(k, x - r, x + r, y - 0.034, y + 0.034, -0.052, frame)
      band(k, x - r - 0.07, x + r + 0.07, sill - 0.085, sill + 0.008, 0.073, stone)
    }
    band(k, -half, half, head + 0.23, head + 0.41, 0.036, stone)
  }
  pierced(k, [-half, half], [base, top], holes, brick)
}

// The top storey of the octagon is a terrace. A narrow handrail crosses
// each open bay and the facets of the glass roof rise independently inside.
function terrace(k: Kit, site: Feature) {
  const ring = [...site.points.slice(2, 9), site.holes![0][3]]
  walls(
    k,
    site,
    13.4,
    ({ w }) => {
      const half = w / 2
      k.box(0, 13.04, 0, w + 0.14, 0.72, 0.43, stone)
      for (const x of [-half + 0.24, half - 0.24]) k.box(x, 11.19, 0, 0.49, 2.98, 0.44, stone)
      for (const y of [9.97, 10.37, 10.76]) k.box(0, y, 0, w - 0.88, 0.05, 0.053, frame)
      const n = Math.ceil(w / 0.7)
      for (let i = 1; i < n; i++) k.box((i / n - 0.5) * w, 10.23, -0.023, 0.04, 1.08, 0.04, frame)
    },
    ring
  )
  const centre: Vec2 = [-1278.4, -1124.55],
    tip: P3 = [centre[0], 17.6, centre[1]]
  const point = (i: number, t: number): P3 => {
    const [x, z] = ring[i % 8],
      factor = 0.77 * (1 - t)
    return [
      centre[0] + factor * (x - centre[0]),
      top + t * (tip[1] - top),
      centre[1] + factor * (z - centre[1]),
    ]
  }
  for (let i = 0; i < 8; i++) {
    const a = point(i, 0),
      b = point(i + 1, 0)
    sheet(k, [a, b, tip], i % 2 ? glass : 'glass:#506b74')
    k.rod(...a, ...tip, 0.056, frame, 6)
    for (const t of [0.24, 0.48, 0.72]) k.rod(...point(i, t), ...point(i + 1, t), 0.035, frame, 5)
  }
  k.rod(...tip, centre[0], 18.9, centre[1], 0.046, frame, 6)
}

function tower(k: Kit, w: number, base: number) {
  const half = w / 2
  quad(k, -half, half, base, 0.17, 0, stone)
  for (let j = 0; j < 3; j++) {
    const y = j * 3.21,
      l = -half + 0.48,
      r = half - 0.48
    for (const x of [l - 0.24, r + 0.24]) k.box(x, y + 1.61, -0.08, 0.48, 3.22, 0.33, stone)
    lights(k, l, r, y + 0.17, y + 2.81, { pitch: 1.08, z: -0.14, glass, frame })
    k.box(0, y + 2, -0.08, w - 0.96, 0.075, 0.14, frame)
    band(k, -half, half, y + 2.81, y + 3.38, 0.082, stone)
  }
}

function glazing(k: Kit, site: Feature, face: Elevation, base: number, entry: boolean, head = top) {
  const half = face.w / 2
  const bottom = entry ? threshold(k, site, face, 0) : 0.18
  quad(k, -half, half, base, bottom, 0, stone)
  const levels = head === top ? 3 : 1
  for (let i = 0; i < levels; i++) {
    const y = (i * head) / levels,
      Y = ((i + 1) * head) / levels
    if (entry && !i) {
      k.at(0, bottom, -0.23, 0, () => glazedEntrance(k, face.w - 0.02, 2.46 - bottom, zinc, true))
      lining(k, [-half, half, bottom, 2.46], 0, -0.23, zinc)
      lights(k, -half, half, 2.46, Y - 0.21, { frame, glass })
      k.box(0, 2.68, 0.93, face.w + 0.31, 0.16, 2.04, zinc)
    } else lights(k, -half, half, i ? y : bottom, Y - 0.21, { pitch: 1.2, frame, glass })
    band(k, -half, half, Y - 0.21, Y, 0.054, stone)
  }
}

function cover(k: Kit, loops: Vec2[][], y: number) {
  const rings = loops.map((r) => r.map(([x, z]) => new Vector2(x, z)))
  const corners = loops.flat().map(([x, z]): P3 => [x, y, z])
  for (const [a, b, c] of ShapeUtils.triangulateShape(rings[0], rings.slice(1)))
    k.tri(corners[a], corners[c], corners[b], zinc)
}

const model: BuildingDetail = {
  id: 'r1999560',
  name: 'Møller Institute',
  aliases: ['Møller Centre'],
  // Churchill Road footway, looking through the break in the clipped
  // hedge to the end of the diagonal entrance beside the car park.
  view: [-1190.59, -1159.27, -1226.55, -1145, 3.6],
  wall: brick,
  roof: zinc,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 57 || site.holes?.length !== 1 || site.holes[0].length !== 5) return false
    const court = site.holes[0],
      p = site.points
    const windows: Record<number, number> = {
      10: 26,
      11: 4,
      12: 5,
      15: 3,
      16: 3,
      17: 3,
      20: 16,
      35: 3,
      39: 4,
      42: 3,
      51: 3,
      54: 8,
      55: 2,
      56: 9,
    }
    walls(k, site, top, (face, base, i) => {
      const { w } = face
      if (i >= 2 && i <= 7) return tower(k, w, base)
      if (i >= 36 && i <= 38) return glazing(k, site, face, base, i === 37, 3.42)
      if (windows[i]) rooms(k, w, base, windows[i], i)
      else if ([0, 9, 13, 19, 21, 34, 40, 53].includes(i)) glazing(k, site, face, base, false)
      else if (i >= 22 && i < 34) {
        quad(k, -w / 2, w / 2, base, top, 0, zinc)
        k.box(0, 4.85, 0.018, 0.17, 8.95, 0.048, glass)
      } else quad(k, -w / 2, w / 2, base, top, 0, brick)
      k.box(0, top - 0.04, 0, w + 0.01, 0.13, 0.2, zinc)
    })
    walls(k, site, top, (face, base) => glazing(k, site, face, base, false), court)
    // Close the exposed upper wall behind the low diagonal entrance.
    walls(
      k,
      site,
      top,
      ({ w }, _, i) => {
        if (!i) quad(k, -w / 2, w / 2, 3.42, top, 0, brick)
      },
      [p[36], p[39]]
    )
    cover(k, [[...p.slice(0, 37), ...p.slice(39)], court], top)
    cover(k, [p.slice(36, 40)], 3.42)
    terrace(k, site)
    return true
  },
}
export default model
