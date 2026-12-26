import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'
import { band, brick, concrete, floor, inset, shadow, slit, steel, storey, vents, wall } from './wolfsonCourt'

const origin: Vec2 = [95.81, -349.74]
const heading = 0.3339
const lead = 'metal:#787c82'
const frame = 'metal:#c3c2b7'
type Point = [number, number, number]

// Keep even the short returns. Most are only one casement wide, below
// the standard length threshold for applying detail to an elevation.
function casement(k: Kit, x: number, w: number, light: number) {
  k.box(x, wall / 2, 0.001, w - 0.068, wall, 0.084, frame)
  panel(k, x, wall / 2, 0.051, w - 0.173, wall - 0.094, shadow)
  panel(k, x, wall / 2, 0.062, w - 0.289, wall - 0.245, light % 3 ? 'glass:#526071' : 'glass:#394858')
  if (light % 4 === 1) {
    panel(k, x + w / 2 - 0.314, wall / 2, 0.073, 0.281, wall - 0.286, '#b6b3a5')
    panel(k, x + w / 2 - 0.251, wall / 2, 0.083, 0.033, wall - 0.286, '#989486')
  }
  if (light % 5 === 0) panel(k, x, 0.615, 0.094, w - 0.208, 0.068, steel)
}

// The two glazed boxes date from the 2006 conversion. The one opening
// towards Whewell's Court is narrower and taller, with a stepped cheek.
function seminarRoom(k: Kit, north: boolean) {
  const w = north ? 3.254 : 5.322
  const y = floor + storey - 0.151
  const h = north ? 5.515 : 3.367
  const d = north ? 0.542 : 0.744
  k.box(0, y + h / 2, d / 2 - 0.069, w, h, d + 0.174, steel)
  panel(k, 0, y + h / 2, d + 0.032, w - 0.131, h - 0.167, north ? 'glass:#34445a' : 'glass:#53728c')
  panel(k, -w * 0.173, y + h / 2, d + 0.043, 0.03, h - 0.152, steel)
  panel(k, 0, y + 0.147, d + 0.047, w - 0.128, 0.074, 'metal:#8e9aa0')
  if (north) {
    k.box(w * 0.454, y + 1.25, d * 0.396, 2.299, 2.66, d * 0.899, 'glass:#324653')
    panel(k, 0, y + 2.613, d + 0.044, w - 0.105, 0.043, steel)
    k.box(w * 0.554, y - 0.028, d * 0.411, 1.749, 0.137, d + 0.094, steel)
  }
  for (const s of [-1, 1])
    k.at((s * w) / 2, 0, d * 0.502, (s * Math.PI) / 2, () => {
      panel(k, 0, y + h / 2, 0.014, d - 0.073, h - 0.176, 'glass:#3f4b55')
    })
  k.box(0, y + h - 0.054, d * 0.524, w + 0.213, 0.117, d + 0.292, lead)
  k.box(0, y - 0.017, d * 0.461, w + 0.065, 0.107, d + 0.21, shadow)
}

function cleft(north: boolean, middle: number) {
  return {
    x: north ? middle - 0.029 : -1.068 - middle,
    width: north ? 6.637 : 5.246,
  }
}

// The southern dark opening has its own mapped entrance w166139314.
// w681094140 and w681094142 overlap the west pier of each elevation.
function core(k: Kit, north: boolean, middle: number, w: number, level: number) {
  const toWall = (x: number) => (north ? -1 : 1) * (x - middle)
  const { x, width } = cleft(north, middle)
  if (level === 0) {
    const bottom = north ? -2.517 : -1.477
    const top = storey - 0.078
    k.box(x, (top + bottom) / 2, -0.268, width, top - bottom, 0.109, shadow)
    for (const side of [-1, 1])
      k.box(x + (side * width) / 2, (top + bottom) / 2, -0.127, 0.054, top - bottom, 0.247, brick)
    k.box(x, top, -0.127, width + 0.052, 0.173, 0.323, steel)
    if (north)
      k.at(0, 0, -0.304, 0, () => {
        for (const s of [-1, 1]) {
          const u = x + s * 0.689
          k.box(u, -0.554, 0.099, 1.351, 2.672, 0.064, steel)
          panel(k, u, -0.4, 0.139, 1.215, 2.183, 'glass:#27323c')
          k.box(u - s * 0.576, -0.855, 0.176, 0.044, 0.546, 0.072, frame)
          panel(k, x + s * 2.226, -0.584, 0.107, 1.602, 2.692, '#715037')
        }
        k.box(x, 0.822, 0.144, 6.628, 0.131, 0.152, steel)
        panel(k, x, 1.89, 0.117, 5.786, 1.764, 'glass:#293542')
      })
    k.at(x, -floor, 0, 0, () => seminarRoom(k, north))
  }
  if (level === 2 && !north) {
    k.box(x, 1.044, 0.033, 2.633, 2.169, 0.123, shadow)
    panel(k, x, 0.914, 0.107, 2.442, 1.735, 'glass:#394959')
    panel(k, x, 0.936, 0.117, 0.073, 1.876, steel)
  }
  if (level < 4) {
    slit(k, toWall(middle + w / 2 - 1.224), wall / 2)
    if (level === 3 && !north) slit(k, toWall(middle - w / 2 + 1.277), wall / 2)
  } else slit(k, 0.056, wall / 2)
}

function tower(k: Kit, site: Feature) {
  const base = foundationLevel(site)
  const c = Math.cos(heading),
    s = Math.sin(heading)
  const points = site.points.map(
    ([x, z]): Vec2 => [(x - origin[0]) * c - (z - origin[1]) * s, (x - origin[0]) * s + (z - origin[1]) * c]
  )
  // The nodes within the two clefts mark doors along the same straight
  // face. Each step in plan recedes towards the centre on the next floor.
  const corners = points.map((_, i) => i).filter((i) => i <= 8 || (i >= 16 && i <= 33) || i >= 41)
  for (let level = 0; level < 6; level++) {
    const y = floor + storey * level
    // The eastern wing rises one storey higher in the roof survey.
    const ids = level === 5 ? corners.filter((i) => i >= 8 && i <= 41) : corners
    const ring = ids.map((i): Vec2 => {
      const [x, z] = points[i]
      return [level === 5 && x < 0 ? -1.921 : x - Math.sign(x) * inset * level, z]
    })
    for (let j = 0; j < ring.length; j++) {
      const next = (j + 1) % ring.length
      const a = ring[next],
        b = ring[j],
        w = length(a, b)
      const middle = (a[0] + b[0]) / 2
      const vertical = Math.abs(a[0] - b[0]) < 0.2
      const central = ids[j] === 8 || ids[j] === 33
      const end = vertical && w > 6 && w < 9
      k.at(middle, y, (a[1] + b[1]) / 2, yawOf(a, b), () => {
        const spans = [[-w / 2, w / 2]]
        if (central && level === 0) {
          const { x, width } = cleft(ids[j] === 8, middle)
          spans[0][1] = x - width / 2
          spans.push([x + width / 2, w / 2])
        }
        for (const [left, right] of spans) {
          const width = right - left
          const centre = (left + right) / 2
          if (level === 0) {
            const profile =
              k.scope === 'building'
                ? { base: -0.15, high: 0, low: 0 }
                : wallProfile(site.points[ids[next]], site.points[ids[j]], base, -0.15)
            const ground = profile.base - y
            k.box(centre, (ground - band) / 2, -0.094, width + 0.026, -ground - band, 0.19, brick)
            k.box(centre, -band / 2, -0.055, width + 0.042, band, 0.171, concrete)
            const grade = profile.low === 0 ? profile.high : (profile.low + profile.high) / 2
            const damp = Math.min(grade - y + 0.067, -band - 0.116)
            panel(k, centre, damp, 0.017, width, 0.212, '#55545a')
            if (floor - band - profile.high > 0.64 && (end || (w > 5.82 && !central && ids[j] % 3 === 0))) {
              vents(k, -w / 2 + 1.385, Math.min(damp + 0.309, -band - 0.281))
              if (end) vents(k, w / 2 - 1.385, Math.min(damp + 0.309, -band - 0.281))
            }
          }
          // The top of the projecting slab also caps the step back above.
          k.box(centre, storey - band / 2, -0.511, width + 0.042, band, 1.089, concrete)
          panel(k, centre, wall / 2, 0, width + 0.005, wall + 0.005, brick)
        }
        if (vertical && w < 2.1) {
          casement(k, 0, w, level + ids[j])
        } else {
          if (end) {
            for (const t of [-1, 1]) casement(k, t * (w / 2 - 0.845), 1.564, level + t + 3)
          } else if (central) core(k, ids[j] === 8, middle, w, level)
          else if (w > 5 && w < 7) {
            const u = Math.sign(middle) * (ids[j] < 24 ? -1 : 1) * (w / 2 - 1.572)
            panel(k, u, wall / 2, 0.011, 0.035, wall, '#7b6b58')
            panel(k, u, wall - 0.097, 0.022, 0.164, 0.193, shadow)
          }
        }
      })
    }
    if (level >= 4) {
      const p = (i: number): Point => [ring[i][0], y + storey - 0.006, ring[i][1]]
      for (const [a, b, c] of ShapeUtils.triangulateShape(
        ring.map((v) => new Vector2(...v)),
        []
      ))
        k.tri(p(a), p(c), p(b), 'metal:#656666')
    }
  }
}

// The architects' section and rooftop photograph show the two raking
// lights either side of a lead tank, with small horizontal glazing bars.
function rooflight(k: Kit) {
  const peak: Point = [-4.322, 4.81, -0.319]
  const bar = (x: number, z: number, t: number): Point => [
    x + (peak[0] - x) * t,
    peak[1] * t,
    z + (peak[2] - z) * t,
  ]
  for (const s of [-1, 1]) {
    const a: Point = [-2.224, 0, s * 1.321],
      b: Point = [2.165, 0, s * 1.321]
    k.tri(s > 0 ? a : b, s > 0 ? b : a, peak, 'glass:#7f9399')
    const x = s > 0 ? 2.165 : -2.224
    k.tri([x, 0, 1.321 * s], [x, 0, -1.321 * s], peak, 'glass:#536877')
    k.rod(...a, ...peak, 0.078, frame, 6)
    k.rod(...b, ...peak, 0.068, frame, 6)
    k.rod(x, 0, 0, ...peak, 0.048, lead, 6)
    for (let i = 1; i <= 5; i++) {
      const t = 0.13 + i * 0.136
      k.rod(...bar(a[0], a[2], t), ...bar(b[0], b[2], t), 0.036, lead, 6)
      k.rod(...bar(x, -1.321, t), ...bar(x, 1.321, t), 0.035, lead, 6)
    }
  }
  k.box(0, 0, 0, 4.614, 0.295, 2.889, lead)
}

function roofWorks(k: Kit) {
  const top = floor + storey * 6
  k.box(0.34, top + 0.396, 1.232, 2.811, 1.136, 3.624, lead)
  k.box(0.34, top + 1.995, 1.911, 3.276, 2.517, 6.188, lead)
  for (const s of [-1, 1]) {
    for (let j = -2; j <= 2; j++)
      k.box(0.34 + s * 1.638, top + 1.995, 1.911 + j * 1.045, 0.042, 2.535, 0.044, 'metal:#555a60')
    const y = s > 0 ? top : top - storey
    k.at(8.46 * s, y, 0, s > 0 ? Math.PI : 0, () => rooflight(k))
    k.box(18.639 * s, y + 0.55, 0.141, 11.44, 0.091, 2.235, frame, 0.466)
    for (let j = 0; j < 6; j++)
      k.box((13.867 + j * 1.907) * s, y + 0.608, 0.173, 1.856, 0.057, 2.168, 'glass:#344466', 0.466)
    for (const side of [-1, 1]) {
      const z = side * 3.299
      for (const h of [0.353, 0.843]) k.box(16.179 * s, y + h, z, 17.447, 0.042, 0.04, lead)
      for (let i = 0; i <= 5; i++) k.box(s * (7.578 + i * 3.447), y + 0.417, z, 0.053, 0.852, 0.058, lead)
    }
  }
}

export default {
  id: 'w135558509',
  name: 'Wolfson Building stepped east wing',
  view: [133.4, -369.85, 119, -361.45, 8.27],
  wall: brick,
  roof: lead,
  eaves: 16.5,
  mass(k, site) {
    k.at(origin[0], 0, origin[1], heading, () => {
      tower(k, site)
      roofWorks(k)
    })
    return true
  },
} satisfies BuildingDetail
