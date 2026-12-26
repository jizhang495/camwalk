import type { Kit } from '../kit'
import { at, between, doors, lights, pitch, section, sheet, wall } from './kingsSchool'
import type { BuildingDetail } from './types'

// Hollins' sports hall. The photograph looks from the library side
// towards the west gable. The public approach is on Grange Road.
// https://www.cambridge2000.com/cambridge2000/html/2019/P62019928.html
const cedar = '#be8450',
  brick = 'brick:#bf7558',
  zinc = 'metal:#a3b0bb'
const joint = '#885a3f',
  frame = 'metal:#42474d',
  pane = 'glass:#556d79'
const eaves = 10.58

function cladding(k: Kit, w: number, h: number, n: number, start = 0) {
  if (start === 0) {
    wall(k, w, h, cedar)
    k.box(w / 2, 1.55, -0.012, w, 3.8, 0.064, brick)
    k.box(w / 2, 3.48, 0.044, w + 0.04, 0.1, 0.137, frame)
  } else k.box(w / 2, (start + h) / 2, -0.105, w, h - start, 0.21, cedar)
  const bottom = Math.max(start, 3.56)
  for (let j = 1; j < n; j++) k.box((w * j) / n, (h + bottom) / 2, 0.015, 0.03, h - bottom, 0.047, joint)
  for (let y = 5.6; y < h - 0.25; y += 2.14) if (y > bottom) k.box(w / 2, y, 0.012, w, 0.03, 0.044, joint)
}

function entrance(k: Kit, w: number) {
  const x = 0.628 * w
  for (const dx of [-1.5, 1.5]) doors(k, x + dx, 0.048, 2.78, 2.56, frame, frame)
  lights(k, x, 5.04, 5.96, 4.59, 4, 2, frame, pane)
  for (const dx of [-3.06, 3.06]) k.box(x + dx, 3.75, 0.097, 0.136, 7.46, 0.237, frame)
  k.box(x, 2.68, 0.25, 6.38, 0.12, 0.8, frame)
  k.sign(2.58, 2.64, 0.045, 2.48, 0.64, 'KING’S', 'transparent', '#58475b', 0, { height: 0.86, weight: 500 })
  k.sign(2.58, 2.22, 0.045, 2.56, 0.22, 'COLLEGE SCHOOL', 'transparent', '#58475b', 0, {
    height: 0.78,
    tracking: 0.08,
  })
}

export default {
  id: 'w1190200322',
  name: 'King’s College School Sports and Cultural Centre',
  view: [-801.1, -45, -768.24, -39.303, 5.8],
  wall: brick,
  roof: zinc,
  eaves,
  roofRise: 2.76,
  mass(k, site) {
    const [a, b, c, d, e, f, g, h] = site.points
    // The hall stops short of the west boundary. A subsidiary roof
    // runs north to south below its gable, over the brick plinth.
    const left = between(a, b, 0.575),
      back = between(h, g, 0.115)
    pitch(k, [left, f, g, back], eaves, 2.76, cedar, zinc, zinc)
    section(k, left, f, (w) => {
      for (const x of [w * 0.375, w * 0.55, w * 0.725]) {
        k.box(x, 13.42, -9.73, 2.71, 0.82, 1.96, frame)
        k.box(x, 13.91, -9.73, 2.94, 0.19, 2.14, zinc)
      }
    })
    section(k, back, left, (w) => {
      cladding(k, w, eaves, 8)
      lights(k, 2.74, 9.54, 3.02, 1.07, 3, 1, frame)
      lights(k, 9.8, 9.37, 3.47, 1.22, 4, 1, frame)
      lights(k, 16.08, 8.43, 2.78, 1.13, 3, 1, frame)
      k.box(w - 0.26, 6.98, 0.107, 0.129, 7.7, 0.152, frame)
    })
    section(k, g, back, (w) => {
      cladding(k, w, eaves, 14)
      for (const x of [1.7, w - 1.7]) doors(k, x, -0.125, 1.78, 2.34, frame, 'enamel:#70574b')
      for (const x of [0.22, w * 0.56, w - 0.22]) k.cyl(x, 5.18, 0.118, 0.075, 0.075, 10.77, zinc, 7)
      k.box(w / 2, eaves - 0.13, 0.12, w, 0.21, 0.52, frame)
    })
    section(k, f, g, (w) => {
      cladding(k, w, eaves, 9)
      lights(k, w / 2, 9.1, w - 1.36, 1.96, 16, 1, frame, pane)
      lights(k, w * 0.36, 1.87, 7.98, 2.52, 6, 1, frame)
      doors(k, w * 0.79, -0.074, 2.25, 2.61, frame, frame)
    })
    const shoulder = 6.84
    section(k, left, f, (w) => {
      cladding(k, w, eaves, 16, shoulder)
      // Narrow pairs descend from a continuous clerestory.
      lights(k, w / 2, 10.01, w - 0.48, 0.67, 40, 1, frame, pane)
      for (let i = 0; i < 8; i++) lights(k, ((i + 0.5) * w) / 8, 8.3, 0.79, 2.48, 2, 1, frame, pane)
    })
    section(k, left, b, (w) => {
      cladding(k, w, shoulder, 2)
      lights(k, 1.53, 1.64, 2.68, 2.88, 4, 1, frame)
    })

    const west = between(h, a, 0.69),
      inner = between(back, left, 0.69)
    const base = 4.33
    section(k, h, west, (w) => {
      cladding(k, w, base, 6)
      // The low, offset gable has a window in its longer slope.
      const apex = w * 0.235
      k.tri([0, base, 0], [apex, 7.99, 0], [0, 7.12, 0], cedar)
      k.tri([0, base, 0], [w, base, 0], [apex, 7.99, 0], cedar)
      k.rod(0, 7.12, 0, apex, 7.99, 0, 0.128, zinc, 5)
      k.rod(apex, 7.99, 0, w, base, 0, 0.128, zinc, 5)
      const l = apex + 0.42,
        r = l + 3.59
      sheet(k, [l, 5.52, 0.047], [r, 5.52, 0.047], [r, 6.19, 0.047], [l, 7.47, 0.047], pane)
      k.rod(l, 7.47, 0.072, r, 6.19, 0.072, 0.06, frame, 4)
      for (const [x, y] of [
        [l, 7.47],
        [(l + r) / 2, 6.83],
        [r, 6.19],
      ])
        k.box(x, (5.52 + y) / 2, 0.067, 0.093, y - 5.52, 0.103, frame)
      k.box((l + r) / 2, 5.5, 0.071, r - l + 0.14, 0.108, 0.16, frame)
      doors(k, w - 1.73, -0.057, 1.98, 2.47, frame, 'enamel:#574f49')
      k.cyl(0.25, 3.52, 0.135, 0.078, 0.078, 7.41, zinc, 6)
    })
    section(k, back, h, (w) => {
      cladding(k, w, 7.12, 2)
      lights(k, w * 0.45, 5.26, 1.05, 2.97, 1, 2, frame)
    })
    section(k, west, a, (w) => cladding(k, w, base, 2))
    section(k, a, left, (w) => cladding(k, w, base, 2))
    const ridge = between(h, west, 0.235),
      end = between(back, inner, 0.235)
    sheet(k, at(back, 7.12), at(h, 7.12), at(ridge, 7.99), at(end, 7.99), zinc)
    sheet(k, at(west, base), at(inner, base), at(end, 7.99), at(ridge, 7.99), zinc)
    sheet(k, at(a, base), at(left, base), at(inner, base), at(west, base), zinc)

    // White entrance box below the lights on the school side. Carry
    // the glazed wall round both returns, keeping the court clear.
    const lobby = 7.96,
      plaster = 'plaster:#edeae4'
    for (const [u, v] of [
      [b, c],
      [c, d],
      [d, e],
    ])
      section(k, u, v, (w) => {
        wall(k, w, lobby, plaster)
        k.box(w / 2, lobby, 0.018, w + 0.08, 0.14, 0.25, zinc)
        if (u === c) entrance(k, w)
        else for (const y of [2.07, 5.65]) lights(k, w / 2, y, w - 0.83, 2.85, 2, 1, frame, pane)
      })
    // Close the short, tapered strip between the surveyed porch
    // and main hall rather than extending it into the entrance.
    const corner = between(left, f, 0.538)
    section(k, e, corner, (w) =>
      k.box(w / 2, (lobby + shoulder) / 2, -0.073, w + 0.023, lobby - shoulder, 0.158, plaster)
    )
    section(k, e, f, (w) => {
      cladding(k, w, shoulder, 6)
      k.box(w / 2, shoulder, 0.11, w, 0.16, 1.08, frame, 0.19)
      lights(k, w * 0.37, 5.08, 3.71, 2.54, 3, 1, frame, pane)
      doors(k, w * 0.34, 0.036, 1.95, 2.33, frame, 'enamel:#885641')
      lights(k, w * 0.59, 1.32, 1.09, 2.13, 1, 1, frame)
    })
    sheet(k, at(c, lobby), at(d, lobby), at(e, lobby), at(b, lobby), zinc)
    k.tri(at(b, lobby), at(e, lobby), at(corner, lobby), zinc)
    return true
  },
} satisfies BuildingDetail
