import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { sheet } from './placeParts'
import { stables } from './places/plans/ansteyEast'
import {
  gardenWindows,
  glass,
  gault,
  oak,
  rail,
  range,
  red,
  roofLight,
  slate,
  tiles,
  zinc,
} from './ansteyRectory'

// Sliding oak shutters span only part of the full-height lights. A line of
// timber frames is visible through the slats even when they are folded in.
function shutter(k: Kit, x: number) {
  for (let i = -4; i <= 4; i++) {
    k.box(x + i * 0.193, 1.388, 0.189, 0.077, 2.103, 0.115, i % 3 ? 'weatheredOak:#b4895f' : oak)
  }
  for (const y of [0.419, 2.32]) k.box(x, y, 0.119, 1.611, 0.054, 0.051, rail)
}

function cloister(k: Kit) {
  const [l, r, b, f] = stables.screen
  const w = r - l,
    x = (l + r) / 2
  // Pale blinds are visible between the slatted oak screens.
  // Keep the reveals behind the oak rails and the windows private.
  k.box(x, 1.254, (b + f) / 2, w, 3.067, f - b, 'glass:#b1bdb4')
  for (const [u, width] of [
    [1.142, 1.748],
    [5.081, 1.811],
    [7.036, 1.839],
    [9.041, 1.792],
  ]) {
    panel(k, u, 1.327, 0.013, width, 2.052, 'glass:#b6b5a6')
    for (let i = 0; i < 18; i++) {
      panel(k, u, 1.289 + i * 0.056, 0.019, width - 0.028, 0.019, '#9f998b')
    }
    panel(k, u - width * 0.32, 1.347, 0.026, 0.029, 2.064, '#797970')
  }
  k.box(x, 0.061, 0.051, w, 0.328, 0.143, 'brick:#988171')
  k.box(x, 2.58, 0.074, w, 0.379, 0.177, 'metal:#a29e92')
  for (const [i, u] of [0.189, 2.081, 3.996, 6.042, 8.046, 10.016, 11.992, 13.713].entries()) {
    k.box(u, 1.321, 0.081, 0.091, 2.272, 0.129, 'metal:#aaa395')
    if (i % 2) {
      k.cyl(u, 1.493, 0.197, 0.064, 0.064, 2.672, 'metal:#c1bdb4', 8)
      if (i < 7) shutter(k, u + 1.943)
    }
  }
  for (const y of [0.248, 2.416]) k.box(x, y, 0.089, w, 0.079, 0.103, 'metal:#b7b1a6')
  k.box(x, 2.801, 0.042, w + 0.076, 0.132, 0.327, 'metal:#9f998d')
  k.rod(l - 0.083, 2.889, 0.208, r + 0.093, 2.889, 0.208, 0.059, rail, 8)

  const from = 0.216,
    to = -2.184,
    y = 2.923,
    h = 3.923,
    pitch = (h - y) / (from - to)
  const strip = (a: number, c: number, lift: number, finish: string) =>
    sheet(
      k,
      [
        [a, y + lift, from],
        [c, y + lift, from],
        [c, h + lift, to],
        [a, h + lift, to],
      ],
      finish
    )
  strip(l - 0.16, r + 0.221, 0, zinc)
  for (let i = 1; i <= 26; i++) strip((i * w) / 26 - 0.022, (i * w) / 26, 0.024, '#6e726f')
  for (const u of [4.264, 8.042, 12.36])
    roofLight(k, u, y + (from + 0.406) * pitch, -0.406, 0.782, 1.037, pitch)
}

// This court runs north-south. Each of its side ranges has a different
// pitch and eaves line. Only the southern one repeats the oak shutters.
export function stableCourt(k: Kit) {
  const [l, r, b, f] = stables.centre
  const change = 3.593
  range(k, [l, change, b, f], 2.816, 4.018, gault, slate)
  range(k, [change, r, b, f], 3.87, 5.637, red, tiles)
  const slope = (2 * (5.637 - 3.87)) / (f - b)
  k.at(0, 0, f, 0, () => {
    for (const x of [14.833, 15.554]) roofLight(k, x, 3.87 + 1.053 * slope, -1.053, 0.704, 1.105, slope)
  })
  k.at(0, 0, b, Math.PI, () => gardenWindows(k, [-18.72, -14.688, -9.981, -5.778, -1.341, 2.458], 1.337, 1.172))
  range(k, stables.north, 2.591, 4.293, gault, slate)
  range(k, stables.rear, 3.501, 5.61, red, tiles)
  range(k, stables.south, 2.96, 5.135, red, tiles)
  cloister(k)
  k.at(0, 0, 0, Math.PI / 2, () => {
    const post = 'weatheredOak:#382e24'
    panel(k, -7.958, 1.289, 0.017, 15.901, 2.273, glass)
    for (let j = 0; j < 5; j++) {
      const x = -2.08 - j * 3.168
      k.box(x, 0.346, 0.118, 0.317, 0.564, 0.321, 'honedStone:#d3b892')
      k.box(x, 1.53, 0.121, 0.169, 1.941, 0.192, post)
      for (const s of [-1, 1]) k.rod(x, 1.838, 0.124, x + s * 0.546, 2.392, 0.124, 0.112, post, 4)
      k.box(x + 1.584, 1.296, 0.058, 0.075, 2.228, 0.078, rail)
    }
    k.box(-8.073, 2.437, 0.118, 16.207, 0.23, 0.289, post)
  })
  k.at(stables.south[0], 0, 0, -Math.PI / 2, () => {
    for (const u of [1.875, 5.707, 9.416, 13.173, 16.867]) {
      gardenWindows(k, [u], 3.479)
      shutter(k, u)
    }
  })
  k.at(stables.north[0], 0, 0, -Math.PI / 2, () => gardenWindows(k, [6.021, 10.366, 14.031], 2.696))
  k.at(stables.south[1], 0, 0, Math.PI / 2, () =>
    gardenWindows(k, [-0.109, -4.86, -9.715, -13.672, -16.741], 1.143, 1.217)
  )
  k.at(0, 0, stables.rear[3], 0, () => gardenWindows(k, [-13.671, -10.584, -7.743], 1.544))
}
