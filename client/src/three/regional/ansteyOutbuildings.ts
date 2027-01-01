import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { glazed, pitched, sheet, type P3 } from './placeParts'
import type { Range } from './places/plans/ansteyFarm'
import { annexe, cart, lodgeWing } from './places/plans/ansteyHall'
import { gault, rail, range, slate } from './ansteyRectory'

export const red = 'brick:#dc9377'
export const stone = 'honedStone:#d6c4a5'
const clay = 'agedClay:#746454'
const joinery = { lights: 2, frame: '#d5ceb9', glass: 'glass:#596566', sill: stone, transom: 0.54 }

export function masonry(k: Kit, [l, r, b, f]: Range, top: number, finish: string, bottom = -0.354) {
  k.box((l + r) / 2, (top + bottom) / 2, (b + f) / 2, r - l, top - bottom, f - b, finish)
}

// The lodge, cartshed and stable arches all have a clipped gable.
// Hip depth is a fraction of the run, 1 for a full return.
export function roof(
  k: Kit,
  [l, r, b, f]: Range,
  low: number,
  high: number,
  wall: string,
  hip = 1,
  finish = clay,
  across = f - b > r - l
) {
  const w = (across ? f - b : r - l) / 2 + 0.113,
    d = (across ? r - l : f - b) / 2 + 0.132
  k.at((l + r) / 2, 0, (b + f) / 2, across ? Math.PI / 2 : 0, () => {
    if (hip === 1) {
      const width = w - 0.113,
        depth = d - 0.132,
        h = Math.min(depth, width * 0.934)
      pitched(k, {
        w: width,
        d: depth,
        eaves: low,
        ridge: high,
        wall,
        finish,
        hips: [h, h],
        trim: rail,
        over: 0.116,
      })
      return
    }
    const run = Math.min(hip * d, w * 0.934),
      rise = ((high - low) * run) / d
    for (const s of [-1, 1]) {
      const x = s * w,
        end = s * (w - run),
        z = s * d
      const a: P3 = [x, low, z],
        b: P3 = [x, low, -z],
        c: P3 = [end, high, 0]
      const left: P3 = [x, high - rise, s * run],
        right: P3 = [x, high - rise, -s * run]
      const front: P3[] = [[-x, low, z], a]
      front.push(left)
      front.push(c, [-end, high, 0])
      front.push([-x, high - rise, s * run])
      sheet(k, front, finish)
      sheet(k, [a, b, right, left], wall)
      sheet(k, [left, right, c], finish)
      for (const p of [left, right]) k.rod(...p, ...c, 0.056, '#67554a', 5)
      k.box(0, low - 0.063, z, 2 * w, 0.143, 0.112, rail)
    }
    k.box(0, high, 0, 2 * (w - run) + 0.078, 0.086, 0.156, '#7d6d5c')
  })
}

// Segment of dressed brick or stone. Alternate bands are picked out
// individually around the two lodge arches and the small roundel.
export function voussoirs(
  k: Kit,
  x: number,
  y: number,
  r: number,
  t: number,
  z: number,
  sweep: number,
  finish: string,
  band?: string
) {
  const count = Math.ceil(sweep * 6)
  const first = (Math.PI - sweep) / 2
  const p = (i: number, R: number): P3 => [
    x + R * Math.cos(first + (i * sweep) / count),
    y + R * Math.sin(first + (i * sweep) / count),
    z,
  ]
  for (let i = 0; i < count; i++) {
    const a = i + 0.013,
      b = i + 0.987
    sheet(k, [p(a, r), p(a, r + t), p(b, r + t), p(b, r)], band && i % 3 === 1 ? band : finish)
  }
}

export function sideWing(k: Kit) {
  const { end, link, low, passage } = annexe
  masonry(k, end, 5.261, red)
  roof(k, end, 5.261, 8.201, red, 1, slate)
  for (const block of [link, low, passage]) {
    const h = block === link ? 4.307 : 3.912
    masonry(k, block, h, block === link ? red : gault)
    masonry(k, block, h + 0.117, rail, h)
  }
  k.at(0, 0, end[3], 0, () => {
    for (const x of [-11.337, -8.572, -6.108])
      for (const y of [0.61, 3.113]) glazed(k, x, y, 1.039, 1.582, joinery)
    k.box(-9.17, 2.727, 0.042, 7.89, 0.064, 0.089, stone)
  })
  k.at(0, 0, low[3], 0, () => {
    for (const x of [-23.972, -21.893, -19.815, -17.733]) glazed(k, x, 0.828, 1.182, 1.863, joinery)
  })
  k.at(0, 0, low[2], Math.PI, () => {
    for (const x of [17.939, 20.081, 22.282, 24.16]) glazed(k, x, 0.847, 1.105, 1.724, joinery)
  })
}

export function lowWing(k: Kit) {
  const { north, south } = lodgeWing
  range(k, north, 2.766, 4.412, red, slate)
  range(k, south, 2.631, 4.544, gault, clay)
  k.at(0, 0, north[3], 0, () => {
    k.cyl(-3.84, 1.341, 0.114, 0.056, 0.052, 2.724, '#9f8b72', 7)
    for (const x of [-8.844, -5.799]) {
      glazed(k, x, 0.711, 1.313, 1.617, joinery)
      k.box(x, 2.385, 0.072, 1.56, 0.123, 0.144, stone)
    }
  })
  for (const [l, r] of [
    [-9.77, -8.114],
    [-7.81, -6.186],
  ]) {
    k.box((l + r) / 2, 3.254, -1.713, r - l, 0.684, 0.874, rail)
    k.at((l + r) / 2, 0, -1.269, 0, () => glazed(k, 0, 2.984, r - l - 0.154, 0.512, { ...joinery, transom: 0 }))
  }
}

export function cartshed(k: Kit) {
  const [l, r, b, f] = cart,
    x = (l + r) / 2
  masonry(k, cart, 3.379, red)
  roof(k, cart, 3.379, 6.039, red, 0.498)
  roof(k, [x - 2.324, x + 2.324, b - 0.02, f + 0.021], 3.371, 6.578, red, 0.347)
  for (const [z, s] of [
    [f, 1],
    [b, -1],
  ]) {
    k.at(x, 0, z, s === 1 ? 0 : Math.PI, () => {
      panel(k, 0, 4.885, 0.147, 0.569, 0.552, '#35312d')
      voussoirs(k, 0, 4.885, 0.386, 0.108, 0.159, Math.PI * 2, stone)
      if (s > 0) return
      for (let i = -3; i <= 3; i++) {
        const centre = (i * (r - l)) / 7
        const wood = 'weatheredOak:#6b6354'
        k.box(centre, 1.456, 0.034, 2.846, 3.013, 0.068, wood)
        for (let j = -8; j <= 8; j++) panel(k, centre + j * 0.158, 1.487, 0.074, 0.014, 2.922, '#383630')
        k.box(centre, 3.037, 0.039, 3.052, 0.144, 0.083, stone)
        k.box(centre, 1.069, 0.089, 0.273, 0.057, 0.067, rail)
      }
    })
  }
}
