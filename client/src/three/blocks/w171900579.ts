import { archedDoor, coat, door, panel, roof, stack, type Coat, type Door, type Look, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import { course } from '../regional/defrevilleParts'
import { black, elevation, house, land, pipe, skylight, slate, stand, white, type Pane } from '../regional/parsonageParts' // prettier-ignore
import type { Kit } from '../kit'
import { row } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

// 27, 29 and 31 Parsonage Street: golden gault with red bands, arched doors and a gated passage.
const brick = coat('gault:#bda98a'),
  red = coat('brick:#a05c47'),
  look: Look = { brick, red, stone: white, frame: white },
  back: Look = { brick: coat('gault:#b3a27f'), red, stone: white, frame: white },
  render = coat('render:#a19d90')
const length = 13.95,
  deep = 8,
  at = 4.7,
  ridge = 7.8
/** Doors, passage and wide windows along the front. */
const ways = [0.99, 9, 10.33],
  passage = 4.91,
  windows = [2.9, 7.17, 12.2]

/** Flat head of red bricks on end. */
const head = (k: Kit, x: number, y: number, w: number, h = 0.23) =>
  panel(k, x - w / 2 - 0.07, x + w / 2 + 0.07, y, y + h, 0.014, { ...red, turn: Math.PI / 2 })

/** Two-light sash of three parts under a shallow arch: narrow lights beside a wide one. */
const triple = (x: number, low: number, top: number): Pane => ({ x, w: 1.9, low, top, lights: [1, 1.9, 1], bar: 0.5, frame: white, t: 0.08 }) // prettier-ignore

function front(k: Kit, foot: (u: number) => number) {
  const spring = 2.2,
    doors: Door[] = [...ways, passage].map((x) => archedDoor(x, x === passage ? 0.94 : 0.86, foot(x), spring))
  elevation(k, [0, 0], [length, 0], 5.62, look, {
    base: -1,
    doors: doors.map((d) => ({ ...d, deep: d.x === passage ? 0.5 : 0.18 })),
    panes: windows.flatMap((x) => [triple(x, 0.73, 2.55), triple(x, 3.43, 5.12)]),
    more: (w) => {
      const gap = (list: number[], half: number) => list.map((x): Vec2 => [x - half, x + half])
      for (const x of windows) {
        // The red arch over a wide ground floor window is almost flat.
        const n = 24
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n - 0.5
          k.box(x + t * 2.08, 2.66 + 0.07 * (1 - 4 * t * t), 0.004, 2.08 / n - 0.008, 0.24, 0.03, red.tint, 0, 0, -t * 0.27) // prettier-ignore
        }
        head(k, x, 5.13, 1.9, 0.22)
      }
      course(k, w, 0.62, 0.075, red, [...gap(ways, 0.46), ...gap([passage], 0.5)])
      course(k, w, 2.2, 0.075, red, [...gap(ways, 0.67), ...gap([passage], 0.7), ...gap(windows, 0.96)])
      course(k, w, 3.3, 0.075, red)
      course(k, w, 5.36, 0.075, red)
      // Cogged course and a red one below the gutter.
      k.box(w / 2, 5.5, 0.004, w, 0.13, 0.03, '#7d6b50')
      const cogs = Math.round(w / 0.19)
      for (let i = 0; i < cogs; i++) k.box(((i + 0.5) * w) / cogs, 5.5, 0.03, 0.095, 0.095, 0.07, '#c9b48e')
      k.box(w / 2, 5.59, 0.03, w, 0.07, 0.09, red.tint)
      let from = 0
      for (const [a, b] of [...gap([...ways, passage], 0.44).sort((p, q) => p[0] - q[0]), [w, w] as Vec2]) {
        panel(k, from, a, -1, 0.42, 0.012, coat('gault:#7d735c'))
        from = b
      }
      const paints = ['#6f7352', '#9fb6bd', '#3f5a46']
      ways.forEach((x, i) =>
        door(k, { x, w: 0.86, foot: foot(x) + 0.05, top: 2.16, paint: paints[i], fan: 0.4, style: 'four', z: -0.15, bars: 3, frame: white }) // prettier-ignore
      )
      // Slatted gate of the passage, dark behind.
      const [y0, y1] = [foot(passage) + 0.08, spring + 0.38]
      k.box(passage, (y0 + y1) / 2, -0.45, 0.94, y1 - y0 + 0.2, 0.03, '#17191a')
      for (let i = 0; i < 8; i++) {
        const x = (i / 7 - 0.5) * 0.8,
          top = spring + Math.sqrt(Math.max(0, 0.43 ** 2 - x * x)) - 0.03
        k.box(passage + x, (y0 + top) / 2, -0.12, 0.07, top - y0, 0.03, '#26292b')
      }
      for (const y of [y0 + 0.2, y0 + 1.1, 2.05]) k.box(passage, y, -0.145, 0.88, 0.09, 0.03, '#26292b')
      for (const x of [5.92, length - 0.09]) pipe(k, x, 5.55, foot(x) + 0.05)
      // House numbers and the bell are too small to read in the photographs.
      for (const x of [1.62, 8.38, 10.95]) k.box(x, 1.28, 0.02, 0.06, 0.1, 0.03, '#2b2d2e')
    },
  })
}

function rear(k: Kit) {
  elevation(k, [length, deep], [0, deep], 5.55, back, {
    base: -1,
    sashes: [
      { x: length - 5.4, w: 0.85, low: 3.5, top: 4.9, cols: 2, head: 'red' },
      { x: length - 13.1, w: 0.7, low: 3.5, top: 4.8, cols: 2, head: 'red' },
    ],
  })
  // North wing under a long slope, and the wider wing in the middle.
  house(k, {
    u: [0, 3.6],
    v: [deep, 14.5],
    look: back,
    eaves: 3.4,
    ridge: 4.7,
    along: 'v',
    ends: ['plain', 'gable'],
    cover: slate,
    over: 0.14,
    base: -1,
    skip: ['front'],
    panes: {
      back: [{ x: 1.8, w: 1.8, low: 0.2, top: 2.2, lights: [1, 1] }],
      left: [{ x: 1.8, w: 0.9, low: 1.1, top: 2.1, lights: [1, 1] }],
    },
  })
  house(k, {
    u: [7.2, 12.2],
    v: [deep, 15.2],
    look: back,
    eaves: 5,
    ridge: 6.6,
    along: 'v',
    ends: ['plain', 'gable'],
    cover: slate,
    over: 0.14,
    base: -1,
    skip: ['front'],
    panes: {
      back: [
        { x: 1.4, w: 1.2, low: 3.3, top: 4.5, lights: [1, 1] },
        { x: 3.6, w: 1.2, low: 3.3, top: 4.5, lights: [1, 1] },
        { x: 1.4, w: 1.6, low: 0.2, top: 2.2, lights: [1, 1] },
        { x: 3.7, w: 1.2, low: 1, top: 2.2, lights: [1, 1] },
      ],
      left: [{ x: 2, w: 0.9, low: 3.4, top: 4.5 }],
    },
  })
  // Loft room of No. 29, clad in dark sheets.
  const dark: Look = { brick: coat('zinc:#4a5055'), red, stone: white, frame: white }
  house(k, { u: [6, 9.5], v: [4.9, 7.4], look: dark, eaves: 7.7, base: 5, board: '#33383c', skip: ['front'], panes: { back: [{ x: 1.75, w: 2.2, low: 6.1, top: 7.3, lights: [1, 1, 1] }] } }) // prettier-ignore
}

export default {
  id: row.id,
  name: '27, 29 and 31 Parsonage Street',
  view: [975.8, -537.6, 969.6, -549, 3.4],
  mass: (k, b) => {
    const g = land(k, b, row),
      lift = g(length / 2, -0.3)
    stand(k, row, lift, () => {
      front(k, (u) => g(u, -0.2) - lift)
      rear(k)
      const ends: [number, Coat, boolean][] = [[length, render, true], [0, coat('gault:#b3a27f'), false]] // prettier-ignore
      for (const [u, paint, right] of ends) {
        const line: Vec2[] = [[0, 5.62], [at, ridge], [deep, 5.55]] // prettier-ignore
        const plain = { ...look, brick: paint }
        if (right) elevation(k, [u, 0], [u, deep], line, plain, { base: -1, more: () => coping(k, line) })
        else elevation(k, [u, deep], [u, 0], line.map(([v, y]): Vec2 => [deep - v, y]).reverse(), plain, { base: -1, more: () => coping(k, line.map(([v, y]): Vec2 => [deep - v, y]).reverse()) }) // prettier-ignore
      }
      roof(k, { u: [0, length], v: [0, deep], along: 'u', eaves: [5.62, 5.55], ridge, at, ends: ['plain', 'plain'], over: [0.2, 0.16], cover: slate, board: '#3a332b', gutter: black }) // prettier-ignore
      for (let u = 0.16; u < length; u += 0.32) k.box(u, ridge + 0.02, -at, 0.3, 0.08, 0.22, '#5a5d5f')
      for (const [u, v] of [[2, 2.3], [7.4, 2.3], [11.2, 2.3], [12.1, 6.2]]) skylight(k, u, v, v > at ? [deep, 5.55] : [0, 5.62], [at, ridge]) // prettier-ignore
      for (const u of [[5.1, 5.85], [length - 0.78, length - 0.02]] as Vec2[]) stack(k, { u, v: [3.9, 5.3], foot: 6.3, top: 9.1, brick: u[1] > 10 ? render : brick, red: coat('gault:#8e8266'), flare: 0.13, pots: 4, tint: '#b5573d', high: 0.5 }) // prettier-ignore
    })
    return true
  },
} satisfies BuildingDetail

/** Mortared edge of the slates on an end wall, in the space of the wall. */
function coping(k: Kit, line: Vec2[]) {
  for (let i = 1; i < line.length; i++) k.rod(line[i - 1][0], line[i - 1][1] + 0.01, -0.03, line[i][0], line[i][1] + 0.01, -0.03, 0.05, '#8d887a', 5) // prettier-ignore
}
