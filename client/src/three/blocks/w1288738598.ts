import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  board,
  flags,
  iron,
  post,
  rainpipe,
  recess,
  scroll,
  sashIn,
  shell,
  streetWindow,
  terraceShell,
  white,
} from '../regional/johnsRow'
import { stack } from '../regional/magdaleneStreet'
import { rect } from '../regional/magdaleneRiver'
import { pierced } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// 12 St John's Street, the tallest house of the row: a Venetian front of the
// later nineteenth century in grey gault with orange terracotta, buff stone,
// painted tiles and heads in the round-headed tympana.
// https://historicengland.org.uk/listing/the-list/list-entry/1126083
// https://commons.wikimedia.org/wiki/File:13,_St_John%27s_Street.jpg (Magnus Manske, not dated. It shows No. 12.)
// https://commons.wikimedia.org/wiki/File:12,_St_John%27s_Street.jpg (same photographer, its left half in close view)
const brick = 'stock:#dad6ca',
  clay = 'stone:#f4d5ae',
  clayPale = 'stone:#fae5c8',
  buff = 'stone:#e8dfc6',
  weathered = 'stone:#b8a586',
  capital = 'stone:#8d7e69',
  cream = 'enamel:#ece4d0'
const sides = [-1, 1]

/** Terracotta pilaster with one or two strips of painted tiles. */
function pilaster(k: Kit, x: number, low: number, high: number, w: number, strips: number) {
  const y = (low + high) / 2,
    h = high - low
  k.box(x, y, 0.05, w, h, 0.18, clay)
  k.box(x, low + 0.1, 0.07, w + 0.06, 0.2, 0.22, clay)
  k.box(x, low + 0.23, 0.06, w + 0.03, 0.05, 0.2, clayPale)
  // Carved capital.
  k.box(x, high - 0.16, 0.08, w + 0.05, 0.2, 0.2, capital)
  k.box(x, high - 0.03, 0.1, w + 0.14, 0.07, 0.26, capital)
  for (const s of sides) k.cyl(x + (s * w) / 2, high - 0.11, 0.17, 0.05, 0.05, 0.07, capital, 8, Math.PI / 2)
  for (let j = 0; j < strips; j++) {
    const c = x + (strips > 1 ? (j - 0.5) * w * 0.48 : 0),
      [b, t] = [low + 0.36, high - 0.36],
      wide = strips > 1 ? 0.075 : 0.085,
      n = Math.round((t - b) / 0.13)
    k.box(c, (b + t) / 2, 0.143, wide + 0.02, t - b, 0.012, '#4a3a33')
    for (let i = 0; i < n; i++)
      k.box(
        c,
        b + ((i + 0.5) * (t - b)) / n,
        0.151,
        wide * 0.62,
        wide * 0.62,
        0.008,
        i % 2 ? '#c9c3b2' : '#7389ab',
        0,
        0,
        Math.PI / 4
      )
  }
}

/** A round-headed tympanum: moulded arch, fan and a head in a roundel. */
function tympanum(k: Kit, x: number, y: number, r: number) {
  const n = 12
  const ring = (a: number, b: number, z: number, tint: string) => {
    for (let i = 0; i < n; i++) {
      const [s, t] = [i, i + 1].map((j) => (j / n) * Math.PI)
      const q = (m: number, u: number, d = z): [number, number, number] => [
        x + m * Math.cos(u),
        y + m * Math.sin(u),
        d,
      ]
      k.tri(q(b, s), q(b, t), q(a, t), tint)
      k.tri(q(b, s), q(a, t), q(a, s), tint)
      // Outer edge, seen from below and from the side.
      k.tri(q(b, t), q(b, s), q(b, s, 0), tint)
      k.tri(q(b, t), q(b, s, 0), q(b, t, 0), tint)
      // Inner edge.
      k.tri(q(a, s), q(a, t), q(a, t, 0), tint)
      k.tri(q(a, s), q(a, t, 0), q(a, s, 0), tint)
    }
  }
  ring(0, r * 0.72, 0.03, clayPale)
  ring(r * 0.72, r * 0.86, 0.085, clay)
  ring(r * 0.86, r, 0.12, clayPale)
  for (let i = 0; i < 17; i++) {
    const t = ((i + 0.5) / 17) * Math.PI
    k.box(x + r * 0.93 * Math.cos(t), y + r * 0.93 * Math.sin(t), 0.125, 0.045, 0.035, 0.02, clay, 0, 0, t)
  }
  for (let i = 0; i < 9; i++) {
    const t = ((i + 0.5) / 9) * Math.PI
    k.box(x + r * 0.52 * Math.cos(t), y + r * 0.52 * Math.sin(t), 0.04, r * 0.34, 0.03, 0.03, clay, 0, 0, t)
  }
  // The head.
  k.cyl(x, y + r * 0.3, 0.05, r * 0.24, r * 0.24, 0.05, clay, 14, Math.PI / 2)
  k.ball(x, y + r * 0.3, 0.09, 0.075, 0.1, 0.06, clayPale)
  k.ball(x, y + r * 0.37, 0.075, 0.09, 0.075, 0.05, clay)
  // Keystone.
  k.box(x, y + r * 0.98, 0.12, 0.13, 0.26, 0.2, clayPale)
  k.box(x, y + r + 0.12, 0.13, 0.18, 0.05, 0.24, clayPale)
}

const model: BuildingDetail = {
  id: 'w1288738598',
  name: '12 St John’s Street',
  view: [45.4, -459.6, 49.2, -456, 6],
  wall: brick,
  roof: 'slate:#8f959b',
  eaves: 14.2,
  roofRise: 2.2,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 6) return false
    const e = shell(k, site, 4),
      { a, b, w, foot, low } = e,
      head = 2.92,
      top = 4.02
    flags(k, a, b, 2.4)
    k.at(0, e.street, 0, 0, () => {
      terraceShell(k, site, e, {
        section: [
          [-0.42, 14.12],
          [4.3, 16.4],
          [8.7, 13.7],
        ],
        roof: 'slate:#8f959b',
        gable: brick,
        back: brick,
        left: p[3],
        right: p[0],
        yard: 5.2,
        rear: [11.8, 9.6],
      })
      const mid = w / 2,
        x3 = [1.06, mid, w - 1.06],
        x2 = [1.72, w - 1.72]
      along(k, a, b, () => {
        // Brick with real openings. The windows stand 18 cm back.
        pierced(
          k,
          rect(0, 3.7, w, 14.1) as Vec2[],
          [
            ...x3.map((x, i) => ({ x, sill: 4.15, w: i === 1 ? 1.98 : 1.04, h: 2.62 })),
            ...x3.map((x) => ({ x, sill: 8.02, w: 1.04, h: 1.76 })),
            ...x2.map((x) => ({ x, sill: 11.26, w: 0.96, h: 1.46 })),
          ],
          brick,
          0.18,
          clay
        )
        // First floor: tall sashes between tiled pilasters, two slim columns in the middle.
        for (const x of [x3[0], x3[2]]) sashWindow(k, x, 5.46, -0.17, 1.0, 2.6, 1, '#ece9df')
        sashWindow(k, mid, 5.46, -0.17, 0.9, 2.6, 1, '#ece9df')
        for (const s of sides) {
          k.box(mid + s * 0.51, 5.46, -0.08, 0.12, 2.6, 0.18, white)
          sashWindow(k, mid + s * 0.77, 5.46, -0.17, 0.4, 2.6, 1, '#ece9df')
          const c = mid + s * 0.52
          k.cyl(c, 5.42, 0.1, 0.045, 0.05, 1.96, cream, 10)
          k.cyl(c, 4.3, 0.1, 0.07, 0.1, 0.3, cream, 10)
          for (const y of [4.47, 5.0, 6.36]) k.cyl(c, y, 0.1, 0.07, 0.07, 0.05, cream, 10)
          k.cyl(c, 6.5, 0.1, 0.12, 0.06, 0.24, cream, 10)
          k.box(c, 6.66, 0.1, 0.24, 0.08, 0.24, cream)
        }
        for (const x of [0.27, 1.79, w - 1.79, w - 0.27]) pilaster(k, x, 4.02, 6.78, 0.34, 2)
        // Entablature: dark carved frieze, dentils and a deep shelf.
        k.box(mid, 6.86, 0.09, w, 0.16, 0.2, weathered)
        k.box(mid, 7.05, 0.07, w, 0.22, 0.16, capital)
        for (let s = 0.12; s < w; s += 0.2) k.box(s, 7.05, 0.155, 0.1, 0.12, 0.02, weathered)
        k.box(mid, 7.2, 0.12, w, 0.08, 0.26, weathered)
        for (let s = 0.08; s < w; s += 0.14) k.box(s, 7.28, 0.18, 0.07, 0.08, 0.14, weathered)
        k.box(mid, 7.36, 0.17, w, 0.08, 0.36, weathered)
        k.box(mid, 7.43, 0.2, w, 0.06, 0.44, weathered)
        // Second floor: sills on paired brackets, pilasters with red and white tiles.
        for (const x of x3) {
          k.box(x, 7.92, 0.13, 1.62, 0.12, 0.3, weathered)
          k.box(x, 7.99, 0.15, 1.7, 0.05, 0.36, weathered)
          for (const s of sides) {
            k.box(x + s * 0.62, 7.76, 0.11, 0.3, 0.22, 0.2, weathered)
            for (let i = 0; i < 4; i++)
              k.box(x + s * 0.62 + (i - 1.5) * 0.072, 7.7, 0.2, 0.045, 0.16, 0.06, clay)
          }
          sashWindow(k, x, 8.9, -0.17, 1.0, 1.74, 1, '#ece9df')
          for (const s of sides) {
            const c = x + s * 0.65
            k.box(c, 8.9, 0.05, 0.22, 1.76, 0.14, clay)
            k.box(c, 8.88, 0.122, 0.075, 1.44, 0.01, '#8b4a34')
            for (let i = 0; i < 14; i++) k.box(c, 8.22 + i * 0.1, 0.128, 0.045, 0.045, 0.008, '#e2d9c4')
            k.box(c, 9.83, 0.07, 0.28, 0.1, 0.2, clayPale)
          }
          k.box(x, 9.86, 0.06, 1.1, 0.16, 0.14, clay)
          k.box(x, 9.96, 0.09, 1.6, 0.05, 0.2, clayPale)
          tympanum(k, x, 9.98, 0.76)
        }
        // Heads between the arches, on small brackets.
        for (const x of [(x3[0] + mid) / 2, (x3[2] + mid) / 2]) {
          k.ball(x, 10.62, 0.08, 0.13, 0.17, 0.1, clay)
          k.ball(x, 10.57, 0.13, 0.08, 0.115, 0.08, clayPale)
          k.box(x, 10.38, 0.07, 0.2, 0.1, 0.12, clay)
          k.box(x, 10.29, 0.05, 0.12, 0.1, 0.08, clay)
        }
        // Third floor: two windows on heavy shelves.
        for (const x of x2) {
          k.box(x, 11.08, 0.13, 1.76, 0.12, 0.28, weathered)
          k.box(x, 11.17, 0.17, 1.86, 0.07, 0.38, weathered)
          for (const s of sides) k.box(x + s * 0.72, 10.93, 0.1, 0.2, 0.18, 0.18, weathered)
          sashWindow(k, x, 11.99, -0.17, 0.92, 1.44, 1, '#ece9df')
          for (const s of sides) {
            k.box(x + s * 0.59, 11.99, 0.03, 0.22, 1.52, 0.1, clay)
            k.box(x + s * 0.59, 12.0, 0.085, 0.05, 1.2, 0.012, clayPale)
            k.box(x + s * 0.64, 12.79, 0.05, 0.3, 0.12, 0.14, clayPale)
          }
          k.box(x, 12.85, 0.04, 1.4, 0.24, 0.12, clay)
        }
        // Buff quoins with scalloped inner ends.
        for (const s of sides)
          for (let i = 0; i < 9; i++) {
            const wide = i % 2 ? 0.2 : 0.32,
              y = 11.3 + i * 0.21
            k.box(s < 0 ? wide / 2 : w - wide / 2, y, 0.015, wide, 0.2, 0.05, buff)
            if (i % 2 === 0) k.cyl(s < 0 ? wide : w - wide, y, 0.015, 0.075, 0.075, 0.05, buff, 10, Math.PI / 2)
          }
        // Eaves: carved band, twelve brackets, boards and the gutter.
        k.box(mid, 13.2, 0.05, w, 0.1, 0.12, clayPale)
        k.box(mid, 13.34, 0.06, w, 0.18, 0.14, clay)
        for (let s = 0.07; s < w; s += 0.13) k.box(s, 13.31, 0.14, 0.06, 0.1, 0.03, clayPale)
        for (let i = 0; i < 12; i++) {
          const x = 0.25 + (i * (w - 0.5)) / 11
          k.box(x, 13.62, 0.2, 0.17, 0.12, 0.3, clayPale)
          k.box(x, 13.51, 0.14, 0.15, 0.14, 0.18, clay)
        }
        k.box(mid, 13.6, 0.03, w, 0.36, 0.08, clay)
        k.box(mid, 13.75, 0.2, w, 0.12, 0.42, clay)
        k.box(mid, 13.88, 0.24, w, 0.14, 0.52, weathered)
        k.box(mid, 14.03, 0.4, w, 0.14, 0.2, iron)
        k.box(mid, 13.98, 0.1, w, 0.08, 0.4, weathered)

        // Shopfront: big scrolls, a red-brown board without a name and tall lights.
        for (const x of [0.19, w - 0.19]) {
          post(k, x, 0.38, low, foot(x), head, cream)
          // The dark strip of flower tiles.
          k.box(x, 1.7, 0.112, 0.1, 1.9, 0.012, '#3a302c')
          for (let i = 0; i < 14; i++) {
            k.box(
              x,
              0.84 + i * 0.132,
              0.12,
              0.05,
              0.05,
              0.008,
              i % 2 ? '#d9cfb8' : '#a9563c',
              0,
              0,
              Math.PI / 4
            )
          }
          k.box(x, 3.0, 0.09, 0.36, 0.16, 0.2, cream)
          k.box(x, 3.5, 0.06, 0.38, 1.1, 0.16, cream)
          scroll(k, x, 4.12, 1.06, 0.3, 0.42, cream)
          k.box(x, 4.2, 0.22, 0.42, 0.2, 0.46, cream)
          k.box(x, 4.32, 0.22, 0.34, 0.1, 0.36, cream)
        }
        const g = foot(3)
        k.box(0.98, g + 0.06, 0.12, 1.2, 0.14, 0.4, 'brick:#a65a48')
        recess(k, 0.96, 1.16, { low, ground: g + 0.12, head, paint: white, leaves: 2, deep: 0.2 })
        k.box(0.96, g + 2.33, -0.06, 1.0, 0.08, 0.16, white)
        k.cyl(0.96, g + 2.38, -0.02, 0.13, 0.13, 0.08, white, 12, Math.PI / 2)
        streetWindow(k, (1.54 + w - 0.38) / 2, w - 0.38 - 1.54, 2, {
          low,
          ground: g,
          sill: g + 0.72,
          head,
          paint: white,
          inside: 'dining',
          round: true,
        })
        // Black iron scrollwork before the stall riser.
        for (let i = 0; i < 9; i++) {
          const x = 1.82 + i * 0.4
          k.cyl(x, g + 0.4, 0.045, 0.13, 0.13, 0.02, iron, 14, Math.PI / 2)
          k.cyl(x, g + 0.4, 0.052, 0.1, 0.1, 0.02, white, 14, Math.PI / 2)
          k.box(x, g + 0.4, 0.066, 0.02, 0.44, 0.02, iron)
        }
        for (const y of [g + 0.16, g + 0.62]) k.box((1.54 + w - 0.38) / 2, y, 0.05, w - 2, 0.025, 0.025, iron)
        board(k, 0.38, w - 0.38, head, 3.72, white, 'enamel:#5d3f38')
        for (let s = 0.5; s < w - 0.4; s += 0.19) k.box(s, 3.78, 0.16, 0.09, 0.12, 0.24, cream)
        k.box(mid, 3.89, 0.17, w - 0.76, 0.1, 0.36, cream)
        k.box(mid, 3.97, 0.2, w - 0.76, 0.07, 0.42, cream)
        rainpipe(k, 0.05, foot(0), 13.7, iron, 0.17)
        rainpipe(k, w - 0.05, 4.4, 13.7, iron, 0.17)
        // Stacks: a long one on the wall to No. 13, a tall slender one to No. 11.
        stack(k, 0.42, -4.4, 0.72, 2.9, 14.4, 18.3, 'stock:#cdc4b0', 1)
        for (let i = 0; i < 8; i++) k.cyl(0.42, 18.52, -3.2 - i * 0.34, 0.1, 0.12, 0.42, '#a08b70', 8)
      })
      // The wall over No. 11: stone corner, chimney breast and shafts.
      along(k, b, p[0], () => {
        for (let i = 0; i < 22; i++)
          k.box(i % 2 ? 0.14 : 0.23, 8.3 + i * 0.26, 0.012, i % 2 ? 0.28 : 0.46, 0.25, 0.05, buff)
        k.box(0.25, 14.05, 0.05, 0.6, 0.5, 0.14, buff)
        k.box(3.7, 11.8, 0.06, 1.5, 7.6, 0.3, brick)
        k.box(3.7, 15.75, 0.06, 1.2, 0.4, 0.34, brick)
        k.box(3.7, 17.4, -0.02, 0.62, 3.6, 0.62, brick)
        for (const [y, t] of [
          [18.0, 0.7],
          [18.85, 0.74],
          [19.15, 0.82],
        ])
          k.box(3.7, y, -0.02, t, 0.14, t, brick)
        k.cyl(3.7, 19.4, -0.02, 0.14, 0.18, 0.5, '#6d6558', 10)
        k.box(8.3, 12.6, 0.02, 2.4, 9.0, 0.44, brick)
        k.box(8.3, 13.2, 0.248, 2.38, 2.4, 0.02, 'stock:#efeade')
        k.box(8.3, 17.02, 0.02, 2.5, 0.2, 0.54, brick)
        for (let i = 0; i < 6; i++) k.cyl(7.35 + i * 0.38, 17.35, 0.02, 0.1, 0.12, 0.46, '#a08b70', 8)
      })
      const [q, t] = [e.frame.map([4.1, 8.7]), e.frame.map([-0.63, 8.7])]
      along(k, q, t, (run) => sashIn(k, run * 0.5, 11.9, 0.95, 1.5, 2, 0.06))
    })
    return true
  },
}
export default model
