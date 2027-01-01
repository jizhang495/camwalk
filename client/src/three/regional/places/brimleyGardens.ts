import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { centre, conifer, setback, piers, walls, yaw } from './plans/brimleyGardens'

// The two views at Nos. 7 and 9 Wavell Way show alternating red and
// buff square slabs, ending at a concrete strip by the gravel drive.
// https://www.rightmove.co.uk/house-prices/cb4/wavell-way.html
function chequers(k: Kit) {
  const warm = ['asphalt:#b57160', 'asphalt:#bc8271', 'asphalt:#ba7561']
  const buff = ['asphalt:#dabd99', 'asphalt:#d8c8ac', 'asphalt:#d7c5a2']
  for (let row = 0; row < 11; row++)
    for (let col = 0; col < 12; col++) {
      // The lean-to reaches about three rows into the forecourt.
      if (row < 3 && col > 8) continue
      const tint = (row + col) % 2 ? warm : buff
      const u = 0.51 + col * 0.557
      const v = 0.04 + row * 0.56
      k.convexGround(
        [
          [u, v],
          [u, v + 0.55],
          [u + 0.547, v + 0.55],
          [u + 0.547, v],
        ],
        -0.006,
        tint[(row * 2 + col * 7 + row * col) % tint.length]
      )
    }
}

// The photo of 1 Brimley Road shows the separate badges for the two
// entrances, a black postbox and the ribbed glass light above it.
function entrance(k: Kit) {
  const x = 255.795,
    z = -2284.289
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(-4.3, 10.2), () => {
      const dark = 'enamel:#363737'
      for (const [u, r, label] of [
        [1.79, 0.112, '1b'],
        [3.41, 0.08, '1'],
      ] as const) {
        k.cyl(u, 1.5, 0.026, r, r, 0.034, dark, 12, Math.PI / 2)
        k.sign(u, 1.5, 0.045, r * 1.4, r, label, '#363737', '#eae6d1')
      }
      k.box(3.41, 1.13, 0.08, 0.23, 0.28, 0.16, dark)
      k.box(3.41, 1.27, 0.085, 0.29, 0.04, 0.205, 'metal:#484845')
      k.cyl(3.41, 1.94, 0.07, 0.123, 0.123, 0.12, 'enamel:#ebe8dc', 12, Math.PI / 2)
      for (const high of [1.88, 1.93, 1.98]) k.box(3.41, high, 0.132, 0.21, 0.012, 0.01, 'metal:#857e73')
    })
  )
}

// No. 3 Brimley Road. Brick piers, black iron gates with pale scrolls
// and pierced concrete blocks in front of the lawn.
// https://www.rightmove.co.uk/house-prices/cb4/brimley-road.html
function ironwork(k: Kit) {
  const iron = 'enamel:#363731'
  const brick = 'brick:#b36a49'
  const cast = 'stone:#d5c8ac'
  for (const u of piers) {
    k.box(u, 0.42, setback, 0.34, 1.22, 0.34, brick)
    k.box(u, 1.055, setback, 0.37, 0.065, 0.37, 'stone:#9f9582')
  }
  for (const [a, b] of walls) {
    k.box((a + b) / 2, 0.19, setback, b - a, 0.69, 0.17, brick)
    k.box((a + b) / 2, 0.81, setback, b - a, 0.068, 0.17, cast)
    const count = Math.ceil((b - a) / 0.43)
    const w = (b - a) / count
    for (let i = 0; i < count; i++) {
      const left = a + w * i
      for (const dy of [-0.13, 0.13]) {
        k.rod(left, 0.65 + dy, setback, left + w, 0.65 - dy, setback, 0.038, cast, 4)
      }
    }
  }
  for (const side of [-1, 1]) {
    const u = centre + side * 0.825
    for (const y of [0.11, 0.79]) k.box(u, y, setback, 1.63, 0.033, 0.04, iron)
    for (let i = 0; i < 13; i++)
      k.box(u + 0.134 * (i - 6), 0.46, setback, i % 12 ? 0.017 : 0.034, 0.72, 0.027, iron)
    // The pale arches meet at small metal bosses.
    for (const dx of [-0.6, -0.2, 0.2, 0.6]) {
      const x = u + dx
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * i) / 8
        const b = (Math.PI * (i + 1)) / 8
        k.rod(
          x + 0.197 * Math.cos(a),
          0.8 + 0.222 * Math.sin(a),
          setback,
          x + 0.197 * Math.cos(b),
          0.8 + 0.222 * Math.sin(b),
          setback,
          0.014,
          'enamel:#cabeb3',
          4
        )
      }
    }
    for (const dx of [-0.4, 0, 0.4])
      k.cyl(u + dx, 0.84, setback, 0.035, 0.035, 0.046, 'metal:#cfc6b6', 8, Math.PI / 2)
  }
}

export default {
  *paint(k) {
    entrance(k)
    terrain(k, () => k.at(323.4, 0, -2304.6, Math.atan2(6.9, 2.9), () => chequers(k)))
    yield
    terrain(k, () =>
      k.at(281, 0, -2275.3, yaw, () => {
        k.convexGround(
          [
            [-0.5, 0.04],
            [-0.5, 6.96],
            [2.76, 6.96],
            [2.76, 0.04],
          ],
          -0.014,
          'herringbone:#ac9783'
        )
        ironwork(k)
      })
    )
    const [x, z] = conifer
    rigid(k, k.ground(x, z), () => {
      k.rod(x, -0.13, z, x, 2.8, z, 0.063, 'weatheredOak:#5b513d', 6)
      leafyShrub(k, [x, 0.26, z], 1.44, 3.76, foliage('#5b6832'), { seed: 83, cards: 86 })
    })
  },
} satisfies Place
