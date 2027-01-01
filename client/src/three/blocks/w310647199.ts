import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { groundFloor } from '../regional/groundFloor'
import { pitchedCap } from '../regional/housing'
import { walls } from '../regional/placeParts'
import { paintWorkplace, workplacePlan } from '../regional/workplaces'
import type { BuildingDetail } from './types'

const eaves = 5.946
const roofRise = 1.949
const wall = 'stock:#d9b07d:#b19071:0.863'
const roof = 'slate:#bababe'

// Camcycle 150 (2021), left edge of the Arbury Road view. The brick
// return has a round opening beside the narrow upper lights.
// https://www.camcycle.org.uk/magazine/magazine150/article17/
function returnBay(k: Kit, edge: number) {
  k.box(edge + 1.453, 2.977, 0.132, 2.91, 5.795, 0.183, wall)
  k.box(edge + 1.453, 0.182, 0.165, 2.929, 0.298, 0.196, 'stone:#8f806d')
  k.box(edge + 1.463, 5.83, 0.166, 2.94, 0.169, 0.254, 'stone:#b8aa8b')
  for (const [z, r, colour] of [
    [0.264, 0.434, 'metal:#ddd9c7'],
    [0.297, 0.357, 'glass:#394246'],
  ] as const)
    k.cyl(edge + 1.451, 3.624, z, r, r, 0.079, colour, 18, Math.PI / 2)
  // Stop at the office sill and head, leaving the central brick pier.
  for (const x of [3.029, 3.668, 4.993, 5.654])
    k.box(edge + x, 4.599, 0.123, 0.069, 1.667, 0.118, 'metal:#75675b')
}

export default {
  id: 'w310647199',
  name: '171 Arbury Road',
  tenantUnverified: true,
  view: [709.692, -2413.291, 705.9, -2403.95, 3.217],
  wall,
  roof,
  eaves,
  roofRise,
  mass(k, site) {
    // Keep the existing office elevation, canopy, blinds and threshold.
    // The aerial and EA TL4560 agree on an unbroken pitched ridge.
    const office = workplacePlan(site, eaves, 2, site.points[1])
    if (!office || !pitchedCap(k, site, 0, eaves, roofRise, wall, roof, true)) return false
    office.wall = wall
    walls(k, site, eaves, (face, base, i) => {
      const level = foundationLevel(site)
      const ground =
        k.scope === 'building'
          ? undefined
          : groundFloor(face, level, wallProfile(face.a, face.b, level, -0.12), i === 1 ? 0 : 0.075)
      k.box(0, (base + eaves) / 2, -0.1, face.w + 0.04, eaves - base, 0.2, wall)
      paintWorkplace(k, office, { ...face, ground }, i === 1)
      if (i === 1) returnBay(k, -face.w / 2)
    })
    return true
  },
} satisfies BuildingDetail
