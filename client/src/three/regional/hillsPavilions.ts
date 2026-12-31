import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// Hills Avenue, south side. Ground returns continue behind the mapped
// fronts. Take the beginnings and ends of the low roofs from the 2019
// EA surface. The two entrance canopies are open below their beams.
const posts: Vec2[] = [
  [-11.006, -6.647],
  [-7.604, -6.647],
  [-11.006, -9.674],
  [-7.604, -9.674],
  [-5.5, -9.674],
  [-2.54, -9.674],
  [3.54, -7.144],
  [3.54, -10.58],
  [3.54, -15.25],
  [3.54, -20.38],
  [-2.792, -21.881],
  [-2.792, -24.792],
  [-2.792, -27.704],
]

export const keelson = {
  origin: [1666.3, 2272.3] as Vec2,
  yaw: Math.atan2(-0.9, -4.3),
  entrance: -11.06,
  court: -19.897,
  garden: -37.58,
  bedroom: -3.48,
  sitting: -29.064,
  posts,
  tree: [-0.743, -9.505] as Vec2,
  bed: [
    [-6.834, -6.865],
    [-4.611, -6.865],
    [-4.797, -9.472],
    [-7.151, -9.472],
  ] as Vec2[],
}
const { entrance, court, garden, bedroom, sitting, bed, tree } = keelson
const at = frameAt(keelson.origin, keelson.yaw)
const shelter = (l: number, r: number, z: number, back: number): [number, number, number[]] => [
  2.289,
  2.827,
  [at(l, z), at(r, z), at(r, back), at(l, back)].flat(),
]

export const keelsonWalls = {
  corners: 12,
  ring: [
    at(-11.24, entrance),
    at(2.68, entrance),
    at(2.68, court),
    at(bedroom, court),
    at(bedroom, sitting),
    at(1.05, sitting),
    at(1.05, garden),
    at(-9.459, garden),
    at(-9.459, court),
    at(-11.24, court),
  ].flat(),
  above: [
    shelter(-11.72, -2.398, -8.244, entrance),
    shelter(-11.72, -7.26, -6.099, -8.244),
    shelter(2.68, 4.085, -6.65, -20.79),
    shelter(bedroom, 2.68, court, -23.528),
    shelter(bedroom, -2.061, -23.528, sitting),
  ],
  parts: [
    bed.flatMap(([u, v]) => at(u, v)),
    ...[...posts, tree].map(([x, z]) =>
      [
        at(x - 0.091, z + 0.091),
        at(x + 0.091, z + 0.091),
        at(x + 0.091, z - 0.091),
        at(x - 0.091, z - 0.091),
      ].flat()
    ),
    [at(3.46, -7.235), at(3.62, -7.235), at(3.62, -9.4), at(3.46, -9.4)].flat(),
  ],
}

// No. 8B is the glass pavilion at the end of the long path, beyond
// Keelson. Work from the west wall with the two round lights in the door.
export const furness = {
  origin: [1666.012, 2334.639] as Vec2,
  yaw: Math.atan2(-12.8, 2.4),
  width: 6.6,
  end: -20.92,
  wing: -7.923,
}
const { width, end, wing } = furness
const here = frameAt(furness.origin, furness.yaw)
const shelterDeck = (l: number, r: number, z: number, back: number): [number, number, number[]] => [
  2.578,
  3.22,
  [here(l, z), here(r, z), here(r, back), here(l, back)].flat(),
]

export const furnessWalls = {
  corners: 6,
  above: [shelterDeck(-0.784, 7.867, 1.152, 0), shelterDeck(width, 7.867, 0, end)],
  ring: [
    here(0, 0),
    here(width, 0),
    here(width, end),
    here(-3.052, end),
    here(-3.052, wing),
    here(0, wing),
  ].flat(),
}
