import { rigid, type Kit } from '../../kit'
import { planter } from '../millTenisonDisplays'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { benches, face, pot, yaw } from './plans/wolfsonCombination'

// Stained timber benches with an arched top rail. Seen to either side
// of the central glazing, with the flower pot in the Bredon recess.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3774-1024x683.jpg
function gardenSeat(k: Kit) {
  const wood = 'wood:#5d3632'
  for (const s of [-1, 1]) {
    k.box(s * 0.754, 0.291, 0.206, 0.067, 0.633, 0.067, wood)
    k.box(s * 0.754, 0.412, -0.205, 0.069, 0.884, 0.067, wood)
    k.box(s * 0.754, 0.612, 0.017, 0.078, 0.056, 0.505, wood)
    k.box(s * 0.371, 0.879, -0.211, 0.777, 0.084, 0.061, wood, 0, 0, -s * 0.095)
  }
  k.box(0, 0.391, 0.219, 1.468, 0.087, 0.047, wood)
  for (let j = 0; j < 4; j++) k.box(0, 0.442, 0.194 - j * 0.113, 1.464, 0.037, 0.096, wood)
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.128,
      h = 0.466 - Math.abs(x) * 0.096
    k.box(x, 0.421 + h / 2, -0.201, 0.056, h, 0.047, wood)
  }
}

export default {
  *paint(k) {
    const at = face.at
    pave(
      k,
      [at(0.1, 0), at(7.737, 0), at(7.737, -0.5), at(9.437, -0.5), at(9.437, 1.78), at(0.1, 1.835)],
      -0.019,
      'flags:#ad9c89'
    )
    for (const [x, z] of benches) {
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => gardenSeat(k)))
      yield
    }
    const [x, z] = pot
    rigid(k, k.ground(x, z), () => {
      planter(k, x, 0, z, 0.241, 4, 0.429)
      for (let i = 0; i < 6; i++) {
        const u = Math.cos(i * 2.4) * 0.191,
          v = Math.sin(i * 2.4) * 0.166,
          y = 0.624 + 0.093 * (i % 3)
        k.rod(x, 0.334, z, x + u, y, z + v, 0.012, '#647536', 4)
        k.cyl(x + u, y, z + v, 0.082, 0.059, 0.103, i % 2 ? '#d89839' : '#e4c757', 7)
      }
    })
  },
} satisfies Place
