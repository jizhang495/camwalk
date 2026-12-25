import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { kerbside } from '../castleEndGround'
import { hoopRailings, pieredWall, reachOf, smallGate } from '../gardenIron'
import { gardenWall as listedWall, onHouse } from '../mertonPlan'
import { hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { thicket, tuft } from '../ruralParts'
import { masonry, stand } from '../yardParts'
import {
  backHedges,
  gateHinge,
  gateTip,
  ivyWall,
  pinkWall,
  range,
  rear,
  shrubs,
  thicketLine,
  whiteWall,
} from './plans/mertonGarden'

// Gardens on the corner of Northampton Street and Queen's Road. Seen in:
//   https://commons.wikimedia.org/wiki/File:32-38_Northampton_Street,_Cambridge.jpg
//   (16 October 2021), bare bed, path, mossy coping and the ivy between 36 and 37
//   https://www.geograph.org.uk/photo/6822872 (9 July 2016), hoops and points of the
//   railings, roses and the small gate beside the screen wall
//   https://www.geograph.org.uk/photo/5711614 (19 March 2018), low dark wall, rails
//   and the large crown behind the east end
//   https://commons.wikimedia.org/wiki/File:Merton_House,_Queen's_Road,_Cambridge.jpg
//   (16 October 2021), lawn, birches, leaning tree, tall bed and paved edge
//   https://commons.wikimedia.org/wiki/File:Wall_to_Merton_House_on_Queen's_Road.jpg
//   (16 October 2021), tarmac up to the foot of the listed wall
//   https://capturingcambridge.org/newnham/queens-road/merton-house/ (2026), birch
//   inside the wall, tarmac by the garage and dark shrubs beside the porch
// The outline of the drive and the yards behind 32 to 36 are estimates.
const moss = 'stone:#7f7d5e',
  brick = 'brick:#b8b4aa',
  tarmac = 'asphalt:#a8a297',
  concrete = 'pavement:#b9b2a4',
  flags = 'flags:#b3ada0',
  soil = 'grass:#8a7658'
const low = 0.52
/** The verge of Queen's Road is drawn 11 m wide at 28 mm below the ground, so lay the west end over it. */
const over = -0.02

/** Tarmac from the junction past the listed wall to the garage and the yard wall. */
const driveway: Vec2[] = [
  [-391.3, -656.1],
  [-387.15, -660.3],
  range(-0.95, 1.4),
  range(-0.3, -0.2),
  range(-0.6, -8),
  [-376.4, -650.4],
  [-378.6, -646.8],
  [-372.7, -643.2],
  onHouse(-7.4, 0.2),
  onHouse(-7.6, -2.9),
  [-384.6, -649.8],
]
/** Queen's Road runs from north to south. The mapped footway ends 8.8 m from its middle. */
const pathEdge: Vec2[] = [
  [-418.6, -620.6],
  [-411.8, -632.85],
  [-404.35, -643.4],
  [-392.7, -658.6],
]

const blooms = ['#c9727a', '#cf8a50', '#b8475c', '#d3a49b'],
  stems = ['#8d9a48', '#7a9042', '#9f9a4c', '#6d8a42']

/** Rose bush with bare stems at its foot and a few open flowers. */
function rose(k: Kit, [x, z]: Vec2, h: number, bloom: string) {
  rigid(k, k.ground(x, z), () => {
    for (let i = 0; i < 4; i++) {
      const a = i * 1.7 + x
      k.rod(x, -0.03, z, x + 0.16 * Math.cos(a), h * 0.55, z + 0.16 * Math.sin(a), 0.009, 'matte:#5d6b3c', 4)
    }
    leafyShrub(k, [x, h * 0.3, z], 0.62, h * 0.7, foliage('#5a7a45'), { seed: x % 6, size: 0.2 })
    for (let i = 0; i < 6; i++) {
      const a = i * 2.4 + z,
        r = 0.09 + 0.035 * i
      k.ball(
        x + r * Math.cos(a),
        h * (1 - i * 0.055),
        z + r * Math.sin(a),
        0.042,
        0.034,
        0.042,
        'matte:' + bloom
      )
    }
  })
}

function* paint(k: Kit) {
  // Pavement from the garden wall to the footway, then the path along the houses.
  kerbside(
    k,
    [...whiteWall.slice(1), ...pinkWall.slice(1), range(30.4, 2.4)].reverse(),
    ['w3792618'],
    'pavement:#dbd6cb',
    11
  )
  pave(
    k,
    [[-387.6, -660.4], range(-2.3, 7.2), range(5, 7), range(5, 9.4), [-387.6, -670.2]],
    over,
    'pavement:#dbd6cb'
  )
  yield
  pave(k, [range(-1.1, -0.2), range(-1.1, 1.3), range(30.4, 1.3), range(30.4, -0.2)], over + 0.001, concrete)
  pave(k, [range(28.7, 1.2), range(28.6, 3.3), range(30.4, 2.4), range(30.4, 1.2)], -0.031, concrete)
  // Trodden soil before 37 and 38, and a bed of roses inside the railings.
  pave(k, [range(-0.9, 1.3), range(-2.2, 7.2), range(8.8, 6.9), range(8.8, 1.3)], over, soil)
  pave(
    k,
    [range(9.5, 6.4), range(20, 5.55), range(27.6, 3.3), range(27.4, 2.3), range(19.6, 4.1), range(9.5, 4.8)],
    -0.034,
    soil
  )
  yield
  pieredWall(k, whiteWall, { height: 0.8, depth: 0.24, brick, cap: moss, proud: 0 })
  yield
  hoopRailings(k, pinkWall, { low, top: 1.12, brick, cap: moss })
  yield
  const { w, yaw } = reachOf(gateHinge, gateTip)
  stand(k, gateHinge, yaw, () => smallGate(k, w, 1.15))
  stand(k, pinkWall.at(-1)!, yaw, () => {
    k.box(0, 0.52, 0, 0.36, 1.36, 0.36, brick)
    k.box(0, 1.24, 0, 0.44, 0.09, 0.44, moss)
  })
  yield
  thicket(k, ivyWall, 0.75, 1.12, {
    core: ['#83a566', '#7a9b5e'],
    tints: ['#a3c47a', '#b1cf88', '#90b369'],
    size: 0.42,
    sprays: 26,
  })
  yield

  // Leggy roses in an uneven row behind the hoops.
  for (let i = 0; i < 22; i++) {
    const u = 10.1 + i * 0.77 + 0.2 * Math.sin(i * 4.1),
      line = u < 20 ? 5.75 - (u - 10) * 0.075 : 5 - (u - 20) * 0.29
    rose(k, range(u, line - 0.3 * ((i * 5) % 3) - 0.25), 0.75 + ((i * 7) % 5) * 0.09, blooms[(i * 3) % 4])
    if (i % 6 === 5) yield
  }
  yield
  // Low broad leaves in two drifts of the bare bed.
  for (const [s, out, size, tint] of [
    [5.6, 3.7, 0.85, '#8fa84a'],
    [6.4, 4, 0.95, '#84a046'],
    [5.1, 4.4, 0.75, '#a9b052'],
    [6, 4.7, 0.85, '#97ac4c'],
    [6.9, 4.6, 0.8, '#84a046'],
    [4.6, 5.1, 0.45, '#b0a953'],
    [5.5, 5.5, 0.45, '#a3a650'],
    [7.3, 3.4, 0.5, '#6d8a42'],
    [2.2, 6.2, 0.4, '#8b9c48'],
  ] as const)
    shrub(k, ...range(s, out), size, tint)
  yield

  pave(k, [...listedWall.map(([x, z]): Vec2 => [x + 0.1, z + 0.07]), ...pathEdge], -0.024, 'asphalt:#b8ad96')
  pave(k, driveway, over, tarmac)
  // From the opening to the footway of the junction.
  pave(
    k,
    [
      [-391.3, -656.1],
      [-392.7, -658.6],
      [-393.4, -664],
      [-392.6, -670.4],
      [-386.9, -670.2],
      [-387.15, -660.3],
    ],
    over - 0.001,
    tarmac
  )
  yield
  // Paved edge along the front of the house and a bed of tall plants beside it.
  pave(k, [onHouse(-0.4, -0.9), onHouse(18.6, -0.9), onHouse(18.6, 0.2), onHouse(-0.4, 0.2)], -0.029, flags)
  pave(
    k,
    [
      onHouse(-7.4, 0.3),
      onHouse(-7.4, -2.4),
      onHouse(3.4, -2.4),
      onHouse(3.4, -0.9),
      onHouse(-0.3, -0.9),
      onHouse(-0.1, 0.5),
    ],
    -0.034,
    soil
  )
  yield
  // Tall stems going to seed, as in October 2021.
  for (let i = 0; i < 100; i++) {
    const u = -7.2 + (i * 10.5) / 99,
      v = -1.05 - 0.5 * (i % 3) - 0.18 * Math.sin(i * 2.3)
    tuft(
      k,
      ...onHouse(u, u < -0.6 && i % 3 === 0 ? -0.35 : v),
      0.95 + ((i * 7) % 6) * 0.08,
      'matte:' + stems[(i * 5) % 4]
    )
  }
  yield
  for (let i = 0; i < 15; i++)
    shrub(k, ...onHouse(-6.9 + i * 0.71, -1.35 - 0.4 * (i % 2)), 0.62 + ((i * 3) % 4) * 0.07, stems[i % 4])
  shrub(k, ...onHouse(12.2, -1.7), 0.9, '#4e6b3e')
  for (const [x, z, size, tint] of shrubs) shrub(k, x, z, size, tint)
  yield

  pave(k, [rear(0.2, -0.2), rear(0.2, 1.9), rear(21.8, 1.9), rear(21.8, -0.2)], -0.031, flags)
  for (const line of backHedges) hedge(k, line, 1.15, 0.55, '#527043')
  yield
  thicket(k, thicketLine, 1, 2.3, { core: ['#6c8a58', '#63804f'], tints: ['#86a56a', '#94b277', '#7a9a60'] })
}

export default { paint } satisfies Place
