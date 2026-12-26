import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, between, doors, lights, pitch, section, sheet, wall } from './kingsSchool'
import type { BuildingDetail } from './types'

// Two distinct roofs in the 1 m surface survey. The 2021 grounds
// drawing identifies both the long classroom range and workshops.
// https://www.kcs.cambs.sch.uk/wp-content/uploads/2021/03/Kings-College-Cambridge-grounds-map.pdf
const buff = 'stock:#c8ad92',
  tile = 'plain:#89705e'
const frame = '#ede8da',
  trim = 'metal:#756860',
  eaves = 2.96

function classroom(k: Kit, a: Vec2, b: Vec2, front: boolean) {
  section(k, a, b, (w) => {
    wall(k, w, eaves, buff)
    k.box(w / 2, 0.23, 0.012, w, 0.33, 0.066, 'stock:#a38368')
    if (front) {
      // From the school side the separate tall lights give way to
      // a much longer bank of glazing towards the workshops.
      for (const [x, n] of [
        [3.92, 6],
        [9.21, 1],
        [12.73, 3],
        [16.21, 1],
        [22.68, 9],
        [31.01, 5],
      ]) {
        lights(k, x, 1.76, 0.78 * n, 1.91, n, 3, frame, x > 16 ? 'glass:#405464' : 'glass:#4e6068')
      }
    } else {
      for (const x of [3.24, 10.72, 20.03, 29.38]) {
        lights(k, x, 1.94, 4.06, 1.36, 5, 2, frame)
      }
      for (const x of [7.01, 24.75]) {
        doors(k, x, x < 9 ? -0.094 : -0.025, 1.72, 2.25, trim, 'enamel:#4b5550')
        k.box(x, 2.41, 0.118, 2.12, 0.083, 0.433, trim)
      }
    }
    k.box(w / 2, 2.85, 0.11, w + 0.18, 0.116, 0.274, frame)
    for (const x of [0.37, 15.12, w - 0.37]) k.cyl(x, 1.38, 0.095, 0.056, 0.056, 3.08, trim, 6)
  })
}

function workshops(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2) {
  const finish = 'stock:#bda187',
    h = 5.51
  // A shorter cross gable terminates the east end.
  const turn = between(a, b, 0.435),
    back = between(d, c, 0.435)
  pitch(k, [a, turn, back, d], h, 1.06, finish, tile, trim)
  pitch(k, [b, c, back, turn], h, 1.26, finish, tile, frame)
  const ring = [a, b, c, d]
  ring.forEach((p, n) =>
    section(k, p, ring[(n + 1) % 4], (w) => {
      wall(k, w, h, finish)
      k.box(w / 2, 0.216, 0.009, w, 0.39, 0.074, 'stock:#976f53')
      if (n === 1) {
        lights(k, w * 0.52, 4.11, 5.32, 1.01, 5, 1, trim, 'glass:#62737e')
        k.cyl(w - 0.17, 2.63, 0.116, 0.061, 0.061, 5.62, trim, 6)
      }
      if (n === 2) {
        lights(k, w * 0.73, 4.16, 3.75, 1.23, 4, 1, trim)
        doors(k, w * 0.29, -0.113, 2.72, 2.67, trim, 'enamel:#716755')
        k.box(w * 0.29, 2.77, 0.14, 3.46, 0.121, 0.53, trim)
      }
    })
  )
}

export default {
  id: 'w133762451',
  name: 'King’s College School History, Art and RS Block and workshops',
  partOf: 'w1190200322',
  view: [-703.803, -58.38, -705.653, -7.64, 2.42],
  eaves,
  roofRise: 1.46,
  wall: buff,
  roof: tile,
  mass(k, site) {
    const [b, c, d, a] = site.points
    const end = between(a, b, 0.688),
      rear = between(d, c, 0.688)
    pitch(k, [a, end, rear, d], eaves, 1.46, buff, tile, trim)
    classroom(k, a, end, true)
    classroom(k, rear, d, false)
    section(k, d, a, (w) => wall(k, w, eaves, buff))
    section(k, end, rear, (w) => wall(k, w, eaves, buff))
    const link = between(a, b, 0.749),
      far = between(d, c, 0.749)
    workshops(k, link, b, c, far)
    // The source collision polygon is continuous across the apparent
    // break in the survey. Keep a low closed screen at the solid here.
    for (const [p, q] of [
      [end, link],
      [far, rear],
    ])
      section(k, p, q, (w) => {
        const shade = 'enamel:#4d4843'
        k.at(0, 0, -0.132, 0, () => {
          wall(k, w, 2.18, shade)
          for (let i = 1; i < 8; i++) k.box((w * i) / 8, 1.02, 0.019, 0.055, 2.26, 0.059, '#625548')
          k.box(w / 2, 2.176, 0.035, w, 0.086, 0.224, trim)
        })
      })
    sheet(k, at(end, 2.18), at(link, 2.18), at(far, 2.18), at(rear, 2.18), trim)
    return true
  },
} satisfies BuildingDetail
