import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import { panel } from '../westCambridgeLabs'
import { rigid, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import plan from './plans/engineeringShelter'

// Two slim posts on the grass between the bulbs and w4195855. Only the backs,
// fixings and plate outlines are visible from The Green. The legends are unknown.
function signBack(k: Kit, x: number, z: number, paired: boolean) {
  const pole = 'metal:#c5c9c7'
  const back = 'enamel:#898e8e'
  const top = paired ? 2.13 : 2.96
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, -1.34, () => {
      k.cyl(0, top / 2 - 0.06, 0, 0.038, 0.038, top + 0.12, pole, 10)
      k.cyl(0, top, 0, 0.04, 0.04, 0.018, back, 10)
      const rail = (y: number, width: number) => {
        k.box(0, y, -0.047, width, 0.033, 0.023, pole)
        k.cyl(0, y, 0, 0.043, 0.043, 0.038, pole, 10)
      }
      if (paired) {
        k.box(0, 1.84, -0.07, 0.54, 0.46, 0.025, back)
        k.cyl(0, 1.31, -0.07, 0.26, 0.26, 0.025, back, 20, Math.PI / 2)
        for (const y of [1.68, 2]) rail(y, 0.51)
        for (const y of [1.18, 1.44]) rail(y, 0.4)
      } else {
        k.box(0, 2.36, -0.07, 0.58, 0.94, 0.025, back)
        for (const y of [2.03, 2.69]) rail(y, 0.46)
      }
    })
  )
}

// A strip of fabric between two ties. It drops steeply off the collar and
// flattens towards the edge. Across the waist the high end is the saddle.
function sail(k: Kit, a: P3, b: P3, peak: P3, waist = false) {
  const ray = (t: number) => {
    const f = a[1] > b[1] ? t * t : 1 - (1 - t) ** 2
    const edge = a[1] + (b[1] - a[1]) * f
    const top = peak[1] - 0.04
    return [0, 0.09, 0.25, 0.44, 0.68, 1].map((r): P3 => {
      const u = Math.max(0, (r - 0.08) / 0.92)
      return [
        peak[0] + (a[0] + (b[0] - a[0]) * t - peak[0]) * r,
        top + (edge - top) * (u + 0.7 * u * (1 - u)),
        peak[2] + (a[2] + (b[2] - a[2]) * t - peak[2]) * r,
      ]
    })
  }
  const steps = waist ? 4 : 2
  const fabric = '#f5f4eb'
  let left = ray(0)
  for (let j = 1; j <= steps; j++) {
    const right = ray(j / steps)
    for (let i = 1; i < left.length; i++) {
      k.tri(left[i], right[i], left[i - 1], fabric)
      if (i > 1) k.tri(right[i], right[i - 1], left[i - 1], fabric)
    }
    if (!waist) {
      const p = left[left.length - 1]
      const q = right[right.length - 1]
      const hem: P3 = [p[0], p[1] - 0.045, p[2]]
      k.tri(hem, [q[0], q[1] - 0.045, q[2]], q, '#deded6')
      k.tri(hem, q, p, '#deded6')
    }
    left = right
  }
}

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
    yield
    // Hugh Venables, 4 Mar 2024, looking north-east across the forecourt.
    // https://www.geograph.org.uk/photo/7723576
    // South edge meets the CAPE apron above, west edge tucks under w4195855.
    // The split between parking and flags is estimated from the entrance return.
    pave(
      k,
      [
        [-1696.426, -727.636],
        [-1694, -736.4],
        [-1686.1, -736.6],
        [-1673.6, -733.95],
        [-1676.7, -721.9],
        [-1682.6, -720.5],
      ],
      -0.022,
      'aggregate:#a29e95'
    )
    // Meet the entire west door bay on edge 27 of w4195927 and both returns.
    pave(
      k,
      [
        [-1673.6, -733.95],
        [-1669.5, -734.5],
        [-1667.8, -734.1],
        [-1669.3, -728.2],
        [-1670.4, -728.5],
        [-1674.2, -713.7],
        [-1679.35, -714.9],
        [-1682.6, -720.5],
        [-1676.7, -721.9],
      ],
      -0.022,
      'flags:#b8b1a4'
    )
    yield
    // Low returns along the west and south margins, with a russet clipped
    // crown in the March view. The eastern end is obscured by parked cars.
    for (const [, line, depth, height] of plan.walls) clippedHedge(k, line, height, depth, '#bd6837', 1.35)
    yield
    // Flush square pits aligned with the row, set into the apron below the trunks.
    for (const [x, z] of plan.trees) {
      pave(
        k,
        [
          [x - 0.38, z - 0.65],
          [x + 0.65, z - 0.38],
          [x + 0.38, z + 0.65],
          [x - 0.65, z + 0.38],
        ],
        -0.009,
        'aggregate:#615845'
      )
    }
    signBack(k, -1705.55, -709.5, false)
    signBack(k, -1705.2, -707.72, true)
  },
  // Scalloped outline west of the clean rooms. EA 2022 composite TL4055,
  // flight P_10771 on 11 Dec 2019. Last returns minus terrain, 1 m inside
  // the OSM ring, give two peaks and a saddle midway between vertices 3
  // and 13. The fabric curves, screened sides and collar sizes are estimates.
  // https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_last_return_dsm/2022/1/TL4055
  // https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_dtm/2022/1/TL4055
  homes: {
    w161871538(k, { points }) {
      const west: P3 = [-1679.91, 5.41, -742.37]
      const east: P3 = [-1672.94, 5.25, -741.17]
      const saddle: P3 = [-1676.2, 4.45, -741.6]
      const steel = 'metal:#687173'
      for (const [x, y, z] of [west, east]) k.cyl(x, y - 0.06, z, 0.5, 0.58, 0.12, 'enamel:#bfc4c0', 12)
      points.forEach((a, i) => {
        const b = points[(i + 1) % points.length]
        const w = Math.hypot(b[0] - a[0], b[1] - a[1])
        const y = i % 2 ? 2.48 : 2.69
        const end = i % 2 ? 2.69 : 2.48
        const peak = i >= 3 && i < 13 ? east : west
        const rim: P3 = [a[0], y, a[1]]
        sail(k, rim, [b[0], end, b[1]], peak)
        if (i === 3 || i === 13) {
          sail(k, saddle, rim, peak, true)
          sail(k, rim, saddle, peak === east ? west : east, true)
        }
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
          k.box(0, 0.94, -0.058, w, 2.18, 0.11, 'enamel:#45504f')
          k.box(-w / 2, y / 2 - 0.09, 0, 0.09, y + 0.18, 0.11, steel)
          for (let j = 0; j < 8; j++) panel(k, 0, 0.32 + 0.218 * j, 0.025, w - 0.098, 0.056, 'enamel:#626d6d')
          k.box(0, 2.055, 0.012, w, 0.1, 0.14, steel)
        })
      })
    },
  },
} satisfies Place
