import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { sheet, stack, threshold, walls, type P3 } from '../regional/placeParts'
import { yawOf } from '../streetPlan'
import { plainSash, sashWindow } from './sashWindow'
import type { Elevation } from './types'

const ivory = '#eceadf'
const stone = 'portland:#dcd4c4'
const iron = 'metal:#3f403c'
const header = 'brick:#a46049'

type Finish = { wall: string; roof: string; eaves: number; roofRise: number }
type Pair = Finish & { paint: [string, string]; rear: 'cross' | 'parallel' }

export function pipe(k: Kit, x: number, h: number, base: number) {
  k.box(x, (h + base) / 2, 0.095, 0.073, h - base, 0.086, iron)
  for (const y of [0.76, h - 0.52]) k.box(x, y, 0.085, 0.128, 0.06, 0.139, iron)
}

export function opening(k: Kit, x: number, bottom: number, w: number, h: number, wide = false) {
  const y = bottom + h / 2
  if (wide) {
    k.box(x, y, 0.019, w + 0.14, h + 0.1, 0.067, '#716657')
    sashWindow(k, x, y, 0.054, w, h, 1)
    for (const s of [-1, 1]) k.box(x + s * w * 0.206, y, 0.118, 0.068, h, 0.068, ivory)
  } else plainSash(k, x, y, 0.024, w, h)
  k.box(x, bottom - 0.054, 0.07, w + 0.211, 0.107, 0.19, stone)
  k.box(x, bottom + h + 0.082, 0.026, w + 0.147, 0.146, 0.082, wide ? stone : header)
}

export function entry(k: Kit, x: number, grade: number, paint: string) {
  const brass = 'metal:#c79e68'
  k.at(x, grade, 0, 0, () => {
    k.box(0, 0.017, 0.135, 1.343, 0.198, 0.374, 'stone:#b8ac9b')
    k.box(0, 1.365, 0.018, 1.207, 2.507, 0.067, '#4f4138')
    k.box(0, 1.376, 0.061, 1.022, 2.435, 0.069, ivory)
    k.box(0, 1.19, 0.101, 0.893, 2.116, 0.035, paint)
    k.box(0, 2.412, 0.1, 0.862, 0.259, 0.029, 'glass:#475362')
    for (const side of [-1, 1]) {
      k.box(side * 0.569, 1.349, 0.089, 0.109, 2.433, 0.178, stone)
      k.box(side * 0.208, 0.64, 0.123, 0.314, 0.662, 0.028, paint)
      k.box(side * 0.208, 1.65, 0.125, 0.302, 0.917, 0.021, 'glass:#56616a')
      k.box(side * 0.208, 1.966, 0.14, 0.313, 0.024, 0.025, paint)
    }
    k.box(0, 1.079, 0.142, 0.301, 0.064, 0.049, brass)
    k.box(0.361, 1.201, 0.138, 0.054, 0.166, 0.07, brass)
    k.box(0, 2.657, 0.061, 1.393, 0.171, 0.191, stone)
    k.box(0, 2.772, 0.157, 1.496, 0.088, 0.438, 'stone:#b4a894')
  })
}

// The depth is compressed against the mapped wall. The central sash and
// the two narrower angled sashes have their own frames and meeting rails.
function bay(k: Kit, x: number, y: number, w: number, tall: boolean, paint: string) {
  const center = w * 0.431
  const run = (w - center) / 2
  const angle = Math.atan2(0.146, run)
  const height = tall ? 5.73 : 2.909
  k.at(x, y, 0, 0, () => {
    k.box(0, height / 2, 0.009, w, height, 0.05, paint)
    k.box(0, height / 2, 0.152, center, height, 0.071, paint)
    function face(width: number, middle: boolean) {
      for (const bottom of tall ? [0.79, 3.852] : [0.79]) {
        const h = bottom > 3 ? 1.542 : 1.728
        if (middle) sashWindow(k, 0, bottom + h / 2, 0, width - 0.067, h, 1)
        else plainSash(k, 0, bottom + h / 2, 0, width - 0.077, h)
        k.box(0, bottom - 0.067, 0.021, width + 0.016, 0.119, 0.116, stone)
      }
    }
    k.at(0, 0, 0.182, 0, () => face(center, true))
    for (const s of [-1, 1]) {
      k.at((s * (center + run)) / 2, 0, 0.11, s * angle, () => {
        // Mitred cheeks carry the frame all the way back to the wall.
        k.box(0, height / 2, -0.092, run + 0.027, height, 0.181, paint)
        face(Math.hypot(run, 0.146), false)
      })
    }
    k.box(0, 0.357, 0.116, w + 0.061, 0.692, 0.21, 'stock:#bb9e77')
    k.box(0, height - 0.131, 0.131, w + 0.093, 0.267, 0.329, stone)
    k.box(0, height + 0.038, 0.192, w + 0.185, 0.085, 0.437, 'metal:#71706c')
    if (tall) {
      k.box(0, 2.761, 0.109, w + 0.033, 0.312, 0.233, stone)
      k.box(0, 3.328, 0.1, w - 0.055, 0.811, 0.219, paint)
      for (const s of [-1, 0, 1]) k.box(s * w * 0.319, 3.33, 0.205, w * 0.248, 0.586, 0.035, 'stone:#d6c9b5')
    }
  })
}

function street(k: Kit, site: Feature, face: Elevation, style: Pair) {
  const { w, h } = face
  const twin = style.rear === 'parallel'
  for (const [index, s] of [-1, 1].entries()) {
    const center = s * w * 0.311
    const door = s * (twin ? 0.842 : 0.933)
    const bx = twin ? 3.019 : 2.802
    const height = threshold(k, site, face, center)
    bay(k, center, height, bx, twin, twin ? stone : 'stock:#dbbd92')
    if (!twin) opening(k, center, 4.075, 1.996, 1.633, true)
    entry(k, door, threshold(k, site, face, door), style.paint[index])
    opening(k, door, 4.144, twin ? 1.112 : 0.987, 1.567)
    pipe(k, s * (w / 2 - 0.212), h - 0.09, -0.08)
  }
  k.box(0, 3.316, 0.016, w, 0.119, 0.055, header)
  k.box(0, h - 0.231, 0.026, w, 0.111, 0.098, header)
  k.box(0, h - 0.102, 0.066, w + 0.143, 0.15, 0.168, ivory)
  k.box(0, h - 0.028, 0.156, w + 0.159, 0.098, 0.12, iron)
}

function garden(k: Kit, site: Feature, face: Elevation, parallel: boolean) {
  const { w, h } = face
  for (const s of [-1, 1]) {
    const x = s * w * (parallel ? 0.36 : 0.335)
    const d = s * w * (parallel ? 0.168 : 0.116)
    const y = threshold(k, site, face, d) + 0.143
    k.box(d, y - 0.109, 0.093, 1.264, 0.291, 0.3, 'stone:#b3ab99')
    k.box(d, y + 1.046, 0.032, 1.003, 2.1, 0.087, ivory)
    k.box(d, y + 1.428, 0.082, 0.84, 1.152, 0.036, 'glass:#58646a')
    k.box(d, y + 0.448, 0.083, 0.81, 0.676, 0.032, '#c9ccbe')
    opening(k, x, 0.715, parallel ? 1.415 : 1.657, 1.392)
    opening(k, s * w * 0.283, 3.831, parallel ? 1.39 : 1.215, 1.565)
    if (parallel) opening(k, s * 1.15, 4.225, 0.831, 1.126)
  }
  if (parallel) {
    k.box(0, h - 0.04, 0.058, w, 0.119, 0.198, iron)
    pipe(k, 0, h - 0.082, -0.35)
  }
}

function roofLine(k: Kit, a: P3, b: P3) {
  k.rod(...a, ...b, 0.076, '#8a5841', 6)
}

// Fitted to the 1 m survey. One building has two parallel ridges, while
// the other has a narrower return running back from the main roof slope.
function ridges(k: Kit, site: Feature, style: Pair) {
  const { eaves: h, roof, wall } = style
  const [br, bl, fl, fr] = site.points
  const point = (u: number, v: number, y: number): P3 => [
    (fl[0] * (1 - v) + bl[0] * v) * (1 - u) + (fr[0] * (1 - v) + br[0] * v) * u,
    y,
    (fl[1] * (1 - v) + bl[1] * v) * (1 - u) + (fr[1] * (1 - v) + br[1] * v) * u,
  ]
  const frontL = point(0, 0, h),
    frontR = point(1, 0, h)
  const left = point(0, 0.298, h + style.roofRise),
    right = point(1, 0.298, h + style.roofRise)
  const valleyL = point(0, 0.586, h),
    valleyR = point(1, 0.586, h)
  const backL = point(0, 1, h),
    backR = point(1, 1, h)
  sheet(k, [frontL, frontR, right, left], roof)
  sheet(k, [valleyL, frontL, left], wall)
  sheet(k, [frontR, valleyR, right], wall)
  roofLine(k, left, right)
  const parallel = style.rear === 'parallel'
  if (parallel) {
    const farL = point(0, 0.797, 7.934),
      farR = point(1, 0.797, 7.934)
    sheet(k, [valleyR, valleyL, left, right], roof)
    sheet(k, [valleyL, valleyR, farR, farL], roof)
    sheet(k, [backR, backL, farL, farR], roof)
    sheet(k, [backL, valleyL, farL], wall)
    sheet(k, [valleyR, backR, farR], wall)
    roofLine(k, farL, farR)
  } else {
    const joint = point(0.5, 0.406, 7.8),
      end = point(0.5, 1, 7.8)
    sheet(k, [left, right, joint], roof)
    sheet(k, [valleyL, left, joint], roof)
    sheet(k, [valleyR, joint, right], roof)
    sheet(k, [backL, valleyL, joint, end], roof)
    sheet(k, [valleyR, backR, end, joint], roof)
    sheet(k, [backR, backL, end], wall)
    roofLine(k, joint, end)
  }
  const yaw = yawOf(fl, fr)
  for (const u of [0.035, 0.965]) {
    const [x, , z] = point(u, 0.298, h)
    k.at(x, 0, z, yaw + Math.PI / 2, () => stack(k, 0, 0, 7.69, 9.413, wall, parallel ? 4 : 3))
  }
  const [x, , z] = point(0.5, parallel ? 0.797 : 0.878, h)
  k.at(x, 0, z, yaw, () => stack(k, 0, 0, 7.041, 8.663, wall))
}

export function miltonPair(k: Kit, site: Feature, style: Pair) {
  const parallel = style.rear === 'parallel'
  ridges(k, site, style)
  walls(k, site, style.eaves, (face, base, i) => {
    const { w, h } = face
    k.box(0, (h + base) / 2, -0.091, w + 0.017, h - base, 0.182, style.wall)
    k.box(0, (0.454 + base) / 2, 0.016, w, 0.454 - base, 0.086, 'stock:#997f63')
    if (i === 2) street(k, site, face, style)
    else if (i === 0) garden(k, site, face, parallel)
    else {
      const s = i === 1 ? -1 : 1
      const x = s * (parallel ? 4.232 : 4.817)
      opening(k, x, 1.069, 1.166, 1.264)
      opening(k, x, 4.047, 1.129, 1.33)
      opening(k, s * 0.868, 3.032, 0.723, 1.427)
      pipe(k, s * 1.525, h - 0.03, base)
      if (!parallel) k.box(s * 0.293 * w, h - 0.024, 0.044, w * 0.414, 0.116, 0.148, iron)
    }
  })
  return true
}
