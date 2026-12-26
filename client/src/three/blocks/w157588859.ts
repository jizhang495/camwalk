import type { BuildingDetail } from './types'
import { apron, attic, cornice, courtBay, lights, mainCourses, plainTile, stack } from './cathsCourts'
import { drain } from './garretWindows'

// The 1681 range is set behind the north face of the Ramsden Building.
// Garden elevation, Hills & Saunders, reproduced in G F Browne (1902):
// https://archive.org/details/stcatharinescoll00browrich/page/n176/mode/1up
export default {
  id: 'w157588859',
  name: 'St Catharine’s Old Lodge court front',
  view: [-64.232, 117.03, -59.532, 137.969, 5.94],
  wall: 'brick:#d39780',
  roof: plainTile,
  facade(k, { w, h, yaw }) {
    if (Math.cos(yaw) < -0.9) {
      mainCourses(k, w, h)
      apron(k, w, h, 2.657)
      // The gate is offset towards the west range. Attic pediments
      // alternate between segmental and triangular over this elevation.
      const bays = [-9.693, -7.041, -4.39, -1.743, 0.919, 3.554, 6.276, 9.308]
      bays.forEach((x, i) => {
        courtBay(k, x, i === 6)
        attic(k, x, h, i % 2 === 0 ? 'round' : 'gable')
      })
      for (const x of [-8.318, 8.126]) {
        stack(k, x, 17.066, -4.072)
        drain(k, x, h)
      }
    } else if (Math.cos(yaw) > 0.9) {
      cornice(k, w, h)
      apron(k, w, h, 2.657)
      const bays = [-9.641, -7.271, -4.948, -2.086, 0.783, 3.705, 6.672, 9.592]
      bays.forEach((x, i) => {
        if (i === 2 || i === 7) {
          k.box(x, 1.59, 0.032, 1.574, 3.196, 0.17, 'stone:#d5c2a2')
          k.box(x, 1.478, 0.126, 1.235, 2.979, 0.084, 'wood:#59332a')
          for (const y of [0.782, 2.141]) k.box(x, y, 0.174, 0.937, 1.125, 0.046, 'wood:#3e2921')
          k.box(x + 0.407, 1.241, 0.191, 0.098, 0.211, 0.101, 'metal:#cea766')
        } else {
          lights(k, x, 2.96, 1.477, 2.494)
          k.box(x, 0.426, 0.051, 1.181, 0.561, 0.132, 'leaded:#44372c')
        }
        if (i === 2) lights(k, x, 9.285, 1.395, 2.395)
        else {
          lights(k, x, 7.268, 1.477, 2.698)
          lights(k, x, 11.161, 1.477, 1.816)
        }
        attic(k, x, h, 'gable')
      })
      // A narrow stack rises from the garden pitch, between dormers.
      stack(k, -0.617, 17.783, -1.455, 1)
      for (const x of [-8.471, 8.167]) drain(k, x, h)
    }
    return true
  },
} satisfies BuildingDetail
