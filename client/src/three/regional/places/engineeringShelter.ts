import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import { panel } from '../westCambridgeLabs'
import { yawOf } from '../../streetPlan'

export default {
  // Three approaches from the bend in w4195855. The departments place
  // Civil Engineering between Needham and CAPE, and the visitor parking
  // alongside the fountain. Fit the landings to the 16 Dec 2026 outlines.
  // The paving extents and joint lines are estimates, with no change to
  // access rights or the private rectangle w161871536.
  // https://www.construction.cam.ac.uk/contact
  // https://elec.eng.cam.ac.uk/contact-us/location-and-map/
  *paint(k) {
    const flags = 'flags:#cec4b4'
    // West forecourt of Roger Needham, opposite the end of the cross path.
    pave(
      k,
      [
        [-1680.1, -797.9],
        [-1657.4, -804.9],
        [-1659.6, -797.1],
        [-1680.7, -794.5],
      ],
      -0.022,
      flags
    )
    yield
    // Follow the side street to the pair of fins flanking the main drum.
    // Return to the existing asphalt at the bend of w502369625. Keep
    // the strip clear of the projection at the south end of the labs.
    pave(
      k,
      [
        [-1686.1, -770.7],
        [-1605.6, -752.2],
        [-1605, -754.7],
        [-1591.2, -751.1],
        [-1593.3, -742.9],
        [-1597, -743.87],
        [-1604.3, -711.24],
        [-1607, -711.94],
        [-1599.8, -744.6],
        [-1607.1, -746.5],
        [-1606.5, -749],
        [-1686.9, -767.5],
      ],
      -0.022,
      flags
    )
    yield
    // Return the aggregate to CAPE entrance W048-A (n1738329977) on
    // the short wall. Leave the grass on the outer curve by The Green.
    pave(
      k,
      [
        [-1698.1, -728.5],
        [-1682.6, -720.5],
        [-1679.35, -714.9],
        [-1674.2, -713.7],
        [-1670.2, -712.7],
        [-1671.5, -708.05],
        [-1675.4, -708.24],
        [-1689.1, -711.68],
        [-1699.1, -724.9],
      ],
      -0.022,
      'aggregate:#c2b6a0'
    )
  },
  // Scalloped outline west of the clean rooms. EA 2022 composite TL4055,
  // flight P_10771 on 11 Dec 2019. Last returns minus terrain, 1 m inside
  // the OSM ring, give two peaks and a saddle midway between vertices 3
  // and 13. The folds, screened sides, eaves and metal finish are estimates.
  // https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_last_return_dsm/2022/1/TL4055
  // https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_dtm/2022/1/TL4055
  homes: {
    w161871538(k, { points }) {
      const west: P3 = [-1679.91, 5.41, -742.37]
      const east: P3 = [-1672.94, 5.25, -741.17]
      const saddle: P3 = [-1676.2, 4.45, -741.6]
      const steel = 'metal:#929897'
      const light = 'metal:#adb5b4'
      points.forEach((a, i) => {
        const b = points[(i + 1) % points.length]
        const w = Math.hypot(b[0] - a[0], b[1] - a[1])
        const y = i % 2 ? 2.72 : 2.97
        const end = i % 2 ? 2.97 : 2.72
        const peak = i >= 3 && i < 13 ? east : west
        const rim: P3 = [a[0], y, a[1]]
        k.tri(rim, [b[0], end, b[1]], peak, i % 2 ? light : steel)
        if (i === 3 || i === 13) {
          k.tri(saddle, rim, peak, steel)
          k.tri(rim, saddle, peak === east ? west : east, light)
        }
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
          k.box(0, 1.16, -0.058, w, 2.6, 0.11, 'metal:#596669')
          k.box(-w / 2, y / 2 - 0.09, 0, 0.115, y + 0.18, 0.13, steel)
          for (let j = 0; j < 8; j++) panel(k, 0, 0.4 + 0.24 * j, 0.025, w - 0.098, 0.125, steel)
          k.box(0, 2.47, 0.012, w, 0.121, 0.16, steel)
        })
      })
    },
  },
} satisfies Place
