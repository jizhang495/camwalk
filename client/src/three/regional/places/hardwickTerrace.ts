import type { Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, terrain, type Kit } from '../../kit'
import {
  archRing,
  basket,
  door,
  lintel,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  room,
  sash,
  sill,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../gwydirParts'
import { coat, sheet } from '../homeFinish'
import type { Place } from '../placePainters'
import { back, end, front, returns, start, terrace } from './plans/hardwickTerrace'

// Hardwick Street east side, looking south from Newnham Croft Street
// (John Sutton, 16 February 2018) and towards Merton Street (20 November 2021).
// https://www.geograph.org.uk/photo/5681769
// https://www.geograph.org.uk/photo/7023369
// No front gardens on this side. The coloured doors open straight off
// the pavement. Keep even the inset scrapers close to the wall.
const cream = 'painted:#f6efcd',
  chalk = 'painted:#faf8f0',
  stock = 'gault:#b5a17e:#a19175:.78',
  honey = 'gault:#ddc799:#ac997e:.63'
const white = '#f9f8ef',
  iron = '#282625',
  sage = '#b6c4aa',
  stone = '#e5d5b1'
const depth = back - front

// End of each frontage in the surveyed frame, brick finish, door paint,
// handing and individual details. Interpolate the bays hidden by parked cars.
type House = {
  to: number
  finish: string
  paint: string
  left?: boolean
  arch?: boolean
  scraper?: boolean
  shutters?: boolean
  box?: boolean
  basket?: boolean
}
const houses: House[] = [
  { to: 13.79, finish: cream, paint: '#435360', scraper: true },
  { to: 20.37, finish: stock, paint: '#604033' },
  { to: 26.19, finish: honey, paint: '#355447' },
  { to: 31.12, finish: 'painted:#fae3b1', paint: '#893930', left: true },
  { to: 36.17, finish: chalk, paint: '#414842' },
  { to: 41.36, finish: stock, paint: '#722c2b', left: true, scraper: true },
  { to: 46.29, finish: 'painted:#edebdc', paint: '#283943' },
  { to: 50.34, finish: stock, paint: '#8b413c', left: true },
  { to: 55.13, finish: chalk, paint: sage, shutters: true },
  { to: 60.93, finish: cream, paint: '#74342f', left: true, scraper: true, box: true },
  { to: 66.55, finish: stock, paint: '#794232', left: true, basket: true },
  { to: 71.78, finish: 'gault:#ad9a7e:#998771:.66', paint: '#49585a', arch: true, left: true },
  { to: 77.45, finish: chalk, paint: '#2e494a', scraper: true },
  { to: 82.43, finish: 'painted:#f4ddaa', paint: '#495955', left: true },
  { to: end, finish: chalk, paint: '#54342a' },
]

// The pale green shutters have two banks of horizontal louvres and dark
// strap hinges. The window can still be seen between the open leaves.
function shutters(k: Kit, o: Opening) {
  const height = o.top - o.low
  for (const side of [-1, 1]) {
    const x = o.x + side * (o.w / 2 + 0.278)
    k.box(x, o.low + height / 2, 0.043, 0.469, height, 0.065, '#66715f')
    for (const s of [-1, 1]) k.box(x + s * 0.207, o.low + height / 2, 0.073, 0.055, height, 0.062, sage)
    for (const y of [o.low + 0.046, o.low + height / 2, o.top - 0.046])
      k.box(x, y, 0.073, 0.365, 0.092, 0.062, sage)
    const n = height > 1.5 ? 12 : 10
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < n; i++) {
        const dy = (height / 2 - 0.138) / n
        k.box(x, o.low + (j * height) / 2 + 0.092 + dy * (i + 0.5), 0.092, 0.36, 0.032, dy * 0.96, sage, 0.59)
      }
    for (const y of [o.low + 0.18, o.top - 0.18])
      k.box(x - side * 0.202, y, 0.111, 0.135, 0.048, 0.014, 'metal:#677063')
  }
}
function scraper(k: Kit, o: Opening) {
  const { x, low } = o
  sheet(k, x - o.w / 2, x + o.w / 2, low, o.top, -o.deep, '#1b1a19')
  archRing(k, o, iron, 0.024, 0.038, 0.016)
  for (const sign of [-1, 1]) k.box(x + sign * 0.113, low + 0.126, 0.008, 0.028, 0.252, 0.035, iron)
  k.box(x, low + 0.124, 0.018, 0.235, 0.033, 0.054, 'metal:#4b4842')
}

function cottage(k: Kit, s: Site, house: House, i: number, l: number, r: number, eaves: number) {
  const width = r - l,
    { finish, paint, left, arch } = house
  const gate = left ? 0.97 : width - 1.027
  const ground = s.grade(l + gate, 0.22),
    step = ground + 0.148
  const top = ground + (i < 4 ? 2.788 : 2.655)
  const upper = eaves - 0.402
  const x = house.shutters ? 1.207 : left ? width * 0.705 : width * (i === 0 ? 0.218 : 0.314)
  const leaf = opening(gate, 1.014, step, top + (arch ? 0.244 : 0), 0.268)
  if (arch) leaf.round = true
  const bottom = opening(x, i === 0 ? 1.38 : 1.262, ground + (house.shutters ? 0.647 : 0.79), top, 0.158)
  const high = opening(x, 1.158, upper - 1.402, upper, 0.135)
  const other = opening(
    house.shutters ? gate - 0.113 : left ? 1.439 : width - 1.47,
    1.038,
    upper - 1.402,
    upper,
    0.135
  )
  const ops = [leaf, bottom, high, other]
  const niche = opening(gate + (left ? 0.86 : -0.86), 0.226, ground + 0.051, ground + 0.422, 0.122)
  if (house.scraper) {
    niche.round = true
    ops.push(niche)
  }
  const bands: Bands = [
    [ground + 0.218, coat(finish.startsWith('painted') ? 'painted:#35302d' : finish)],
    [10, coat(finish)],
  ]
  const head = finish === stock ? stone : white
  wall(k, s, [l, 0], [r, 0], { tops: eaves, bands, ops, phase: l }, () => {
    door(k, leaf, {
      paint,
      frame: house.shutters ? sage : white,
      over: arch ? 0.671 : 0.424,
      glass: room(i + 3),
      step: house.shutters ? '#ad4836' : i === 9 ? iron : '#bcb6aa',
    })
    if (arch) {
      archRing(k, leaf, white, 0.183, 0.226, 0.068)
      for (const side of [-1, 1]) k.box(gate + side * 0.605, step + 1, 0.034, 0.178, 2, 0.07, white)
    } else if (!house.shutters) lintel(k, leaf, head, 0.252, 0.169, 0, 0.018)
    if (house.scraper) scraper(k, niche)
    for (const [j, o] of [bottom, high, other].entries()) {
      sash(k, o, {
        frame: white,
        lights: i === 0 || i === 2 ? 2 : 1,
        glass: room(i * 4 + j),
        blind: (i + 2 * j) % 7 === 0 ? 0.345 : undefined,
      })
      sill(k, o, house.shutters ? sage : white, 0.092, 0.086, 0.086)
      if (house.shutters) shutters(k, o)
      else if (!j || i === 2) lintel(k, o, head, 0.242, 0.198, 0, 0.016)
    }
    if (i % 2 === 1 || i === 0 || i === 10) {
      pipe(k, width - 0.043, ground + 0.025, eaves - 0.104)
      for (const y of [ground + 0.88, ground + 2.86, eaves - 0.58])
        k.box(width - 0.043, y, 0.06, 0.138, 0.038, 0.153, '#302e2d')
    }
    if (house.basket) basket(k, x - 0.876, ground + 1.457, 0.308, ['#efb32e', '#b43629', '#bc4b37'])
    if (house.shutters) {
      k.box(gate, ground + 0.076, 0.137, 0.264, 0.091, 0.019, '#403c31')
      for (let n = 0; n < 3; n++) k.box(gate, ground + 0.052 + n * 0.027, 0.149, 0.249, 0.009, 0.007, '#c2b7a4')
    }
    if (house.box) {
      k.box(x, bottom.low + 0.076, 0.053, 1.007, 0.151, 0.185, '#6c695a')
      for (let j = 0; j < 8; j++) {
        k.box(
          x - 0.42 + j * 0.122,
          bottom.low + 0.17,
          0.063,
          0.13,
          0.092,
          0.139,
          'foliage:#60713e',
          0.34,
          j,
          0.41
        )
        k.box(
          x - 0.42 + j * 0.122,
          bottom.low + 0.21,
          0.11,
          0.047,
          0.052,
          0.051,
          j % 2 ? '#dea52b' : '#8c302d',
          0.51,
          j,
          0.14
        )
      }
    }
  })
}

// Roof sections from the 1 m EA composite. The first four cottages are
// taller and steeper. A lower single bay sits just north of the shutters.
// Last frontage, eaves height, ridge height and slate tint.
const roofs: [number, number, number, string][] = [
  [3, 6.071, 8.983, '#59585a'],
  [5, 5.758, 7.983, '#666262'],
  [6, 5.358, 7.61, '#555357'],
  [9, 5.55, 7.941, '#525359'],
  [12, 5.312, 7.688, '#615d59'],
  [14, 5.678, 8.285, '#565358'],
]
const stacks = [
  [8.27, 10.09, 2],
  [14.22, 9.906, 3],
  [20.37, 9.89, 3],
  [26.19, 9.71, 2],
  [36.17, 8.941, 3],
  [45.84, 8.596, 2],
  [61.05, 8.895, 3],
  [71.78, 8.583, 3],
  [77.45, 8.736, 2],
  [86.76, 9.05, 2],
]

function row(k: Kit, s: Site) {
  const stockwork = coat(stock)
  let first = 0
  for (const [last, h, peak, tint] of roofs) {
    const l = first ? houses[first - 1].to - start : 0,
      r = houses[last].to - start
    const grade = s.grade((l + r) / 2, 0.23)
    const eaves = h + grade,
      top = peak + grade,
      half = depth / 2
    for (let i = first; i <= last; i++) {
      cottage(k, s, houses[i], i, i ? houses[i - 1].to - start : 0, houses[i].to - start, eaves)
    }
    const slate = {
      eaves,
      run: half,
      rise: peak - h,
      out: 0.131,
      trim: '#423e3c',
      gutter: iron,
      paint: coat('slate:' + tint),
    }
    pitch(k, s, [l, 0], [r, 0], slate)
    pitch(k, s, [r, -depth], [l, -depth], slate)
    ridge(k, [l, top, -half], [r, top, -half], tint)
    const gable: Vec2[] = [
      [0, eaves],
      [half, top],
      [depth, eaves],
    ]
    const bands: Bands = [[10, stockwork]]
    wall(k, s, [r, 0], [r, -depth], {
      tops: gable,
      bands,
      base: last === houses.length - 1 ? undefined : eaves - 0.79,
    })
    wall(k, s, [l, -depth], [l, 0], {
      tops: gable,
      bands: first
        ? bands
        : [
            [grade + 0.218, coat('painted:#35302d')],
            [10, coat(cream)],
          ],
      base: first ? eaves - 0.79 : undefined,
    })
    // Continue the back wall above the lower returns. Put sashes only
    // where a garden can see them, clear of the roofs meeting the wall.
    const ops: Opening[] = []
    for (let i = first; i <= last; i++) {
      const a = i ? houses[i - 1].to : start,
        b = houses[i].to
      const x = [(a + b) / 2, a + 1.04, b - 1.04].find((x) =>
        returns.every(([left, right]) => x < left - 0.71 || x > right + 0.71)
      )
      if (x !== undefined)
        ops.push(
          opening(r + start - x, 1.05, eaves - 1.81, eaves - 0.56),
          opening(r + start - x, 1.05, grade + 0.916, grade + 2.336)
        )
    }
    wall(k, s, [r, -depth], [l, -depth], { tops: eaves, bands, ops }, () => {
      for (const o of ops) sash(k, o, { lights: 1 })
    })
    for (const [x, y, count] of stacks)
      if (x - start >= l && x - start < r) {
        stack(k, {
          x: x - start,
          z: -half,
          wide: 0.59,
          long: 1.082,
          low: top - 0.57,
          top: y + grade,
          pots: count,
          brick: stockwork,
          clay: '#804732',
        })
      }
    first = last + 1
  }
  gardens(k, s)
}

function gardens(k: Kit, s: Site) {
  const bands: Bands = [[9, coat(stock)]]
  for (const [a, b, d, h] of returns) {
    const l = a - start,
      r = b - start,
      base = s.grade((l + r) / 2, front - d)
    const p: Vec2 = [r, front - d],
      q: Vec2 = [l, front - d],
      eaves = h + base
    const high = base + Math.min(h + 0.92, 5.215),
      run = d - back
    const ops = [opening((r - l) / 2, 1.13, 0.888 + base, 2.31 + base)]
    if (h > 4.44) ops.push(opening((r - l) / 2, 1.03, base + 3.07, eaves - 0.23))
    wall(k, s, p, q, { tops: eaves, bands, ops }, () => {
      for (const o of ops) sash(k, o, { lights: 1 })
    })
    wall(k, s, [r, -depth], p, {
      tops: [
        [0, high],
        [run, eaves],
      ],
      bands,
    })
    wall(k, s, q, [l, -depth], {
      tops: [
        [0, eaves],
        [run, high],
      ],
      bands,
    })
    pitch(k, s, p, q, { eaves, run, rise: high - eaves, out: 0.11, trim: iron, paint: coat('slate:#636165') })
  }
}

export default {
  homes: {
    w174759673(k, site) {
      const corrected = { ...site, points: terrace }
      rigid(k, foundationLevel(corrected), () =>
        onFront(k, corrected, 0, (s) => {
          row(k, s)
          // Asphalt from the threshold to the back of the public pavement.
          terrain(k, () => {
            const paint = 'asphalt:#847f76'
            k.convexGround(
              [
                [0, 0],
                [0, 1.09],
                [s.width, 1.09],
                [s.width, 0],
              ],
              0.012,
              paint
            )
            k.convexGround(
              [
                [0, 1.09],
                [0, -depth],
                [-4.05, -depth],
                [-3.62, 1.09],
              ],
              0.012,
              paint
            )
          })
        })
      )
    },
  },
} satisfies Place
