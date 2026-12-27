import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archedDoor, stack } from '../regional/parkerParts'
import { pipe, plainDoor } from '../regional/parsonageParts'
import { slope } from '../regional/wesleyCourt'
import { at, elevation, masonry, mix, opening, panel, type Opening } from './botolphMasonry'
import { cill, gutter, light } from './brunswickCommon'
import type { BuildingDetail } from './types'

// Painted front between the dormers and the later mansards, centre photograph.
// https://midsummercommon.org.uk/wp-content/uploads/2024/02/Midsummer-Common.pdf#page=21
const wall = 'paintedStock:#efcfac',
  roof = 'slate:#907b6d',
  h = 5.9,
  rise = 2.3
const casework = 'plaster:#ede9e0'

function street(k: Kit, b: Feature) {
  elevation(k, b, b.points[6], b.points[7], (w, base, grade) => {
    const x = -4.32,
      foot = grade(x) + 0.27
    const entry = opening(x, 1.14, foot, foot + 2.57, 0.19)
    const windows = [
      opening(-5.84, 1.36, 3.86, 5.61, 0.105),
      opening(-2.17, 1.05, 3.86, 5.61, 0.105),
      opening(1.19, 1.32, 3.86, 5.61, 0.105),
      opening(6.04, 1.23, 3.86, 5.61, 0.105),
      opening(-6.19, 1.36, 0.93, 2.83),
      opening(1.27, 1.53, 0.93, 2.83),
      opening(5.93, 1.34, 0.93, 2.83),
    ]
    masonry(k, w, base, h, wall, [entry, ...windows])
    windows.forEach((o, i) => {
      light(k, o, i, i === 1 ? 3 : 4, 2)
      cill(k, o, casework)
      k.box(o.x, o.head + 0.052, 0.027, o.w + 0.18, 0.106, 0.074, i === 0 || i === 2 ? '#a48b70' : wall)
    })
    panel(k, x, (foot + entry.head) / 2, -entry.depth - 0.01, entry.w, entry.head - foot, '#34281f')
    archedDoor(k, entry, '#734c36', 'enamel:#56291f', { ribs: 3, wide: 0.17 })
    for (const s of [-1, 1]) {
      k.box(x + s * 0.675, (foot + entry.head) / 2, 0.049, 0.176, 2.57, 0.136, casework)
      k.rod(x + s * 0.72, entry.head + 0.075, 0.08, x + s * 0.21, entry.head + 0.325, 0.08, 0.093, casework, 6)
    }
    k.box(x, entry.head + 0.065, 0.064, 1.58, 0.14, 0.19, casework)
    k.box(x, entry.head + 0.271, 0.057, 0.435, 0.25, 0.16, casework)
    k.box(x, (base + foot) / 2, 0.06, 1.45, foot - base, 0.26, '#7a7266')
    k.box(x, foot - 0.036, 0.057, 1.56, 0.082, 0.38, 'stone:#c1ad91')
    k.box(x, foot - 0.17, 0.206, 1.59, 0.06, 0.084, 'stone:#b39c84')
    gutter(k, 0, w, h)
    pipe(k, w / 2 - 0.22, h - 0.09, base)
    stack(k, [6.79, -3.49], [0.85, 1.04], 7.18, 8.77, 'stock:#b19780', ['#83543b', '#8f614d'], 0.34)
  })
}

// Carry a single rear slope over the two steps in the south wall. The
// shorter returns meet the slate higher up than the long garden frontage.
function steppedRoof(k: Kit, b: Feature) {
  const p = b.points
  const dx = p[6][0] - p[7][0],
    dz = p[6][1] - p[7][1]
  const depth = ([x, z]: Vec2) => ((z - p[7][1]) * dx - (x - p[7][0]) * dz) / Math.hypot(dx, dz)
  const crown = 3.5,
    full = Math.max(...p.map(depth))
  const west = mix(p[7], p[0], crown / depth(p[0])),
    east = mix(p[6], p[5], crown / depth(p[5]))
  const ridge = [0, 0.12, 0.14, 0.37, 0.39, 1].map((t) => at(mix(west, east, t), h + rise))
  const height = p.map((q) => h + (rise * (full - depth(q))) / (full - crown))
  slope(k, roof, at(p[6], h), at(p[7], h), ridge[0], ridge[5])
  k.rod(...ridge[0], ...ridge[5], 0.099, '#817263', 6)
  for (let i = 0; i < 5; i++) {
    const a = height[i],
      c = height[i + 1]
    slope(k, roof, ridge[i], ridge[i + 1], at(p[i + 1], c), at(p[i], a))
    elevation(k, b, p[i], p[i + 1], (w) => {
      const l = -w / 2,
        r = w / 2
      if (c > h) k.tri([l, h, 0], [r, h, 0], [r, c, 0], wall)
      if (a > h) k.tri([l, h, 0], [r, c, 0], [l, a, 0], wall)
      if (i % 2 === 0) k.rod(l, a - 0.07, 0.06, r, c - 0.07, 0.06, 0.081, '#463c35', 6)
    })
  }
  for (const i of [5, 7]) {
    elevation(k, b, p[i], p[(i + 1) % 8], (w, base) => {
      masonry(k, w, base, h, wall)
      const end = i === 5 ? 5 : 0,
        s = i === 5 ? -1 : 1
      const x = s * w * (crown / depth(p[end]) - 0.5)
      k.tri([-w / 2, h, 0], [w / 2, h, 0], [x, h + rise, 0], wall)
      if (i === 5) k.tri([-w / 2, h, 0], [x, h + rise, 0], [-w / 2, height[end], 0], wall)
      else k.tri([w / 2, h, 0], [w / 2, height[end], 0], [x, h + rise, 0], wall)
    })
  }
}

function rear(k: Kit, b: Feature) {
  for (let i = 0; i < 5; i++) {
    elevation(k, b, b.points[i], b.points[i + 1], (w, base, grade) => {
      const windows: Opening[] = []
      if (i === 4) {
        const foot = grade(0.37) + 0.12
        const back = opening(0.37, 1.03, foot, foot + 2.25)
        panel(k, back.x, (foot + back.head) / 2, -back.depth, back.w, back.head - foot, '#37332d')
        plainDoor(k, back.x, back.w, foot, back.head, '#463e36', { pane: [0.39, 0.86] })
        windows.push(
          opening(-3.35, 1.43, 1.01, 2.74),
          opening(3.09, 1.61, 1.01, 2.74),
          opening(-3.21, 1.34, 3.74, 5.39),
          opening(0.26, 0.91, 3.93, 5.3),
          opening(3.08, 1.31, 3.74, 5.39)
        )
        masonry(k, w, base, h, wall, [...windows, back])
        pipe(k, -w / 2 + 0.19, h - 0.04, base)
      } else {
        if (i === 2) windows.push(opening(0, 1.28, 1.04, 2.74), opening(-0.47, 1.09, 3.88, 5.38))
        if (i === 0) windows.push(opening(0, 0.7, 3.94, 5.1))
        masonry(k, w, base, h, wall, windows)
      }
      for (const o of windows) {
        light(k, o, i, 2)
        cill(k, o, casework)
      }
    })
  }
}

export default {
  id: 'w158060968',
  name: 'North Terrace painted frontage',
  partOf: 'w158060967',
  view: [886.453, -599.467, 889.814, -584.992, 3.1],
  wall,
  roof,
  eaves: h,
  roofRise: rise,
  mass(k, b) {
    street(k, b)
    steppedRoof(k, b)
    rear(k, b)
    return true
  },
} satisfies BuildingDetail
