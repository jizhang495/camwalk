import { convexSlab } from '../regional/newmarketNorthModern'
import type { Kit } from '../kit'
import { coat, endWall, front, placed, roof, sectionRoof, type Look, type Sash, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import { canopy, canopyPosts, society } from '../regional/newmarketNorthPlan'
import type { BuildingDetail } from './types'

// The offices of the Cambridge Building Society, 51 Newmarket Road.
//
// Seen: https://www.geograph.org.uk/photo/732592 (2008), https://www.geograph.org.uk/photo/5600194 (2017),
// https://www.geograph.org.uk/photo/5630939 (2017) and https://www.geograph.org.uk/photo/5941892 (2018): three bays
// divided by dark pipes which end in raking props, square white windows in fours, a strip of windows
// under wide eaves, dark glass between white mullions below a flat canopy, and the coloured sign.
// Measured: the line of the front, the canopy, eaves and ridge in the Environment Agency survey of
// 11 December 2019. The canopy runs obliquely and is deeper at the east end.
// Estimates: the rear and the west end, and whatever changed after 2018.
const buff: Look = { brick: coat('gault:#ad8f66'), red: coat('gault:#a5875f'), stone: '#e9e7e0', frame: '#f1f0ec' } // prettier-ignore
const W = 26.4,
  D = 18.9,
  strip = 9.35,
  eaves = 10.9,
  ridge = 14.9,
  mid = 9.6,
  steel = '#4c5257',
  glass = 'glass:#26313a',
  white = '#f0efeb'
const slate = coat('slate:#55555a')
const square = (x: number, low: number, top: number): Sash => ({
  x,
  w: 1.16,
  low,
  top,
  head: 'none',
  deep: 0.13,
})
const bays: Vec2[] = [[0, 8.75], [8.75, 17.6], [17.6, W]] // prettier-ignore
const fours = ([a, b]: Vec2, low: number, top: number) => [0.14, 0.38, 0.62, 0.86].map((t) => square(a + (b - a) * (0.03 + t * 0.94), low, top)) // prettier-ignore

/** Strip of windows under the eaves: glass, thin white posts and a sill. */
function clerestory(k: Kit, w: number, panes: number, low = strip, high = eaves + 0.02) {
  k.box(w / 2, (low + high) / 2, -0.12, w - 0.05, high - low, 0.1, glass)
  k.box(w / 2, low + 0.02, 0.03, w + 0.06, 0.1, 0.3, white)
  k.box(w / 2, high - 0.05, -0.03, w, 0.1, 0.12, steel)
  for (let i = 0; i <= panes; i++) k.box((i / panes) * w, (low + high) / 2, -0.04, i % 4 ? 0.06 : 0.11, high - low, 0.1, white) // prettier-ignore
}

function face(k: Kit) {
  const back = 2.9,
    inner = 17.5,
    head = 3.3
  // The wall in one piece above, and open below behind the canopy.
  front(k, [0, 0], [9.3, 0], strip, buff, { sashes: [...fours(bays[0], 1.05, 2.8), ...fours(bays[0], 5.05, 6.9)] }) // prettier-ignore
  front(k, [9.3, 0], [W, 0], strip, buff, {
    base: head,
    sashes: [...fours(bays[1], 5.05, 6.9), ...fours(bays[2], 5.05, 6.9)].map((s) => ({ ...s, x: s.x - 9.3 })),
  })
  k.at(0, 0, 0, 0, () => {
    clerestory(k, W, 34)
    // Dark glazing between white mullions.
    const n = 8,
      wide = inner - 9.35
    k.box(9.35 + wide / 2, head / 2, -0.12, wide, head, 0.06, glass)
    for (let i = 0; i <= n; i++) k.box(9.35 + (i / n) * wide, head / 2, -0.02, i % 6 ? 0.09 : 0.26, head + 0.1, 0.22, white) // prettier-ignore
    k.box(9.35 + wide / 2, 0.06, -0.02, wide, 0.26, 0.2, '#6f7476')
    k.box(9.35 + wide / 2, 2.55, -0.07, wide, 0.05, 0.08, '#30383d')
    // Recessed entrance with two glazed leaves.
    k.box(inner + 0.05, head / 2, -back / 2, 0.12, head, back, glass)
    for (const z of [0.05, 0.36, 0.68, 1]) k.box(inner + 0.12, head / 2, -back * z, 0.05, head, 0.08, white)
    k.at(inner, 0, -back, 0, () => {
      const w = W - inner
      front(k, [0, 0], [w, 0], head, buff, { doors: [{ x: 4.1, w: 4.2, foot: 0.05, top: 2.7, deep: 0.12 }] })
      k.box(4.1, 1.4, -0.1, 4.2, 2.7, 0.05, glass)
      for (const x of [2.03, 3.1, 4.1, 5.1, 6.17])
        k.box(x, 1.4, -0.05, x === 4.1 ? 0.14 : 0.1, 2.7, 0.08, white)
      for (const y of [0.12, 2.2, 2.72]) k.box(4.1, y, -0.05, 4.2, 0.09, 0.08, white)
      for (const s of [-1, 1]) k.box(4.1 + s * 0.17, 1.15, 0.03, 0.035, 0.9, 0.05, 'metal:#b9bcbd')
      k.box(7.55, 1.75, 0.03, 1.1, 0.5, 0.05, '#eceae4')
      k.box(7.2, 1.77, 0.06, 0.26, 0.26, 0.01, '#d2417e')
      for (const y of [1.84, 1.7]) k.box(7.7, y, 0.06, 0.55, 0.06, 0.01, '#4a4d50')
    })
    k.box(W - 0.12, head / 2, -back / 2 - 0.1, 0.24, head + 0.1, back - 0.2, buff.brick.tint)
    // Walk under the canopy, and the ceiling over it.
    k.box((inner + W) / 2, head + 0.03, -back / 2, W - inner - 0.02, 0.06, back, '#dddbd4')
    k.box((inner + W) / 2, 0.0, -back / 2, W - inner - 0.3, 0.03, back, 'pavement:#bdb7aa')
    // Pipes between the bays, each ending in two raking props.
    for (const x of [bays[0][1], bays[1][1]]) {
      k.box(x, 6.45, 0.09, 0.16, 6.1, 0.14, steel)
      for (const s of [-1, 1]) k.rod(x, 9.35, 0.12, x + s * 0.62, 10.85, 0.78, 0.055, steel, 8)
      k.rod(x, 9.35, 0.12, x, 10.8, 0.8, 0.05, steel, 8)
    }
    k.box(bays[0][1], 1.7, 0.09, 0.14, 3.4, 0.14, steel)
    emblem(k)
    k.rod(W - 0.55, 4.2, 0.07, W - 0.55, 9.2, 0.07, 0.035, '#dfe0dd', 6)
  })
  // Canopy: a white slab with a rounded edge on thin posts.
  convexSlab(k, canopy, 3.28, 3.56, white)
  for (const [u, v] of canopyPosts) k.cyl(u, 1.65, -v, 0.09, 0.09, 3.35, '#d9dad7', 14)
}

/** Square of four colours with a white pinwheel, and the name beside it. */
function emblem(k: Kit) {
  const [x, y, s] = [19.35, 8, 0.62],
    c: [number, number, number] = [x, y, 0.09]
  const corners: Vec2[] = [[x - s, y + s], [x + s, y + s * 0.92], [x + s * 0.96, y - s], [x - s * 0.9, y - s * 0.94]] // prettier-ignore
  const tints = ['#d8327c', '#3f8fc9', '#8fb63b', '#e79a2d']
  corners.forEach((p, i) => {
    const q = corners[(i + 1) % 4],
      m: Vec2 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
      prev = corners[(i + 3) % 4],
      n: Vec2 = [(p[0] + prev[0]) / 2, (p[1] + prev[1]) / 2]
    k.tri([...p, 0.09], c, [...m, 0.09], tints[i])
    k.tri([...p, 0.09], [...n, 0.09], c, tints[i])
    k.rod(c[0], c[1], 0.095, m[0], m[1], 0.095, 0.022, '#f4f3ef', 4)
  })
  k.box(x, y, 0.045, s * 1.86, s * 1.86, 0.06, '#e8e7e2')
  const style = { font: 'Arial,Helvetica,sans-serif', weight: 700, border: false, pixelsPerMetre: 420 }
  k.sign(21.12, 8.36, 0.06, 1.15, 0.5, 'THE', 'transparent', '#f5f4f0', 0, { ...style, height: 0.86 })
  k.sign(22.35, 7.93, 0.06, 3.65, 0.5, 'CAMBRIDGE', 'transparent', '#f5f4f0', 0, { ...style, height: 0.86 })
  k.sign(21.75, 7.52, 0.06, 2.35, 0.3, 'Building Society', 'transparent', '#f5f4f0', 0, {
    ...style,
    height: 0.76,
  })
  k.rod(18.9, 8.95, 0.42, 24.2, 8.95, 0.42, 0.03, '#33383b', 6)
  for (let i = 0; i < 6; i++) k.rod(19.1 + i, 9.02, 0, 19.1 + i, 8.95, 0.42, 0.015, '#33383b', 4)
}

function body(k: Kit) {
  const line: Vec2[] = [[0, eaves], [mid, ridge], [D, eaves]] // prettier-ignore
  // Long roof of slates with wide eaves, dark boards and a flat soffit.
  sectionRoof(k, [-0.9, W + 0.7], [[-1.05, eaves + 0.06], [mid, ridge + 0.12], [D + 0.8, eaves + 0.06]], slate) // prettier-ignore
  for (const [v, out] of [
    [-1.05, 1],
    [D + 0.8, -1],
  ] as const) {
    k.box(W / 2 - 0.1, eaves - 0.03, -v, W + 1.6, 0.2, 0.09, steel)
    k.box(W / 2 - 0.1, eaves - 0.1, -v - out * 0.52, W + 1.6, 0.05, 1.05, '#6e7376')
  }
  for (const u of [-0.9, W + 0.7])
    for (const [a, b] of [
      [line[0], line[1]],
      [line[1], line[2]],
    ]) {
      const far = a[0] === 0 ? -1.05 : a[0],
        end = b[0] === D ? D + 0.8 : b[0],
        [dy, dv] = [b[1] - a[1], end - far]
      k.box(u, (a[1] + b[1]) / 2 + 0.02, -(far + end) / 2, 0.08, 0.26, Math.hypot(dy, dv), steel, Math.atan2(dy, dv)) // prettier-ignore
    }
  k.box(W / 2, ridge + 0.14, -mid, W + 1.6, 0.1, 0.24, '#4c4c50')
  endWall(k, 0, -1, line, buff, -0.6, [square(13.6, 5.05, 6.9), square(16.6, 5.05, 6.9), square(13.6, 1.05, 2.8), square(16.6, 1.05, 2.8)]) // prettier-ignore
  endWall(k, W, 1, line, buff, -0.6, [square(3.9, 1.05, 2.8), square(3.9, 5.05, 6.9), square(15.6, 5.05, 6.9), square(15.6, 1.05, 2.8)]) // prettier-ignore
  k.at(W, 0, 0, Math.PI / 2, () => {
    k.box(2, 1.2, 0.03, 1.05, 2.2, 0.08, white)
    k.at(0, 0, 0, 0, () => clerestory(k, 4.6, 5))
  })
  front(k, [W, D], [0, D], strip, buff, { sashes: [...bays].reverse().flatMap(([a, b]) => [...fours([W - b, W - a], 1.05, 2.8), ...fours([W - b, W - a], 5.05, 6.9)]) }) // prettier-ignore
  k.at(W, 0, -D, Math.PI, () => clerestory(k, W, 34))
  // Lower stair blocks at both ends, with a strip of windows round the corner.
  for (const [l, r, v0, v1] of [
    [-1.55, 0, 6.9, 14.5],
    [W, 27.75, 5, 14],
  ] as const) {
    const side = l < 0 ? -1 : 1,
      top = 8.9
    front(k, [l, v0], [r, v0], top, buff)
    front(k, [r, v1], [l, v1], top, buff)
    const run = v1 - v0
    if (side > 0) front(k, [r, v0], [r, v1], top, buff)
    else front(k, [l, v1], [l, v0], top, buff)
    k.at(l, 0, -v0, 0, () => clerestory(k, r - l, 2, top, 10.4))
    k.at(r, 0, -v1, Math.PI, () => clerestory(k, r - l, 2, top, 10.4))
    k.at(side > 0 ? r : l, 0, side > 0 ? -v0 : -v1, side * (Math.PI / 2), () =>
      clerestory(k, run, 6, top, 10.4)
    )
    roof(k, { u: [Math.min(l, r) - 0.02, Math.max(l, r) + 0.02], v: [v0, v1], along: 'u', eaves: 10.4, ridge: 12.2, ends: side > 0 ? ['plain', 'gable'] : ['gable', 'plain'], over: 0.6, verge: 0.5, cover: slate, board: steel, gutter: steel }) // prettier-ignore
    endWall(k, side > 0 ? r - 0.05 : l + 0.05, side, [[v0, 10.38], [(v0 + v1) / 2, 12.2], [v1, 10.38]], buff, 10.36) // prettier-ignore
  }
}

export default {
  id: society.id,
  name: 'Cambridge Building Society, 51 Newmarket Road',
  view: [1206.5, -483, 1203.6, -500.2, 5.4],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    placed(k, society, () => {
      face(k)
      body(k)
    })
    return true
  },
} satisfies BuildingDetail
