import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { bench } from '../wychfieldParts'
import { paintYard, palings, stand } from '../yardParts'
import { apron, fence, gates, gazebo, seats, sign, yard } from './plans/brookHouse'

// Garden of Brook House with its red-brown fence, grey name board and timber gazebo:
// https://www.geograph.org.uk/photo/8248790 (8 February 2026). The board carries the name of that day.
const boards = '#6b4c40'

function nameBoard(k: Kit) {
  const [w, low, high] = [1.75, 0.62, 1.62],
    face = '#7f8f92'
  stand(k, sign.at, sign.yaw, () => {
    for (const s of [-1, 1]) k.box((s * (w - 0.3)) / 2, 0.8, -0.03, 0.07, 1.7, 0.06, '#5c6668')
    k.box(0, (low + high) / 2, 0.02, w, high - low, 0.05, face)
    // Flat arch over the board.
    const top = Array.from({ length: 9 }, (_, i): Vec2 => {
      const t = i / 8 - 0.5
      return [t * w, high + 0.24 * (1 - 4 * t * t)]
    })
    for (const z of [0.045, -0.005])
      for (let i = 1; i < top.length; i++) {
        const [[a, b], [c, d]] = [top[i - 1], top[i]]
        const p: [number, number, number][] = [
          [a, high, z],
          [c, high, z],
          [c, d, z],
          [a, b, z],
        ]
        k.tri(p[0], p[1], p[2], face)
        k.tri(p[0], p[2], p[3], face)
      }
    const letters = { font: 'Arial,sans-serif', weight: 600, border: false }
    k.sign(0, 1.42, 0.0475, 1.62, 0.34, 'Brook House', face, '#f2f4f3', 0, { ...letters, height: 0.8 })
    k.sign(0, 1.09, 0.0475, 1.4, 0.27, 'Care Home', face, '#f2f4f3', 0, { ...letters, height: 0.8 })
  })
}

/** Open timber house under a pyramid of dark tiles, with rails of crossed laths on three sides. */
function pavilion(k: Kit) {
  const { at, yaw, wide: w } = gazebo,
    oak = '#7a6248',
    r = w / 2 - 0.1
  rigid(k, k.ground(...at), () =>
    k.at(at[0], 0, at[1], yaw, () => {
      k.box(0, 0.02, 0, w, 0.08, w, 'plank:#8d7455')
      for (const u of [-1, 1]) for (const v of [-1, 1]) k.box(u * r, 1.15, v * r, 0.11, 2.3, 0.11, oak)
      for (const s of [-1, 1]) {
        k.box(0, 2.24, s * r, w, 0.14, 0.09, oak)
        k.box(s * r, 2.24, 0, 0.09, 0.14, w, oak)
      }
      const e = w / 2 + 0.28,
        [y, top] = [2.28, 3.35]
      const ring: Vec2[] = [
        [-e, e],
        [e, e],
        [e, -e],
        [-e, -e],
      ]
      ring.forEach(([a, b], i) => {
        const [c, d] = ring[(i + 1) % 4],
          run = Math.hypot(e, top - y)
        k.tri([a, y, b], [c, y, d], [0, top, 0], 'plain:#5b4d43', [
          [0, 0],
          [2 * e, 0],
          [e, run],
        ])
        k.tri([c, y - 0.01, d], [a, y - 0.01, b], [0, top - 0.03, 0], '#5c4a38')
      })
      k.cyl(0, top + 0.08, 0, 0.02, 0.07, 0.3, oak, 8)
      // Laths below the eaves and at the rails, open towards the house.
      for (const [x, z, turn] of [
        [0, r, 0],
        [-r, 0, Math.PI / 2],
        [r, 0, Math.PI / 2],
      ])
        k.at(x, 0, z, turn, () => {
          for (const h of [0.32, 0.92]) k.box(0, h, 0, w - 0.3, 0.06, 0.05, oak)
          for (let i = 0; i < 7; i++) {
            const u = (i / 6 - 0.5) * (w - 0.7)
            k.rod(u - 0.2, 0.34, 0, u + 0.2, 0.9, 0, 0.014, oak, 4)
            k.rod(u + 0.2, 0.34, 0.012, u - 0.2, 0.9, 0.012, 0.014, oak, 4)
          }
        })
    })
  )
}

const place: Place = {
  *paint(k) {
    pave(k, apron, -0.016, 'asphalt:#b9b4ac')
    yield
    for (const line of [...fence, ...gates]) {
      palings(k, line, 1.6, boards)
      yield
    }
    nameBoard(k)
    pavilion(k)
    yield
    for (const { at, yaw } of seats)
      rigid(k, k.ground(...at), () => k.at(at[0], 0, at[1], yaw, () => bench(k, 1.6, 'matte:#e4e3dc')))
    yield* paintYard(k, yard)
  },
}
export default place
