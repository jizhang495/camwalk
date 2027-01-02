import { terrain, type Kit } from '../../kit'
import { raisedFootway } from '../footways'
import { arrow, bollard, column } from '../madingleyFurniture'
import { blisters, part, patch, strip, stripe } from '../madingleyRoad'
import { letterBox } from '../millFixtures'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { strip as band, thicket } from '../ruralParts'
import { stand } from '../yardParts'
import plan, {
  at,
  axis,
  crossing,
  edge,
  gate,
  guides,
  lamps,
  limit,
  noses,
  pillar,
  plate,
  turn,
} from './plans/observatoryTurn'

// Royal Mail CB3 123, https://www.geograph.org.uk/photo/372588
// Use the Victorian cipher. Omit the indistinct collection times.
// The entrance and blue sign are visible in Geograph 372585.
function entrance(k: Kit) {
  stand(k, pillar, -0.76, () => {
    k.cyl(0, 0, 0, 0.258, 0.259, 0.21, 'metal:#28272a', 18)
    k.at(0, 0.097, 0, 0, () => {
      letterBox(k, false)
      k.sign(0, 0.613, 0.237, 0.15, 0.114, 'VR', '#af3227', '#d25441', 0, {
        font: 'serif',
        height: 0.82,
        border: false,
      })
      k.box(0.119, 0.633, 0.204, 0.014, 0.048, 0.028, 'metal:#923124')
    })
  })
  stand(k, plate, 0, () => {
    const brick = 'stock:#c99f82',
      cap = 'stone:#d1cabb'
    k.box(0, 0.411, 0, 2.91, 1.128, 0.27, brick)
    k.box(0, 0.992, 0, 2.94, 0.076, 0.32, cap)
    k.box(1.113, 1.105, 0, 0.69, 0.189, 0.286, 'stock:#b28d71')
    k.box(1.113, 1.236, 0, 0.72, 0.072, 0.32, cap)
    const blue = 'enamel:#1768a8'
    k.box(-0.552, 0.643, 0.152, 1.574, 0.548, 0.034, blue)
    k.sign(-0.444, 0.75, 0.17, 1.314, 0.175, 'University of Cambridge', '#1768a8', '#f5f6ed', 0, {
      font: 'Arial,sans-serif',
      height: 0.72,
      border: false,
    })
    k.sign(-0.545, 0.517, 0.17, 1.522, 0.21, 'OBSERVATORIES', '#1768a8', '#f5f6ed', 0, {
      font: 'Arial,sans-serif',
      height: 0.71,
      border: false,
    })
    // Small white shield to the left of the first line.
    k.box(-1.222, 0.763, 0.17, 0.132, 0.133, 0.006, '#e6eced')
    k.box(-1.222, 0.702, 0.17, 0.093, 0.093, 0.006, '#e6eced', 0, 0, Math.PI / 4)
    k.box(-1.222, 0.748, 0.176, 0.023, 0.156, 0.004, blue)
    k.box(-1.222, 0.755, 0.176, 0.131, 0.022, 0.004, blue)
  })
  stand(k, edge, 0, () => {
    k.box(0, 0.49, 0, 0.175, 1.2, 0.178, 'metal:#adb5b6')
    k.box(0, 0.91, 0.09, 0.11, 0.21, 0.038, '#626c70')
  })
}

function drive(k: Kit) {
  pave(
    k,
    [
      [-1519.58, -935.16],
      [-1519.32, -943.73],
      [-1514.42, -943.64],
      [-1514.37, -940.52],
      [-1511.32, -940.47],
      [-1510.69, -936.69],
      [-1509.52, -934.78],
      [-1516.8, -935.5],
    ],
    -0.012,
    'asphalt:#c1baad'
  )
  const steel = 'metal:#979d9c'
  // n1505302655 lowered for passage. The plate is about 6 m beyond
  // the mapped entrance marker, estimated from the wall in the photo.
  stand(k, gate, 0.016, () => {
    k.convexGround(
      [
        [-1.97, -0.35],
        [-1.97, 0.35],
        [1.97, 0.35],
        [1.97, -0.35],
      ],
      -0.005,
      steel
    )
    for (let i = -22; i <= 22; i++)
      stripe(
        k,
        [
          [i * 0.085, -0.34],
          [i * 0.085, 0.34],
        ],
        0,
        0.021,
        'marking:#686b6a'
      )
  })
  for (const p of guides)
    stand(k, p, 0.016, () => {
      k.box(0, 0.154, 0, 0.254, 0.432, 0.69, 'enamel:#cdae57')
      k.box(0, 0.382, -0.069, 0.255, 0.16, 0.53, 'enamel:#d7b450')
      k.cyl(0, 0.73, 0, 0.061, 0.072, 0.572, steel, 10)
      k.cyl(0, 0.985, 0, 0.064, 0.064, 0.025, '#444b4d', 10)
    })
  stand(k, limit, 0.22, () => {
    k.box(0, 0.667, 0, 0.055, 1.566, 0.055, steel)
    k.cyl(0, 1.29, 0.045, 0.174, 0.174, 0.018, 'enamel:#ae3d31', 18, Math.PI / 2)
    k.cyl(0, 1.29, 0.056, 0.134, 0.134, 0.01, '#efefe8', 18, Math.PI / 2)
    k.sign(0, 1.29, 0.063, 0.18, 0.163, '15', '#efefe8', '#24272b', 0, { height: 0.83, border: false })
  })
  terrain(k, () => {
    stripe(
      k,
      [
        [-1516.69, -935.62],
        [-1516.83, -942.79],
      ],
      0,
      0.09,
      'marking:#cecbbf'
    )
    stripe(
      k,
      [
        [-1514.53, -934.86],
        [-1514.63, -940.29],
      ],
      0,
      0.082,
      'marking:#ddd8c7'
    )
  })
}

// Looking east from the shared path. Estimate the faded red strip,
// the taper and the openings from https://www.geograph.org.uk/photo/385373
// WSP, Cambourne to Cambridge, July 2025, section 2.11.7 confirms
// right-turn pockets and pedestrian refuges with tactile paving.
// The November 2025 map labels w1453868082 uncontrolled, conflicting
// with its node's signal tag. Keep the photographed island layout.
function crossingPaint(k: Kit) {
  const white = 'marking:#d7d6c9'
  stripe(k, part(axis, 0, crossing - 14), 0, 0.11, white, 4.04, 1.96)
  // The adjacent clerkRoadside study already carries both yellow lines.
  const cycle = part(axis, crossing - 16, crossing + 14.66)
  strip(k, cycle, -3.9, -3.08, patch, patch, 'asphalt:#b37e70')
  stripe(k, cycle, -3.04, 0.09, white, 1.63, 1.05)
  for (const side of [-1, 1]) {
    stripe(k, [at(-14), at(-4, side * 0.62), at(-1.8, side * 0.63)], 0, 0.086, white)
    stripe(
      k,
      [at(1.85, side * 0.63), at(6.4, side * 0.64), at(11, side * 0.97), at(30, side * 0.97)],
      0,
      0.103,
      white,
      3.9,
      1.84
    )
    // Seven millimetres above the lowered pavement.
    k.at(0, -0.02, 0, 0, () =>
      blisters(k, at(-1.18, side * 4.18), at(1.18, side * 4.18), side * 0.79, 'tactile:#c3b098')
    )
  }
  stripe(k, [at(30, 0.97), at(39.9)], 0, 0.103, white, 3.9, 1.84)
  arrow(k, ...at(24), turn(24) - Math.PI / 2, 1)
  for (const s of noses) {
    const [x, z] = at(s)
    k.cyl(x, 0.021, z, 0.487, 0.515, 0.105, 'stone:#aca799', 12)
    k.cyl(x, 0.076, z, 0.384, 0.384, 0.013, 'asphalt:#94928c', 12)
    bollard(k, x, z, turn(s) + Math.PI / 2)
  }
}

export default {
  ribbon(k, f, i, section) {
    // Keep both raised pavements and all openings. Break the usual
    // centre dashes for the refuge and turning lane.
    streetParking(k, f.id, i)
    band(k, section, -section.half, section.half, 'asphalt:#c6c1b7', -0.009)
    for (const side of [-1, 1]) raisedFootway(f, i, side, section, k)
  },
  *paint(k) {
    terrain(k, () => crossingPaint(k))
    yield
    entrance(k)
    yield
    drive(k)
    yield
    for (const lamp of lamps) terrain(k, () => column(k, ...lamp))
    yield
    for (const [, line, depth, height] of plan.walls) {
      thicket(k, line, depth, height, { sprays: 4.5, size: 0.62 })
      yield
    }
  },
} satisfies Place
