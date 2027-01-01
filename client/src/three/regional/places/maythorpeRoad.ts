import { type Kit, rigid } from '../../kit'
import { edge } from '../../blocks/kestrelRiseFlats'
import { flatRoof } from '../../blocks/sidneyCourts'
import { coat } from '../homeFinish'
import { picnic, rails as fences, storeRing, undercroft, yaw } from '../maythorpeCourt'
import { flats } from '../maythorpeFlats'
import { garageStudios, terraces } from '../maythorpeGarages'
import { avenueHouses, house } from '../maythorpeHouses'
import { homes as rows } from '../maythorpePlots'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { store, wall } from '../railwayLights'
import { opening } from '../renardLights'
import { paintYard, rails, stand } from '../yardParts'
import { yards } from './plans/maythorpeRoad'

const homes: NonNullable<Place['homes']> = {
  w995663244: flats,
  w995663243: avenueHouses,
  w995663242: garageStudios,
  w995663241: terraces,
  w1255736805: terraces,
}
for (const row of rows) homes[row[0]] = (k, f) => house(k, f, row)

function courtStore(k: Kit) {
  const stock = coat('gault:#d3b784:#e2cc9c:0.479')
  flatRoof(k, storeRing, 3.063, 'metal:#797369')
  for (const [j, a] of storeRing.entries())
    edge(k, a, storeRing[(j + 1) % 4], (w) => {
      const doors = j === 0 ? [1.677, 4.883].map((x) => opening(x, 1.432, 0.109, 2.232, 'door')) : []
      wall(k, w, 3.111, stock, doors, 6)
      for (const o of doors) store(k, o)
    })
}
function table(k: Kit) {
  const birch = 'matte:#b5b2a6'
  const steel = 'metal:#7e8789'
  for (const x of [-0.669, 0.669]) {
    for (const s of [-1, 1]) k.rod(x, 0.711, s * 0.177, x, -0.014, s * 0.558, 0.055, steel, 7)
    k.box(x, 0.337, 0, 0.089, 0.092, 1.634, steel)
  }
  for (let j = -2; j <= 2; j++) k.box(0, 0.742, j * 0.146, 1.877, 0.067, 0.133, birch)
  for (const z of [-0.682, 0.682]) k.box(0, 0.416, z, 1.813, 0.071, 0.331, birch)
}

export default {
  homes,
  *paint(k) {
    yield* paintYard(k, yards)
    for (const { line, height, tint } of fences) {
      rails(k, line, height, tint, 'castConcrete:#d2c5af', 0.076)
      yield
    }
    parkedCar(k, {
      centre: undercroft.at,
      yaw: undercroft.yaw,
      paint: undercroft.paint,
      scale: undercroft.scale,
      height: 0.988,
    })
    stand(k, picnic, yaw, () => table(k))
    rigid(k, k.ground(...storeRing[0]), () => courtStore(k))
  },
} satisfies Place
