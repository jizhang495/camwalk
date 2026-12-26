import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { broadTree } from './castleEndTrees'
import { box4, facade, lights, type Opening } from './kingstonTerraces'
import { as, black, white } from './philipsMillParts'
import { pave, type P3 } from './placeParts'
import { gutter, inRow, lid, pavement, pipe, roof, run, slates } from './romseyShopParts'
import { foot, gableShape, pitch, skin, slab, surface } from './philipsSedleyParts'
import {
  alfred,
  carving,
  centre,
  centreTrees,
  kelly,
  path37,
  patioHouse,
  scouts,
  within,
  workYard,
  yard37,
} from './philipsSedleyPlan'

// The former family centre in Malta Road, the scout hut in Marmora Road, Alfred Court, Kelly Court
// and the Carving Workshop in St Philip's Road and the bungalow behind Belgrave Road. No photograph
// of them was found. Their outlines, roofs and heights are those of the map and of the height
// survey flown on 11 December 2019. Bricks, windows and doors are estimates.
const frame = '#eceae4',
  glass = 'glass:#4f5e67',
  stone = 'stone:#bdb5a3'
const casement = (x: number, y: number, w = 1.2, h = 1.2, cols = 2, more: Partial<Opening> = {}): Opening => ({
  x,
  y,
  w,
  h,
  kind: 'lights',
  cols,
  frame,
  glass: [glass, glass],
  sill: stone,
  depth: 0.08,
  ...more,
})
const door = (x: number, y: number, paint: string, more: Partial<Opening> = {}): Opening => ({
  x,
  y,
  w: 0.98,
  h: 2.08,
  kind: 'door',
  look: 'half',
  paint,
  frame,
  depth: 0.1,
  ...more,
})
/** Upper triangle of a gable in boards, 1 cm before the wall. */
function boardedGable(k: Kit, w: number, low: number, mid: number, peak: number, finish: string) {
  k.tri([0.02, low, 0.012], [w - 0.02, low, 0.012], [mid, peak, 0.012], finish)
  const n = Math.floor((peak - low) / 0.16)
  for (let i = 1; i < n; i++) {
    const t = i / n
    panel(
      k,
      (mid * t + (w * (1 - t) + mid * t)) / 2,
      low + (peak - low) * t,
      0.018,
      w * (1 - t) - 0.08,
      0.014,
      '#b9b7ae'
    )
  }
}
/** Step or ramp before a door, down to the ground. */
function step(k: Kit, x: number, floor: number, w = 1.4, out = 0.9) {
  if (k.scope === 'building') return
  k.box(x, floor - 0.3, out / 2, w, 0.6, out, 'stone:#a9a498')
}

/** The former Malta Road family centre, empty since 2017. */
export function familyCentre(k: Kit, site: Feature) {
  if (site.points.length !== 8) return false
  inRow(k, site, centre, () => {
    const f = foot(k),
      brick = as('gault:#94745a'),
      boards = as('board:#e9e6dc'),
      tiles = as('plain:#5a4338')
    const eaves = 2.6,
      ridge = 4.95,
      mid = 4.5,
      deep = 9.05,
      wing: Vec2 = [13.85, 23.05]
    const win = (x: number, w = 1.8, cols = 3) => casement(x, 0.95, w, 1.2, cols)
    // South front of the long range, the wing before it and the short piece beyond.
    skin(
      k,
      [0, 0],
      [wing[0], 0],
      [eaves, eaves],
      [{ y: [f], finish: brick }],
      [win(1.9), win(5.3), win(8.7), casement(11.4, 1.25, 0.9, 0.9, 1)]
    )
    skin(
      k,
      [wing[0], 0],
      [wing[0], -7.85],
      [eaves, eaves],
      [{ y: [f], finish: brick }],
      [
        {
          x: 1.75,
          y: 0.02,
          w: 1.8,
          h: 2.15,
          kind: 'lights',
          cols: 2,
          frame: '#7c3b34',
          glass: [glass, glass],
          transom: 1.05,
          depth: 0.14,
        },
        win(5.2),
      ]
    )
    skin(
      k,
      [wing[0], -7.85],
      [wing[1], -7.85],
      [eaves, eaves],
      [{ y: [f], finish: brick }],
      [win(2.5, 2.4, 4), win(6.7, 2.4, 4)]
    )
    skin(
      k,
      [wing[1], -7.85],
      [wing[1], 0],
      [eaves, eaves],
      [{ y: [f], finish: brick }],
      [
        win(2),
        { x: 5.6, y: 0.02, w: 2.2, h: 2.15, kind: 'lights', cols: 3, frame, glass: [glass, glass], depth: 0.1 },
      ]
    )
    skin(k, [wing[1], 0], [27.3, 0], [eaves, eaves], [{ y: [f], finish: brick }], [win(2.2)])
    // Gables with boards above the eaves.
    for (const [a, b, wide] of [
      [[27.3, 0], [27.3, deep], 1],
      [[0, deep], [0, 0], 0],
    ] as [Vec2, Vec2, number][])
      run(k, a, b, (w) => {
        const m = wide ? mid : w - mid
        facade(
          k,
          gableShape(w, f, [eaves, eaves], [m, ridge - 0.02]),
          brick,
          wide ? [win(2.4), win(6.5)] : [win(2.6), door(6.4, 0.02, '#7c3b34')]
        )
      })
    skin(
      k,
      [27.3, deep],
      [0, deep],
      [eaves, eaves],
      [{ y: [f], finish: brick }],
      [
        win(2.6),
        win(6.4),
        casement(9.8, 1.3, 0.7, 0.85, 1),
        casement(11.4, 1.3, 0.7, 0.85, 1),
        win(14.8),
        win(18.6),
        door(21.7, 0.02, '#7c3b34'),
        win(24.4),
      ]
    )
    pitch(k, {
      along: 'u',
      from: [0, 27.3],
      span: [0, deep],
      mid,
      eaves: [eaves, eaves],
      ridge,
      over: 0.4,
      verge: [0.18, 0.18],
      finish: tiles,
      barge: boards,
      cap: tiles,
    })
    pitch(k, {
      along: 'd',
      from: [-7.85, mid],
      span: wing,
      mid: (wing[0] + wing[1]) / 2,
      eaves: [eaves, eaves],
      ridge,
      over: 0.4,
      verge: [0, 0],
      hip: [3.2, 0],
      finish: tiles,
      cap: tiles,
    })
    // White eaves boards and gutters.
    const s = (ridge - eaves) / mid,
      low = eaves - 0.4 * s
    const trim = (a: Vec2, b: Vec2) =>
      run(k, a, b, (w) => {
        k.box(w / 2, low - 0.02, 0.37, w, 0.17, 0.03, boards)
        k.box(w / 2, low + 0.02, 0.44, w, 0.1, 0.11, black)
        // Soffit from the wall to the edge.
        k.tri([0, low + 0.02, 0.005], [w, low + 0.02, 0.005], [w, low + 0.02, 0.37], boards)
        k.tri([0, low + 0.02, 0.005], [w, low + 0.02, 0.37], [0, low + 0.02, 0.37], boards)
      })
    trim([0, 0], [wing[0], 0])
    trim([wing[0], 0], [wing[0], -7.85])
    trim([wing[0], -7.85], [wing[1], -7.85])
    trim([wing[1], -7.85], [wing[1], 0])
    trim([wing[1], 0], [27.3, 0])
    trim([27.3, deep], [0, deep])
    // Flat canopy on two posts over the main door in the corner.
    const u = wing[0]
    lid(
      k,
      [
        [u - 2.3, -3.4],
        [u, -3.4],
        [u, -0.1],
        [u - 2.3, -0.1],
      ],
      2.44,
      '#5d6062'
    )
    lid(
      k,
      [
        [u, -3.4],
        [u - 2.3, -3.4],
        [u - 2.3, -0.1],
        [u, -0.1],
      ],
      2.26,
      boards
    )
    k.box(u - 2.3, 2.35, 1.75, 0.05, 0.2, 3.3, boards)
    k.box(u - 1.15, 2.35, 3.4, 2.3, 0.2, 0.05, boards)
    k.box(u - 1.15, 2.35, 0.1, 2.3, 0.2, 0.05, boards)
    for (const d of [0.4, 3.2]) k.box(u - 2.15, 2.26 / 2 - 0.3, d, 0.09, 2.86, 0.09, '#7c3b34')
    if (k.scope !== 'building') {
      // Car park on the west with a path along the front. Their edges are estimates.
      surface(
        k,
        [
          [-17.9, 0.6],
          [-0.05, 0.6],
          [-0.05, 8.6],
          [-17.9, 8.6],
        ],
        'asphalt:#8a8783'
      )
      surface(
        k,
        [
          [-1.6, -1.7],
          [11.5, -1.7],
          [11.5, -0.03],
          [-1.6, -0.03],
        ],
        'flags:#bab4a7'
      )
      surface(
        k,
        [
          [-1.6, -0.03],
          [-0.05, -0.03],
          [-0.05, 0.6],
          [-1.6, 0.6],
        ],
        'flags:#bab4a7'
      )
      surface(
        k,
        [
          [11.5, -3.5],
          [13.82, -3.5],
          [13.82, -0.03],
          [11.5, -0.03],
        ],
        'flags:#bab4a7'
      )
      for (const t of centreTrees) {
        const [u, d] = within(centre, t.at)
        broadTree(k, { ...t.tree, at: [u, -d] })
      }
    }
    k.box(8.6, ridge - 0.02, -mid - 0.7, 0.62, 1.3, 0.62, brick)
    k.box(8.6, ridge + 0.66, -mid - 0.7, 0.74, 0.1, 0.74, stone)
  })
  return true
}

/** The Notts Own Scout Centre. Its plaque dates the opening to 13 September 1975. */
export function scoutHut(k: Kit, site: Feature) {
  if (site.points.length !== 6) return false
  inRow(k, site, scouts, () => {
    const f = foot(k),
      brick = as('gault:#b89a72'),
      boards = as('board:#e6e4da'),
      felt = '#66696a',
      green = '#2f5a41'
    const eaves = 2.68,
      ridge = 3.3,
      mid = 3.3,
      deep = 7.25
    const high = (x: number, w = 1.5, cols = 3) => casement(x, 1.55, w, 0.75, cols, { frame: '#e6e4da' })
    const wall = (a: Vec2, b: Vec2, o: Opening[] = [], more?: (w: number) => void) =>
      skin(k, a, b, [eaves, eaves], [{ y: [f], finish: brick }], o, more)
    // Hall wall to Cyprus Road, then the gable on Marmora Road with the double door.
    wall([0, 0], [14, 0], [high(2.2), high(5.4), high(8.6), high(11.8)])
    const ground = pavement(k, scouts, 14.4, 3) + 0.04
    run(k, [14, 0], [14, deep], (w) => {
      const y = Math.min(0.12, Math.max(ground, -0.2))
      facade(k, gableShape(w, f, [eaves, eaves], [mid, ridge - 0.02]), brick, [
        { x: 4.4, y, w: 1.9, h: 2.12, kind: 'open', depth: 0.12 },
        high(1.6, 1.3, 2),
      ])
      boardedGable(k, w, eaves + 0.04, mid, ridge - 0.05, boards)
      k.at(4.4, y, -0.12, 0, () => {
        panel(k, 0, 1.06, 0.004, 1.9, 2.12, '#e6e4da')
        for (const s of [-1, 1]) {
          k.box(s * 0.455, 1.03, 0.03, 0.87, 2, 0.05, green)
          k.box(s * 0.455, 1.48, 0.058, 0.36, 0.6, 0.012, 'glass:#46505a')
          k.box(s * 0.09, 1.02, 0.08, 0.03, 0.28, 0.05, 'metal:#b9b6aa')
        }
      })
      step(k, 4.4, y, 2.4, 1.1)
      k.box(4.4, 2.5, 0.35, 2.5, 0.08, 0.7, felt)
      k.box(6.3, 1.9, 0.09, 0.16, 0.26, 0.16, '#e6e4da')
    })
    wall(
      [14, deep],
      [-5.6, deep],
      [high(2.4), high(5.6), high(8.8), high(12), casement(16.2, 1.3, 0.7, 0.9, 1)]
    )
    // North side of both roofs, the wall to the pavement and the inner corner.
    run(k, [-5.6, deep], [-5.6, -5.7], (w) => {
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, eaves],
          [w - 2.5, ridge - 0.04],
          [w - 5.45, eaves],
          [w - 5.95, eaves],
          [deep - mid, ridge - 0.02],
          [0, eaves],
        ],
        brick,
        [high(3, 1.3, 2), high(9.9, 1.3, 2)]
      )
    })
    wall([-5.6, -5.7], [0, -5.7], [high(2.8)])
    run(k, [0, -5.7], [0, 0], (w) =>
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, eaves],
          [w - 0.25, eaves],
          [2.5, ridge - 0.04],
          [0, eaves],
        ],
        brick,
        [door(4.1, 0.03, green), high(1.7, 1.3, 2)]
      )
    )
    const cover = { over: 0.22, verge: [0.14, 0.14] as Vec2, finish: felt, barge: boards }
    pitch(k, { along: 'u', from: [-5.6, 14], span: [0, deep], mid, eaves: [eaves, eaves], ridge, ...cover })
    pitch(k, {
      along: 'u',
      from: [-5.6, 0],
      span: [-5.7, -0.1],
      mid: -3.2,
      eaves: [eaves, eaves],
      ridge: ridge - 0.02,
      ...cover,
    })
    const y = eaves - 0.22 * ((ridge - eaves) / mid)
    for (const [a, b] of [
      [
        [0, 0],
        [14.1, 0],
      ],
      [
        [14.1, deep],
        [-5.7, deep],
      ],
      [
        [-5.7, -5.7],
        [0.1, -5.7],
      ],
    ] as [Vec2, Vec2][]) {
      run(k, a, b, (w) => k.box(w / 2, y - 0.06, 0.2, w, 0.16, 0.03, boards))
      run(k, a, b, (w) => k.box(w / 2, y + 0.01, 0.27, w, 0.09, 0.1, black))
    }
    if (k.scope !== 'building') {
      // Paths from both pavements to the doors.
      surface(
        k,
        [
          [14.05, 1.6],
          [18.1, 1.6],
          [18.1, 4.2],
          [14.05, 4.2],
        ],
        'flags:#b5afa3'
      )
      surface(
        k,
        [
          [0.05, -5.9],
          [1.7, -5.9],
          [1.7, -0.7],
          [0.05, -0.7],
        ],
        'flags:#b5afa3'
      )
    }
    run(k, [14, deep], [0, deep], (w) => pipe(k, w - 0.2, f, eaves - 0.1, black))
    run(k, [0, 0], [14, 0], (w) => pipe(k, w - 0.2, f, eaves - 0.1, black))
  })
  return true
}

/** Flats at the south end of the Hemingford Road terrace. */
export function alfredCourt(k: Kit, site: Feature) {
  if (site.points.length !== 6) return false
  inRow(k, site, alfred, () => {
    const f = foot(k),
      cream = as('gault:#c9b88f'),
      red = as('brick:#9a5644'),
      boards = as('board:#e9e6dc'),
      paint = '#3c4a52'
    const wide = 6.12,
      deep = 10.85,
      eaves = 5.95,
      ridge = 8.95,
      mid = 3.06
    const win = (x: number, y: number, w = 1.2, cols = 2) =>
      casement(x, y, w, 1.25, cols, { head: red, shape: 'flat' })
    const bands = (w: number, ...ys: number[]) => {
      for (const y of ys) panel(k, w / 2, y, 0.006, w, 0.15, red)
    }
    // Gable on St Philip's Road, one window over the other and one in the roof.
    run(k, [0, 0], [wide, 0], (w) => {
      facade(k, gableShape(w, f, [eaves, eaves], [mid, ridge - 0.03]), cream, [
        win(1.75, 0.9),
        win(4.4, 0.9),
        win(1.75, 3.6),
        win(4.4, 3.6),
        win(mid, 6.35, 1.3),
      ])
      for (const y of [3.05, 5.75]) panel(k, w / 2, y, 0.006, w, 0.15, red)
    })
    // The long front on Hemingford Road.
    run(k, [0, deep], [0, 0], (w) => {
      facade(k, box4([0, w], [f, eaves]), cream, [
        win(1.8, 0.9),
        win(5.45, 0.9),
        win(9.05, 0.9),
        win(1.8, 3.6),
        win(5.45, 3.6),
        win(9.05, 3.6),
      ])
      bands(w, 3.05, 5.75)
      pipe(k, 0.18, f, eaves - 0.1, black)
    })
    // Its east wall above the yard, the part over the lower wing, and the north gable.
    run(k, [wide, 0], [wide, 5.5], (w) => {
      facade(k, box4([0, w], [f, eaves]), cream, [
        win(2.1, 0.9),
        win(2.1, 3.6),
        casement(4.4, 3.85, 0.6, 0.9, 1),
      ])
      bands(w, 3.05, 5.75)
    })
    run(k, [wide, 5.5], [wide, deep], (w) => facade(k, box4([0, w], [4.6, eaves]), cream))
    run(k, [wide, deep], [0, deep], (w) =>
      facade(k, gableShape(w, f, [eaves, eaves], [w - mid, ridge - 0.03]), cream, [
        casement(1.9, 3.6, 0.9, 1.1, 1),
      ])
    )
    pitch(k, {
      along: 'd',
      from: [0, deep],
      span: [0, wide],
      mid,
      eaves: [eaves, eaves],
      ridge,
      over: 0.2,
      verge: [0.16, 0.02],
      finish: slates,
      barge: boards,
      cap: '#7b4a3a',
    })
    const s = (ridge - eaves) / mid
    gutter(k, [-0.18, deep], [-0.18, 0], eaves - 0.2 * s + 0.05, black)
    gutter(k, [wide + 0.18, 0], [wide + 0.18, 5.4], eaves - 0.2 * s + 0.05, black)
    const tilt = Math.atan(s)
    for (const [d, side] of [
      [2.6, -1],
      [5.45, -1],
      [8.3, -1],
      [2.9, 1],
    ]) {
      const u = side < 0 ? mid * 0.5 : wide - mid * 0.5,
        y = eaves + s * mid * 0.5
      k.box(u, y + 0.03, -d, 0.95, 0.08, 0.8, 'metal:#3b3e41', 0, 0, -side * tilt)
      k.box(u, y + 0.075, -d, 0.8, 0.03, 0.64, 'glass:#5b6973', 0, 0, -side * tilt)
    }

    // Lower wing: two storeys, a low link and two storeys again up to the next house.
    const [front, back] = [5.5, 10.75],
      low = 5.15,
      top = 6.65,
      centreLine = (front + back) / 2
    const high = [
      [wide, 11.7],
      [15.7, 21],
    ] as Vec2[]
    for (const [i, [l, r]] of high.entries()) {
      run(k, [l, front], [r, front], (w) => {
        facade(k, box4([0, w], [f, low]), cream, [
          i ? win(1.5, 0.9) : door(1.4, 0.03, paint, { h: 2.5, leaf: 2.05, w: 1.05, head: red, shape: 'flat' }),
          win(w - 1.6, 0.9),
          win(1.4, 3.5),
          win(w - 1.6, 3.5),
        ])
        bands(w, 3.05)
        if (!i) {
          k.box(1.4, 2.78, 0.45, 1.7, 0.09, 0.9, '#5c6164')
          step(k, 1.4, 0.02)
        }
        pipe(k, i ? 0.15 : w - 0.15, f, low - 0.1, black)
      })
      run(k, [r, back], [l, back], (w) =>
        facade(k, box4([0, w], [f, low]), cream, [
          win(1.5, 0.9),
          win(w - 1.5, 0.9),
          casement(1.5, 3.5, 1.2, 1.15),
          casement(w - 1.5, 3.5, 1.2, 1.15),
        ])
      )
      pitch(k, {
        along: 'u',
        from: [l, r],
        span: [front, back],
        mid: centreLine,
        eaves: [low, low],
        ridge: top,
        over: 0.2,
        verge: [i ? 0.12 : 0, i ? 0 : 0.12],
        finish: slates,
        cap: '#7b4a3a',
        barge: boards,
      })
      gutter(k, [l, front - 0.18], [r, front - 0.18], low - 0.06, black)
      gutter(k, [r, back + 0.18], [l, back + 0.18], low - 0.06, black)
    }
    const gable = (a: Vec2, b: Vec2, base: number) =>
      run(k, a, b, (w) => facade(k, gableShape(w, base, [low, low], [w / 2, top - 0.02]), cream))
    gable([11.7, front], [11.7, back], 2.5)
    gable([15.7, back], [15.7, front], 2.5)
    gable([21, front], [21, back], f)
    // Low link with the store doors.
    run(k, [11.7, front], [15.7, front], (w) =>
      facade(k, box4([0, w], [f, 2.62]), cream, [
        { x: 1.15, y: 0.02, w: 1.5, h: 2.1, kind: 'door', look: 'boards', paint, frame, depth: 0.1 },
        { x: 2.95, y: 0.02, w: 1.5, h: 2.1, kind: 'door', look: 'boards', paint, frame, depth: 0.1 },
      ])
    )
    run(k, [15.7, back], [11.7, back], (w) =>
      facade(k, box4([0, w], [f, 2.62]), cream, [casement(2, 1.1, 1.2, 0.9)])
    )
    pitch(k, {
      along: 'u',
      from: [11.7, 15.7],
      span: [front, back],
      mid: centreLine,
      eaves: [2.62, 2.62],
      ridge: 3.8,
      over: 0.2,
      verge: [0, 0],
      finish: slates,
      cap: '#7b4a3a',
    })
    gutter(k, [11.7, front - 0.18], [15.7, front - 0.18], 2.56, black)
    if (k.scope !== 'building')
      // The yard between both wings and the pavement.
      pave(
        k,
        [
          [wide + 0.05, -5.45],
          [20.9, -5.45],
          [20.9, -1.2],
          [wide + 0.05, -1.2],
        ],
        0.02,
        'herringbone:#a08a80'
      )
  })
  return true
}

/** Three flats in the gap between 57 and 61 St Philip's Road. */
export function kellyCourt(k: Kit, site: Feature) {
  if (site.points.length !== 6) return false
  inRow(k, site, kelly, () => {
    const f = foot(k),
      brick = as('gault:#c4ab7e'),
      soldier = as('brick:#a06a4e'),
      w0 = 6.48
    const eaves = 5.95,
      ridge = 8.15,
      mid = 4.2,
      deep = 8.7
    const floor = pavement(k, kelly, 1.6) + 0.05
    const win = (x: number, y: number, w = 1.5, cols = 3) =>
      casement(x, y, w, 1.2, cols, { head: soldier, shape: 'flat' })
    run(k, [0, 0], [w0, 0], (w) => {
      facade(k, box4([0, w], [f, eaves]), brick, [
        door(0.85, floor, '#30454f', { h: 2.4, leaf: 2.05, head: soldier, shape: 'flat' }),
        door(2.25, floor, '#30454f', { h: 2.4, leaf: 2.05, head: soldier, shape: 'flat' }),
        win(4.7, 0.95, 1.8),
        win(1.55, 3.6),
        win(4.7, 3.6, 1.8),
      ])
      k.box(1.55, floor + 2.55, 0.38, 2.7, 0.09, 0.76, '#5c6164')
      k.box(3.05, floor + 1.35, 0.03, 0.34, 0.42, 0.05, 'metal:#b9bcbb')
      pipe(k, 3.35, f, eaves - 0.12, black)
      if (k.scope !== 'building') k.box(1.55, floor - 0.12, 0.35, 2.6, 0.24, 0.7, 'stone:#a9a498')
    })
    const ends = (a: Vec2, b: Vec2, m: number) =>
      run(k, a, b, (w) => facade(k, gableShape(w, f, [eaves, eaves], [m, ridge - 0.03]), brick))
    ends([w0, 0], [w0, deep], mid)
    ends([0, deep], [0, 0], deep - mid)
    run(k, [w0, deep], [0, deep], (w) =>
      facade(k, box4([0, w], [f, eaves]), brick, [
        win(1.6, 3.6),
        casement(4.7, 3.6, 1.1, 1.1),
        door(5.2, 0.03, '#30454f'),
      ])
    )
    pitch(k, {
      along: 'u',
      from: [0, w0],
      span: [0, deep],
      mid,
      eaves: [eaves, eaves],
      ridge,
      over: 0.22,
      verge: [0.02, 0.02],
      finish: slates,
      cap: '#55575a',
    })
    gutter(k, [0, -0.2], [w0, -0.2], eaves - 0.08, black)
    gutter(k, [w0, deep + 0.2], [0, deep + 0.2], eaves - 0.08, black)
    // Roof lights to the street, and the flat over the rear rooms.
    const s = (ridge - eaves) / mid
    for (const u of [1.8, 4.7]) {
      k.box(u, eaves + 2 * s + 0.03, -2, 0.8, 0.08, 1, 'metal:#3b3e41', Math.atan(s))
      k.box(u, eaves + 2 * s + 0.075, -2, 0.65, 0.03, 0.84, 'glass:#5b6973', Math.atan(s))
    }
    const l = 3.15,
      end = 18.5,
      top = 2.5
    skin(k, [w0, deep], [w0, end], [top, top], [{ y: [f], finish: brick }])
    skin(
      k,
      [w0, end],
      [l, end],
      [top, top],
      [{ y: [f], finish: brick }],
      [{ x: 1.65, y: 0.03, w: 1.7, h: 2.08, kind: 'lights', cols: 2, frame, glass: [glass, glass], depth: 0.1 }]
    )
    skin(
      k,
      [l, end],
      [l, deep],
      [top, top],
      [{ y: [f], finish: brick }],
      [win(1.6, 0.95, 1.2, 2), door(4.4, 0.03, '#30454f'), win(7.6, 0.95, 1.2, 2)]
    )
    slab(k, {
      u: [l, w0],
      d: [deep, end],
      y: [top, top],
      out: [0, 0.08, 0.14, 0.14],
      thick: 0.16,
      edge: '#4a4d4f',
      top: '#6b6e6f',
      under: white,
    })
  })
  return true
}

/** Studio 53A at the head of the lane, two low ranges with a yard behind. */
export function carvingWorkshop(k: Kit, site: Feature) {
  if (site.points.length !== 6) return false
  inRow(k, site, carving, () => {
    const f = foot(k),
      brick = as('gault:#a08c68'),
      old = as('brick:#8f5a47'),
      sheet = 'metal:#7c8081',
      wood = '#3f5650',
      boards = ['#6f5c48', '#665440', '#786450', '#6a5844']
    const valley = 5,
      right = 9.88,
      rear = 12.7,
      split = 6.7
    if (k.scope !== 'building')
      // Concrete from the end of the lane to the doors.
      surface(
        k,
        [
          [0.1, -0.03],
          [0.1, -4.4],
          [1.2, -7.4],
          [7.4, -7.2],
          [7.4, -5.25],
          [4.97, -5.25],
          [4.97, -0.03],
        ],
        'asphalt:#b1aca3'
      )
    // West range: high at the back of the lane, falling to the valley.
    const [high, low] = [3.4, 2.5]
    const ground = pavement(k, carving, 2.5, 0.6) + 0.03
    skin(
      k,
      [0, 0],
      [valley, 0],
      [high, low],
      [{ y: [f], finish: brick }],
      [
        { x: 2.2, y: ground, w: 2.6, h: 2.2, kind: 'open', depth: 0.12, head: old, shape: 'flat' },
        casement(4.3, 1, 0.7, 1, 1, { head: old, shape: 'flat' }),
      ]
    )
    k.at(2.2, ground, -0.12, 0, () => doors(k, 2.6, 2.2, wood))
    skin(k, [0, rear], [0, 0], [high, high], [{ y: [f], finish: brick }])
    skin(k, [valley, rear], [0, rear], [low, high], [{ y: [f], finish: brick }], [casement(2.4, 1.1, 1.2, 1)])
    skin(
      k,
      [valley, split],
      [valley, rear],
      [low, low],
      [{ y: [f], finish: brick }],
      [casement(1.6, 0.9, 1.8, 1.2, 3), door(4.2, 0.02, wood)]
    )
    const fold = (a: P3, b: P3, c: P3, d: P3) => roof(k, sheet, a, b, c, d)
    fold(
      [-0.12, -0.18, high + 0.05],
      [valley, -0.18, low + 0.02],
      [valley, rear + 0.12, low + 0.02],
      [-0.12, rear + 0.12, high + 0.05]
    )
    ribs(k, [-0.12, valley], [-0.18, rear + 0.12], [high + 0.05, low + 0.02], sheet)
    for (const d of [3.1, 6.2, 9.3]) {
      const t = Math.atan2(low - high, valley)
      k.box(2.4, (high + low) / 2 + 0.09, -d, 1.5, 0.07, 0.9, 'glass:#6b7a82', 0, 0, t)
    }
    // East range: one slope rising from the valley to the garden wall.
    const [lip, peak] = [2.55, 3.95]
    const face = -5.2
    skin(
      k,
      [valley, face],
      [right, face],
      [lip, peak],
      [
        { y: [f, 0.7], finish: brick },
        { y: [0.7], finish: '#54463a', boards },
      ],
      [
        {
          x: 1.75,
          y: 0.72,
          w: 2.1,
          h: 1.5,
          kind: 'lights',
          cols: 3,
          frame: wood,
          glass: [glass, glass],
          sill: wood,
          depth: 0.08,
        },
        {
          x: 3.95,
          y: 0.72,
          w: 1.2,
          h: 2.1,
          kind: 'lights',
          cols: 2,
          frame: wood,
          glass: [glass, glass],
          sill: wood,
          depth: 0.08,
        },
      ],
      (w) => {
        // Boards of the sloping top.
        k.tri([0, lip, 0.008], [w, lip, 0.008], [w, peak, 0.008], boards[1])
        for (let i = 1; i < 9; i++) {
          const y = lip + (i * (peak - lip)) / 9
          panel(k, w - (w * (1 - i / 9)) / 2, y, 0.012, w * (1 - i / 9) - 0.04, 0.014, '#54463a')
        }
      }
    )
    skin(
      k,
      [valley, 0],
      [valley, face],
      [lip, lip],
      [{ y: [f], finish: brick }],
      [
        {
          x: 1.6,
          y: Math.max(ground, -0.05),
          w: 1,
          h: 2.05,
          kind: 'door',
          look: 'half',
          paint: wood,
          frame: wood,
          depth: 0.1,
        },
        casement(3.7, 1, 1.5, 1.05, 3, { frame: wood }),
      ]
    )
    skin(k, [right, face], [right, split], [peak, peak], [{ y: [f], finish: brick }])
    skin(
      k,
      [right, split],
      [valley, split],
      [peak, lip],
      [{ y: [f], finish: brick }],
      [casement(1.8, 1, 1.8, 1.2, 3), door(3.7, 0.02, wood)]
    )
    skin(k, [valley, split], [valley, 0], [lip + 0.03, lip + 0.03], [{ y: [low - 0.1], finish: brick }])
    fold(
      [valley, face - 0.18, lip + 0.05],
      [right + 0.12, face - 0.18, peak + 0.09],
      [right + 0.12, split + 0.15, peak + 0.09],
      [valley, split + 0.15, lip + 0.05]
    )
    ribs(k, [valley, right + 0.12], [face - 0.18, split + 0.15], [lip + 0.05, peak + 0.09], sheet)
    for (const d of [-2.6, 1, 4.4]) {
      const t = Math.atan2(peak - lip, right - valley)
      k.box(7.5, (peak + lip) / 2 + 0.12, -d, 1.6, 0.07, 1, 'glass:#6b7a82', 0, 0, t)
    }
    // Eaves boards at the ends of both roofs.
    const edge = (a: P3, b: P3, d: number) =>
      roof(
        k,
        '#4a4138',
        [a[0], d, a[1] - 0.12],
        [b[0], d, b[1] - 0.12],
        [b[0], d, b[1] + 0.06],
        [a[0], d, a[1] + 0.06]
      )
    edge([-0.12, high + 0.02, 0], [valley, low, 0], -0.19)
    edge([-0.12, high + 0.02, 0], [valley, low, 0], rear + 0.13)
    edge([valley, lip + 0.02, 0], [right + 0.12, peak + 0.06, 0], face - 0.19)
    edge([valley, lip + 0.02, 0], [right + 0.12, peak + 0.06, 0], split + 0.16)
    // Yard wall along the north-east corner, with its coping.
    const y = workYard
    for (const [a, b] of [
      [
        [y.to, split],
        [y.to, y.back],
      ],
      [
        [y.to, y.back],
        [valley, y.back],
      ],
    ] as [Vec2, Vec2][]) {
      run(k, a, b, (w) => {
        k.box(w / 2, (y.high + f) / 2, -0.11, w, y.high - f, 0.22, brick)
        k.box(w / 2, y.high + 0.03, -0.11, w, 0.07, 0.3, stone)
      })
    }
    if (k.scope !== 'building')
      pave(
        k,
        [
          [valley, -split],
          [y.to, -split],
          [y.to, -y.back],
          [valley, -y.back],
        ],
        0.03,
        'flags:#b3aea3'
      )
  })
  return true
}
/** Pair of wide boarded doors with glass in the upper half. */
function doors(k: Kit, w: number, h: number, paint: string) {
  panel(k, 0, h / 2, 0.004, w, h, '#2f3331')
  for (const s of [-1, 1]) {
    const x = (s * w) / 4
    k.box(x, h / 2, 0.035, w / 2 - 0.03, h - 0.04, 0.05, paint)
    k.at(x, h * 0.5, 0.062, 0, () => lights(k, w / 2 - 0.3, h * 0.4, paint, 2, glass, h * 0.2))
    for (let i = 1; i < 5; i++)
      k.box(x + (i / 5 - 0.5) * (w / 2 - 0.1), h * 0.25, 0.063, 0.014, h * 0.42, 0.008, '#2c3f3a')
    k.box(s * 0.07, h * 0.46, 0.09, 0.03, 0.3, 0.05, 'metal:#a9aaa6')
  }
}
/** Ribs of a sheet roof, up the slope. */
function ribs(k: Kit, [l, r]: Vec2, [front, back]: Vec2, [a, b]: Vec2, tint: string) {
  const n = Math.round((back - front) / 0.6),
    long = Math.hypot(r - l, b - a),
    tilt = Math.atan2(b - a, r - l)
  for (let i = 0; i <= n; i++)
    k.box(
      (l + r) / 2,
      (a + b) / 2 + 0.012,
      -(front + ((back - front) * i) / n),
      long,
      0.03,
      0.045,
      tint,
      0,
      0,
      tilt
    )
}

/** Bungalow behind 35 Belgrave Road, round a small court open to the south. */
export function belgraveBungalow(k: Kit, site: Feature) {
  if (site.points.length !== 10) return false
  inRow(k, site, patioHouse, () => {
    const f = foot(k, 0.8),
      brick = as('gault:#bfa77a'),
      dark = '#3d4347',
      tiles = slates
    // Report 09/0869/FUL: ridge 2.9 m above the ground, eaves 2.1 m, floor half a metre down.
    const eaves = 2.1,
      ridge = 2.88
    const west: Vec2 = [6.8, 10.95],
      east: Vec2 = [-2.3, 2.4],
      deep = 9.3,
      bar0: Vec2 = [0, 4.5]
    const glassDoor = (x: number, w = 2.2): Opening => ({
      x,
      y: -0.42,
      w,
      h: 2.12,
      kind: 'lights',
      cols: 3,
      frame: dark,
      glass: [glass, glass],
      depth: 0.09,
    })
    const win = (x: number, w = 1.1) => casement(x, 0.55, w, 1.05, 2, { frame: dark })
    const wall = (a: Vec2, b: Vec2, o: Opening[] = []) =>
      skin(k, a, b, [eaves, eaves], [{ y: [f], finish: brick }], o)
    wall(
      [0, 0],
      [10.95, 0],
      [casement(2, 1.1, 0.9, 0.6, 1, { frame: dark }), casement(6.4, 1.1, 0.9, 0.6, 1, { frame: dark })]
    )
    wall([10.95, 0], [10.95, deep], [win(3.1), win(6.9)])
    run(k, [10.95, deep], [6.8, deep], (w) =>
      facade(k, gableShape(w, f, [eaves, eaves], [w / 2, ridge - 0.02]), brick, [win(w / 2, 1.5)])
    )
    wall([6.8, deep], [6.8, 4.5], [glassDoor(2.4)])
    wall([6.8, 4.5], [2.4, 4.5], [glassDoor(2.2, 2.6)])
    wall([2.4, 4.5], [2.4, 9.1], [glassDoor(2.3)])
    run(k, [2.4, 9.1], [-2.3, 9.1], (w) =>
      facade(k, gableShape(w, f, [eaves, eaves], [w / 2, ridge - 0.02]), brick, [win(w / 2, 1.5)])
    )
    run(k, [-2.3, 9.1], [-2.3, 3.85], (w) => {
      facade(k, box4([0, w], [f, eaves]), brick, [
        {
          x: 3.4,
          y: -0.15,
          w: 0.98,
          h: 2.08,
          kind: 'door',
          look: 'half',
          paint: '#33505c',
          frame: dark,
          depth: 0.1,
        },
        win(1.4),
      ])
      k.box(3.4, 2.02, 0.4, 1.5, 0.07, 0.8, dark)
    })
    run(k, [-2.3, 3.85], [0, 3.9], (w) =>
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, ridge - 0.04],
          [0, eaves],
        ],
        brick
      )
    )
    wall([0, 3.9], [0, 0])
    run(k, [0, 4.4], [0, 0], (w) =>
      facade(k, gableShape(w, eaves - 0.02, [eaves, eaves], [w / 2, ridge - 0.02]), brick)
    )
    const mid = (s: Vec2) => (s[0] + s[1]) / 2
    const common = {
      eaves: [eaves, eaves] as Vec2,
      ridge,
      over: 0.25,
      finish: tiles,
      cap: '#55575a',
      barge: dark,
    }
    pitch(k, { along: 'u', from: [0, mid(west)], span: bar0, mid: mid(bar0), verge: [0.12, 0], ...common })
    pitch(k, { along: 'd', from: [0, deep], span: west, mid: mid(west), verge: [0.12, 0.15], ...common })
    pitch(k, {
      along: 'd',
      from: [2.3, 9.1],
      span: east,
      mid: mid(east),
      verge: [0.12, 0.15],
      ...common,
      ridge: ridge - 0.02,
    })
    run(k, [10.95, 0], [6.8, 0], (w) =>
      facade(k, gableShape(w, eaves - 0.02, [eaves, eaves], [w / 2, ridge - 0.02]), brick)
    )
    // The slope of the east wing runs on into the north range, with a small gable beside it.
    const peak = ridge - 0.02
    roof(k, tiles, [0.05, 2.2, peak], [0.05, 3.9, peak], [2.42, 3.9, eaves], [2.42, 2.2, eaves])
    roof(k, brick, [0.02, 2.2, peak - 0.01], [0.02, 3.9, peak - 0.01], [0.02, 3.9, eaves - 0.05])
    if (k.scope !== 'building')
      pave(
        k,
        [
          [2.4, -4.5],
          [6.8, -4.5],
          [6.8, -9.2],
          [2.4, -9.1],
        ],
        0.02,
        'flags:#c4beb1'
      )
    // The yard shared with No. 35, from its archway to the front door. Its edge follows the open
    // ground of the height survey, its surface that under the arch.
    if (k.scope !== 'building') {
      const map = (ring: Vec2[], finish: string) =>
        surface(
          k,
          ring.map((q) => within(patioHouse, q)),
          finish
        )
      map(yard37, 'asphalt:#8f8c88')
      map(path37, 'flags:#c4beb1')
    }
  })
  return true
}
