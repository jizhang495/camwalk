import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { bollard } from '../libraryParts'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { marker, origin, posts, rails, sides, turn } from './plans/bioInnovation'

// The 2025 wayfinding survey identifies the non-illuminated concrete
// monument as X005, to remain at the foot of the approach.
function sign(k: Kit) {
  const x = (marker[0][0] + marker[1][0]) / 2,
    z = marker[0][1],
    w = marker[1][0] - marker[0][0]
  const letters = { font: 'Arial,sans-serif', weight: 700, height: 0.927, raised: true }
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.box(0, 1.045, 0, w, 2.75, 0.414, 'castConcrete:#bbbcb5')
      for (const [u, v, r] of [
        [-3.024, 1.021, 0.362],
        [-3.312, 1.667, 0.41],
        [-3.971, 1.747, 0.216],
        [-2.897, 2.015, 0.213],
        [-3.8, 2.09, 0.127],
      ]) {
        k.cyl(u + 0.392, v, 0.232, r, r, 0.041, '#50a6e1', 20, Math.PI / 2)
      }
      k.sign(-1.683, 1.65, 0.288, 3.48, 0.335, 'BIO-INNOVATION', 'transparent', '#182c45', 0, letters)
      k.sign(-2.572, 1.145, 0.288, 1.641, 0.331, 'CENTRE', 'transparent', '#182c45', 0, letters)
      k.box(2.336, 1.548, 0.231, 3.914, 0.563, 0.057, '#1b2332')
      k.sign(1.556, 1.548, 0.279, 2.02, 0.201, 'TusPark Cambridge', 'transparent', '#f3f5ee', 0, letters)
      k.sign(3.407, 1.548, 0.279, 1.42, 0.141, 'Cambridge Science Park', 'transparent', '#f3f5ee', 0, letters)
    })
  )
}

function podium(k: Kit) {
  // The rear car entrance has its own service line w1254005607.
  // Stop the dark wall short of it and leave headroom above the drive.
  for (const path of sides)
    along(k, path, 3.11, (w) => {
      k.box(0, 0.971, 0, w + 0.007, 2.51, 0.19, 'metal:#626c78')
      for (let i = 0; i < 11; i++) k.box(0, 0.108 + i * 0.183, 0.097, w, 0.026, 0.023, 'metal:#59606d')
    })
  terrain(k, () => {
    k.box(59.1, 2.355, 19.731, 7.62, 0.316, 0.383, 'metal:#3a414b')
    k.box(59.1, 2.173, 19.737, 2.171, 0.044, 0.118, 'light:#f4e9d0')
  })
  for (const line of rails)
    along(k, line, 1.12, (w, _, last) => {
      const silver = 'metal:#cdcfc9'
      k.box(-w / 2, 0.481, 0, 0.041, 1.143, 0.041, silver)
      if (last) k.box(w / 2, 0.481, 0, 0.041, 1.143, 0.041, silver)
      for (const y of [0.367, 0.702, 1.022]) k.box(0, y, 0, w + 0.015, 0.04, 0.042, silver)
    })
  // Paving wraps the customer drive w940400960. Keep the smaller
  // w1434562855 walk continuous from the front of the sign to the door.
  pave(
    k,
    [
      [0, -0.043],
      [76.84, -0.042],
      [76.8, 9.71],
      [0, 9.46],
    ],
    0.022,
    'herringbone:#b7b3a8'
  )
  pave(
    k,
    [
      [32.72, 8.13],
      [47.12, 8.14],
      [47.14, 25.4],
      [32.25, 25.38],
    ],
    0.025,
    'herringbone:#b9b6a9'
  )
  pave(
    k,
    [
      [55.46, 16.82],
      [62.71, 16.82],
      [62.84, 26.65],
      [55.39, 26.53],
    ],
    0.031,
    'asphalt:#353940'
  )
  for (const [x, z] of posts) bollard(k, x, z)
  sign(k)
}

function planting(k: Kit) {
  const bush = (x: number, z: number, w: number, h: number, tint: string) => {
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0.019, z], w, h, foliage(tint), { seed: x + z, size: 0.395, cards: 54 })
    )
  }
  for (const [a, b] of [
    [14.22, 32.31],
    [47.86, 54.1],
    [63.82, 73.92],
  ])
    for (let x = a; x < b; x += 1.34) bush(x, 20.46, 1.21, 1.31 + 0.62 * Math.cos(x * 2.1), '#68844d')
  for (let i = 0; i < 10; i++) bush(35.351 + i * 0.971, 24.871, 0.934, 0.448 + (i % 3) * 0.057, '#637c40')
  for (const start of [26.72, 42.87, 57.4])
    for (let i = 0; i < 8; i++) bush(start + i * 0.939, 1.386, 1.215, 0.591 + (i % 2) * 0.118, '#5e7440')
  // A short copper-coloured hedge at the southern edge of w53025330.
  for (let i = 0; i < 15; i++)
    bush(32.84 + i * 0.95, 37.18 + 0.055 * i, 1.398, 1.179 + (i % 3) * 0.047, i % 2 ? '#b48054' : '#a96c48')
}

export default {
  *paint(k) {
    for (const part of [podium, planting]) {
      k.at(origin[0], 0, origin[1], turn, () => part(k))
      yield
    }
  },
} satisfies Place
