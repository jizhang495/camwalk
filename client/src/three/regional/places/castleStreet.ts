import type { Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import { rigid, terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { castleInn } from '../castleInn'
import { cobble, flags, pave } from '../castleEndGround'
import { shopAt } from '../castleRowPlan'
import { churchPoint } from '../castleStreetPlan'
import { busShelter } from '../emmanuelWallWork'
import { coat } from '../homeFinish'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { alongParts, shrub } from '../placeParts'
import { parallel } from '../yardPlan'
import { column, noWaiting, stand, stripe, wheeledBin, yellow } from '../yardParts'
import {
  bays,
  bins,
  bollards,
  churchCars,
  cycles,
  gardenWalls,
  kerb,
  lamps,
  lawnWall,
  lawnWallHigh,
  letterBoxAt,
  parkFence,
  peterLamps,
  shelter,
  shrubs,
  street,
  streetCars,
  yardGate,
  yardWalls,
} from './plans/castleStreet'

// Castle Street round the Castle Inn:
//   https://www.geograph.org.uk/photo/7796879 (27 April 2024), stepped wall of the lawn
//   https://www.geograph.org.uk/photo/2838483 (March 2012), trees, bicycles on the rail of
//   Bell's Court, black bins, the post with a red head, post box in the wall beside the inn
//   https://www.geograph.org.uk/photo/2501441 (20 June 2011) and
//   https://www.geograph.org.uk/photo/6949935 (October 2020), bus shelter and bus stop
//   https://www.geograph.org.uk/photo/7214616 (May 2022), double yellow lines, paving
//   https://www.geograph.org.uk/photo/7068365 (June 2021), cars in the car park of the church
//   https://www.geograph.org.uk/photo/7068368 (June 2021), cobbles before Nos. 45 to 47
// Estimates: the places of the lamps and of each car, the fence of the car park towards
// St Peter's Street and the height of the garden walls behind Bell's Court.
const old = ['gault:#6f634c', 'gault:#695d48'].map((c) => coat(c).tint),
  capping = coat('gault:#5a5141').tint,
  gault = ['gault:#a5936e', 'gault:#a08e6a'].map((c) => coat(c).tint),
  red = ['brick:#8d5442', 'brick:#895140'].map((c) => coat(c).tint),
  iron = 'enamel:#23282b',
  yellowLines: [Vec2, number][] = [
    [[1, 19.5], kerb],
    [[31.5, 51.5], kerb],
    [[60.5, 146], kerb],
    [[1, 90], -kerb],
    [[101, 126.5], -kerb],
    [[136, 146], -kerb],
  ]

/** Brick wall in level lengths. Each one stands HIGH over the ground at its upper end. */
function* stepped(k: Kit, line: Vec2[], high: number, wide: number, step: number, body: string[], cap: string) {
  for (const [i, b] of line.slice(1).entries()) {
    const a = line[i],
      d = length(a, b),
      n = Math.max(1, Math.round(d / step)),
      yaw = yawOf(a, b),
      at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    for (let j = 0; j < n; j++) {
      const ground = [0, 0.5, 1].map((t) => k.ground(...at((j + t) / n))),
        top = Math.max(...ground) + high,
        foot = Math.min(...ground) - 0.35,
        [x, z] = at((j + 0.5) / n),
        long = d / n
      rigid(k, 0, () =>
        k.at(x, 0, z, yaw, () => {
          k.box(0, (top + foot) / 2, 0, long, top - foot, wide, body[j % 2])
          k.box(0, top + 0.045, 0, long + 0.02, 0.09, wide + 0.06, cap)
        })
      )
      yield
    }
  }
}

function* fence(k: Kit, line: Vec2[]) {
  yield* alongParts(k, line, 2.2, (size, _, last) => {
    for (const y of [0.18, 1.02]) k.box(0, y, 0, size, 0.04, 0.03, iron)
    const n = Math.round(size / 0.125)
    for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * size, 0.62, 0, 0.016, 1.02, 0.016, iron)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.6, 0, 0.07, 1.3, 0.07, iron)
  })
}

function innYard(k: Kit) {
  const [a, b] = yardGate,
    w = length(a, b)
  stand(k, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], yawOf(a, b), () => {
    k.box(0, 0.93, 0, w - 0.06, 1.7, 0.05, '#2b302f')
    for (let i = 1; i < 12; i++) k.box(-w / 2 + (i * w) / 12, 0.93, 0, 0.012, 1.66, 0.062, '#191c1b')
    for (const y of [0.35, 1.5]) k.box(0, y, 0, w - 0.08, 0.1, 0.075, '#232726')
  })
  // Post box in the brick wall, facing the street
  const [p, q] = yardWalls[0]
  stand(k, letterBoxAt, yawOf(q, p), () => {
    k.box(0, 1.02, 0.13, 0.44, 0.78, 0.08, 'metal:#ae3026')
    k.box(0, 1.02, 0.175, 0.36, 0.7, 0.012, 'metal:#9c2a22')
    k.box(0, 1.27, 0.184, 0.25, 0.045, 0.01, '#241d1a')
    k.box(0, 1.0, 0.184, 0.18, 0.22, 0.01, '#e6e0cf')
  })
}

function* paint(k: Kit) {
  castleInn(k)
  yield
  yield* stepped(k, lawnWall, lawnWallHigh - 0.09, 0.3, 4.8, old, capping)
  for (const line of yardWalls) yield* stepped(k, line, 1.5, 0.26, 2.2, red, coat('brick:#74463a').tint)
  innYard(k)
  yield
  // Tarmac over the mouth of Castle Row, where the map leaves pieces of grass
  pave(k, [[-311, -928.5], [-308.5, -917], [-306.8, -914.6], [-298.8, -915.5], [-302.6, -926.5], [-304.5, -931.5]], -0.036, 'asphalt:#b9b4ad') // prettier-ignore
  // The pavements run from kerb to wall on both sides
  const back = (from: number, to: number, r: number) => parallel(street, from, to, r)
  pave(k, [...back(4, 44.5, -4.7), [-280.4, -901.6], [-293.8, -940.6], [-293.9, -941.4]], -0.038, flags)
  pave(k, [...back(44.5, 53.5, -4.7), [-276.9, -892.9], [-278.2, -894.8], [-279.6, -899], [-280.4, -901.6]], -0.038, flags)
  pave(k, [...back(0.5, 19.5, 4.7), [-306.2, -927.6], [-310.4, -929.2], [-312.7, -937], [-312.3, -938.3], [-314.6, -945.7]], -0.038, flags)
  yield
  for (const [span, r] of yellowLines) noWaiting(k, street, span, r)
  yield
  terrain(k, () => busShelter(k, ...shelter))
  for (const { at, yaw } of lamps) stand(k, at, yaw, () => column(k, 8, 'metal:#8d9598'))
  for (const { at, yaw } of peterLamps) stand(k, at, yaw, () => column(k, 5.6, 'metal:#8d9598'))
  yield
  for (const at of bollards)
    stand(k, at, 0, () => {
      k.cyl(0, 0.45, 0, 0.06, 0.07, 1, '#24282a', 10)
      k.cyl(0, 0.98, 0, 0.055, 0.062, 0.12, '#b5342b', 10)
      k.cyl(0, 0.84, 0, 0.066, 0.066, 0.08, '#dfddd4', 10)
    })
  for (const [at, tint, basket] of cycles) {
    stand(k, at, 0.538 + Math.PI / 2, () => k.at(0, 0, 0, 0, () => bicycle(k, tint, basket)))
    yield
  }
  for (const [[x, z], yaw] of bins) wheeledBin(k, x, z, yaw, '#2a2d2e')
  yield
  // Cobbles against Nos. 45 to 47
  pave(k, [shopAt(0.1, 0.02), shopAt(0.1, 0.75), shopAt(15.4, 0.75), shopAt(15.4, 0.02)], -0.022, cobble)
  yield
  // Ground before No. 42 with yellow hatching, where nobody may park
  pave(k, [[-261.35, -906.9], [-250.75, -913.45], [-248.7, -915.75], [-263.4, -908.6]], -0.03, 'asphalt:#9d9992') // prettier-ignore
  const [l, r]: Vec2[] = [[-260.6, -907.55], [-251.6, -913.1]], // prettier-ignore
    front = length(l, r)
  for (const out of [0.12, 1.35]) stripe(k, [r, l], [0, front], out, { wide: 0.09, finish: yellow })
  for (let i = 0; i < 6; i++)
    for (const t of [0, 1]) {
      const at = (s: number, out: number): Vec2 => [l[0] + ((r[0] - l[0]) * s) / 6 + ((r[1] - l[1]) / front) * out, l[1] + ((r[1] - l[1]) * s) / 6 - ((r[0] - l[0]) / front) * out]
      const [p, q] = [at(i + t, 0.12), at(i + 1 - t, 1.35)]
      stripe(k, [p, q], [0, length(p, q)], 0, { wide: 0.08, finish: yellow, y: -0.004 - t * 0.001 })
    }
  yield
  // The lane beside St Giles Court is surfaced from wall to wall
  pave(k, [[-239.5, -840.6], [-228.05, -850.3], [-228.05, -846.6], [-239.6, -837.8]], -0.04, 'asphalt:#c6c1b7') // prettier-ignore
  pave(k, [[-236.7, -836.8], [-228.05, -843.6], [-228.05, -841], [-234.4, -835.4], [-233.8, -834.6], [-234.6, -833.7]], -0.04, 'asphalt:#c6c1b7') // prettier-ignore
  yield
  // Car park of the church
  for (const v of bays) {
    const [a, b] = [churchPoint(34.6, v), churchPoint(39, v)]
    stripe(k, [a, b], [0, 4.4], 0)
  }
  for (const line of parkFence) yield* fence(k, line)
  for (const line of gardenWalls) yield* stepped(k, line, 1.42, 0.24, 3, gault, capping)
  for (const [x, z, size, tint] of shrubs) shrub(k, x, z, size, tint)
  yield
  for (const { at, yaw, paint, scale } of [...churchCars, ...streetCars]) {
    parkedCar(k, { centre: at, yaw, paint, scale, height: paint % 2 ? 1.05 : 0.982 })
    yield
  }
}
export default { paint } satisfies Place
