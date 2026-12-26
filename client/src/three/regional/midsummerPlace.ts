import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { boarding, dim, elevation, glaze, house, pipe, plainDoor, type Pane } from './parsonageParts' // prettier-ignore
import { coat, deck, onWall, panel, slope, type Look } from './causewayParts' // prettier-ignore

// Houses built at Midsummer Place under planning permission 14/0978/FUL of 2014. Nos. 3 and 4
// are a pair under curved metal roofs, No. 2 steps back in three storeys over the common.
const brick = coat('gault:#c1ab82'),
  look: Look = { brick, red: coat('gault:#b19b72'), stone: '#cfc9bc', frame: '#5b6166' },
  grey = '#565c61',
  timber = '#9f8768',
  zinc = coat('zinc:#7d868b')

/** Roof that bends along the front. Points are along the front and up. */
function bent(k: Kit, line: Vec2[], [v0, v1]: Vec2, over = 0.35) {
  for (let i = 1; i < line.length; i++) {
    const [[a, y], [b, Y]] = [line[i - 1], line[i]]
    slope(k, [[a, y, -v0 + over], [b, Y, -v0 + over], [b, Y, -v1 - over], [a, y, -v1 - over]], zinc) // prettier-ignore
    const [l, turn] = [Math.hypot(b - a, Y - y), Math.atan2(Y - y, b - a)]
    for (const z of [-v0 + over, -v1 - over]) k.box((a + b) / 2, (y + Y) / 2 - 0.09, z, l + 0.03, 0.2, 0.05, '#596167', 0, 0, turn) // prettier-ignore
    k.box((a + b) / 2, (y + Y) / 2 - 0.12, -v0 + over / 2, l, 0.03, over, '#c9c4b8', 0, 0, turn)
    // Standing seams run from front to back.
    k.box(a, y + 0.02, -(v0 + v1) / 2, 0.03, 0.05, v1 - v0 + 2 * over, '#6d767b')
  }
}

/** No. 4, or No. 3 with its plan turned round. Its low side is away from the party wall. */
export function pairHouse(k: Kit, w: number, turned: boolean) {
  const m = (u: number) => (turned ? w - u : u),
    deep = 8,
    low = 2.4,
    crown = turned ? 4.3 : 6.2
  const arc: Vec2[] = [low, low + 0.9, low + (crown - low) * 0.5, crown - 0.7, crown, (crown + w) / 2 + 0.2, w].map((u) => { // prettier-ignore
    const t = u < crown ? (crown - u) / (crown - low) : (u - crown) / (w - crown)
    return [u, 6.45 - (u < crown ? 2.25 : 0.95) * t * t]
  })
  const line = arc.map(([u, y]): Vec2 => [m(u), y])
  if (turned) line.reverse()
  const [a, b] = [line[0][0], line.at(-1)![0]]
  const at = (u: number) => m(u) - a
  elevation(k, [a, 0], [b, 0], line.map(([u, y]): Vec2 => [u - a, y - 0.08]), look, { // prettier-ignore
    base: -1,
    panes: [
      { x: at(5.9), w: 2.4, low: 0.85, top: 2.2, lights: [1, 1, 1], frame: grey, sill: '#bdb7aa' },
      { x: at(6), w: 2.2, low: 3.25, top: 5.05, lights: [1, 1, 1], frame: grey, sill: grey },
      { x: at(3.5), w: 0.8, low: 3.25, top: 4.3, frame: grey, sill: grey },
    ],
    doors: [{ x: at(3.5), w: 1.05, foot: 0.08, top: 2.25, deep: 0.35 }],
    more: () => {
      plainDoor(k, at(3.5), 1.05, 0.08, 2.25, '#4b5b57', { z: -0.29, frame: grey, boards: 5, pane: [0.2, 0.9] })
      // Boards between the upper windows.
      const [l, r] = [Math.min(at(4), at(4.8)), Math.max(at(4), at(4.8))]
      boarding(k, l + 0.02, r + 0.05, 3.25, 5.05, timber, 0.14, true)
      k.box(at(3.5), 2.42, 0.4, 1.5, 0.1, 0.85, grey)
      panel(k, 0, Math.abs(b - a), 2.78, 2.93, 0.012, { ...look.red, turn: Math.PI / 2 })
    },
  })
  elevation(k, [b, deep], [a, deep], line.map(([u, y]): Vec2 => [b - u, y - 0.08]).reverse(), look, { // prettier-ignore
    base: -1,
    panes: [
      { x: b - m(5.6), w: 3, low: 0.1, top: 2.3, lights: [1, 1, 1], frame: grey, sill: false },
      { x: b - m(5.8), w: 2, low: 3.3, top: 4.9, lights: [1, 1], frame: grey, sill: grey },
    ],
  })
  // Low side with the garage of the house.
  const [c, d] = turned ? [w - low, w] : [0, low]
  house(k, {
    u: [c, d],
    v: [0.6, deep],
    look,
    eaves: 2.75,
    base: -1,
    board: grey,
    doors: { front: [{ x: low / 2, w: 1.9, foot: 0, top: 2.3, deep: 0.12 }] },
    more: {
      front: () => {
        k.box(low / 2, 1.15, -0.1, 1.9, 2.3, 0.05, timber)
        for (let i = 1; i < 13; i++) k.box(low / 2 - 0.95 + i * 0.146, 1.15, -0.072, 0.014, 2.28, 0.01, dim(timber, 0.6)) // prettier-ignore
      },
    },
  })
  const side: [Vec2, Vec2] = turned ? [[w - low, 0], [w - low, deep]] : [[low, deep], [low, 0]] // prettier-ignore
  elevation(k, ...side, 4.15, look, { base: -1 })
  const party: [Vec2, Vec2] = turned ? [[0, deep], [0, 0]] : [[w, 0], [w, deep]] // prettier-ignore
  elevation(k, ...party, 5.45, look, { base: -1 })
  bent(k, line, [0, deep])
  // Gutter of lead between the two roofs.
  k.box(m(w), 5.5, -deep / 2, 0.34, 0.1, deep + 0.7, '#596167')
  for (const v of [2.4, 5.4]) {
    // Rooflights follow the bend, close to the crown.
    const u = m(crown - 1.1)
    k.box(u, 6.4, -v, 1, 0.09, 1.2, '#3b3f43', 0, 0, turned ? -0.3 : 0.3)
    k.box(u, 6.43, -v, 0.86, 0.07, 1.05, 'glass:#8297a1', 0, 0, turned ? -0.3 : 0.3)
  }
  onWall(k, [a, 0], [b, 0], (l) => pipe(k, turned ? l - 0.1 : 0.1, 4.1, 0, grey))
}

/** No. 2: a garden floor, a roof terrace before the first floor and a gabled room on top. */
export function steppedHouse(k: Kit) {
  const [w, deep] = [7.79, 12.4],
    pale: Look = { ...look, brick: coat('render:#cbc4b5') },
    one = 1.7,
    top = 3.3
  const doors = (x: number, wide: number, low: number, high: number, n: number): Pane => ({ x, w: wide, low, top: high, lights: Array(n).fill(1), frame: grey, sill: false, t: 0.075 }) // prettier-ignore
  elevation(k, [0, 0], [w, 0], 3.05, look, {
    base: -1,
    panes: [doors(2.35, 2.4, 0.06, 2.35, 4), doors(6.25, 1.9, 0.5, 2.35, 3)],
    more: (l) => {
      // Shallow bay with a pale fascia.
      k.box(6.25, 2.55, 0.2, 2.35, 0.36, 0.42, '#d9d4c8')
      k.box(6.25, 0.22, 0.2, 2.35, 0.5, 0.42, brick.tint)
      glaze(k, { x: 6.25, w: 2.25, low: 0.47, top: 2.37, lights: [1, 1, 1], frame: grey, sill: false }, 0.36)
      k.box(l / 2, 3.02, 0.02, l + 0.06, 0.14, 0.14, '#cfc9bc')
      // Rail of metal and glass round the terrace.
      for (let i = 0; i < 6; i++) k.box(0.7 + i * 1.28, 3.6, -0.1, 1.2, 0.85, 0.02, 'glass:#66777c')
      for (let i = 0; i <= 6; i++) k.box(0.06 + i * 1.28, 3.58, -0.1, 0.045, 1.05, 0.045, grey)
      k.box(l / 2, 4.12, -0.1, l, 0.045, 0.06, grey)
    },
  })
  deck(k, [[0, 0], [w, 0], [w, top], [0, top]], 3.06, '#b7b0a2') // prettier-ignore
  elevation(k, [0, one], [6, one], 5.4, look, {
    base: 2.8,
    panes: [doors(1.6, 1.5, 3.12, 5.05, 2), doors(4.85, 1.4, 3.12, 5.05, 2)],
    more: (l) => k.box(l / 2, 5.4, 0.02, l + 0.06, 0.14, 0.14, '#cfc9bc'),
  })
  elevation(k, [6, one], [6, top], 5.4, look, { base: 2.8 })
  elevation(k, [6, top], [w, top], 5.4, look, { base: 2.8, panes: [doors(0.9, 0.9, 3.7, 4.9, 1)] })
  deck(k, [[0, one], [6, one], [6, top], [0, top]], 5.42, '#8d8f8e') // prettier-ignore
  // Top room under a gable, and its lower side.
  house(k, {
    u: [0, 3.9],
    v: [top, 10],
    look: pale,
    eaves: 7.5,
    ridge: 8.9,
    along: 'v',
    ends: ['gable', 'gable'],
    over: 0.12,
    at: 1.9,
    cover: coat('slate:#5b6168'),
    board: '#d9d5ca',
    gutter: grey,
    base: 5.42,
    panes: {
      front: [doors(1.85, 2.2, 5.5, 7.05, 4)],
      back: [doors(1.95, 1.6, 6, 7.1, 2)],
    },
    more: {
      front: () => {
        k.box(1.85, 7.12, 0.03, 2.4, 0.12, 0.1, '#c5bfb2')
      },
    },
  })
  elevation(k, [3.9, top], [5.6, top], [[0, 6.7], [1.7, 5.95]], pale, { base: 5.42 }) // prettier-ignore
  elevation(k, [5.6, 10], [3.9, 10], [[0, 5.95], [1.7, 6.7]], pale, { base: 5.42 }) // prettier-ignore
  elevation(k, [5.6, top], [5.6, 10], 5.95, pale, { base: 5.42 })
  slope(k, [[3.9, 6.76, -top + 0.12], [5.75, 5.95, -top + 0.12], [5.75, 5.95, -10.1], [3.9, 6.76, -10.1]], zinc) // prettier-ignore
  deck(k, [[5.6, top], [w, top], [w, deep], [0, deep], [0, 10], [5.6, 10]], 5.42, '#8d8f8e') // prettier-ignore
  elevation(k, [w, 0], [w, deep], [[0, 3.05], [top, 3.05], [top + 0.01, 5.42], [deep, 5.42]], look, { // prettier-ignore
    base: -1,
    panes: [doors(8.5, 0.9, 3.5, 4.8, 1), doors(6, 1.1, 0.9, 2.2, 1)],
  })
  elevation(k, [0, deep], [0, 0], [[0, 5.42], [deep - one, 5.42], [deep - one + 0.01, 3.05], [deep, 3.05]], look, { // prettier-ignore
    base: -1,
    panes: [doors(3, 1, 3.5, 4.8, 1), doors(6.6, 1.4, 0.9, 2.2, 2)],
  })
  elevation(k, [w, deep], [0, deep], 5.42, look, {
    base: -1,
    panes: [doors(1.8, 1.5, 3.5, 4.8, 2), doors(5.7, 1.5, 3.5, 4.8, 2), doors(6, 1.6, 0.9, 2.2, 2)],
    doors: [{ x: 2.2, w: 1.05, foot: 0.06, top: 2.25, deep: 0.3 }],
    more: () => {
      plainDoor(k, 2.2, 1.05, 0.06, 2.25, '#50605c', { z: -0.24, frame: grey, boards: 5, pane: [0.2, 0.9] })
      k.box(2.2, 2.45, 0.4, 1.5, 0.1, 0.85, grey)
    },
  })
}
