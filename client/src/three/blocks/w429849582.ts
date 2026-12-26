import type { Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { block, bracket, curve, face, glazing, onSide, punched, rect } from '../regional/judgeParts'
import { bays, chimney, mix } from '../regional/leysParts'
import { mid, panels, slope } from './peterhouse'
import type { BuildingDetail } from './types'

// Peterhouse Brewhouse. Paul Highnam's photographs of the restoration,
// 3 July 2023, show the south gable, timber stair and east garden wall.
// The stair occupies the western strip inside the PET035 footprint.
const brick = 'brick:#b78975',
  repair = 'brick:#c8997f',
  render = 'plaster:#f0cf94',
  sage = '#9a9a73',
  trim = '#79654d',
  oak = '#887057',
  dark = '#685440',
  iron = '#393d3e',
  tile = 'slate:#bc9d78',
  glass = 'glass:#38423d'
const floor = 3.04,
  eaves = 5.56,
  ridge = 8.25

function casement(k: Kit, c: number, w: number, y: number, h: number, n: number, high = false) {
  const l = c - w / 2,
    r = c + w / 2
  const paint = high ? trim : sage
  glazing(k, [l, r], [y, y + h], -0.108, paint, glass, {
    edge: 0.054,
    bar: 0.026,
    posts: high ? [] : bays(l, r, n).map((x) => (x - l) / w),
    rails: high ? [] : [0.34, 0.68],
  })
  for (let i = 0; i <= n; i++) {
    const x = l + (w * i) / n
    block(k, [x - 0.035, x + 0.035], [y, y + h], [-0.107, -0.034], paint, 'flr')
  }
  if (!high) {
    rect(k, l, r, y + h * 0.666 - 0.04, y + h * 0.666 + 0.04, -0.053, paint)
    rect(k, l - 0.077, r + 0.077, y + h, y + h + 0.156, 0.013, repair)
  }
  block(k, [l - 0.056, r + 0.056], [y - 0.083, y], [y < 4 ? 0 : -0.108, 0.074], paint, 'flrt')
}

function door(k: Kit, c: number, y: number, w: number, h: number) {
  panels(k, c, y, w, h, -0.136, 2, sage, '#6e6e55')
  for (const x of [c - w / 2, c + w / 2])
    block(k, [x - 0.049, x + 0.049], [y, y + h + 0.08], [-0.155, 0.035], sage, 'flr')
  block(k, [c - w / 2 - 0.059, c + w / 2 + 0.059], [y + h, y + h + 0.087], [-0.12, 0.06], sage, 'flrt')
  k.box(c, y + 0.01, 0, w + 0.16, 0.055, 0.295, trim)
  if (y < 1) {
    rect(k, c - w / 2 - 0.083, c + w / 2 + 0.083, y + h + 0.071, y + h + 0.251, 0.016, repair)
    k.box(c - w * 0.75, y + h + 0.32, 0.094, 0.158, 0.196, 0.193, iron)
  }
}

function drain(k: Kit, x: number, base: number, z: number) {
  k.rod(x, base, z, x, eaves - 0.39, z, 0.06, iron)
  k.rod(x, eaves - 0.39, z, x, eaves - 0.086, z + 0.168, 0.06, iron)
  for (const y of [0.38, 2.51, 4.98]) k.cyl(x, y, z, 0.081, 0.081, 0.102, iron, 8)
}

function gable(k: Kit, w: number, base: number, south: boolean) {
  const c = w / 2
  if (south) {
    const lower = { y: 1.04, w: 1.18, h: 1.49 },
      entrance = { y: 0.055, w: 1, h: 2.064 }
    bays(0, w, 3).forEach((x, i) => {
      const span: Vec2 = [(i * w) / 3, ((i + 1) * w) / 3]
      punched(k, span, [base, floor], 0, x, [i === 1 ? entrance : lower], brick, i === 1 ? 0.136 : 0.108)
      if (i === 1) door(k, x, entrance.y, entrance.w, entrance.h)
      else casement(k, x, lower.w, lower.y, lower.h, 2)
    })
    const upper = { y: 4.58, w: 1.91, h: 0.57 }
    punched(k, [-0.08, w + 0.08], [floor, eaves], 0.08, c, [upper], render, 0.108, trim)
    k.at(0, 0, 0.08, 0, () => casement(k, c, upper.w, upper.y, upper.h, 3, true))
    block(k, [0, w], [floor - 0.055, floor], [0, 0.08], dark, 'fu')
  } else {
    rect(k, 0, w, base, floor, -0.047, brick)
    rect(k, -0.08, w + 0.08, floor, eaves, -0.047, render)
  }
  const z = south ? 0.08 : -0.047
  face(
    k,
    [
      [0, eaves, z],
      [w, eaves, z],
      [c, ridge, z],
    ],
    render
  )
  const pitch = Math.atan2(ridge - eaves, c)
  for (const s of [-1, 1])
    k.box(
      c + (s * c) / 2,
      (eaves + ridge) / 2,
      z,
      Math.hypot(c, ridge - eaves) + 0.143,
      0.123,
      0.261,
      tile,
      0,
      0,
      -s * pitch
    )
}

function garden(k: Kit, w: number, base: number) {
  const a = { y: 1.06, w: 1.91, h: 1.32 },
    b = { y: 1.06, w: 0.99, h: 1.3 },
    d = { y: 0.042, w: 1, h: 2.195 }
  punched(k, [0, 7.43], [base, floor], 0, 5.62, [a], brick, 0.108)
  punched(k, [7.43, 10.47], [base, floor], 0, 9.32, [b], brick, 0.108)
  punched(k, [10.47, w], [base, floor], 0, 11.67, [d], repair, 0.136)
  casement(k, 5.62, a.w, a.y, a.h, 3)
  casement(k, 9.32, b.w, b.y, b.h, 2)
  door(k, 11.67, d.y, d.w, d.h)
  // The only upper light visible on this elevation is tight to the eaves.
  const high = { y: 4.46, w: 0.683, h: 0.818 }
  punched(k, [-0.08, w], [floor, eaves], 0.068, 9.707, [high], render, 0.108, trim)
  k.at(0, 0, 0.068, 0, () => casement(k, 9.707, high.w, high.y, high.h, 1, true))
  block(k, [0, w], [floor - 0.074, floor], [0, 0.079], dark, 'fu')
  drain(k, 7.137, base, 0.134)
}

function timberStair(k: Kit, w: number, base: number) {
  const start = 0.41,
    landing = 5.47,
    end = w - 0.32
  const span = landing - start,
    incline = Math.atan2(floor, span)
  const steps = 17,
    tread = span / steps,
    rise = floor / steps
  const railHeight = 1.046,
    front = 1.32,
    back = 0.161
  for (let i = 0; i < steps; i++)
    k.box(start + (i + 0.5) * tread, (i + 1) * rise - 0.034, 0.74, tread + 0.018, 0.068, 1.164, oak)
  k.box((landing + end) / 2, floor - 0.094, 0.708, end - landing, 0.188, 1.33, oak)
  const posts = [landing, (landing + end) / 2, end]
  for (const z of [back, front]) {
    for (const [y, h] of [
      [-0.048, 0.195],
      [railHeight, 0.096],
    ])
      k.box(
        (landing + start) / 2,
        floor / 2 + y,
        z,
        Math.hypot(span, floor) + 0.092,
        h,
        0.102,
        oak,
        0,
        0,
        incline
      )
    k.box((landing + end) / 2, floor + railHeight, z, end - landing, 0.087, 0.095, dark)
    for (const x of posts) {
      const top = z === back ? eaves - 0.21 : floor + railHeight + 0.09
      k.box(x, (top + base) / 2, z, 0.177, top - base, 0.177, oak)
      k.box(x, 0.151, z, 0.26, 0.494, 0.26, 'stone:#b9a47f')
      for (const s of [-1, 1]) {
        if ((x === end && s === 1) || (x === landing && s === -1)) continue
        k.box(x + s * 0.455, floor - 0.567, z, 1.209, 0.152, 0.145, dark, 0, 0, s * 0.746)
      }
    }
  }
  for (const x of bays(start, landing, 31)) {
    const y = (floor * (x - start)) / span
    k.box(x, y + railHeight / 2, front, 0.046, railHeight, 0.047, oak)
  }
  for (const x of bays(landing, end, 43)) k.box(x, floor + railHeight / 2, front, 0.049, railHeight, 0.046, oak)
  for (const x of [landing, end]) {
    k.box(x, floor - 0.105, 0.731, 0.17, 0.22, 1.36, dark)
    for (const z of [0.37, 1.11]) k.box(x, floor - 0.47, z, 0.144, 0.148, 0.953, oak, z < 0.7 ? -0.852 : 0.852)
  }
  k.box(end, floor + railHeight, 0.735, 0.09, 0.086, 1.19, dark)
  for (const z of bays(back, front, 7)) k.box(end, floor + railHeight / 2, z, 0.044, railHeight, 0.05, oak)
  // Mark the solid edge under the open landing. The chain starts at the
  // stair string, follows the outer posts and returns to the last upright.
  const anchors: Vec2[] = [[start + span * 0.31, front], ...posts.map((x): Vec2 => [x, front]), [end, back]]
  anchors.slice(1).forEach((b, i) =>
    onSide(k, anchors[i], b, (length) => {
      const chain = curve(length / 2, 0, length / 2, Math.min(0.225, length * 0.12), 6)
      chain.slice(1).forEach(([u, v], j) => {
        const [x, y] = chain[j]
        k.rod(x, 0.91 - y, 0, u, 0.91 - v, 0, 0.022, iron, 5)
      })
    })
  )
  block(k, [0, w], [base, 0.075], [0, 1.418], 'flags:#cebf9f', 'flrt')
}

function yard(k: Kit, w: number, base: number) {
  const ground = { y: 0.099, w: 1.025, h: 2.132 }
  const upper = { y: floor, w: 1.19, h: 2.14 }
  const light = { y: 3.86, w: 1.676, h: 1.1 }
  punched(k, [0, w], [base, floor], 0, 10.64, [ground], brick, 0.136)
  door(k, 10.64, ground.y, ground.w, ground.h)
  punched(k, [0, 5.97], [floor, eaves], 0.063, 3.71, [light], render, 0.108, trim)
  punched(k, [5.97, w + 0.08], [floor, eaves], 0.063, 7.127, [upper], render, 0.136, trim)
  k.at(0, 0, 0.063, 0, () => {
    casement(k, 3.71, light.w, light.y, light.h, 3, true)
    door(k, 7.127, upper.y, upper.w, upper.h)
  })
  block(k, [9, 9.851], [base, eaves], [0, 0.384], brick, 'flr')
  chimney(k, 9.425, -0.092, [eaves - 0.019, 7.396], brick, 2, 0.962)
  timberStair(k, w, base)
  drain(k, w - 0.103, base, 0.141)
}

export default {
  id: 'w429849582',
  name: 'Peterhouse Brewhouse music room',
  view: [112.252, 294.609, 123.681, 290.284, 2.745],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const north = mix(p[0], p[3], 0.204),
      south = mix(p[1], p[2], 0.204)
    const top = mid(north, p[3]),
      bottom = mid(south, p[2])
    const side = (a: Vec2, b: Vec2, draw: (w: number, y: number) => void) => {
      const y = k.scope === 'building' ? -0.18 : wallFooting(a, b, foundationLevel(site), -0.18)
      onSide(k, a, b, (w) => draw(w, y))
    }
    side(north, south, (w, y) => yard(k, w, y))
    side(south, p[2], (w, y) => gable(k, w, y, true))
    side(p[2], p[3], (w, y) => garden(k, w, y))
    side(p[3], north, (w, y) => gable(k, w, y, false))
    slope(k, [north, south], [bottom, top], eaves, ridge, tile)
    slope(k, [p[2], p[3]], [top, bottom], eaves, ridge, tile)
    for (const [a, b] of [
      [north, south],
      [p[2], p[3]],
    ])
      onSide(k, a, b, (w) => {
        block(k, [0, w], [eaves - 0.139, eaves], [-0.03, 0.232], trim, 'ftu')
        k.rod(0, eaves - 0.068, 0.236, w, eaves - 0.068, 0.236, 0.071, iron, 8)
        for (const x of bays(0, w, 17))
          bracket(k, x, 0.065, [eaves - 0.27, eaves - 0.139], [0.034, 0.204], dark)
      })
    k.rod(top[0], ridge, top[1], bottom[0], ridge, bottom[1], 0.067, tile, 8)
    return true
  },
} satisfies BuildingDetail
