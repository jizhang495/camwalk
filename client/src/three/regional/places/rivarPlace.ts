import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { cars, front, shrubs } from './plans/rivarPlace'

// Rivar Place: a red-brown tarmac path at the front doors, a planted strip with a white
// blossoming shrub across it, troughs and pots at the walls of 4 to 6. Seen on an undated
// picture of an estate agent, online on 25 December 2026:
// https://www.carterjonas.co.uk/house/for-sale/sleaford-street/cah260133
// The Environment Agency 1 m height survey of 11 December 2019 shows the open way in
// beside Rivar House, the shrubs over 1 m, and two shapes like cars on open ground east
// of the strip. That this is a yard of tarmac is an estimate.
const path = 'asphalt:#a58a80',
  yard = 'asphalt:#b3aea6',
  soil = 'aggregate:#6a5a48',
  yaw = yawOf(front(0, 0), front(1, 0))

/** Local X runs north along the fronts, Z out from the wall. */
const at = (k: Kit, s: number, out: number, paint: () => void) => {
  const [x, z] = front(s, out)
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, paint))
}
function pot(k: Kit, s: number, r: number, h: number, colour: string, leaves: string) {
  at(k, s, 0.12 + r, () => {
    k.cyl(0, h / 2, 0, r, r * 0.75, h, colour, 10)
    k.cyl(0, h - 0.02, 0, r + 0.015, r + 0.015, 0.04, colour, 10)
    leafyShrub(k, [0, h - 0.03, 0], r * 2.3, r * 2, foliage(leaves), { seed: s, size: 0.16, cards: 26 })
  })
}
function trough(k: Kit, s: number) {
  at(k, s, 0.27, () => {
    k.box(0, 0.17, 0, 0.82, 0.34, 0.3, 'render:#d6d3c6')
    k.box(0, 0.335, 0, 0.74, 0.02, 0.22, '#4b3d31')
    for (let i = 0; i < 4; i++)
      leafyShrub(k, [-0.27 + i * 0.18, 0.33, 0], 0.2, 0.15, foliage('#5f8440'), {
        seed: s + i,
        size: 0.12,
        cards: 10,
      })
    for (let i = 0; i < 6; i++)
      k.ball(-0.3 + i * 0.12, 0.47, i % 2 ? 0.05 : -0.05, 0.03, 0.02, 0.03, i % 3 ? '#d9b23c' : '#c65a77')
  })
}

export default {
  *paint(k) {
    // The way in between 24A Sleaford Street and Rivar House, then the path at the doors.
    pave(k, [[1651.5, 43.2], [1654.1, 42.6], [1655.6, 52.6], [1654.4, 60], front(30.4, 3.4), front(30.6, -0.02), [1651.15, 59.6], [1651.55, 51.6]], 0.012, path) // prettier-ignore
    const edge: Vec2[] = [front(30.6, -0.02), front(-1.6, -0.02), front(-1.6, 2.35), front(30.4, 2.35)]
    pave(k, edge, 0.012, path)
    yield
    // The strip opens to the yard once beside number 3 and once beside number 8.
    const beds = [
      [-1.4, 7.4],
      [9.6, 27.6],
    ]
    for (const [from, to] of beds)
      pave(k, [front(from, 2.35), front(to, 2.35), front(to, 4.7), front(from, 5.4)], 0.02, soil)
    pave(k, [front(30.4, 4.6), front(35.6, 4.9), front(35.6, 8.4), front(30.4, 8.4)], 0.022, soil)
    pave(k, [front(-1.4, 5.4), front(7.4, 4.7), front(7.4, 16), front(-1.4, 16)], 0.01, yard)
    pave(k, [front(7.4, 2.35), front(9.6, 2.35), front(9.6, 16), front(7.4, 16)], 0.01, yard)
    pave(k, [front(9.6, 4.7), front(27.6, 4.7), front(27.6, 16), front(9.6, 16)], 0.01, yard)
    pave(k, [front(27.6, 2.35), front(30.4, 2.35), front(30.4, 16), front(27.6, 16)], 0.01, yard)
    yield
    for (const [i, [s, out, wide, high, blossom]] of shrubs.entries()) {
      at(k, s, out, () => {
        leafyShrub(k, [0, -0.05, 0], wide, high, foliage(blossom ? '#7d9a52' : i % 2 ? '#56753d' : '#64813f'), {
          seed: i * 1.7,
          size: 0.36,
          cards: blossom ? 110 : 90,
        })
        // Blossom in small bunches over the crown.
        for (let j = 0; blossom && j < 70; j++) {
          const v = (j + 0.5) / 70,
            r = Math.sqrt(1 - v * v * 0.95) * wide * 0.52,
            a = j * 2.39996
          k.ball(
            r * Math.cos(a),
            high * (0.2 + 0.8 * v),
            r * Math.sin(a),
            0.06,
            0.05,
            0.06,
            j % 4 ? '#f3efec' : '#e6b9c4'
          )
        }
      })
      yield
    }
    // Low plants along the path.
    for (const [from, to] of beds)
      for (let s = from + 0.5, i = 0; s < to - 0.3; s += 0.95, i++) {
        const out = 2.75 + ((i * 5) % 4) * 0.22
        at(k, s, out, () =>
          i % 3 === 1
            ? clump(k, [0, 0, 0], 0.55, 0.6, '#7f9a4f', { seed: i })
            : leafyShrub(k, [0, 0, 0], 0.7, 0.36, foliage(i % 2 ? '#6d8d45' : '#58783f'), {
                seed: i * 2.1,
                size: 0.2,
                cards: 26,
              })
        )
      }
    yield
    // 4 to 6
    pot(k, 11.75, 0.17, 0.3, '#a5644a', '#7b3035')
    trough(k, 13.55)
    trough(k, 14.45)
    pot(k, 15.65, 0.17, 0.32, '#2f7478', '#5f8440')
    pot(k, 16.15, 0.15, 0.27, '#c0683c', '#6d8d45')
    pot(k, 17.1, 0.16, 0.28, '#c0683c', '#4f6d3c')
    pot(k, 20.75, 0.18, 0.32, '#8f959b', '#5f8440')
    pot(k, 21.75, 0.24, 0.36, '#6e6257', '#4f6d3c')
    yield
    for (const [s, out, turn, paint] of cars)
      parkedCar(k, { centre: front(s, out), yaw: yaw + Math.PI / 2 + turn, scale: 1, height: 1, paint })
  },
} satisfies Place
