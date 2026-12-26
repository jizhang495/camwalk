import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { terrain } from '../kit'
import { downpipe, side, type Item } from '../regional/catharineParts'
import { onEdge, onFront, sill, type Bands, type Site } from '../regional/gwydirParts'
import { coat, dim, panel, sheet, type Point } from '../regional/homeFinish'
import {
  cap,
  flatRoof,
  flushDoors,
  gateLeaf,
  item,
  meshFence,
  metalSlope,
  one,
  P,
  peaks,
  ribs,
  steel,
  up,
  white,
} from '../regional/newStreetWorksParts'
import {
  fenceAt,
  fenceLines,
  gateLeaves,
  hoops,
  hut,
  mackayAt,
  mackayId,
  recessAt,
  recessDeep,
  yardFence,
  yardPier,
  yardWall,
} from '../regional/newStreetWorksPlan'
import { boardFence, gardenWall, pave } from '../regional/placeParts'
import { slates } from '../regional/rossParts'
import { mapSite } from '../regional/youngCampusParts'
import type { BuildingDetail } from './types'

// Mackay's, engineers and ironmongers, on the corner of East Road and New Street. The shop is
// shown closed, as in January 2026, with the notice of its move in the windows.
// https://www.geograph.org.uk/photo/8243110 (Hugh Venables, 29 January 2026, closed)
// https://www.geograph.org.uk/photo/732637 (Ben Harris, 21 March 2008, the whole front)
// https://www.geograph.org.uk/photo/3988351 (Kim Fyson, 21 May 2014)
// https://www.geograph.org.uk/photo/4583211 (Hugh Venables, 22 July 2015, New Street and the yard)
// The places along the front come from the picture of 2008: its five windows lie evenly, 4.5 m
// apart. Heights and saw-tooth roofs come from the height survey of 2019. The north side, the
// middle yard and the back of the showroom are estimates.
const dark = coat('gault:#66543f'),
  mixed = coat('gault:#84694c'),
  works = coat('gault:#8b7552'),
  orange = coat('brick:#a5694c'),
  yellow = coat('render:#e6dcb0'),
  slate = coat('slate:#6a625c')
const stone = 'portland:#cbbda1',
  navy = '#20284a',
  film = '#38467f',
  sheeting = 'metal:#b7bbba',
  trim = '#d3d7d7',
  blue = '#2450a0',
  door = '#5d7486'

const pane: Item['paint'] = (k, o) => {
  steel(k, o, { cols: 4, rows: 4 })
  sill(k, o, '#d8cc9f', 0.06, 0.07, 0.07)
}
/** Shop window from the stall riser to the band, covered with printed film. */
function shopWindow(from: number, to: number, panes: number[]): Item {
  return {
    from,
    to,
    top: 2.62,
    deep: 0.14,
    paint: (k, { low, top }) => {
      const z = -0.14,
        riser = 0.42,
        w = to - from,
        mid = (from + to) / 2
      k.box(mid, (low + riser) / 2, z + 0.06, w, riser - low, 0.12, '#1b1c20')
      sheet(k, from, to, riser, top, z + 0.01, 'glass:#59606a')
      // Printed film on the inside of the glass: blue above and below, pale between.
      sheet(k, from + 0.03, to - 0.03, top - 0.42, top - 0.08, z + 0.016, film)
      sheet(k, from + 0.03, to - 0.03, riser + 0.05, riser + 0.36, z + 0.016, film)
      sheet(k, from + 0.03, to - 0.03, riser + 0.36, top - 0.42, z + 0.014, 'glass:#6d7174')
      for (const y of [riser + 0.03, top - 0.04]) k.box(mid, y, z + 0.05, w, 0.08, 0.1, navy)
      for (const x of [from + 0.04, ...panes, to - 0.04]) k.box(x, (riser + top) / 2, z + 0.05, 0.075, top - riser, 0.1, navy)
      const look = { border: false, font: 'Arial,sans-serif', weight: 700, height: 0.86, pixelsPerMetre: 150 }
      k.sign(mid, 1.86, z + 0.105, w - 0.9, 0.42, 'WE HAVE NOW MOVED TO', 'transparent', '#eef0f4', 0, look)
      k.sign(mid, 1.24, z + 0.105, w - 1.1, 0.42, '10 NUFFIELD ROAD', 'transparent', '#eef0f4', 0, look)
    },
  }
}
const recess: Item = {
  from: recessAt[0],
  to: recessAt[1],
  top: 2.62,
  deep: recessDeep,
  lining: '#252b45',
  paint: (k, { x, low, top }) => {
    const z = -recessDeep,
      w = recessAt[1] - recessAt[0] - 0.01
    k.box(x, (low + top) / 2, z + 0.02, w, top - low, 0.04, navy)
    for (const s of [-1, 1]) {
      sheet(k, x + s * 0.55 - 0.4, x + s * 0.55 + 0.4, low + 0.25, 2.05, z + 0.044, 'glass:#2c3038')
      k.box(x + s * 0.12, low + 1.1, z + 0.08, 0.03, 0.5, 0.04, '#b9bcbe')
    }
    sheet(k, x - 1.1, x + 1.1, 2.15, 2.5, z + 0.044, 'glass:#39404a')
    k.box(x, low + 0.014, z / 2, w, 0.025, recessDeep - 0.01, '#8d8578')
  },
}
/** Boards over the two lower windows beside the showroom. */
const boarded: Item['paint'] = (k, { x, w, low, top, deep }) => {
  k.box(x, (low + top) / 2, -deep + 0.03, w, top - low, 0.05, '#dfe2e6')
  sheet(k, x - w / 2 + 0.05, x + w / 2 - 0.05, (low + top) / 2 + 0.15, top - 0.06, -deep + 0.058, film)
}

function front(k: Kit, s: Site) {
  const wall = (a: number, b: number, top: number, bands: Bands, items: Item[] = []) =>
    side(k, s, P([a, 0]), P([b, 0]), {
      tops: top,
      bands,
      phase: a,
      items: items.map((o) => ({ ...o, from: o.from - a, to: o.to - a, paint: (c, p, h) => c.at(-a, 0, 0, 0, () => o.paint(c, { ...p, x: p.x + a }, h)) })),
    })
  // Bay beside the showroom.
  wall(0, 1.2, 6.45, one(dark))
  wall(
    1.2,
    6.35,
    6.45,
    [
      [3.35, mixed],
      [5.85, yellow],
      [99, dark],
    ],
    [
      item(2.75, 1.2, 4.07, 5.5, pane),
      item(4.9, 1.2, 4.07, 5.5, pane),
      item(2.75, 1.7, 1.05, 2.85, boarded),
      item(4.95, 1.7, 1.05, 2.85, boarded),
    ]
  )
  wall(6.35, 8.03, 6.6, one(dark))
  wall(
    8.03,
    29.87,
    6.6,
    [
      [2.62, dark],
      [5.85, yellow],
      [99, dark],
    ],
    [
      shopWindow(8.1, 18, [10.72, 13.1, 15.44]),
      recess,
      shopWindow(20.5, 29.8, [23.1, 25.45, 27.7]),
      ...[10.23, 14.73, 19.24, 23.74, 28.25].map((x) => item(x, 1.6, 4.07, 5.55, pane)),
    ]
  )
  wall(29.87, 30.98, 6.6, one(dark))
  // Mouldings of the yellow band, its two trades and the old name of the works on the brick.
  k.box(18.95, 3.46, 0.03, 21.84, 0.07, 0.06, '#d9ce9f')
  k.box(18.95, 2.67, 0.05, 21.9, 0.1, 0.1, '#cfc391')
  k.box(3.78, 3.38, 0.03, 5.2, 0.07, 0.06, '#d9ce9f')
  const letters = { border: false, font: 'Georgia,serif', weight: 700, tracking: 0.32, height: 0.92, pixelsPerMetre: 200 }
  k.sign(10.7, 3.06, 0.016, 3.6, 0.3, 'ENGINEER', 'transparent', '#33312b', 0, letters)
  k.sign(27.5, 3.06, 0.016, 3.7, 0.3, 'IRONMONGER.', 'transparent', '#33312b', 0, { ...letters, tracking: 0.2 })
  k.sign(19.1, 6.22, 0.016, 9.4, 0.46, 'BRITANNIA IRONWORKS', 'transparent', '#352b22', 0, {
    ...letters,
    tracking: 0.1,
    raised: true,
    pixelsPerMetre: 160,
  })
  // Board of 2026 over the door.
  k.box(19.2, 3.38, 0.09, 4.2, 1.34, 0.14, film)
  k.sign(19.2, 3.46, 0.168, 3.8, 0.96, 'Mackay', film, '#f2f3f7', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 700,
    height: 0.9,
  })
  // Stone parapet, in steps up to the middle.
  for (const [a, b, top] of [
    [7.02, 8.24, 6.92],
    [8.24, 11.35, 7.22],
    [11.35, 26.7, 7.55],
    [26.7, 29.8, 7.22],
    [29.8, 31, 6.92],
  ])
    k.box((a + b) / 2, (6.6 + top) / 2, -0.14, b - a, top - 6.6, 0.36, stone)
  k.box(19, 6.63, 0.02, 24, 0.1, 0.16, 'portland:#b9ab8f')
  k.box(19, 7.24, 0.045, 15.36, 0.08, 0.06, 'portland:#b9ab8f')
  k.box(3.5, 6.5, -0.12, 7.04, 0.1, 0.36, stone)
  for (const x of [7.1, 30.35]) {
    downpipe(k, x, s.grade(x, 0.3), 5.95, 0.1, '#232426', 0.06)
    k.box(x, 6.06, 0.12, 0.3, 0.26, 0.24, '#232426')
  }
  // Behind the front: a flat roof and the rear wall above the yard.
  flatRoof(k, [
    [-0.1, 0.3],
    [24, 0.3],
    [24, 5.6],
    [-0.1, 5.6],
  ], 6.35)
  side(k, s, P([24, 5.6]), P([-0.12, 5.6]), {
    tops: 6.45,
    bands: one(mixed),
    items: [3, 7.5, 12, 16.5, 21].map((x) => item(x, 1.6, 4.1, 5.5, (c, o) => steel(c, o, { cols: 4 }))),
  })
}
/** White panelled showroom with ribbons of windows, the lowest and most northern part. */
function showroom(k: Kit, s: Site) {
  const [l, r, f, b, top] = [-4.4, -0.11, -1.58, 5.4, 5.9],
    pale = coat('board:#e4e8e8')
  const ribbon =
    (parts: number): Item['paint'] =>
    (c, o) => {
      steel(c, o, { cols: parts, rows: 1, tint: '#70777c', glass: 'glass:#515e66' })
    }
  const face = (w: number, parts: number): Item[] => [
    item(w / 2, w - 0.16, 0.75, 1.92, ribbon(parts), { deep: 0.06 }),
    item(w / 2, w - 0.16, 3.5, 4.62, ribbon(parts), { deep: 0.06 }),
  ]
  const joints = (c: Kit, w: number) => {
    const n = Math.max(1, Math.round(w / 1.07))
    for (let i = 1; i < n; i++)
      for (const [y0, y1] of [
        [0.05, 0.73],
        [1.94, 3.48],
        [4.64, top],
      ])
        sheet(c, (w * i) / n - 0.006, (w * i) / n + 0.006, y0, y1, 0.004, '#9aa2a5')
    for (const y of [2.72, 5.3]) sheet(c, 0, w, y - 0.006, y + 0.006, 0.005, '#9aa2a5')
  }
  side(k, s, P([l, f]), P([r, f]), { tops: top, bands: one(pale), items: face(r - l, 4) }, (w) => {
    joints(k, w)
    k.sign(w / 2, 5.2, 0.014, 2.7, 0.44, 'MACKAY', 'transparent', '#33458f', 0, {
      border: false,
      font: 'Georgia,serif',
      height: 0.95,
      tracking: 0.08,
    })
  })
  side(k, s, P([r, f]), P([r, 0]), { tops: top, bands: one(pale), items: face(-f, 1) }, (w) => {
    joints(k, w)
    // Boards of the makers, too worn to read.
    for (const [y, tint] of [
      [3.2, '#e9ecee'],
      [2.75, '#dfe7e4'],
      [2.3, '#eceff0'],
    ] as const)
      k.box(w / 2, y, 0.02, w - 0.35, 0.38, 0.03, tint)
  })
  side(k, s, P([r, 0]), P([r, b]), { tops: top, bands: one(pale), base: 6.3 - 6.4 })
  side(k, s, P([r, b]), P([l, b]), { tops: top, bands: one(pale), items: [item(1.4, 1, undefined, 2.1, flushDoors(1, '#6d7579'))] })
  side(k, s, P([l, b]), P([l, f]), { tops: top, bands: one(pale) }, (w) => joints(k, w))
  flatRoof(k, [[l, f], [r, f], [r, b], [l, b]], top - 0.02)
  for (const [p, q] of [
    [[l, f], [r, f]],
    [[r, f], [r, b]],
    [[r, b], [l, b]],
    [[l, b], [l, f]],
  ] as [Vec2, Vec2][])
    cap(k, p, q, top - 0.02, '#cfd5d6', { high: 0.09, deep: 0.2, out: 0.03 })
}
/** White end to the south with three windows, under a slate roof behind the parapet. */
function southEnd(k: Kit, s: Site) {
  const [l, r, end, eaves, ridge] = [24, 30.98, 12.6, 6.75, 8.05]
  const rough = coat('gault:#a5895f')
  side(
    k,
    s,
    P([r, 0]),
    P([r - 0.06, end]),
    {
      tops: eaves,
      bands: [
        [2.62, rough],
        [99, white],
      ],
      items: [
        item(2.45, 1.75, 4.1, 5.9, (c, o) => (steel(c, o, { cols: 5, rows: 4, tint: '#53585a' }), sill(c, o, '#a67a5b'))),
        item(7, 1.6, 4.25, 5.4, (c, o) => (steel(c, o, { cols: 5, rows: 3, tint: '#53585a' }), sill(c, o, '#a67a5b'))),
        item(10.6, 1.5, 4.25, 5.4, (c, o) => (steel(c, o, { cols: 5, rows: 3, tint: '#53585a' }), sill(c, o, '#a67a5b'))),
      ],
    },
    (w) => {
      k.box(w / 2, eaves - 0.03, 0.03, w, 0.1, 0.14, '#bdbab0')
      downpipe(k, w - 0.3, s.grade(r + 0.3, -end), eaves - 0.1, 0.09, '#7e5b45', 0.05)
    }
  )
  side(k, s, P([r - 0.06, end]), P([l, end]), {
    tops: eaves,
    bands: one(white),
    items: [item(2.1, 1.3, 4.2, 5.5, (c, o) => steel(c, o)), item(4.9, 1.3, 4.2, 5.5, (c, o) => steel(c, o)), item(4.9, 1.1, undefined, 2.15, flushDoors(1, door))],
  })
  side(k, s, P([l, end]), P([l, 0.3]), { tops: eaves, bands: one(mixed) })
  onEdge(k, P([r, 0.3]), P([l, 0.3]), (w) => panel(k, 0, w, 6.3, eaves, 0, mixed))
  const mid = (l + r) / 2,
    a: Vec2 = [mid, 3.1],
    b: Vec2 = [mid, end - 2.4],
    [L, R, F, B] = [l - 0.12, r + 0.1, 0.32, end + 0.12]
  slates(k, s, slate, eaves, up([R, F], eaves), up([R, B], eaves), up(b, ridge), up(a, ridge))
  slates(k, s, slate, eaves, up([L, B], eaves), up([L, F], eaves), up(a, ridge), up(b, ridge))
  k.tri(up([L, F], eaves), up([R, F], eaves), up(a, ridge), 'slate:#8a8078')
  k.tri(up([R, B], eaves), up([L, B], eaves), up(b, ridge), 'slate:#8a8078')
  for (const [p, q] of [
    [up(a, ridge), up(b, ridge)],
    [up([R, F], eaves), up(a, ridge)],
    [up([L, F], eaves), up(a, ridge)],
    [up([R, B], eaves), up(b, ridge)],
    [up([L, B], eaves), up(b, ridge)],
  ])
    k.rod(p[0], p[1] + 0.03, p[2], q[0], q[1] + 0.03, q[2], 0.09, '#9c5f4a', 6)
}

const lerp = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const gap = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const [valley, peak, crestAt] = [5, 6.95, 0.8]
/** Roof line along a wall of length w over n teeth, whose long slopes rise to the north. */
const teeth = (w: number, n: number, back = false) => {
  const line: Vec2[] = [[0, valley]]
  for (let i = 0; i < n; i++) line.push([((i + crestAt) * w) / n, peak], [((i + 1) * w) / n, valley])
  return back ? line.map(([x, y]): Vec2 => [w - x, y]).reverse() : line
}
/** Saw-tooth sheds between two walls that run from south to north. */
function sawtooth(k: Kit, [w0, w1]: Vec2[], [e0, e1]: Vec2[], n: number) {
  for (let i = 0; i < n; i++) {
    const at = (t: number, y: number): [Point, Point] => {
      const [a, b] = [lerp(w0, w1, (i + t) / n), lerp(e0, e1, (i + t) / n)]
      return [
        [a[0], y, a[1]],
        [b[0], y, b[1]],
      ]
    }
    const [a, b] = at(0, valley),
      [d, c] = at(crestAt, peak),
      [f, e] = at(1, valley)
    metalSlope(k, a, b, c, d, sheeting, 0.95, 0.03)
    // Steep north side with its glass.
    k.tri(d, c, e, 'glass:#5f6b70')
    k.tri(d, e, f, 'glass:#5f6b70')
    const long = gap([d[0], d[2]], [c[0], c[2]]),
      bars = Math.round(long / 1.2)
    for (let j = 0; j <= bars; j++) {
      const t = j / bars,
        [p, q] = [d, f].map((v, m) => v.map((x, o) => x + ((m ? e : c)[o] - x) * t))
      k.rod(p[0], p[1], p[2], q[0], q[1], q[2], 0.028, '#c9cccb', 4)
    }
    k.rod(d[0], d[1] + 0.02, d[2], c[0], c[1] + 0.02, c[2], 0.075, trim, 6)
  }
}
/** Grey flashing along the teeth of a wall, in its own frame. */
const flashing = (k: Kit, line: Vec2[]) => {
  for (let i = 1; i < line.length; i++) {
    const [[x, y], [u, v]] = [line[i - 1], line[i]]
    k.box((x + u) / 2, (y + v) / 2 - 0.04, 0.02, Math.hypot(u - x, v - y) + 0.04, 0.17, 0.09, trim, 0, 0, Math.atan2(v - y, u - x))
  }
}
function sheds(k: Kit, b: Feature) {
  const s = mapSite(k, b),
    p = b.points,
    // Ends of the sheds in the west, from the survey.
    west: Vec2[] = [p[1], [1353.4, -349.7], [1351.2, -364.5]],
    north = lerp(p[4], p[5], 0.81)
  sawtooth(k, [west[0], west[1]], [p[2], p[3]], 4)
  sawtooth(k, [west[1], west[2]], [p[4], north], 4)
  // New Street: brown brick with two pairs of doors, under the white edge of the roof.
  side(
    k,
    s,
    p[1],
    p[2],
    {
      tops: valley,
      bands: one(works),
      items: [
        item(3.85, 2.7, undefined, 2.4, flushDoors(2, '#3f6c9a'), { deep: 0.16 }),
        item(16.9, 3.3, undefined, 2.55, flushDoors(2, door), { deep: 0.16 }),
      ],
    },
    (w) => {
      k.box(w / 2, valley - 0.08, 0.12, w + 0.3, 0.2, 0.3, '#e6e9e8')
      for (const [x, wide] of [
        [3.85, 3.1],
        [16.9, 3.8],
      ])
        k.box(x, x < 9 ? 2.52 : 2.68, 0.012, wide, 0.24, 0.05, 'stone:#b1a58c')
      k.box(3.9, 3.25, 0.03, 1.9, 0.75, 0.05, '#dcdedb')
      for (const x of [10.3, 11.4]) downpipe(k, x, -0.3, valley - 0.2, 0.08, '#4a4640', 0.045)
      // Patches of red brick where the beams go in.
      for (const x of [13.6, 16.6, 19.6]) sheet(k, x, x + 0.42, 3.95, 4.2, 0.006, '#8f4c39')
      k.box(19.9, 4.3, 0.16, 0.34, 0.22, 0.24, '#5f666a')
    }
  )
  const yard = teeth(gap(p[2], p[3]), 4)
  side(k, s, p[2], p[3], { tops: valley, bands: one(white) }, (w) => {
    peaks(k, yard, valley, white)
    flashing(k, yard)
    k.box(w - 5, 4.6, 0.12, 0.3, 0.24, 0.2, '#6b7175')
    k.box(0.5, 4.35, 0.12, 0.4, 0.3, 0.2, '#8a9296')
    k.box(w * 0.42, 2.72, 0.02, 1.7, 0.75, 0.05, '#cdd2d2')
  })
  // Sliding door of the northern sheds, under a band of ribbed sheet.
  side(k, s, p[3], p[4], { tops: valley, bands: [[3.98, orange], [99, orange]] }, (w) => {
    ribs(k, 0.05, 8.1, 0.02, 3.95, 0.05, '#56636c', 0.24)
    ribs(k, 0, 8.3, 3.9, valley, 0.12, '#cfd5d6', 0.2)
    k.box(4.15, 3.9, 0.12, 8.3, 0.1, 0.16, '#7b8488')
    k.box(8.2, 2, 0.06, 0.14, 4, 0.12, '#4c555b')
    k.box(w / 2, valley, 0.08, w + 0.2, 0.12, 0.3, trim)
  })
  const lane = teeth(gap(p[4], north), 4)
  side(k, s, p[4], north, { tops: valley, bands: one(orange), phase: 3 }, (w) => {
    peaks(k, lane, valley, orange, 3)
    flashing(k, lane)
    // Old openings filled with brick, and the pipe at the joint.
    for (const x of [2.4, 7.2, 11.6]) {
      panel(k, x - 0.7, x + 0.7, 1.3, 3.1, 0.005, coat('brick:#8f5a42'))
      k.box(x, 3.18, 0.012, 1.7, 0.18, 0.05, 'stone:#b1a58c')
    }
    downpipe(k, w - 0.4, -0.05, valley - 0.1, 0.08, '#3a3b3c', 0.05)
  })
  // Flat-roofed end by Parker's Terrace.
  const low = 5.7,
    end: Vec2[] = [north, p[5], p[6], [1362.4, -373.6], [1361.6, -369.6]]
  for (let i = 0; i < 4; i++)
    side(k, s, end[i], end[i + 1], {
      tops: low,
      bands: one(orange),
      items: i === 1 ? [item(2.9, 2.4, undefined, 2.6, flushDoors(2, door))] : [],
    }, (w) => k.box(w / 2, low, 0.02, w + 0.04, 0.12, 0.24, trim))
  end.forEach((_, i) => {
    if (i < 2) return
    k.tri([end[0][0], low, end[0][1]], [end[i - 1][0], low, end[i - 1][1]], [end[i][0], low, end[i][1]], '#74777a')
  })
  // The north side of the last tooth falls to the flat roof, and ends in a wall beside it.
  side(k, s, end[4], west[2], { tops: valley, bands: one(orange) })
  side(k, s, north, end[4], { tops: low, bands: one(orange), base: valley - 0.3 })
  for (const [a, c] of [
    [west[2], west[1]],
    [west[1], west[0]],
  ]) {
    const line = teeth(gap(a, c), 4, true)
    side(k, s, a, c, { tops: valley, bands: one(works) }, () => {
      peaks(k, line, valley, works)
      flashing(k, line)
    })
  }
  // Lean-to along the west ends, and the low roofs of the middle.
  const lean: Vec2[] = [west[2], [1347.7, -362.6], [1350, -348.3], west[1]],
    [hi, lo] = [4.7, 3.5]
  side(k, s, lean[0], lean[1], { tops: [[0, hi], [gap(lean[0], lean[1]), lo]], bands: one(works) })
  side(k, s, lean[1], lean[2], {
    tops: lo,
    bands: one(works),
    items: [item(3, 1.4, 1.2, 2.5, (c, o) => steel(c, o)), item(7.2, 2.2, undefined, 2.4, flushDoors(2, door)), item(11.4, 1.4, 1.2, 2.5, (c, o) => steel(c, o))],
  })
  side(k, s, lean[2], lean[3], { tops: [[0, lo], [gap(lean[2], lean[3]), hi]], bands: one(works) })
  const lift = ([x, z]: Vec2, y: number): Point => [x, y, z]
  metalSlope(k, lift(lean[1], lo), lift(lean[2], lo), lift(lean[3], hi), lift(lean[0], hi), sheeting)
  const F = (u: number, v: number) => mackayAt(u, v),
    low2 = 3.1
  for (const ring of [
    [F(0, 5.6), p[7], p[6], end[3], end[4]],
    [F(0, 5.6), end[4], west[2], F(24, 5.6)],
    [F(24, 5.6), west[2], lean[1], F(24, 11.2)],
  ])
    ring.forEach((_, i) => {
      if (i > 1) k.tri(lift(ring[0], low2), lift(ring[i - 1], low2), lift(ring[i], low2), '#7d8078')
    })
  for (const [a, c] of [
    [F(24, 11.2), lean[1]],
    [p[6], p[7]],
    [p[7], F(0, 5.6)],
  ])
    side(k, s, a, c, { tops: low2, bands: one(mixed) }, (w) => k.box(w / 2, low2 + 0.03, -0.08, w, 0.1, 0.26, stone))
}
function yard(k: Kit, b: Feature) {
  if (k.scope === 'building') return
  const p = b.points,
    F = (u: number, v: number) => mackayAt(u, v)
  // Wall round the corner of New Street, with a pier at each end and grey gates by the sheds.
  const [start, , gateFrom] = yardWall
  gardenWall(k, yardWall, 2.5, 'stock:#a5916d', 'brick:#8b7a66', 0.24)
  for (const q of [start, gateFrom, yardPier])
    terrain(k, () => k.at(q[0], 0, q[1], Math.atan2(p[0][1] - p[1][1], p[1][0] - p[0][0]), () => k.box(0, 1.3, 0, 0.48, 2.75, 0.48, 'stock:#a5916d')))
  boardFence(k, [gateFrom, yardPier], 2.2, '#3d4246')
  // Railing gate between the white wall and the pier.
  gateLeaf(k, [F(31.02, 0.35), F(31.02, 2.7)], 2, '#5b4a3c')
  // Boards round the open ground behind the showroom.
  boardFence(k, [F(-4.5, -1.35), p[9], p[8], p[7]], 2, '#3a3c3d')
  // Yard on New Street: blue fence and gates, mesh towards the warehouse, white hut.
  meshFence(k, fenceLines[0], yardFence.high, blue)
  meshFence(k, fenceLines[1], yardFence.high, '#5b6063')
  for (const u of [0.2, 8.1]) {
    const [x, z] = fenceAt(u, 0.12)
    terrain(k, () => k.box(x, 1.9, z, 0.16, 3.9, 0.16, blue))
  }
  for (const leaf of gateLeaves) gateLeaf(k, leaf, 2.05, blue)
  const [x, z] = fenceAt(hut.u, hut.v),
    [a, c] = [fenceAt(0), fenceAt(1)]
  terrain(k, () =>
    k.at(x, 0, z, Math.atan2(a[1] - c[1], c[0] - a[0]), () => {
      const [w, d, h] = [hut.wide, hut.deep, hut.high]
      k.box(0, h / 2, 0, w, h + 0.1, d, '#e4e6e2')
      k.box(0, h + 0.04, 0, w + 0.24, 0.12, d + 0.24, '#f0f1ee')
      k.box(-0.9, 1.45, d / 2, 0.95, 0.85, 0.04, '#4b4a44')
      k.box(0.45, 1.02, d / 2, 0.85, 2, 0.04, '#6c6757')
      k.box(0.45, 1.5, d / 2 + 0.01, 0.5, 0.7, 0.04, '#9aa6a8')
      k.box(w / 2, 1.45, 0, 0.04, 0.85, 0.9, '#4b4a44')
    })
  )
  const concrete = 'asphalt:#a9a296',
    tar = 'asphalt:#96928c'
  pave(k, [p[2], [1406.8, -357.6], [1402.3, -370.4], [1396, -371.6], [1387.4, -366], p[4], p[3]], -0.03, concrete)
  // Worn tarmac between the fence and the pavement of the street.
  pave(k, [fenceAt(-0.6), fenceAt(-0.6, -2.4), fenceAt(31.6, -2.4), fenceAt(31.6)], -0.03, tar)
  pave(k, [p[1], p[2], [1377.9, -341.8], [1359, -332.6]], -0.03, tar)
  // The pavement before the shop, up to the kerb of East Road, and round the corner.
  pave(k, [F(31, 0), F(0, 0), F(0, -1.6), F(-9.6, -1.2), F(-9.6, -5), F(34, -5), F(34, 17.3), F(31, 17.3)], -0.03, tar)
  pave(k, [p[0], F(34, 17.3), [1355.6, -333.2], p[1]], -0.03, tar)
  // Ground inside the walls.
  pave(k, [p[0], p[1], [1353.4, -349.7], F(24, 12.6), F(31, 12.6)], -0.02, concrete)
  pave(k, [F(-4.4, 5.4), F(-4.4, -1.4), p[9], p[8], p[7], F(0, 5.6)], -0.02, concrete)
  for (const [u, v] of hoops)
    terrain(k, () =>
      k.at(u, 0, v, -0.8, () => {
        for (const e of [-0.3, 0.3]) k.box(e, 0.36, 0, 0.05, 0.8, 0.05, '#a9afb1')
        k.box(0, 0.77, 0, 0.65, 0.05, 0.05, '#a9afb1')
      })
    )
}

export default {
  id: mackayId,
  name: 'Mackay’s, East Road (closed)',
  aliases: ['Mackays of Cambridge', 'Britannia Ironworks'],
  view: [1334.6, -380.4, 1343.6, -372.5, 4],
  mass: (k, b) => {
    onFront(k, b, 11, (s) => {
      front(k, s)
      showroom(k, s)
      southEnd(k, s)
    })
    sheds(k, b)
    yard(k, b)
    return true
  },
} satisfies BuildingDetail
