import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  ashlar,
  chimney,
  circle,
  course,
  fill,
  gable,
  grey,
  iron,
  lead,
  pale,
  panes,
  pierced,
  prism,
  slates,
  slate,
  warm,
  weathered,
} from '../regional/downingNorth'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { frontage, gate, lantern, parapet } from './downingBaker'
import type { BuildingDetail } from './types'

// I Staircase, west return of the North Range. The wub's March 2024
// photograph shows the portico free of the shrubs in the 2013 view.
// https://commons.wikimedia.org/wiki/File:Downing_College,_Cambridge_-_I.JPG
// https://www.ifm.eng.cam.ac.uk/uploads/Research/CIP/downing_plan.pdf
// https://dow.cam.ac.uk/current-students/faqs/accommodation-faqs
const depth = 2.35,
  shade = 'portland:#847364'

function column(k: Kit, x: number) {
  const z = -0.61
  k.box(x, 0.27, -depth / 2, 1.1, 1.1, depth + 0.04, grey)
  k.box(x, 0.84, z, 1.14, 0.08, 1.16, pale)
  for (const [y, r, h] of [
    [0.93, 0.5, 0.1],
    [1.02, 0.45, 0.08],
    [1.1, 0.48, 0.08],
  ])
    k.cyl(x, y, z, r, r, h, weathered, 16)
  k.cyl(x, 2.53, z, 0.389, 0.426, 2.78, ashlar, 16)
  k.cyl(x, 5.31, z, 0.352, 0.389, 2.78, warm, 16)
  k.cyl(x, 6.73, z, 0.393, 0.393, 0.07, weathered, 16)
  k.cyl(x, 6.84, z, 0.45, 0.375, 0.15, ashlar, 12)
  k.box(x, 7.01, z, 0.94, 0.18, 0.79, ashlar)
  // Paired Ionic scrolls, on the ends of the cushions.
  for (const s of [-1, 1]) {
    const cx = x + s * 0.37
    k.cyl(cx, 6.91, z, 0.2, 0.2, 0.83, pale, 12, Math.PI / 2)
    const turn = (inset: number) =>
      Array.from({ length: 21 }, (_, i): Vec2 => {
        const r = 0.2 - i * 0.0076 - inset,
          a = (i * Math.PI) / 5
        return [cx + s * r * Math.sin(a), 6.91 + r * Math.cos(a)]
      })
    fill(k, circle(cx, 6.91, 0.185), -0.184, shade)
    fill(k, [...turn(0), ...turn(0.044).reverse()], -0.171, ashlar)
  }
}

/** Round openwork ornament in the tympanum and the wreath and tablets below. */
function memorial(k: Kit) {
  const bronze = 'metal:#504539'
  const cy = 9.09
  fill(k, circle(0, cy, 0.53, 24), 0.044, '#453d32')
  fill(k, circle(0, cy, 0.58, 24), 0.056, shade, [circle(0, cy, 0.47, 24)])
  fill(k, circle(0, cy, 0.56, 24), 0.068, pale, [circle(0, cy, 0.5, 24)])
  // Three curling shoots on each side of the grille.
  for (const s of [-1, 1]) {
    for (const [cx, y, radius, root] of [
      [0.123, 0.25, 0.105, 0.02],
      [0.27, 0.055, 0.125, 0.056],
      [0.235, -0.15, 0.134, 0.09],
    ]) {
      const curl = (inset: number) =>
        Array.from({ length: 17 }, (_, i): Vec2 => {
          const a = Math.PI * (1 - i * 0.22)
          const r = radius * (1 - i * 0.044) - inset
          return [s * (cx + r * Math.cos(a)), cy + y + r * Math.sin(a)]
        })
      fill(
        k,
        [[s * (root - 0.016), cy - 0.4], ...curl(0), ...curl(0.026).reverse(), [s * (root + 0.016), cy - 0.4]],
        0.083,
        warm
      )
    }
  }
  k.at(0, 0, -depth, 0, () => {
    k.box(0, 1.44, 0.035, 1.24, 0.48, 0.1, warm)
    k.box(0, 1.69, 0.08, 1.32, 0.08, 0.22, pale)
    k.box(0, 2.95, 0.015, 1.31, 2.15, 0.07, warm)
    k.box(0, 2.09, 0.045, 0.82, 0.15, 0.1, bronze)
    k.box(0, 2.78, 0.055, 0.88, 1.04, 0.12, 'metal:#456969')
    fill(
      k,
      [
        [-0.054, 3.21],
        [0.054, 3.21],
        [0.043, 3.135],
        [0, 3.1],
        [-0.043, 3.135],
      ],
      0.129,
      'metal:#b4aca0'
    )
    k.box(0, 3.95, 0.24, 0.065, 0.065, 0.52, bronze)
    k.rod(0, 3.7, 0.46, 0, 4.03, 0.46, 0.025, iron)
    lantern(k, 3.53, 0.46)
    fill(k, circle(0, 5.22, 0.7, 24), 0.085, bronze, [circle(0, 5.22, 0.59, 24)])
    for (let i = 0; i < 22; i++) {
      const point = (u: number, r: number): Vec2 => [r * Math.cos(u), 5.22 + r * Math.sin(u)]
      const a = (i * Math.PI) / 11
      fill(
        k,
        [point(a - 0.16, 0.605), point(a, 0.624), point(a + 0.16, 0.69), point(a - 0.04, 0.678)],
        0.1,
        'metal:#756347'
      )
    }
    for (const s of [-1, 1]) k.box(s * 0.07, 4.49, 0.085, 0.08, 0.22, 0.07, bronze, 0, 0, s * 0.39)
  })
}

function portico(k: Kit, w: number) {
  // Steps and pedestals sit inside the mapped edge of the range.
  k.box(0, -0.06, -depth / 2, w, 0.54, depth, grey)
  k.box(0, 0.285, -(depth + 0.29) / 2, w - 0.03, 0.15, depth - 0.29, pale)
  k.box(0, 0.435, -(depth + 0.58) / 2, w - 0.06, 0.15, depth - 0.58, grey)
  for (const x of [-4.29, -1.43, 1.43, 4.29]) column(k, x)

  k.at(0, 0, -depth, 0, () => {
    const lights = [-3.13, 3.13].flatMap((x) => [1.3, 4.4].map((y) => ({ x, y, w: 1.1, h: 1.95 })))
    pierced(k, [-w / 2, w / 2], [0.44, 9.03], ashlar, lights, { seed: 95, blocks: 23 })
    for (const hole of lights) {
      panes(k, hole, 4, 5)
      k.box(hole.x, hole.y - 0.035, 0, 1.22, 0.1, 0.25, weathered)
    }
    course(k, w, [0.52, 0.87], 0.11, pale)
    for (const s of [-1, 1]) {
      const x = s * (w / 2 - 0.21)
      k.box(x, 3.98, 0.03, 0.67, 6.44, 0.44, ashlar)
      k.box(x, 0.96, 0.04, 0.86, 0.28, 0.59, weathered)
      k.box(x, 6.99, 0.065, 0.86, 0.22, 0.56, pale)
    }
    parapet(k, w, [0, 0], [])
  })
  k.box(0, 7.75, -1.2, w, 1.31, 2.55, warm)
  for (const [y, over] of [
    [7.19, 0.09],
    [7.37, 0.12],
    [7.55, 0.16],
    [8.35, 0.31],
  ])
    k.box(0, y, -1.2, w + 2 * over, 0.095, 2.55 + 2 * over, ashlar)
  // A straight stone parapet shows behind both slopes of the pediment.
  k.box(0, 9.17, -0.27, w - 0.15, 1.54, 0.42, ashlar)
  k.box(0, 9.99, -0.195, w - 0.12, 0.125, 0.36, weathered)
  k.box(0, 9.1, -0.17, w + 0.65, 0.155, 0.29, pale)
  gable(k, 5.15, 8.4, 1.88, 0.03, 0.25, ashlar)
  for (const s of [-1, 1]) {
    const eave: P3 = [s * 5.32, 8.42, 0.38],
      apex: P3 = [0, 10.37, 0.38]
    const ridge: P3 = [0, 10.37, -depth - 0.1],
      low: P3 = [s * 5.32, 8.42, -depth - 0.1]
    sheet(k, s > 0 ? [eave, low, ridge, apex] : [low, eave, apex, ridge], lead)
    k.at((s * w) / 2, 0, -depth / 2, (s * Math.PI) / 2, () => {
      k.box(0, 8.69, -0.21, depth, 0.59, 0.42, ashlar)
      parapet(k, depth, [0, 0], [0])
    })
  }
  memorial(k)
}

const northJ: Vec2 = [355.55, 331.47]
/** The 1.3 m path passes between I and J, turning into the solid outline of I at its far end. */
function passage(k: Kit, site: Feature) {
  const p = site.points
  const court = [northJ, p[1], p[2], p[4]]
  walls(
    k,
    site,
    10.04,
    ({ w }, _, i) => {
      if (i !== 0) return
      const r = w / 2
      const head = circle(0, 2.18, r, 20).slice(0, 11).reverse()
      prism(k, [...head, [r, 9.03], [-r, 9.03]], -0.32, 0, ashlar)
      k.at(0, 0, -0.32, Math.PI, () => fill(k, [...head, [r, 2.86], [-r, 2.86]], 0, ashlar))
      course(k, w, [3.66, 3.9], 0.08, ashlar)
      course(k, w, [7.42, 7.53], 0.06, ashlar)
      parapet(k, w, [0, 0], [])
    },
    court
  )
  const lid = (y: number) => court.map(([x, z]): P3 => [x, y, z])
  sheet(k, lid(2.85).reverse(), 'portland:#b0a390')
  sheet(k, lid(9.31), lead)
}

const model: BuildingDetail = {
  id: 'w13220953',
  name: 'I Staircase, Downing College',
  view: [375.427, 375.393, 369.668, 366.139, 5],
  wall: ashlar,
  roof: slate,
  eaves: 10.04,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 10) return false
    const ring = [p[8], p[7], p[4], p[2], p[1], p[0]]
    // Same datum as J and the chapel wing, across the slight fall to the north.
    const lift = k.scope === 'building' ? 0 : 0.17
    k.at(0, lift, 0, 0, () => {
      walls(
        k,
        site,
        10.04,
        (face, foot, i) => {
          const { w } = face
          const base = foot - lift
          if (i === 0) return portico(k, w)
          if (i === 1) {
            k.at(depth / 2, 0, 0, 0, () => {
              frontage(k, {
                w: w - depth,
                base,
                ends: [0, 0],
                bays: [3.98, 6.35, 8.73, 15.35, 18.53, 21.67, 24.81].map((u) => u - depth),
                pipes: [3.04, 10.19, 16.94].map((u) => u - depth),
                door: [11.88 - depth, threshold(k, site, face, 11.88 - w / 2) + 0.27 - lift],
                endGate: true,
                seed: 91,
              })
            })
          } else if (i === 2) {
            const opening = { x: 0, y: base + 0.01, w: w - 0.12, h: 2.69 - base, arch: true }
            pierced(k, [-w / 2, w / 2], [base, 9.04], ashlar, [opening], { depth: 0.2 })
            gate(k, opening)
          } else if (i === 3) {
            pierced(k, [-w / 2, w / 2], [base, 9.43], ashlar, [], { blocks: 9 })
            course(k, w, [base, 0.48], 0.035, pale)
          } else if (i === 4) {
            frontage(k, { w, base, ends: [0, 1], rear: true, bays: [1.65, 4.42, 7.09], seed: 94 })
          } else if (i === 5) {
            k.at(-depth / 2, 0, 0, 0, () => {
              frontage(k, {
                w: w - depth,
                base,
                ends: [1, 0],
                rear: true,
                seed: 95,
                bays: [1.87, 4.94, 8.09, 11.56, 14.97, 18.08, 21.17, 24.29, 27.58, 30.48, 33.14],
                door: [11.56, Math.max(base + 0.02, threshold(k, site, face, 11.56 - w / 2) + 0.05 - lift)],
                pipes: [6.54, 16.57, 25.92],
              })
            })
          }
        },
        ring
      )
      passage(k, site)
      // The hipped roof meets J over the short covered walk.
      const backing = ([x, z]: Vec2): Vec2 => [x - depth * 0.528, z - depth * 0.849]
      sheet(
        k,
        [backing(p[8]), backing(p[7]), p[4], p[2], p[1], p[0]].map(([x, z]): P3 => [x, 9.31, z]),
        lead
      )
      k.at(403.25, 0, 319.9, 0.526, () => {
        // The 1 m lidar has its longest high strip towards Kenny Court,
        // with a second local peak just above the courtyard arch.
        k.at(-53.54, 0, 0, -Math.PI / 2, () => {
          slates(k, [-13.54, 20.54], [-3.15, 3.15], [9.32, 11.5], [3.15, 3.15])
          for (const u of [-7.92, 16.02]) chimney(k, u, 0, 10.72, 12.46, 1.22, 0.97, 0)
          chimney(k, -2.85, -4.96, 9.22, 12.34, 1.22, 0.97, 0)
        })
      })
    })
    return true
  },
}
export default model
