import { terrain, type Kit } from '../../kit'
import { estateRail } from '../eddingtonGround'
import { column, roundel } from '../madingleyFurniture'
import { dropped, kerb, lip, low, strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { gravelUV, pave, shrub } from '../placeParts'
import { thicket, tuft } from '../ruralParts'
import { lamps, limits, peg, rails, shrubs } from './plans/girtonCollegeVerge'
import { at, line, yaw } from './plans/northwestRoadside'

// Grange Drive to Girton Corner. Three lanes including an inbound bus lane
// on w3791922, w1328845510 and w53166350 in December 2026 OSM.
// The Eddington Transport Assessment of September 2025 §5.2.13
// also records this lane. The widths, broken paint,
// lamp and speed sign positions are estimates. Taper into the adjoining
// widths and keep the separately mapped shared path w396911690 alongside.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.10_TRANSPORT-ASSESSMENT_September-2025_FINAL.pdf#page=38
// The Grange and Orchard drives are open across the rail and the bus
// lane. Their returns, and the open field edge west of Orchard Drive,
// follow the gaps in the last-return survey.
const west = {
  north: line(
    -663,
    -37.31,
    -644.36,
    -36.42,
    -609,
    -31.42,
    -587.6,
    -29.07,
    -566.55,
    -27.87,
    -491.17,
    -24.56,
    -484.85,
    -24.4
  ),
  south: line(
    -663.22,
    -27.93,
    -644.55,
    -26.48,
    -608.92,
    -22.57,
    -587.91,
    -20.7,
    -566.55,
    -18.3,
    -491.18,
    -15.07,
    -484.88,
    -15.21
  ),
  gates: [at(-609.14, -31.59), at(-485, -24.49)],
  drives: line(-662.61, -27.9, -490.24, -15.16),
}
const orchard = {
  north: line(-484.85, -24.4, -440.82, -21.98, -409, -19.19, -383.13, -16.59, -349.5, -13.21),
  south: line(-484.88, -15.21, -441.13, -12.19, -409.84, -10.49, -383, -7.74, -350.23, -4.23),
  gates: [at(-485, -24.4)],
  drives: [at(-386.54, -7.73)],
}
const tower = {
  north: line(
    -349.5,
    -13.21,
    -342.2,
    -12.19,
    -317,
    -10.81,
    -284.96,
    -8.67,
    -269.15,
    -8.16,
    -203.12,
    -5.64,
    -164.76,
    -4.87,
    -120,
    -5.74,
    -91.17,
    -4.55
  ),
  south: line(
    -350.23,
    -4.23,
    -315,
    -1.23,
    -285.1,
    1.34,
    -269.5,
    1.74,
    -203.54,
    4.74,
    -164.76,
    5.48,
    -90.94,
    3.45
  ),
  gates: [at(-342.12, -12.15)],
  drives: line(
    -347.43,
    -3.91,
    -309.17,
    -0.74,
    -271.98,
    1.71,
    -244.21,
    2.8,
    -199.5,
    4.79,
    -161.91,
    5.46,
    -131.42,
    4.57,
    -111.73,
    4.05
  ),
}
const worn = 'marking:#d4d0c5'

function asphalt(k: Kit, { north, south, drives, gates }: typeof tower) {
  pave(k, [...north, ...[...south].reverse()], -0.012, 'asphalt:#bcb7ae')
  kerb(k, low(dropped(north, gates, 2.68), 0.25), -1, false, 'portland:#908f8b')
  const edge = low(dropped(south, drives, 1.78), 0.23)
  kerb(k, edge, 1, false, 'portland:#908f8b')
  lip(k, edge, 1, 1.88, 0.002, 'asphalt:#a79e91')
}

// Beyond the pavement the EA ground model drops into open fields by
// about 1.8 m at Grange Drive, tapering to 20 cm near Orchard Drive.
// Mark the grassy shoulder without continuing the hedge across it.
function bank(k: Kit) {
  const edge = west.south.slice(1, -1)
  terrain(k, () => strip(k, edge, 1.88, 5.2, 0.002, -0.038, 'grass:#93a65a'))
  for (let i = 1; i < edge.length; i++) {
    const [x, z] = edge[i - 1]
    const [u, v] = edge[i]
    const n = Math.ceil(Math.hypot(u - x, v - z) / 0.66)
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      const d = 2.76 + 0.56 * Math.sin(j * 2.51)
      const h = 0.27 + 0.11 * Math.cos(j * 3.29)
      tuft(k, x + (u - x) * t - d * 0.607, z + (v - z) * t + d * 0.795, h, j % 3 ? '#778945' : '#9c9e4d')
    }
  }
}

function markings(k: Kit) {
  // Across the private drives the lane edge breaks into shorter dashes.
  stripe(
    k,
    line(
      -662.6,
      -31.07,
      -644.6,
      -29.88,
      -609,
      -25.61,
      -587.6,
      -23.56,
      -566.55,
      -21.54,
      -491.18,
      -18.35,
      -484.88,
      -18.4,
      -440.91,
      -15.59,
      -409.47,
      -13.48,
      -349.85,
      -7.34
    ),
    0,
    0.119,
    worn,
    2,
    4
  )
  stripe(k, line(-660.3, -34.13, -644.55, -33.17, -617.82, -29.78), 0, 0.22, worn)
  stripe(k, line(-617.82, -29.78, -602.42, -27.82), 0, 0.19, worn, 1.3, 1.37)
  stripe(k, line(-602.42, -27.82, -587.6, -26.27, -566.55, -24.68, -492.24, -21.54), 0, 0.22, worn)
  stripe(k, line(-492.24, -21.54, -478.93, -21.08), 0, 0.19, worn, 1.3, 1.37)
  stripe(k, line(-478.93, -21.08, -440.91, -18.82, -409.4, -16.37, -349.68, -10.27), 0, 0.22, worn)
  // Keep Tower Drive flush to the carriageway. The edge of the bus lane
  // is just below the outside edge of the cycle track through the turn.
  pave(k, line(-346.7, -12.16, -344.04, -14.97, -340.01, -14.86, -336.91, -11.85), -0.013, 'asphalt:#ada69c')
  // A short warning line where the opposing lanes part.
  stripe(
    k,
    line(-349.85, -7.34, -319, -4.73, -284.9, -2.06, -269.3, -1.68, -203.33, 1.39, -164.76, 2.15, -102, -0.2),
    0,
    0.119,
    worn,
    2,
    4
  )
  stripe(k, line(-102, -0.2, -88, -0.59), 0, 0.12, worn, 3.3, 1.2)
  stripe(k, line(-349.68, -10.27, -342.2, -9.41, -334.3, -8.89, -317.08, -7.78), 0, 0.22, worn, 2.1, 1.95)
  stripe(
    k,
    line(-317.08, -7.78, -284.94, -5.41, -269.3, -4.91, -203.33, -2.18, -164.76, -1.79, -131.3, -2.23),
    0,
    0.22,
    worn
  )
  stripe(k, line(-131.3, -2.23, -118.1, -3.96, -109.74, -5.24), 0, 0.22, worn, 1.81, 1.9)
}

// Elongated road stencil. +u is the direction of travel, +v is the
// driver's right. Each pair is a point in a two-metre letter.
const letters: Record<string, number[][]> = {
  B: [
    [0, 0, 1.9, 0, 1.9, 0.33, 1.78, 0.4, 1.11, 0.4, 0.95, 0.28, 0.78, 0.4, 0.11, 0.4, 0, 0.33, 0, 0],
    [0.95, 0, 0.95, 0.28],
  ],
  U: [[1.9, 0, 0.17, 0, 0, 0.11, 0, 0.29, 0.17, 0.4, 1.9, 0.4]],
  S: [[1.9, 0.4, 1.9, 0.09, 1.78, 0, 1.1, 0, 0.84, 0.4, 0.11, 0.4, 0, 0.29, 0, 0]],
  L: [[1.9, 0, 0, 0, 0, 0.4]],
  A: [
    [0, 0, 1.9, 0.16, 1.9, 0.25, 0, 0.4],
    [0.71, 0.07, 0.71, 0.35],
  ],
  N: [[0, 0, 1.9, 0, 0, 0.4, 1.9, 0.4]],
  E: [
    [0, 0.4, 0, 0, 1.9, 0, 1.9, 0.4],
    [0.95, 0, 0.95, 0.29],
  ],
}
function legend(k: Kit, u: number, v: number, slope: number) {
  for (const [i, word] of ['BUS', 'LANE'].entries())
    for (const [j, glyph] of [...word].entries()) {
      const x = u + 2.53 * i
      const z = v + (j - (word.length - 1) / 2) * 0.58 - 0.2
      for (const stroke of letters[glyph]) {
        const run = Array.from({ length: stroke.length / 2 }, (_, p) => {
          const a = x + stroke[p * 2]
          return at(a, z + (a - u) * slope + stroke[p * 2 + 1])
        })
        stripe(k, run, 0, 0.088, worn)
      }
    }
}

// Eddington landscape assessment, p.24, VP33a (1 April 2025). The dark
// return over the dropped kerb opens into a broader gravel turning area
// with a low post on its inner side. Retain the piers, trees and door.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ESVOL2_LVIA_SEPTEMBER-2025_part_4.pdf#page=24
function drive(k: Kit) {
  pave(k, line(-163.93, 7.28, -160.19, 7.26, -160.38, 10.68, -163.97, 10.47), -0.008, 'asphalt:#918e85')
  pave(
    k,
    line(
      -163.94,
      10.46,
      -160.38,
      10.68,
      -161.18,
      20.1,
      -161.98,
      23.05,
      -158.06,
      25.57,
      -156.99,
      34.31,
      -175.96,
      32.86,
      -175,
      25.01,
      -168.6,
      22.75,
      -165.1,
      19.83
    ),
    -0.006,
    'looseGravel:#b9a98d',
    gravelUV
  )
  // The door at edge 9 of w171764962 otherwise has no approach.
  // Estimate a gravel path from the dropped kerb, clear of both trees.
  pave(
    k,
    line(
      -245.73,
      5.39,
      -242.62,
      5.42,
      -242.51,
      20.65,
      -233.71,
      29.12,
      -233.71,
      33.76,
      -235.17,
      33.67,
      -235.07,
      30.01,
      -245.44,
      20.86
    ),
    -0.013,
    'aggregate:#b9ab91',
    gravelUV
  )
  const [x, z] = at(...peg)
  k.at(x, 0, z, yaw, () => {
    k.cyl(0, 0.27, 0, 0.073, 0.089, 0.67, 'matte:#9e865f', 9)
    k.cyl(0, 0.61, 0, 0.043, 0.076, 0.07, 'matte:#ac9b7f', 9)
  })
}

export default {
  *paint(k) {
    for (const road of [west, orchard, tower]) {
      terrain(k, () => asphalt(k, road))
      yield
    }
    terrain(k, () => markings(k))
    yield
    terrain(k, () => {
      legend(k, -634.24, -33.5, 0.112)
      legend(k, -547.14, -25.44, 0.041)
      legend(k, -448.12, -20.79, 0.062)
      legend(k, -304, -8.59, 0.077)
      legend(k, -218.3, -4.67, 0.04)
      legend(k, -157.06, -3.45, -0.019)
    })
    yield
    terrain(k, () => drive(k))
    yield
    bank(k)
    yield
    terrain(k, () => {
      for (const [u, v, face] of lamps) column(k, ...at(u, v), yaw + face)
      for (const p of limits) roundel(k, ...at(...p), yaw - Math.PI / 2, 30, 40)
    })
    yield
    for (const rail of rails)
      for (let i = 1; i < rail.length; i++) {
        estateRail(k, [rail[i - 1], rail[i]])
        yield
      }
    for (const [name, points, depth, h] of shrubs) {
      const garden = name.startsWith('hedge-')
      thicket(k, points, depth, h, { sprays: 5, size: garden ? 0.61 : 0.86, rough: garden ? 0.085 : 0.14 })
      yield
    }
    // Break up the surface of the two clipped hedges in VP33.
    // Their existing collision and central passage belong to w171764978.
    // https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ESVOL2_LVIA_SEPTEMBER-2025_part_4.pdf#page=22
    for (const face of [line(-398.26, -5.49, -388.23, -4.81), line(-384.69, -4.57, -376.46, -4.05)]) {
      thicket(k, face, 0.72, 2.61, { sprays: 6, size: 0.46, rough: 0.06 })
      yield
    }
    for (const [u, v, h] of [
      [-382.69, 2.03, 4.24],
      [-296.56, -16.33, 2.42],
      [-294, -16.49, 1.88],
      [-278.37, -17.02, 2.2],
      [-156.02, -12.89, 1.44],
      [-154.04, 15.41, 2.7],
      [-157.57, 12.51, 2.8],
      [-156.2, 13.38, 2.34],
      [-158.46, 17.86, 1.9],
      [-158.25, 20.24, 1.25],
    ]) {
      shrub(k, ...at(u, v), h, h > 2.1 ? '#4a6337' : '#6a884d')
      yield
    }
  },
} satisfies Place
