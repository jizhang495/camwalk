import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { buttress, gable, light, masonry, opening, slope, stone, type Light } from './barnabasChurch'

// A steep gable containing the actual openings, with a full-length ridge behind.
// In the current wall frame the ridge runs away from the viewer down -Z.
export function highRange(
  k: Kit,
  brick: string,
  width: number,
  length: number,
  base: number,
  eaves: number,
  ridge: number,
  openings: Light[],
  sideLights: number
) {
  const half = width / 2
  const end: Vec2[] = [
    [-half, eaves],
    [0, ridge],
    [half, eaves],
  ]
  const outline: Vec2[] = [[-half, base], [half, base], ...end.slice().reverse()]
  masonry(k, outline, openings.map(opening), brick)
  openings.forEach((o) => light(k, o))
  gable(k, end)
  k.at(0, 0, -length, Math.PI, () => {
    const east = { x: 0, sill: base + 1.1, spring: eaves - 0.6, w: width * 0.35, splay: 0.18, lights: 3 }
    masonry(k, outline, [opening(east)], brick)
    light(k, east)
    gable(k, end)
  })
  for (const side of [-1, 1]) {
    const x = side * half
    slope(
      k,
      [
        [x, eaves, 0],
        [x, eaves, -length],
        [0, ridge, -length],
        [0, ridge, 0],
      ],
      'slate:#646976'
    )
    k.at(x, 0, -length / 2, (side * Math.PI) / 2, () => {
      const step = length / sideLights
      const lights = Array.from({ length: sideLights }, (_, i) => ({
        x: -length / 2 + (i + 0.5) * step,
        sill: eaves - 3.25,
        spring: eaves - 2.13,
        w: 1.54,
        splay: 0.12,
        lights: 2,
        n: 3,
      }))
      masonry(
        k,
        [
          [-length / 2, base],
          [length / 2, base],
          [length / 2, eaves],
          [-length / 2, eaves],
        ],
        lights.map(opening),
        brick
      )
      for (const o of lights) light(k, o)
      k.box(0, eaves - 0.12, 0.02, length, 0.21, 0.24, stone)
      k.box(0, eaves, 0.16, length, 0.12, 0.13, 'metal:#383a3c')
    })
    buttress(k, side * (half - 0.27), 0.61, 0.32, 3.35, eaves - 0.35, brick)
  }
  k.box(0, ridge, -length / 2, 0.23, 0.15, length, 'metal:#686561')
}
