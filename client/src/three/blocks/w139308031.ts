import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import type { Vec2 } from '../../geo'
import {
  arch,
  cornice,
  courtStone,
  gate,
  ketton,
  pitch,
  ranges,
  riverfront,
  riverStone,
  roof,
  sash,
  sides,
  stack,
} from './clareOldCourt'

// South range and the *south half* of the west one, including both faces of
// the cross-gate. The real gate is almost at the mapped Lodge party wall.
// https://www.cambridge2000.com/cambridge2000/html/0002/P2260190.html
// https://www.cambridge2000.com/cambridge2000/html/0005/P5311030.html
function riverGate(k: Kit, court: boolean) {
  const { ketton, trim, weathered } = court ? courtStone : riverStone
  gate(k, false, court)
  k.box(0, 8.117, -0.03, 5.486, 6.638, 0.174, ketton)
  sash(k, 0, 5.947, 1.202, 1.803, court ? undefined : 9)
  sash(k, 0, 9.311, 1.207, 1.804, court ? undefined : 9)
  for (const s of sides) {
    const x = s * 2.112
    k.box(x, 7.92, 0.135, 0.572, 6.36, 0.302, trim)
    for (const y of [4.879, 10.89]) k.box(x, y, 0.182, 0.79, 0.265, 0.349, ketton)
    if (!court) for (let j = 0; j < 10; j++) k.box(x, 5.338 + j * 0.539, 0.255, 0.72, 0.494, 0.207, ketton)
  }
  k.box(0, 11.319, 0.132, 5.706, 0.282, 0.492, trim)
  if (court) {
    arch(k, 0, 7.148, 0.211, 1.037, 0.425, 0.138, ketton)
    k.box(0, 7.127, 0.119, 2.358, 0.138, 0.408, trim)
    k.box(0, 12.795, -0.375, 3.161, 2.687, 0.948, ketton)
    k.box(0, 12.297, 0.112, 1.034, 1.515, 0.104, weathered)
    arch(k, 0, 13.054, 0.164, 0.517, 0.522, 0.175, weathered)
    for (const s of sides) {
      k.box(s * 1.219, 12.732, 0.135, 0.285, 2.364, 0.344, trim)
      k.box(s * 1.887, 11.986, 0.09, 1.627, 0.239, 0.334, trim, 0, 0, -s * 0.563)
      k.cyl(s * 2.199, 12.272, 0.079, 0.136, 0.201, 0.478, ketton, 8)
    }
    arch(k, 0, 14.084, 0.114, 1.531, 0.531, 0.163, ketton, trim, false, 0.955)
    k.box(0, 14.092, 0.099, 3.573, 0.195, 0.464, trim)
  } else {
    arch(k, 0, 11.365, 0.143, 2.537, 1.309, 0.273, weathered, trim, false, 1.259)
    for (const s of sides) k.box(s * 0.653, 11.919, 0.163, 1.26, 0.167, 0.211, trim, 0, 0, -s * 0.325)
    k.cyl(0, 12.01, 0.225, 0.374, 0.374, 0.231, trim, 8, Math.PI / 2)
  }
}

export default {
  id: 'w139308031',
  name: 'Clare College south range and river gate',
  view: [-212.31, -113.61, -189.1, -115.92, 6.54],
  wall: ketton,
  roof,
  eaves: cornice,
  roofRise: 0,
  facade(k, { w, x, z, yaw }) {
    if (w > 40) {
      // The stair is exactly on the north-south walk across the two lawns.
      if (z < -100) ranges(k, 0, w, 15, 2, 'centre')
      else ranges(k, 0, w, 17, 2, undefined, 2.17)
    } else if (x < -187 && w > 20) {
      // Bisect the slight change in bearing at the mapped threshold.
      k.at(-w / 2, 0, 0.012, 0.0275, () => riverGate(k, false))
      riverfront(k, 1.438, w - 2.876, 7, 10)
    } else if (x > -181 && Math.sin(yaw) > 0.97 && w > 18) {
      const axis = w / 2 - 1.929
      k.at(axis, 0, 0.006, 0, () => riverGate(k, true))
      ranges(k, -2.363, w - 4.726, 5, 2, 'left')
    }
    return true
  },
  extra(k, { points: p }) {
    // Continue the two ridge lines through the two separate survey seams.
    const corner: Vec2 = [-182.89, -96.77],
      east: Vec2 = [-131.825, -101.33],
      north: Vec2 = [-184.725, -118.365]
    pitch(k, p[8], p[7], corner, east, 2.54)
    pitch(k, p[6], p[4], east, corner, 2.54)
    pitch(k, p[11], p[8], north, corner, 2.54)
    pitch(k, p[4], p[0], corner, north, 2.54)
    // On the bridge sightline the last shaft returns along the southern
    // ridge and just clears the third. The second stands behind the gate.
    // https://www.geograph.org.uk/photo/7734769
    stack(k, -179.72, -97.42, 17.81, riverStone)
    stack(k, -184.483, -108.17, 18.1, riverStone)
    stack(k, -184.68, -116.435, 18.54, riverStone)
    stack(k, -155.154, -98.622, 17.516)
  },
} satisfies BuildingDetail
