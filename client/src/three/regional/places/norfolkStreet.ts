import { rigid } from '../../kit'
import { kerbside } from '../kerbside'
import { climber, creeper } from '../newnhamPlanting'
import { slabs } from '../norfolkPaving'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { front, wave } from '../sturtonFronts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { bays, hump, kerbs, lines, mouths, way } from './plans/norfolkStreet'

// Surface of Norfolk Street. Buff slabs with a length of tarmac before 94 to 98, concrete kerbs and
// double yellow lines on the north side: page of 92 Norfolk Street on capturingcambridge.org, 11
// September 2020. Bay marks, slabs on the south side and the sign for the hump beside the Old School:
// https://www.geograph.org.uk/photo/6448321 (John Sutton, 20 April 2020). The creeper over 116 and
// its name plate were photographed on 11 September 2020, only from close by, so how far the leaves
// reach is an estimate. So are the ends of lines and bays.
const sides = { [-1]: kerbOf(kerbs[-1], mouths[-1], []), 1: kerbOf(kerbs[1], mouths[1], []) }
const buff = 'flags:#cdbb9c',
  grey = 'flags:#c6bfae'

export default {
  ribbon(k, f, index, section) {
    if (f.id !== way) return
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, way, kerbs, lines, bays, sides)
    yield
    slabs(k, way, kerbs, [
      [-1, 99.6, 120.2, buff],
      [-1, 129.6, 173.9, buff],
      [1, 64.6, 128.4, grey],
      [1, 129.4, 174.6, grey],
    ])
    yield
    rigid(k, k.ground(...hump), () =>
      k.at(hump[0], 0, hump[1], Math.PI / 2 - 0.1, () => {
        const y = 2.7
        k.box(0, y, 0.07, 0.62, 0.86, 0.012, '#e0a83a')
        const face = (h: number, z: number, tint: string) =>
          k.tri([-h, y - h * 0.62 + 0.1, z], [h, y - h * 0.62 + 0.1, z], [0, y + h * 1.12 + 0.1, z], tint)
        face(0.28, 0.079, '#b3261f')
        face(0.2, 0.083, '#ece9e0')
        k.box(0, y + 0.03, 0.085, 0.17, 0.035, 0.004, '#1f2022')
        k.box(0, y - 0.29, 0.079, 0.5, 0.2, 0.006, '#ece9e0')
      })
    )
    yield
    front(k, 'w48204310', (plan, holes) => {
      climber(k, 116, [1.2, plan.wide], (x) => 3.4 + (x - 1.2) * 0.42 + wave(x, 3), holes, creeper, {
        density: 15,
      })
      k.box(plan.wide - 0.95, 2.78, 0.03, 1.32, 0.2, 0.04, '#e9e7df')
      k.sign(plan.wide - 0.95, 2.78, 0.052, 1.26, 0.16, 'NORFOLK STREET', '#e9e7df', '#1d1f21', 0, {
        border: false,
        height: 0.7,
        weight: 700,
      })
      // East gable: X runs from the front corner to the back.
      k.at(plan.wide, 0, 0, Math.PI / 2, () =>
        climber(k, 117, [0.05, 5.6], (x) => 5.2 - x * 0.28 + wave(x, 8), [], creeper, { density: 13 })
      )
    })
  },
} satisfies Place
