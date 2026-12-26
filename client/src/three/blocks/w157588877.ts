import type { Kit } from '../kit'
import { apron, attic, cornice, lights, plainTile, stack } from './cathsCourts'
import { drain } from './garretWindows'
import type { BuildingDetail } from './types'

// Johns’ Building, looking across Sherlock Court. The college plan marks
// the three staircase doors I, J and K. The projecting bay belongs to J.
// https://www.orconsult.co.uk/projects/sherlock-court-st-catharines-college-university-of-cambridge/
const weldon = 'portland:#dcc296',
  honey = 'portland:#f0d6ad',
  red = 'brick:#dc9779'

function stair(k: Kit, x: number, centre: boolean) {
  k.box(x, 1.694, 0.042, centre ? 2.282 : 1.814, 3.451, 0.17, weldon)
  k.box(x, 1.526, 0.141, 1.415, 3.063, 0.063, 'wood:#42291e')
  k.box(x, 1.733, 0.177, 1.118, 2.226, 0.034, 'leaded:#514743')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.211, 1.734, 0.2, 0.053, 2.26, 0.037, 'wood:#55331f')
    k.box(x + s * 0.764, 1.535, 0.142, 0.092, 3.088, 0.128, honey)
  }
  for (const y of [1.38, 2.287, 3.105]) k.box(x, y, 0.199, 1.384, 0.083, 0.047, 'wood:#593124')
  k.box(x + 0.568, 1.131, 0.221, 0.043, 0.241, 0.051, 'metal:#cb9a51')
  k.box(x, 3.153, 0.148, 1.731, 0.107, 0.143, honey)
  k.box(x, 0.076, 0.094, 1.763, 0.162, 0.309, 'stone:#b6a287')
}

function oriel(k: Kit) {
  stair(k, 0, true)
  k.box(0, 6.973, 0.155, 2.271, 7.472, 0.379, weldon)
  for (const y of [3.414, 4.358, 7.455, 10.566]) k.box(0, y, 0.279, 2.471, 0.141, 0.344, honey)
  k.at(0, 0, 0.317, 0, () => {
    lights(k, 0, 5.719, 1.756, 2.255, 2, honey, true)
    lights(k, 0, 9.091, 1.756, 1.746, 2, honey, false)
    // Carved panels above the stair and between the window heads.
    for (const y of [3.861, 7.785]) {
      k.box(0, y, 0.066, 0.842, 0.572, 0.134, 'stone:#b3936c')
      k.box(0, y, 0.138, 0.739, 0.478, 0.057, honey)
      k.cyl(0, y, 0.167, 0.191, 0.191, 0.063, weldon, 8, Math.PI / 2)
    }
  })
}

export default {
  id: 'w157588877',
  name: 'St Catharine’s Johns’ staircase oriel',
  view: [-12.8, 145.35, -28.711, 155.997, 5.4],
  wall: red,
  roof: plainTile,
  facade(k, { w, h, x, yaw }) {
    if (w > 28) {
      cornice(k, w, h, weldon)
      apron(k, w, h, 2.186, true, true)
      for (const y of [0.417, 3.574, 7.416])
        k.box(0, y, 0.032, w, 0.193, 0.164, y < 1 ? 'stone:#ac9477' : weldon)
      oriel(k)
      for (const s of [-1, 1]) {
        for (let i = 1; i <= 4; i++) {
          const u = s * i * 3.381
          const n = i === 3 ? 2 : 3
          const width = n === 3 ? 1.947 : 1.553
          if (i === 3) stair(k, u, false)
          else lights(k, u, 1.914, width, 2.071, n, weldon, false, 'leaded:#615f5c')
          lights(k, u, 5.647, width, 2.154, n, weldon, true)
          lights(k, u, 9.069, width, 1.571, n, weldon, false)
          attic(k, u, h, 'flat', 3)
        }
        for (const u of [5.051, 14.97]) drain(k, s * u, h)
        stack(k, s * 11.967, 14.143, -3.505, 4)
      }
    } else if (w > 20) {
      cornice(k, w, h, weldon)
      apron(k, w, h, 2.181)
      k.box(0, 3.574, 0.051, w, 0.192, 0.173, weldon)
      for (let i = 0; i < 8; i++) {
        const u = (i - 3.5) * 3.156
        // The single-storey garage occupies the middle of this wall.
        if (u < -8 || u > 4) lights(k, u, 1.901, 1.436, 1.985, 2, weldon, false)
        lights(k, u, 5.647, 1.597, 2.103, 2, weldon)
        lights(k, u, 9.069, 1.597, 1.565, 2, weldon)
        if (i % 2 === 0) attic(k, u, h, 'flat')
      }
      for (const u of [-9.467, 9.467]) drain(k, u, h)
    } else if (Math.cos(yaw) < -0.9) {
      cornice(k, w, h, weldon)
      for (const u of [-3.73, 0, 3.73]) {
        lights(k, u, 2.063, 1.359, 1.831, 2, weldon)
        lights(k, u, 5.654, 1.359, 1.963, 2, weldon)
        lights(k, u, 9.012, 1.359, 1.507, 2, weldon)
      }
    } else if (x < -38) {
      cornice(k, w, h, weldon)
      for (const y of [1.961, 5.678, 9.067]) lights(k, 0, y, 1.452, y > 8 ? 1.516 : 1.965, 2, weldon)
    }
    return true
  },
} satisfies BuildingDetail
