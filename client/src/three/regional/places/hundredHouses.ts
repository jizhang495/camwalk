import type { Kit } from '../../kit'
import type { Point } from '../magdaleneRiver'
import { along, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { at, front, west, sign, yaw } from './plans/hundredHouses'
import { stand } from '../yardParts'

// The loop-topped iron fence and the freestanding oval at the entrance
// are visible in the 2 April 2008 photograph. Only the large number is
// repeated here. The fine lettering could have changed since then.
// https://www.cambridge2000.com/cambridge2000/html/2008/P40225102e.html
const iron = 'enamel:#20252a'
const ivory = '#e4e0d4'
function hoops(k: Kit, w: number) {
  const n = Math.round(w / 0.348),
    step = w / n
  for (const y of [0.074, 0.612]) k.box(0, y, 0, w, 0.031, 0.031, iron)
  // Thin cut leaves sit below each bowed top. Flat strips keep the
  // curved sections light and visible from either side of the fence.
  const strip = (a: Point, b: Point, c: Point, d: Point) => {
    k.tri(a, b, c, iron)
    k.tri(a, c, d, iron)
    k.tri(a, c, b, iron)
    k.tri(a, d, c, iron)
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * step - w / 2
    k.box(x - step / 2, 0.425, 0, 0.019, 0.896, 0.024, iron)
    const turn = (j: number, r: number): Point => [
      x - r * Math.cos((j * Math.PI) / 6),
      0.87 + r * Math.sin((j * Math.PI) / 6),
      0,
    ]
    const outer = step / 2 + 0.009,
      inner = step / 2 - 0.009
    for (let j = 0; j < 6; j++) strip(turn(j, outer), turn(j + 1, outer), turn(j + 1, inner), turn(j, inner))
    strip([x, 0.317, 0.016], [x - 0.114, 0.582, 0.016], [x, 0.835, 0.016], [x + 0.114, 0.582, 0.016])
    for (const s of [-1, 1]) k.box(x + s * 0.066, 0.309, 0, 0.017, 0.461, 0.019, iron, 0, 0, s * 0.312)
  }
  k.box(w / 2, 0.509, 0, 0.038, 1.096, 0.041, iron)
}

function oval(k: Kit, x: number, y: number, z: number, w: number, h: number, colour: string) {
  const p = (i: number): Point => [
    x + (w * Math.cos((i * Math.PI) / 14)) / 2,
    y + (h * Math.sin((i * Math.PI) / 14)) / 2,
    z,
  ]
  for (let i = 0; i < 28; i++) k.tri([x, y, z], p(i), p(i + 1), colour)
}

export default {
  *paint(k) {
    pave(
      k,
      [
        at(-6.483, 2.546),
        at(-5.088, 2.621),
        at(-3.408, -2.898),
        at(-3.408, -11.308),
        at(-1.806, -11.308),
        at(-1.806, -13.214),
        at(-4.907, -13.214),
        at(-4.907, -3.191),
      ],
      0.009,
      'flags:#b59d87'
    )
    along(k, west, 2.816, (w) => hoops(k, w))
    // A narrow band of pale setts separates the looped ironwork from
    // the drive. Run under the entrance paving and the raised footway.
    pave(
      k,
      [
        at(-7.543, -18.441),
        at(-6.473, -18.441),
        at(-6.473, 0.953),
        at(-4.682, 1.453),
        at(11.161, 2.172),
        at(11.126, 3.176),
        at(-6.314, 2.442),
        at(-7.543, 1.781),
      ],
      -0.018,
      'setts:#ded2ba'
    )
    yield
    along(k, front, 2.693, (w) => hoops(k, w))
    for (const p of sign) stand(k, p, yaw, () => k.box(0, 0.933, 0, 0.055, 1.934, 0.068, iron))
    stand(k, at(-3.924, 1.465), yaw - 0.432, () => {
      for (const a of [0, Math.PI])
        k.at(0, 1.849, 0, a, () => {
          oval(k, 0, 0, 0.038, 1.484, 0.913, iron)
          oval(k, 0, 0, 0.043, 1.341, 0.793, ivory)
          oval(k, 0, 0, 0.048, 0.802, 0.404, iron)
          k.sign(0, 0, 0.055, 0.536, 0.249, '100', 'transparent', ivory)
        })
    })
  },
} satisfies Place
