import { terrainHeight } from '@camwalk/shared'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { chapelFace, chapelSide, forecourt, render } from '../regional/chestertonWmcFront'
import { clubPoint, origin, yaw } from '../regional/chestertonWmcPlan'
import { clubRoom } from '../regional/chestertonWmcRoom'
import type { BuildingDetail } from './types'

// The former Wesleyan chapel, 172 High Street. The public entrance is centred
// between the second and third lancets in the CAMRA photograph of the club.
// https://camra.org.uk/pubs/chesterton-working-mens-club-cambridge-199050
const slate = 'slate:#514d4d'
const zinc = 'metal:#504f53'

function chapel(k: Kit) {
  const run = 4.079,
    eaves = 5.036,
    ridge = 9.061
  const slope = Math.hypot(run, ridge - eaves)
  for (const s of [-1, 1]) {
    // Keep the slate courses parallel to the street's two long gutters.
    const x = 4 + s * run
    const near = s === 1 ? -0.032 : -14.87,
      far = s === 1 ? -14.87 : -0.032
    const d = Math.abs(near - far)
    k.tri([x, eaves, near], [x, eaves, far], [4, ridge, far], slate, [
      [0, 0],
      [d, 0],
      [d, slope],
    ])
    k.tri([x, eaves, near], [4, ridge, far], [4, ridge, near], slate, [
      [0, 0],
      [d, slope],
      [0, slope],
    ])
    if (s === -1) chapelSide(k)
    else k.box(7.91, 2.4, -7.38, 0.18, 5.49, 14.76, render)
    k.box(x, eaves - 0.051, -7.45, 0.112, 0.148, 14.84, zinc)
    k.cyl(x, 2.32, -14.61, 0.049, 0.049, 5.25, zinc, 7)
  }
  k.rod(4, ridge, -14.87, 4, ridge, -0.037, 0.09, zinc, 8)
  k.box(4, 2.4, -14.67, 8, 5.49, 0.18, render)
  k.tri([8, 5.101, -14.76], [0, 5.101, -14.76], [4, 9.057, -14.76], render)
}

export default {
  id: 'w135762171',
  name: "Chesterton Working Men's Club",
  aliases: ['Chesterton WMC', 'CWMC', '172 High Street, Chesterton'],
  view: [1795.914, -1577.448, 1802.9, -1567, 4.2],
  eaves: 5.1,
  roofRise: 3.96,
  roof: slate,
  wall: render,
  mass(k, site) {
    if (site.points.length !== 4) return false
    const level = foundationLevel(site)
    const grade = (x: number, z: number) =>
      k.scope === 'building' ? 0 : terrainHeight(...clubPoint(x, z)) - level + 0.031
    k.at(origin[0], 0, origin[1], yaw, () => {
      chapel(k)
      chapelFace(k)
      forecourt(k, grade)
      clubRoom(k, grade)
    })
    return true
  },
} satisfies BuildingDetail
