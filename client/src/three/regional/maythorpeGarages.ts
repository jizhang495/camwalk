import type { Feature } from '../../geo'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { studios, stairStart } from './maythorpePlots'
import { ospreyGarage } from './ospreyGarages'
import { metal, store, wall } from './railwayLights'
import { opening, pipe, rail } from './renardLights'
import { frameOf } from './solidSpans'

const pale = coat('gault:#d8bd90:#eccea3:0.518')

// The two-storey hip over the garage at 271 is visible above the
// side wall from Osprey Drive. Use it to estimate the adjoining bays.
export function garageStudios(k: Kit, f: Feature) {
  const [a, b] = studios
  const at = frameOf(a, b),
    length = Math.hypot(a[0] - b[0], a[1] - b[1])
  const step = (length - 6.586) / 7
  for (let i = 0; i < 8; i++) {
    const left = -length / 2 + (i ? 6.586 + (i - 1) * step + 0.18 : 0)
    const right = -length / 2 + 6.586 + i * step - (i === 7 ? 0 : 0.18)
    ospreyGarage(k, { ...f, points: [at(left, 0), at(right, 0), at(right, -6.22), at(left, -6.22)] }, true)
    if (i)
      edge(k, at(left - 0.36, 0), at(left, 0), (w) => {
        k.box(w / 2, 1.371, -0.094, w, 3.337, 0.107, metal)
        k.box(w / 2, 1.371, -6.113, w, 3.337, 0.107, pale.tint)
      })
  }
}

// Open terrace and separate secure store above and beside the
// paired bays at 281. Only the garden side has an external stair.
export function terraces(k: Kit, f: Feature) {
  const [a, b, c, d] = f.points,
    p = [b, c, d, a]
  const end = f.id === 'w1255736805',
    count = end ? 2 : 7
  const high = 2.914
  flatRoof(k, p, high - 0.043, end ? 'metal:#777168' : 'flags:#b5a595')
  for (const [j, t] of p.entries())
    edge(k, t, p[(j + 1) % 4], (w) => {
      const doors: Hole[] = []
      const long = j === 0 || j === 2
      if (long) {
        const bay = w / count
        for (let i = 0; i < count; i++) {
          const x = (i + 0.5) * bay
          if (j === 0) {
            const hand = i % 2 ? 1 : -1
            doors.push(opening(x - hand * 0.565, bay - 1.781, 0.062, 2.289, 'door'))
            doors.push(opening(x + hand * (bay / 2 - 0.731), 0.926, 0.125, 2.241, 'door'))
            pipe(k, i * bay + 0.046, high)
          } else doors.push(opening(x - bay * 0.241, 1.027, 0.103, 2.25, 'door'))
          if (!end && j === 0 && i) k.box(i * bay, high + 0.644, -2.453, 0.104, 1.321, 4.775, 'matte:#8e846e')
        }
      }
      wall(k, w, high, pale, doors, 8)
      for (const o of doors) store(k, o, o.w > 2)
      if (end) return
      const n = long ? count : 1
      for (let i = 0; i < n; i++) {
        const width = w / n
        if (j === 2 && i === 4) {
          const bottom = stairStart
          const opening = bottom + 3.557
          const start = i * width + 0.064,
            finish = start + width - 0.128
          for (const [u, v] of [
            [start, opening],
            [opening + 1.024, finish],
          ]) {
            k.at((u + v) / 2, high, -0.111, 0, () => rail(k, v - u, 0, metal))
          }
          for (let q = 0; q < 14; q++) {
            const y = (high * (q + 1)) / 14
            k.box(bottom + q * 0.266, y / 2 - 0.148, 0.579, 0.269, y + 0.296, 1.032, 'castConcrete:#b8ab96')
          }
          const top = bottom + 3.643
          k.box(top + 0.421, high / 2 - 0.148, 0.579, 1.013, high + 0.296, 1.033, 'castConcrete:#b8ab96')
          for (const x of [bottom, bottom + 1.756, top, top + 0.914]) {
            const base = high * Math.min(1, (x - bottom) / 3.643)
            k.box(x, base + 0.413, 1.075, 0.062, 1.103, 0.051, metal)
          }
          k.rod(bottom, 0.944, 1.075, top, high + 0.945, 1.075, 0.031, metal, 6)
          k.box(top + 0.452, high + 0.945, 1.075, 0.933, 0.066, 0.061, metal)
        } else k.at((i + 0.5) * width, high, -0.111, 0, () => rail(k, width - 0.129, 0, metal))
      }
    })
}
