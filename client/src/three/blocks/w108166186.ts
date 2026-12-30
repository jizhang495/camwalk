import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, sheet } from '../regional/homeFinish'
import {
  basket,
  board,
  door,
  flags,
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  slope,
  stack,
  swanNeck,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { lining } from './displayJoinery'
import { bar, breweryMirror, glass, pendant, roundTable, settle } from './petersfieldBars'
import type { BuildingDetail } from './types'

// The Cambridge Blue, 85 Gwydir Street, once the Dewdrop Inn. White painted
// brick with maroon woodwork, two big stacks and a low annexe on the left.
// Seen on: https://www.geograph.org.uk/photo/7258821 (17 August 2022, from the
// south), https://www.geograph.org.uk/photo/5369325 (22 April 2017, from the
// north, used to scale the openings) and the front view on
// https://theedkins.co.uk/jo/gwydir/blue.htm (undated, for the fascia).
// The rear wing and the flat roofs follow the 2019 survey. No photograph shows
// the garden side, so its doors and windows are estimates. The flags and the
// bunting of August 2022 are left out.
const white = coat('painted:#eeece6'),
  black = coat('painted:#2a2b2e'),
  brick = coat('gault:#9c9072'),
  slates = coat('slate:#6b6660'),
  lead = coat('felt:#63666a')
const maroon = '#5d1c22',
  iron = '#1c1d1f',
  gold = '#d9b45f'
const painted: Bands = [
  [0.5, black],
  [99, white],
]
const plain: Bands = [[99, brick]]
const side = 2.4,
  eaves = 5.8,
  top = 7.9,
  run = 3.4,
  depth = 6.9
const serif = '"Times New Roman",Georgia,serif'

function frame(c: CanvasRenderingContext2D, w: number, h: number, edge: number) {
  c.fillStyle = '#4d1319'
  c.fillRect(0, 0, w, h)
  c.strokeStyle = gold
  c.lineWidth = Math.max(1.5, edge * 0.12)
  c.strokeRect(edge, edge, w - 2 * edge, h - 2 * edge)
  c.fillStyle = gold
  for (const x of [edge, w - edge])
    for (const y of [edge, h - edge]) {
      c.beginPath()
      c.arc(x, y, edge * 0.42, 0, 7)
      c.fill()
    }
}
function fascia(c: CanvasRenderingContext2D, w: number, h: number) {
  frame(c, w, h, h * 0.12)
  c.font = `700 ${h * 0.62}px ${serif}`
  c.fillText('The Cambridge Blue', w * 0.49, h * 0.53, w * 0.62)
  c.font = `italic 600 ${h * 0.27}px ${serif}`
  for (const [x, a, b] of [
    [0.105, 'Free', 'House'],
    [0.9, 'Real', 'Ale'],
  ] as const) {
    c.fillText(a, w * x, h * 0.36)
    c.fillText(b, w * x, h * 0.66)
  }
}
function hanging(c: CanvasRenderingContext2D, w: number, h: number) {
  frame(c, w, h, h * 0.075)
  c.font = `700 ${h * 0.235}px ${serif}`
  ;['The', 'Cambridge', 'Blue'].forEach((line, i) => c.fillText(line, w / 2, h * (0.25 + i * 0.255), w * 0.82))
}
function offLicence(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#f0e49a'
  c.fillRect(0, 0, w, h)
  c.fillStyle = '#b2452a'
  c.font = `italic 700 ${h * 0.155}px ${serif}`
  c.fillText('OFF LICENCE', w / 2, h * 0.17, w * 0.86)
  c.fillRect(w * 0.1, h * 0.275, w * 0.8, h * 0.012)
  c.font = `italic 700 ${h * 0.2}px ${serif}`
  ;['TOLLY', 'COBBOLD', 'ALES'].forEach((line, i) => c.fillText(line, w / 2, h * (0.41 + i * 0.215), w * 0.88))
}

function streetFront(k: Kit, s: Site, w: number) {
  // The annexe is a yard wall with a red clay coping and a roof behind it.
  wall(k, s, [0, 0], [side, 0], { tops: 3.3, bands: [[99, white]] }, () => {
    k.box(1.22, 2.2, 0.03, 0.98, 0.94, 0.05, '#40454a')
    k.box(1.22, 2.2, 0.052, 0.9, 0.86, 0.02, '#53585c')
  })
  k.box(side / 2 - 0.05, 3.35, -0.1, side + 0.1, 0.1, 0.32, '#8d4a3c')
  k.cyl(side / 2 - 0.05, 3.4, -0.1, 0.13, 0.13, side + 0.1, '#96503f', 8, 0, 0, Math.PI / 2)

  const from = (n: number) => w - n
  const step = s.grade(from(4.17), 0.3)
  const uppers = [1.64, 3.4, 4.95, 6.85].map((n) => opening(from(n) - side, 0.86, 3.62, 5.42, 0.13, '#d9d6cf'))
  const lower = [0.94, 2.38, 5.98, 7.3].map((n) => opening(from(n) - side, 0.94, 0.52, 2.56, 0.1, maroon))
  const entry = opening(from(4.17) - side, 0.96, step + 0.04, 2.6, 0.32, '#e4e1d9')
  wall(k, s, [side, 0], [w, 0], { tops: eaves, bands: painted, ops: [...uppers, ...lower, entry] }, (long) => {
    for (const o of uppers) {
      sash(k, o, { frame: maroon, blind: o.low + o.x * 0.02 > 3.7 ? 0.5 : 0.8 })
      sill(k, o, maroon, 0.08, 0.13, 0.07)
    }
    // Wooden boxes stand on the two sills in the middle.
    for (const o of uppers.slice(1, 3)) {
      k.box(o.x, o.low + 0.13, 0.05, o.w + 0.04, 0.24, 0.2, '#6e5a47')
      for (let i = 0; i < 9; i++)
        k.ball(
          o.x + (i - 4) * 0.09,
          o.low + 0.3 + (i % 3) * 0.05,
          0.05 + ((i * 5) % 4) * 0.03,
          0.09,
          0.09,
          0.09,
          i % 2 ? 'foliage:#5e7340' : 'foliage:#7a8b52'
        )
      for (let i = 0; i < 16; i++)
        k.box(
          o.x + (i - 7.5) * 0.052,
          o.low + 0.4 - ((i * 7) % 5) * 0.07,
          0.15 + ((i * 3) % 4) * 0.012,
          0.055,
          0.05,
          0.05,
          ['#e8e3ec', '#a07ab4', '#dcc65a', '#e6dfe8'][i % 4],
          0.4,
          i,
          0.2
        )
    }
    for (const o of lower) {
      // A panelled board fills the foot of each window.
      const upper = { ...o, low: 1 }
      sash(k, upper, { frame: maroon, lights: 1, glass })
      k.box(o.x, 0.76, -0.05, o.w, 0.5, 0.08, maroon)
      sheet(k, o.x - o.w / 2 + 0.09, o.x + o.w / 2 - 0.09, 0.62, 0.9, -0.006, '#4a151a')
      k.box(o.x, 1, 0.01, o.w + 0.06, 0.06, 0.2, maroon)
      sill(k, o, maroon, 0.08, 0.1, 0.06)
    }
    door(k, entry, { paint: '#6a1a22', frame: maroon, over: 0.4, kind: 'glazed', step: '#8a8680', glass })
    const x = entry.x
    k.box(x + 0.08, 3.02, 0.035, 4.36, 0.6, 0.07, '#3f0f14')
    board(k, x + 0.08, 3.02, 0.073, 4.3, 0.55, fascia)
    // Lamps on a rail above the fascia.
    k.box(x + 0.08, 3.42, 0.03, 4.3, 0.035, 0.035, iron)
    for (let i = 0; i < 5; i++) swanNeck(k, x + 0.08 + (i - 2) * 0.92, 3.4, 0.46)
    for (const d of [-0.86, 0.86]) {
      k.box(x + d, 1.72, 0.025, 0.54, 1.1, 0.04, '#6d5a45')
      k.box(x + d, 1.72, 0.045, 0.46, 1.02, 0.02, '#44494c')
    }
    // Round plaques and a small frame between the windows.
    k.cyl(x + 2.52, 1.95, 0.02, 0.17, 0.17, 0.03, '#d9dccf', 16, Math.PI / 2)
    k.cyl(x + 2.52, 1.95, 0.036, 0.12, 0.12, 0.012, '#4d7a5c', 16, Math.PI / 2)
    k.box(x - 2.47, 1.9, 0.03, 0.27, 0.6, 0.04, '#2b2c2d')
    k.cyl(0.32, 2.15, 0.025, 0.24, 0.24, 0.03, '#e8e3d2', 18, Math.PI / 2)
    basket(k, 0.62, 2.95, 0.44)
    basket(k, long - 0.3, 2.95, 0.44)
    k.cyl(0.95, 3.75, 0.12, 0.07, 0.07, 0.14, '#e8e4d8', 8)
    pipe(k, 0.08, 0.05, eaves - 0.2, 0.08, iron)
    // The yellow box sign at the corner of the main house.
    for (const y of [2.78, 3.14]) k.box(-0.02, y, 0.1, 0.05, 0.05, 0.2, iron)
    k.box(-0.02, 2.96, 0.66, 0.12, 0.62, 0.94, '#e6d98d')
    k.at(-0.02, 2.96, 0.66, 0, () => {
      for (const t of [-1, 1]) board(k, t * 0.063, 0, 0, 0.94, 0.62, offLicence, { yaw: (t * Math.PI) / 2 })
    })
    // Hanging sign with a barrel under it.
    const u = from(5.93) - side
    k.box(u, 5.32, 0.6, 0.035, 0.035, 1.26, iron)
    k.rod(u, 5.62, 0.02, u, 5.34, 0.72, 0.014, iron, 5)
    k.box(u, 5.15, 0.03, 0.05, 0.9, 0.04, iron)
    for (const d of [0.3, 1.02]) k.box(u, 5.27, d, 0.02, 0.1, 0.02, iron)
    k.box(u, 4.86, 0.66, 0.06, 0.74, 0.92, '#3f0f14')
    board(k, u, 4.86, 0.66, 0.92, 0.74, hanging, { yaw: Math.PI / 2, sides: 2 })
    for (const [d, r] of [
      [-0.3, 0.15],
      [-0.15, 0.185],
      [0, 0.195],
      [0.15, 0.185],
      [0.3, 0.15],
    ]) {
      k.cyl(u, 4.2, 0.66 + d, r, r, 0.151, '#8a6a47', 14, Math.PI / 2)
      k.cyl(u, 4.2, 0.66 + d * 1.06, r + 0.012, r + 0.012, 0.03, '#35312c', 14, Math.PI / 2)
    }
    for (const d of [0.44, 0.88]) k.box(u, 4.43, d, 0.015, 0.16, 0.015, iron)
  })
}

function mainRoof(k: Kit, s: Site, w: number) {
  const rear = 5.7
  pitch(k, s, [side, 0], [w, 0], {
    eaves,
    run,
    rise: top - eaves,
    out: 0.22,
    ends: [0.08, 0],
    paint: slates,
    trim: '#2f3134',
    gutter: iron,
  })
  pitch(k, s, [w, -depth], [side, -depth], {
    eaves: rear,
    run: depth - run,
    rise: top - rear,
    out: 0.18,
    ends: [0, 0.08],
    paint: slates,
    trim: '#d8d4ca',
    gutter: iron,
  })
  ridge(k, [side - 0.08, top, -run], [w, top, -run])
  const gable: Vec2[] = [
    [0, rear],
    [depth - run, top],
    [depth, eaves],
  ]
  wall(k, s, [side, -depth], [side, 0], { base: 2, tops: gable, bands: plain })
  onEdge(k, [side, -depth], [side, 0], () => verge(k, gable, 0.03, '#b9b3a4', 0.09, 0.07))
  wall(k, s, [w, 0], [w, -depth], {
    base: 2,
    tops: gable.map(([x, y]): Vec2 => [depth - x, y]).reverse(),
    bands: plain,
  })
  // Four red pots stand on the left stack and a fifth on a flue in front of it.
  // Both stacks rise through the slates, clear of the gable.
  stack(k, {
    x: side + 0.85,
    z: -run - 0.1,
    wide: 0.56,
    long: 1.6,
    low: 6.6,
    top: 9.2,
    pots: 4,
    brick,
    clay: '#a8492f',
    tall: 0.42,
  })
  stack(k, {
    x: side + 0.98,
    z: -run + 0.93,
    wide: 0.44,
    long: 0.44,
    low: 6.4,
    top: 9.08,
    pots: 1,
    brick,
    clay: '#9c3a28',
    tall: 0.52,
  })
  stack(k, {
    x: w - 0.32,
    z: -run + 0.1,
    wide: 0.58,
    long: 1.4,
    low: 6.8,
    top: 9.05,
    pots: 2,
    brick,
    clay: '#a04a34',
    tall: 0.55,
  })
  k.rod(w - 0.5, 9, -run - 0.55, w - 0.5, 10.5, -run - 0.55, 0.016, '#8f9294', 5)
}

function rearRooms(k: Kit, s: Site, w: number) {
  const back = -19.55
  // Two-storey wing under its own gable.
  const [l, r, ends, eave, peak] = [4.6, 8.9, -11.6, 5.5, 7.05]
  const c = (l + r) / 2
  wall(k, s, [w, -depth], [r, -depth], { base: 2.8, tops: 5.7, bands: plain })
  wall(k, s, [l, -depth], [side, -depth], { base: 2.8, tops: 5.7, bands: plain })
  const upper = opening(c - l, 1, 3.75, 5.2)
  wall(
    k,
    s,
    [r, ends],
    [l, ends],
    {
      base: 2.8,
      tops: [
        [0, eave],
        [c - l, peak],
        [r - l, eave],
      ],
      bands: plain,
      ops: [upper],
    },
    () => {
      sash(k, upper, { frame: '#e9e5da' })
      sill(k, upper, '#d9d4c6')
    }
  )
  onEdge(k, [r, ends], [l, ends], () =>
    verge(
      k,
      [
        [-0.1, eave - 0.06],
        [c - l, peak + 0.02],
        [r - l + 0.1, eave - 0.06],
      ],
      0.09,
      '#dcd8cd'
    )
  )
  const long = -ends - depth
  for (const [p, q] of [
    [
      [r, -depth],
      [r, ends],
    ],
    [
      [l, ends],
      [l, -depth],
    ],
  ] as [Vec2, Vec2][]) {
    const light = opening(long / 2, 0.85, 3.7, 5)
    wall(k, s, p, q, { base: 2.8, tops: eave, bands: plain, ops: [light] }, () => {
      sash(k, light, { frame: '#e9e5da' })
      sill(k, light, '#d9d4c6')
    })
    const inside = p[0] === r ? ([1.9, 0.12] as Vec2) : ([0.12, 1.9] as Vec2)
    pitch(k, s, p, q, {
      eaves: eave,
      run: c - l,
      rise: peak - eave,
      out: 0.16,
      ends: inside,
      paint: slates,
      trim: '#d8d4ca',
      gutter: iron,
    })
  }
  ridge(k, [c, peak, -depth + 2], [c, peak, ends - 0.12])
  // Bars and kitchen under flat roofs behind a parapet.
  const roof = 2.9,
    rim = 3.4
  slope(
    k,
    s,
    [
      [side, roof, -depth],
      [w, roof, -depth],
      [w, roof, back],
      [side, roof, back],
    ],
    lead,
    roof
  )
  const doors = opening(5.3, 1.7, 0.03, 2.2, 0.14),
    windows = [opening(2.1, 1.5, 0.95, 2.15), opening(8, 1.1, 0.95, 2.15)]
  wall(
    k,
    s,
    [w + 0.2, back - 0.1],
    [0, back],
    {
      tops: [
        [0, rim],
        [w - side, rim],
        [w - side + 0.01, 2.9],
        [w + 0.2, 2.2],
      ],
      bands: plain,
      ops: [doors, ...windows],
    },
    () => {
      for (const d of [-1, 1])
        door(
          k,
          { ...doors, x: doors.x + d * 0.42, w: 0.84 },
          { paint: maroon, frame: maroon, kind: 'glazed', step: d < 0 && '#8a8680' }
        )
      for (const o of windows) {
        lights(k, o, { frame: '#e9e5da', parts: 2, transom: 1.8 })
        sill(k, o, '#d9d4c6')
      }
      k.box((w - side) / 2, rim + 0.03, -0.1, w - side + 0.1, 0.07, 0.34, '#b7afa0')
    }
  )
  const north: [Vec2, Vec2] = [
    [w, 0],
    [w + 0.2, back - 0.1],
  ]
  wall(k, s, north[0], north[1], {
    tops: [
      [0, 1.9],
      [depth, 1.9],
      [depth + 0.01, rim],
      [-back, rim],
    ],
    bands: plain,
  })
  onEdge(k, [w, -depth], north[1], (l) => k.box(l / 2, rim + 0.03, -0.1, l, 0.07, 0.34, '#b7afa0'))
  // Inner faces of the parapet.
  wall(k, s, [side, back + 0.22], [w, back + 0.22], { base: roof, tops: rim, bands: plain })
  wall(k, s, [w - 0.2, back], [w - 0.2, -depth], { base: roof, tops: rim, bands: plain })
  wall(k, s, [side, -depth], [side, back], { base: roof, tops: rim, bands: plain })
  k.box(side - 0.1, rim + 0.03, (back - depth) / 2, 0.3, 0.07, -back - depth, '#b7afa0')
  // Side passage under a lean-to roof.
  wall(k, s, [0, back], [0, 0], {
    tops: [
      [0, 2.2],
      [-back - 0.25, 2.2],
      [-back - 0.24, 3.3],
      [-back, 3.3],
    ],
    bands: plain,
  })
  slope(
    k,
    s,
    [
      [-0.12, 2.16, -0.22],
      [-0.12, 2.16, back - 0.08],
      [side, 3, back - 0.08],
      [side, 3, -0.22],
    ],
    slates,
    2.2
  )
  wall(k, s, [side, -0.22], [0, -0.22], { base: 2, tops: 3.3, bands: plain })
  wall(k, s, [side, back], [side, -depth], { base: 2.8, tops: rim, bands: plain })
  for (const d of [-13.2, -16.4]) {
    k.box(6.6, roof + 0.16, d, 1.5, 0.32, 1.1, '#d6d6d0')
    k.box(6.6, roof + 0.34, d, 1.36, 0.06, 0.96, 'glass:#7f9298')
  }
}

const model: BuildingDetail = {
  id: 'w108166186',
  name: 'The Cambridge Blue',
  aliases: ['The Blue'],
  view: [1495.6, 184.6, 1487.4, 180.2, 3.1],
  mass(k, building) {
    onFront(k, building, 0, (s) => {
      flags(k, s.width)
      streetFront(k, s, s.width)
      // Keep the tall panelled settles against the north wall and
      // the long row of pumps opposite, clear of the narrow annexe.
      const w = s.width - side - 0.21
      k.at(side + 0.06 + w / 2, 0.07, -0.04, 0, () => {
        lining(k, w, 2.72, 8.2, '#b89a71', '#815e42')
        k.at(0.11 - w / 2, 0, -4.7, Math.PI / 2, () => bar(k, 5.29, '#6c4028', 11, 'REAL ALE'))
        k.at(w / 2 - 0.11, 0, -4.2, -Math.PI / 2, () => settle(k, 6.62, '#854233'))
        for (const z of [-1.62, -3.86, -6.22]) {
          k.at(w / 2 - 1.37, 0, z, Math.PI / 2, () => roundTable(k, '#68432e'))
          pendant(k, w / 2 - 1.37, z, 2.72, maroon)
        }
        k.at(-2.67, 0, -1.06, 0.1, () => roundTable(k, '#773633'))
        pendant(k, -2.67, -1.06, 2.72, maroon)
        k.at(0, 0, -8.07, 0, () => settle(k, 3.22, '#854233'))
        // A reminder of the old name over the rear settle.
        k.at(0, 1.813, -8.159, 0, () => breweryMirror(k, 2.48, 'DEWDROP INN'))
        for (const s of [-1, 1]) {
          k.box(s * 1.675, 1.823, -8.109, 0.092, 0.385, 0.089, gold)
          k.box(s * 1.675, 1.698, -7.99, 0.059, 0.058, 0.189, gold)
          k.cyl(s * 1.675, 1.863, -7.903, 0.121, 0.17, 0.269, 'light:#f5d696', 8)
        }
        // A line of brewery plaques above the settle.
        for (let i = 0; i < 8; i++) {
          const z = -1.32 - i * 0.81
          k.cyl(w / 2 - 0.085, 1.84, z, 0.244, 0.244, 0.05, gold, 10, 0, 0, Math.PI / 2)
          k.cyl(
            w / 2 - 0.12,
            1.84,
            z,
            0.194,
            0.194,
            0.031,
            [maroon, '#55644d', '#536776'][i % 3],
            10,
            0,
            0,
            Math.PI / 2
          )
        }
      })
      mainRoof(k, s, s.width)
      rearRooms(k, s, s.width)
    })
    return true
  },
}
export default model
