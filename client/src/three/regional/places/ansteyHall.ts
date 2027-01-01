import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { gardenWall, gravelUV, pave } from '../placeParts'
import { ansteyFront } from '../ansteyFront'
import { lodgeHouse } from '../ansteyLodge'
import { cartshed, lowWing, sideWing, red, stone } from '../ansteyOutbuildings'
import { clockStable, coachHouse, leanTo, workshops } from '../ansteyClockCourt'
import { gault } from '../ansteyRectory'
import {
  hall,
  lodge,
  garage,
  clinics,
  clock,
  stores,
  eastBed,
  westBed,
  conifers,
  terraceEdge,
  northGate,
  southGate,
  bollards,
} from './plans/ansteyHall'

function inFrame(frame: typeof lodge, model: (k: Kit) => void) {
  return (k: Kit) => k.at(frame.origin[0], 0, frame.origin[1], frame.yaw, () => model(k))
}

function forecourt(k: Kit) {
  const p = hall.at
  const gravel = 'looseGravel:#d3bf9e'
  pave(
    k,
    [
      p(8.55, -2.129),
      p(34.32, -2.129),
      p(34.32, 4.191),
      p(36.219, 10.683),
      p(36.224, 18.283),
      p(30.939, 25.618),
      p(23.977, 26.952),
      p(22.301, 26.882),
      p(15.996, 25.836),
      p(9.273, 23.671),
      p(8.609, 10.981),
    ],
    0.028,
    gravel,
    gravelUV
  )
  pave(k, [p(22.301, 26.882), p(23.977, 26.952), p(24.011, 28.998), p(22.312, 28.976)], 0.034, 'flags:#d1c3ac')
  pave(
    k,
    [
      p(10.47, -15.028),
      p(14.38, -15.028),
      p(14.38, -13.457),
      p(26.974, -13.457),
      p(26.974, -15.029),
      p(34.305, -15.029),
      p(34.305, -19.946),
      p(10.47, -19.936),
    ],
    0.035,
    'flags:#ded3be'
  )
  gardenWall(k, terraceEdge, 0.367, red, stone, 0.234)
  for (let i = 0; i < 8; i++) {
    const [x, z] = p(21.682 + i * 1.631, -19.472)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], 2.002, 0.856 + (i % 3) * 0.092, foliage(i % 3 ? '#64733b' : '#6e7c45'), {
        seed: 691 + i,
        cards: 79,
        size: 0.321,
      })
    )
  }
  gardenWall(k, eastBed, 0.451, red, stone, 0.278)
  gardenWall(k, westBed, 0.451, red, stone, 0.278)
  for (const [i, x] of [
    9.58, 11.688, 13.781, 15.873, 17.886, 19.711, 21.091, 25.297, 27.151, 29.671, 31.675, 33.517, 35.918,
  ].entries()) {
    const [u, v] = p(x, Math.min(27.302, 24.452 + (x - 9.582) * 0.311))
    const h = i < 3 ? 2.817 : i < 7 ? 2.118 : 2.58
    rigid(k, k.ground(u, v), () =>
      leafyShrub(
        k,
        [u, 0, v],
        i === 6 || i === 7 ? 2.411 : 3.296,
        h + (i % 3) * 0.285,
        foliage(['#74813f', '#54713a', '#60703d', '#683d32', '#596835'][i % 5]),
        {
          seed: 170 + i,
          cards: 146,
          size: 0.504,
        }
      )
    )
  }
  // Two narrow evergreens frame the entrance without covering its steps.
  for (const [i, [x, z]] of conifers.entries()) {
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 2.632, z, 0.052, 0.174, 5.536, 'weatheredOak:#6e5135', 7)
      for (let j = 0; j < 5; j++)
        leafyShrub(
          k,
          [x, 0.189 + j * 1.241, z],
          3.287 - j * 0.649,
          2.784 - j * 0.292,
          foliage(i ? '#546b24' : '#677e2a'),
          {
            seed: 324 + i * 5 + j,
            cards: 138,
            size: 0.39 - j * 0.037,
          }
        )
    })
  }
}

// John Sutton's 2021 view looks through the iron posts, then along
// the mapped drive to a second opening through the clock stable.
function easternGate(k: Kit) {
  const redIron = 'metal:#853d32',
    brass = 'metal:#b88f48'
  for (const [i, line] of [southGate, northGate].entries()) {
    gardenWall(k, line, 2.289, gault, 'honedStone:#887d64', 0.302)
    const [x, z] = line[i ? 0 : 1]
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, clock.yaw - Math.PI / 2, () => {
        for (const u of [-0.188, 0.188])
          for (const v of [-0.176, 0.176]) k.box(u, 1.317, v, 0.044, 2.781, 0.044, redIron)
        for (const y of [0.112, 1.173, 2.576]) k.box(0, y, 0, 0.469, 0.065, 0.417, redIron)
        for (const y of [0.119, 1.232])
          for (const s of [-1, 1]) k.rod(-s * 0.149, y, 0.179, s * 0.149, y + 1.027, 0.179, 0.017, redIron, 4)
        k.box(0, 2.648, 0, 0.571, 0.067, 0.488, brass)
        k.cyl(0, 2.783, 0, 0.042, 0.214, 0.227, redIron, 6)
        k.cyl(0, 2.992, 0, 0.024, 0.108, 0.239, brass, 6)
      })
    )
  }
  for (const [x, z] of bollards) {
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.127, z, 0.124, 0.173, 0.314, 'metal:#2f353c', 8)
      k.cyl(x, 0.431, z, 0.064, 0.126, 0.347, 'metal:#272a30', 8)
      k.cyl(x, 0.471, z, 0.081, 0.103, 0.076, '#ebe8d9', 8)
    })
  }
  const p = clock.at
  // Preserve the existing surface on w32861783 through both courts.
  const court = 'asphalt:#a39991'
  pave(
    k,
    [p(-36.29, -24.069), p(-9.423, -24.33), p(-9.423, -32.105), p(-23.871, -32.105), p(-32.884, -24.913)],
    0.019,
    court
  )
  pave(
    k,
    [
      p(-36.29, -19.992),
      p(-32.933, -19.996),
      p(-30.131, -17.691),
      p(-27.229, -8.252),
      p(-10.18, -7.797),
      p(-9.432, -20.245),
    ],
    0.019,
    court
  )
  // Apron flares out where the gate meets the car park.
  pave(
    k,
    [p(-39.321, -19.957), p(-36.29, -19.992), p(-32.933, -19.996), p(-33.08, -17.194), p(-37.082, -11.648)],
    0.019,
    court
  )
  pave(
    k,
    [p(-39.321, -24.045), p(-36.29, -24.069), p(-32.884, -24.913), p(-36.532, -27.267), p(-39.121, -29.332)],
    0.019,
    court
  )
  const sett = 'setts:#b1a99a'
  pave(
    k,
    [
      p(0.243, -37.119),
      p(16.841, -38.154),
      p(20.321, -36.131),
      p(20.321, -27.598),
      p(-2.446, -24.479),
      p(-2.446, -32.103),
      p(0.243, -32.103),
    ],
    0.019,
    sett
  )
  pave(
    k,
    [
      p(0.246, -19.031),
      p(-2.412, -19.031),
      p(-2.412, -20.119),
      p(21.431, -23.117),
      p(23.641, -18.776),
      p(23.441, -6.739),
      p(0.253, -7.619),
    ],
    0.019,
    sett
  )
}

export default {
  homes: {
    w32861787: inFrame(hall, ansteyFront),
    w150902643: inFrame(lodge, lodgeHouse),
    w179268407: inFrame(lodge, lowWing),
    w970755059: inFrame(garage, cartshed),
    w179268383: inFrame(hall, sideWing),
    w179268382: inFrame(clock, clockStable),
    w179268376: inFrame(hall, coachHouse),
    w179268426: inFrame(clinics, workshops),
    w179268419: inFrame(stores, leanTo),
  },
  *paint(k) {
    forecourt(k)
    yield
    easternGate(k)
  },
} satisfies Place
