import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { curtains, quad } from '../regional/clareHallParts'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans, type Opening } from '../regional/homeBlockPlan'
import { hole } from '../regional/wychfieldParts'
import { bistro, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Williams House. The six casements on the garden side are staggered,
// with a high sill above the kitchen worktop. The rooms stay private.
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=8
function garden(o: Opening): Opening {
  const narrow = o.letter === 'n',
    broad = o.letter === 'W'
  if (o.floor)
    return {
      ...o,
      x: narrow ? 1.84 : broad ? 7.23 : 3.94,
      w: narrow ? 0.75 : broad ? 1.29 : 1.15,
      lights: narrow ? 1 : 2,
      low: 4.31,
      top: 5.65,
    }
  return {
    ...o,
    x: narrow ? 1.47 : broad ? 8.46 : 3.78,
    w: narrow ? 0.735 : broad ? 3.36 : 1.84,
    lights: narrow ? 1 : broad ? 4 : 2,
    low: broad ? 0.95 : 1.26,
    top: narrow ? 2.61 : broad ? 2.74 : 2.69,
  }
}

// The guide places the shared kitchen downstairs. Its aspect and
// fittings are estimates. Leave the large window mostly curtained.
function kitchen(k: Kit) {
  const oak = 'wood:#ac8053',
    enamel = '#d6d5c8',
    iron = '#43423f'
  lining(k, 3.21, 2.79, 3.73, '#cfcbba', 'matte:#948d7c')
  k.box(0, 0.43, -3.37, 3.11, 0.86, 0.61, '#918778')
  k.box(0, 0.89, -3.35, 3.12, 0.06, 0.68, oak)
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.607
    k.box(x, 0.48, -3.051, 0.589, 0.725, 0.036, i === 1 ? iron : enamel)
    k.box(x, 0.759, -3.008, i === 1 ? 0.48 : 0.17, 0.023, 0.051, iron)
    if (i === 1) continue
    k.box(x, 1.87, -3.5, 0.589, 0.73, 0.353, enamel)
    k.box(x + 0.214, 1.67, -3.292, 0.019, 0.15, 0.051, iron)
  }
  k.box(0.607, 0.935, -3.331, 0.58, 0.03, 0.51, iron)
  k.box(0.607, 2.06, -3.47, 0.48, 0.53, 0.27, 'metal:#a5a39a')
  k.box(0.607, 1.811, -3.403, 0.681, 0.084, 0.47, iron)
  for (const [i, tint] of ['#526357', '#913f31', '#e4d9be'].entries()) {
    const x = -1.28 + i * 0.2
    k.cyl(x, 1.04, -3.36, 0.083, 0.083, 0.24, tint, 9)
    k.cyl(x, 1.169, -3.36, 0.087, 0.087, 0.034, oak, 9)
  }
  k.at(0.12, 0, -1.38, 0.14, () => bistro(k, oak, '#405857'))
}

function dress(k: Kit, o: Opening) {
  const { low, top, x, w } = o
  const h = hole(x, w, low, top - low)
  if (o.letter === 'w') {
    k.at(x, 0.15, -0.13, 0, () => kitchen(k))
    return
  }
  quad(k, h.l - 0.23, h.r + 0.23, low - 0.17, top + 0.17, -0.23, o.letter === 'n' ? '#575451' : '#363538')
  if (o.letter === 'W') curtains(k, h, 0.86, ['#dddcd8', '#a6ada8'])
}

export default {
  id: 'w117302489',
  name: 'Williams House, Wolfson College',
  view: [-1167.708, 648.41, -1169.75, 671, 3.62],
  eaves: 5.9,
  roofRise: 2.5,
  mass(k, site) {
    if (site.points.length !== 6) return false
    const plan = blockPlans.get(site.id)!
    const [main, ...other] = plan.volumes
    const north = main.walls.find((w) => w.source.includes(3))!
    const openings = north.openings.map(garden)
    const walls = main.walls.map((w) => (w === north ? { ...w, openings } : w))
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...other] })
    const [x, z] = site.points[3]
    k.at(x, 0, z, yawOf(site.points[3], site.points[4]), () => {
      for (const o of openings) if (!o.floor) dress(k, o)
      // Weathered plinth and the dark pipe above the low left-hand bed.
      k.box(5.74, 0.291, 0.016, 11.47, 0.584, 0.046, 'brick:#76544a')
      k.box(1.53, 0.705, 0.082, 2.29, 0.046, 0.043, 'metal:#513d35')
      k.box(2.645, 0.483, 0.082, 0.046, 0.486, 0.043, 'metal:#513d35')
    })
    return true
  },
} satisfies BuildingDetail
