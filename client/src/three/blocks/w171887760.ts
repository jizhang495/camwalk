import type { Kit } from '../kit'
import { coat, endWall, front, iron, placed, roof, stack, type Look, type Sash, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import { oldSlate } from '../regional/newmarketNorthParts'
import { hostel } from '../regional/newmarketNorthPlan'
import { boards } from '../regional/newmarketNorthParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Barnwell Hostel, 43 Newmarket Road: the old house of about 1907, Emmanuel College.
//
// Seen: its east side at the edge of https://www.geograph.org.uk/photo/732592 (2008) and
// https://www.geograph.org.uk/photo/5600194 (2017): brown gault in three storeys, white sashes with small panes
// under flat arches, brick courses between the floors, black pipes with swan necks and tall stacks. A block
// of notes from other pictures gives the shaped parapets, the Venetian windows and the stepped rear wing.
// Measured: eaves, ridge, stacks and the lower north end in the Environment Agency survey of 11 December 2019.
// Estimates: the street front, which trees hide in every picture found, the west side and the north end.
const brick: Look = { brick: coat('gault:#9b8465'), red: coat('gault:#ab9170'), stone: '#e4ddcb', frame: '#f1efe8' }
const W = 8.63,
  D = 18.4,
  main = 13.5,
  eaves = 8.95,
  ridge = 11.8
const pale = 'stone:#d5c9ae'
const sash = (x: number, low: number, top: number, w = 0.98, rise = 0.1): Sash => ({ x, w, low, top, cols: 3, rows: low < 8 ? 2 : 1, rise }) // prettier-ignore
const floors: Vec2[] = [[1, 2.75], [4.1, 5.8], [7, 8.45]] // prettier-ignore
const courses = (k: Kit, w: number) => {
  for (const y of [3.35, 6.35]) {
    k.box(w / 2, y, 0.02, w, 0.16, 0.08, brick.red.tint)
    k.box(w / 2, y + 0.1, 0.04, w, 0.06, 0.11, brick.red.tint)
  }
}
/** Three lights side by side with an arch over the middle one. */
function venetian(k: Kit, x: number, low: number) {
  const top = low + 1.75
  for (const s of [-1, 1]) {
    k.box(x + s * 0.5, low + 0.88, 0.03, 0.16, 1.76, 0.12, '#f1efe8')
    k.box(x + s * 1.02, low + 0.88, 0.03, 0.14, 1.76, 0.12, '#f1efe8')
    k.box(x + s * 0.76, top + 0.05, 0.05, 0.72, 0.14, 0.16, pale)
  }
  k.box(x, low - 0.06, 0.07, 2.35, 0.12, 0.22, pale)
  const n = 10
  for (let i = 0; i < n; i++) {
    const t = (Math.PI * (i + 0.5)) / n
    k.box(x + 0.54 * Math.cos(t), top + 0.54 * Math.sin(t), 0.03, 0.16, 0.19, 0.12, i % 2 ? pale : brick.red.tint, 0, 0, t) // prettier-ignore
  }
}

/** Gable with a shaped parapet: scrolls at the foot, a raised middle and a coping. */
function shaped(k: Kit, w: number, foot: number, top: number) {
  const m = w / 2
  const half: Vec2[] = [[m, foot - 0.1], [m, foot + 0.55], [m - 0.55, foot + 0.62], [m - 0.75, foot + 1.05], [m - 1.2, foot + 1.45], [1.45, top - 0.9], [1.3, top - 0.35], [0.75, top - 0.05], [0, top + 0.12]] // prettier-ignore
  const line = [...half.map(([x, y]): Vec2 => [m - x, y]), ...half.slice(0, -1).reverse().map(([x, y]): Vec2 => [m + x, y])] // prettier-ignore
  const c: Vec2 = [m, foot]
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    k.tri([c[0], c[1], 0.02], [b[0], b[1], 0.02], [a[0], a[1], 0.02], brick.brick.tint, [c, b, a])
    k.tri([c[0], c[1], -0.3], [a[0], a[1], -0.3], [b[0], b[1], -0.3], brick.brick.tint, [c, a, b])
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.02, -0.14, l + 0.06, 0.11, 0.42, pale, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])) // prettier-ignore
  }
  for (const s of [-1, 1]) k.cyl(m + s * (m - 0.42), foot + 0.86, -0.14, 0.24, 0.24, 0.4, pale, 14, Math.PI / 2)
}
/** Small gable over a third-floor window. */
function gablet(k: Kit, x: number) {
  const [w, h] = [1.9, 1.25],
    y = eaves - 0.15
  k.tri([x - w / 2, y, 0.03], [x + w / 2, y, 0.03], [x, y + h, 0.03], brick.brick.tint, [[-w / 2, 0], [w / 2, 0], [0, h]]) // prettier-ignore
  boards(k, [[x - w / 2, y], [x + w / 2, y], [x, y + h]], 0.12, 0.4, pale)
  for (const s of [-1, 1]) {
    const [a, b, c]: [number, number, number][] = [[x + (s * w) / 2, y, 0.02], [x, y + h, 0.02], [x, y + h, -1.95]] // prettier-ignore
    k.tri(a, s > 0 ? c : b, s > 0 ? b : c, '#5d5c5e')
  }
}

function sides(k: Kit) {
  // East side with the main door under two Venetian windows.
  const xs = [1.7, 4.1, 9.3, 11.9],
    door = 6.7
  front(k, [W, 0], [W, main], eaves, brick, {
    sashes: [
      ...xs.flatMap((x) => floors.map(([a, b]) => sash(x, a, b))),
      { ...sash(door, 7, 8.4, 0.9), rise: 0.09 },
      ...[-0.76, 0, 0.76].map((s) => ({ x: door + s, w: s ? 0.42 : 0.84, low: 4.1, top: 5.85, cols: s ? 1 : 2, rows: 2, head: 'none' as const, sill: false as const })), // prettier-ignore
    ],
    doors: [{ x: door, w: 1.2, foot: 0.3, top: 2.75, rise: 0.3, deep: 0.3 }],
    more: (w) => {
      courses(k, w)
      venetian(k, door, 4.1)
      k.box(door, 1.45, -0.26, 1.2, 2.4, 0.06, '#2f3f38')
      k.box(door, 2.45, -0.22, 1.1, 0.07, 0.06, '#f1efe8')
      for (const s of [-1, 1]) {
        k.box(door + s * 0.78, 1.4, 0.05, 0.26, 2.5, 0.16, pale)
        for (const y of [0.95, 1.85]) k.box(door + s * 0.27, y, -0.22, 0.38, 0.66, 0.03, '#273630')
      }
      k.box(door, 2.95, 0.16, 2, 0.16, 0.42, pale)
      for (const [i, y] of [0.22, 0.07].entries()) k.box(door, y, 0.3 + i * 0.28, 1.7 + i * 0.3, 0.16, 0.6, 'stone:#aba394')
      for (const x of [2.95, 10.6]) {
        downpipe(k, x, 8.5, 0, iron)
        k.box(x, 8.55, 0.1, 0.24, 0.24, 0.2, iron)
      }
    },
  })
  // West side with small gables over three of the upper windows.
  const ws = [1.9, 5, 8.2, 11.4]
  front(k, [0, main], [0, 0], eaves, brick, {
    sashes: ws.flatMap((x) => floors.map(([a, b]) => sash(x, a, b))),
    more: (w) => {
      courses(k, w)
      for (const x of ws.slice(0, 3)) gablet(k, x)
      for (const x of [3.4, 9.8]) downpipe(k, x, 8.5, 0, iron)
    },
  })
}

function ends(k: Kit) {
  // Street front: two sashes beside a broad stack.
  front(k, [0, 0], [W, 0], eaves, brick, {
    sashes: [1.7, W - 1.7].flatMap((x) => floors.map(([a, b]) => sash(x, a, b, 1.1))),
    more: (w) => {
      courses(k, w)
      k.box(w / 2, 4.4, 0.12, 1.7, 10, 0.24, brick.brick.tint)
      for (const y of [3.4, 6.4]) k.box(w / 2, y, 0.14, 1.78, 0.2, 0.28, pale)
      shaped(k, w, eaves, 11.9)
    },
  })
  // Lower wing at the north end with stepped gables.
  const line: Vec2[] = [[main, 7.4], [main + 2.4, 8.3], [D, 7.0]] // prettier-ignore
  endWall(k, W, 1, line, brick, -0.6, [sash(2.3, 1, 2.7), sash(2.3, 4.1, 5.7)])
  endWall(k, 0, -1, line, brick, -0.6, [sash(2.6, 1, 2.7), sash(2.6, 4.1, 5.7)])
  front(k, [W, D], [0, D], 7, brick, { sashes: [1.7, 4.3, 6.9].flatMap((x) => [sash(x, 4.1, 5.7), sash(x, 1, 2.7)]) })
  roof(k, { u: [0, W], v: [main, D], along: 'u', eaves: [7.4, 7], ridge: 8.3, at: main + 2.4, ends: ['plain', 'plain'], over: [0, 0.2], cover: oldSlate, board: '#e4ddcb', gutter: '#24282a' }) // prettier-ignore
  for (const u of [0.13, W - 0.13])
    for (let i = 0; i < 5; i++) {
      const v = main + 0.35 + i * 0.95,
        y = 8.75 - Math.abs(i - 2) * 0.36
      k.box(u, y - 0.4, -v, 0.3, 0.9, 0.97, brick.brick.tint)
      k.box(u, y + 0.08, -v, 0.38, 0.09, 1.03, pale)
    }
  // Dutch gable at the north end of the main range.
  front(k, [W, main], [0, main], eaves, brick, { base: 6.9, sashes: [{ ...sash(W / 2, 9.1, 10.3, 0.9) }].slice(1), more: (w) => shaped(k, w, eaves, 11.9) }) // prettier-ignore
}

export default {
  id: hostel.id,
  name: 'Barnwell Hostel, 43 Newmarket Road',
  view: [1176, -485.6, 1168, -496.5, 4.8],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    placed(k, hostel, () => {
      sides(k)
      ends(k)
      roof(k, { u: [0, W], v: [0.3, main - 0.3], along: 'v', eaves, ridge, ends: ['plain', 'plain'], over: 0.22, cover: oldSlate, board: '#e4ddcb', gutter: '#24282a' }) // prettier-ignore
      stack(k, { u: [W / 2 - 0.85, W / 2 + 0.85], v: [-0.23, 0.6], foot: 9, top: 13.1, brick: brick.brick, flare: 0.16, pots: 4, high: 0.5 }) // prettier-ignore
      stack(k, { u: [2.2, 3.9], v: [11.3, 12.2], foot: 9.5, top: 13, brick: brick.brick, flare: 0.16, pots: 4, high: 0.5 }) // prettier-ignore
      stack(k, { u: [W - 0.95, W - 0.15], v: [7.6, 9], foot: 8.8, top: 13, brick: brick.brick, flare: 0.16, pots: 3, high: 0.5 }) // prettier-ignore
    })
    return true
  },
} satisfies BuildingDetail
