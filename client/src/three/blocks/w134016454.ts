import type { Vec2 } from '../../geo'
import { coat } from '../regional/homeFinish'
import { band, cover, dentils, forecourt, holeOf, joinery, quoins, type Light } from '../regional/millRoadEastParts'
import { kitchens } from '../regional/millRoadEastPlan'
import { bar, onPlot, painted, pipe, plain, rect, rendered, slope, stack, wall, type Plot } from '../regional/millRoadWork'
import { letters, shopfront, type Unit } from '../regional/romseyShopParts'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// 297 Mill Road, at the corner of Vinery Road, with the low shop beside it. White
// roughcast to Mill Road and dark brick with red bands to Vinery Road, over a grey
// shopfront which runs round the corner.
// 31 August 2021: https://capturingcambridge.org/mill-road-area/mill-road/297-mill-road/
// Hugh Venables, 29 November 2015, https://www.geograph.org.uk/photo/4805802
// 26 August 2021, https://www.geograph.org.uk/photo/6944679
// The fronts were measured in these views. Ridges and the roof behind the parapet
// follow the 2019 survey. The north side is an estimate.
const cast = rendered('#e6e4de'),
  grey = '#767983',
  pale = '#e3e2dd',
  white = '#eeede8',
  iron = '#26292c',
  lead = '#6d7278',
  gault = coat('gault:#a08d68'),
  red = coat('brick:#965c4a'),
  brown = coat('brick:#8c5443').tint,
  slates = 'slate:#5d6065'
const wide = 11.73,
  deep = 6.5,
  low = 5.2
const peak = { u: 7.7, y: 8.8 },
  eaves = 6.15,
  east = (peak.y - eaves) / (wide - peak.u),
  west = 0.76
/** Shopfront: underside and top of the fascia. */
const head = 2.9,
  top = 3.42
const name = 'CAMBRIDGE KITCHENS & BATHROOMS'

/** Raised flat surround of the white windows. */
function surround(k: Kit, o: Light) {
  const h = o.top - o.low
  for (const s of [-1, 1]) k.box(o.x + s * (o.w / 2 + 0.09), o.low + h / 2, 0.015, 0.18, h, 0.05, '#e9e7e1')
  k.box(o.x, o.top + 0.11, 0.025, o.w + 0.52, 0.22, 0.07, '#e9e7e1')
  k.box(o.x, o.low - 0.05, 0.04, o.w + 0.34, 0.1, 0.16, '#dedcd5')
}

/** Board on a bracket with the name reading upwards. */
function board(k: Kit, x: number, y: number) {
  k.box(x, y, 0.6, 0.06, 1.25, 0.86, '#83868f')
  k.box(x, y + 0.5, 0.09, 0.04, 0.04, 0.2, iron)
  k.box(x, y - 0.5, 0.09, 0.04, 0.04, 0.2, iron)
  for (const s of [-1, 1])
    for (const [i, text] of ['CAMBRIDGE', 'KITCHENS &', 'BATHROOMS'].entries())
      k.sign(
        x + s * 0.034,
        y,
        0.6 + s * (0.24 - i * 0.24),
        1.1,
        0.19,
        text,
        'transparent',
        i < 2 ? '#eceae4' : '#c9a08f',
        (s * Math.PI) / 2,
        { font: 'Arial,Helvetica,sans-serif', weight: 400, height: 0.8, border: false, pixelsPerMetre: 260, vertical: true }
      )
}

function shop(plot: Plot) {
  const { k, floor } = plot
  const units = (p: Vec2, q: Vec2, list: Unit[], step: number, label?: number, sill = 0.5) =>
    wall(plot, {
      p,
      q,
      tops: top,
      from: top - 0.1,
      paint: cast,
      dress: (w) => {
        const foot = plot.foot(p, q)
        shopfront(k, {
          span: [0, w],
          floor: step,
          foot,
          head,
          top,
          frame: grey,
          fascia: grey,
          riser: pale,
          sill,
          transom: head - 0.35,
          stock: 'none',
          room: '#b9b5ab',
          units: list,
        })
        // Bold cornice with a dark lead edge, and a dark plinth.
        k.box(w / 2, top - 0.04, 0.2, w + 0.3, 0.09, 0.22, grey)
        k.box(w / 2, top + 0.03, 0.2, w + 0.34, 0.05, 0.26, '#3e4247')
        if (label) letters(k, name, [w / 2, (head + top) / 2 - 0.02, 0.153], [label, 0.24], ['transparent', '#e8e6e0'], { weight: 400 })
      },
    })
  const { u, v } = kitchens.window
  const step = Math.max(0.02, floor(6.9, -0.4) + 0.03)
  const glass = (w: number, lights = 1): Unit => ({ w, kind: 'glass', lights, plain: true })
  const pier = (w: number): Unit => ({ w, kind: 'solid', paint: pale })
  const post = (w: number): Unit => ({ w, kind: 'solid' })
  units([u[0], v[0]], [u[1], v[0]], [post(0.12), glass(2.5), pier(0.3), glass(2.9, 2), post(0.12)], step, 4.2)
  units([u[0], v[1]], [u[0], v[0]], [glass(1)], step)
  units([u[1], v[0]], [u[1], v[1]], [glass(1)], step)
  const doorAt = kitchens.door
  units(
    [u[1], 0],
    doorAt[0],
    [post(0.32), { w: 0.92, kind: 'door' }, pier(0.6), glass(3.15, 2), pier(0.3)],
    step,
    3.6
  )
  const corner = Math.max(0.02, floor(12.3, 0) + 0.03)
  units(...doorAt, [pier(0.22), { w: 0.94, kind: 'door' }, pier(0.22)], corner)
  const side = kitchens.side
  units([side.u[1], side.v[0]], [side.u[1], side.v[1]], [pier(0.55), glass(4.35, 3), pier(0.45)], corner, 3)
  units([side.u[1], side.v[1]], [wide, side.v[1]], [pier(1)], corner)
  const foot = Math.min(plot.foot([0, 0], [wide, 0]), 0)
  for (const [p, q] of [
    [[u[0], v[0]], [u[1], v[0]]],
    [[u[1], v[0]], [u[1], v[1]]],
    [[7.4, 0], doorAt[0]],
    [[side.u[1], side.v[0]], [side.u[1], side.v[1]]],
  ] as [Vec2, Vec2][])
    bar(k, [p, foot / 2 + 0.06], [q, foot / 2 + 0.06], 0.12, 0.16 - foot, '#2a2a2b', 0, 0.06)
  // Console brackets at the ends of the fascias.
  for (const x of [6.05, 11.4]) {
    k.box(x, head + 0.18, 0.2, 0.16, 0.6, 0.22, grey)
    k.cyl(x, head + 0.4, 0.33, 0.12, 0.12, 0.18, grey, 10, 0, 0, Math.PI / 2)
    k.box(x, head - 0.22, 0.12, 0.12, 0.3, 0.12, grey)
  }
  // Lead over the parts which stand out.
  const edge = top + 0.055,
    up = top + 0.22,
    out = 0.32
  const lay = (...points: [number, number, number][]) => cover(k, points, lead)
  lay([u[0] - out, v[0] - out, edge], [u[1] + out, v[0] - out, edge], [u[1] + out, 0, edge], [u[1], 0.01, up], [u[0], 0.01, up], [u[0] - out, 0, edge])
  lay([u[1] + out, -out, edge], [doorAt[0][0] + 0.15, -out, edge], [wide, 0.01, up], [u[1] + out, 0.01, up])
  lay([doorAt[0][0] + 0.15, -out, edge], [doorAt[1][0] + out, doorAt[1][1] - 0.15, edge], [wide, 0.95, up], [wide, 0, up])
  lay(
    [side.u[1] + out, side.v[0] - 0.15, edge],
    [side.u[1] + out, side.v[1] + 0.2, edge],
    [wide - 0.01, side.v[1] + 0.2, up],
    [wide - 0.01, side.v[0], up]
  )
}

function upper(plot: Plot) {
  const { k } = plot
  const wins: Light[] = [
    { x: 7.62, w: 0.5, low: 6.35, top: 7.65, bars: [0.65], seed: 2 },
    { x: 7.35, w: 0.55, low: 4.12, top: 5.55, bars: [0.7], seed: 5 },
    { x: 9.95, w: 0.98, low: 4.1, top: 5.62, bars: [0.72], seed: 1 },
    { x: 1.55, w: 0.8, low: 4.1, top: 5.55, bars: [0.7], seed: 3 },
  ]
  wall(plot, {
    p: [0, 0],
    q: [wide, 0],
    tops: [
      [0, 6.75],
      [5.2, 6.9],
      [peak.u, peak.y],
      [wide, eaves],
    ],
    from: top,
    paint: cast,
    holes: wins.map(holeOf),
    dress: (w) => {
      for (const o of wins) {
        surround(k, o)
        joinery(k, o, white, 0.07)
      }
      // Coping of the parapet and slates over the edge of the gable.
      for (const [x0, y0, x1, y1, tint, h] of [
        [-0.05, 6.78, 5.2, 6.93, '#a9a69c', 0.1],
        [5.15, 6.9, peak.u, peak.y + 0.02, '#4a4b47', 0.07],
        [peak.u, peak.y + 0.02, w + 0.14, eaves - 0.07, '#4a4b47', 0.07],
      ] as [number, number, number, number, string, number][])
        k.box(
          (x0 + x1) / 2,
          (y0 + y1) / 2,
          -0.04,
          Math.hypot(x1 - x0, y1 - y0),
          h,
          0.24,
          tint,
          0,
          0,
          Math.atan2(y1 - y0, x1 - x0)
        )
      // Air conditioning unit, a small vent, floodlights and the street name plate.
      k.box(6.42, 7.05, 0.2, 0.86, 0.6, 0.32, '#c9c8c2')
      k.cyl(6.32, 7.05, 0.365, 0.21, 0.21, 0.02, '#5f6264', 14, Math.PI / 2)
      k.box(6.42, 6.71, 0.18, 0.7, 0.04, 0.34, '#8d9091')
      k.box(6.72, 5.02, 0.05, 0.3, 0.32, 0.1, iron)
      for (const y of [5.05, 5.45]) k.box(w - 0.2, y, 0.08, 0.1, 0.16, 0.16, '#3a3d40')
      board(k, 0.12, 4.6)
      board(k, 10.92, 4.75)
    },
  })
  // Canted oriel on the lead, with its own slate cap.
  const ring: Vec2[] = [
    [3.55, 0],
    [4.15, -0.62],
    [5.75, -0.62],
    [6.35, 0],
  ]
  const crown = 5.68
  const sashes: Light[][] = [
    [{ x: 0.44, w: 0.6, low: 4.05, top: 5.4, bars: [0.68], seed: 1 }],
    [
      { x: 0.42, w: 0.66, low: 4.05, top: 5.4, bars: [0.68], seed: 2 },
      { x: 1.18, w: 0.66, low: 4.05, top: 5.4, bars: [0.68], seed: 3 },
    ],
    [{ x: 0.44, w: 0.6, low: 4.05, top: 5.4, bars: [0.68], seed: 4 }],
  ]
  for (let i = 0; i < 3; i++)
    wall(plot, {
      p: ring[i],
      q: ring[i + 1],
      tops: crown,
      from: top + 0.05,
      paint: plain(pale),
      holes: sashes[i].map(holeOf),
      dress: (w) => {
        sashes[i].forEach((o) => joinery(k, o, white, 0.07))
        k.box(w / 2, 3.99, 0.04, w + 0.06, 0.09, 0.14, pale)
        k.box(w / 2, crown - 0.04, 0.07, w + 0.1, 0.12, 0.16, pale)
        k.box(w / 2, crown + 0.02, 0.1, w + 0.14, 0.05, 0.2, iron)
      },
    })
  const cap: [number, number, number][] = [
    [ring[0][0] - 0.12, 0, crown],
    [ring[1][0] - 0.06, ring[1][1] - 0.12, crown],
    [ring[2][0] + 0.06, ring[2][1] - 0.12, crown],
    [ring[3][0] + 0.12, 0, crown],
  ]
  const crest: [number, number, number][] = [
    [4.45, 0.01, 6.35],
    [5.45, 0.01, 6.35],
  ]
  const dark = '#50535a'
  cover(k, [cap[0], cap[1], crest[0]], dark)
  cover(k, [cap[1], cap[2], crest[1], crest[0]], dark)
  cover(k, [cap[2], cap[3], crest[1]], dark)
}

function vinery(plot: Plot) {
  const { k } = plot
  const wins: Light[] = [
    { x: 1.32, w: 0.76, low: 4.0, top: 5.45, bars: [0.72], seed: 2 },
    { x: 4.72, w: 0.8, low: 4.0, top: 5.45, bars: [0.72], seed: 4 },
  ]
  wall(plot, {
    p: [wide, 0],
    q: [wide + 0.07, deep],
    tops: eaves,
    from: top - 0.05,
    paint: gault,
    holes: wins.map(holeOf),
    dress: (w) => {
      for (const o of wins) {
        k.box(o.x, o.top + 0.13, 0.02, o.w + 0.24, 0.26, 0.06, '#e6e4de')
        joinery(k, o, white, 0.07)
        k.box(o.x, o.low - 0.05, 0.03, o.w + 0.14, 0.1, 0.16, '#d9d6cd')
        for (const s of [-1, 1]) quoins(k, o.x + (s * o.w) / 2, s as 1 | -1, o.low, o.top, red, 0.2)
      }
      // Roughcast turns the corner, then the brick begins with a red quoin.
      k.box(0.11, (top + eaves) / 2 - 0.1, 0.005, 0.24, eaves - top - 0.2, 0.03, '#e2e0d9')
      quoins(k, 0.24, 1, top, eaves - 0.45, red)
      quoins(k, w, -1, top, eaves - 0.45, red)
      for (const y of [3.85, 5.6]) band(k, 0.24, w, y, 0.09, brown, 0.02)
      band(k, 0.24, w, eaves - 0.36, 0.1, brown, 0.04)
      dentils(k, 0.24, w, eaves - 0.24, 0.12, [brown, coat('gault:#b3a27c').tint])
      band(k, 0, w, eaves - 0.12, 0.1, brown, 0.1)
      k.box(w / 2, eaves - 0.05, 0.16, w, 0.11, 0.13, iron)
      pipe(k, w - 0.2, top + 0.1, eaves - 0.05, iron, 0.045)
      board(k, 3.35, 4.65)
    },
  })
}

function roofs(plot: Plot) {
  const { k } = plot
  // Brick between the shopfront and the next house.
  wall(plot, { p: [wide + 0.06, kitchens.side.v[1] - 0.05], q: [wide + 0.07, deep], tops: top, paint: gault })
  const out = 0.2
  slope(plot, rect(peak.u, wide + out, 0.02, deep + 0.03), [-east, 0, peak.y + east * peak.u], slates)
  slope(plot, rect(3.6, peak.u, 0.02, deep + 0.03), [west, 0, peak.y - west * peak.u], slates)
  k.rod(peak.u, peak.y + 0.03, -0.02, peak.u, peak.y + 0.03, -deep, 0.09, '#54504b', 6)
  // Low roof behind the parapet, falling to the north.
  const fall = 0.2
  cover(
    k,
    [
      [0, 0.1, 6.62],
      [5.4, 0.1, 6.62],
      [5.4, low + 0.12, 6.62 - fall * low],
      [0, low + 0.12, 6.62 - fall * low],
    ],
    '#5d5f61'
  )
  const back = 6.62 - fall * low
  wall(plot, {
    p: [0, low],
    q: [0, 0],
    tops: [
      [0, back + 0.1],
      [low, 6.75],
    ],
    paint: cast,
    from: 2.6,
    dress: (w) =>
      k.box(w / 2, (back + 0.1 + 6.75) / 2 + 0.03, -0.04, Math.hypot(w, 6.65 - back), 0.09, 0.24, '#a9a69c', 0, 0, Math.atan2(6.65 - back, w)),
  })
  // The same wall beside the low shop, down to the pavement.
  wall(plot, { p: [0, 1.55], q: [0, 0], tops: 2.7, paint: cast })
  const rear: Light[] = [
    { x: 1.3, w: 0.8, low: 3.7, top: 4.9, bars: [0.6], seed: 1 },
    { x: 2.8, w: 0.5, low: 3.9, top: 4.8, seed: 2 },
  ]
  wall(plot, {
    p: [3.7, low],
    q: [0, low],
    tops: back - 0.02,
    paint: cast,
    holes: rear.map(holeOf),
    dress: (w) => {
      rear.forEach((o) => joinery(k, o, white))
      k.box(w / 2, back - 0.03, 0.12, w, 0.1, 0.12, iron)
    },
  })
  wall(plot, { p: [3.7, deep], q: [3.7, low], tops: peak.y - west * (peak.u - 3.7), paint: gault })
  wall(plot, {
    p: [wide + 0.07, deep],
    q: [3.7, deep],
    tops: [
      [0, eaves],
      [wide - peak.u, peak.y],
      [wide + 0.07 - 3.7, peak.y - west * (peak.u - 3.7)],
    ],
    paint: gault,
  })
  stack(k, 8.2, deep - 0.35, 1.5, 0.62, 7.9, 9.9, gault, { count: 4, tint: '#a5432c', high: 0.42 })
}

/** One storey with a tiled roof along Mill Road. */
function side(plot: Plot) {
  const { k, floor } = plot
  const [a, b, v] = [-5.1, -0.02, 1.5],
    lip = 2.8,
    mid = (v + low) / 2,
    crest = 4.4,
    rise = (crest - lip) / (mid - v)
  const at = (u: number) => u - a
  const step = Math.max(0.02, floor(-3, 1.1) + 0.03)
  const wins: Light[] = [
    { x: at(-4.55), w: 0.75, low: 0.95, top: 2.25, bars: [0.85], seed: 3 },
    { x: at(-1.72), w: 0.8, low: 0.95, top: 2.25, bars: [0.85], seed: 1 },
  ]
  const doors = [at(-3.7), at(-2.6)].map((x): Light => ({ x, w: 0.84, low: step, top: 2.25, deep: 0.16 }))
  wall(plot, {
    p: [a, v],
    q: [b, v],
    tops: lip,
    paint: painted('#e6e3dc'),
    holes: [...wins, ...doors].map(holeOf),
    dress: (w) => {
      for (const o of wins) {
        joinery(k, o, white)
        k.box(o.x, o.low - 0.05, 0.03, o.w + 0.12, 0.1, 0.16, '#cfccc3')
      }
      for (const { x } of doors) {
        k.box(x, (step + 2.25) / 2, -0.13, 0.84, 2.25 - step, 0.04, grey)
        k.box(x, 1.72, -0.105, 0.46, 0.62, 0.02, 'glass:#4a545c')
        k.box(x, step + 0.5, -0.105, 0.5, 0.6, 0.02, '#686b74')
        for (const s of [-1, 1]) k.box(x + s * 0.4, (step + 2.25) / 2, -0.09, 0.06, 2.25 - step, 0.08, white)
        k.box(x + 0.3, step + 1, -0.09, 0.04, 0.1, 0.05, 'metal:#c0bdb2')
        k.box(x, step - 0.05, 0, 0.9, 0.1, 0.32, 'stone:#a49e93')
      }
      k.box(at(-0.65), 1.6, 0.03, 1, 1.15, 0.05, grey)
      k.box(w / 2, lip - 0.06, 0.13, w, 0.11, 0.12, iron)
      band(k, 0, w, 0.08, 0.2, '#2a2a2b', 0.015)
      pipe(k, 0.12, Math.min(step, 0), lip - 0.1, iron)
    },
  })
  wall(plot, {
    p: [a, low],
    q: [a, v],
    tops: [
      [0, lip],
      [low - mid, crest],
      [low - v, lip],
    ],
    paint: painted('#e0ddd5'),
  })
  wall(plot, { p: [0, low], q: [a, low], tops: lip, paint: gault })
  const tiles = 'plain:#664a40'
  slope(plot, rect(a - 0.08, b, v - 0.16, mid), [0, rise, lip - rise * v], tiles)
  slope(plot, rect(a - 0.08, b, mid, low + 0.16), [0, -rise, crest + rise * mid], tiles)
  k.rod(a - 0.08, crest + 0.02, -mid, b, crest + 0.02, -mid, 0.09, '#6c4638', 6)
  bar(k, [[b - 0.05, v - 0.1], lip + 0.02], [[b - 0.05, mid], crest + 0.04], 0.2, 0.03, lead)
}

const model: BuildingDetail = {
  id: 'w134016454',
  name: '297 Mill Road',
  aliases: ['Cambridge Kitchens & Bathrooms'],
  view: [2304.2, 785.6, 2297.2, 774.4, 4.2],
  wall: 'gault:#a08d68',
  roof: slates,
  eaves,
  mass(k, site) {
    const { points } = site
    onPlot(k, site, points[1], points[2], (plot) => {
      forecourt(k, [-5.1, 15.2], [-3.9, 1.5])
      forecourt(k, [wide - 0.1, 15.2], [1.5, deep])
      shop(plot)
      upper(plot)
      vinery(plot)
      roofs(plot)
      side(plot)
    })
    return true
  },
}
export default model
