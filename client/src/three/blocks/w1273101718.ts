import { onFront, wall, type Bands } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { garageDoor } from '../regional/placeParts'
import { lid } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// Row of garages between Carlow and the homes north of Norfolk Street. The 2019 height
// survey gives a level roof 2.1 to 2.4 m high. The doors face the service way and the other
// row to the north. No photograph was found, so the twenty doors, their colours and the
// brick piers are estimates.
const brick: Bands = [[99, coat('gault:#b79c69')]]
const paints = ['#4f6a78', '#6f7d6a', '#e2dfd6', '#7a4a3f', '#4a5560', '#8d9298', '#d9d5c8']
const high = 2.36,
  bays = 20

export default {
  id: 'w1273101718',
  name: 'Garages at St Matthew’s Street',
  view: [1370.5, -125.3, 1366.8, -118.3, 1.3],
  wall: 'stock:#b79c69',
  roofRise: 0,
  mass(k, b) {
    onFront(k, b, 2, (s) => {
      const ring = [2, 3, 0, 1].map((i) => s.ring[i])
      const [p, q, r, t] = ring
      const w = s.width,
        step = w / bays
      wall(k, s, p, q, { tops: high, bands: brick }, () => {
        for (let i = 0; i < bays; i++) {
          const x = (i + 0.5) * step
          const y = s.grade(x, 0.3) + 0.02
          k.at(0, 0, 0, 0, () =>
            garageDoor(k, x, y, 2.2, paints[(i * 5 + (i >> 2)) % paints.length], '#5b5148')
          )
        }
      })
      wall(k, s, q, r, { tops: high, bands: brick })
      wall(k, s, r, t, { tops: high, bands: brick })
      wall(k, s, t, p, { tops: high, bands: brick })
      // Felt roof over a dark board, a little forward over the doors.
      const roof = [
        [p[0] - 0.08, 0.22],
        [q[0] + 0.08, 0.22],
        [r[0] + 0.08, r[1] - 0.08],
        [t[0] - 0.08, t[1] - 0.08],
      ] as [number, number][]
      lid(k, roof, high + 0.12, coat('felt:#6c6b66'))
      k.box(w / 2, high + 0.03, 0.16, w + 0.16, 0.2, 0.14, '#3d3a36')
      k.box(w / 2, high + 0.03, r[1] - 0.02, w + 0.16, 0.2, 0.1, '#3d3a36')
      for (const x of [-0.03, w + 0.03])
        k.box(x, high + 0.03, r[1] / 2 + 0.05, 0.1, 0.2, -r[1] + 0.25, '#3d3a36')
    })
    return true
  },
} satisfies BuildingDetail
