import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import { length } from '../../streetPlan'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { belt, cars, rope, weeping } from './plans/memorialGarden'

// Garden of Clare Memorial Court towards Queen's Road.
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_06.JPG
// (7 September 2013: the weeping tree with its curtains of leaves, the dark conifers behind it)
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_-_geograph.org.uk_-_5142383.jpg
// (4 October 2016: a rope on thin posts south of the drive, cars on the other side)
// The kind of the weeping tree is not known. The spacing of the posts, the cars
// and the shrubs along the garden of King's College are estimates.
const { tints, light: lift = 1 } = foliage('#6f8c42')

/**
 * A low tree of nine leafy heads. The twigs of each hang almost to the grass,
 * with dark gaps between one curtain and the next.
 */
function weepingTree(k: Kit, [x, z]: Vec2, height: number, crown: number) {
  const bark = '#5d5145'
  // A leafy card from one point down or out to another.
  const twig = (p: P3, along: P3, across: Vec2, i: number, light: Vec2) =>
    leafCard(
      k,
      (u, v) => [
        p[0] + along[0] * v + across[0] * u,
        Math.max(0.02, p[1] + along[1] * v),
        p[2] + along[2] * v + across[1] * u,
      ],
      tints[i % tints.length],
      [light[0] * lift, light[1] * lift]
    )
  const heads = Array.from({ length: 9 }, (_, i) => {
    if (!i) return { at: [0, 0] as Vec2, top: height, r: crown * 0.27, a: 0 }
    const a = i * 0.785 + 0.25 * Math.sin(i * 2.3),
      out = crown * (0.29 + 0.025 * Math.sin(i * 4.1))
    return {
      at: [Math.cos(a) * out, Math.sin(a) * out] as Vec2,
      top: height * (0.83 + 0.07 * Math.sin(i * 1.9)),
      r: crown * (0.19 + 0.02 * Math.cos(i * 3.3)),
      a,
    }
  })
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 0.9, 0, 0.13, 0.2, 2, bark, 10)
      // Dark leaves inside keep the sky from showing through.
      leafyShrub(k, [0, 0.5, 0], crown * 0.7, height * 0.78, foliage('#33441f'), {
        seed: 1,
        sides: 12,
        size: 0.55,
        cards: 160,
      })
      for (const [n, { at, top, r, a }] of heads.entries()) {
        k.rod(0, 1.7, 0, at[0] * 0.8, top - 0.35, at[1] * 0.8, 0.06, bark, 6)
        // The rounded head, in the light.
        for (let i = 0; i < 46; i++) {
          const v = (i + 0.5) / 46,
            t = n + i * 2.39996,
            flat = Math.sqrt(1 - (1 - v) ** 2),
            [c, s] = [Math.cos(t), Math.sin(t)]
          twig(
            [at[0] + c * r * flat * 0.75, top - 0.55 * r * v, at[1] + s * r * flat * 0.75],
            [c * 0.42, 0.1 - 0.36 * v, s * 0.42],
            [-s * 0.15, c * 0.15],
            i,
            [0.95, 1.3 - 0.25 * v]
          )
        }
        if (!n) continue
        // The curtain hangs from the outer two thirds of the head.
        const strands = 23
        for (let i = 0; i < strands; i++) {
          const t = a + ((i + 0.5) / strands - 0.5) * 4,
            [c, s] = [Math.cos(t), Math.sin(t)],
            odd = Math.abs((Math.sin((i + n * 31) * 12.9898) * 43758.5453) % 1),
            from = top - 0.45 * r,
            end = 0.08 + 0.7 * odd * odd + 0.25 * Math.abs(t - a)
          for (let y = from, j = 0; y > end + 0.2; y -= 0.27, j++) {
            const out = r * (0.92 + 0.13 * Math.min(1, j / 4)) + 0.05 * Math.sin(i * 2.7 + j),
              turn = 0.5 * Math.sin(i * 3.1 + j * 1.7)
            const [u, v] = [Math.cos(t + 1.571 + turn), Math.sin(t + 1.571 + turn)]
            const fall = 1 - y / top
            twig(
              [at[0] + c * out, y, at[1] + s * out],
              [c * 0.07, -Math.min(0.5, y - 0.02), s * 0.07],
              [u * 0.15, v * 0.15],
              i + j,
              [1.05 - 0.3 * fall, 0.92 - 0.3 * fall]
            )
          }
        }
      }
    })
  )
}

function* paint(k: Kit) {
  weepingTree(k, weeping.at, weeping.height, weeping.crown)
  yield
  for (const car of cars) {
    terrain(k, () => parkedCar(k, car))
    yield
  }
  const [a, b] = rope.line,
    iron = 'enamel:#24262a',
    at = (i: number): Vec2 => [
      a[0] + ((b[0] - a[0]) * i) / (rope.n - 1),
      a[1] + ((b[1] - a[1]) * i) / (rope.n - 1),
    ]
  for (let i = 0; i < rope.n; i++) {
    const [x, z] = at(i)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.35, z, 0.016, 0.02, 0.9, iron, 6)
      k.ball(x, 0.81, z, 0.035, 0.035, 0.035, iron)
      if (i === rope.n - 1) return
      const [X, Z] = at(i + 1),
        gap = length([x, z], [X, Z])
      let last: [number, number, number] = [x, 0.7, z]
      for (let j = 1; j <= 6; j++) {
        const t = j / 6,
          next: [number, number, number] = [
            x + (X - x) * t,
            0.7 - 0.055 * gap * 4 * t * (1 - t),
            z + (Z - z) * t,
          ]
        k.rod(...last, ...next, 0.012, '#3a352e', 5)
        last = next
      }
    })
  }
  yield
  // Open side towards the college.
  thicket(k, [...belt].reverse(), 1.5, 2, { rough: 0.2, sprays: 3.5, size: 0.8 })
}
export default { paint } satisfies Place
