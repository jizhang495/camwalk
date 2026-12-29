import type { Kit } from '../kit'
import { archBand } from '../regional/libraryParts'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'
import { drain, iron } from './garretWindows'
import { rakes } from './pembrokeCourts'

// St Catharine’s Principal Court from Queen’s Lane, council appraisal p.2.
// https://greatercambridgeplanning.org/media/1535/historic-core-appraisal-2016-queens-lane-and-kings-lane.pdf#page=2
// Queens’ Lane looking south, John Sutton, 16 December 2022.
// https://www.geograph.org.uk/photo/7362975
const buff = 'portland:#e6d9bf'
const light = 'portland:#faecd4'
const trim = 'honedStone:#a28d77'
const edge = 'honedStone:#c6b296'
const soot = 'honedStone:#655a50'
const oak = '#846951'
const lead = 'metal:#89919c'

// The narrow centre rail of the lower casements gives way to a much
// heavier cross on the two upper floors. Leave the bars inside the jambs.
function pair(k: Kit, x: number, y: number, h: number, gate = false) {
  const ground = y < 3
  const sill = y - h / 2,
    top = y + h / 2,
    rail = ground ? 0.5 : 0.6
  const seed = Math.round((x + 30) * 13 + y * 5)
  const stone = gate ? edge : trim
  // The opposite roof cuts across the reflection. Only the top row
  // catches sky down to its sill. Some ground lights look curtained.
  const low = ground && seed % 3 ? 'glass:#80756e' : y > 7 ? 'glass:#75869a' : undefined
  const high = ground ? low : y > 7 ? 'glass:#abbecf' : 'glass:#7e92a1'
  panel(k, x, y, 0.016, 1.51, h, '#392e29')
  for (const s of [-1, 1]) {
    const u = x + s * 0.38
    const height = h - 0.08
    const lower = height * rail
    windowGlass(k, u, y - (height - lower) / 2, 0.029, 0.633, lower, seed, true, low)
    windowGlass(k, u, y + lower / 2, 0.029, 0.633, height - lower, seed, ground, high)
    panel(k, u, y, 0.045, 0.017, height, '#6e645b')
    const rows = ground ? 4 : h > 2 ? 7 : 5
    for (let i = 1; i < rows; i++) {
      if (Math.abs(i / rows - rail) > 0.05)
        panel(k, u, sill + 0.04 + (height * i) / rows, 0.051, 0.633, 0.016, '#807465')
    }
    k.box(x + s * 0.76, y, 0.077, 0.122, h, 0.166, stone)
    panel(k, x + s * 0.715, y, 0.169, 0.032, h, edge)
  }
  k.box(x, y, 0.079, 0.105, h, 0.11, ground || gate ? stone : oak)
  k.box(x, sill + 0.04 + (h - 0.08) * rail, 0.068, 1.402, ground ? 0.036 : 0.081, 0.082, gate ? edge : oak)
  k.box(x, sill - 0.074, 0.066, 1.694, 0.086, 0.145, soot)
  k.box(x, sill - 0.029, 0.094, 1.766, 0.068, 0.213, edge)
  k.box(x, top + 0.059, 0.073, 1.676, 0.124, 0.16, stone)
  panel(k, x, top + 0.018, 0.168, 1.462, 0.031, edge)
  if (h > 2 && !gate) {
    // Individual projecting hoods, with brickwork between the bays.
    k.box(x, top + 0.246, 0.054, 1.681, 0.251, 0.122, trim)
    k.box(x, top + 0.373, 0.148, 1.912, 0.082, 0.311, soot)
    k.box(x, top + 0.437, 0.181, 2.057, 0.089, 0.392, edge)
  }
}

// Segmental cap, closed behind its projecting moulding. The arch and
// the infill share a circular profile from the chord and rise.
function cap(k: Kit, x: number, y: number, w: number, rise: number, back: number, front: number, roof: string) {
  const radius = (w * w) / (8 * rise) + rise / 2
  const angle = Math.asin(w / (2 * radius))
  const point = (i: number): [number, number, number] => {
    const a = angle * (1 - i / 5)
    return [x + radius * Math.sin(a), y + rise - radius * (1 - Math.cos(a)), front - 0.16]
  }
  for (let i = 0; i < 10; i++) k.tri([x, y, front - 0.16], point(i), point(i + 1), buff)
  archBand(k, { x, spring: y, w, rise }, 0.113, front, back, roof, { n: 10, plane: back })
}

function dormer(k: Kit, x: number, h: number, round: boolean) {
  // The bottoms disappear behind the cornice. Keep the cheeks long
  // enough to meet the measured roof behind the lead-covered heads.
  const head = h + 1.48,
    back = -2.3,
    face = -0.391,
    lip = face + 0.26
  k.box(x, h + 0.71, (face + back) / 2, 1.592, 1.513, face - back, buff)
  windowGlass(k, x, h + 0.779, face + 0.022, 1.21, 1.137, Math.round(x * 13))
  panel(k, x, h + 0.779, face + 0.042, 0.062, 1.137, light)
  panel(k, x, h + 0.779, face + 0.046, 1.21, 0.046, light)
  k.box(x, head - 0.072, (lip + back) / 2, 1.838, 0.159, lip - back, edge)
  if (round) cap(k, x, head, 1.79, 0.415, back, lip, lead)
  else {
    const z = face + 0.1
    k.tri([x - 0.91, head, z], [x + 0.91, head, z], [x, head + 0.36, z], buff)
    rakes(k, x, head, 1.895, 0.378, lip - back, (lip + back) / 2, 0.11, lead)
  }
}

function westGate(k: Kit) {
  // Keep the closed gate at the mapped wall. Recess the oak boards
  // behind the imposts and the continuous underside of the arch.
  panel(k, 0, 1.533, 0.012, 2.21, 3.134, '#36251d')
  for (let i = -6; i < 6; i++)
    panel(
      k,
      (i + 0.5) * 0.18,
      1.544,
      0.029,
      0.17,
      3.092,
      i % 3 ? 'weatheredOak:#694733' : 'weatheredOak:#62412e'
    )
  const ring = { x: 0, spring: 2.01, w: 2.16, rise: 1.08 }
  archBand(k, ring, 0.388, 0.48, 0.023, trim, { n: 16, plane: 0.317, fill: buff })
  k.box(0, 3.318, 0.154, 2.189, 0.456, 0.339, buff)
  k.box(0, 3.326, 0.372, 0.352, 0.54, 0.297, edge)
  for (const s of [-1, 1]) {
    k.box(s * 0.531, 1.119, 0.052, 1.034, 0.064, 0.062, iron)
    k.box(s * 1.132, 1.949, 0.245, 0.259, 0.122, 0.49, edge)
    const pier = s * 1.622
    // Keep the joints visible around both returns of the rustication.
    k.box(pier, 1.788, 0.206, 1.013, 3.576, 0.437, soot)
    for (let i = 0; i < 12; i++) {
      const stone = i < 2 ? trim : i % 3 ? edge : 'honedStone:#d3c4ae'
      k.box(pier, 0.437 + i * 0.272, 0.301, 1.084, 0.239, 0.516, stone)
    }
    k.box(pier, 0.109, 0.296, 1.201, 0.251, 0.618, trim)
    k.box(pier, 0.267, 0.278, 1.145, 0.099, 0.589, edge)
    k.box(pier, 3.548, 0.347, 1.19, 0.134, 0.628, trim)
    k.box(pier, 3.666, 0.379, 1.312, 0.119, 0.794, soot)
    k.box(pier, 3.757, 0.418, 1.386, 0.082, 0.853, edge)
  }
  k.box(0, 7.432, 0.165, 4.148, 7.838, 0.38, buff)
  for (const s of [-1, 1]) {
    k.box(s * 1.641, 7.438, 0.389, 0.512, 7.312, 0.36, light)
    for (const y of [3.978, 10.628, 11.019]) k.box(s * 1.641, y, 0.425, 0.792, 0.172, 0.489, trim)
    for (const j of [-1, 1])
      k.cyl(s * 1.641 + j * 0.257, 10.813, 0.606, 0.139, 0.139, 0.147, edge, 10, Math.PI / 2)
    k.box(s * 1.641, 11.146, 0.42, 0.988, 0.098, 0.839, soot)
    k.box(s * 1.641, 11.298, 0.465, 1.054, 0.168, 0.904, trim)
    k.box(s * 1.641, 11.412, 0.486, 1.144, 0.097, 0.971, edge)
    k.box(s * 0.89, 6.828, 0.579, 0.217, 0.34, 0.318, trim)
  }
  k.at(0, 0, 0.349, 0, () => {
    pair(k, 0, 5.579, 2.121, true)
    pair(k, 0, 9.205, 1.596, true)
  })
  k.box(0, 3.666, 0.274, 3.468, 0.175, 0.587, trim)
  k.box(0, 3.838, 0.32, 4.604, 0.154, 0.735, buff)
  k.box(0, 6.994, 0.539, 2.164, 0.117, 0.482, edge)
  cap(k, 0, 7.049, 2.083, 0.389, 0.345, 0.815, soot)
  archBand(k, { x: 0, spring: 7.049, w: 1.979, rise: 0.351 }, 0.058, 0.756, 0.65, edge, { n: 10, plane: 0.65 })
  k.box(0, 11.199, 0.334, 4.416, 0.201, 0.752, trim)
  k.box(0, 11.396, 0.359, 4.604, 0.194, 0.827, edge)
  k.tri([-2.21, 11.429, 0.479], [2.21, 11.429, 0.479], [0, 12.354, 0.479], buff)
  rakes(k, 0, 11.461, 4.414, 0.902, 0.756, 0.31, 0.142, soot)
  rakes(k, 0, 11.574, 4.583, 0.93, 0.869, 0.345, 0.148, edge)
}

export default {
  id: 'w157588863',
  name: 'St Catharine’s College · Principal Court West Range',
  view: [-89.56, 124.13, -80.77, 124.86, 4.626],
  wall: 'brick:#eadfda:#af9f92:0.78',
  roof: 'slate:#a68271',
  eaves: 11.32,
  facade(k, { w, h, yaw, z, x }) {
    if (Math.sin(yaw) > -0.988 || x > -77) return false
    // The two short surveyed segments either side of the gate meet at
    // z=124.86. The cornice follows the straight wall through that point.
    const mid = (124.86 - z) / -Math.sin(yaw)
    k.box(0, h - 0.303, 0.062, w, 0.308, 0.173, soot)
    for (let i = 0; i < Math.floor(w / 0.333); i++)
      k.box(-w / 2 + 0.175 + i * 0.333, h - 0.356, 0.144, 0.121, 0.226, 0.199, buff)
    k.box(0, h - 0.161, 0.137, w, 0.113, 0.313, trim)
    k.box(0, h - 0.047, 0.172, w + 0.067, 0.131, 0.396, light)
    for (const s of [-1, 1]) {
      const width = w / 2 - mid * s
      const span = width - 2.08
      const centre = mid + s * (width - span / 2)
      k.box(centre, 0.211, 0.041, span, 0.437, 0.097, 'brick:#a3887b:#75675e:0.68')
      for (const y of [0.463, 3.551]) {
        k.box(centre, y - 0.081, 0.055, span, 0.058, 0.175, soot)
        k.box(centre, y, 0.079, span, y > 1 ? 0.15 : 0.12, 0.181, buff)
        k.box(centre, y + 0.083, 0.083, span, 0.048, 0.241, light)
      }
      // Seven bays south of the gate, the first partly behind the pier
      // in Sutton's view. The southernmost three have no dormers.
      const count = s < 0 ? 4 : 7
      const bay = (width - 2.539) / count
      for (let i = 0; i < count; i++) {
        const u = mid + s * (2.539 + (i + 0.5) * bay)
        pair(k, u, 1.807, 1.546)
        pair(k, u, 5.431, 2.118)
        pair(k, u, 9.076, 1.596)
        if (i === 1 || i === 4) drain(k, u + (s * bay) / 2, h)
        if (i < (s < 0 ? 2 : 4)) dormer(k, u, h, i % 2 === (s < 0 ? 0 : 1))
      }
      for (let j = 0; j < 32; j++) {
        const width = j % 2 ? 0.453 : 0.693
        k.box(s * (w - width) * 0.5, 0.182 + j * 0.344, 0.079, width, 0.328, 0.168, buff)
      }
    }
    k.at(mid, 0, 0, 0, () => westGate(k))
    return true
  },
} satisfies BuildingDetail
