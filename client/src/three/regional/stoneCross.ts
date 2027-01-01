import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { glazed, sheet, type P3 } from './placeParts'
import type { Range } from './places/plans/ansteyFarm'
import { first, glass, main } from './places/plans/stoneCross'
import { desk } from './regentOffices'

export const wall = 'brick:#af7656:#947c67:0.77'
export const tiles = 'agedClay:#59483f'
const dark = 'metal:#28282b'
const red = 'enamel:#8b352b'
const eave = 3.337
const top = 10.082
const verge = 6.179
const hip: P3 = [42.2, top, -6.094]
const neck: P3 = [main[1], verge, 0.119]
const corner: P3 = [glass[1] + 0.258, eave, main[3] + 0.238]

// The windows are set into the slope. A shallow run of tiles below
// each sill stops short of the steeper cheeks on either side.
function lower(
  k: Kit,
  l: number,
  r: number,
  f: number,
  tl: number,
  tr: number,
  z: number,
  sill: number,
  cuts: number[][]
) {
  const face = (u: number, v: number, a: number, b: number) =>
    sheet(
      k,
      [
        [u, eave, f],
        [v, eave, f],
        [b, verge, z],
        [a, verge, z],
      ],
      tiles
    )
  let base = l,
    cap = tl
  for (const [a, b] of cuts) {
    const x = (a + b) / 2,
      w = b - a
    face(base, a, cap, a)
    sheet(
      k,
      [
        [a, eave, f],
        [b, eave, f],
        [b, sill, z],
        [a, sill, z],
      ],
      tiles
    )
    for (const u of [a, b]) {
      const cheek: P3[] = [
        [u, eave, f],
        [u, sill, z],
        [u, verge, z],
      ]
      sheet(k, u === a ? cheek : cheek.reverse(), tiles)
    }
    k.at(x, 0, z, 0, () => {
      panel(k, 0, (verge + sill) / 2, 0.028, w, verge - sill, 'glass:#4b5150')
      for (const y of [sill, verge]) k.box(0, y, 0.029, w + 0.067, 0.099, 0.194, dark)
      for (const t of [-0.5, -0.237, 0.232, 0.5])
        k.box(w * t, (sill + verge) / 2, 0.077, 0.079, verge - sill, 0.103, dark)
    })
    base = cap = b
  }
  face(base, r, cap, tr)
  k.box((l + r) / 2, eave - 0.036, f, r - l, 0.133, 0.103, dark)
  sheet(
    k,
    [
      [l, eave, f - 0.45],
      [r, eave, f - 0.45],
      [r, eave, f],
      [l, eave, f],
    ],
    dark
  )
}

function roof(k: Kit) {
  const edge = first[0],
    join = main[0]
  // The two ridges change alignment by nearly a metre. Keep the
  // adjoining triangular cheek where the north run projects.
  const a: P3 = [edge, top, -6.503],
    b: P3 = [join, top, -6.503],
    c: P3 = [join, top, -5.691]
  const d: P3 = [join, verge, neck[2]]
  lower(k, edge, join, 3.168, edge, join, -0.923, 4.024, [
    [22.906, 25.872],
    [27.472, 29.947],
  ])
  sheet(k, [[edge, verge, -0.923], [join, verge, -0.923], b, a], tiles)
  lower(k, join, corner[0], corner[2], join, neck[0], neck[2], 4.326, [
    [32.469, 35.547],
    [36.384, 39.703],
    [40.816, 44.704],
  ])
  sheet(k, [d, neck, hip, c], tiles)
  sheet(k, [[join, eave, 3.168], [join, eave, corner[2]], d, c, b], wall)
  sheet(k, [[join, 6.613, first[2]], [edge, 6.613, first[2]], a, b], tiles)
  sheet(k, [[main[1], 6.695, main[2]], [join, 6.695, main[2]], c, hip], tiles)
  k.at(0, 0, 0, Math.PI / 2, () => {
    lower(k, -corner[2], -glass[2], corner[0], -neck[2], -glass[2], neck[0], 4.866, [[0.593, 3.302]])
  })
  sheet(k, [neck, [neck[0], verge, glass[2]], hip], tiles)
  sheet(k, [[neck[0], verge, glass[2]], [main[1], 6.695, main[2]], hip], tiles)
  for (const [p, q] of [
    [a, b],
    [b, c],
    [c, hip],
    [hip, neck],
    [neck, corner],
  ])
    k.rod(...p, ...q, 0.077, 'plainClay:#9b6046', 7)
  // Narrow flue above the first bay, seen beyond the roof of Sloane Court.
  k.cyl(22.439, 9.478, -4.733, 0.092, 0.117, 1.842, 'metal:#c2beb6', 8)
  k.cyl(22.439, 10.389, -4.733, 0.143, 0.143, 0.057, dark, 8)
  sheet(k, [[edge, eave, first[2]], [edge, eave, 3.168], a, [edge, 6.613, first[2]]], wall)
  k.box(edge + 0.095, 1.44, (first[3] + first[2]) / 2, 0.19, 3.837, first[3] - first[2], wall)
  sheet(
    k,
    [
      [corner[0], eave, glass[2]],
      [main[1], eave, glass[2]],
      [main[1], verge, glass[2]],
    ],
    wall
  )
  sheet(
    k,
    [
      [main[1], eave, glass[2]],
      [main[1], eave, main[2]],
      [main[1], 6.695, main[2]],
      [main[1], verge, glass[2]],
    ],
    wall
  )
}

// Dark red spandrels alternate with near floor-to-ceiling glazing.
function glassWall(k: Kit, left: number, right: number, windows: number[][], entry = false) {
  panel(k, (left + right) / 2, 0.194, 0.029, right - left, 0.313, dark)
  let edge = left
  for (const [a, b] of windows) {
    panel(k, (a + edge) / 2, 1.752, 0, a - edge, 2.911, red)
    const w = b - a,
      mid = (a + b) / 2
    panel(k, mid, 1.732, 0, w, 2.912, 'plateGlass:#80999b')
    for (const x of [a, b]) k.box(x, 1.804, 0.031, 0.072, 2.903, 0.091, dark)
    const panes = Math.max(2, Math.round(w / 1.26))
    for (let i = 1; i < panes; i++) k.box(a + (w * i) / panes, 1.804, 0.012, 0.036, 2.916, 0.058, dark)
    k.box(mid, 2.476, 0.017, w, 0.059, 0.068, dark)
    if (entry && a === windows[0][0]) {
      for (const t of [-0.5, 0, 0.5]) k.box(mid + t * 1.767, 1.327, 0.047, 0.054, 2.264, 0.069, dark)
      for (const s of [-1, 1]) k.box(mid + s * 0.105, 1.174, 0.141, 0.029, 0.486, 0.076, 'metal:#b9b9af')
    }
    edge = b
  }
  panel(k, (right + edge) / 2, 1.752, 0, right - edge, 2.911, red)
  k.box((left + right) / 2, 3.154, 0.01, right - left, 0.133, 0.132, dark)
}

function range(k: Kit, bounds: Range, height: number) {
  const [l, r, b, f] = bounds
  const aft = -4.138
  masonry(k, bounds, 0.289, 'matte:#766d60')
  masonry(k, bounds, eave, dark, 3.148)
  // The hip falls below the height of the rear wall at the north corner.
  // Bring only the back face up to its eaves so the brickwork stays inside.
  masonry(k, [l, r, b, aft], verge, wall, 0.181)
  panel(k, (l + r) / 2, 1.699, aft + 0.014, r - l, 3.087, 'render:#aaa493')
  k.at(0, 0, b, Math.PI, () => {
    panel(k, -(l + r) / 2, (height + verge) / 2, 0, r - l, height - verge, wall)
    const n = Math.round((r - l) / 3.378)
    for (let i = 0; i < n; i++)
      for (const base of [1.037, 4.176])
        glazed(k, -l - ((r - l) * (i + 0.5)) / n, base, 1.774, 1.335, { frame: dark })
  })
}

function room(k: Kit) {
  // Rows of lights are visible in the return. The positions of the
  // desks and partitions deeper into the floor are estimates.
  for (const x of [22.271, 25.482, 28.271, 33.635, 37.38, 41.229, 45.004, 48.664]) {
    k.box(x, 3.111, -0.661, 0.402, 0.073, 6.719, '#535357')
    for (let j = 0; j < 5; j++) k.box(x, 3.065, 1.814 - j * 1.239, 0.319, 0.025, 0.774, 'light:#f2e5c2')
  }
  for (const [i, x] of [22.029, 24.621, 27.431, 34.885, 37.317, 40.331, 43.718, 46.413].entries())
    k.at(x, 0.29, i % 2 ? -0.971 : -0.624, i % 3 === 0 ? 0 : Math.PI, () => {
      desk(k, '#c4ae8c', '#394549')
      k.box(0.238, 0.779, 0.188, 0.372, 0.018, 0.151, dark)
      if (i % 2) {
        k.box(-0.384, 0.791, -0.035, 0.312, 0.043, 0.215, '#e1d3be')
        k.box(-0.362, 0.819, -0.037, 0.307, 0.018, 0.231, i % 3 ? '#5e756a' : '#89514a')
      }
    })
  for (const x of [22.248, 24.931, 34.624, 37.371, 42.39]) {
    k.box(x, 1.601, -3.879, 2.606, 2.637, 0.186, '#494340')
    panel(k, x, 1.72, -3.775, 2.505, 2.159, 'glass:#575952')
    k.box(x, 1.638, -3.757, 0.062, 2.406, 0.053, dark)
    k.box(x, 2.388, -3.757, 2.59, 0.046, 0.047, dark)
  }
  for (const x of [24.274, 29.613, 37.124, 44.274]) {
    k.box(x, 1.627, 1.231, 0.212, 3.207, 0.268, 'render:#c2bdb0')
    panel(k, x, 1.717, 1.372, 0.532, 0.673, '#333132')
    panel(k, x, 1.717, 1.377, 0.486, 0.625, '#ede8d8')
    panel(k, x, 1.731, 1.384, 0.337, 0.467, '#6a5a44')
  }
  k.at(49.979, 0, 0, Math.PI / 2, () => {
    for (const u of [1.977, 4.661]) {
      k.box(u, 1.705, 0, 0.666, 1.036, 0.053, dark)
      panel(k, u, 1.711, 0.029, 0.572, 0.932, '#ddd6bc')
      panel(k, u, 1.807, 0.035, 0.329, 0.511, '#887761')
      for (const s of [-1, 1]) k.rod(u + s * 0.268, 2.208, 0, u + s * 0.268, 3.142, 0, 0.011, dark, 4)
    }
  })
}

export function stoneCross(k: Kit) {
  range(k, first, 6.613)
  range(k, main, 6.695)
  masonry(k, glass, 0.289, 'matte:#766d60')
  masonry(k, glass, eave, dark, 3.148)
  masonry(k, [glass[0], glass[1] - 0.046, glass[2], -4.974], eave, wall, 0.181)
  k.box(main[0], 1.782, (main[3] + first[3]) / 2, 0.133, 3.143, main[3] - first[3], red)
  k.at(0, 0, first[3], 0, () =>
    glassWall(k, first[0], first[1], [
      [20.191, 22.648],
      [23.073, 26.041],
      [26.685, 30.002],
    ])
  )
  k.at(0, 0, main[3], 0, () =>
    glassWall(
      k,
      main[0],
      glass[1],
      [
        [30.696, 33.272],
        [33.886, 37.432],
        [38.161, 41.766],
        [42.336, 45.594],
        [46.269, 50.727],
      ],
      true
    )
  )
  k.at(glass[1], 0, 0, Math.PI / 2, () =>
    glassWall(k, -glass[3], -glass[2], [
      [-3.564, 0.637],
      [1.819, 4.917],
    ])
  )
  roof(k)
  room(k)
}
