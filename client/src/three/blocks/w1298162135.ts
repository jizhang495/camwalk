import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { casement, downpipe, light, panel, pierced, side, stepAt, type Light } from '../regional/annsCourt'
import { coat, type Point } from '../regional/homeFinish'
import { cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Between the disused pedestrian gates and the drive to the south. The
// December 2025 site photograph shows the pale end over the fence. The
// eaves and ridge follow the EA sample. The openings below are estimates.
const eaves = 3.3,
  ridge = 5.4
const wall = 'plaster:#efe7d6',
  trim = '#eae5d8',
  fascia = '#584239'
const tile = coat('plain:#815142')
const cap = 'slate:#ca8d6d'

function door(k: Kit, o: Light, main: boolean) {
  const { x, w, sill, spring, depth } = o
  const h = spring - sill
  const green = main ? 'enamel:#325858' : 'enamel:#596663'
  k.at(x, sill, -depth, 0, () => {
    panel(k, -w / 2, w / 2, 0, h, 0, green)
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 - 0.036), h / 2, 0.036, 0.072, h, 0.072, trim)
      k.box(s * 0.19, 0.48, 0.012, 0.31, 0.68, 0.024, '#273837')
      k.box(s * 0.19, 0.48, 0.026, 0.254, 0.62, 0.03, green)
    }
    k.box(0, h - 0.036, 0.045, w - 0.144, 0.072, 0.09, trim)
    k.box(0, 1.51, 0.018, 0.69, 0.77, 0.036, 'glass:#53636a')
    k.box(0, 1.51, 0.044, 0.039, 0.78, 0.05, green)
    k.box(0, 1.63, 0.048, 0.69, 0.038, 0.06, green)
    k.box(0.32, 0.97, 0.052, 0.15, 0.04, 0.08, 'metal:#bcaf8f')
  })
  k.box(x, sill - 0.066, -0.015, w + 0.12, 0.16, 0.38, 'flags:#aba497')
  if (!main) return
  k.box(x, 1.04, -0.112, 0.27, 0.057, 0.063, 'metal:#bcaf8f')
  k.box(x, 2.46, 0.26, 1.59, 0.11, 0.61, fascia)
  k.box(x, 2.61, 0.26, 1.7, 0.09, 0.75, 'slate:#da977a', 0.32)
  for (const s of [-1, 1]) k.rod(x + s * 0.69, 2.08, 0.01, x + s * 0.69, 2.45, 0.47, 0.044, fascia, 6)
}

// Opening centres from the middle of each mapped edge. Short lights have a higher sill.
function windowAt(x: number, w: number, sill = 0.91) {
  return light(x, w, sill, 2.31, 0, 0.134, wall)
}
const windows = [
  [windowAt(-2.53, 2.26), windowAt(2.96, 1.51)],
  [],
  [windowAt(0.12, 3.13, 0.79)],
  [windowAt(-2.6, 1.28, 1.29), windowAt(0.08, 0.81, 1.55), windowAt(2.91, 1.73)],
  [windowAt(-5.57, 1.91), windowAt(-0.99, 1.23, 1.16), windowAt(2.42, 1.45), windowAt(5.53, 2.24, 0.78)],
  [windowAt(-1.82, 1.35, 1.12)],
]

export default {
  id: 'w1298162135',
  name: 'Grange Road gables beside the rugby ground',
  partOf: 'w1298162134',
  view: [-817.832, 136.668, -825.7, 132.55, 2.17],
  eaves,
  roofRise: ridge - eaves,
  wall,
  mass(k, building) {
    const level = foundationLevel(building),
      p = building.points
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length]
      side(k, a, b, level, (w, base) => {
        const l = -w / 2,
          r = w / 2
        const entry = i === 0 ? 0.43 : i === 4 ? -3.08 : undefined
        const opening =
          entry === undefined
            ? undefined
            : light(entry, 1.065, stepAt(k, a, b, entry, level), 2.28, 0, 0.17, wall)
        const holes = opening ? [...windows[i], opening] : windows[i]
        pierced(k, l, r, base, eaves, wall, holes)
        const skirt = (from: number, to: number) =>
          k.box((from + to) / 2, (base + 0.32) / 2, -0.033, to - from, 0.32 - base, 0.13, 'brick:#ad9484')
        if (opening) {
          skirt(l, opening.x - opening.w / 2)
          skirt(opening.x + opening.w / 2, r)
          door(k, opening, i === 0)
        } else skirt(l, r)
        for (const o of windows[i]) {
          casement(k, o, Math.round(o.w / 0.74), o.sill < 1.5 ? [1.91] : [], trim, '#c2beb0')
          k.box(o.x, o.sill - 0.043, -0.011, o.w + 0.13, 0.096, 0.3, 'stone:#d8cdb8')
        }
        if (i === 2 || i === 5) {
          k.tri([l, eaves, 0], [r, eaves, 0], [0, ridge, 0], wall)
          for (const x of [l, r])
            strip(k, [x, eaves - 0.047, 0.04], [0, ridge - 0.047, 0.04], 0.17, 0.135, fascia)
        } else {
          k.box(0, eaves - 0.078, 0.046, w, 0.16, 0.164, fascia)
          k.box(0, eaves - 0.06, 0.155, w + 0.085, 0.102, 0.125, 'metal:#363636')
          if (i !== 1) downpipe(k, i === 0 ? l + 0.25 : r - 0.27, eaves - 0.08, base)
        }
      })
    })
    // A hip towards the pitch and a single valley to the short road return.
    const [a, b, c, d, e, f] = p.map(([x, z]): Point => [x, eaves, z])
    const south: Point = [(a[0] + f[0]) / 2, ridge, (a[2] + f[2]) / 2]
    const east: Point = [(c[0] + d[0]) / 2, ridge, (c[2] + d[2]) / 2]
    const junction: Point = [-829.04, ridge, 128.05]
    cover(k, [a, b, junction, south], tile)
    cover(k, [b, c, east, junction], tile)
    cover(k, [d, e, junction, east], tile)
    cover(k, [e, f, south, junction], tile)
    for (const end of [south, east, e]) strip(k, end, junction, 0.125, 0.19, cap)
    strip(k, b, junction, 0.064, 0.19, 'metal:#625c53')
    return true
  },
} satisfies BuildingDetail
