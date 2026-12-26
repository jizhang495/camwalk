import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { plane } from '../conduitShell'
import type { Place } from '../placePainters'
import { cycleStand, glazed, pave, sheet, walls, type P3 } from '../placeParts'

// Madingley Road, radial layout, paved island and shelters. Transport
// Assessment, September 2025 §5.2.14 and Cambridge character study, 2009:
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.10_TRANSPORT-ASSESSMENT_September-2025_FINAL.pdf
// https://democracy.cambridge.gov.uk/Data/Environment%20Scrutiny%20Committee/20090623/Agenda/Item%2018%20-%20SUBURBS%20AND%20APPROACHES%20STUDIES_2.pdf
// Glazing, curved metal cover and small-scale forecourt, 14 May 2008:
// https://www.geograph.org.uk/photo/818881
// Office and waiting room with single 88 cm doors fore and aft:
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/madingley-road-park-ride
// The arm w32943258 has a 3 m EA composite fit. For all others, estimate
// heights, frame colours, allocation of the cycle racks, glazing divisions
// and entrance bays from the layout at b4224293. No current livery inferred.

const trim = 'enamel:#8c3033',
  steel = 'metal:#acb2b3',
  white = 'metal:#e0e0d7'
function office(k: Kit, site: Feature) {
  const a = site.points[3]
  k.at(a[0], 0, a[1], yawOf(a, site.points[0]), () => {
    const wall = 'stock:#bea57d'
    k.box(8.53, 1.03, -4.61, 17.06, 3.52, 9.22, wall)
    for (const s of [1, -1]) {
      k.at(8.53, 0, s > 0 ? 0 : -9.22, s > 0 ? 0 : Math.PI, () => {
        const door = s > 0 ? 2.2 : -2.2
        for (const i of [-7.2, -5.6, -4, -2.4, -0.8, 0.8, 2.4, 4, 5.6, 7.2]) {
          if (Math.abs(i - door) < 1) {
            glazed(k, door, 0.03, 1.02, 2.19, { frame: trim, lights: 1, sill: '' })
            k.box(door + 0.29, 1.1, 0.111, 0.045, 0.64, 0.065, steel)
            k.box(door, 2.43, 0.39, 1.93, 0.13, 0.84, white)
          } else if (s > 0 || i < 3) {
            glazed(k, i, 0.48, 1.49, 1.97, { frame: trim, lights: 1, transom: 0.74 })
          } else glazed(k, i, 1.74, 1.22, 0.63, { frame: steel, lights: 2 })
        }
        for (const x of [-8.17, -4.8, 0, 4.8, 8.17]) k.box(x, 1.31, 0.06, 0.115, 3.07, 0.16, trim)
        k.box(0, 2.7, 0.09, 17.1, 0.21, 0.19, trim)
      })
      k.at(8.53 * (1 + s), 0, -4.61, (s * Math.PI) / 2, () => {
        for (const x of [-3.1, -1.06, 1.06, 3.1])
          glazed(k, x, 0.61, 1.87, 1.82, { frame: trim, lights: 2, transom: 0.7 })
      })
    }
    // Shallow barrel across the long room, with glazed end lights.
    const roof = (i: number, x: number): P3 => [x, 4.04 - 1.28 * ((i - 6) / 6) ** 2, -4.61 + (i - 6) * 0.92]
    for (let i = 0; i < 12; i++) {
      const p = roof(i, -0.49),
        q = roof(i + 1, -0.49),
        r = roof(i + 1, 17.55),
        t = roof(i, 17.55)
      plane(k, [p, q, r, t], white)
      plane(
        k,
        [p, q, r, t].map(([x, y, z]): P3 => [x, y - 0.09, z]),
        steel,
        true
      )
      for (const x of [0, 17.06]) {
        const a = roof(i, x),
          b = roof(i + 1, x)
        const ring: P3[] = [a, b, [x, 2.75, b[2]], [x, 2.75, a[2]]]
        sheet(k, x ? ring : ring.reverse(), 'glass:#516571')
        k.box(x, (a[1] + 2.73) / 2, a[2], 0.11, a[1] - 2.73, 0.06, trim)
      }
      for (const x of [-0.49, 17.55]) k.rod(...roof(i, x), ...roof(i + 1, x), 0.09, steel, 6)
    }
  })
}
function service(k: Kit, site: Feature) {
  walls(k, site, 3, ({ w }, base, i) => {
    k.box(0, (base + 2.96) / 2, -0.08, w, 2.96 - base, 0.16, 'stock:#beaa87')
    k.box(0, 2.87, 0.04, w + 0.05, 0.2, 0.16, trim)
    if (i % 2 === 0) {
      for (const x of [-3.7, -1.9, 1.9, 3.7]) glazed(k, x, 1.72, 1.42, 0.68, { frame: steel, lights: 2 })
      k.box(0, 1.13, 0.036, 1.14, 2.26, 0.08, trim)
      k.box(0, 1.08, 0.081, 0.95, 2.15, 0.04, '#696e72')
      k.box(0.37, 1, 0.114, 0.14, 0.048, 0.083, steel)
    } else glazed(k, 0, 1.78, 2.64, 0.56, { frame: trim, lights: 3 })
  })
  plane(
    k,
    site.points.map(([x, z]) => [x, 2.96, z]),
    steel
  )
}

// Pair each outside arc with the edge turned in towards the ticket office.
// Each roof section takes its own azimuth, keeping the gaps between roofs
// aligned to the mapped approaches, especially the spoke to Eddington.
function shelter(inner: number[], outer: number[]) {
  return (k: Kit, b: Feature) => {
    const points = (ids: number[]) => ids.map((i) => b.points[i])
    const inside = points(inner),
      outside = points(outer)
    function at(row: Vec2[], t: number): Vec2 {
      const u = t * (row.length - 1),
        i = Math.min(Math.floor(u), row.length - 2)
      return [
        row[i][0] + (row[i + 1][0] - row[i][0]) * (u - i),
        row[i][1] + (row[i + 1][1] - row[i][1]) * (u - i),
      ]
    }
    const count = 12
    for (let i = 0; i < count; i++) {
      const cross = (u: number, v: number): P3 => {
        const a = at(inside, u / count),
          b = at(outside, u / count)
        return [a[0] + v * (b[0] - a[0]), 2.24 + 1.74 * v * (1 - v), a[1] + v * (b[1] - a[1])]
      }
      for (let j = 0; j < 4; j++) {
        const arc = [cross(i, j / 4), cross(i + 1, j / 4), cross(i + 1, (j + 1) / 4), cross(i, (j + 1) / 4)]
        plane(k, arc, white)
        plane(
          k,
          arc.map(([x, y, z]): P3 => [x, y - 0.055, z]),
          steel,
          true
        )
        if (i % 3 === 0) k.rod(...arc[0], ...arc[3], 0.047, trim, 6)
        if (i === count - 1) k.rod(...arc[1], ...arc[2], 0.047, trim, 6)
      }
      for (const v of [0, 1]) {
        k.rod(...cross(i, v), ...cross(i + 1, v), 0.057, trim, 6)
        const [x, , z] = cross(i, v)
        if (i % 3 === 0) k.box(x, 0.95, z, 0.082, 2.6, 0.082, trim)
        if (i === count - 1) {
          const [X, , Z] = cross(count, v)
          k.box(X, 0.95, Z, 0.082, 2.6, 0.082, trim)
        }
      }
      const a = at(inside, i / count),
        c = at(inside, (i + 1) / count)
      const [x, , z] = cross(i + 0.5, 0.5)
      if (i % 2 === 0) k.at(x, 0, z, yawOf(a, c), () => cycleStand(k, 0, 0))
      const [u, , v] = cross(i, 0.88),
        [U, , V] = cross(i + 1, 0.88)
      k.at((u + U) / 2, 0, (v + V) / 2, yawOf([u, v], [U, V]), () => {
        const w = Math.hypot(U - u, V - v)
        k.box(0, 1.19, 0, w, 1.88, 0.025, 'plateGlass:#8ba3aa')
        k.box(0, 0.26, 0, w, 0.06, 0.045, steel)
        k.box(0, 1.1, 0, w, 0.03, 0.042, white)
      })
    }
  }
}

export default {
  // w502868517 towards Eddington. Its mapped axis grazes the corner of
  // w322745751. Fit the flags through the existing gap to w322745725,
  // estimating the widths from the two pairs of shelter posts.
  ribbon(k, _f, index, { point, d, half }) {
    const y = -0.021
    const flags = (...ring: P3[]) => {
      for (let i = 2; i < ring.length; i++) k.tri(ring[0], ring[i - 1], ring[i], 'flags:#e3dacc')
    }
    // The short outer leg ends on the inside mitre of the loop w32943254.
    if (index)
      return flags(
        point(0, -half, y),
        point(0, half, y),
        [-2264.624, y, -1225.475],
        [-2264.647, y, -1225.498],
        [-2266.243, y, -1226.532]
      )
    const course = (s: number, centre: number, width: number) => [
      point(s / d, centre - width / 2, y),
      point(s / d, centre + width / 2, y),
    ]
    const [innerLeft, innerRight] = course(14.7, -0.79, 1.56)
    const [outerLeft, outerRight] = course(17.95, -0.36, 1.5)
    // Cut back to the edges of w502868512 and w502868518 at the waiting room.
    flags(
      [-2280.908, y, -1207.604],
      [-2280.483, y, -1207.271],
      [-2279.033, y, -1207.528],
      innerRight,
      innerLeft
    )
    flags(innerLeft, innerRight, outerRight, outerLeft)
    flags(outerLeft, outerRight, point(1, half, y), point(1, -half, y))
  },
  homes: {
    w32943257: office,
    w32943258: service,
    w322745725: shelter([9, 0, 1, 2], [8, 7, 6, 5, 4, 3]),
    w322745751: shelter([9, 0, 1, 2], [8, 7, 6, 5, 4, 3]),
    w322745803: shelter([9, 8, 7, 6, 5], [0, 1, 2, 3, 4]),
  },
  *paint(k) {
    // Backing beneath the existing paving-stone paths. Keep the turning
    // loop and every kerb, stop and mapped footway in its original layer.
    pave(
      k,
      [
        [-2298.8, -1201.6],
        [-2285.9, -1218.8],
        [-2283.2, -1229.8],
        [-2273, -1228.8],
        [-2263.1, -1221.6],
        [-2259, -1210.9],
        [-2259.8, -1199.9],
        [-2265.3, -1190.3],
        [-2278.5, -1186.7],
      ],
      -0.026,
      'herringbone:#bea996'
    )
    yield
  },
} satisfies Place
