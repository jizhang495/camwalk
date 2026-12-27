import type { BuildingDetail } from './types'

// The survey describes a small building beside the mast. Its precise
// function is unknown. The muted finish and louvre draw on AECOM's
// September 2024 view of an enclosure farther north in the same works.
// https://www.openstreetmap.org/way/1035984277
const leaf = 'enamel:#4b695b',
  trim = 'metal:#314d41',
  frame = 'metal:#75887c'
const eaves = 2.39

export default {
  id: 'w1035984277',
  name: 'Madingley Road utility hut by the woodland',
  view: [-2475.7, -1097.6, -2474.1, -1131.55, 1.26],
  eaves,
  roofRise: 0,
  wall: 'enamel:#547360',
  roof: trim,
  facade(k, { w, x }) {
    const front = w > 3 && x < -2473,
      end = w < 3
    k.box(0, 0.019, 0.018, w + 0.02, 0.318, 0.077, 'stone:#b8afa1')
    k.box(0, 0.19, 0.023, w, 0.058, 0.065, trim)
    k.box(0, eaves - 0.035, 0.049, w + 0.149, 0.129, 0.139, trim)
    for (const side of [-1, 1]) k.box((w / 2 - 0.046) * side, 1.25, 0.033, 0.091, 2.137, 0.079, frame)
    if (front) {
      k.at(-0.36, 0.15, 0, 0, () => {
        k.box(0, 1.041, 0.055, 1.885, 2.098, 0.06, '#1d302a')
        for (const s of [-1, 1]) {
          k.box(s * 0.448, 1.04, 0.085, 0.871, 2.018, 0.046, leaf)
          for (const y of [0.242, 1.802]) k.box(s * 0.844, y, 0.125, 0.178, 0.067, 0.046, frame)
          k.box(s * 0.924, 1.043, 0.098, 0.063, 2.072, 0.094, trim)
        }
        k.box(0, 2.073, 0.118, 1.921, 0.057, 0.136, trim)
        k.box(0, -0.064, 0.109, 1.96, 0.217, 0.236, 'stone:#c2bcb0')
        k.box(0.091, 0.974, 0.129, 0.087, 0.221, 0.05, trim)
        k.box(0.091, 0.991, 0.151, 0.045, 0.131, 0.059, 'metal:#b1b3ab')
      })
    } else {
      const count = end ? 3 : 5
      for (let j = 1; j < count; j++) k.box(w * (j / count - 0.5), 1.267, 0.021, 0.025, 2.1, 0.05, leaf)
    }
    if (end || front) {
      const u = front ? 1.101 : 0
      const y = x < -2474.5 ? 1.611 : 0.713
      k.box(u, y, 0.068, 0.738, 0.571, 0.071, trim)
      for (let j = -3; j <= 3; j++) k.box(u, y + j * 0.071, 0.119, 0.662, 0.043, 0.066, frame, 0.32)
    }
    return true
  },
} satisfies BuildingDetail
