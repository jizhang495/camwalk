import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { curtains } from './clareHallParts'
import { paintBlockPlan } from './homeBlockPaint'
import { blockPlans, type Opening } from './homeBlockPlan'
import { coat } from './homeFinish'
import { sheet } from './placeParts'
import { columns, out } from './places/plans/wolfsonGardens'
import { along } from './wallFrame'
import { collegeWindow, wallLight } from './wolfsonBartonParts'
import { climber, glass, hole, pierced, white } from './wychfieldParts'

const stone = 'portland:#d2c4ac'

// The inner court of Toda House. The painted door in the short return
// lies behind two square stone columns. The building has no public entry.
function portico(k: Kit) {
  const centre = 1.52
  for (const x of columns) {
    k.box(x, 1.39, out, 0.275, 2.32, 0.28, stone)
    k.box(x, 0.11, out, 0.305, 0.42, 0.305, 'portland:#b7a58f')
    k.box(x, 2.35, out, 0.34, 0.09, 0.35, stone)
  }
  // Pilaster and the tall infill above the portico, leaving the narrow
  // private passage beside the left reveal unobstructed.
  k.box(0.24, 1.17, 0.069, 0.23, 2.48, 0.14, stone)
  k.box(centre, 4.25, 0.053, 1.54, 2.79, 0.12, stone)
  k.box(1.36, 2.61, 0.505, 2.48, 0.45, 1.015, stone)
  k.box(centre, 2.86, 0.518, 2.08, 0.12, 1.07, stone)
  k.tri([0.48, 2.91, 1], [2.56, 2.91, 1], [centre, 3.47, 1], stone)
  const length = Math.hypot(1.1, 0.59)
  for (const s of [-1, 1]) {
    const x = centre + s * 1.1
    k.box(centre + s * 0.55, 3.18, 0.532, length, 0.128, 1.085, stone, 0, 0, -s * Math.atan2(0.59, 1.1))
    k.box(
      (x + centre) / 2,
      3.26,
      0.549,
      length + 0.09,
      0.056,
      1.11,
      'slate:#62676b',
      0,
      0,
      -s * Math.atan2(0.59, 1.1)
    )
  }
}

function sash(k: Kit, o: Opening, [low, top]: number[], wall: string) {
  const { x, w } = o
  const h = hole(x, w, low, top - low)
  const finish = coat(wall)
  pierced(k, [h.l, h.r], [low, top], [h], finish.tint, 0.14, finish.gain)
  glass(k, h, -0.14, {
    frame: white,
    lights: 3,
    bars: [0.25, 0.5, 0.75],
    bar: 0.036,
    tint: 'plateGlass:#a0afba',
  })
  k.box(x, low - 0.04, -0.03, 1.09, 0.08, 0.33, stone)
  k.box(x, (low + top) / 2, -0.09, 0.92, 0.046, 0.045, white)
  sheet(
    k,
    [
      [x - 0.064, top, 0.046],
      [x + 0.064, top, 0.046],
      [x + 0.11, 2.79, 0.046],
      [x - 0.11, 2.79, 0.046],
    ],
    stone
  )
  // A glimpse of the deep sill, curtains and reading light. The college
  // places four en suite rooms on this level, but the fit-out is estimated.
  curtains(k, h, x < 2 ? 0.68 : 0.33)
  k.box(x, 1.59, -0.79, 1.7, 2.26, 0.07, '#5e554a')
  for (const s of [-1, 1]) k.box(x + s * 0.81, 1.59, -0.48, 0.07, 2.26, 0.69, '#887d6f')
  k.box(x, low - 0.021, -0.46, 1.64, 0.05, 0.62, '#9f754e')
  k.box(x, top + 0.02, -0.46, 1.64, 0.05, 0.62, '#c3bca9')
  if (x > 2) {
    k.cyl(x - 0.11, 1.03, -0.46, 0.018, 0.018, 0.51, '#373736', 6)
    k.cyl(x - 0.11, 1.27, -0.46, 0.083, 0.137, 0.165, '#cdbb8f', 8)
    k.box(x, 3.13, 0.017, 1.09, 0.63, 0.047, 'portland:#bca887')
    k.box(x, 3.13, 0.049, 0.98, 0.52, 0.029, stone)
  }
}

function plommer(k: Kit) {
  // Red spandrel below the wide white dormer, a small wall plate to
  // the left of the ground-floor office, and a climber between the bays.
  for (const x of [2.865, 6.92]) k.box(x, 7.72, -2.82, 0.072, 1.68, 2.82, 'slate:#5b554e')
  k.box(4.88, 7.08, -1.36, 3.97, 0.361, 0.049, '#804c3d')
  k.box(4.88, 7.3, -1.335, 4.08, 0.073, 0.1, white)
  k.box(0.42, 1.82, 0.021, 0.42, 0.18, 0.043, '#49403a')
  k.rod(5.48, 0, 0.13, 5.87, 3.64, 0.14, 0.047, '#654633', 6)
  k.rod(5.78, 2.51, 0.11, 3.19, 5.46, 0.105, 0.029, '#715035', 5)
  climber(k, [5.08, 6.21], [0, 4.53], { seed: 3, leaves: 8, rooted: true })
  climber(k, [2.92, 5.41], [3.7, 5.82], { seed: 7, leaves: 14, thick: 0.22 })
  climber(k, [4.01, 6.63], [3.17, 5.74], { seed: 17, leaves: 12, thick: 0.158 })
}

export function gardenHouse(k: Kit, site: Feature) {
  const plan = blockPlans.get(site.id)!
  paintBlockPlan(k, plan)
  if (plan.far) return
  const isToda = site.id === 'w24620676'
  const isPlommer = site.id === 'w24620650'
  const edge = isToda ? 0 : isPlommer ? 1 : 6
  const at = (i: number, paint: () => void) =>
    along(k, site.points[i], site.points[(i + 1) % site.points.length], paint)
  if (isToda) {
    at(13, () => portico(k))
    at(1, () => wallLight(k, 1.27, 2.48))
  }
  if (site.id === 'w117302487') at(4, () => wallLight(k, 1.87, 5.03))
  at(edge, () => {
    if (isPlommer) plommer(k)
    if (site.id === 'w137260113') {
      wallLight(k, 0.47, 2.34)
      wallLight(k, 10.52, 2.34)
    }
    const wall = plan.volumes[0].walls.find((w) => w.source.includes(edge))!
    const opening = plan.options.displayWindows![edge]
    if (!Array.isArray(opening)) return
    for (const o of wall.openings) {
      if (o.floor) continue
      if (isToda) sash(k, o, opening, plan.options.wall!)
      else {
        const room = isPlommer ? (o.x < 5 ? 'office' : 'table') : o.letter === 'w' ? 'table' : 'study'
        collegeWindow(k, o, opening, plan.options.wall!, room, o.x < 4)
      }
    }
  })
}
