import type { Feature, Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { panel } from '../wallPanel'
import { broadTree } from './castleEndTrees'
import { bar, facade, lights, type Opening } from './kingstonTerraces'
import { as } from './philipsMillParts'
import { lampColumn, pave } from './placeParts'
import { inRow, pipe, roof, run } from './romseyShopParts'
import { frameAt } from './solidSpans'
import { lightBicycle } from './stEdmundsCycles'
import { course, courseRound, foot, plankFence, skin, slab, type Cut, type Part } from './philipsSedleyParts'
import {
  bedHeight,
  beds,
  cycleAt,
  fenceHeight,
  gardenFence,
  lampAt,
  lobby,
  sedley,
  shelterDeep,
  shelters,
  store,
  within,
} from './philipsSedleyPlan'

// Sedley Court, 150 student rooms off Malta Road. The entrance front, the yard before it, the
// glazed stair and the garden fence follow undated pictures of the letting agent, read on
// 26 December 2026 at https://www.studentcrowd.com/hall-l1001035-s1043303-sedley-court-cambridge
// and https://sedleycourt.co.uk/. Roofs, the range before the front and the beds come from the
// height survey flown on 11 December 2019. The other elevations repeat what the pictures show.
const brick = as('gault:#d3b17c'),
  render = '#dcd4c7',
  white = '#e4e6e4',
  cap = 'stone:#cdc6b9',
  metal = 'metal:#71817f',
  sheet = 'metal:#7d8988',
  soffit = '#dfe0dc',
  frame = '#f1f1ee',
  timber = '#8f6748',
  cedar = ['#c5a083', '#bd9678', '#ccaa8e', '#c19b7d', '#b68f72'],
  blue = 'enamel:#1c438c',
  spandrel = 'enamel:#12477d'
const panes = ['glass:#55707f', 'glass:#60798a', 'glass:#4b6473', 'glass:#7d929b']

/** Floors and roofs by place in the frame of the front. */
const sills = [0.92, 4.33, 7.14]
const roofA = (d: number) => 8.7 + 0.19 * (d + 17.4),
  roofB = (d: number) => 10.48 - 0.19 * d,
  roofC = (d: number) => 9.95 - 0.19 * d,
  roofD = (d: number) => 8.1 + 0.19 * (d + 16.7),
  roofE = (d: number) => 10.5 - 0.17 * (d - 18),
  roofT = (d: number) => 11.55 + 0.03 * (d - 4)
const linkAB = 8.95,
  linkCD = 8.5,
  linkTE = 9
/** The low roof between the high ranges is a flat ridge. */
const main = { front: 8.75, ridge: 9.4, back: 8.3, mid: 5, from: 4.6, to: 26 }
const skinTop = 7

const tone = (x: number, i: number) => panes[Math.abs(Math.round(x * 3) + i * 2) % panes.length]
const window = (x: number, floor: number, w = 1.06, h = 1.12, cols = 1, y = sills[floor]): Cut => ({
  x,
  y,
  w,
  h,
  kind: 'lights',
  cols,
  transom: 0.42,
  frame,
  glass: [tone(x, floor), tone(x, floor)],
  ledge: frame,
  depth: 0.075,
})
const rooms = (xs: number[], floors = [0, 1, 2]) => floors.flatMap((i) => xs.map((x) => window(x, i)))
const narrow = (xs: number[], floors = [0, 1]) =>
  floors.flatMap((i) => xs.map((x) => window(x, i, 0.62, 1.26, 1)))
const kitchens = (x: number, floors = [0, 1, 2]) => floors.map((i) => window(x, i, 1.72, 1.12, 2))
const plinth: Part = { y: [0, 0.8], finish: brick }
const rendered: Part[] = [plinth, { y: [0.8], finish: render }]

export function sedleyCourt(k: Kit, site: Feature) {
  if (site.points.length !== 28) return false
  const p = site.points.map((q) => within(sedley, q))
  inRow(k, site, sedley, () => {
    const f = foot(k)
    const grounded = (parts: Part[]) => parts.map((s): Part => (s.y[0] === 0 ? { ...s, y: [f, s.y[1]] } : s))
    const side = (
      i: number,
      tops: Vec2,
      parts: Part[] = rendered,
      openings: Opening[] = [],
      more?: (w: number) => void
    ) =>
      skin(k, p[i], p[(i + 1) % 28], tops, grounded(parts), openings, (w) => {
        if (parts.includes(plinth)) courseRound(k, [0, w], 0.84, cap, openings)
        more?.(w)
      })
    /** Brick up to the second floor, as on the wall towards Malta Road. */
    const skinned = (i: number, tops: Vec2, xs: number[], wide: number[], drains: number[], high = xs) =>
      side(
        i,
        tops,
        [
          { y: [0, skinTop], finish: brick },
          { y: [skinTop], finish: render },
        ],
        [...narrow(xs), ...wide.map((x) => window(x, 0, 1.72, 1.12, 2)), ...rooms(high, [2])],
        (w) => {
          course(k, [0, w], skinTop, cap)
          for (const x of drains) pipe(k, x, f, Math.min(...tops) - 0.05, metal)
        }
      )
    /** End of a range: render, with the brick of the long wall turned round one corner. */
    const end = (i: number, tops: Vec2, corner: 'l' | 'r' | '', x: number, w: number) => {
      const turn = 1.7
      const [l, r] = corner === 'l' ? [turn, w] : corner === 'r' ? [0, w - turn] : [0, w]
      side(
        i,
        tops,
        [
          { x: [l, r], y: [0, 0.8], finish: brick },
          { x: [l, r], y: [0.8], finish: render },
          ...(corner
            ? ([
                { x: corner === 'l' ? [0, turn] : [r, w], y: [0, skinTop], finish: brick },
                { x: corner === 'l' ? [0, turn] : [r, w], y: [skinTop], finish: render },
              ] as Part[])
            : []),
        ],
        kitchens(x),
        () => {
          course(k, [l, r], 0.84, cap)
          if (corner) course(k, corner === 'l' ? [0, turn] : [r, w], skinTop, cap)
        }
      )
    }
    /** Cedar between two ranges, with a glazed stair and a drain. */
    const link = (i: number, top: number, stair: number, drain: number, xs: number[], low = 0) =>
      skin(
        k,
        p[i],
        p[(i + 1) % 28],
        [top, top],
        [
          { y: [low || f, 0.3 + low], finish: brick },
          { y: [0.3 + low], finish: timber, boards: cedar },
        ],
        [
          ...rooms(xs, low ? [1, 2] : [0, 1, 2]),
          ...(stair
            ? [{ x: stair, y: 0.36 + low, w: 1.8, h: top - 0.5 - low, kind: 'open', depth: 0.05 } as Opening]
            : []),
        ],
        () => {
          if (stair) k.at(stair, 0.36 + low, -0.05, 0, () => stairGlass(k, 1.8, top - 0.5 - low, low))
          pipe(k, drain, low || f, top - 0.05, metal)
        }
      )

    // West range, high on the side of the court.
    const [aLow, aHigh] = [roofA(-17.45), roofA(-7.5)]
    skinned(27, [aLow, aLow], [1.6, 4.2, 6.9, 9.4, 12.1, 14.7, 17.3, 19.9, 22.2], [], [8.2, 21.1])
    run(k, p[27], p[0], (w) => {
      // Garden doors under the glazed roof of the ground floor.
      for (const x of [11.4, 14.7, 18.4])
        k.at(x, 0.02, 0.012, 0, () => {
          lights(k, 2.3, 2.3, frame, 3, panes[1], 0.75)
        })
      void w
    })
    end(0, [aLow, aHigh], 'l', 6.6, 9.85)
    side(1, [aHigh, aHigh], rendered, rooms([2.7]))
    side(25, [aHigh, aHigh], rendered, rooms([1.5, 3.9]))
    skin(k, p[2], p[25], [aHigh, aHigh], [{ y: [linkAB - 0.2], finish: white }])
    end(26, [aHigh, aLow], 'r', 3.4, 10.25)
    slab(k, {
      u: [-17.9, 5.5],
      d: [-17.45, -7.4],
      y: [aLow, roofA(-7.4)],
      out: [0.45, 0.45, 0.75, 0.45],
      edge: metal,
      top: sheet,
      under: soffit,
    })
    // The link with the stair, and the store before its far side.
    link(2, linkAB, 1.45, 3.1, [5.4])
    link(24, linkAB, 0, 6.1, [1.6, 4.4], 3.2)
    slab(k, {
      u: [-12.75, 0],
      d: [-7.45, -0.3],
      y: [linkAB, linkAB],
      out: [0, 0.55, 0, 0.45],
      edge: metal,
      top: sheet,
      under: soffit,
      sides: 'rl',
    })
    k.box(-7.9, linkAB + 0.65, 4.7, 1.6, 0.9, 1.6, metal)
    storeRoom(k, f)

    // Entrance front: the end of the north range, the low roof and the end of the east range.
    const front = [3.06, 6.03, 9.02, 11.5, 14.5, 17, 19.9, 22.3, 25.2]
    const piece = (from: number, to: number, top: number, parts: Part[], extra: Opening[] = []) =>
      skin(
        k,
        [from, 0],
        [to, 0],
        [top, top],
        grounded(parts),
        [
          ...rooms(
            front.filter((x) => x > from && x < to).map((x) => x - from),
            [1, 2]
          ),
          ...front
            .filter((x) => x > from && x < to && (x < lobby.roof[0] || x > lobby.roof[1]))
            .map((x) => window(x - from, 0)),
          ...extra,
        ],
        () => {
          for (const [l, r] of [
            [from, Math.min(to, 6.6)],
            [Math.max(from, 24.22), to],
          ])
            if (r > l) course(k, [l - from, r - from], 0.84, cap)
        }
      )
    piece(0, main.from, roofB(0), rendered)
    const screen = (x: number): Opening => ({
      x,
      y: 0.02,
      w: 1.96,
      h: 2.42,
      kind: 'lights',
      cols: 3,
      transom: 2.02,
      frame,
      glass: ['glass:#4a5a60', 'glass:#4a5a60'],
      depth: 0.1,
    })
    const cut = main.from
    piece(
      main.from,
      main.to,
      main.front,
      [
        { x: [0, 12.1 - cut], y: [0, 0.8], finish: brick },
        { x: [0, 12.1 - cut], y: [0.8], finish: render },
        { x: [12.1 - cut, 19.35 - cut], y: [0, 3.4], finish: brick },
        { x: [12.1 - cut, 19.35 - cut], y: [3.4], finish: timber, boards: cedar },
        { x: [19.35 - cut, main.to - cut], y: [0, 0.8], finish: brick },
        { x: [19.35 - cut, main.to - cut], y: [0.8], finish: render },
      ],
      [screen(7.72 - cut), screen(23.1 - cut)]
    )
    piece(main.to, 31.2, roofC(0), rendered)
    for (const x of [6.95, 24.2]) k.at(x, 0, 0, 0, () => pipe(k, 0, 3.4, main.front, metal))
    // Handles and a mat before both doors.
    for (const x of [7.72, 23.1]) {
      k.box(x - 0.06, 1.05, -0.02, 0.03, 0.5, 0.05, 'metal:#c4c6c4')
      k.box(x + 0.06, 1.05, -0.02, 0.03, 0.5, 0.05, 'metal:#c4c6c4')
    }
    lobbyRange(k, f)
    const flat = { edge: metal, top: sheet, under: soffit }
    slab(k, {
      u: [main.from, main.to],
      d: [0, main.mid],
      y: [main.front, main.ridge],
      out: [0.6, 0, 0, 0.35],
      sides: 'fl',
      ...flat,
    })
    slab(k, {
      u: [main.from, 8.3],
      d: [main.mid, 11.8],
      y: [main.ridge, main.back],
      out: [0, 0, 0.4, 0.35],
      sides: 'bl',
      ...flat,
    })
    slab(k, {
      u: [21.3, main.to],
      d: [main.mid, 10.5],
      y: [main.ridge, main.back + 0.2],
      out: [0, 0, 0.4, 0],
      sides: 'b',
      ...flat,
    })

    // North range.
    const bBack = roofB(11.8)
    skin(
      k,
      p[21],
      p[22],
      [bBack, bBack],
      [
        { y: [f, skinTop], finish: brick },
        { y: [skinTop], finish: render },
      ],
      [
        ...narrow([1.8, 5.6, 8.2, 11, 13.6, 16.4, 19, 21.8, 24.6]),
        ...rooms([1.8, 5.6, 8.2, 11, 13.6, 16.4, 19, 21.8, 24.6], [2]).map((o) => ({ ...o, y: 7.08, h: 0.96 })),
      ],
      (w) => {
        course(k, [0, w], skinTop, cap)
        for (const x of [3.9, 14.9]) pipe(k, x, f, bBack - 0.05, metal)
      }
    )
    end(22, [bBack, roofB(-0.8)], 'l', 8.4, 12.6)
    side(23, [roofB(-0.8), roofB(-0.8)], rendered, rooms([1.7, 4.3]))
    skin(k, p[24], [0, 0], [roofB(-0.8), roofB(0)], [{ y: [linkAB - 0.2], finish: white }])
    // White boards close its end above the low roof.
    run(k, [main.from, 0], [main.from, 9.8], () =>
      facade(
        k,
        [
          [0, 8.6],
          [9.8, 8.6],
          [0, roofB(0)],
        ],
        white
      )
    )
    slab(k, {
      u: [-18.45, main.from],
      d: [-0.8, 11.8],
      y: [roofB(-0.8), bBack],
      out: [0.75, 0.5, 0.45, 0.45],
      ...flat,
    })

    // East range.
    const cBack = roofC(10.5)
    side(
      13,
      [cBack, cBack],
      [
        { y: [0, skinTop], finish: brick },
        { y: [skinTop], finish: render },
      ],
      [
        ...narrow([1.9, 4.5, 7.3, 9.9, 12.7, 15.3, 18.1, 20.7, 24.2]),
        ...[1.9, 4.5, 7.3, 9.9, 12.7, 15.3, 18.1, 20.7, 24.2].map((x) => window(x, 2, 1.06, 0.76, 1, 7.08)),
      ],
      (w) => {
        course(k, [0, w], skinTop, cap)
        for (const x of [6, 16.8]) pipe(k, x, f, cBack - 0.05, metal)
      }
    )
    run(k, p[13], p[14], (w) => panel(k, w - 2.35, 8.22, 0, 4.7, 0.62, render))
    end(12, [roofC(1.9), cBack], 'r', 3.2, 8.6)
    side(11, [roofC(1.9), roofC(1.9)], rendered, rooms([1.7, 4.4]))
    skin(k, [31.2, 0], [41.7, 0], [roofC(0), roofC(0)], [{ y: [linkCD - 0.2], finish: white }])
    skin(k, [41.7, 0], [41.7, 1.95], [roofC(0), roofC(1.95)], [{ y: [linkCD - 0.2], finish: white }])
    run(k, [main.to, 10.5], [main.to, 0], () =>
      facade(
        k,
        [
          [3.4, 8.6],
          [10.5, 8.6],
          [10.5, roofC(0)],
        ],
        white
      )
    )
    slab(k, {
      u: [main.to, 41.7],
      d: [0, 10.5],
      y: [roofC(0), cBack],
      out: [0.75, 0, 0.45, 0.5],
      sides: 'fbl',
      ...flat,
    })
    slab(k, {
      u: [41.7, 47.85],
      d: [1.9, 10.5],
      y: [roofC(1.9), cBack],
      out: [0.75, 0.45, 0.45, 0],
      sides: 'frb',
      ...flat,
    })

    // South range and its link, a mirror of the west one.
    link(4, linkCD + 0.1, 5.95, 4.3, [2])
    link(10, linkCD + 0.1, 5, 2.2, [1.2, 8.2])
    slab(k, {
      u: [31.2, 41.7],
      d: [-8.3, 1.9],
      y: [linkCD + 0.1, linkCD + 0.1],
      out: [0, 0.5, 0, 0.55],
      sides: 'rl',
      ...flat,
    })
    for (const u of [34.4, 38.4]) k.box(u, linkCD + 0.75, 4.2, 1.7, 0.9, 1.5, metal)
    const [dLow, dHigh] = [roofD(-16.7), roofD(-7.4)]
    end(6, [dHigh, dLow], 'r', 3.3, 9.3)
    skinned(7, [dLow, dLow], [1.7, 4.3, 7.1, 9.7, 12.5, 15.1, 17.9, 20.3], [], [5.7, 16.5])
    end(8, [dLow, roofD(-8.3)], 'l', 5.6, 8.4)
    side(9, [roofD(-8.3), roofD(-8.3)], rendered, rooms([1.8, 4.6]))
    side(5, [dHigh, dHigh], rendered, rooms([2.3]))
    skin(k, p[10], [31.15, -8.25], [roofD(-8.25), roofD(-8.25)], [{ y: [linkCD - 0.2], finish: white }])
    skin(k, [31.15, -8.25], [31.15, -7.4], [roofD(-8.25), dHigh], [{ y: [linkCD - 0.2], finish: white }])
    slab(k, {
      u: [26.5, 31.15],
      d: [-16.7, -7.4],
      y: [dLow, dHigh],
      out: [0.45, 0, 0.75, 0.45],
      sides: 'fbl',
      ...flat,
    })
    slab(k, {
      u: [31.15, 48.1],
      d: [-16.7, -8.3],
      y: [dLow, roofD(-8.3)],
      out: [0.45, 0.45, 0.75, 0],
      sides: 'frb',
      ...flat,
    })

    // The stair and common rooms in the middle, one floor higher and clad in cedar.
    const [t0, t1] = [roofT(4), roofT(15.4)]
    const boarded = (low: number): Part[] => [{ y: [low], finish: timber, boards: cedar }]
    const wide = (x: number, w: number, cols: number, h = 1.22) => ({
      ...window(x, 2, w, h, cols),
      y: 11.2 - h,
    })
    skin(k, [8.3, 4], [21.3, 4], [t0, t0], boarded(9), [
      wide(2.75, 3.1, 3),
      wide(6.35, 1.3, 1, 0.66),
      wide(10.2, 3.4, 3),
    ])
    skin(k, [21.3, 15.4], [8.3, 15.4], [t1, t1], boarded(8.9), [wide(3, 3.1, 3), wide(9.6, 3.1, 3)])
    skin(k, [8.3, 11.8], [8.3, 4], [roofT(11.8), t0], boarded(8.2), [wide(3.6, 1.8, 2)])
    skin(k, [21.3, 4], [21.3, 10.5], [t0, roofT(10.5)], boarded(8.2), [wide(3.4, 1.8, 2)])
    slab(k, { u: [8.3, 21.3], d: [4, 15.4], y: [t0, t1], out: [0.9, 0.7, 0.6, 0.7], ...flat })
    k.box(12.9, t1 + 0.65, -12.9, 2.6, 0.95, 2.1, metal)
    const back = (i: number, tower: Vec2, low: Vec2, tops: Vec2, xs: number[], door: number) =>
      side(
        i,
        [tops[0], tops[1]],
        [
          { x: tower, y: [0, 0.8], finish: brick },
          { x: tower, y: [0.8, 8.9], finish: render },
          { x: tower, y: [8.9], finish: timber, boards: cedar },
          { x: low, y: [0, 0.8], finish: brick },
          { x: low, y: [0.8, linkTE], finish: render },
        ],
        [
          ...rooms(xs),
          {
            x: door,
            y: 0.02,
            w: 1.05,
            h: 2.2,
            kind: 'door',
            look: 'half',
            paint: '#5d6b6d',
            frame,
            depth: 0.1,
          },
          wide((tower[0] + tower[1]) / 2, 1.8, 2),
        ]
      )
    back(20, [1.6, 5.2], [0, 1.6], [roofT(17), roofT(11.8)], [4.1], 2.5)
    back(14, [0, 4.9], [4.9, 8.5], [roofT(10.5), roofT(19)], [1.4, 7.2], 3.4)
    slab(k, { u: [8.3, 14.8], d: [15.4, 17], y: [linkTE, linkTE], out: [0, 0, 0, 0.45], sides: 'l', ...flat })
    slab(k, { u: [14.8, 21.3], d: [15.4, 19], y: [linkTE, linkTE], out: [0, 0.45, 0, 0], sides: 'r', ...flat })

    // Garden range at the back.
    const eBack = roofE(30)
    side(19, [roofE(17), roofE(17)], rendered, rooms([1.6, 4.1]))
    side(15, [roofE(19), roofE(19)], rendered, rooms([1.7, 4.4]))
    skin(k, [8.3, 17], [14.8, 17], [roofE(17), roofE(17)], [{ y: [linkTE - 0.2], finish: white }])
    skin(k, [14.8, 19], [21.3, 19], [roofE(19), roofE(19)], [{ y: [linkTE - 0.2], finish: white }])
    skin(k, [14.8, 17], [14.8, 19], [roofE(17), roofE(19)], [{ y: [linkTE - 0.2], finish: white }])
    end(16, [roofE(19), eBack], 'r', 4.2, 11)
    skinned(17, [eBack, eBack], [1.8, 4.5, 7.2, 9.8, 12.5, 15.1, 17.8, 20.4, 23], [], [6, 16.4])
    end(18, [eBack, roofE(17)], 'l', 8.2, 13)
    slab(k, {
      u: [2.7, 14.8],
      d: [17, 30],
      y: [roofE(17), eBack],
      out: [0.75, 0, 0.45, 0.45],
      sides: 'fbl',
      ...flat,
    })
    slab(k, {
      u: [14.8, 27.3],
      d: [19, 30],
      y: [roofE(19), eBack],
      out: [0.75, 0.45, 0.45, 0],
      sides: 'frb',
      ...flat,
    })
    veranda(k)
    if (k.scope !== 'building') yard(k)
  })
  return true
}

/** White frame with windows and blue panels, two lights wide. */
function stairGlass(k: Kit, w: number, h: number, low: number) {
  panel(k, 0, h / 2, 0.006, w, h, panes[2])
  const s = 0.075
  const across = (y: number, t = s) => bar(k, [-w / 2, w / 2], [y - t / 2, y + t / 2], [0, 0.06], frame, 'tb')
  for (const x of [s / 2 - w / 2, 0, w / 2 - s / 2])
    bar(k, [x - s / 2, x + s / 2], [0, h], [0, 0.065], frame, 'lr')
  across(s / 2)
  across(h - s / 2)
  // Panels from below each landing up to the window over it.
  for (const sill of sills) {
    const y = sill - 0.36
    if (y < low) continue
    across(y)
    across(y + 0.45, 0.05)
    across(y + 1.22)
    const to = Math.min(h, sill > 7 ? h : y + (sill < 1 ? 3.41 : 2.81))
    const from = y + 1.22
    if (to - from < 0.3) continue
    panel(k, 0, (from + to) / 2, 0.02, w - 0.02, to - from, spandrel)
    across((from + to) / 2, 0.05)
  }
}

/** Brick range with two doors under its lean-to roof, before the entrance front. */
function lobbyRange(k: Kit, f: number) {
  const [l, r] = lobby.box,
    { out } = lobby
  const wide = (x: number): Cut => ({ ...window(x, 0, 3.1, 1.22, 3), y: 1.08 })
  run(k, [l, -out], [r, -out], (w) => {
    skin(k, [0, 0], [w, 0], [2.42, 2.42], [{ y: [f], finish: brick }], [wide(3.55), wide(9)])
    panel(k, w / 2, 2.68, 0, w, 0.52, render)
    // A notice board hangs between the windows. Its text is not readable.
    panel(k, 6.28, 1.95, 0.02, 1.1, 0.72, '#e7eaec')
    pipe(k, 0.12, f, 2.95, metal)
    pipe(k, w - 0.12, f, 2.95, metal)
  })
  for (const [a, b] of [
    [
      [r, -out],
      [r, 0],
    ],
    [
      [l, 0],
      [l, -out],
    ],
  ] as [Vec2, Vec2][])
    run(k, a, b, (w) =>
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, 3.3],
          [0, 3.3],
        ],
        brick
      )
    )
  slab(k, {
    u: lobby.roof,
    d: [-lobby.out, 0],
    y: [2.94, 3.28],
    out: [0.75, 0, 0, 0],
    thick: 0.24,
    edge: metal,
    top: sheet,
    under: soffit,
    sides: 'frl',
  })
  // Standing seams.
  const n = 30,
    tilt = Math.atan2(0.34, lobby.out)
  for (let i = 0; i <= n; i++)
    k.box(
      lobby.roof[0] + 0.03 + ((lobby.roof[1] - lobby.roof[0] - 0.06) * i) / n,
      3.31,
      (lobby.out + 0.75) / 2,
      0.03,
      0.035,
      lobby.out + 0.72,
      metal,
      tilt
    )
}

/** Store with louvred doors at the far side of the north link. */
function storeRoom(k: Kit, f: number) {
  const { from, to, front, back } = store
  const door = (x: number): Opening => ({
    x,
    y: -0.15,
    w: 1.7,
    h: 2.25,
    kind: 'blind',
    paint: '#5d6b6d',
    depth: 0.1,
  })
  skin(
    k,
    [from, back],
    [from, front],
    [2.92, 2.92],
    [{ y: [f], finish: brick }],
    [door(1.6), door(4.1)],
    () => {
      for (const x of [1.6, 4.1])
        for (let i = 0; i < 9; i++) k.box(x, 0.1 + i * 0.22, -0.07, 1.56, 0.03, 0.03, '#4c5a5c')
    }
  )
  skin(k, [to, back], [from, back], [3.5, 2.92], [{ y: [f], finish: brick }])
  skin(k, [from, front], [to, front], [2.92, 3.5], [{ y: [f], finish: brick }])
  const [a, b] = [2.92, 3.5]
  const o = 0.2
  const q = (u: number, d: number, up = 0) =>
    [u, d, a + ((b - a) * (u - from)) / (to - from) + up] as [number, number, number]
  roof(
    k,
    sheet,
    q(from - o, front - 0.05, 0.16),
    q(to, front - 0.05, 0.16),
    q(to, back + 0.12, 0.16),
    q(from - o, back + 0.12, 0.16)
  )
  roof(
    k,
    metal,
    q(from - o, front - 0.05),
    q(to, front - 0.05),
    q(to, front - 0.05, 0.16),
    q(from - o, front - 0.05, 0.16)
  )
  roof(
    k,
    metal,
    q(from - o, back + 0.12),
    q(to, back + 0.12),
    q(to, back + 0.12, 0.16),
    q(from - o, back + 0.12, 0.16)
  )
  roof(
    k,
    metal,
    q(from - o, back + 0.12),
    q(from - o, front - 0.05),
    q(from - o, front - 0.05, 0.16),
    q(from - o, back + 0.12, 0.16)
  )
  roof(
    k,
    soffit,
    q(from - o, back + 0.12),
    q(from, back + 0.12),
    q(from, front - 0.05),
    q(from - o, front - 0.05)
  )
}

/** Lean-to roof on posts before the garden rooms of the west range. */
function veranda(k: Kit) {
  const [l, r] = [-8.2, 2.6],
    front = -20.3,
    wall = -17.45
  slab(k, {
    u: [l, r],
    d: [front, wall],
    y: [2.5, 3.02],
    out: [0.2, 0, 0, 0],
    thick: 0.12,
    edge: metal,
    top: sheet,
    under: soffit,
  })
  for (let i = 0; i < 5; i++) {
    const u = l + 0.1 + ((r - l - 0.2) * i) / 4
    k.box(u, 1.12, -front - 0.05, 0.09, 2.8, 0.09, metal)
  }
  k.box((l + r) / 2, 2.46, -front - 0.05, r - l, 0.1, 0.09, metal)
}

/** Paving, brick beds, cycle shelters, lamp and garden fence. */
function yard(k: Kit) {
  const red = 'herringbone:#c08a78',
    grey = 'herringbone:#8e9093'
  const cells = ([a, b]: Vec2, [c, d]: Vec2, finish: string) => {
    const [n, m] = [Math.ceil((b - a) / 3), Math.ceil((d - c) / 3)]
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        const u = (t: number) => a + ((b - a) * t) / n,
          v = (t: number) => c + ((d - c) * t) / m
        pave(
          k,
          [
            [u(i), -v(j)],
            [u(i + 1), -v(j)],
            [u(i + 1), -v(j + 1)],
            [u(i), -v(j + 1)],
          ],
          0.035,
          finish
        )
      }
  }
  cells([5.7, 26.3], [-4.9, -0.02], red)
  cells([5.7, 7.4], [-20.6, -4.9], red)
  cells([7.4, 23.3], [-20.6, -4.9], grey)
  cells([23.3, 26.3], [-20.6, -4.9], red)
  cells([5.7, 26.3], [-23.1, -20.6], red)
  // Out to the bend of the drive.
  const bend = (...ring: Vec2[]) =>
    pave(
      k,
      ring.map(([u, d]): Vec2 => [u, -d]),
      0.035,
      red
    )
  bend([5.7, -23.1], [8.65, -25.9], [8.5, -28.5], [11.2, -26.5], [11.2, -23.1])
  bend([11.2, -23.1], [11.2, -26.5], [13.8, -24.5], [16, -24.1], [16, -23.1])
  bend([16, -23.1], [16, -24.1], [19.5, -24.1], [20.5, -24.6], [21.5, -25.3], [21.5, -23.1])
  bend([21.5, -23.1], [21.5, -25.3], [23.9, -27.3], [26.3, -27.3], [26.3, -23.1])
  // Pale kerb between the paving and the drive.
  const kerb: Vec2[] = [
    [8.5, 28.5],
    [11.2, 26.5],
    [13.8, 24.5],
    [16, 24.1],
    [19.5, 24.1],
    [20.5, 24.6],
    [21.5, 25.3],
    [23.9, 27.3],
  ]
  for (let i = 1; i < kerb.length; i++) {
    const [[a, z], [b, Z]] = [kerb[i - 1], kerb[i]]
    pave(
      k,
      [
        [a, z],
        [b, Z],
        [b, Z + 0.42],
        [a, z + 0.42],
      ],
      0.04,
      'flags:#c6c2b8'
    )
  }
  for (const { u, d, tree } of beds) {
    const level = k.ground((u[0] + u[1]) / 2, -(d[0] + d[1]) / 2)
    rigid(k, level, () => {
      const [w, l] = [u[1] - u[0], d[1] - d[0]],
        [x, z] = [(u[0] + u[1]) / 2, -(d[0] + d[1]) / 2],
        t = 0.24
      for (const s of [-1, 1]) {
        k.box(x, bedHeight / 2 - 0.15, z + s * (l / 2 - t / 2), w, bedHeight + 0.3, t, brick)
        k.box(x, bedHeight + 0.03, z + s * (l / 2 - t / 2), w + 0.05, 0.06, t + 0.06, cap)
        k.box(x + s * (w / 2 - t / 2), bedHeight / 2 - 0.15, z, t, bedHeight + 0.3, l - 2 * t, brick)
        k.box(x + s * (w / 2 - t / 2), bedHeight + 0.03, z, t + 0.06, 0.06, l - 2 * t, cap)
      }
      k.box(x, bedHeight - 0.03, z, w - 2 * t, 0.1, l - 2 * t, 'grass:#7fa052')
    })
    broadTree(k, {
      at: [tree[0], -tree[1]],
      h: 5.6,
      r: 1.7,
      girth: 0.07,
      clear: 1.9,
      tints: ['#6f8f45', '#7d9b4d', '#5f7f3c', '#88a357'],
      bark: '#7a6d5e',
      limbs: 11,
      sprays: 34,
      size: 0.36,
      tight: 0.85,
    })
  }
  shelters.forEach(({ place, yaw, long, bikes }, n) => {
    const [u, d] = within(sedley, place)
    k.at(u, 0, -d, yaw - sedley.yaw, () => shelter(k, long, bikes, n * 7 + 3))
  })
  const [u, d] = within(sedley, lampAt)
  lampColumn(k, u, -d, Math.PI / 2, 5.4)
  plankFence(
    k,
    gardenFence.map((q): Vec2 => {
      const [x, y] = within(sedley, q)
      return [x, -y]
    }),
    fenceHeight,
    ['#a58560', '#9a7a56', '#b08f69', '#937350', '#a88a66']
  )
  // Red paving under the shelters along the fence.
  const map = (...ring: Vec2[]) =>
    pave(
      k,
      ring.map((q): Vec2 => {
        const [x, y] = within(sedley, q)
        return [x, -y]
      }),
      0.03,
      red
    )
  map([2111.6, 1031.7], [2116, 1031.7], [2116, 1036.7], [2111.6, 1035.4])
  map([2116, 1031.7], [2120.6, 1031.7], [2120.9, 1036.4], [2118.5, 1037.4], [2116, 1036.7])
  map([2120.6, 1031.7], [2125.4, 1030.4], [2126.6, 1033.4], [2120.9, 1036.4])
}

/** Blue steel shelter with a curved clear roof, along local X. */
function shelter(k: Kit, long: number, bikes: number[], seed: number) {
  const f = frameAt([0, 0], 0),
    half = shelterDeep / 2,
    level = k.ground(...f(0, 0))
  rigid(k, level, () => {
    const eave = 2.1,
      rise = 0.3,
      n = 5
    const arc = (i: number): Vec2 => {
      const t = (i / n) * 2 - 1
      return [t * (half + 0.12), eave + rise * (1 - t * t)]
    }
    for (const s of [-1, 0, 1])
      for (const t of [-1, 1]) {
        k.cyl(s * (long / 2 - 0.15), eave / 2 - 0.05, t * (half - 0.15), 0.05, 0.05, eave + 0.1, blue, 8)
        // Brackets under the roof.
        k.rod(
          s * (long / 2 - 0.15),
          eave - 0.42,
          t * (half - 0.15),
          s * (long / 2 - 0.15),
          eave + 0.12,
          t * 0.35,
          0.022,
          blue,
          5
        )
      }
    for (const t of [-1, 1]) k.box(0, eave + 0.02, t * (half - 0.15), long + 0.1, 0.08, 0.06, blue)
    const edge = long / 2 + 0.15
    for (let i = 0; i < n; i++) {
      const [[z, y], [Z, Y]] = [arc(i), arc(i + 1)]
      k.tri([-edge, y, z], [edge, y, z], [edge, Y, Z], '#cfd8da')
      k.tri([-edge, y, z], [edge, Y, Z], [-edge, Y, Z], '#cfd8da')
      // Daylight through the clear sheets, seen from below.
      k.tri([-edge, y - 0.012, z], [edge, Y - 0.012, Z], [edge, y - 0.012, z], 'light:#b4bfc3')
      k.tri([-edge, y - 0.012, z], [-edge, Y - 0.012, Z], [edge, Y - 0.012, Z], 'light:#b4bfc3')
      const m = Math.max(4, Math.round(long / 0.75))
      for (let j = 0; j <= m; j++) {
        const x = -edge + (2 * edge * j) / m,
          end = j === 0 || j === m
        k.rod(x, y, z, x, Y, Z, end ? 0.03 : 0.016, end ? blue : '#aab6ba', 4)
      }
    }
    const steel = blue
    bikes.forEach((count, i) => {
      const x = cycleAt(long, bikes.length, i)
      for (const s of [-1, 1]) k.cyl(x, 0.36, s * 0.36, 0.024, 0.024, 0.8, steel, 6)
      k.rod(x, 0.76, -0.38, x, 0.76, 0.38, 0.024, steel, 6)
      for (let j = 0; j < count; j++)
        k.at(x + (j ? -0.19 : 0.19), 0.02, 0.04 * ((i % 3) - 1), Math.PI / 2 + (j ? Math.PI : 0), () =>
          lightBicycle(k, seed + i * 5 + j * 3)
        )
    })
  })
}
