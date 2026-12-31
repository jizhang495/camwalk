import { mix } from '../../blocks/botolphMasonry'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { chieftainCorner } from '../chieftainCorner'
import { chieftainGable } from '../chieftainGable'
import { ironFence, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import {
  bin,
  binYaw,
  court,
  driveRail,
  east,
  lamps,
  lowBed,
  returnBed,
  wayRail,
  west,
  westYaw,
} from './plans/chieftainCorners'

function westCourt(k: Kit) {
  const paving = 'flags:#bea690'
  pave(
    k,
    [
      west(14.96, 0.033),
      west(14.96, 3.24),
      west(25.88, 3.24),
      west(25.88, -6.18),
      west(20.22, -6.18),
      west(20.22, -2.36),
      west(17.81, 0.033),
    ],
    -0.008,
    paving
  )
  pave(k, [west(22.75, -6.18), west(25.88, -6.18), west(25.68, -20.089), west(22.75, -20.089)], -0.009, paving)
  for (const edge of [driveRail, wayRail]) ironFence(k, edge, 0.911)
  for (let i = 0; i < 4; i++) {
    const centre = mix(lowBed[0], lowBed[1], (i + 0.5) / 4)
    stand(k, centre, westYaw, () => {
      leafyShrub(k, [0, 0.052, 0], 1.112, i % 2 ? 0.894 : 0.866, foliage('#a6b467'), {
        seed: 7 * i + 3,
        cards: 51,
        size: 0.217,
      })
    })
  }
  for (const [, point, yaw, h] of lamps)
    stand(k, point, yaw, () => {
      const blue = 'metal:#3f689b'
      k.cyl(0, h / 2 - 0.105, 0, 0.043, 0.073, h + 0.03, blue, 7)
      k.cyl(0, 0.667, 0, 0.083, 0.091, 1.572, blue, 7)
      k.box(0, h - 0.071, 0.309, 0.179, 0.112, 0.714, 'metal:#606361', -0.12)
      k.box(0, h - 0.121, 0.386, 0.18, 0.047, 0.522, '#ecdab5', -0.12)
    })
}

function eastCourt(k: Kit) {
  const flags = 'flags:#c1a988'
  pave(
    k,
    [
      east(-5.53, -12.56),
      east(-0.01, -12.56),
      east(-0.01, -9.86),
      east(-2.13, -9.86),
      east(-2.13, -0.09),
      east(-0.61, 1.66),
      east(9.15, 1.66),
      east(9.15, 0.036),
      east(11.41, 0.036),
      east(11.41, 1.66),
      east(17.51, 1.66),
      east(17.51, 4.26),
      east(-5.53, 4.26),
    ],
    -0.008,
    flags
  )
  for (const line of [court, returnBed]) {
    gardenWall(k, line, 0.284, 'stock:#c4a57b', '#aa997d', 0.844)
    thicket(k, line, 0.794, 1.436, {
      core: ['#93a550', '#839e48', '#849347'],
      size: 0.217,
      rough: 0.053,
      sprays: 12,
    })
  }
  stand(k, bin, binYaw, () => {
    const green = 'enamel:#305038'
    k.box(0, 0.347, 0, 0.527, 0.757, 0.486, green)
    k.box(0, 0.823, 0, 0.467, 0.195, 0.401, '#202624')
    k.box(0, 0.942, 0, 0.536, 0.061, 0.495, green)
    for (const x of [-0.234, 0.234]) k.box(x, 0.825, 0, 0.057, 0.236, 0.486, green)
    k.box(0, 0.544, 0.25, 0.297, 0.25, 0.016, 'enamel:#49a957')
  })
}

export default {
  homes: { w262206617: chieftainGable, w262226530: chieftainCorner },
  *paint(k) {
    westCourt(k)
    yield
    eastCourt(k)
  },
} satisfies Place
