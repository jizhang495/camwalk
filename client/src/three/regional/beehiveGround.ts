import type { Vec2 } from '../../geo'
import { bicycle } from '../furniture'
import { terrain, type Kit } from '../kit'
import { standsIn, type Park } from './beehiveGroundPlan'
import { parkedCar } from './parking'
import { along, cycleStand, hedge, pave } from './placeParts'
import { stand } from './yardParts'

// Car park of the Beehive Centre: asphalt with white bays and a line along each aisle, paved ends of the
// rows, clipped hedges, small beds round the trees with a short post, and black lamps with one or two
// globes whose upper half is dark.
// https://www.geograph.org.uk/photo/8211471 (1 June 2024, the bays before B&M, a lamp with two globes)
// https://www.geograph.org.uk/photo/7841791 (5 August 2024, a lamp on its island before Dreams)
// https://www.geograph.org.uk/photo/6221477 (14 June 2019, bays, a tree in its bed with a post)
// https://www.geograph.org.uk/photo/3158881 (8 June 2012, the hedge along the cycle path in the north)
// https://www.geograph.org.uk/photo/7793675 (hedges at the ends of the rows before the Cotswold Company)
// Aisles, paths and trees follow OpenStreetMap. The hedges along the drive follow the height survey of
// 11 December 2019. The number of bays, their exact places, the islands, the lamps, the cycle stands (their
// places are on the map, their number is reduced) and the parked cars are estimates.
const line = 'marking:#dcdacf',
  half = 0.05,
  black = 'enamel:#1c1e21'

const strip = (k: Kit, a: Vec2, b: Vec2) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [((b[0] - a[0]) / d) * half, ((b[1] - a[1]) / d) * half]
  pave(k, [[a[0] - v, a[1] + u], [b[0] - v, b[1] + u], [b[0] + v, b[1] - u], [a[0] + v, a[1] - u]], -0.018, line) // prettier-ignore
}

function globe(k: Kit, x: number, y: number) {
  k.cyl(x, y - 0.26, 0, 0.05, 0.03, 0.16, black, 8)
  k.ball(x, y, 0, 0.2, 0.2, 0.2, 'glass:#c9ced0')
  // The cap is a little wider than the globe.
  k.cyl(x, y + 0.03, 0, 0.215, 0.215, 0.03, '#3b4044', 14)
  k.cyl(x, y + 0.1, 0, 0.13, 0.208, 0.12, '#3b4044', 14)
  k.cyl(x, y + 0.185, 0, 0.03, 0.13, 0.06, '#3b4044', 14)
}

function lamp(k: Kit, globes: number) {
  const tall = globes > 1 ? 6.6 : 4.6
  k.cyl(0, 0.5, 0, 0.075, 0.09, 1.1, black, 10)
  k.cyl(0, tall / 2 + 0.4, 0, 0.042, 0.055, tall - 0.8, black, 8)
  if (globes < 2) return globe(k, 0, tall + 0.32)
  k.box(0, tall - 0.04, 0, 1, 0.05, 0.05, black)
  for (const s of [-1, 1]) globe(k, s * 0.48, tall + 0.32)
}

export function* paintPark(k: Kit, park: Park) {
  pave(k, park.ground, -0.032, 'asphalt:#b4b1ab')
  yield
  for (const [a, b, side, deep, count] of park.rows) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
    const at = (s: number, r: number): Vec2 => [a[0] + u * s - v * r * side, a[1] + v * s + u * r * side]
    strip(k, a, b)
    // Rows which stand nose to nose share the line at the back.
    strip(k, at(0, deep), at(d, deep))
    for (let i = 0; i <= count; i++) strip(k, at((d * i) / count, 0), at((d * i) / count, deep))
    yield
  }
  for (const ring of park.islands) {
    pave(k, ring, 0.03, 'herringbone:#9d8d80')
    along(k, [...ring, ring[0]], 5, (size) => k.box(0, 0, 0, size + 0.1, 0.1, 0.12, 'stone:#b3aea4'))
  }
  yield
  for (const [x, z] of park.pits) {
    const r = 0.72
    pave(k, [[x - r, z - r], [x - r, z + r], [x + r, z + r], [x + r, z - r]], -0.006, 'grass:#75654d') // prettier-ignore
    stand(k, [x + 0.62, z + 0.62], 0.4, () => k.cyl(0, 0.42, 0, 0.09, 0.1, 0.95, 'matte:#8b8473', 8))
  }
  yield
  for (const [i, [a, b, wide, high]] of park.hedges.entries()) {
    hedge(k, [a, b], high, wide, i % 2 ? '#4f7438' : '#587c3f')
    yield
  }
  for (const [at, yaw, globes] of park.lamps) stand(k, at, yaw, () => lamp(k, globes))
  yield
  for (const [centre, yaw, paint, scale] of park.cars) {
    parkedCar(k, { centre, yaw, paint, scale, height: paint % 2 ? 1.05 : 0.982 })
    yield
  }
  for (const row of park.stands)
    for (const { at, yaw, i } of standsIn(row))
      stand(k, at, yaw, () => {
        cycleStand(k, 0, 0)
        if (i % 3 === 1) k.at(0.12, 0, 0, i % 2 ? 0.05 : Math.PI - 0.06, () => bicycle(k, ['#2f3a44', '#6d2f33', '#38605a'][i % 3], i % 2 === 0))
      })
}

/** Shelter for trolleys before Asda: steel posts, a clear roof and two rails. The ring runs round the roof. */
export function trolleys(k: Kit, middle: Vec2, yaw: number, long: number, wide: number) {
  terrain(k, () =>
    k.at(middle[0], 0, middle[1], yaw, () => {
      const steel = 'metal:#aeb3b4'
      for (const x of [-0.48, -0.16, 0.16, 0.48])
        for (const s of [-1, 1]) k.box(x * long, 1.18, s * (wide / 2 - 0.15), 0.08, 2.4, 0.08, steel)
      for (const s of [-1, 1]) {
        k.box(0, 2.38, s * (wide / 2 - 0.15), long, 0.09, 0.08, steel)
        for (const y of [0.35, 0.8]) k.box(0, y, s * (wide / 2 - 0.15), long * 0.96, 0.05, 0.04, steel)
      }
      for (const x of [-0.5, -0.25, 0, 0.25, 0.5]) k.box(x * long, 2.46, 0, 0.07, 0.07, wide, steel)
      k.box(0, 2.51, 0, long, 0.02, wide, 'glass:#b7c6c8')
      // Trolleys pushed into each other.
      for (const row of [-0.3, 0, 0.3])
        for (let i = 0; i < 9; i++) {
          const x = -long * 0.36 + i * 0.34
          k.box(x, 0.72, row * wide, 0.03, 0.46, 0.52, 'metal:#c3c8c9')
          k.box(x + 0.16, 1.02, row * wide, 0.3, 0.03, 0.54, i ? 'metal:#c3c8c9' : '#4d9a3f')
          k.box(x + 0.16, 0.2, row * wide, 0.3, 0.03, 0.5, 'metal:#a9aeaf')
        }
    })
  )
}
