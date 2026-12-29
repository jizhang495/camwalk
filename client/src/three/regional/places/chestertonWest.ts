import { rng } from '../../../art/pixel'
import { absolute, type Kit } from '../../kit'
import { carlylePair, lockHouse, mewsHouse } from '../chestertonWestHomes'
import { changingRooms, drum, jubilee, kiosk, ticketOffice, toilets } from '../chestertonWestLido'
import type { Place } from '../placePainters'
import { along, alongParts } from '../placeParts'
import { garden, gateway, railing } from './plans/chestertonWest'

// Wall of the lock house and the railing on the river side of Chesterton Road.
// Wall: grey concrete panels between capped piers and a green gate,
// https://www.geograph.org.uk/photo/5106058 (8 April 2016) and
// https://www.geograph.org.uk/photo/8298283 (9 April 2026).
// Railing: black posts with two rails,
// https://www.geograph.org.uk/photo/4368648 (20 February 2015).
// The line of both is estimated from the photographs and the mapped paths.
const cast = 'stone:#d9d7d0',
  cap = 'stone:#e3e1da'

function* gardenWalls(k: Kit) {
  for (const [, line] of garden)
    yield* alongParts(k, line, 2.1, (size, _, last) => {
      k.box(0, 0.4, 0, size, 1.1, 0.16, cast)
      k.box(0, 0.12, 0, size, 0.5, 0.22, cast)
      k.box(0, 0.98, 0, size, 0.12, 0.26, cap)
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
        k.box(x, 0.45, 0, 0.34, 1.4, 0.34, cast)
        k.box(x, 1.18, 0, 0.42, 0.1, 0.42, cap)
      }
    })
  // The gate stands open against the wall inside.
  along(k, [...gateway], 2, (size) =>
    k.at(-size / 2 + 0.2, 0, -0.1, Math.PI / 2, () => {
      k.box(0.55, 0.6, 0, 1.05, 0.95, 0.05, 'matte:#2b7a5c')
      for (const y of [0.25, 0.95]) k.box(0.55, y, 0.035, 1.05, 0.1, 0.03, 'matte:#24694f')
    })
  )
}

// The photographed strip has some straw and leaf litter between the
// post feet and the asphalt. Keep the nearest 15 cm of turf clear.
function railGrass(k: Kit, size: number, random: ReturnType<typeof rng>) {
  absolute(k, () => {
    for (let i = 0; i < 32; i++) {
      const x = random(size) - size / 2
      // Jubilee Gardens turf ends short of the asphalt. Root the outer
      // blades in the lower infill and leave fallen leaves on the lawn.
      const z = -0.06 - random(i % 5 ? 0.98 : 0.49)
      const y = k.ground(x, z) - (i % 5 ? 0.107 : 0.053)
      const lean = random(0.11) - 0.055
      if (i % 5) {
        k.tri(
          [x - 0.011, y, z],
          [x + 0.011, y, z],
          [x + lean, y + 0.091 + random(0.061), z - 0.038],
          i % 3 ? '#7a883b' : '#a29457'
        )
      } else {
        k.tri(
          [x - 0.042, y + 0.017, z],
          [x, y + 0.03, z + 0.04],
          [x + 0.044, y + 0.021, z + lean],
          i % 2 ? '#87623c' : '#9e854e'
        )
      }
    }
  })
}

const place: Place = {
  *paint(k) {
    yield* gardenWalls(k)
    const random = rng(4368648)
    let distance = 0
    yield* alongParts(k, railing, 2.3, (size, _, last) => {
      // Shallow iron collars at the lower rail and foot. Retain the
      // mapped line, post spacing and the two original rail levels.
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
        k.cyl(x, 0.45, 0, 0.055, 0.065, 1.1, 'metal:#393d39', 8)
        k.cyl(x, 0.073, 0, 0.076, 0.076, 0.06, 'metal:#4c4a41', 8)
        k.cyl(x, 0.5, 0, 0.071, 0.071, 0.054, 'metal:#555652', 8)
        k.ball(x, 1.03, 0, 0.07, 0.07, 0.07, 'metal:#3b3f3a')
      }
      for (const y of [0.5, 0.88]) k.box(0, y, 0, size, 0.037, 0.035, 'metal:#373c37')
      if (distance > 49 && distance < 92) railGrass(k, size, random)
      distance += size
    })
  },
  homes: {
    w242629373: lockHouse,
    w136608465: carlylePair,
    w166456166: mewsHouse,
    w296451640: drum,
    w296451644: changingRooms,
    w296451645: ticketOffice,
    w898085573: kiosk,
    w367664940: toilets,
    w166456175: jubilee,
  },
}
export default place
