import type { Kit } from '../../kit'
import { ospreyHouse } from '../ospreyHouses'
import { oxbowCoachHouse, oxbowGarage } from '../oxbowCourts'
import { oxbowFlats } from '../oxbowFlats'
import { foresterVilla } from '../oxbowHouses'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, cycleStand, pave, shrub } from '../placeParts'
import { paintYard, rails } from '../yardParts'
import { plot } from '../yardPlan'
import {
  at,
  bench,
  coaches,
  cycle,
  flats,
  garages,
  houses,
  lamp,
  low,
  planting,
  signs,
  villas,
  yards,
  yaw,
} from './plans/oxbowPlace'

const homes: NonNullable<Place['homes']> = {}
homes[flats] = oxbowFlats
for (const [i, id] of villas.entries()) homes[id] = (k, f) => foresterVilla(k, f, i)
for (const [i, id] of coaches.entries()) homes[id] = (k, f) => oxbowCoachHouse(k, f, i + 1)
for (const [i, id] of garages.entries()) homes[id] = (k, f) => oxbowGarage(k, f, i)
for (const [id, n, face, left] of houses) homes[id] = (k, f) => ospreyHouse(k, f, n, left, face)

const black = 'metal:#262b2c'

function details(k: Kit) {
  for (const p of signs)
    stand(k, p, yaw, () => {
      for (const x of [-0.481, 0.481]) k.box(x, 0.357, 0, 0.066, 1.025, 0.071, black)
      k.box(0, 0.811, 0, 1.341, 0.252, 0.085, black)
      k.box(0, 0.811, 0.047, 1.299, 0.213, 0.018, '#ebeae2')
      k.sign(0, 0.811, 0.062, 1.192, 0.148, 'OXBOW PLACE', 'transparent', '#25252d', 0, { weight: 500 })
    })
  stand(k, lamp, yaw + Math.PI / 2, () => {
    k.cyl(0, 2.544, 0, 0.048, 0.069, 5.541, black, 9)
    k.cyl(0, 0.431, 0, 0.072, 0.09, 1.148, black, 9)
    k.rod(0, 5.281, 0, 0, 5.663, 0.178, 0.044, black, 7)
    k.rod(0, 5.663, 0.178, 0, 5.819, 0.593, 0.039, black, 7)
    k.cyl(0, 5.807, 0.646, 0.138, 0.281, 0.096, black, 12)
    k.cyl(0, 5.739, 0.646, 0.259, 0.221, 0.049, 'light:#e1dfd1', 12)
  })
  stand(k, bench, yaw, () => {
    const grey = 'metal:#b6b1a6'
    for (const x of [-1.03, 1.03]) {
      k.box(x, 0.15, 0, 0.114, 0.572, 0.338, 'castConcrete:#ded4c0')
      k.box(x, 0.413, 0, 0.142, 0.051, 0.553, black)
    }
    for (let i = 0; i < 7; i++) k.box(0, 0.465, (i - 3) * 0.081, 2.612, 0.058, 0.057, grey)
  })
  stand(k, cycle, yaw, () => cycleStand(k, 0, 0))
}

export default {
  homes,
  *paint(k) {
    yield* paintYard(k, yards)
    // The garden rails by the green rise almost from the grass.
    for (const { line, height } of low) {
      rails(k, line, height, 'castConcrete:#d0c1ac', 'castConcrete:#ded2bd', 0.124)
      yield
    }
    details(k)
    yield
    for (const { centre } of planting) {
      pave(k, plot(centre, yaw, 0.962, 1.087), -0.018, 'aggregate:#856a4d')
      stand(k, centre, yaw, () => {
        for (const x of [-0.358, 0.358]) k.cyl(x, 0.422, 0, 0.034, 0.041, 1.142, 'matte:#a5865e', 8)
        k.box(0, 0.884, 0.033, 0.779, 0.061, 0.069, 'matte:#a68359')
      })
    }
    yield
    // Keep planting within the left verge of the Oxbow Place bend.
    along(k, [at(7.983, -29.896), at(8.09, -16.617)], 0.862, (_, i) => {
      shrub(k, 0, Math.sin(i) * 0.073, 0.571 + (i % 4) * 0.062, i % 3 ? '#697639' : '#7c7e48')
    })
  },
} satisfies Place
