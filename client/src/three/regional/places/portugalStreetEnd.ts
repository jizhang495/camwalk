import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { column, posts, yaw } from './plans/portugalStreetEnd'

// Fluted lamp column with its signs, and black posts, where Portugal Street
// meets New Park Street. The photograph stands in plans/portugalStreetEnd.ts.
const black = 'enamel:#1d2022',
  red = 'enamel:#b3242b',
  white = '#eceae4'

function lampColumn(k: Kit) {
  k.cyl(0, 0.1, 0, 0.15, 0.17, 0.3, black, 12)
  k.cyl(0, 0.55, 0, 0.1, 0.12, 0.7, black, 12)
  k.cyl(0, 0.93, 0, 0.125, 0.125, 0.08, black, 12)
  k.cyl(0, 2.2, 0, 0.05, 0.07, 2.5, black, 10)
  for (let i = 0; i < 8; i++) {
    const [c, s] = [Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4)]
    k.rod(c * 0.071, 0.97, s * 0.071, c * 0.051, 3.4, s * 0.051, 0.01, black, 4)
  }
  k.cyl(0, 3.46, 0, 0.09, 0.06, 0.1, black, 10)
  k.box(0, 3.3, 0, 0.6, 0.03, 0.03, black)
  // Four panes that widen upwards, a hood and its finial.
  k.cyl(0, 3.8, 0, 0.24, 0.14, 0.52, 'light:#f3e7c4', 4, 0, Math.PI / 4)
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4,
      [c, s] = [Math.cos(a), Math.sin(a)]
    k.rod(c * 0.14, 3.53, s * 0.14, c * 0.25, 4.07, s * 0.25, 0.014, black, 4)
  }
  k.cyl(0, 4.16, 0, 0.08, 0.31, 0.2, black, 4, 0, Math.PI / 4)
  k.cyl(0, 4.33, 0, 0.025, 0.07, 0.16, black, 8)
  k.ball(0, 4.45, 0, 0.035, 0.05, 0.035, black)
  // Round sign over a small plate, both towards New Park Street.
  k.cyl(0, 2.55, 0.085, 0.165, 0.165, 0.02, red, 24, Math.PI / 2)
  k.cyl(0, 2.55, 0.097, 0.125, 0.125, 0.012, white, 24, Math.PI / 2)
  for (const s of [-1, 1])
    for (let i = 0; i < 10; i++) {
      const at = (j: number): [number, number, number] => [
        s * 0.052 + 0.033 * Math.cos((j * Math.PI) / 5),
        2.525 + 0.033 * Math.sin((j * Math.PI) / 5),
        0.106,
      ]
      k.rod(...at(i), ...at(i + 1), 0.004, black, 4)
    }
  for (const [a, b, c, d] of [
    [-0.052, 2.525, -0.02, 2.575],
    [-0.02, 2.575, 0.035, 2.575],
    [0.035, 2.575, 0.052, 2.525],
    [-0.02, 2.575, 0, 2.527],
    [0, 2.527, 0.035, 2.575],
  ])
    k.rod(a, b, 0.106, c, d, 0.106, 0.004, black, 4)
  k.box(0, 2.22, 0.085, 0.36, 0.24, 0.02, black)
  for (const [y, line] of [
    [2.275, 'No'],
    [2.17, 'Cycling'],
  ] as const)
    k.sign(0, y, 0.097, 0.32, 0.1, line, '#1d2022', white, 0, {
      border: false,
      height: 0.8,
      font: 'Arial, sans-serif',
      pixelsPerMetre: 600,
    })
}

function* paint(k: Kit) {
  stand(k, column, yaw, () => lampColumn(k))
  for (const p of posts)
    stand(k, p, yaw, () => {
      k.cyl(0, 0.46, 0, 0.062, 0.078, 1.02, black, 12)
      k.cyl(0, 0.1, 0, 0.095, 0.105, 0.2, black, 12)
      k.cyl(0, 0.84, 0, 0.08, 0.08, 0.04, black, 12)
      k.ball(0, 1, 0, 0.068, 0.055, 0.068, black)
    })
  yield
}
export default { paint } satisfies Place
