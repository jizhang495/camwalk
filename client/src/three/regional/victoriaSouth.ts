import type { Feature } from '../../geo'
import { archRing } from './jesusLaneHouses'
import type { Kit } from '../kit'
import { opening, panel } from '../blocks/botolphMasonry'
import { southLines as S } from './victoriaPlan'
import {
  bayRoof,
  both,
  cantedBay,
  doorCase,
  floralEaves,
  flowers,
  iron,
  leaf,
  rakedRail,
  flight,
  shutters,
  spears,
  stack,
  threshold,
  white,
  type Light,
} from './victoriaParts'
import {
  forecourt,
  grandHouse,
  paintHouse,
  paintWings,
  terrace,
  type Fitting,
  type House,
  type Row,
} from './victoriaRow'

// Nos 19A to 25 Victoria Street, the south side, east at the left. Every house
// has its own height, so each roof ends against a bare flank of the next.
// Storeys, doors and dressings: Kite Conservation Area Appraisal, pages 70 and 71 (2014).
// https://democracy.cambridge.gov.uk/documents/s22224/Kite%20Appendix%202_CAA.pdf
// https://www.geograph.org.uk/photo/5365210 (Nos 19A and 19B, 21 April 2017)
// https://www.geograph.org.uk/photo/8438695 (No 19A, 19 October 2026)
// https://www.geograph.org.uk/photo/710731 and https://www.geograph.org.uk/photo/1131399 (2008)
// Nos 23 to 25 were measured from an estate agent's straight view of the fronts.
// No clear view of Nos 20 to 22 was found: their openings follow the appraisal,
// their heights the 2022 survey, their door colours are estimates. So is the rear.
const grey = 'stock:#c6c3b9',
  brown = 'stock:#d0c9b8',
  gold = 'stock:#dbd1b9',
  ivory = 'paintedStock:#f1e8cf',
  cast = '#e4dcc6'

const rear = (w: number, sills: number[]): Light[] =>
  sills.flatMap((sill) =>
    both.map((s): Light => ({ x: s * w * 0.24, w: 0.92, sill, head: sill + 1.4, glaze: 'two' }))
  )

const cottages: House['roof'] = [
  [0, 6.3],
  [3.4, 8.4],
  [7.2, 6.1],
]
const nineteenA: House = {
  from: S[0],
  to: S[1] / 2,
  datum: 5,
  roof: cottages,
  wall: grey,
  lights: [
    { x: 3, w: 1.42, sill: 0.92, head: 2.72, glaze: 'sides', dress: 'splay' },
    { x: 3, w: 1.38, sill: 3.95, head: 5.6, glaze: 'sides', dress: 'splay' },
  ],
  doors: [
    {
      kind: 'square',
      x: 0.95,
      w: 0.98,
      head: 2.72,
      light: 0.46,
      tint: 'enamel:#8e1f2b',
      dress: 'splay',
      leaf: 'four',
    },
    {
      kind: 'square',
      x: 5.25,
      w: 0.78,
      head: 2.62,
      light: 0.5,
      tint: 'enamel:#d9dcd8',
      dress: 'splay',
      leaf: 'four',
    },
  ],
  rear: rear(6.3, [3.7]),
  pipes: [6.2],
}
const nineteenB: House = {
  from: S[1] / 2,
  to: S[1],
  datum: 5,
  roof: cottages,
  wall: grey,
  lights: [
    { x: 1.75, w: 1.42, sill: 0.92, head: 2.72, glaze: 'sides', dress: 'splay' },
    { x: 1.75, w: 1.38, sill: 3.95, head: 5.6, glaze: 'sides', dress: 'splay' },
  ],
  doors: [
    {
      kind: 'square',
      x: 4.9,
      w: 0.95,
      head: 2.72,
      light: 0.46,
      tint: 'enamel:#33424c',
      dress: 'splay',
      leaf: 'four',
    },
  ],
  rear: rear(6.3, [3.7]),
  pipes: [6.15],
}
/** Course of bricks laid cornerwise under the gutter. */
function dogtooth(k: Kit, w: number, y: number) {
  const n = Math.round(w / 0.23)
  for (let i = 0; i < n; i++)
    k.box((i + 0.5 - n / 2) * (w / n), y, 0.01, 0.13, 0.075, 0.13, 'stock:#b8a98b', 0, Math.PI / 4)
  k.box(0, y + 0.1, 0.04, w, 0.11, 0.16, 'stock:#d3c5a5')
  k.box(0, y - 0.06, 0.01, w, 0.04, 0.05, 'stock:#b8a98b')
}
/** The blind window over a side door: a shallow niche under its painted head. */
function blind(k: Kit, x: number, w: number, tint: string) {
  const h = 1.65,
    y = 3.95 + h / 2
  panel(k, x, y, 0.004, w, h, tint, 0.62, 0.72)
  for (const s of both) k.box(x + s * (w / 2 + 0.005), y, 0.004, 0.02, h, 0.02, 'stock:#a3957a')
  k.box(x, 3.9, 0.05, w + 0.2, 0.12, 0.14, white)
}

/** Steps with a rail each side, up to a front door that stands back from the street. */
function stoop(k: Kit, fit: Fitting, x: number, wide: number, floor: number, n: number, tint: string) {
  const { line, foot, base } = fit
  k.at(0, 0, line, 0, () => {
    flight(k, x, wide, floor, line, n, Math.min(base + 0.05, -0.1), tint)
    for (const s of both)
      rakedRail(k, x + (s * wide) / 2, [0, floor, -line + 0.1], [0, foot(x) + 0.14, -0.1], iron)
  })
}
function area(k: Kit, fit: Fitting, l: number, r: number) {
  const top = forecourt(k, fit)
  k.at(0, 0, fit.line, 0, () => {
    k.box((l + r) / 2, top + 0.02, -0.09, r - l, 0.16, 0.18, 'stone:#a59c8b')
    spears(k, l + 0.05, r - 0.05, -0.09, top + 0.1, 0.95)
  })
}

function twenty(k: Kit, row: Row) {
  const w = S[2] - S[1],
    door = 5.25,
    set = 0.62
  const light = (x: number, sill: number, head: number): Light => ({ x, w: 1.05, sill, head, glaze: 'two' })
  paintHouse(
    k,
    row,
    {
      from: S[1],
      to: S[2],
      datum: 16,
      set,
      roof: [
        [set, 9.95],
        [3.7, 11.95],
        [7.55, 9.4],
      ],
      wall: brown,
      lights: [
        light(1.9, 1.7, 3.4),
        light(1.9, 4.75, 6.45),
        light(4.9, 4.75, 6.45),
        light(1.9, 7.7, 9.1),
        light(4.9, 7.7, 9.1),
        { x: 1.9, w: 0.95, sill: 0.15, head: 0.7, glass: 'glass:#30363a' },
      ],
      doors: [
        {
          kind: 'round',
          x: door,
          a: 0.5,
          spring: 3.05,
          tint: 'enamel:#28405a',
          top: 'glass',
          leaf: 'four',
          floor: 0.85,
        },
      ],
      rear: rear(w, [1.3, 4.3, 7.3]),
      pipes: [0.12],
    },
    (fit) => {
      stoop(k, fit, door - w / 2, 1.35, 0.85, 3, 'stone:#b3a994')
      area(k, fit, -w / 2, door - w / 2 - 0.72)
    }
  )
}
function twentyOne(k: Kit, row: Row) {
  const w = S[3] - S[2],
    door = 4.15,
    set = 0.7
  paintHouse(
    k,
    row,
    {
      from: S[2],
      to: S[3],
      datum: 22,
      set,
      roof: [
        [set, 7.75],
        [5.1, 10],
        [7.75, 8.85],
      ],
      wall: grey,
      lights: [
        { x: 1.6, w: 1.02, sill: 1.65, head: 3.35, glaze: 'two' },
        { x: 1.6, w: 1, sill: 4.75, head: 6.35, glaze: 'two' },
        { x: 3.95, w: 1, sill: 4.75, head: 6.35, glaze: 'two' },
        { x: 1.6, w: 0.95, sill: 0.15, head: 0.7, glass: 'glass:#30363a' },
      ],
      doors: [
        {
          kind: 'round',
          x: door,
          a: 0.48,
          spring: 2.95,
          tint: 'enamel:#1f2d2a',
          top: 'glass',
          leaf: 'four',
          floor: 0.8,
        },
      ],
      rear: rear(w, [1.3, 4.3, 6.8]),
      pipes: [0.12],
    },
    (fit) => {
      shutters(k, opening(1.6 - w / 2, 1.02, 1.65, 3.35), '#e6e3da', 0.42)
      stoop(k, fit, door - w / 2, 1.3, 0.8, 3, 'stone:#b3a994')
      area(k, fit, -w / 2, door - w / 2 - 0.7)
    }
  )
}
function twentyTwo(k: Kit, row: Row) {
  const w = S[4] - S[3]
  // The top windows stand closer together than those below.
  const upper = [1.95, 4.35],
    first = [1.55, 4.6]
  paintHouse(
    k,
    row,
    {
      from: S[3],
      to: S[4],
      datum: 28,
      roof: [
        [0, 9.35],
        [5.1, 11.45],
        [7.85, 10.1],
      ],
      wall: brown,
      lights: [
        { x: 1.6, w: 1.05, sill: 1.05, head: 2.85, glaze: 'two', dress: 'lintel' },
        ...first.map((x): Light => ({ x, w: 1.02, sill: 4.1, head: 5.85, glaze: 'two', dress: 'lintel' })),
        ...upper.map((x): Light => ({ x, w: 1, sill: 7.05, head: 8.5, glaze: 'two', dress: 'lintel' })),
      ],
      doors: [
        {
          kind: 'square',
          x: 4.75,
          w: 1,
          head: 2.9,
          light: 0.45,
          tint: 'enamel:#3b4a3a',
          leaf: 'four',
          dress: 'splay',
        },
      ],
      rear: rear(w, [1, 4.1, 7.2]),
      pipes: [0.1],
    },
    ({ foot }) => {
      floralEaves(k, w, 9.33, brown)
      for (const x of first) {
        flowers(k, x - w / 2, 4.14, 0.95, x)
        k.box(x - w / 2, 4.34, 0.29, 1.06, 0.03, 0.02, iron)
        for (let i = 0; i < 9; i++) k.box(x - w / 2 + (i / 8 - 0.5) * 1.04, 4.24, 0.29, 0.014, 0.2, 0.014, iron)
      }
      // Boot scraper beside the step.
      const y = foot(1)
      for (const s of both) k.box(3.9 - w / 2 + s * 0.12, y + 0.12, 0.1, 0.02, 0.24, 0.02, iron)
      k.box(3.9 - w / 2, y + 0.17, 0.1, 0.24, 0.03, 0.012, iron)
    }
  )
}

function marlborough(k: Kit, row: Row) {
  const w = S[5] - S[4],
    outer = [1.55, w - 1.55],
    door = w / 2
  paintHouse(
    k,
    row,
    {
      from: S[4],
      to: S[5],
      datum: 35,
      roof: [
        [0, 6.15],
        [3.95, 8.05],
        [7.9, 5.95],
      ],
      wall: brown,
      lights: [
        ...outer.map((x): Light => ({ x, w: 1.18, sill: 0.98, head: 2.95, glaze: 'six' })),
        ...[outer[0], door, outer[1]].map(
          (x): Light => ({ x, w: 1.16, sill: 4, head: 5.75, glaze: 'six', dress: 'none' })
        ),
      ],
      doors: [],
      rear: rear(w, [3.6]),
      pipes: [],
    },
    ({ base, foot }) => {
      const x = door - w / 2,
        floor = foot(x) + 0.14
      const o = opening(x, 1, floor, 2.95, 0.1)
      k.box(x, (floor + o.head) / 2, 0.01, o.w, o.head - floor, 0.02, '#1d1c1a')
      doorCase(k, o, foot(x) + 0.02, 0.38, 0.13)
      k.at(0, 0, 0.07, 0, () => {
        k.box(x, 2.5, 0, 0.98, 0.09, 0.1, white)
        k.box(x, 2.73, -0.03, 0.96, 0.4, 0.03, 'glass:#33393b')
        for (const s of both) k.box(x + s * 0.47, (floor + 2.95) / 2, 0, 0.07, 2.95 - floor, 0.1, white)
        leaf(k, x, floor + 0.03, 0.88, 2.44 - floor, -0.02, 'enamel:#b32230')
      })
      threshold(k, x, 1.3, floor, base, 0.18)
      const cut = { border: false, height: 0.8, pixelsPerMetre: 500 }
      k.sign(x, 3.16, 0.142, 1.24, 0.13, 'MARLBOROUGH HOUSE', 'transparent', '#5b574f', 0, cut)
      k.sign(x, 2.74, 0.058, 0.3, 0.22, '23', 'transparent', '#e9e6dc', 0, cut)
      flowers(k, x, 4.05, 1.05, 23)
      // The flank towards the steps of No 24 is painted up to its balcony.
      k.at(w / 2, 0, 0, Math.PI / 2, () =>
        panel(k, 0.5, (4.35 + base) / 2, 0.02, 1, 4.35 - base, 'paintedStock:#ece9e0')
      )
      k.box(outer[0] - w / 2 + 1.05, 0.12, 0.05, 0.14, 0.24, 0.1, iron)
    }
  )
}

function bayFront(k: Kit, row: Row) {
  const w = S[7] - S[6],
    set = 0.98,
    door = 0.88
  paintHouse(
    k,
    row,
    {
      from: S[6],
      to: S[7],
      datum: 49,
      set,
      roof: [
        [set, 6.5],
        [4.9, 9.45],
        [8.1, 7.2],
      ],
      wall: ivory,
      lights: [{ x: 1.05, w: 0.84, sill: 4.15, head: 5.72, dress: 'none' }],
      doors: [
        {
          kind: 'round',
          x: door,
          a: 0.44,
          spring: 2.82,
          tint: 'enamel:#1f38a8',
          top: 'glass',
          leaf: 'four',
          floor: 0.48,
          imposts: true,
          painted: true,
        },
      ],
      rear: rear(w, [1.1, 4.2]),
      pipes: [w - 0.14],
    },
    (fit) => {
      const { base, line, foot } = fit
      const x = door - w / 2,
        bay = 3.42 - w / 2
      // Keystone and hood over the door.
      k.box(x, 3.42, 0.06, 0.17, 0.32, 0.14, ivory)
      archRing(k, x, 2.82, 0.64, 0.64, 0.1, 0.05, ivory)
      const bands: [number, number, number][] = [
        [1.16, 0.12, 0.13],
        [3.12, 0.1, 0.12],
        [4.04, 0.11, 0.13],
        [6.02, 0.1, 0.07],
      ]
      const line4 = cantedBay(
        k,
        bay,
        2.7,
        1.5,
        0.72,
        base,
        6.48,
        ivory,
        [
          { sill: 1.25, head: 2.95 },
          { sill: 4.15, head: 5.75 },
        ],
        { bands, sills: cast }
      )
      // Dentils run along the eaves of the wall and round the bay.
      for (let i = 0; i < 9; i++) k.box(-w / 2 + 0.12 + i * 0.22, 6.3, 0.03, 0.1, 0.08, 0.08, ivory)
      // The hipped roof of the bay meets the main slope in a point.
      const slope = (9.45 - 6.5) / (4.9 - set)
      const apex: [number, number, number] = [bay, 6.58 + 1.35 * slope, -1.35]
      bayRoof(k, line4, 6.52, [apex])
      for (const [px, pz] of line4.slice(1, 3))
        k.rod(px, 6.57, pz + 0.1, apex[0], apex[1] + 0.03, apex[2], 0.045, 'metal:#7f8890', 5)
      // Garden wall and railings on the street line, with a gap for the path.
      forecourt(k, fit, -w / 2, w / 2, 'flags:#b7ab98')
      const g = foot(0)
      k.at(0, 0, line, 0, () => {
        const l = x + 0.72,
          r = w / 2
        k.box((l + r) / 2, g + 0.12, -0.1, r - l, 0.42, 0.24, 'stock:#a2957c')
        k.box((l + r) / 2, g + 0.35, -0.1, r - l, 0.07, 0.3, 'stone:#9b917f')
        spears(k, l + 0.04, r - 0.04, -0.1, g + 0.38, 0.78)
        k.box(x, g + 0.08, -0.16, 1.3, 0.24, 0.3, 'stone:#6d675d')
        // The gate stands open against the railing.
        k.at(l, 0, -0.14, Math.PI / 2, () => spears(k, 0.05, 0.75, 0, g + 0.12, 0.95))
      })
      k.box(x, 0.36, 0.16, 1.2, 0.3, 0.34, 'stone:#5e5a54')
      for (let i = 0; i < 9; i++)
        k.ball(
          bay + (i - 4) * 0.27,
          g + 0.3 + (i % 3) * 0.05,
          0.84 - Math.abs(i - 4) * 0.09,
          0.17,
          0.16,
          0.12,
          i % 2 ? '#5d7f3c' : '#48692f'
        )
    }
  )
}

export function victoriaSouth(k: Kit, site: Feature) {
  terrace(k, site, 1, (row) => {
    paintHouse(k, row, nineteenA, ({ w }) => {
      dogtooth(k, w, 6.02)
      // Dark blue bricks at the foot of the wall, then a ring of bricks over the door, and the blind window beside the pipe.
      for (let i = 0; i < 20; i++) {
        const t = (i / 20) * 2 * Math.PI
        k.box(
          1 - w / 2 + 0.38 * Math.cos(t),
          4.95 + 0.38 * Math.sin(t),
          0,
          0.13,
          0.115,
          0.034,
          'stock:#a8a499',
          0,
          0,
          t
        )
      }
      for (const [l, r] of [
        [1.46, 4.84],
        [5.66, w],
      ])
        panel(k, (l + r) / 2 - w / 2, 0.15, 0.006, r - l, 0.42, 'stock:#6f6f75')
      blind(k, 5.25 - w / 2, 0.78, grey)
      k.box(5.25 - w / 2, 5.77, 0.004, 1.1, 0.3, 0.06, white)
      flowers(k, 3 - w / 2, 0.96, 1.3, 19)
    })
    paintHouse(k, row, nineteenB, ({ w }) => {
      dogtooth(k, w, 6.02)
      blind(k, 4.9 - w / 2, 0.8, grey)
      k.box(4.9 - w / 2, 5.77, 0.004, 1.1, 0.3, 0.06, white)
    })
    twenty(k, row)
    twentyOne(k, row)
    twentyTwo(k, row)
    marlborough(k, row)
    grandHouse(
      k,
      row,
      {
        scale: 1,
        house: {
          from: S[5],
          to: S[6],
          datum: 42.5,
          set: 0.95,
          roof: [
            [0.95, 10.65],
            [4.95, 13.65],
            [9, 10.5],
          ],
          wall: gold,
          rear: rear(S[6] - S[5], [1.5, 4.6, 8.1]),
        },
        ironwork: iron,
        railings: iron,
        door: 'enamel:#22338c',
        steps: 'stone:#d2b184',
      },
      ({ w }) => {
        stack(k, -w / 2 + 0.36, -4.2, 0.72, 1.5, 11, 15.1, gold, 'bbb', 0.5)
        stack(k, w / 2 - 0.36, -4.4, 0.66, 1.3, 11, 14.7, gold, 'bb', 0.5)
        // Roof light beside the attic window.
        const s = 3 / 4
        k.box(0.3 * w, 10.72 + 2.1 * s, -2.1, 0.8, 0.07, 0.75, 'metal:#3b4046', Math.atan(s))
        k.box(0.3 * w, 10.76 + 2.1 * s, -2.1, 0.66, 0.05, 0.6, 'glass:#566470', Math.atan(s))
      }
    )
    bayFront(k, row)
    const flues = (
      datum: number,
      u: number,
      z: number,
      d: number,
      top: number,
      pots: string,
      tint = brown,
      wide = 0.62
    ) =>
      k.at(-row.w / 2, row.grade(datum - row.w / 2), 0, 0, () =>
        stack(k, u, z, wide, d, top - 2.6, top, tint, pots, 0.5)
      )
    flues(5, S[1] / 2, -3.3, 1.2, 9.6, 'bbbb', grey)
    // The long wall of flues on No 20 looks over the cottages.
    flues(16, S[1] + 0.32, -3.6, 2.6, 13.1, 'rrrbb', gold)
    flues(16, S[2] - 0.3, -3.7, 1.4, 13, 'bbb', brown)
    flues(28, S[3] + 0.34, -5, 1.5, 12.6, 'bbbb', brown)
    flues(28, S[4] - 0.32, -2.9, 1.2, 12, 'bb', brown)
    flues(49, S[7] - 0.4, -4.3, 1.3, 11.2, 'bb', 'stock:#f3e6c8', 0.75)
    paintWings(k, row, 'south', 1)
  })
  return true
}
