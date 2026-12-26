import type { Kit } from '../kit'
import { coat, deck, endWall, front, grade, placed, range, roof, stack, type Door, type Look, type Sash, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import { basket, hangingSign } from '../regional/mitreParts'
import { oldSlate, skirting } from '../regional/newmarketNorthParts'
import { pub } from '../regional/newmarketNorthPlan'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The Burleigh Arms, 9 to 11 Newmarket Road.
//
// Seen: https://www.geograph.org.uk/photo/8420152 (21 August 2026: cream front, dark blue hanging signs),
// https://www.geograph.org.uk/photo/5941936 (2018: the black name board, the grey flank with its windows,
// flower baskets and boards), https://www.geograph.org.uk/photo/5365025 (2017) and
// https://www.geograph.org.uk/photo/797176 (2007).
// Measured: parapets, slates, stacks and rear parts in the Environment Agency survey of 11 December 2019.
// Estimates: the rear, and the emblem on the hanging signs, which is left out.
const cream: Look = {
    brick: coat('render:#e8dfc6'),
    red: coat('render:#e8dfc6'),
    stone: '#8b8986',
    frame: '#9a9893',
  },
  grey: Look = {
    brick: coat('painted:#8d918c'),
    red: coat('painted:#858a85'),
    stone: '#7d817d',
    frame: '#d9d7cf',
  },
  rough: Look = { brick: coat('gault:#857a65'), red: coat('gault:#92866d'), stone: '#8d8471', frame: '#e9e6dc' }
const joinery = '#8b8986',
  plinth = '#33363a',
  navy = '#1f2b57',
  gold = '#d9ab45'
const split = 13.1,
  W = 19.28
/** Window with a grey surround. */
const light = (x: number, w: number, low: number, top: number): Sash => ({ x, w, low, top, head: 'none', deep: 0.09, frame: joinery }) // prettier-ignore
const trim = (k: Kit, { x, w, low, top }: Sash) => {
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 + 0.035), (low + top) / 2, 0.01, 0.07, top - low + 0.1, 0.05, joinery)
  k.box(x, top + 0.035, 0.012, w + 0.14, 0.07, 0.054, joinery)
}

function west(k: Kit, ground: (u: number) => number) {
  const doors: Door[] = [0.52, 5.1, 7.5].map((x) => ({ x, w: 0.86, foot: ground(x) + 0.12, top: 2.95, deep: 0.14 })) // prettier-ignore
  const lights = [
    ...[[1.68, 0.82], [3.3, 0.82], [9.35, 1], [11.3, 1.05]].map(([x, w]) => light(x, w, 1.15, 2.85)), // prettier-ignore
    ...[[1.2, 0.78], [2.95, 0.8], [4.75, 0.85], [7.6, 0.95], [11.9, 1.1]].map(([x, w]) => light(x, w, 3.9, 5.55)), // prettier-ignore
  ]
  front(k, [0, 0], [split, 0], 6.8, cream, {
    sashes: lights,
    doors,
    more: (w) => {
      for (const s of lights) trim(k, s)
      doors.forEach(({ x, w: wide, foot, top }, i) => {
        // Grey doors under a pane. The middle one was open in the photographs, so it is drawn darker.
        const tint = i === 2 ? '#4a4b4b' : '#85837f'
        k.box(x, (foot + 2.4) / 2, -0.12, wide - 0.08, 2.4 - foot, 0.05, tint)
        k.box(x, 2.68, -0.11, wide - 0.08, 0.44, 0.03, 'glass:#3a454e')
        k.box(x, 2.43, -0.08, wide, 0.07, 0.08, joinery)
        for (const s of [-1, 1]) {
          k.box(x + s * (wide / 2 + 0.02), (foot + top) / 2, 0, 0.09, top - foot, 0.08, joinery)
          for (const [a, b] of [[0.2, 0.95], [1.2, 2.05]]) k.box(x + s * 0.17, foot + (a + b) / 2, -0.09, 0.24, b - a, 0.02, i === 2 ? '#3f4040' : '#7b7975') // prettier-ignore
        }
        k.box(x, top + 0.03, 0.01, wide + 0.13, 0.08, 0.08, joinery)
        k.box(x, foot - 0.05, 0.06, wide + 0.06, 0.12, 0.3, 'stone:#a9a294')
      })
      skirting(k, 0, w, ground, 0.34, plinth, doors.map(({ x, w: d }): Vec2 => [x - d / 2, x + d / 2])) // prettier-ignore
      k.box(w / 2, 3.35, 0.012, w, 0.09, 0.06, '#ddd6c3')
      k.box(w / 2, 6.45, 0.03, w, 0.1, 0.1, '#c9c2af')
      k.box(w / 2, 6.8, -0.08, w + 0.02, 0.1, 0.38, '#ddd6c3')
      downpipe(k, 5.95, 6.4, ground(5.95), '#c9c3b2')
      k.box(5.95, 6.42, 0.1, 0.24, 0.24, 0.2, '#c9c3b2')
      hang(k, 0.12, 5.05)
      hang(k, 8.75, 5)
      for (const x of [2.5, 4.2, 6.3, 8.45, 10.35]) basket(k, x, 3.18, 0.4)
      // Menu frames, wall boards and lamps.
      k.box(6.75, 1.85, 0.05, 0.42, 0.5, 0.08, '#2b2c2d')
      k.box(6.75, 1.86, 0.095, 0.3, 0.36, 0.012, '#e9e5d8')
      for (const x of [2.5, 8.42]) {
        k.box(x, 2, 0.03, 0.3, 0.86, 0.04, '#1c1d1e')
        for (const y of [1.78, 1.95, 2.12]) k.box(x, y, 0.053, 0.19, 0.03, 0.006, gold)
      }
      for (const x of [3.9, 10.35]) k.box(x, 6.05, 0.08, 0.09, 0.12, 0.16, '#3a3b3c')
    },
  })
  roof(k, { u: [0, split], v: [0.28, 7.5], along: 'u', eaves: [6.42, 6.3], ridge: 8.35, at: 4, ends: ['plain', 'plain'], over: [0, 0.18], cover: oldSlate, gutter: '#24282a' }) // prettier-ignore
  k.box(split / 2, 8.38, -4, split, 0.09, 0.22, '#6d6257')
  endWall(k, 0, -1, [[0, 6.8], [0.7, 6.8], [4, 8.35], [7.5, 6.3]], rough, -0.6) // prettier-ignore
  front(k, [split, 7.5], [0, 7.5], 6.3, rough, { sashes: [4.4, 8.2, 11].map((x) => ({ x, w: 0.95, low: 4.3, top: 5.7, cols: 3, rows: 2 })) }) // prettier-ignore
  stack(k, { u: [2.2, 4.1], v: [3.1, 4.3], foot: 7, top: 9.9, brick: rough.brick, flare: 0.13, pots: 6, high: 0.62, tint: '#6f6a62' }) // prettier-ignore
  stack(k, { u: [7.5, 8.15], v: [3.5, 4.4], foot: 7.4, top: 9.7, brick: rough.brick, flare: 0.09, pots: 1, high: 0.45, tint: '#8f8375' }) // prettier-ignore
  // Kitchen and store round the small yard.
  front(k, [-1.1, 7.5], [0, 7.5], 3.75, rough)
  range(k, { u: [-1.1, 6.5], v: [7.5, 11.25], look: rough, eaves: 3.75, skip: ['front'], sashes: { back: [{ x: 2, w: 1.2, low: 1.2, top: 2.4 }, { x: 5.4, w: 1.2, low: 1.2, top: 2.4 }], right: [{ x: 2, w: 0.9, low: 1.2, top: 2.4 }] } }) // prettier-ignore
  range(k, { u: [9.9, split + 0.02], v: [7.5, 12.2], look: rough, eaves: 4.05, skip: ['front', 'right'], doors: { back: [{ x: 1.6, w: 1, foot: 0, top: 2.15, deep: 0.12 }] }, more: { back: () => k.box(1.6, 1.07, -0.1, 1, 2.14, 0.05, '#4d5654') }, sashes: { left: [{ x: 2.3, w: 1, low: 1.2, top: 2.4 }] } }) // prettier-ignore
}
/** Dark blue hanging sign with the name on both sides. */
function hang(k: Kit, x: number, y: number) {
  hangingSign(k, x, y, 0.95, 1.2, navy, '#161f40')
  for (const s of [-1, 1])
    for (const [dy, text, h] of [[0.12, 'BURLEIGH', 0.19], [-0.13, 'ARMS', 0.19]] as const)
      k.at(x + s * 0.03, y + dy, 0.26 + 0.475, (s * Math.PI) / 2, () => k.sign(0, 0, 0.003, 0.78, h, text, navy, gold, 0, { font: 'Georgia,serif', weight: 700, height: 0.7, border: false })) // prettier-ignore
}

/** Name board with hollow corners in a moulded frame. */
function board(k: Kit, x: number, y: number, w: number, h: number) {
  const r = 0.3,
    line: Vec2[] = []
  const hollow = (cx: number, cy: number, from: number) => {
    for (let i = 0; i <= 5; i++) {
      const t = from - (i / 5) * (Math.PI / 2)
      line.push([cx + r * Math.cos(t), cy + r * Math.sin(t)])
    }
  }
  const [a, b] = [w / 2, h / 2]
  hollow(-a, -b, Math.PI / 2)
  hollow(a, -b, Math.PI)
  hollow(a, b, -Math.PI / 2)
  hollow(-a, b, 0)
  k.at(x, y, 0, 0, () => {
    line.forEach((p, i) => {
      const q = line[(i + 1) % line.length]
      k.tri([0, 0, 0.05], [...p, 0.05], [...q, 0.05], '#151617')
      const l = Math.hypot(q[0] - p[0], q[1] - p[1])
      k.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0.04, l + 0.05, 0.1, 0.1, '#e4dccb', 0, 0, Math.atan2(q[1] - p[1], q[0] - p[0])) // prettier-ignore
    })
    const style = { font: '"Gill Sans","Gill Sans MT","Trebuchet MS",sans-serif', weight: 700, border: false }
    k.sign(-0.05, 0.6, 0.062, 0.95, 0.4, 'THE', '#151617', gold, 0, { ...style, height: 0.85 })
    k.sign(0, 0.05, 0.062, 3.05, 0.62, 'BURLEIGH', '#151617', gold, 0, {
      ...style,
      height: 0.9,
      tracking: 0.02,
    })
    k.sign(0, -0.56, 0.062, 1.7, 0.52, 'ARMS', '#151617', gold, 0, { ...style, height: 0.88 })
    k.rod(-1.3, b + 0.2, 0.26, 1.3, b + 0.2, 0.26, 0.045, '#1d1e1f', 6)
    for (const s of [-1, 0, 1]) k.rod(s, b + 0.22, 0, s, b + 0.2, 0.26, 0.016, '#1d1e1f', 4)
  })
}

function east(k: Kit, ground: (u: number) => number, side: (v: number) => number) {
  const top = 7.85,
    [f, r, b, l]: Vec2[] = [[split, 0], [W, 0], [18.38, 13.44], [split, 12.75]] // prettier-ignore
  const tall = (x: number, w: number, low: number, head: number): Sash => ({ x, w, low, top: head, rise: 0.09, deep: 0.1, frame: joinery }) // prettier-ignore
  const cap = (w: number, tint: string) => {
    k.box(w / 2, top, -0.08, w + 0.04, 0.12, 0.4, tint)
    k.box(w / 2, top - 0.42, 0.03, w, 0.09, 0.1, tint)
  }
  const lights = [tall(2, 1.12, 1.1, 3.2), tall(4.15, 1.12, 1.1, 3.2)]
  front(k, f, r, top, cream, {
    sashes: lights,
    more: (w) => {
      board(k, 3.1, 5.62, 3.7, 2.05)
      skirting(k, 0, w, (x) => ground(x + split), 0.34, plinth)
      cap(w, '#ddd6c3')
      k.box(w / 2, 4.05, 0.012, w, 0.08, 0.05, '#ddd6c3')
      for (const x of [0.75, 5.6]) k.box(x, 3.85, 0.09, 0.12, 0.14, 0.18, '#3a3b3c')
    },
  })
  // Grey flank to the beer garden and Burleigh House.
  const uppers = [1.55, 3.2, 6.1, 7.55].map((x) => tall(x, 1.02, 4.15, 6.05)),
    lowers = [4.35, 6.35, 7.8].map((x) => tall(x, 1.05, 1.15, 3.1))
  front(k, r, b, top, grey, {
    sashes: [...uppers, ...lowers],
    more: (w) => {
      cap(w, '#9da19c')
      skirting(k, 0, w, side, 0.3, plinth)
      k.box(1.75, 2, 0.03, 1.55, 1.25, 0.05, '#c9cbc6')
      k.box(1.75, 2, 0.045, 1.4, 1.1, 0.04, '#9aa09a')
      downpipe(k, 5.05, top - 0.5, side(5), '#3a3d3e')
      k.box(w / 2, 3.72, 0.012, w, 0.09, 0.05, '#9da19c')
    },
  })
  front(k, b, l, top - 0.4, rough, { sashes: [1.4, 3.8].flatMap((x) => [tall(x, 1, 4.2, 5.8), tall(x, 1, 1.2, 2.9)]) }) // prettier-ignore
  front(k, l, f, top, rough)
  deck(k, [[split + 0.05, 0.1], [W - 0.05, 0.1], [18.4, 13.35], [split + 0.05, 12.7]], 7.2, '#6a6c6b') // prettier-ignore
  roof(k, { u: [split + 0.35, 18.7], v: [0.5, 9.1], along: 'v', eaves: 7.22, ridge: 9.7, at: 14.9, ends: ['hip', 'hip'], hip: 3.6, over: 0.02, cover: oldSlate, gutter: false }) // prettier-ignore
  stack(k, { u: [split + 0.1, split + 1], v: [2.9, 5.6], foot: 7.3, top: 10.7, brick: rough.brick, flare: 0.15, pots: 8, high: 0.55, tint: '#9b8d7b' }) // prettier-ignore
}

export default {
  id: pub.id,
  name: 'The Burleigh Arms',
  view: [1040.2, -456.9, 1044.4, -465, 4],
  eaves: 6.8,
  roofRise: 1.6,
  aliases: ['9 to 11 Newmarket Road'],
  mass: (k, b) => {
    const g = grade(k, b, pub)
    placed(k, pub, () => {
      west(k, (u) => g(u, -0.25))
      east(
        k,
        (u) => g(u, -0.25),
        (x) => g(W + 0.3 - 0.067 * x, x)
      )
    })
    return true
  },
} satisfies BuildingDetail
