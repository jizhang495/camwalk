import { wallProfile } from '../foundations'
import { later, type Kit } from '../kit'
import { bow, casementDetails, coping, head, sill } from '../regional/causewaysideBays'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans, type Opening } from '../regional/homeBlockPlan'
import { coat } from '../regional/homeFinish'
import { toWorld } from '../regional/homePlan'
import { stack } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D01 B620. N Chadwick, January and May 2014, March 2016.
// https://www.geograph.org.uk/photo/3837617 and /photo/4124247
// https://www.geograph.org.uk/photo/5024288 and /photo/5024289
// The five flat-roofed porches belong to the private staircases.
function porch(k: Kit, x: number, base: number) {
  const paint = 'render:#eeeade'
  const red = '#842f2a'
  k.box(x, 1.23 + base / 2, 0.1, 2.86, 2.46 - base, 0.16, paint)
  k.box(x, 1.25, 0.19, 1.42, 2.35, 0.045, '#493027')
  for (const side of [-1, 1]) {
    k.box(x + side * 1.14, 1.22 + base / 2, 0.24, 0.52, 2.44 - base, 0.28, paint)
    k.box(x + side * 0.334, 1.12, 0.218, 0.652, 2.04, 0.033, red)
    k.box(x + side * 0.071, 1.05, 0.257, 0.025, 0.24, 0.048, 'metal:#c6b18b')
  }
  k.box(x, 2.265, 0.218, 1.32, 0.18, 0.033, '#562723')
  k.box(x, 0, 0.36, 1.65, 0.17, 0.71, 'stone:#a9a49a')
  k.box(x, 2.49, 0.44, 3.7, 0.19, 0.9, paint)
  k.box(x, 2.62, 0.45, 3.77, 0.081, 0.95, 'metal:#595964')
  k.box(x, 2.7, 0.4, 3.46, 0.1, 0.83, 'metal:#666366')
}

// Flue positions from the Environment Agency TL4055 1 m returns.
// The north-west pair rises well above the others at the roundabout.
function chimneys(k: Kit, edge: number, top: number) {
  const brick = 'brick:#96634a'
  if (edge === 6) {
    for (const x of [14.9, 32, 48.7, 62.6]) stack(k, x, -1.5, top - 0.45, top + 0.42, brick)
  } else if (edge === 2) {
    stack(k, 2.13, -0.45, top - 0.45, top + 0.48, brick, 1)
  } else if (edge === 5) {
    k.box(5.5, top + 0.2, -0.58, 0.88, 1.3, 0.74, brick)
    k.box(5.5, top + 0.84, -0.58, 0.98, 0.12, 0.82, 'stone:#aaa193')
    for (const x of [5.32, 5.68]) {
      k.cyl(x, top + 1.72, -0.58, 0.126, 0.134, 1.77, '#995941', 8)
      k.cyl(x, top + 2.61, -0.58, 0.14, 0.14, 0.06, '#743d2e', 8)
    }
  }
}

function casement(o: Opening): Opening {
  if (o.letter === 'T') return o
  const small = o.letter === 's'
  const wide = o.letter === 'W'
  return {
    ...o,
    w: small ? 0.69 : wide ? 2.06 : 1.02,
    lights: wide ? 3 : 2,
    low: o.level + (small ? 1.42 : sill),
    top: o.level + head,
  }
}

export default {
  id: 'w87043727',
  name: 'Causewayside 1–30, Darwin College',
  view: [-207, 665, -222, 644, 4.5],
  eaves: 8.6,
  roofRise: 0,
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [main, ...others] = plan.volumes
    const walls = main.walls.map((wall) => {
      const edge = wall.source[0]
      if (![1, 2, 5, 6].includes(edge)) return wall
      const a = toWorld(plan.frame, wall.p)
      const b = toWorld(plan.frame, wall.q)
      const base = k.scope === 'district' ? wallProfile(a, b, plan.datum, -0.12).base : 0
      const brick = coat(wall.patches[0].finish)
      // Preserve the open passage on edge 1 and the block's entire
      // service side. Omit the kit's splayed ends and standard canopies
      // only where the private curved bows and red doors stand.
      const openings = wall.openings.filter((o) => o.letter !== 'C' && o.letter !== 'D').map(casement)
      const patches = wall.patches.map((p) => ({ ...p, y0: base }))
      const { x1, y0 } = wall.stretches[0]
      k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        for (const { letter, x } of wall.openings) {
          if (letter === 'C')
            later(k, () => bow(k, x, main.options.bay!, main.floors, base, brick, x > 30 && x < 38))
          if (letter === 'D') porch(k, x, base)
        }
        for (const o of openings) if (o.letter !== 'T') casementDetails(k, o, brick)
        coping(k, x1, y0)
        chimneys(k, edge, y0)
        if (edge === 2 || edge === 5)
          k.sign(x1 / 2, 5.59, 0.044, 3.78, 0.43, 'CAUSEWAYSIDE', 'transparent', '#8f342e', 0, {
            font: 'Arial,sans-serif',
            height: 0.82,
            border: false,
          })
      })
      return { ...wall, openings, patches }
    })
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...others] })
    return true
  },
} satisfies BuildingDetail
