import { terrain, type Kit } from '../../kit'
import { bin as wheelie } from '../devonshireParts'
import { streetName } from '../defrevilleGrounds'
import type { Place } from '../placePainters'
import { shrub } from '../placeParts'
import { bin, close, pillar, plate, tilt, vents, yaw } from './plans/highStreetChesterton'

// A narrow painted service box and the broad louvred cabinet below
// the pollarded hedge. The broad door has two separate banks of vents.
function cabinet(k: Kit, wide: boolean) {
  const w = wide ? 1.158 : 0.42,
    h = wide ? 1.057 : 1.028,
    d = wide ? 0.392 : 0.347
  const green = 'metal:#444831',
    grey = 'metal:#6a7472'
  const finish = wide ? grey : green
  k.box(0, h * 0.5 - 0.034, 0, w, h + 0.082, d, finish)
  k.box(0, h + 0.012, 0, w + 0.014, 0.028, d + 0.01, finish)
  if (wide)
    for (const s of [-1, 1]) {
      k.box(s * 0.271, 0.533, d * 0.51, 0.502, 0.827, 0.025, 'metal:#253332')
      for (let i = 0; i < 7; i++)
        k.box(s * 0.271, 0.232 + i * 0.109, d * 0.51 + 0.026, 0.493, 0.059, 0.092, grey, 0.332)
    }
  else {
    k.box(0, 0.962, 0.176, 0.357, 0.071, 0.019, '#2f3424')
    k.box(0.062, 0.128, 0.184, 0.065, 0.059, 0.038, '#343e34')
  }
}

export default {
  *paint(k) {
    terrain(k, () => {
      k.at(pillar[0], 0, pillar[1], yaw, () => cabinet(k, false))
      k.at(vents[0], 0, vents[1], yaw, () => cabinet(k, true))
      k.at(bin[0], 0, bin[1], yaw, () => {
        wheelie(k, 0, 0, '#414b34', 0, 1, 1.074)
        k.box(0, 0.622, 0.262, 0.286, 0.383, 0.009, '#347034')
        k.box(0, 0.639, 0.269, 0.197, 0.031, 0.009, '#bbbd8c')
      })
    })
    yield
    streetName(k, plate[0], -plate[1], tilt, 'GRAYLING CLOSE', 1.312)
    shrub(k, ...close(-1.719, -12.914), 1.831, '#475836')
    shrub(k, ...close(-1.866, -14.126), 2.172, '#4c6231')
    shrub(k, ...close(-2.379, -14.995), 1.361, '#4b6938')
  },
} satisfies Place
