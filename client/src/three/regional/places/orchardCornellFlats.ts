import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { flatRoof } from '../bakerWindows'
import { coat, panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { casement, glassCanopy } from '../orchardAsterParts'
import { light, pipe } from '../orchardFacades'
import type { Place } from '../placePainters'
import { walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden } from './plans/orchardCornellFlats'

const stock = coat('gault:#b99466')
const pale = coat('render:#e3decb')
const steel = 'metal:#635e56'

function balcony(k: Kit, x: number, depth: number) {
  for (let i = 0; i < 4; i++) {
    const y = 0.222 + 2.864 * i
    casement(k, x, y + 1.069, 3.125, 2.073, 4, 'none')
    if (i === 0) continue
    k.box(x, y - 0.083, depth * 0.45, 3.598, 0.137, depth + 0.179, steel)
    balustrade(k, x - 1.74, x + 1.74, y, depth, 'glass:#6c756c', 1.033)
    for (const sign of [-1, 1]) {
      k.at(x + sign * 1.716, 0, 0, Math.PI / 2, () =>
        balustrade(k, -depth, -0.067, y, 0, 'glass:#6c756c', 1.033)
      )
    }
    for (const u of [-1.72, -0.49, 0.49, 1.72])
      k.box(x + u, y + 0.523, depth + 0.038, 0.046, 1.109, 0.046, steel)
  }
}

// From Aster Way, the bands of pale render stop at a taller brick
// shoulder. The return towards the parking court drops one floor.
function flats(k: Kit, site: Feature) {
  const p = site.points,
    high = 11.537,
    low = 8.541,
    stair = 12.546
  const seam: Vec2 = [337.688, -3269.6]
  const body = [p[9], p[0], seam, p[3], p[4], p[7], p[8]]
  const wing = [seam, p[1], p[2], p[3]]
  const core = [p[7], p[4], p[5], p[6]]
  flatRoof(k, body, high, 0.06, '#a79576')
  flatRoof(k, wing, low, 0.061, '#938a77')
  flatRoof(k, core, stair, 0.054, '#887f6d')
  walls(
    k,
    site,
    high,
    ({ w }, base, i) => {
      if (i === 4) return
      const a = -w / 2,
        b = w / 2
      if (i === 0) {
        panel(k, a, b, base, high, 0, pale)
        panel(k, b - 5.584, b, base, high + 0.576, 0.043, stock)
        k.box(b - 2.8, high + 0.593, -0.031, 5.687, 0.117, 0.291, '#d4ba92')
        balcony(k, b - 2.803, 0.382)
        balcony(k, b - 9.956, 1.114)
        for (const y of [1.413, 4.215, 7.111, 9.962]) {
          casement(k, b - 6.524, y + 0.334, 0.746, 0.726, 1)
          casement(k, a + 3.59, y, 1.621, 1.342, 3)
        }
        pipe(k, a + 0.176, high)
        return
      }
      if (i === 2) {
        panel(k, a, b, low, high, 0, stock)
        casement(k, 0, 9.966, 1.701, 1.255, 3)
        return
      }
      panel(k, a, b, base, high, 0, i === 1 ? stock : pale)
      if (i === 3) return
      for (let j = 0; j < 4; j++) {
        light(k, -w * 0.223, 1.494 + 2.832 * j, 1.762, 1.252, 3)
        light(k, w * 0.227, 1.494 + 2.832 * j, 1.605, 1.229)
      }
    },
    body
  )
  walls(
    k,
    site,
    low,
    ({ w }, base, i) => {
      if (i === 3) return
      panel(k, -w / 2, w / 2, base, low, 0, i === 0 ? pale : stock)
      for (let j = 0; j < 3; j++) {
        if (i === 1) light(k, 0, 1.444 + 2.817 * j, 1.693, 1.284, 3)
        else for (const x of [-3.846, 0, 3.843]) light(k, x, 1.455 + 2.817 * j, 1.513, 1.274)
      }
    },
    wing
  )
  walls(
    k,
    site,
    stair,
    ({ w }, base, i) => {
      panel(k, -w / 2, w / 2, i === 0 ? high : base, stair, 0, stock)
      if (i === 2) {
        glassCanopy(k, 0)
        for (const y of [4.25, 7.028, 9.956]) casement(k, 0, y, 2.18, 1.641, 3)
      }
    },
    core
  )
}
export default {
  homes: { w262596830: flats },
  *paint(k) {
    yield* paintYard(k, garden)
  },
} satisfies Place
