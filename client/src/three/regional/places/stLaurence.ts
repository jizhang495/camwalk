import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { coat } from '../homeFinish'
import { stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { cover, strip } from '../wallFrame'
import { paintYard } from '../yardParts'
import { angle, at, garden, posts } from './plans/stLaurence'

// West court on 11 June 2025. The accessible bay and the strip in front
// of the porch stay empty. Leave all three service ribbons in place.
// https://www.cambridge2000.com/cambridge2000/html/2025/P61110385o.html
function forecourt(k: Kit) {
  pave(
    k,
    [
      at(-2.41, -0.42),
      at(-2.41, -6.68),
      at(0.51, -6.58),
      at(1.54, -7.88),
      at(2.06, -10.5),
      at(8.35, -10.5),
      at(9.11, -11.14),
      at(9.12, -13.3),
      at(12.42, -13.3),
      at(12.63, -11.14),
      at(13.24, -10.5),
      at(23.59, -10.46),
      at(23.59, 16.18),
      at(13.27, 16.18),
      at(13.27, 0.07),
      at(-0.38, 0.07),
    ],
    -0.009,
    'asphalt:#c6a287'
  )
  terrain(k, () => {
    const edge = [
      at(13.28, -10.5),
      at(13.32, -0.54),
      at(13.56, -0.14),
      at(14.42, 0.32),
      at(14.69, 0.81),
      at(14.69, 13.21),
    ]
    for (const n of [0, 0.143]) stripe(k, edge, n, 0.047, 'marking:#bda666')
    const white = 'marking:#b4ad9d'
    // The wheelchair and hatched transfer strip are drawn into the paving.
    stripe(k, [at(9.75, -0.45), at(9.75, -4.37), at(10.61, -4.37), at(10.61, -0.45)], 0, 0.073, white)
    for (let i = 0; i < 4; i++) {
      const y = -0.45 - i * 0.98
      stripe(k, [at(9.75, y), at(10.61, y - 0.98)], 0, 0.067, white)
      stripe(k, [at(10.61, y), at(9.75, y - 0.98)], 0, 0.067, white)
    }
    symbol(k, white)
    keepClear(k)
    for (const s of [14.31, 16.75, 19.19, 21.63])
      stripe(k, [at(s, -9.97), at(s, -7.43)], 0, 0.055, 'marking:#bfbaac')
    for (let i = 0; i < 5; i++)
      stripe(k, [at(19.02, -3.84 + 2.44 * i), at(23.51, -3.84 + 2.44 * i)], 0, 0.059, 'marking:#c9c3b1')
  })
}

function symbol(k: Kit, white: string) {
  const point = (x: number, y: number) => at(12.07 + x, -3.47 + y)
  const arc = (r: number, n: number, start: number, span: number): Vec2[] =>
    Array.from({ length: n + 1 }, (_, i) => {
      const a = start + (span * i) / n
      return point(-0.151 + r * Math.cos(a), -0.17 + r * Math.sin(a))
    })
  stripe(k, arc(0.454, 16, 1.888, 4.238), 0, 0.078, white)
  stripe(
    k,
    [point(-0.257, 0.616), point(-0.168, 0.026), point(0.279, 0.026), point(0.49, -0.395), point(0.651, -0.31)],
    0,
    0.092,
    white
  )
  stripe(k, [point(-0.2, 0.283), point(0.245, 0.283)], 0, 0.094, white)
  const [x, z] = point(-0.28, 0.768)
  k.cyl(x, 0.001, z, 0.123, 0.123, 0.007, white, 10)
}

// The worn road lettering spans the drive beyond the two yellow lines.
function keepClear(k: Kit) {
  for (const [word, d] of [
    ['KEEP', -2.96],
    ['CLEAR', -4.59],
  ] as const) {
    for (const [i, letter] of [...word].entries()) {
      const s = 15.94 + (i - (word.length - 1) / 2) * 0.658
      const line = (a: number, b: number, c: number, e: number) =>
        stripe(k, [at(s + a, d + b), at(s + c, d + e)], 0, 0.078, 'marking:#918a7f')
      if (letter !== 'A') line(-0.2, -0.514, -0.2, 0.514)
      if ('ECPR'.includes(letter)) line(-0.2, 0.48, 0.23, 0.48)
      if ('EPR'.includes(letter)) line(-0.2, 0, 0.23, 0)
      if ('ECL'.includes(letter)) line(-0.2, -0.48, 0.23, -0.48)
      if ('PR'.includes(letter)) line(0.19, 0, 0.19, 0.48)
      if ('KR'.includes(letter)) line(-0.19, 0, 0.19, -0.48)
      if (letter === 'K') line(-0.19, 0, 0.19, 0.48)
      if (letter === 'A') {
        for (const side of [-1, 1]) line(0.22 * side, -0.5, 0, 0.5)
        line(-0.13, -0.13, 0.13, -0.13)
      }
    }
  }
}

// Timber entrance at the return between the church and parish room.
function shelter(k: Kit) {
  const timber = '#563629'
  for (const s of [-1, 1]) {
    const x = s * 0.96
    for (const z of [0, -2]) k.box(x, 1.317, z, 0.126, 2.824, 0.126, timber)
    k.box(x, 2.794, -1.67, 0.127, 0.193, 3.88, timber)
    for (const z of [0, -2]) strip(k, [x, 0.112, z], [x, 2.542, -2 - z], 0.083, 0.081, timber)
    strip(k, [-x, 2.496, 0], [s * 0.673, 3.14, 0], 0.089, 0.086, timber)
    cover(
      k,
      [
        [s * 1.406, 2.451, 0.269],
        [s * 1.406, 2.451, -3.58],
        [0, 3.81, -3.58],
        [0, 3.81, 0.269],
      ],
      coat('agedClay:#543c31')
    )
    strip(k, [s * 1.406, 2.451, 0.269], [0, 3.81, 0.269], 0.117, 0.13, timber)
    k.box(s * 1.366, 2.436, -1.67, 0.098, 0.143, 3.88, timber)
  }
}

export default {
  *paint(k) {
    forecourt(k)
    yield
    const [a, b] = posts.map((line) => line[0])
    const x = (a[0] + b[0]) / 2,
      z = (a[1] + b[1]) / 2
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle, () => shelter(k)))
    yield* paintYard(k, garden)
  },
} satisfies Place
