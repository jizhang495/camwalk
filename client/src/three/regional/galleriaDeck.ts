import type { Kit } from '../kit'
import { deck } from './places/plans/granbyTables'

const white = 'enamel:#e9e8de',
  dark = 'metal:#353538'

function railing(k: Kit, length: number) {
  k.box(length / 2, 1.071, 0, length, 0.057, 0.071, white)
  for (let i = 1; i < 7; i++) k.box(length / 2, 0.053 + i * 0.137, 0, length, 0.023, 0.022, white)
  const pieces = Math.ceil(length / 1.911)
  for (let i = 0; i <= pieces; i++) k.box((length * i) / pieces, 0.535, 0, 0.076, 1.073, 0.071, white)
}

// Folded white awnings above the French doors on the water side.
function awning(k: Kit, x: number, w: number) {
  k.box(x, 3.224, 0.156, w + 0.105, 0.144, 0.352, dark)
  k.box(x, 3.124, 0.276, w, 0.065, 0.493, '#d5d0c5', 0.338)
  k.box(x, 2.993, 0.51, w, 0.127, 0.057, '#dedad0')
  for (const d of [-1, 1]) k.box(x + d * (w / 2 - 0.041), 3.134, 0.251, 0.057, 0.11, 0.488, dark, 0.338)
}

// The bank is only 0.35 to 0.75 m below the restaurant in the terrain
// model. Draw the visible edge, posts and top lights of the lower tier.
// https://galleriacambridge.co.uk/gallery/
// https://www.squaremeal.co.uk/restaurants/galleria_5114
export function galleriaDeck(k: Kit, brick: string) {
  const { start, end, near, far } = deck
  for (const x of [3.084, 8.107]) awning(k, x, 4.693)
  for (const x of [1.004, 3.941, 7.168, 10.812]) {
    k.box(x, 1.848, 0.069, 0.077, 0.194, 0.124, dark)
    k.box(x, 1.921, 0.131, 0.06, 0.089, 0.044, 'light:#ffe6c3')
  }
  k.tri([start, -0.015, 0], [start, -0.015, near], [end, -0.015, far], 'flags:#72706b')
  k.tri([start, -0.015, 0], [end, -0.015, far], [end, -0.015, 0], 'flags:#72706b')

  // The lower tier is screened by the bank. Small round tables on the
  // upper terrace sit close to the rails, leaving room for the doors.
  for (const x of [1.51, 4.124, 7.319, 10.076]) {
    const z = near + ((far - near) * (x - start)) / (end - start) - 0.421
    k.cyl(x, 0.695, z, 0.298, 0.296, 0.028, dark, 8)
    k.box(x, 0.334, z, 0.044, 0.69, 0.045, dark)
    k.cyl(x, 0.026, z, 0.168, 0.183, 0.07, dark, 8)
  }

  const yaw = -Math.atan2(far - near, end - start),
    length = Math.hypot(end - start, far - near)
  k.at(start, 0, near, yaw, () => {
    k.box(length / 2, -0.114, 0, length, 0.204, 0.095, white)
    k.box(length / 2, -0.051, 0.049, length, 0.056, 0.052, dark)
    k.box(length / 2, -0.627, -0.06, length, 0.858, 0.09, 'glass:#40433f')
    k.box(length / 2, -0.754, 0.002, length, 0.053, 0.064, white)
    for (let i = 0; i < 6; i++) {
      const x = (length * i) / 5
      k.box(x, -0.624, -0.012, i === 0 ? 0.25 : 0.095, 0.908, 0.166, i ? white : brick)
    }
    railing(k, length)
  })
  for (const [x, d] of [
    [start, near],
    [end, far],
  ])
    k.at(x, 0, 0, -Math.PI / 2, () => {
      k.box(d / 2, -0.114, 0, d, 0.209, 0.091, white)
      k.box(d / 2, -0.053, -0.045, d, 0.061, 0.056, dark)
      k.box(d / 2, -0.61, 0.033, d, 0.792, 0.067, 'glass:#494844')
      railing(k, d)
    })
}
