import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { kerbside } from '../castleEndGround'
import { gateLeaf, gatePanel, pieredWall } from '../gardenIron'
import { hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import { wallIvy } from '../wallIvy'
import { masonry, stand } from '../yardParts'
import plan, {
  across,
  birch,
  copper,
  drive,
  evergreens,
  gates,
  hall,
  lawnHedge,
  leafEnd,
  redWall,
  school,
  shrubs,
  streetPier,
  streetWall,
  yardTree,
} from './plans/pythagorasGarden'

// Ground between the School of Pythagoras, Merton Hall and the squash court, with
// the gates and walls of the drive. Seen in:
//   https://www.geograph.org.uk/photo/742893 (29 March 2008) and
//   https://www.geograph.org.uk/photo/2557450 (28 April 2007), birch, young tree,
//   flower bowls and the path under the wall
//   https://www.geograph.org.uk/photo/742924 (29 March 2008), gravel, grass bank,
//   hedge and climbers before the hall
//   https://www.geograph.org.uk/photo/6524169 (1 July 2020), drive wall, brown pier
//   and the dark wall along the street
//   https://www.geograph.org.uk/photo/7796803 (27 April 2024), gates, ivy on the
//   shaped gable and gravel in the yard
// No photograph shows the middle of the yard. Its gravel and planting are estimates.
const gravel = 'aggregate:#c3aa86',
  soil = 'grass:#7d6a50',
  stone = 'stone:#c4bba6',
  red = 'brick:#fff4ea',
  dark = 'brick:#b4b0a6',
  cap = 'brick:#94928c',
  brown = masonry('gault:#9c8b74'),
  slab = 'stone:#8b8474'
/** Outline of the ivy from the right corner of the gable, read from the view of 2024. */
const ivy: Vec2[] = [
  [0.04, 0.3],
  [0.05, 5.6],
  [-0.6, 6.1],
  [-1.1, 6.6],
  [-1.7, 7.25],
  [-2.6, 7.1],
  [-3.1, 6.3],
  [-4.4, 5.6],
  [-4.1, 4.4],
  [-3.5, 3.6],
  [-2.6, 2.7],
  [-1.9, 1.5],
  [-1.5, 0.3],
]

/** Gravel that runs under the walls beside it and up to the lawns. */
const gravels: Vec2[][] = [
  [
    hall(-0.2, -0.3),
    hall(-0.2, 3.6),
    hall(33.6, 3.6),
    [-291, -633.4],
    [-289.4, -635],
    [-291.3, -637.8],
    [-294.4, -639.9],
    hall(29.1, -0.3),
  ],
  // From the gates past the shaped gable and into the yard.
  [
    drive(0.62, 2.05),
    drive(-3.1, 2.6),
    [-309.6, -666],
    [-307.9, -666.5],
    [-289.2, -644.6],
    [-287.4, -647.4],
    [-277.2, -656],
    [-276.4, -657.4],
    [-277.9, -659.4],
    [-285.9, -668.2],
    [-288.8, -671.3],
    [-297.2, -664.4],
    [-299.3, -666.9],
    [-302.6, -664.3],
    [-306.2, -669],
    drive(0.62, -2.85),
  ],
]

/** A wall at one place, with +X along it and +Z outdoors. */
const onWall = (k: Kit, [x, z]: Vec2, yaw: number, paint: () => void) =>
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, paint))
const disc = ([x, z]: Vec2, r: number): Vec2[] =>
  Array.from({ length: 12 }, (_, i) => [
    x + r * Math.cos((i * Math.PI) / 6),
    z + r * Math.sin((i * Math.PI) / 6),
  ])

/** Shallow stone bowl of yellow flowers on a short foot. */
function bowl(k: Kit, tint: string) {
  k.cyl(0, 0.05, 0, 0.15, 0.2, 0.14, stone, 14)
  k.cyl(0, 0.24, 0, 0.33, 0.16, 0.26, stone, 16)
  k.cyl(0, 0.38, 0, 0.36, 0.35, 0.05, stone, 16)
  k.cyl(0, 0.402, 0, 0.31, 0.31, 0.01, 'matte:#4a3b2d', 14)
  for (let i = 0; i < 17; i++) {
    const a = i * 2.39996,
      r = 0.29 * Math.sqrt((i + 0.4) / 17),
      h = 0.08 + ((i * 7) % 5) * 0.018
    k.ball(r * Math.cos(a), 0.43 + h * 0.4, r * Math.sin(a), 0.075, h * 0.6, 0.075, 'foliage:#7d9a55')
    if (i % 3) k.ball(r * Math.cos(a), 0.43 + h, r * Math.sin(a), 0.04, 0.03, 0.04, tint)
  }
}

function* paint(k: Kit) {
  for (const ring of gravels) {
    pave(k, ring, -0.03, gravel)
    yield
  }
  // Flags fill the ground between the mapped path and the foot of the School.
  pave(
    k,
    [school(-0.8, -0.2), school(-0.8, 1.7), school(22.2, 1), school(22.2, -0.2)],
    -0.028,
    'pavement:#dbd6cb'
  )
  for (const [at, r] of [
    [birch, 0.5],
    [copper, 0.65],
    [yardTree, 0.6],
  ] as const)
    pave(k, disc(at, r), at === yardTree ? -0.02 : -0.036, soil)
  yield
  // The map puts the path within a metre of the wall, so walkers brush past the bowls.
  for (const [u, tint] of [
    [9.6, '#e2bd3c'],
    [16.1, '#d9a9b8'],
  ] as const)
    stand(k, school(u, 0.46), 0, () => bowl(k, tint))
  yield
  hedge(k, lawnHedge, 0.72, 0.7, '#46633a')
  yield

  // Two climbers on the white wall and a low shrub in its corner.
  for (const [u, high, seed] of [
    [26.9, 1.9, 5],
    [24.05, 1.35, 9],
  ] as const)
    onWall(k, hall(u, 1.08), yawOf(hall(0, 0), hall(9, 0)), () =>
      wallIvy(
        k,
        seed,
        [
          [-0.12, 0],
          [0.12, 0],
          [0.6, high * 0.5],
          [0.45, high * 0.85],
          [0, high],
          [-0.5, high * 0.8],
          [-0.55, high * 0.45],
        ],
        '#71893f',
        { close: false, size: 0.24, each: 7 }
      )
    )
  shrub(k, ...hall(22.9, 0.5), 0.9, '#8a9a55')
  for (const [x, z, size, tint] of shrubs) shrub(k, x, z, size, tint)
  yield
  // Ivy covers the right of the gable, over the raking buttress and up to the coping.
  onWall(k, [-312.9, -662.5], yawOf([-308.1, -666.8], [-312.9, -662.5]), () =>
    wallIvy(k, 71, ivy, '#5f8a3f', {
      out: (x, y) => (x > -1.62 && y < 5.2 ? 0.03 + (1.27 * (5.2 - y)) / 5.2 : 0.03),
    })
  )
  yield

  pieredWall(k, redWall, { height: 2.25, depth: 0.3, brick: red, cap, bay: 3 })
  yield
  pieredWall(k, streetWall, { height: 2.3, depth: 0.34, brick: dark, cap: slab, bay: 4, proud: 0 })
  stand(k, streetPier.at, across, () => {
    const { wide, height } = streetPier
    k.box(0, height / 2 - 0.2, 0, wide, height + 0.2, wide, brown)
    k.box(0, height - 0.05, 0, wide + 0.1, 0.07, wide + 0.1, brown)
    k.box(0, height + 0.05, 0, wide + 0.2, 0.13, wide + 0.2, slab)
  })
  kerbside(
    k,
    [drive(22.7, 1.8), ...streetWall.slice(1).map(([x, z]): Vec2 => [x + 0.05, z - 0.1]), [-346.8, -679.6]],
    ['w3792618'],
    'pavement:#dbd6cb',
    3
  )
  yield
  // Dense enough for people who pass within a metre on the pavement
  thicket(k, evergreens, 1.2, 2.6, {
    core: ['#55703f', '#4d6739'],
    tints: ['#86a56a', '#94b277', '#7a9a60', '#6b8a52'],
    rough: 0.22,
    sprays: 15,
    size: 0.72,
  })
  yield

  // Small red pier, fixed panels and both leaves of the gates.
  stand(k, drive(gates.line, gates.pier), across, () => {
    k.box(0, 0.95, 0, 0.46, 2.3, 0.46, red)
    k.box(0, 2.13, 0, 0.54, 0.08, 0.54, cap)
    k.box(0, 2.2, 0, 0.48, 0.08, 0.48, cap)
  })
  stand(k, drive(gates.line, 0), across - Math.PI, () => {
    gatePanel(k, gates.pier + 0.27, gates.hinges[0], -1)
    gatePanel(k, gates.hinges[1], gates.end, 1)
  })
  for (const i of [0, 1] as const) {
    const hinge = drive(gates.line, gates.hinges[i])
    stand(k, hinge, yawOf(hinge, leafEnd(i)), () => gateLeaf(k, gates.leaf))
  }
}

export default {
  paint,
  // The gravel above replaces two of the ways. The garden path stays narrow.
  ribbon(k, f, _i, { point }) {
    if (f.id !== plan.ways![2]) return
    const [l, r] = [0.7, -0.7].map((side) => [point(0, side, -0.022), point(1, side, -0.022)])
    k.tri(l[0], l[1], r[1], gravel)
    k.tri(l[0], r[1], r[0], gravel)
  },
} satisfies Place
