import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// 18 Cavendish Avenue, facing north over the 2009 replacement's entrance.
// The mapped six corners describe a different L-shaped plan. The 1 m
// surface puts the main front behind a narrower projection on its east.
export const mole = {
  origin: [1715.2, 2142.6] as Vec2,
  yaw: Math.atan2(-1.9, -10.9),
  width: 11.06,
  front: -4.29,
  rear: -12.94,
  music: 5.34,
  gate: 2.19,
}
const { origin, yaw, width, front, rear, music, gate } = mole
const at = frameAt(origin, yaw)
export const cavendishMoleWalls = {
  corners: 6,
  ring: [at(0, 0), at(music, 0), at(music, front), at(width, front), at(width, rear), at(0, rear)].flat(),
  parts: [
    [at(width, front), at(width + gate, front), at(width + gate, front - 0.12), at(width, front - 0.12)].flat(),
    [at(-0.42, 2.62), at(-0.17, 2.62), at(-0.17, front), at(-0.42, front)].flat(),
    ...Array.from({ length: 8 }, (_, i) => {
      const x = width - 0.57 - i * 1.408,
        z = rear - 1.92
      return [
        at(x - 0.044, z - 0.047),
        at(x + 0.044, z - 0.047),
        at(x + 0.044, z + 0.047),
        at(x - 0.044, z + 0.047),
      ].flat()
    }),
  ],
}
