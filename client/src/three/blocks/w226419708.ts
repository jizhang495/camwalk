import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { onPlot } from '../regional/millRoadWork'
import { sheet as face, type P3 } from '../regional/placeParts'
import { length } from '../streetPlan'
import type { BuildingDetail } from './types'

// The supporters' club is separate from the Main Stand hospitality suites.
// N Chadwick, October 2018, and Anthony Parkes, October 2022.
// https://www.geograph.org.uk/photo/6442443
// https://www.geograph.org.uk/photo/7345160
// https://abbeylounge.co.uk/
const brick = coat('brick:#8d5941:#a18977:0.61')
const zinc = 'metal:#858680'
const white = 'enamel:#deded6'
const amber = 'enamel:#d1a223'
const openings = [
  [5.52, 1.66, 0],
  [10.34, 2.23, 1.155],
  [13.77, 2.24, 1.155],
  [17.15, 2.24, 1.155],
]

// The slatted screen has two distinct edges. It falls away from the
// eastern corner at the top and rises in a straight diagonal at the foot.
function screen(k: Kit, w: number) {
  const slats = 109
  const step = w / slats
  const tones = ['#c7b29d', '#cab7a4', '#c0ae9f', '#c9b7a5', '#c0afa3']
  for (let i = 0; i < slats; i++) {
    const x = (i + 0.5) * step
    let bottom = Math.max(-0.078, x * 0.238 - 0.44)
    for (const [u, wide] of openings) if (Math.abs(x - u) < wide / 2 + 0.116) bottom = Math.max(bottom, 2.691)
    const top = 4.19 + 3.96 * Math.exp(-x / 3.75)
    if (top <= bottom) continue
    k.box(x, (top + bottom) / 2, 0.133, step - 0.014, top - bottom, 0.163, tones[i % tones.length])
  }
  for (const x of [2.33, 8.53, 12.19, 16.08]) k.box(x, 3.914, 0.281, 0.198, 0.092, 0.215, 'metal:#59524b')
  k.sign(10.36, 3.343, 0.227, 3.95, 0.66, 'ABBEY LOUNGE', 'transparent', '#252222', 0, {
    font: 'Arial, sans-serif',
    weight: 800,
    height: 0.8,
    raised: true,
  })
}

function front(k: Kit, w: number, base: number) {
  const head = 2.588
  let from = 0
  for (const [x, wide, sill] of openings) {
    const l = x - wide / 2,
      r = x + wide / 2
    panel(k, from, l, base, 4.21, 0, brick)
    panel(k, l, r, head, 4.21, 0, brick)
    if (sill) k.box(x, (sill + base) / 2, -0.078, wide, sill - base, 0.2, amber)
    else k.box(x, 2.713, 0.204, wide + 0.67, 0.115, 0.482, 'metal:#52504e')
    sheet(k, l, r, sill, head, -0.021, 'plateGlass:#667477')
    for (const u of [l, x, r]) k.box(u, (head + sill) / 2, 0.01, 0.076, head - sill, 0.155, white)
    for (const h of [sill + 0.027, 2.19, head - 0.032]) k.box(x, h, 0.031, wide, 0.069, 0.143, white)
    if (!sill) {
      for (const s of [-1, 1]) {
        k.box(x + s * 0.412, 0.385, 0.028, 0.806, 0.751, 0.093, white)
        k.box(x + s * 0.137, 1.127, 0.152, 0.044, 0.435, 0.078, zinc)
      }
    } else {
      k.box(x, sill - 0.009, 0.055, wide + 0.065, 0.093, 0.216, 'honedStone:#b7ae96')
      if (x < 11) k.box(x, 1.889, -0.136, wide, 1.292, 0.033, '#a09b82')
    }
    from = r
  }
  panel(k, from, w, base, 4.21, 0, brick)
  face(
    k,
    [
      [12.72, 2.996, 0.012],
      [w, 2.996, 0.012],
      [w, 4.22, 0.012],
    ],
    amber
  )
  // A small view through the closed casements. The furniture is illustrative.
  k.box(w / 2, 1.39, -2.27, w, 3.03, 0.145, '#3d312b')
  k.box(w / 2, 2.755, -1.13, w, 0.15, 2.274, '#856a4c')
  k.box(w / 2, -0.047, -1.12, w, 0.119, 2.28, '#70533d')
  for (const x of [13.55, 16.85]) {
    k.box(x, 0.78, -0.939, 1.35, 0.089, 0.737, '#8c6a4b')
    for (const dx of [-0.57, 0.57]) k.box(x + dx, 0.721, -1.351, 0.472, 1.35, 0.071, '#613f33')
    k.box(x, 2.18, -1.176, 0.311, 0.179, 0.28, '!#dfbc87')
    k.rod(x, 2.255, -1.17, x, 2.7, -1.17, 0.012, zinc, 5)
  }
  for (const x of [4.62, 6.42]) k.box(x, 1.35, -1.172, 0.157, 2.834, 2.395, '#6a5743')
  k.box(5.52, 1.14, -2.133, 1.68, 2.278, 0.097, '#684930')
  // Changeable notices beside the entrance. Only retain the mounts,
  // coloured strips and leaves of paper visible in the photograph.
  k.box(2.38, 1.932, 0.252, 2.83, 1.27, 0.087, '#725647')
  k.box(2.38, 1.935, 0.302, 2.695, 1.116, 0.023, '#d6d1bb')
  k.box(2.38, 2.447, 0.319, 2.684, 0.203, 0.02, amber)
  k.box(2.384, 2.94, 0.239, 1.625, 0.419, 0.043, 'enamel:#34474d')
  k.box(2.384, 2.787, 0.269, 1.533, 0.08, 0.025, 'enamel:#8e4c40')
  for (const x of [1.349, 1.87, 2.391, 2.912, 3.433]) {
    k.box(x, 1.862, 0.329, 0.423, 0.674, 0.014, '#e6e3dc')
    k.box(x, 2.105, 0.34, 0.346, 0.091, 0.013, x > 3 ? '#8f463c' : '#83786c')
  }
  screen(k, w)
}

const model: BuildingDetail = {
  id: 'w226419708',
  name: 'Abbey Lounge',
  aliases: ['Cambridge United Supporters Club'],
  view: [2501.18, -1030.02, 2493.3, -992.15, 4.06],
  wall: brick.tint,
  roof: 'ribbedMetal:#c5c5bb',
  eaves: 3.01,
  roofRise: 2.54,
  mass(k, site) {
    const [rear, a, b, corner, far] = site.points
    const w = length(a, b)
    onPlot(k, site, a, b, ({ frame, foot }) => {
      const along = ([x, z]: number[]) => (x - frame.x) * frame.dx + (z - frame.z) * frame.dz
      const depth = ([x, z]: number[]) => (x - frame.x) * frame.dz - (z - frame.z) * frame.dx
      const v = depth(corner),
        d = depth(rear)
      const width = (t: number) =>
        t <= v
          ? w + ((along(corner) - w) * t) / v
          : along(corner) + ((along(far) - along(corner)) * (t - v)) / (d - v)
      const base = Math.min(foot([0, 0], [w, 0]), foot([0, d], [width(d), d]))
      // The EA section shows a flat front room, lower link and a
      // pitched hall across the back. Follow the west wall's two angles.
      front(k, w, base)
      const profile = [
        [0, 4.21],
        [9.81, 4.21],
        [9.81, 3.01],
        [15.1, 3.01],
        [v, 3.01 + (2.54 * (v - 15.1)) / 4.3],
        [19.4, 5.55],
        [23.85, 3.01],
        [d, 3.01],
      ]
      for (let i = 1; i < profile.length; i++) {
        const [p, h] = profile[i - 1],
          [q, y] = profile[i]
        const l = width(p),
          r = width(q)
        face(
          k,
          [
            [0, h, -p],
            [l, h, -p],
            [r, y, -q],
            [0, y, -q],
          ],
          q === p ? brick.tint : q <= 15.1 || p >= 23.85 ? '#787976' : 'ribbedMetal:#babbb3'
        )
        if (p === q) continue
        const side = (u: number, t: number): P3[] => [
          [u, base, -p],
          [t, base, -q],
          [t, y, -q],
          [u, h, -p],
        ]
        face(k, side(0, 0).reverse(), brick.tint)
        face(k, side(l, r), brick.tint)
        for (const [x, z] of [
          [0, 0],
          [l, r],
        ])
          k.rod(x, h, -p, z, y, -q, 0.069, zinc, 6)
      }
      face(
        k,
        [
          [width(d), base, -d],
          [0, base, -d],
          [0, 3.01, -d],
          [width(d), 3.01, -d],
        ],
        brick.tint
      )
      k.box(width(19.4) / 2, 5.524, -19.4, width(19.4) + 0.13, 0.131, 0.218, zinc)
    })
    return true
  },
}
export default model
