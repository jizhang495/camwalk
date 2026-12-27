import { bakeSurface, clamp, ease, field, mix, value, wrap } from './courses'

// Clare College, Memorial Court 03 and 05, The wub, 7 September 2013.
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_03.JPG
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_05.JPG
// Estimated from the white-sash bays in Scott's south range and the east
// octagon of the Forbes Mellon Library. The photographs give the bond,
// approximate pitch and tonal variation. Relief and roughness are estimates.
export const courtBonds = {
  courtBrick: { long: 8, period: 2, seed: 203, firing: 0.31, grain: 1, lime: 1.5 },
  libraryBrick: { long: 9, period: 5, seed: 505, firing: 0.39, grain: 0.68, lime: 1.9 },
} as const

type Bond = keyof typeof courtBonds
const mm = 2000
const rows = 30
const rise = mm / rows
const joint = 8.6
const mean = [0.37, 0.285, 0.206] as const

export function courtSurface(name: Bond) {
  const { long, period, seed, firing, grain, lime } = courtBonds[name]
  const drift = field(seed, 21, 27)
  const folds = field(seed + 1, 42, 79)
  const grit = field(seed + 2, 137, 163)
  const flecks = field(seed + 3, 439, 423)
  const courses = Array.from({ length: rows }, (_, row) => {
    // One header course follows either one or four stretcher courses.
    // The headers sit a quarter stretcher away from the long joints.
    const header = row % period === period - 1
    const count = long * (header ? 2 : 1)
    const step = mm / count
    const offset = ((header ? 0.25 : (row % 2) * 0.5) * mm) / long
    return { count, step, offset: offset + 2.4 * value(seed, row, 0) }
  })

  return (u: number, v: number) => {
    u = wrap(u, 1)
    v = wrap(v, 1)
    const driftY = drift(u, v)
    const fold = folds(u, v)
    const sand = grit(u, v)
    const dust = flecks(u, v)
    // Both sides of a joint follow the same displacement. Small deviations
    // from a perfectly straight line remain visible in the coverage map.
    const y = wrap(v * mm + 1.7 * driftY + 0.65 * fold + 0.39 * sand, mm)
    const row = Math.floor(y / rise)
    const { count, step, offset } = courses[row]
    const x = wrap(u * mm + offset + 1.75 * fold + 1.1 * sand, mm)
    const i = Math.min(count - 1, Math.floor(x / step))
    const dx = Math.min(x - i * step, (i + 1) * step - x)
    const dy = Math.min(y - row * rise, (row + 1) * rise - y)
    const edge = joint / 2 + 0.45 * sand + 0.6 * dust
    const radius = 3 + 1.25 * value(seed + 4, i, row)
    const a = edge + radius - dx,
      b = edge + radius - dy
    const d = radius - Math.hypot(Math.max(0, a), Math.max(0, b)) - Math.min(0, Math.max(a, b))
    const pointing = ease(clamp(0.5 - d / 5.3))
    const body = value(seed + 5, i, row)
    const warmth = 0.055 * value(seed + 6, i, row) + 0.022 * fold
    const texture = grain * (0.093 * fold + 0.14 * sand + 0.156 * dust)
    const clay = (1 + firing * body + 0.04 * driftY) * (1 + texture)
    const mortar = lime * (1 + 0.04 * driftY + 0.073 * sand + 0.068 * dust)
    // One shallow lip changes both lighting and the material response.
    const shoulder = ease(clamp(0.55 + d / 8))
    const height = shoulder * (1.26 + 0.18 * body) + 0.18 * fold + 0.09 * sand + 0.06 * dust
    return {
      r: mix(clay * (1 + warmth), 0.95 * mortar, pointing),
      g: mix(clay, mortar, pointing),
      b: mix(clay * (1 - warmth), 1.1 * mortar, pointing),
      height,
      roughness: mix(0.81 + 0.04 * body + 0.19 * texture, 0.925 + 0.03 * sand, pointing),
      pointing,
    }
  }
}

export const bakeCourt = (name: Bond) => bakeSurface(512, mm, mean, courtSurface(name))
