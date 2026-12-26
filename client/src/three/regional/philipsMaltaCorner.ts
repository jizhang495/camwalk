import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar, box4, facade, lights, pane } from './kingstonTerraces'
import { apron, gutter, inRow, letters, lid, pavement, pipe, roof, run, stack, wallTo } from './romseyShopParts'
import { along, pave } from './placeParts'
import { as, band, corbel, gable, lead, ledge, lit, white } from './philipsMillParts'
import { malta, maltaCorner } from './philipsMillPlan'

// 286 and 286A Mill Road, at the west corner of Malta Road.
// 30 August 2021, front and corner: https://capturingcambridge.org/mill-road-area/mill-road/286-mill-road/
// 3 March 2023 and 3 October 2020, the side on Malta Road with the stores behind:
// https://www.geograph.org.uk/photo/7640156 and https://www.geograph.org.uk/photo/6927553
// Heights come from the 2019 survey. The back towards the gardens is an estimate.
// The photographs show a paler brick than the scan, so its walls are drawn brighter by `pale`.
const brick = 'stock:#f7f9ec',
  pale = 1.68,
  shade = as('gault:#a99578'),
  garden = as('brick:#8a6652'),
  tiles = as('plain:#5c4a3f'),
  warm = as('plain:#735042'),
  bright = as('plain:#8a5442'),
  maroon = '#6f5047',
  deep = '#4e3b37',
  tarmac = 'asphalt:#a29c95',
  curtain = 'glass:#aaa79c'
const eaves = 5.6,
  ridge = 8,
  mid = 3.85,
  rear = 7.8
const long = 15.11
// Corners of the upper floors behind the front, from the west end of the main range.
const corner: Vec2 = [1.13, 6.33],
  step: Vec2 = [2.43, 6.37],
  back: Vec2 = [3.19, 7.86]

export function maltaHouse(k: Kit, site: Feature) {
  if (site.points.length !== 10) return false
  inRow(k, site, maltaCorner, () => {
    const foot = k.scope === 'building' ? -0.12 : -0.5,
      grade = (u: number, out = 0.3) => pavement(k, maltaCorner, u, out)
    lit(k, brick, pale, () => {
      front(k, foot, grade)
      side(k, foot)
      roofs(k)
      shop(k, foot, grade(0.8, 0.6))
      bay(k, foot)
      store(k, foot)
      yard(k, foot, grade)
    })
    apron(k, [-1.7, long + 0.5], 4.1, tarmac)
    if (k.scope !== 'building')
      pave(
        k,
        [
          [-1.7, -0.05],
          [0.05, -0.05],
          [1.18, -6.33],
          [0.3, -6.4],
        ],
        -0.034,
        tarmac
      )
  })
  return true
}

function front(k: Kit, foot: number, grade: (u: number) => number) {
  const frame = '#efefec',
    glass: [string, string] = [curtain, curtain]
  wallTo(k, [0, 0], [long, 0], [foot, eaves], brick, [
    { x: 2.85, y: 3.98, w: 1.68, h: 1.5, kind: 'lights', cols: 2, transom: 0.98, frame, glass, sill: frame },
    { x: 7.5, y: 4.02, w: 1.25, h: 1.44, kind: 'lights', cols: 2, transom: 0.95, frame, glass, sill: frame },
    { x: 12.2, y: 4.05, w: 1.5, h: 1.42, kind: 'lights', cols: 3, transom: 1.02, frame, glass, sill: frame },
    // The doors of the two houses stand side by side.
    {
      x: 8.95,
      y: grade(8.95) + 0.06,
      w: 1,
      h: 2.72,
      kind: 'door',
      leaf: 2.1,
      paint: '#6b3f38',
      frame: maroon,
      depth: 0.12,
    },
    {
      x: 10.16,
      y: grade(10.16) + 0.06,
      w: 1,
      h: 2.62,
      kind: 'door',
      leaf: 2.05,
      look: 'half',
      paint: '#202327',
      frame: '#202327',
      head: 'stone:#9b917c',
      shape: 'flat',
      depth: 0.12,
    },
  ])
  for (const x of [8.95, 10.16]) k.box(x, grade(x) - 0.02, 0.12, 1.12, 0.15, 0.34, 'stone:#a29b8d')
  k.box(long / 2, eaves - 0.16, 0.05, long, 0.17, 0.1, '#33302e')
  pipe(k, 4.62, 3.7, eaves - 0.1, 'metal:#9b9c98')
}

function side(k: Kit, foot: number) {
  // East wall on Malta Road, askew to the front.
  run(k, corner, [0, 0], (w) => {
    facade(k, box4([0, w], [foot, eaves]), brick, [
      {
        x: w - 3.45,
        y: 1.22,
        w: 1.12,
        h: 0.94,
        kind: 'lights',
        cols: 1,
        transom: 0.6,
        frame: '#eeeeea',
        glass: ['glass:#8f938f', curtain],
        sill: '#7c7467',
      },
    ])
    k.box(w / 2, eaves - 0.16, 0.05, w, 0.17, 0.1, '#33302e')
    const dark = 'metal:#4a4a48'
    k.rod(w - 0.6, 4.1, 0.07, w - 4.75, 3.32, 0.07, 0.04, dark, 6)
    k.rod(w - 4.75, 3.32, 0.07, 0.34, 3.05, 0.07, 0.04, dark, 6)
    pipe(k, 0.34, foot, eaves - 0.12, 'metal:#a3a4a0')
    k.box(w - 2.3, 5.05, 0.03, 0.14, 0.16, 0.08, '#4a3a35')
    k.box(w - 2.05, 5.12, 0.03, 0.12, 0.14, 0.08, '#4a3a35')
  })
  wallTo(k, step, corner, [foot, eaves], brick)
  run(k, back, step, (w) => {
    facade(k, box4([0, w], [foot, eaves]), brick, [
      {
        x: 0.92,
        y: 4.2,
        w: 0.55,
        h: 0.95,
        kind: 'lights',
        cols: 1,
        transom: 0.5,
        frame: '#eeeeea',
        sill: '#7c7467',
      },
    ])
    pipe(k, 1.45, foot, eaves - 0.1, 'metal:#a3a4a0')
  })
  // Back and west end.
  const low = 3.2
  wallTo(k, [6.1, 7.8], back, [foot, eaves], brick)
  wallTo(k, [15.2, 7.71], [13.5, 7.76], [foot, eaves], brick)
  gable(k, [long, 0], [15.2, 7.71], [foot, eaves, eaves], [mid, ridge - 0.03], brick)
  // Rear wing over the stores.
  const wing = 5.3
  run(k, [6.1, 11.5], [6.1, 7.7], (w) => {
    facade(k, box4([0, w], [low, wing]), brick)
    pane(k, 1.7, 3.75, 0.95, 1.25)
  })
  run(k, [13.5, 7.7], [13.5, 11.55], (w) => {
    facade(k, box4([0, w], [foot, wing]), brick)
    pane(k, 2, 3.75, 0.95, 1.25)
    pane(k, 2, 1, 0.95, 1.25)
  })
  gable(k, [13.5, 11.55], [6.1, 11.5], [foot, wing, wing], [3.7, 7.62], brick)
  run(k, [13.5, 11.55], [6.1, 11.5], () => pane(k, 3.7, 3.85, 1.1, 1.25))
}

function roofs(k: Kit) {
  const y = eaves - 0.15,
    a: Vec2 = [-0.24, -0.22],
    b: Vec2 = [0.92, 6.55],
    c: Vec2 = [2.3, 6.59],
    d: Vec2 = [3.06, 8.06],
    e: Vec2 = [long + 0.2, rear + 0.2],
    f: Vec2 = [long + 0.11, -0.22],
    peak: [number, number, number] = [4.4, mid, ridge],
    end: [number, number, number] = [long + 0.17, mid, ridge]
  const low = ([u, v]: Vec2): [number, number, number] => [u, v, y]
  roof(k, tiles, low(a), low(f), end, peak)
  roof(k, warm, low(b), low(a), peak)
  roof(k, warm, low(c), low(b), peak)
  roof(k, warm, low(d), low(c), peak)
  roof(k, tiles, low(e), low(d), peak, end)
  // Soffit and gutters below the eaves.
  const under = eaves - 0.17
  lid(
    k,
    [
      [0, 0],
      [long, 0],
      [long, -0.2],
      [-0.22, -0.2],
    ],
    under,
    '#4b4541'
  )
  lid(k, [[0, 0], [-0.22, -0.2], [0.92, 6.55], corner], under, '#4b4541')
  gutter(k, [-0.2, -0.17], [long + 0.1, -0.17], y + 0.02, 'metal:#8d8f8c')
  gutter(k, [0.95, 6.5], [-0.2, -0.17], y + 0.02, 'metal:#8d8f8c')
  gutter(k, [2.32, 6.54], [0.95, 6.5], y + 0.02, 'metal:#8d8f8c')
  gutter(k, [3.1, 8.0], [2.32, 6.54], y + 0.02, 'metal:#3b3c3c')
  gutter(k, [long + 0.1, 7.93], [3.1, 8.0], y + 0.02, 'metal:#3b3c3c')
  // Hips and ridge in half round tiles.
  const cap = (p: [number, number, number], q: [number, number, number]) =>
    k.rod(p[0], p[2] + 0.01, -p[1], q[0], q[2] + 0.01, -q[1], 0.09, '#7b4b3c', 6)
  cap(peak, end)
  for (const p of [a, b, d]) cap(low(p), peak)
  // Rear wing, whose ridge dies into the back slope.
  const wing = 5.15,
    top = 7.65,
    axis = 9.8,
    slope = (ridge - y) / (rear + 0.2 - mid),
    meet = mid + (ridge - top) / slope,
    [l, r] = [5.88, 13.72],
    run2 = (top - wing) / (axis - l),
    // Where the eaves of the main range cut the slopes of the wing.
    cut = rear + 0.2,
    inner = (top - y) / run2,
    s = 11.72
  roof(k, tiles, [l, s, wing], [axis, s, top], [axis, meet, top], [axis - inner, cut, y], [l, cut, wing])
  roof(k, tiles, [axis, s, top], [r, s, wing], [r, cut, wing], [axis + inner, cut, y], [axis, meet, top])
  roof(k, tiles, [l, cut, wing], [axis - inner, cut, y], [l, cut - 0.3, y])
  cap([axis, meet, top], [axis, s, top])
  gutter(k, [l, s], [l, cut], wing + 0.02, 'metal:#3b3c3c')
  gutter(k, [r, cut], [r, s], wing + 0.02, 'metal:#3b3c3c')
  stack(k, [long - 0.42, mid + 0.35], [6.9, 9.35], [0.62, 1.2], 4, shade, '#8a4335')
}

/** Shop on the corner, one storey high before the house, with its door in the splay. */
function shop(k: Kit, foot: number, ground: number) {
  const line = malta.shop,
    [low, high] = [3.17, 3.62]
  // Sides at both ends of the front.
  wallTo(k, line[0], line[1], [foot, low], brick)
  wallTo(k, line[3], line[4], [foot, low], brick)
  const sill = ground + 0.05
  run(k, line[1], line[2], (w) => {
    facade(k, box4([0, w], [foot, low]), brick, [
      {
        x: 1.09,
        y: sill,
        w: 1.24,
        h: low - sill - 0.02,
        kind: 'door',
        leaf: 2.36,
        paint: deep,
        frame: deep,
        depth: 0.1,
      },
    ])
    k.at(1.09, sill, -0.1, 0, () => {
      // Broad frame, rail over the door, letter plate and handle.
      for (const s of [-1, 1]) k.box(s * 0.545, (low - sill) / 2, 0.045, 0.15, low - sill, 0.12, deep)
      k.box(0, low - sill - 0.11, 0.05, 1.24, 0.22, 0.13, deep)
      k.box(0, 2.4, 0.045, 0.98, 0.09, 0.11, deep)
      panel(k, 0, 1.04, 0.05, 0.27, 0.075, '#e4e2da')
      bar(k, [-0.44, -0.41], [0.9, 1.2], [0, 0.09], 'metal:#c9c9c4', 'lrtb')
      letters(k, '286A', [0, 2.23, 0.046], [0.3, 0.13], ['transparent', '#e6e4dc'], {
        height: 0.8,
        weight: 500,
      })
    })
    k.box(1.09, sill - 0.05, 0.06, 1.3, 0.1, 0.2, 'stone:#8d877c')
    // Pilaster on the corner.
    k.box(0.12, (foot + low) / 2, 0.03, 0.17, low - foot, 0.1, maroon)
    k.box(0.12, foot + 0.42, 0.045, 0.2, 0.36, 0.1, maroon)
  })
  run(k, line[2], line[3], (w) => {
    facade(k, box4([0, w], [foot, low]), brick, [
      { x: 1.95, y: 1.14, w: 2, h: 1.7, kind: 'open', depth: 0.09, sill: '#5b4a42' },
    ])
    k.at(1.95, 1.14, -0.09, 0, () => {
      panel(k, 0, 0.45, 0.03, 2, 0.9, maroon)
      bar(k, [-1, 1], [0.88, 0.93], [0, 0.05], '#4b2825', 't')
      panel(k, 0, 1.03, 0.02, 2, 0.22, 'glass:#5d6a6c')
      k.at(0, 1.13, 0, 0, () => lights(k, 2, 0.57, '#c4c8c8', 2, 'glass:#6d7a7c'))
    })
    k.box(3.22, 2.52, 0.03, 0.14, 0.2, 0.06, maroon)
    k.box(w - 0.09, (foot + low) / 2, 0.012, 0.05, low - foot, 0.05, 'metal:#9b9c98')
  })
  // Fascia with a leaded cornice, and a flat roof behind it.
  band(k, line, [low, high], 0.06, maroon)
  ledge(k, line, [low - 0.02, low + 0.05], [0, 0.1], deep)
  ledge(k, line, [high - 0.02, high + 0.06], [0, 0.16], maroon)
  ledge(k, line, [high + 0.06, high + 0.17], [0, 0.27], '#3a3a38', lead)
  lid(k, line, high + 0.169, lead)
  run(k, line[1], line[2], (w) => {
    corbel(k, 0.12, high, maroon)
    corbel(k, w - 0.02, high, maroon, '#b9b7ae')
  })
  run(k, line[2], line[3], (w) => corbel(k, w - 0.1, high, maroon))
}

/** Square bay of the house beside the shop, under a tiled lean-to. */
function bay(k: Kit, foot: number) {
  const { from, to, out } = malta.bay,
    [low, high] = [2.93, 3.27]
  run(k, [from, -out], [to, -out], (w) => {
    facade(k, box4([0, w], [foot, low]), brick, [
      { x: w / 2 + 0.02, y: 1.28, w: w - 0.14, h: 1.62, kind: 'open', depth: 0.05, sill: white },
    ])
    k.at(w / 2 + 0.02, 1.28, -0.05, 0, () => lights(k, w - 0.14, 1.62, '#f0f0ed', 4, curtain, 1.12))
    panel(k, w / 2, (low + high) / 2, 0.02, w, high - low, white)
  })
  run(k, [to, -out], [to, 0], (w) => {
    facade(k, box4([0, w], [foot, low]), brick)
    panel(k, w / 2, (low + high) / 2, 0.02, w, high - low, white)
  })
  const top = 4.16,
    y = 3.28,
    d = -out - 0.16,
    e = to + 0.18
  roof(k, bright, [from, d, y], [e, d, y], [6.95, 0.02, top], [from, 0.02, top])
  roof(k, bright, [e, d, y], [e, 0.02, y], [6.95, 0.02, top])
  roof(k, brick, [from, 0.02, y], [from, d, y], [from, 0.02, top])
  lid(
    k,
    [
      [from, 0.02],
      [e, 0.02],
      [e, d],
      [from, d],
    ],
    y - 0.005,
    white
  )
  gutter(k, [from, d - 0.02], [e, d - 0.02], y + 0.03, '#2c2b2a')
  k.rod(e, y + 0.02, -d, 6.95, top + 0.02, 0, 0.055, '#7b4b3c', 6)
}

/** Store before the west house, boarded like a garage below a white fascia. */
function store(k: Kit, foot: number) {
  const { from, to, out } = malta.store,
    line: Vec2[] = [
      [from, 0.05],
      [from, -out],
      [to, -out],
      [to, 0.05],
    ],
    [low, high] = [3.2, 3.68]
  wallTo(k, line[0], line[1], [foot, high], shade)
  wallTo(k, line[2], line[3], [foot, high], shade)
  run(k, line[1], line[2], (w) => {
    const face = '#624b44',
      post = '#533730'
    panel(k, w / 2, (foot + low) / 2, 0, w, low - foot, face)
    // Windows over boards, each in its own frame.
    for (const [l, r, y, tint] of [
      [0.3, 1.62, 2.3, 'glass:#74434b'],
      [1.72, 2.5, 2.52, 'glass:#804c54'],
      [2.72, 3.86, 2.24, 'glass:#a3a6a2'],
    ] as [number, number, number, string][]) {
      panel(k, (l + r) / 2, (y + low - 0.08) / 2, 0.02, r - l, low - 0.08 - y, tint)
      for (const x of [l, r]) k.box(x, (y + low) / 2, 0.03, 0.07, low - y, 0.06, post)
      k.box((l + r) / 2, y, 0.03, r - l + 0.07, 0.07, 0.06, post)
    }
    for (const x of [0.06, 1.67, 2.61, w - 0.06])
      k.box(x, (foot + low) / 2, 0.025, 0.08, low - foot, 0.07, post)
    k.box(w / 2, low - 0.04, 0.03, w, 0.09, 0.07, post)
    k.box(w / 2, foot + 0.55, 0.02, w, 0.2, 0.05, post)
  })
  const front: Vec2[] = [
    [from + 0.02, -out],
    [to - 0.02, -out],
  ]
  band(k, front, [low, high], 0.07, white)
  ledge(k, front, [low - 0.01, low + 0.05], [0, 0.1], white)
  run(k, line[1], line[2], (w) => {
    for (const x of [0.12, w - 0.12]) corbel(k, x, high, white, '#6f7071')
    for (const x of [0.01, w - 0.01]) k.box(x, (low + high) / 2, 0.03, 0.02, high - low, 0.09, white)
  })
  ledge(k, line, [high, high + 0.1], [-0.05, 0.13], '#40413f', lead)
  lid(k, line, high + 0.099, lead)
}

/** Forecourt wall, the stores behind the house and the garden wall on Malta Road. */
function yard(k: Kit, foot: number, grade: (u: number, out?: number) => number) {
  const { wall, pier } = malta,
    base = grade(7, 0.75)
  const low = (a: Vec2, b: Vec2, high: number) => {
    const [u, d, w, t] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, b[0] - a[0], b[1] - a[1]]
    k.box(u, (foot + base + high) / 2, -d, w, base + high - foot, t, shade)
    k.box(u, base + high + 0.05, -d, w + 0.04, 0.1, t + 0.06, '#56534d')
  }
  low([wall.from, wall.face], [wall.to, wall.face + wall.thick], wall.high)
  low([wall.to - wall.thick, wall.face + wall.thick + 0.03], [wall.to, -0.35], wall.high)
  low([pier.from, wall.face], [pier.to, wall.face + 0.3], pier.high)

  const [a, b, c, d, e] = malta.yard,
    top = 3.3,
    board = 2.98
  run(k, b, a, (w) => {
    facade(k, box4([0, w], [foot, board]), brick, [
      {
        x: w - 1.1,
        y: grade(3.95, -9) + 0.04,
        w: 0.92,
        h: 2.06,
        kind: 'door',
        paint: '#5a3d36',
        frame: '#5a3d36',
        look: 'boards',
        depth: 0.08,
      },
    ])
    // Black pipe from the eaves of the house.
    k.rod(w - 0.32, 3.4, 0.08, w - 1.72, 2.5, 0.08, 0.045, '#2b2c2d', 6)
    k.rod(w - 1.72, 2.5, 0.08, w - 1.72, foot, 0.08, 0.045, '#2b2c2d', 6)
  })
  wallTo(k, c, b, [foot, board], brick, [{ x: 4.2, y: 1.2, w: 1.1, h: 0.95, kind: 'lights', cols: 2 }])
  wallTo(k, d, c, [foot, board], brick)
  const line = [d, c, b, a]
  band(k, line, [board, top], 0.05, '#6c463c')
  ledge(k, line, [top - 0.03, top + 0.07], [-0.02, 0.12], '#2f302f', '#55585a')
  lid(k, [a, malta.yard[5], [6.2, 14.4], b], top + 0.069, '#6a6c6b')
  lid(k, [e, d, c, [6.2, 14.4]], top + 0.069, '#6a6c6b')

  // Garden wall in red brick with a stone edge, and a boarded gate.
  const [p, q] = malta.garden
  const fence = (from: Vec2, to: Vec2, high: number) =>
    along(
      k,
      [from, to].map(([u, v]): Vec2 => [u, -v]),
      2,
      (size) => {
        k.box(0, high / 2 - 0.15, 0, size + 0.01, high + 0.3, 0.22, garden)
        k.box(0, high + 0.04, 0, size + 0.01, 0.08, 0.28, '#7d7265')
      }
    )
  fence(p, q, 1.22)
  fence(malta.end[0], malta.end[1], 1.22)
  fence(malta.end[1], malta.end[2], 1.22)
  along(
    k,
    malta.gate.map(([u, v]): Vec2 => [u, -v]),
    2,
    (size) => {
      k.box(0, 0.86, 0, size - 0.06, 1.55, 0.05, '#4e3a33')
      for (const s of [-1, 1]) k.box((s * size) / 2, 0.75, 0, 0.12, 1.75, 0.12, '#4e3a33')
    }
  )
}
