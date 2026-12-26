import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { bulkhead, concrete, joints, shield, steelWindow, trim, tube } from '../regional/belvoirBoats'
import { trinity, trinityStairs } from '../regional/belvoirBoatsPlan'
import {
  boatDoor,
  flagpole,
  flight,
  footing,
  onPlan,
  railing,
  slab,
  stud,
  underside,
  yard,
  type RailLook,
} from '../regional/boathouseParts'
import {
  block,
  coat,
  dim,
  flat,
  on,
  panel,
  pot,
  rooflight,
  slope,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The boathouse of First and Third Trinity: smooth cream render with grey bands
// and blue steel windows in the manner of the 1930s, a balcony between two
// flagpoles over three grey shutters, and a lower wing with a roof terrace. The
// front follows photographs of 10 January 2015
// (https://www.geograph.org.uk/photo/4339415), 30 June 2017
// (https://www.geograph.org.uk/photo/5626583) and 28 August 2018
// (https://www.geograph.org.uk/photo/5999893). The right side, the wing and the
// two outside stairs follow 27 October 2013
// (https://www.geograph.org.uk/photo/3846151) and 15 March 2014
// (https://www.geograph.org.uk/photo/3964368). The Environment Agency survey
// gives the hipped roof and the long slope over the boat hall. The left side
// behind its stair and the rear wall are estimates.
const cream = coat('render:#e9dfc6'),
  slate = coat('slate:#4a4c50')
const look: Look = { brick: cream, red: cream, stone: '#e9e6db' }
const grey = '#8a9097',
  white = '#e9eae6',
  blue = '#28407a',
  steel = '#6d747a',
  black = '#2b2e33',
  dark = '#4b4e53'
/** Level of the concrete at the doors, counted from the foundation. */
const slip = -0.29
const { l, m, r, face, back } = trinity
const eaves = 6.95,
  ridge = { y: 9.9, v: 8.2, from: 7, to: 12.7 },
  /** Fall of the long slope to the rear, and the place where it reaches the eaves of the sides. */
  fall = 0.471,
  bend = ridge.v + (ridge.y - eaves) / fall,
  rear = ridge.y - fall * (back - ridge.v)
const parapet = 3.73,
  terrace = 3.15,
  /** The terrace ends here. A low roof goes on behind it. */
  stop = 6
const P = (u: number, v: number, y: number): Point => [u, y, -v]

const rails: RailLook = { high: 1.05, bay: 1.05, bars: [0.55], thick: 0.045, tint: white, thin: white }

function front(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  const wide = 3.18
  const doors = [4.09, 9.69, 15.29]
  const low = doors.map((u) => footing((x, v) => grade(x, v + face), u, wide))
  const hole = (u: number, w: number, low: number, top: number, deep: number): Light => ({
    x: u - l,
    w,
    low,
    top,
    panes: 'open',
    head: 'none',
    deep,
  })
  const balcony: Vec2 = [5.95, 13.43]
  const glazed: Vec2 = [7.11, 12.27]
  wall(k, [l, face], [m, face], eaves, look, {
    base: foot,
    lights: [
      ...doors.map((u, i) => hole(u, wide, low[i], 2.5, 0.16)),
      hole(9.69, glazed[1] - glazed[0], 3.2, 5.63, 0.14),
      hole(3.45, 2.55, 4.44, 5.64, 0.08),
      hole(16.05, 2.55, 4.44, 5.64, 0.08),
    ],
  })
  k.at(0, 0, -face, 0, () => {
    doors.forEach((u, i) =>
      boatDoor(k, u, low[i], 2.5, wide, '#676c6f', { look: 'roller', z: -0.13, dark: 0.74 })
    )
    // Broad grey frames round the shutters, with a step at their upper corners.
    const reach = 1.93
    for (const u of doors) {
      for (const s of [-1, 1]) trim(k, [u + s * 1.76 - 0.17, u + s * 1.76 + 0.17], [foot, 2.5], grey)
      trim(k, [u - reach, u + reach], [2.5, 2.69], grey)
      trim(k, [u - reach + 0.16, u + reach - 0.16], [2.69, 2.84], grey)
    }
    const gaps: Vec2[] = [
      [l, doors[0] - reach],
      [doors[0] + reach, doors[1] - reach],
      [doors[1] + reach, doors[2] - reach],
      [doors[2] + reach, m],
    ]
    for (const g of gaps) trim(k, g, [foot, 0.5], grey)
    for (const g of gaps.slice(1, 3)) trim(k, g, [1.64, 1.96], grey)
    trim(k, [l, m], [3.2, 3.45], grey)
    // The line round the balcony window widens at the foot.
    const [a, b] = [5.44, 13.94]
    trim(k, [a, a + 0.3], [3.45, 6.33], grey)
    trim(k, [b - 0.3, b], [3.45, 6.33], grey)
    trim(k, [a + 0.3, b - 0.3], [6.05, 6.33], grey)
    trim(k, [a + 0.3, glazed[0]], [3.45, 4.43], grey)
    trim(k, [glazed[1], b - 0.3], [3.45, 4.43], grey)
    for (const u of [a, b]) k.box(u, 6.36, 0.05, 0.09, 0.09, 0.12, '#8c7040')
    // Four tall panes in white frames, the middle two as sliding doors.
    const mid = (glazed[0] + glazed[1]) / 2,
      w = glazed[1] - glazed[0]
    k.at(mid, 0, -0.12, 0, () => {
      panel(k, -w / 2, w / 2, 3.2, 5.63, 0, flat('glass:#6b7d86'))
      for (const y of [3.24, 5.57]) k.box(0, y, 0.03, w, 0.09, 0.08, white)
      for (const t of [-0.5, -0.25, 0, 0.25, 0.5])
        k.box(t * (w - 0.07), 4.41, 0.03, t ? 0.065 : 0.15, 2.4, 0.08, white)
      // Tables stand behind the glass.
      k.box(0, 3.98, 0.004, w * 0.92, 0.05, 0.01, '#33302c')
      for (const x of [-1.9, -0.7, 0.8, 2]) k.box(x, 3.6, 0.004, 0.06, 0.72, 0.01, '#33302c')
    })
    trim(k, [glazed[0] - 0.04, glazed[1] + 0.04], [5.63, 5.68], black, 0.01, 0.04)
    trim(k, [glazed[1], glazed[1] + 0.05], [4.43, 5.63], black, 0.01, 0.04)
    for (const u of [3.45, 16.05]) {
      steelWindow(k, { x: u, w: 2.55, low: 4.44, top: 5.64, badge: true, frame: blue, z: -0.06 })
      k.box(u, 4.41, 0.03, 2.72, 0.05, 0.12, white)
      for (const y of [
        [6.08, 6.24],
        [6.47, 6.64],
      ] as Vec2[])
        trim(k, [u - 1.27, u + 1.27], y, grey)
    }
    shield(k, 3.45, 6.36, 0.03, 0.6, ['#b8963f', '#cfcfc4', '#8a9cb4', '#b8963f'], '#9c7f3a')
    shield(k, 16.05, 6.36, 0.03, 0.6, ['#2f4780', '#2f4780', '#86493a', '#2f4780'], '#223766')
    bulkhead(k, 6.89, 2.5)
    bulkhead(k, 12.49, 2.5)
    for (const u of [l + 0.38, m - 0.37]) downpipe(k, u, eaves - 0.2, grade(u, face - 0.1), '#c9cccb', 0.09)
    // Thin canopy with round ends over all three shutters.
    const [c, d] = [1.75, 17.75]
    k.box((c + d) / 2, 3.08, 0.2, d - c - 0.44, 0.14, 0.44, white)
    for (const u of [c + 0.22, d - 0.22]) k.cyl(u, 3.08, 0.2, 0.22, 0.22, 0.14, white, 16)
    // Balcony: a slab on four white tubes that bend back to the wall.
    const [p, q] = balcony,
      out = 1.05,
      deck = 3.2
    k.box((p + q) / 2, deck - 0.07, out / 2, q - p, 0.12, out, '#b9bcbb')
    k.box((p + q) / 2, deck - 0.05, out, q - p + 0.04, 0.17, 0.06, white)
    for (const u of [p, q]) k.box(u, deck - 0.05, out / 2, 0.06, 0.17, out, white)
    for (const u of [p + 0.32, p + 1.4, q - 1.4, q - 0.32]) {
      tube(
        k,
        [
          [u, 4.24, out],
          [u, 3.05, out],
          [u, 2.62, out - 0.12],
          [u, 2.24, out - 0.42],
          [u, 1.98, out - 0.78],
          [u, 1.86, 0.03],
        ],
        0.055,
        white
      )
      k.box(u, 1.84, 0.045, 0.2, 0.2, 0.05, white)
    }
    k.rod(p - 0.1, 4.28, out, q + 0.1, 4.28, out, 0.06, white, 8)
    for (const u of [p, q]) k.rod(u, 4.28, 0.04, u, 4.28, out, 0.05, white, 8)
  })
  const wires: RailLook = {
    high: 0.86,
    bay: 1.9,
    bars: [0.12, 0.27, 0.42, 0.57, 0.72],
    thick: 0.026,
    tint: black,
  }
  const v = face - 1.02
  railing(k, [balcony[0], 3.2, v], [balcony[1], 3.2, v], wires)
  for (const u of balcony) railing(k, [u, 3.2, v], [u, 3.2, face], wires)
  // Flagpoles beside the window, held by plates over and under the grey line.
  for (const u of [6.4, 12.98]) {
    flagpole(k, u, face - 0.27, 4.55, 12.7)
    for (const y of [4.72, 6.42]) {
      k.box(u, y, -face + 0.14, 0.06, 0.06, 0.3, white)
      k.box(u, y, -face + 0.03, 0.34, 0.12, 0.05, white, 0, 0, 0.6)
      k.box(u, y, -face + 0.032, 0.34, 0.12, 0.05, white, 0, 0, -0.6)
    }
  }
}

function sides(k: Kit, foot: number) {
  const run = back - face
  const window = (v: number, w = 2.5): Light => ({
    x: v - face,
    w,
    low: 4.44,
    top: 5.64,
    panes: 'open',
    head: 'none',
    deep: 0.08,
  })
  const stripes = (parts: Vec2[]) => {
    for (const p of parts) {
      trim(k, p, [6.08, 6.24], grey)
      trim(k, p, [6.47, 6.64], grey)
    }
  }
  // Right side: glazed doors open to the terrace, then two windows over the low roof.
  const right: Light[] = [{ ...window(3.45, 2.1), low: terrace + 0.05 }, window(7), window(12)]
  wall(
    k,
    [m, face],
    [m, back],
    [
      [0, eaves],
      [bend - face, eaves],
      [run, rear],
    ],
    look,
    {
      base: terrace - 0.3,
      lights: right,
      more: () => {
        steelWindow(k, {
          x: right[0].x,
          w: 2.1,
          low: terrace + 0.05,
          top: 5.64,
          bars: [0.3, 0.7],
          rows: 6,
          door: [0.3, 0.7],
          frame: blue,
          z: -0.06,
        })
        for (const { x, w } of right.slice(1)) {
          steelWindow(k, { x, w, low: 4.44, top: 5.64, frame: blue, z: -0.06 })
          k.box(x, 4.41, 0.03, w + 0.16, 0.05, 0.12, white)
        }
        k.box(5.2 - face, (terrace + eaves) / 2, 0.03, 0.34, eaves - terrace, 0.1, '#e7dec7')
        stripes([
          [0, 5 - face],
          [5.4 - face, 13.4 - face],
        ])
      },
    }
  )
  // Left side with the door from the outside stair.
  const at = (v: number) => back - v
  const door = at(9.6)
  wall(
    k,
    [l, back],
    [l, face],
    [
      [0, rear],
      [back - bend, eaves],
      [run, eaves],
    ],
    look,
    {
      base: foot,
      lights: [
        { ...window(0), x: at(12.4), w: 1.7 },
        { ...window(0), x: at(5.9), w: 1.7 },
        { x: at(14.6), w: 1.7, low: 1.5, top: 2.5, panes: 'open', head: 'none', deep: 0.08 },
        { x: at(18.6), w: 1.7, low: 1.5, top: 2.5, panes: 'open', head: 'none', deep: 0.08 },
      ],
      more: (w) => {
        for (const [v, low] of [
          [12.4, 4.44],
          [5.9, 4.44],
          [14.6, 1.5],
          [18.6, 1.5],
        ])
          steelWindow(k, {
            x: at(v),
            w: 1.7,
            low,
            top: low > 3 ? 5.64 : 2.5,
            bars: [0.5],
            rows: low > 3 ? 4 : 3,
            frame: blue,
            z: -0.06,
          })
        k.box(door, 4.32, 0.02, 1.06, 2.14, 0.08, dim(blue, 0.8))
        k.box(door, 4.3, 0.05, 0.9, 2.04, 0.05, blue)
        panel(k, door - 0.3, door + 0.3, 4.4, 5.1, 0.08, flat('glass:#566068'))
        stripes([[at(bend) + 0.9, w]])
        trim(k, [0, w], [foot, 0.95], grey)
        downpipe(k, 0.4, rear - 0.1, 0.7, '#c9cccb')
      },
    }
  )
  wall(k, [m, back], [l, back], rear, look, {
    base: foot,
    lights: [3, 6.6, 13.8].map((x) => ({
      x,
      w: 1.7,
      low: 1.75,
      top: 2.65,
      panes: 'open' as const,
      head: 'none' as const,
      deep: 0.08,
    })),
    more: () => {
      for (const x of [3, 6.6, 13.8])
        steelWindow(k, { x, w: 1.7, low: 1.75, top: 2.65, bars: [0.5], rows: 3, frame: blue, z: -0.06 })
      k.box(10.3, 1.95, 0.02, 1.1, 2.1, 0.08, dim(blue, 0.8))
      k.box(10.3, 1.93, 0.05, 0.94, 2.02, 0.05, blue)
    },
  })
}

function wing(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  const door = 20.25,
    wide = 2.25,
    low = footing((x, v) => grade(x, v + face), door, wide)
  wall(k, [m, face], [r, face], parapet, look, {
    base: foot,
    lights: [{ x: door - m, w: wide, low, top: 2.33, panes: 'open', head: 'none', deep: 0.1 }],
    more: (w) => {
      const x = door - m
      // Blue doors with a row of small panes at the top.
      boatDoor(k, x, low, 2.33, wide, blue, { z: -0.08, dark: 0.8 })
      for (const s of [-1, 1]) {
        k.box(x + s * wide * 0.25, 1.98, -0.05, wide * 0.42, 0.42, 0.03, 'glass:#333c49')
        for (const t of [-1, 0, 1])
          k.box(x + s * wide * 0.25 + t * wide * 0.105, 1.98, -0.03, 0.03, 0.42, 0.02, blue)
        k.box(x + s * wide * 0.25, 1.98, -0.03, wide * 0.42, 0.03, 0.02, blue)
        trim(k, [x + s * (wide / 2 + 0.15) - 0.15, x + s * (wide / 2 + 0.15) + 0.15], [foot, 2.33], grey)
      }
      trim(k, [x - wide / 2 - 0.3, x + wide / 2 + 0.3], [2.33, 2.65], grey)
      trim(k, [0, x - wide / 2 - 0.3], [foot, 0.5], grey)
      trim(k, [x + wide / 2 + 0.3, w], [foot, 0.5], grey)
      trim(k, [0, w], [3.2, 3.45], grey)
      k.box(x, 2.76, 0.03, 0.24, 0.11, 0.05, '#a5a79f')
      k.box(w / 2, parapet + 0.02, -0.1, w + 0.04, 0.05, 0.26, '#77706a')
    },
  })
  // The long side to the grass, with five more windows. The first part carries the parapet.
  const turn = 2.75
  on(k, [r, face], [r, turn], (w) => {
    panel(k, 0, w, foot, parapet, 0, cream)
    trim(k, [0, w], [foot, 0.5], grey)
    trim(k, [0, w], [3.2, 3.45], grey)
    k.box(w / 2, parapet + 0.02, -0.1, w, 0.05, 0.26, '#77706a')
  })
  on(k, [r, turn], [r - 0.23, turn], (w) => panel(k, 0, w, terrace, parapet, 0, cream))
  on(k, [r - 0.23, turn], [r - 0.23, face + 0.23], (w) => panel(k, 0, w, terrace, parapet, 0, cream))
  on(k, [r - 0.23, face + 0.23], [m, face + 0.23], (w) => panel(k, 0, w, terrace, parapet, 0, cream))
  const places = [3.75, 7.8, 12.1, 16.4, 20.6].map((v) => v - turn)
  wall(k, [r, turn], [r, back], terrace, look, {
    base: foot,
    lights: places.map((x, i) => ({
      x,
      w: i ? 2.2 : 1.9,
      low: 1.12,
      top: 2.16,
      panes: 'open',
      head: 'none',
      deep: 0.08,
    })),
    more: (w) => {
      places.forEach((x, i) => {
        steelWindow(k, { x, w: i ? 2.2 : 1.9, low: 1.12, top: 2.16, frame: '#3d5a7c', z: -0.06 })
        k.box(x, 1.09, 0.03, (i ? 2.2 : 1.9) + 0.14, 0.05, 0.12, white)
      })
      k.box(w / 2, terrace - 0.05, 0.04, w, 0.16, 0.08, white)
      downpipe(k, 0.12, terrace - 0.1, 0.4, '#c9cccb')
      downpipe(k, 10.6, terrace - 0.1, 0.5, '#c9cccb')
    },
  })
  // Terrace, then a low roof which leans against the main block.
  slope(
    k,
    [P(m, face, terrace), P(r, face, terrace), P(r, stop, terrace), P(m, stop, terrace)],
    flat('#8d8c86')
  )
  const high = 3.98,
    lip = 3.2
  slope(k, [P(m, stop, high), P(r + 0.12, stop, lip), P(r + 0.12, back + 0.1, lip), P(m, back + 0.1, high)], {
    ...slate,
    gain: slate.gain * 0.8,
  })
  on(k, [m, stop], [r, stop], (w) => {
    k.tri([0, terrace, 0], [w, terrace, 0], [w, lip, 0], cream.tint)
    k.tri([0, terrace, 0], [w, lip, 0], [0, high - 0.01, 0], cream.tint)
    stud(k, [0, high - 0.05], [w, lip - 0.05], 0.1, white, 0.03, 0.06)
  })
  wall(
    k,
    [r, back],
    [m, back],
    [
      [0, lip - 0.02],
      [r - m, high - 0.02],
    ],
    look,
    {
      base: foot,
      lights: [{ x: 1.7, w: 1.4, low: 1.7, top: 2.5, panes: 'open', head: 'none', deep: 0.08 }],
      more: () =>
        steelWindow(k, { x: 1.7, w: 1.4, low: 1.7, top: 2.5, bars: [0.5], rows: 3, frame: blue, z: -0.06 }),
    }
  )
  // At the back the wing stands above the end of the long slope.
  const meet = ridge.v + (ridge.y - high) / fall
  on(k, [m, back], [m, meet], (w) => k.tri([0, rear - 0.02, 0], [w, high, 0], [0, high, 0], cream.tint))
  k.box(r + 0.15, lip - 0.03, -(stop + back) / 2, 0.1, 0.1, back - stop, '#7d8386')

  // White rails round the terrace, the landing at its side and the stair down to the grass.
  const { landing: land, u: walk, foot: end } = trinityStairs.right
  slab(k, [r, land.u], land.v, terrace + 0.02, 0.1, '#b4b8b6')
  for (const v of land.v) slab(k, [r, land.u], [v - 0.05, v + 0.05], terrace + 0.03, 0.2, white)
  slab(k, [land.u - 0.06, land.u + 0.04], land.v, terrace + 0.03, 0.2, white)
  for (const v of [land.v[0] + 0.08, land.v[1] - 0.08]) {
    const y = grade(land.u, v) - 0.05
    k.cyl(land.u - 0.08, (y + terrace) / 2, -v, 0.05, 0.05, terrace - y, white, 8)
  }
  const line = face + 0.14
  railing(k, [m + 0.1, terrace, line], [r - 0.1, terrace, line], rails)
  railing(k, [r - 0.1, terrace, line], [r - 0.1, terrace, land.v[0]], rails)
  railing(k, [r - 0.1, terrace, land.v[0]], [land.u, terrace, land.v[0]], rails)
  railing(k, [land.u, terrace, land.v[0]], [land.u, terrace, land.v[1]], rails)
  railing(k, [r - 0.1, terrace, land.v[1]], [walk - 0.55, terrace, land.v[1]], rails)
  railing(k, [r - 0.1, terrace, land.v[1]], [r - 0.1, terrace, stop - 0.1], rails)
  railing(k, [r - 0.1, terrace, stop - 0.1], [m + 0.1, terrace, stop - 0.1], rails)
  const down: Point = [walk, grade(walk, end), end]
  flight(k, down, [walk, terrace, land.v[1]], trinityStairs.right.wide, '#9ba1a3', '#8b9092')
  for (const s of [-0.5, 0.5])
    railing(k, [walk + s, down[1], down[2]], [walk + s, terrace, land.v[1]], { ...rails, bay: 1.6 })
}

function leftStair(k: Kit, grade: (u: number, v: number) => number) {
  const { u, wide, foot: start, head, end } = trinityStairs.left,
    y = 3.25
  const foot: Point = [u, grade(u, start), start]
  flight(k, foot, [u, y, head], wide, steel, '#7b8287')
  slab(k, [0.05, l], [head, end], y + 0.02, 0.12, steel)
  for (const v of [head + 0.1, end - 0.1])
    k.box(0.1, (grade(0.1, v) + y) / 2, -v, 0.09, y - grade(0.1, v), 0.09, steel)
  const line: RailLook = { ...rails, tint: steel, thin: steel, bay: 1.5 }
  railing(k, [0.09, foot[1], foot[2]], [0.09, y, head], line)
  railing(k, [l - 0.09, foot[1], foot[2]], [l - 0.09, y, head], line)
  railing(k, [0.09, y, head], [0.09, y, end], line)
  railing(k, [0.09, y, end], [l, y, end], line)
}

function roof(k: Kit) {
  const side = 0.26,
    out = 0.3
  const [a, b, v0, v1] = [l - side, m + side, face - out, back + 0.18]
  // The eaves run level round the corners, so the hips end in them.
  const low = eaves - ((ridge.y - eaves) / (ridge.v - face)) * out
  const turn = ridge.v + (ridge.y - low) / fall,
    end = ridge.y - fall * (v1 - ridge.v)
  const [r1, r2] = [P(ridge.from, ridge.v, ridge.y), P(ridge.to, ridge.v, ridge.y)]
  slope(k, [P(a, v0, low), P(b, v0, low), r2, r1], slate)
  slope(k, [P(a, v0, low), r1, P(a, turn, low)], slate)
  slope(k, [P(b, v0, low), r2, P(b, turn, low)], slate)
  slope(k, [r1, r2, P(b, turn, low), P(b, v1, end), P(a, v1, end), P(a, turn, low)], slate)
  const cap = (p: Point, q: Point) => k.rod(p[0], p[1] + 0.02, p[2], q[0], q[1] + 0.02, q[2], 0.085, dark, 6)
  cap(r1, r2)
  for (const [p, q] of [
    [P(a, v0, low), r1],
    [P(b, v0, low), r2],
    [P(a, turn, low), r1],
    [P(b, turn, low), r2],
  ])
    cap(p, q)
  // White boards and gutters. The boards of the sides follow the long slope down.
  const line = low - 0.03
  k.box((a + b) / 2, line - 0.07, -v0, b - a, 0.15, 0.05, white)
  k.box((a + b) / 2, line, -v0 + 0.06, b - a + 0.1, 0.1, 0.11, '#cfd2d0')
  underside(
    k,
    [
      P(a, v0, line - 0.12),
      P(b, v0, line - 0.12),
      P(b, face + 0.02, line - 0.12),
      P(a, face + 0.02, line - 0.12),
    ],
    dim(white, 0.72)
  )
  for (const [u, s, wall] of [
    [a, -1, l],
    [b, 1, m],
  ]) {
    k.box(u, line - 0.07, -(v0 + turn) / 2, 0.05, 0.15, turn - v0, white)
    k.box(u + s * 0.06, line, -(v0 + turn) / 2, 0.11, 0.1, turn - v0, '#cfd2d0')
    underside(
      k,
      [P(u, v0, line - 0.12), P(wall, v0, line - 0.12), P(wall, turn, line - 0.12), P(u, turn, line - 0.12)],
      dim(white, 0.72)
    )
    k.at(u, 0, 0, Math.PI / 2, () => stud(k, [turn, low - 0.09], [v1, end - 0.09], 0.18, white, 0, 0.05))
    underside(
      k,
      [P(u, turn, line - 0.12), P(wall, turn, line - 0.12), P(wall, v1, end - 0.15), P(u, v1, end - 0.15)],
      dim(white, 0.72)
    )
  }
  k.box((a + b) / 2, end - 0.08, -v1 - 0.05, b - a, 0.12, 0.12, '#cfd2d0')
  // Two windows light the boat hall.
  for (const u of [4.2, 12.9])
    rooflight(k, u, ridge.y - fall * (17 - ridge.v), 17, Math.PI, Math.atan(fall), 1, 1.5)
  // Rendered stack over the left wall.
  const [s, t]: [Vec2, Vec2] = [
    [l, l + 0.66],
    [4.2, 5.3],
  ]
  block(k, s, t, [6.4, 8.72], cream)
  const grown = (by: number): [Vec2, Vec2] => [
    [s[0] - by, s[1] + by],
    [t[0] - by, t[1] + by],
  ]
  block(k, ...grown(0.02), [8.3, 8.42], flat(grey))
  block(k, ...grown(0.05), [8.72, 8.9], flat(grey))
  pot(k, l + 0.33, 8.88, 4.75, 0.55, '#b6986c')
}

const model: BuildingDetail = {
  id: 'w13988443',
  name: 'First and Third Trinity Boathouse',
  aliases: ['1st & 3rd Trinity Boat Club', 'Trinity College Boathouse'],
  view: [846, -794, 864.7, -824.6, 4],
  wall: cream.tint,
  roof: slate.tint,
  eaves,
  mass(k, site) {
    onPlan(k, site, 7, slip, (grade) => {
      const foot = Math.min(-0.2, grade(l, face - 0.2), grade(r, face - 0.2)) - 0.25
      front(k, foot, grade)
      sides(k, foot)
      wing(k, foot, grade)
      leftStair(k, grade)
      roof(k)
      yard(
        k,
        slip,
        [
          [-2.6, 2.4],
          [r, face],
          [27.4, -0.9],
          [27.4, -9.6],
          [-2.6, -8.5],
        ],
        concrete
      )
      if (k.scope === 'district') joints(k, slip, [-2.6, 27.4], [-8.4, 1.5], [2.5, 7, 11.5, 16, 20.5, 25])
    })
    return true
  },
}
export default model
