import { panel, stroke } from '../../blocks/botolphMasonry'
import { rigid, terrain, type Kit } from '../../kit'
import { dragonPoint as at, yaw } from '../greenDragonPlan'
import { postAndRail } from '../kiteFurniture'
import { tableSet } from '../newnhamPlanting'
import type { Place } from '../placePainters'
import { boardFence, hedge } from '../placeParts'
import {
  bankFence,
  bankHedge,
  benches,
  cafe,
  gate,
  path,
  rail,
  rampHedge,
  routes,
} from './plans/greenDragonGarden'

// Weathered wooden A-frames, with the planks and seats on one level.
// https://greendragoncambridge.co.uk/wp-content/uploads/IMG_38581.jpg
function bench(k: Kit) {
  const wood = 'weatheredOak:#614732'
  for (let i = -2; i <= 2; i++)
    k.box(0, 0.732, i * 0.151, 1.806, 0.053, 0.139, i % 2 ? wood : 'weatheredOak:#715337')
  for (const s of [-1, 1]) {
    for (const z of [0.582, 0.727]) k.box(0, 0.427, z * s, 1.806, 0.05, 0.136, wood)
    k.box(s * 0.614, 0.359, 0, 0.094, 0.099, 1.51, wood)
    k.box(s * 0.614, 0.67, 0, 0.106, 0.086, 0.737, wood)
    for (const t of [-1, 1]) k.box(s * 0.614, 0.315, t * 0.438, 0.094, 0.881, 0.09, wood, -t * 0.527)
    k.rod(0, 0.641, 0, s * 0.581, 0.343, 0, 0.048, wood, 4)
  }
}

// Cycle direction finger and route number at the head of the footbridge.
// Chris Heaton, 13 August 2024, https://www.geograph.org.uk/photo/7853272
function finger(k: Kit) {
  const blue = 'enamel:#21558f'
  k.cyl(0, 1.726, 0, 0.048, 0.061, 3.67, 'metal:#939495', 7)
  k.box(0, 3.333, 0, 0.551, 0.169, 0.043, blue)
  k.box(0, 3.333, 0.022, 0.536, 0.152, 0.006, '#eee9de')
  panel(k, 0, 3.333, 0.026, 0.521, 0.14, blue)
  for (const [u, v] of [
    [0.013, 0],
    [-0.15, 0.046],
    [-0.15, -0.046],
  ])
    stroke(k, -0.208, 3.333, u, 3.333 + v, 0.031, 0.019, '#f4f0df')
  k.sign(0.161, 3.332, 0.032, 0.138, 0.119, '51', '#b64360', '#fffaf3', 0, { border: false, font: 'Arial' })
  k.at(0, 3.526, 0, 1.13, () => {
    k.box(0, 0, 0, 0.449, 0.171, 0.059, blue)
    k.sign(0, 0, 0.034, 0.131, 0.112, '51', '#b64360', '#fffaf3', 0, { border: false, font: 'Arial' })
  })
}

export default {
  *paint(k) {
    postAndRail(k, rail, 2.76)
    boardFence(k, gate, 2.16, '#342d2b')
    boardFence(k, bankFence, 1.52, '#877456')
    hedge(k, bankHedge, 1.52, 0.661, '#455834')
    hedge(k, rampHedge, 5.63, 1.41, '#324a32')
    const [gx, gz] = at(-1.83, -0.191)
    rigid(k, k.ground(gx, gz), () =>
      k.at(gx, 0, gz, yaw, () => {
        k.sign(0, 1.698, 0.017, 1.83, 0.279, 'PATIO  &  GARDEN', '#2c2725', '#e5dfd7', 0, { border: false })
      })
    )
    terrain(k, () => {
      k.convexGround(path, 0.019, 'flags:#a49078')
      // The paving extends from the bays to the back of the kerb. Keep
      // the existing raised footway and street surface above this strip.
      k.convexGround([at(-5, -0.32), at(-5, 1.52), at(0, 1.52), at(0, -0.32)], 0.017, 'asphalt:#9f9a91')
      k.convexGround([at(0, 0), at(0, 1.52), at(28.5, 1.52), at(28.5, 0)], 0.017, 'asphalt:#9f9a91')
    })
    rigid(k, k.ground(...routes), () => k.at(routes[0], 0, routes[1], yaw, () => finger(k)))
    yield
    for (const [x, z] of cafe) tableSet(k, x, z, yaw)
    for (const {
      point: [x, z],
      angle,
    } of benches) {
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle, () => bench(k)))
      yield
    }
  },
} satisfies Place
