import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { glazed, sheet, stack, type P3 } from './placeParts'
import { gault, rail, slate } from './ansteyRectory'
import { masonry, red, roof, stone, voussoirs } from './ansteyOutbuildings'
import { coach, eastRange, lean, stable } from './places/plans/ansteyHall'

const cream = '#ece3d1'
const dark = 'metal:#424038'
const pane = 'glass:#39454c'
const clay = 'agedClay:#806349'
const casement = { lights: 2, transom: 0.467, frame: cream, glass: pane, sill: stone }

function arched(k: Kit, x: number, bottom: number, w: number, h: number, blank = false) {
  const spring = bottom + h
  k.rod(x, spring, 0, x, spring, 0.054, w / 2, blank ? stone : pane, 12)
  voussoirs(k, x, spring, w / 2, 0.109, 0.084, Math.PI, stone, red)
  if (blank) panel(k, x, bottom + h / 2, 0.062, w, h, gault)
  else {
    glazed(k, x, bottom, w, h, casement)
    panel(k, x, spring - h / 2, 0.089, 0.049, h, cream)
    panel(k, x, spring, 0.093, w, 0.067, cream)
  }
}

// The clock is visible in the west court. On the eastern elevation
// John Sutton's photograph shows a window under an unbroken gutter.
function clockFace(k: Kit, x: number, z: number) {
  k.at(x, 0, z, Math.PI / 2, () => {
    const y = 7.364
    k.rod(0, y, 0, 0, y, 0.212, 1.091, stone, 24)
    k.rod(0, y, 0.199, 0, y, 0.248, 0.92, cream, 24)
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * i) / 6,
        c = Math.cos(a),
        s = Math.sin(a)
      k.rod(0.713 * c, y + 0.713 * s, 0.266, 0.833 * c, y + 0.833 * s, 0.266, 0.034, dark, 4)
    }
    k.rod(0, y, 0.283, -0.468, y + 0.256, 0.283, 0.039, dark, 4)
    k.rod(0, y, 0.306, 0.528, y + 0.491, 0.306, 0.027, dark, 4)
  })
}

// Both walls, the underside of the arch and the open floor use the
// same limits. Sweep from the south jamb over the line of w32861783.
function passage(k: Kit) {
  const { north, south } = stable
  const [l, r, , s] = south,
    n = north[2],
    mid = (s + n) / 2
  const base = 2.511,
    rise = 1.483
  masonry(k, [l, r, s, n], 5.711, gault, base + rise)
  const edge = (x: number, i: number): P3 => {
    const a = (i * Math.PI) / 20
    return [x, base + rise * Math.sin(a), mid - ((n - s) / 2) * Math.cos(a)]
  }
  for (let i = 0; i < 20; i++) {
    const a = edge(l, i),
      b = edge(l, i + 1),
      c = edge(r, i),
      d = edge(r, i + 1)
    sheet(k, [a, c, d, b], gault)
    sheet(k, [a, b, [l, base + rise, b[2]], [l, base + rise, a[2]]], gault)
    sheet(k, [d, c, [r, base + rise, c[2]], [r, base + rise, d[2]]], red)
    k.rod(...a, ...b, 0.143, i % 3 === 0 ? stone : red, 4)
    k.rod(...c, ...d, 0.134, stone, 4)
  }
  roof(k, [l + 3.225, r + 0.184, s - 0.556, n + 0.556], 5.654, 10.454, red, 0.284, clay, false)
  clockFace(k, r + 0.184, mid)
}

export function clockStable(k: Kit) {
  const { north, south, left, right } = stable
  const [l, r, b] = south,
    f = north[3]
  const height = 5.711
  for (const section of [north, south, left, right]) masonry(k, section, height, red)
  roof(k, [l, r, b, f], height, 9.655, red)
  for (const section of [left, right]) {
    const [, , low, high] = section
    roof(k, [l + 3.489, section[1], low, high], height, 9.247, red, 0.624)
    k.at(section[1], 0, (low + high) / 2, Math.PI / 2, () => {
      for (const x of [-1.219, 1.219]) {
        arched(k, x, 0.841, 1.293, 1.524)
        glazed(k, x, 4.109, 1.235, 1.276, casement)
      }
    })
  }
  passage(k)
  k.at(l, 0, 0, -Math.PI / 2, () => {
    for (const [a, c] of [
      [b, south[3]],
      [north[2], f],
    ]) {
      panel(k, (a + c) / 2, (height - 0.336) / 2, 0.008, c - a, height + 0.336, gault)
      k.box((a + c) / 2, 4.338, 0.076, c - a, 0.073, 0.109, stone)
    }
    for (const [i, x] of [-33.681, -30.785, -26.843, -22.261, -17.851, -15.052].entries()) {
      if (i !== 3) arched(k, x, 1.566, 1.383, 1.082, i < 2)
      glazed(k, x, 4.607, 1.443, 1.028, casement)
    }
    for (const x of [-30.051, -25.419, -19.698, -15.667])
      k.cyl(x, 2.823, 0.134, 0.056, 0.055, 5.694, '#8d8476', 6)
  })
  for (const x of [-23.91, -19.568]) stack(k, l + 1.893, x, 7.458, 11.136, red, 1)
}

// Seven bays and a later entrance face into the sheltered yard.
// The street side of the range is largely plain gault brick.
export function workshops(k: Kit) {
  const { north, end } = eastRange
  masonry(k, north, 2.931, gault)
  masonry(k, end, 2.882, gault)
  roof(k, north, 2.931, 5.167, gault)
  roof(k, end, 2.882, 5.012, gault)
  k.at(0, 0, north[2], Math.PI, () => {
    const gap = (north[1] - north[0]) / 7
    for (let i = 0; i < 7; i++) {
      const x = -north[1] + gap * (i + 0.5)
      if (i === 4) {
        k.box(x, 1.137, 0.276, 1.594, 2.731, 0.567, gault)
        k.box(x, 1.034, 0.583, 0.977, 2.222, 0.071, 'weatheredOak:#514e43')
        roof(k, [x - 0.831, x + 0.831, -1.218, 0.626], 2.532, 3.491, gault, 0.132)
      } else glazed(k, x, 0.853, 1.397, 1.551, casement)
    }
  })
  k.at(end[1], 0, 0, Math.PI / 2, () => {
    for (const x of [7.523, 9.579, 11.713, 16.388]) glazed(k, x, 0.816, 1.198, 1.535, casement)
    k.box(13.856, 1.081, 0.025, 2.156, 2.402, 0.079, 'weatheredOak:#646551')
  })
  k.at(0, 0, north[3], 0, () => {
    for (const x of [-25.616, -16.234, -11.137]) k.cyl(x, 1.423, 0.088, 0.047, 0.046, 2.938, rail, 6)
  })
}

export function leanTo(k: Kit) {
  const [l, r, b, f] = lean
  const low = 2.331,
    high = 4.263
  masonry(k, lean, low, gault)
  k.box((l + r) / 2, (high + low) / 2, b, r - l, high - low, 0.143, gault)
  sheet(
    k,
    [
      [l - 0.174, low, f + 0.127],
      [r + 0.132, low, f + 0.127],
      [r + 0.132, high, b - 0.182],
      [l - 0.174, high, b - 0.182],
    ],
    slate
  )
  for (const x of [l, r]) {
    const wall: P3[] = [
      [x, low, b],
      [x, low, f],
      [x, high, b],
    ]
    sheet(k, x === l ? wall : wall.reverse(), gault)
    k.rod(x, low, f + 0.131, x, high, b - 0.123, 0.139, stone, 4)
  }
  k.at(0, 0, f, 0, () => {
    for (const x of [-25.573, -21.62, -18.471, -15.315, -12.126, -8.471]) {
      k.box(x, 1.021, 0.029, 2.763, 2.172, 0.067, 'weatheredOak:#777669')
      k.box(x, 1.047, 0.073, 0.043, 2.117, 0.043, '#454644')
    }
    k.box((l + r) / 2, low - 0.05, 0.167, r - l, 0.142, 0.115, rail)
  })
}

function tower(k: Kit) {
  const [l, r, b, f] = coach.tower
  const w = r - l,
    d = f - b,
    x = (l + r) / 2,
    z = (b + f) / 2
  masonry(k, coach.tower, 13.242, red)
  for (const y of [4.631, 7.544, 10.591, 12.989]) {
    k.box(x, y, z, w + 0.177, 0.169, d + 0.177, gault)
  }
  k.box(x, 13.249, z, w + 0.207, 0.128, d + 0.207, rail)
  for (const s of [-1, 1]) {
    const row = () => {
      for (const y of [2.093, 5.533, 8.429]) {
        for (const xx of [-0.426, 0.426])
          glazed(k, xx, y, 0.663, 1.644, { lights: 1, frame: stone, glass: pane })
        k.box(0, y + 1.736, 0.059, 1.899, 0.174, 0.144, stone)
      }
      for (const xx of [-1.099, -0.363, 0.363, 1.099]) {
        panel(k, xx, 11.649, 0.031, 0.614, 1.261, 'brick:#a26952')
        voussoirs(k, xx, 12.292, 0.244, 0.116, 0.066, Math.PI, stone, red)
        panel(k, xx - 0.321, 11.526, 0.052, 0.128, 1.563, stone)
      }
      for (const xx of [-1.411, 1.411]) {
        for (let j = 0; j < 12; j++) panel(k, xx, 5.637 + j * 0.604, 0.018, 0.539, 0.164, gault)
      }
    }
    k.at(s < 0 ? l : r, 0, z, (s * Math.PI) / 2, row)
    k.at(x, 0, s < 0 ? b : f, s < 0 ? Math.PI : 0, row)
  }
  k.cyl(x, 14.739, z, 0.024, 0.051, 3.029, rail, 7)
  k.box(x, 15.671, z, 1.346, 0.061, 0.06, rail)
}

export function coachHouse(k: Kit) {
  const [l, r, b, f] = coach.range
  masonry(k, coach.range, 5.388, red)
  roof(k, coach.range, 5.388, 7.919, red)
  const x = l + 7.156
  roof(k, [x - 2.183, x + 2.183, b, f + 0.316], 5.219, 8.17, red, 0.37)
  k.at(0, 0, f, 0, () => {
    k.box(x, 1.644, 0.054, 3.768, 3.413, 0.114, gault)
    k.box(x, 1.109, 0.139, 1.036, 2.396, 0.091, 'weatheredOak:#605943')
    for (const u of [l + 1.226, l + 3.583, r - 5.726, r - 3.491, r - 1.297])
      glazed(k, u, 0.743, 1.158, 1.693, casement)
    for (const u of [l + 1.926, l + 4.391, r - 4.149, r - 1.834]) glazed(k, u, 3.526, 0.959, 1.117, casement)
  })
  for (const u of [l + 1.237, r - 2.891]) stack(k, u, (b + f) / 2, 6.376, 8.768, red)
  tower(k)
}
