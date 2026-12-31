import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar, box4, dark, facade, pane, type Opening } from './kingstonTerraces'
import {
  apron,
  coping,
  gault,
  gutter,
  inRow,
  letters,
  lid,
  pavement,
  pipe,
  roof,
  run,
  shopfront,
  slates,
  stack,
  wallTo,
} from './romseyShopParts'
import { hedge } from './placeParts'
import { oval } from './millPanels'
import { bettingShop, broadway, chippy, ecigwizard, liutaio, wellness } from './romseySlateRooms'
import { acupuncture, postOfficeFascia, romseyPostOffice } from './romseyVicarageRooms'
import { hedgeLine, infill, landing, pillarBox, slateRange, vicarage } from './romseyShopsPlan'

// 224 to 242 Mill Road. 224 to 236 are one slate range whose front gardens were
// filled with flat shops: the upper windows look over the shop roofs. 238 to 242
// is the vicarage of 1903 with a post office and a shop before it.
// 2018 to 2023: https://capturingcambridge.org/mill-road-area/mill-road/234-mill-road/
// 30 August 2021: https://capturingcambridge.org/mill-road-area/mill-road/228-mill-road/
// and https://capturingcambridge.org/mill-road-area/mill-road/238-mill-road/
// 1 June 2009: https://www.geograph.org.uk/photo/1333843
// 28 February 2008: https://www.geograph.org.uk/photo/707342
// 23 April 2020: https://www.geograph.org.uk/photo/6451616
// Heights come from the 2019 survey. The windows of the rear are estimates.
const foot = (k: Kit) => (k.scope === 'building' ? -0.12 : -0.3)
const front = 3.2,
  crest = 7.5,
  rear = 11.92,
  eaves = 5.8,
  ridge = 7.85,
  back = 5.6
/** Height of the rear slope over a place D metres behind the shop fronts. */
const fall = (ridge - back) / (rear + 0.13 - crest)
const meets = (y: number) => rear + 0.13 - (y - back) / fall
const stockBrick = gault('#a3946b'),
  weathered = gault('#ab9d7a'),
  sooty = gault('#7d7466'),
  smoked = gault('#736a5c'),
  buff = gault('#d6c084'),
  buffPot = '#c9a468',
  white = '#e9e6dc'

type Home = {
  id: string
  span: Vec2
  upper: string
  windows: number[]
  lintel: string
  wide?: number
  shop: number
  sides?: [number?, number?]
}
const homes: Home[] = [
  {
    id: 'w133144751',
    span: [0, 9.6],
    upper: 'paintedStock:#cbbb99',
    windows: [2.3, 6.2, 8.4],
    lintel: white,
    shop: 3.45,
    sides: [foot({ scope: 'district' } as Kit), 3.4],
  },
  {
    id: 'w133144753',
    span: [9.6, 14.79],
    upper: 'paintedStock:#cbbb99',
    windows: [11.2, 13.4],
    lintel: white,
    shop: 3.45,
    sides: [3.2, 3.2],
  },
  {
    id: 'w133144752',
    span: [14.79, 19.8],
    upper: 'paintedStock:#dcc39b',
    windows: [16.3, 18.75],
    lintel: '#d3b98f',
    wide: 0.8,
    shop: 3.5,
    sides: [3.2, 3.2],
  },
  {
    id: 'w133144745',
    span: [19.8, 24.6],
    upper: sooty,
    windows: [21.2, 23.1],
    lintel: '#34363f',
    shop: 3.45,
    sides: [3.2, 3.2],
  },
  {
    id: 'w133144749',
    span: [24.6, 29.6],
    upper: stockBrick,
    windows: [26, 28.1],
    lintel: white,
    shop: 3.5,
    sides: [3.2, 3.2],
  },
  {
    id: 'w133144748',
    span: [29.6, 36.65],
    upper: weathered,
    windows: [31.4, 34.1],
    lintel: white,
    shop: 3.95,
    sides: [3.2, 2.9],
  },
]
/** The two ends of the row lean a little against its front. */
const lean = (u: number, d: number) => (u < 0.01 ? -0.027 * d : u > 36.6 ? u - 0.035 * d : u)

/** Main range between two party lines, over the flat shop before it. */
function range(k: Kit, { span: [a, b], upper, windows, lintel, wide = 0.92, shop }: Home, low: number) {
  const holes = windows.map(
    (u): Opening => ({
      x: u - a,
      y: 4.02,
      w: wide,
      h: 1.12,
      kind: 'lights',
      cols: wide > 0.85 ? 2 : 1,
      transom: 0.72,
      frame: '#eceae3',
      head: lintel,
      shape: 'flat',
      sill: lintel,
    })
  )
  wallTo(k, [a, front], [b, front], [shop - 0.4, eaves], upper, holes)
  const e = (u: number, d: number): [number, number] => [lean(u, d), d]
  roof(
    k,
    slates,
    [...e(a, front - 0.2), eaves - 0.08],
    [...e(b, front - 0.2), eaves - 0.08],
    [...e(b, crest), ridge],
    [...e(a, crest), ridge]
  )
  roof(
    k,
    slates,
    [...e(b, rear + 0.13), back],
    [...e(a, rear + 0.13), back],
    [...e(a, crest), ridge],
    [...e(b, crest), ridge]
  )
  run(k, e(a, crest), e(b, crest), (w) => k.box(w / 2, ridge + 0.03, 0, w, 0.11, 0.2, '#5d5f63'))
  gutter(k, [a, front - 0.13], [b, front - 0.13], eaves - 0.06)
  k.box((a + b) / 2, eaves - 0.13, 0.06 - front, b - a, 0.1, 0.14, '#4c463d')
  // Small brackets below the gutter.
  const n = Math.round((b - a) / 0.62)
  for (let i = 0; i < n; i++)
    k.box(a + ((i + 0.5) * (b - a)) / n, eaves - 0.24, 0.07 - front, 0.09, 0.12, 0.13, '#4c463d')
  wallTo(k, e(b, rear), e(a, rear), [low, back + 0.02], weathered)
  gutter(k, e(b, rear + 0.06), e(a, rear + 0.06), back - 0.02)
}
function gable(k: Kit, u: number, finish: string, low: number) {
  const profile = (at: (d: number) => number): Vec2[] => [
    [at(front), low],
    [at(rear), low],
    [at(rear), back],
    [at(crest), ridge - 0.02],
    [at(front), eaves - 0.02],
  ]
  if (u < 0.01)
    run(k, [lean(u, rear), rear], [lean(u, front), front], () =>
      facade(k, profile((d) => rear - d).reverse(), finish)
    )
  else
    run(k, [lean(u, front), front], [lean(u, rear), rear], () =>
      facade(
        k,
        profile((d) => d - front),
        finish
      )
    )
}

/** Half of a rear wing whose ridge stands on a party line. */
function halfWing(k: Kit, party: number, side: number, end: number, low: number, crown: number, brick: string) {
  const west = side > party,
    top = meets(crown)
  const slope: [number, number, number][] = [
    [side + (west ? 0.14 : -0.14), rear, low - 0.07],
    [side + (west ? 0.14 : -0.14), end + 0.12, low - 0.07],
    [party, end + 0.12, crown],
    [party, top, crown],
  ]
  roof(k, slates, ...(west ? slope : slope.reverse()))
  const w = Math.abs(side - party)
  const holes = [1.6, Math.max(3, end - rear - 1.4)].map((d) => d)
  const wall = (from: Vec2, to: Vec2) =>
    run(k, from, to, (l) => {
      facade(k, box4([0, l], [foot(k), low]), brick)
      for (const d of holes) if (d < l - 0.5) pane(k, west ? d : l - d, 3.4, 0.8, 1.15)
      pane(k, l / 2, 0.95, 1, 1.15)
    })
  if (west) wall([side, rear], [side, end])
  else wall([side, end], [side, rear])
  const shape: Vec2[] = west
    ? [
        [0, foot(k)],
        [w, foot(k)],
        [w, crown - 0.02],
        [0, low],
      ]
    : [
        [0, foot(k)],
        [w, foot(k)],
        [w, low],
        [0, crown - 0.02],
      ]
  run(k, west ? [side, end] : [party, end], west ? [party, end] : [side, end], () => {
    facade(k, shape, brick)
    pane(k, w / 2, 3.3, 0.9, 1.2)
  })
}

const boxShop = (k: Kit, { span: [a, b], shop, sides }: Home, finish: string) => {
  lid(
    k,
    [
      [lean(a, 0), 0.1],
      [lean(b, 0), 0.1],
      [lean(b, front), front],
      [lean(a, front), front],
    ],
    shop - 0.12
  )
  const [east, west] = sides!
  if (east !== undefined) wallTo(k, [lean(a, front), front], [a, 0], [east, shop], finish, [], true)
  if (west !== undefined) wallTo(k, [b, 0], [lean(b, front), front], [west, shop], finish, [], true)
}
/** Tall blue tiles beside the windows of the betting shop, drawn as raised joints. */
function tiles(k: Kit, l: number, r: number, low: number, high: number) {
  for (let y = low + 0.2; y < high; y += 0.3) panel(k, (l + r) / 2, y, 0.113, r - l, 0.014, '#5561a8')
  panel(k, (l + r) / 2, (low + high) / 2, 0.1135, 0.014, high - low, '#5561a8')
}

const coral = '#232c84'
const paint: Record<string, (k: Kit, home: Home) => void> = {
  // The six leases under this ridge are 224, 226, 228, 230, 232,
  // and the double-width 234–236. The music café sits between
  // No. 222 on the corner and the electronics shop. The outer two bays
  // are wider than each of the four middle ones. Divisions estimated.
  // https://www.liutaiomusiccafe.co.uk/
  // https://mapcarta.com/N307458935
  // https://millroadtraders.wordpress.com/2015/03/10/ecigwizard/
  // 234–236, the betting shop.
  w133144751(k, home) {
    const [a, b] = home.span,
      floor = pavement(k, slateRange, 5)
    boxShop(k, home, 'stock:#a58466')
    range(k, home, foot(k))
    gable(k, 0, weathered, foot(k))
    shopfront(k, {
      span: [a, b],
      floor,
      foot: foot(k),
      head: 2.62,
      top: 3.4,
      frame: coral,
      fascia: coral,
      sill: 0.35,
      transom: 2.3,
      room: bettingShop,
      units: [
        { w: 0.5, kind: 'solid' },
        { w: 3.9, kind: 'glass', lights: 2 },
        { w: 0.42, kind: 'solid' },
        { w: 1.35, kind: 'door', back: 0.9 },
        { w: 0.42, kind: 'solid' },
        { w: 3, kind: 'glass', lights: 2 },
      ],
    })
    for (const [l, r] of [
      [0, 0.5],
      [4.4, 4.82],
      [6.17, 6.59],
    ])
      tiles(k, l + 0.01, r - 0.01, floor + 0.1, 2.6)
    letters(k, 'CORAL', [5.4, 3.04, 0.152], [2.9, 0.62], ['transparent', '#f3f2ee'], {
      weight: 800,
      height: 0.86,
    })
    run(k, [0, front], [1, front], () => pipe(k, 0.12, 3.4, eaves - 0.1, '#d9d6cd'))
    // Two-storey wing with a hipped end.
    const [l, r, end] = [1.4, 8, 16.35],
      mid = 4.7,
      low = 5.45,
      crown = 7.3,
      out = 0.14
    wallTo(k, [r, rear], [r, end], [foot(k), low], weathered)
    wallTo(k, [r, end], [l, end], [foot(k), low], weathered)
    wallTo(k, [l, end], [l, rear], [foot(k), low], weathered)
    run(k, [r, end], [l, end], () => [1.6, 5].forEach((x) => pane(k, x, 3.5, 0.9, 1.2)))
    run(k, [l, end], [l, rear], (w) => pane(k, w / 2, 3.5, 0.9, 1.2))
    const y = low - 0.07,
      [p, q, e] = [l - out, r + out, end + out],
      apex = end - 2.6
    roof(k, slates, [q, rear, y], [q, e, y], [mid, apex, crown], [mid, meets(crown), crown])
    roof(k, slates, [p, e, y], [p, rear, y], [mid, meets(crown), crown], [mid, apex, crown])
    roof(k, slates, [q, e, y], [p, e, y], [mid, apex, crown])
    stack(k, [9.45, crest + 0.1], [6.9, 9.35], [0.72, 1.45], 3, smoked, buffPot, 2)
  },
  // 232, green double doors and a pale fascia.
  w133144753(k, home) {
    const [a, b] = home.span,
      floor = pavement(k, slateRange, 12),
      green = '#25382f'
    boxShop(k, home, coping)
    range(k, home, foot(k))
    shopfront(k, {
      span: [a, b],
      floor,
      foot: foot(k),
      head: 2.62,
      top: 3.39,
      frame: green,
      fascia: '#d9d8d2',
      sill: 0.22,
      transom: 2.2,
      room: broadway,
      units: [
        { w: 0.2, kind: 'solid' },
        { w: 1.655, kind: 'glass', lights: 2 },
        { w: 1.48, kind: 'door', double: true, back: 0.35 },
        { w: 1.655, kind: 'glass', lights: 2 },
        { w: 0.2, kind: 'solid' },
      ],
    })
    // Front names and the black repaint at No. 230, Hugh Venables,
    // 28 August 2025. https://www.geograph.org.uk/photo/8157517
    letters(
      k,
      'BROADWAY DRYCLEANERS',
      [(a + b) / 2, 3.015, 0.152],
      [4.938, 0.598],
      ['transparent', '#242828'],
      {
        font: 'Georgia,serif',
        tracking: 0.042,
        height: 0.9,
      }
    )
    halfWing(k, 14.79, 10.56, 15.5, 5, 6.7, weathered)
  },
  // 230, narrow slots beside three lights with round corners.
  w133144752(k, home) {
    const [a, b] = home.span,
      floor = pavement(k, slateRange, 17.3),
      black = '#212124'
    boxShop(k, home, coping)
    range(k, home, foot(k))
    shopfront(k, {
      span: [a, b],
      floor,
      foot: foot(k),
      head: 2.62,
      top: 3.42,
      frame: black,
      fascia: '#dfe2e0',
      sill: 0.78,
      transom: 2.44,
      room: chippy,
      units: [
        { w: 0.5, kind: 'solid' },
        { w: 2.645, kind: 'glass', lights: 3, panels: '#303033', plain: true },
        { w: 1.25, kind: 'door', paint: black },
        { w: 0.615, kind: 'solid' },
      ],
    })
    for (const x of [a + 0.25, b - 0.3]) {
      k.box(x, floor + 1.55, 0.116, 0.24, 1.42, 0.02, '#e4e8e6')
      panel(k, x, floor + 1.55, 0.1295, 0.15, 1.32, dark)
    }
    // Round corners at the top of the lights.
    const paneWidth = 2.645 / 3
    for (let i = 0; i < 3; i++)
      for (const s of [-1, 1]) {
        const x = a + 0.5 + (i + 0.5) * paneWidth + s * (paneWidth / 2 - 0.03)
        k.tri([x, 2.6, 0.02], [x - s * 0.17, 2.6, 0.02], [x, 2.43, 0.02], black)
      }
    const centre = (a + b) / 2
    oval(k, centre, 3.012, 0.15, 1.506, 0.672, black, 22)
    k.tri([centre - 0.49, 3.01, 0.151], [centre - 1.03, 3.295, 0.151], [centre - 1.03, 2.727, 0.151], black)
    letters(k, 'JAY’S', [centre, 3.019, 0.155], [1.03, 0.32], ['transparent', white], { font: 'Georgia,serif' })
    letters(k, 'TRADITIONAL', [a + 0.798, 2.952, 0.15], [1.274, 0.196], ['transparent', black])
    letters(k, 'FISH & CHIPS', [a + 0.798, 2.775, 0.15], [1.272, 0.196], ['transparent', black])
    halfWing(k, 14.79, 18.05, 17.4, 5, 6.7, weathered)
    // The wing of 232 is shorter, so the party wall shows beyond it.
    wallTo(k, [14.82, 17.4], [14.8, 15.6], [foot(k), 6.66], weathered)
    lowRoom(k, [14.84, 18.02], [17.4, 18.95], [2.6, 2.2])
    stack(k, [19.7, crest + 0.1], [6.9, 9.3], [0.72, 1.45], 3, smoked, buffPot, 2)
  },
  // 228, lime green with its door to the east.
  w133144745(k, home) {
    const [a, b] = home.span,
      floor = pavement(k, slateRange, 22),
      lime = '#a3c845'
    boxShop(k, home, coping)
    range(k, home, foot(k))
    shopfront(k, {
      span: [a, b],
      floor,
      foot: foot(k),
      head: 2.55,
      top: 3.35,
      frame: '#ecebe4',
      fascia: lime,
      riser: lime,
      sill: 0.72,
      transom: 2.06,
      room: wellness,
      units: [
        { w: 0.25, kind: 'solid', paint: lime },
        { w: 1.25, kind: 'door' },
        { w: 0.1, kind: 'solid', paint: lime },
        { w: 2.55, kind: 'glass', lights: 2 },
        { w: 0.65, kind: 'solid', paint: lime },
      ],
    })
    letters(k, 'Natural Health', [(a + b) / 2, 2.972, 0.15], [3.918, 0.538], ['transparent', white], {
      font: 'Georgia,serif',
      height: 0.893,
      weight: 500,
    })
    halfWing(k, 24.6, 21.1, 17.4, 4.9, 6.4, stockBrick)
    // An open yard with a store across its end.
    const [l, r] = [21, 24.5],
      high = 1.95
    for (const [p, q] of [
      [
        [r, 17.52],
        [r, 22.5],
      ],
      [
        [l, 22.5],
        [l, 17.5],
      ],
      [
        [l + 0.22, 17.5],
        [l + 0.22, 22.5],
      ],
      [
        [r - 0.22, 22.5],
        [r - 0.22, 17.52],
      ],
    ] as [Vec2, Vec2][])
      wallTo(k, p, q, [foot(k), high], stockBrick)
    for (const x of [l + 0.11, r - 0.11]) k.box(x, high + 0.03, -20, 0.3, 0.07, 5, coping)
    lid(
      k,
      [
        [l, 17.4],
        [r, 17.4],
        [r, 22.5],
        [l, 22.5],
      ],
      0.03,
      'flags:#a29c90'
    )
    lowRoom(k, [l, r], [22.5, 26], [2.35, 2.35], true)
  },
  // 226, black with blue lettering.
  w133144749(k, home) {
    const [a, b] = home.span,
      floor = pavement(k, slateRange, 27),
      black = '#1d1e21'
    boxShop(k, home, coping)
    range(k, home, foot(k))
    shopfront(k, {
      span: [a, b],
      floor,
      foot: foot(k),
      head: 2.69,
      top: 3.45,
      frame: black,
      fascia: black,
      sill: 0.14,
      transom: 2.34,
      room: ecigwizard,
      units: [
        { w: 0.31, kind: 'solid' },
        { w: 1.44, kind: 'glass', lights: 2 },
        { w: 1.25, kind: 'door', paint: '#c9ccce' },
        { w: 1.73, kind: 'glass', lights: 2 },
        { w: 0.27, kind: 'solid' },
      ],
    })
    letters(k, 'ecigwizard', [27.1, 3.07, 0.152], [3.35, 0.62], ['transparent', '#53b4dc'], {
      height: 0.78,
      tracking: -0.02,
    })
    halfWing(k, 24.6, 27.75, 17.4, 4.9, 6.4, stockBrick)
    lowRoom(k, [24.63, 27.75], [17.4, 19], [2.5, 2])
    stack(k, [29.5, crest + 0.1], [6.9, 9.3], [0.72, 1.45], 3, smoked, buffPot, 2)
  },
  // 224, music café. Dark frame, gold letters and a door at the left.
  // https://weur-cdn.menuweb.menu/storage/media/companies_menu_pdf/93459794/liutaio-music-cafe-cambridge-menu.pdf#page=3
  w133144748(k, home) {
    const [a, b] = home.span,
      floor = pavement(k, slateRange, 33) + landing.high,
      black = '#282322'
    boxShop(k, home, black)
    range(k, home, 2.7)
    gable(k, 36.65, weathered, 2.7)
    shopfront(k, {
      span: [a, b],
      floor,
      foot: foot(k),
      head: 2.85,
      top: 3.88,
      frame: black,
      fascia: black,
      sill: 0.54,
      transom: 2.3,
      room: liutaio,
      units: [
        { w: 0.34, kind: 'solid' },
        { w: 1.25, kind: 'door' },
        { w: 0.19, kind: 'solid' },
        { w: 2.4, kind: 'glass', lights: 2 },
        { w: 0.16, kind: 'solid' },
        { w: 2.37, kind: 'glass', lights: 2 },
        { w: 0.34, kind: 'solid' },
      ],
    })
    letters(k, 'LIUTAIO MUSIC CAFE', [33.125, 3.34, 0.152], [5.52, 0.57], ['transparent', '#daba76'], {
      height: 0.76,
      tracking: 0.035,
    })
    // Retain the surveyed landing and its handrail at this end of the row.
    ramp(k, floor)
    // Long flat rooms reach to the back of the plot.
    const w = (d: number) => 36.65 - 0.035 * d,
      e = (d: number) => 29.6 - 0.0093 * d,
      brick = 'stock:#b3a07f'
    wallTo(k, [b, 0], [w(28.8), 28.8], [foot(k), 2.9], brick, [], true)
    wallTo(
      k,
      [w(28.8), 28.8],
      [e(28.3), 28.3],
      [foot(k), 2.9],
      brick,
      [
        { x: 1.4, y: 0.05, w: 0.95, h: 2.05, kind: 'door', paint: '#4b5148', look: 'boards' },
        { x: 4.2, y: 1.1, w: 1.3, h: 1.05, kind: 'lights', cols: 2 },
      ],
      true
    )
    wallTo(
      k,
      [e(28.3), 28.3],
      [e(rear), rear],
      [foot(k), 2.9],
      brick,
      [
        { x: 3, y: 1.1, w: 1.1, h: 1.05, kind: 'lights', cols: 2 },
        { x: 8, y: 1.1, w: 1.1, h: 1.05, kind: 'lights', cols: 2 },
      ],
      true
    )
    lid(
      k,
      [
        [w(rear), rear - 0.1],
        [w(28.8), 28.8],
        [e(28.3), 28.3],
        [e(rear), rear - 0.1],
      ],
      2.8
    )
  },
}
/** Single-storey room behind a wing. The first height is at the wing. */
function lowRoom(k: Kit, [l, r]: Vec2, [near, far]: Vec2, [high, low]: Vec2, all = false) {
  const side = (from: Vec2, to: Vec2, a: number, b: number) =>
    run(k, from, to, (w) =>
      facade(
        k,
        [
          [0, foot(k)],
          [w, foot(k)],
          [w, b],
          [0, a],
        ],
        stockBrick
      )
    )
  side([r, near], [r, far], high, low)
  side([r, far], [l, far], low, low)
  side([l, far], [l, near], low, high)
  if (all) side([l, near], [r, near], high, high)
  roof(
    k,
    high > low ? slates : 'matte:#6b6b6a',
    [r + 0.06, near, high + 0.04],
    [r + 0.06, far + 0.1, low + 0.02],
    [l - 0.06, far + 0.1, low + 0.02],
    [l - 0.06, near, high + 0.04]
  )
  run(k, [r, far], [l, far], (w) => pane(k, w / 2, 0.95, 0.8, 0.75))
}

function ramp(k: Kit, floor: number) {
  const { from, to, slope, out, rail } = landing
  const steel = 'metal:#a6a8a8',
    low = Math.min(floor - 0.2, pavement(k, slateRange, to, 0.6)) - 0.05
  k.box((from + slope) / 2, (low + floor) / 2, out / 2 + 0.1, slope - from, floor - low, out - 0.2, steel)
  const y = pavement(k, slateRange, to, 0.6) + 0.03
  const end = to + 0.3
  roof(k, steel, [slope, -0.1, floor], [slope, -out, floor], [end, -out, y], [end, -0.1, y])
  const face = (z: number) => k.tri([slope, low, z], [end, y, z], [slope, floor, z], steel)
  face(out)
  k.tri([slope, low, out], [end, low, out], [end, y, out], steel)
  const z = out - 0.06,
    [l, r] = rail
  const at = (u: number) => (u <= slope ? floor : floor + ((y - floor) * (u - slope)) / (end - slope))
  const posts = [l, (l + slope) / 2 + 0.2, slope, r]
  for (const u of posts) k.rod(u, at(u) - 0.02, z, u, at(u) + 0.95, z, 0.022, '#c4c7c8', 6)
  for (const h of [0.5, 0.95]) {
    k.rod(l, floor + h, 0.16, l, floor + h, z, 0.022, '#c4c7c8', 6)
    k.rod(l, floor + h, z, slope, floor + h, z, 0.022, '#c4c7c8', 6)
    k.rod(slope, floor + h, z, r, at(r) + h, z, 0.022, '#c4c7c8', 6)
  }
  k.rod(l, floor - 0.02, 0.16, l, floor + 0.95, 0.16, 0.022, '#c4c7c8', 6)
}

export function slateShop(k: Kit, site: Feature) {
  const home = homes.find(({ id }) => id === site.id)
  if (!home) return false
  inRow(k, site, slateRange, () => {
    apron(k, home.span, 1.75)
    paint[site.id](k, home)
  })
  return true
}

const red = '#a8242b',
  band = 'brick:#a4503c',
  green = gault('#aa9d75')
/** 238 to 242: post office, shop and the old vicarage behind them. */
export function oldVicarage(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  inRow(k, site, vicarage, () => {
    const f = foot(k),
      floor = pavement(k, vicarage, 2.5),
      split = 5.4,
      east = 9.76,
      [side, face, end] = [1.5, 4, 16]
    const stripes = (w: number, ...levels: number[]) => {
      for (const y of levels) bar(k, [0, w], [y, y + 0.15], [0, 0.012], band)
    }
    // Post office.
    const low = 3.4
    wallTo(
      k,
      [0, 7],
      [0, 0],
      [f, low],
      green,
      [
        { x: 2.2, y: 1.35, w: 0.75, h: 1.15, kind: 'blind', paint: '#262521', sill: coping },
        { x: 4.4, y: 1.35, w: 1.1, h: 1.15, kind: 'blind', paint: '#262521', sill: coping },
      ],
      true
    )
    wallTo(k, [0, 0], [split, 0], [2.5, low], green, [], true)
    lid(
      k,
      [
        [0, 0],
        [split, 0],
        [split, face],
        [0, face],
      ],
      low - 0.12
    )
    lid(
      k,
      [
        [0, face - 0.1],
        [side, face - 0.1],
        [side, 7.1],
        [0, 7.1],
      ],
      low - 0.12
    )
    const navy = '#27408c'
    shopfront(k, {
      span: [0.02, split - 0.003],
      floor,
      foot: f,
      head: 2.5,
      top: 3.404,
      frame: navy,
      fascia: navy,
      riser: green,
      sill: 0.5,
      transom: 2.2,
      room: romseyPostOffice,
      units: [
        { w: 0.5, kind: 'solid', paint: green },
        { w: 0.12, kind: 'solid' },
        { w: 1.35, kind: 'glass', lights: 1 },
        { w: 1.35, kind: 'glass', lights: 1 },
        { w: 0.95, kind: 'door', paint: '#d5d7d8' },
        { w: 1, kind: 'glass', lights: 1 },
        { w: 0.12, kind: 'solid' },
      ],
    })
    postOfficeFascia(k, split)
    postBox(k)
    // Shop under a brick storey with a parapet.
    const high = 5.8
    wallTo(
      k,
      [split, 0],
      [east, 0],
      [3.4, high],
      green,
      [
        {
          x: 2.38,
          y: 3.72,
          w: 1.08,
          h: 1.52,
          head: 'brick:#a4503c',
          shape: 'splay',
          cols: 1,
          frame: '#eeece5',
          sill: '#e6e2d8',
        },
      ],
      true
    )
    run(k, [split, 0], [east, 0], (w) => {
      bar(k, [0, 1.78], [3.98, 4.13], [0, 0.012], band)
      bar(k, [2.98, w], [3.98, 4.13], [0, 0.012], band)
      stripes(w, high - 0.2)
    })
    wallTo(k, [split, face + 0.4], [split, 0], [low - 0.2, high], green, [], true)
    wallTo(k, [east, 0], [east, face + 0.4], [2.7, high], green, [], true)
    lid(
      k,
      [
        [split, 0],
        [east, 0],
        [east, face + 0.3],
        [split, face + 0.3],
      ],
      high - 0.42
    )
    const step = pavement(k, vicarage, 8)
    shopfront(k, {
      span: [split + 0.003, east - 0.015],
      floor: step,
      foot: f,
      head: 2.86,
      top: 3.55,
      frame: red,
      fascia: red,
      riser: buff,
      sill: 1.02,
      transom: 2.24,
      room: acupuncture,
      units: [
        { w: 0.28, kind: 'solid' },
        { w: 2.85, kind: 'glass', lights: 4 },
        { w: 0.95, kind: 'door' },
        { w: 0.26, kind: 'solid' },
      ],
    })
    k.box(7, step + 0.56, 0.06, 2.7, 0.66, 0.05, '#8d2430')
    letters(k, 'WE TREAT', [7, step + 0.66, 0.09], [1.6, 0.3], ['transparent', '#efe9dd'], { height: 0.8 })
    letters(k, 'ACUPUNCTURE', [7.75, 3.2, 0.152], [2.2, 0.46], ['#8d2a2c', '#f3efe4'], {
      height: 0.74,
      tracking: 0,
    })
    // Vicarage behind both, under a hipped roof.
    const top = 5.4,
      cottage = { cols: 3, frame: '#eceae3', sill: '#e2ded3' }
    wallTo(k, [side, face], [split, face], [low - 0.2, top], green, [
      { x: 2.15, y: 3.82, w: 1.05, h: 1.3, ...cottage },
    ])
    wallTo(k, [side, 7], [side, face], [low - 0.2, top], green, [
      { x: 1.3, y: 3.82, w: 0.85, h: 1.3, ...cottage },
    ])
    run(k, [side, 7], [side, face], (w) => stripes(w, 3.5))
    run(k, [side, face], [split, face], (w) => stripes(w, 3.5))
    wallTo(k, [side, end], [side, 12], [f, top], green, [{ x: 2, y: 3.7, w: 0.9, h: 1.3, ...cottage }])
    wallTo(k, [east, face], [east + 0.1, end], [f, top], green, [
      { x: 4, y: 3.7, w: 0.9, h: 1.3, ...cottage },
      { x: 8.6, y: 3.7, w: 0.9, h: 1.3, ...cottage },
      { x: 6.2, y: 1, w: 0.9, h: 1.3, ...cottage },
    ])
    wallTo(k, [east + 0.1, end], [side, end], [2.6, top], green, [
      { x: 2.2, y: 3.7, w: 1, h: 1.3, ...cottage },
      { x: 6, y: 3.7, w: 1, h: 1.3, ...cottage },
    ])
    const [l, r, n, s] = [side - 0.32, east + 0.32, face - 0.32, end + 0.32],
      eave = top - 0.04,
      crown = 8.05,
      mid = (l + r) / 2,
      a = n + (r - l) / 2 - 0.2,
      b = s - (r - l) / 2 + 0.2
    roof(k, slates, [l, n, eave], [r, n, eave], [mid, a, crown])
    roof(k, slates, [r, s, eave], [l, s, eave], [mid, b, crown])
    roof(k, slates, [r, n, eave], [r, s, eave], [mid, b, crown], [mid, a, crown])
    roof(k, slates, [l, s, eave], [l, n, eave], [mid, a, crown], [mid, b, crown])
    k.box(mid, crown + 0.03, -(a + b) / 2, 0.2, 0.1, b - a, '#6a6c6f')
    for (const [p, q] of [
      [[l, n], a],
      [[r, n], a],
      [[l, s], b],
      [[r, s], b],
    ] as [Vec2, number][])
      k.rod(p[0], eave + 0.03, -p[1], mid, crown + 0.03, -q, 0.07, '#6a6c6f', 6)
    // White boards and gutters round the eaves.
    k.box(mid, eave - 0.05, -(n + s) / 2, r - l - 0.04, 0.07, s - n - 0.04, '#dedbd1')
    for (const [p, q] of [
      [
        [l, n],
        [r, n],
      ],
      [
        [r, n],
        [r, s],
      ],
      [
        [r, s],
        [l, s],
      ],
      [
        [l, s],
        [l, n],
      ],
    ] as [Vec2, Vec2][])
      run(k, p, q, (w) => k.box(w / 2, eave - 0.05, 0.02, w, 0.13, 0.1, '#e6e3da'))
    run(k, [side, face], [split, face], () => pipe(k, 0.14, low, eave - 0.1, '#e3e0d6'))
    // Cross wing with a gable to Millcroft Court and a round vent in it.
    const [from, to] = [7, 12],
      wing = 5.05,
      peak = 6.9,
      centre = (from + to) / 2
    wallTo(k, [0, from], [side, from], [low - 0.2, wing], green, [
      { x: 0.8, y: 3.8, w: 0.6, h: 1.1, ...cottage, cols: 2 },
    ])
    wallTo(k, [side, to], [0, to], [f, wing], green)
    run(k, [0, to], [0, from], (w) => {
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, wing],
          [w / 2, peak],
          [0, wing],
        ],
        green,
        [
          { x: w / 2, y: 3.6, w: 0.95, h: 1.3, ...cottage },
          { x: w / 2, y: 0.95, w: 1.2, h: 1.35, ...cottage },
        ]
      )
      stripes(w, 3.35)
      k.at(w / 2, 5.75, 0, 0, () => {
        for (let i = 0; i < 12; i++) {
          const t = (i * Math.PI) / 6
          k.box(0.26 * Math.cos(t), 0.26 * Math.sin(t), 0.015, 0.11, 0.16, 0.05, band, 0, 0, t - Math.PI / 2)
        }
        k.tri([-0.19, -0.19, 0.012], [0.19, -0.19, 0.012], [0.19, 0.19, 0.012], '#2b2925')
        k.tri([-0.19, -0.19, 0.012], [0.19, 0.19, 0.012], [-0.19, 0.19, 0.012], '#2b2925')
      })
    })
    const deep = 3.6
    roof(
      k,
      slates,
      [-0.2, from - 0.2, wing - 0.1],
      [side + 0.6, from - 0.2, wing - 0.1],
      [deep, centre, peak],
      [-0.2, centre, peak]
    )
    roof(
      k,
      slates,
      [side + 0.6, to + 0.2, wing - 0.1],
      [-0.2, to + 0.2, wing - 0.1],
      [-0.2, centre, peak],
      [deep, centre, peak]
    )
    // Flat rooms at the back.
    const deepest = 18.1
    wallTo(k, [east + 0.2, end], [east + 0.21, deepest], [f, 2.9], green, [], true)
    wallTo(
      k,
      [east + 0.21, deepest],
      [0.17, deepest],
      [f, 2.9],
      green,
      [
        { x: 2.5, y: 1, w: 1.2, h: 1.2, kind: 'lights', cols: 2 },
        { x: 6.4, y: 0.05, w: 0.95, h: 2.1, kind: 'door', paint: '#5a6156' },
      ],
      true
    )
    wallTo(k, [0.17, deepest], [0.05, to], [f, 2.9], green, [], true)
    lid(
      k,
      [
        [side, end - 0.1],
        [east + 0.2, end - 0.1],
        [east + 0.21, deepest],
        [side, deepest],
      ],
      2.8
    )
    lid(
      k,
      [
        [0.05, to - 0.1],
        [side + 0.1, to - 0.1],
        [side + 0.1, deepest],
        [0.17, deepest],
      ],
      2.8
    )
    gapFiller(k, step)
    apron(k, [-0.4, 12.7], 3.4)
    millcroft(k)
    stack(k, [mid + 1.4, 11], [6.6, 9.1], [0.6, 0.95], 2, green, '#b8674a')
  })
  return true
}
/** Buff brick infill with a red window, then a dark gate beside 236. */
function gapFiller(k: Kit, floor: number) {
  const { from, gate, to, front: face, back: rearLine } = infill
  const top = 2.95,
    f = foot(k)
  wallTo(
    k,
    [from, face],
    [gate, face],
    [f, top],
    buff,
    [
      {
        x: 0.8,
        y: floor + 0.95,
        w: 1,
        h: 1.2,
        kind: 'lights',
        cols: 2,
        frame: red,
        depth: 0.06,
        sill: red,
        glass: ['#dfe0da', dark],
      },
    ],
    true
  )
  run(k, [gate, face], [gate, face + 0.35], (w) => facade(k, box4([0, w], [f, top]), buff))
  run(k, [gate, face + 0.35], [to, face + 0.35], (w) => {
    panel(k, w / 2, (f + top) / 2, 0, w, top - f, '#2c2724')
    k.box(0.32, floor + 1.03, 0.03, 0.62, 2.0, 0.05, '#352d29')
    k.box(w - 0.3, (f + top) / 2, 0.02, 0.5, top - f - 0.1, 0.04, '#352d29')
    k.box(0.56, floor + 1, 0.075, 0.03, 0.12, 0.03, 'metal:#b9b4a6')
  })
  wallTo(k, [to, face + 0.35], [to - 0.1, rearLine], [f, top], buff)
  wallTo(k, [to - 0.1, rearLine], [from, rearLine], [f, top], buff)
  lid(
    k,
    [
      [from, face],
      [gate, face],
      [gate, face + 0.35],
      [to, face + 0.35],
      [to - 0.1, rearLine],
      [from, rearLine],
    ],
    top - 0.05
  )
}
/** Clipped hedge towards Millcroft Court, with the name of the court in front of it. */
function millcroft(k: Kit) {
  const { line, wide, high } = hedgeLine
  hedge(
    k,
    line.map(([u, d]): Vec2 => [u, -d]),
    high,
    wide,
    '#4d6d3d'
  )
  const [u, z] = [-1.5, 0.52 - line[0][1]],
    y = pavement(k, vicarage, u, z)
  k.box(u, y + 0.55, z, 1.76, 0.26, 0.04, '#b9b3a2')
  k.sign(u, y + 0.55, z + 0.026, 1.7, 0.22, 'MILLCROFT COURT', '#b9b3a2', '#3b3833', 0, {
    font: 'Arial,Helvetica,sans-serif',
    weight: 700,
    height: 0.74,
    border: false,
    pixelsPerMetre: 320,
  })
  for (const x of [u - 0.7, u + 0.7]) k.box(x, y + 0.2, z - 0.05, 0.07, 0.7, 0.05, '#6c5f4e')
}
function postBox(k: Kit) {
  const [u, d] = pillarBox,
    y = pavement(k, vicarage, u, -d),
    scarlet = 'enamel:#b81f28'
  k.cyl(u, y + 0.09, -d, 0.23, 0.23, 0.2, '#1e1d1c', 16)
  k.cyl(u, y + 0.75, -d, 0.21, 0.21, 1.2, scarlet, 16)
  k.cyl(u, y + 1.4, -d, 0.245, 0.23, 0.1, scarlet, 16)
  k.cyl(u, y + 1.49, -d, 0.12, 0.23, 0.09, scarlet, 16)
  k.box(u, y + 1.22, 0.205 - d, 0.24, 0.045, 0.02, '#161413')
  k.box(u, y + 0.98, 0.205 - d, 0.17, 0.22, 0.02, '#ecebe4')
}
