import type { Vec2 } from '../../geo'
import { bicycle } from '../furniture'
import { terrain, type Kit } from '../kit'
import { clump } from '../plants'
import { onEdge, onFront, type Bands, type Site } from '../regional/gwydirParts'
import { coat, dim, face, flat, sheet, type Point } from '../regional/homeFinish'
import { downpipe, ground, plane, side, soldiers, type Item } from '../regional/catharineParts'
import { warehouse as plan } from '../regional/catharinePlan'
import { barge, flatRoof } from '../regional/stMartinParts'
import type { BuildingDetail } from './types'

// 73 Sedgwick Street, the house that replaced a timber merchant's store about
// 2018. The upper floor is clad in timber louvres under a clipped gable and
// hangs over a ground floor of whitish brick.
// Seen on: the photograph of the finished front in Mark Brinkley's article of
// 23 October 2020 at
// https://www.homebuilding.co.uk/features/why-i-chose-sips-for-my-project
// The planning report 16/0211/FUL of 1 June 2016 gives the eaves, the ridge,
// the dark grey metal roof, the brick sides with a strip of louvres and a
// copper panel, the louvred back and the low rear part:
// https://democracy.cambridge.gov.uk/documents/s34237/160211FUL%20-%2073%20Sedgwick%20Street.pdf
// Sizes behind the front follow the survey. The windows at the side and at the
// back are an estimate from the report.
const { left, gable, right, over, front, back, strip, link, end, room } = plan
const brick = coat('gault:#d6c8b2'),
  heads = coat('gault:#c4ae90'),
  zinc = flat('#4b5054'),
  oldBrick = coat('gault:#97866a')
const metal = '#52575b',
  bronze = '#4a433d',
  copper = '#5f3f38',
  timber = '#b3a08c',
  louvre = '#5b4034',
  dark = '#21160f',
  boards = '#c3b2a2'
const eaves = 5.1,
  top = 6.76,
  soffit = 2.35,
  flatTop = 5.08,
  low = 3.1
/** Feet and ends of the level top of the clipped gable. */
const clipped: Vec2[] = [
  [left, eaves],
  [1.33, top],
  [2.63, top],
  [gable, eaves],
]
const brickBands: Bands = [[99, brick]]

/** Timber louvres from X0 to X1 over a dark wall, clear of the hole. */
function louvres(
  k: Kit,
  from: number,
  to: number,
  extent: (y: number) => Vec2,
  hole?: { x: Vec2; y: Vec2 },
  joint?: number
) {
  for (let y = from + 0.05; y < to; y += 0.1) {
    const [a, b] = extent(y)
    let parts: Vec2[] = [[a, b]]
    if (hole && y > hole.y[0] && y < hole.y[1])
      parts = [
        [a, hole.x[0]],
        [hole.x[1], b],
      ]
    else if (joint && y > hole!.y[1])
      parts = [
        [a, joint - 0.012],
        [joint + 0.012, b],
      ]
    for (const [l, r] of parts) {
      if (r - l < 0.04) continue
      k.box((l + r) / 2, y, 0.035, r - l, 0.02, 0.09, louvre, 0.38)
      k.box((l + r) / 2, y - 0.014, 0.082, r - l, 0.032, 0.014, timber)
    }
  }
}
/** Louvred gable at the front and at the back. */
function gableFace(k: Kit, wide: number, hole: { x: Vec2; y: Vec2 }, joint?: number) {
  const slope = (y: number) => Math.max(0, y - eaves) * ((1.33 - left) / (top - eaves))
  face(
    k,
    [
      [0, soffit, 0],
      [wide, soffit, 0],
      [wide, eaves, 0],
      [wide - 1.6, top, 0],
      [1.63, top, 0],
      [0, eaves, 0],
    ],
    flat(dark),
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [1, 1],
      [0, 1],
      [0, 1],
    ]
  )
  for (let x = 0.3; x < wide; x += 0.6)
    if (x < hole.x[0] || x > hole.x[1])
      k.box(x, (soffit + eaves) / 2 + 0.2, 0.012, 0.045, eaves - soffit, 0.02, '#6f4a35')
  louvres(k, soffit, top - 0.06, (y) => [slope(y) + 0.02, wide - slope(y) - 0.02], hole, joint)
  const line: Vec2[] = [
    [-0.06, eaves - 0.04],
    [1.63, top + 0.05],
    [wide - 1.6, top + 0.05],
    [wide + 0.06, eaves - 0.04],
  ]
  for (let i = 1; i < line.length; i++) barge(k, line[i - 1], line[i], 0.06, 0.13, 0.24, metal)
}
/** Window with white shutters inside. */
function shuttered(k: Kit, l: number, r: number, y0: number, y1: number, z: number, leaves = 2) {
  const f = 0.055,
    [x, y] = [(l + r) / 2, (y0 + y1) / 2]
  sheet(k, l, r, y0, y1, z, 'glass:#5d6c73')
  const step = 0.075
  for (let i = 0; i < leaves; i++) {
    const wide = (r - l - 2 * f) / leaves,
      a = l + f + i * wide + 0.03,
      b = a + wide - 0.06
    for (let h = y0 + f + 0.05; h < y1 - f - 0.03; h += step)
      sheet(k, a, b, h, h + 0.046, z + 0.004, h - y0 > (y1 - y0) * 0.55 ? '#a3b1b8' : '#c6cfce')
    for (const e of [a, b]) sheet(k, e - 0.022, e + 0.022, y0 + f, y1 - f, z + 0.006, '#d3d9d7')
  }
  for (const t of [-1, 1]) {
    k.box(x + (t * (r - l - f)) / 2, y, z + 0.03, f, y1 - y0, 0.06, bronze)
    k.box(x, y + (t * (y1 - y0 - f)) / 2, z + 0.03, r - l - 2 * f, f, 0.06, bronze)
  }
}
const pane = (from: number, to: number, y0: number, y1: number, glass?: string, bars: number[] = []): Item => ({
  from,
  to,
  low: y0,
  top: y1,
  deep: 0.09,
  paint: (k, o) => {
    const f = 0.06
    sheet(k, from + f, to - f, y0 + f, y1 - f, -0.08, glass ?? 'glass:#39454d')
    for (const t of [-1, 1]) {
      k.box(o.x + t * (o.w / 2 - f / 2), (y0 + y1) / 2, -0.045, f, y1 - y0, 0.09, bronze)
      k.box(o.x, (y0 + y1) / 2 + t * ((y1 - y0) / 2 - f / 2), -0.045, o.w - 2 * f, f, 0.09, bronze)
    }
    for (const x of bars) k.box(x, (y0 + y1) / 2, -0.045, f, y1 - y0 - 2 * f, 0.09, bronze)
    k.box(o.x, y0 - 0.012, 0.012, o.w + 0.04, 0.03, 0.07, bronze)
  },
})

/** White door with a tall light in it, at the back of a grey porch. */
const porch: Item = {
  from: 4.44,
  to: 5.4,
  top: 2.14,
  deep: 0.72,
  lining: '#8d8f8e',
  paint: (k, o) => {
    const z = -o.deep,
      h = o.top - o.low,
      white = '#eef0f0'
    sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, z + 0.002, white)
    for (const t of [-1, 1]) k.box(o.x + t * (o.w / 2 - 0.035), o.low + h / 2, z + 0.05, 0.07, h, 0.09, white)
    k.box(o.x, o.top - 0.035, z + 0.05, o.w - 0.14, 0.07, 0.09, white)
    k.box(o.x, o.low + (h - 0.07) / 2, z + 0.035, o.w - 0.16, h - 0.09, 0.05, '#f1f3f3')
    const l = o.x - 0.24
    sheet(k, l - 0.12, l + 0.12, o.low + 0.2, o.top - 0.22, z + 0.0625, '#b9bdbd')
    sheet(k, l - 0.1, l + 0.1, o.low + 0.22, o.top - 0.24, z + 0.066, 'glass:#55636a')
    for (let y = o.low + 0.36; y < o.top - 0.2; y += 0.3)
      sheet(k, l + 0.14, o.x + 0.39, y, y + 0.014, z + 0.0625, '#cfd3d3')
    k.box(o.x + 0.14, o.low + 0.88, z + 0.066, 0.27, 0.06, 0.02, '#c3c7c7')
    k.rod(l - 0.17, o.low + 0.3, z + 0.11, l - 0.17, o.top - 0.35, z + 0.11, 0.014, '#c6caca', 6)
    k.box(o.x, o.low - 0.02, z / 2, o.w, 0.05, o.deep, 'flags:#cfc6b8')
  },
}

function streetFront(k: Kit, s: Site) {
  // Ground floor, with the flat-roofed strip beside the gable.
  const [p, q]: [Vec2, Vec2] = [
    [left, -front],
    [right, -front],
  ]
  const x = (u: number) => u - left
  side(
    k,
    s,
    p,
    q,
    {
      tops: soffit + 0.02,
      bands: brickBands,
      items: [
        {
          from: x(1.33),
          to: x(2.63),
          low: 1,
          top: 2.1,
          deep: 0.1,
          paint: (k, o) => {
            const m = o.x
            shuttered(k, o.x - o.w / 2, m, o.low, o.top, -0.1, 1)
            shuttered(k, m, o.x + o.w / 2, o.low, o.top, -0.1, 1)
            k.box(o.x, o.low - 0.012, 0, o.w + 0.03, 0.03, 0.1, bronze)
          },
        },
        pane(x(3.29), x(3.91), 0.22, 2.09),
        { ...porch, from: x(4.16), to: x(5.08) },
      ],
    },
    () => {
      soldiers(k, 0, x(4.14), 2.13, heads, { high: 0.2 })
      // Bronze roundel, bell and house number.
      k.cyl(x(0.49), 1.68, 0.02, 0.105, 0.105, 0.03, '#4c443d', 18, Math.PI / 2)
      k.box(x(4.03), 1.68, 0.008, 0.125, 0.13, 0.014, '#5b5f60')
      k.box(x(4.03), 1.5, 0.012, 0.035, 0.1, 0.02, '#1d1f20')
    }
  )
  side(k, s, [gable, -front], q, { tops: flatTop, bands: brickBands, base: soffit, phase: x(gable) }, (w) => {
    k.box(w / 2 + 0.05, flatTop + 0.03, 0.02, w + 0.14, 0.09, 0.16, metal)
    downpipe(k, w - 0.14, s.grade(right - 0.14, -front + 0.1), flatTop - 0.06, 0.07, '#6c7073')
  })
  k.sign(4.03, 1.68, -front + 0.018, 0.105, 0.1, '73', '#5b5f60', '#eceeee', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 500,
    height: 0.62,
    pixelsPerMetre: 900,
  })
  // The overhang: boarded soffit, louvred front and the short louvred returns.
  k.box(
    (left + gable) / 2,
    soffit - 0.02,
    -(over + front) / 2 - 0.02,
    gable - left,
    0.05,
    front - over,
    '#a48a72'
  )
  for (let i = 1; i < 6; i++)
    k.box(
      (left + gable) / 2,
      soffit - 0.047,
      -over - (i * (front - over)) / 6,
      gable - left,
      0.005,
      0.01,
      '#6e5846'
    )
  onEdge(k, [left, -over], [gable, -over], (w) => {
    const hole = { x: [x(0.46), x(3.47)] as Vec2, y: [3.16, 4.53] as Vec2 }
    gableFace(k, w, hole, x(1.97))
    // One long bronze frame: a window, two copper panels, a window.
    const [l, r] = hole.x,
      [a, b] = hole.y
    for (const [c, wide, h, tall] of [
      [l + 0.025, 0.05, (a + b) / 2, b - a],
      [r - 0.025, 0.05, (a + b) / 2, b - a],
      [(l + r) / 2, r - l, a + 0.03, 0.06],
      [(l + r) / 2, r - l + 0.04, b - 0.025, 0.05],
    ])
      k.box(c, h, 0.07, wide, tall, 0.16, bronze)
    shuttered(k, l + 0.05, x(1.42), a + 0.06, b - 0.05, 0.05)
    shuttered(k, x(2.53), r - 0.05, a + 0.06, b - 0.05, 0.05)
    for (const [c, tint] of [
      [1.697, copper],
      [2.253, dim(copper, 1.12)],
    ] as const)
      k.box(x(c), (a + b) / 2, 0.075, 0.545, b - a - 0.1, 0.03, tint)
    k.box(x(1.975), (a + b) / 2, 0.095, 0.022, b - a - 0.1, 0.03, dim(copper, 0.75))
  })
}

/** Obscured side windows, louvres and a copper panel at the first floor. */
function flank(k: Kit, s: Site) {
  // The south side, seen over the garden wall. X runs from the back.
  const x = (v: number) => back - v
  side(
    k,
    s,
    [left, -back],
    [left, -front],
    {
      tops: eaves,
      bands: brickBands,
      items: [
        pane(x(7.6), x(6.5), 3.35, 4.35, 'glass:#b3bfbf'),
        pane(x(7.9), x(7.1), 1.1, 2.1),
        pane(x(5.2), x(4.4), 1.1, 2.1),
      ],
    },
    (w) => {
      soldiers(k, x(7.6) - 0.05, x(6.5) + 0.05, 4.35, heads)
      for (const a of [7.9, 5.2]) soldiers(k, x(a) - 0.05, x(a) + 0.85, 2.1, heads)
      k.box(w / 2, eaves - 0.06, 0.09, w, 0.09, 0.12, metal)
    }
  )
  onEdge(k, [left, -front - 1.9], [left, -over], (w) => {
    sheet(k, 0.9, w, soffit, eaves, 0.012, dark)
    louvres(k, soffit, eaves - 0.05, () => [0.9, w - 0.01])
    k.box(0.45, (soffit + eaves) / 2, 0.03, 0.9, eaves - soffit, 0.05, copper)
    for (const c of [0.01, 0.9]) k.box(c, (soffit + eaves) / 2, 0.05, 0.03, eaves - soffit, 0.09, bronze)
  })
  // Over the flat roof and the way to the next house.
  onEdge(k, [gable, -over], [gable, -front], (w) => {
    sheet(k, 0, w, soffit, eaves, 0.002, dark)
    louvres(k, soffit, eaves - 0.05, () => [0.01, w])
  })
  side(k, s, [right, -front], [right, -strip], { tops: flatTop, bands: brickBands }, (w) => {
    k.box(w / 2, flatTop + 0.03, 0.02, w + 0.1, 0.09, 0.14, metal)
  })
  side(k, s, [right, -strip], [gable, -strip], { tops: flatTop, bands: brickBands }, (w) =>
    k.box(w / 2, flatTop + 0.03, 0.02, w, 0.09, 0.14, metal)
  )
  side(k, s, [gable, -strip], [gable, -back], { tops: eaves, bands: brickBands })
}

function roof(k: Kit, s: Site) {
  const [f, b] = [-over + 0.12, -back - 0.12]
  const at = (i: number, z: number): Point => [clipped[i][0], clipped[i][1] + 0.03, z]
  for (let i = 0; i < 3; i++) {
    plane(k, s, zinc, eaves, at(i, f), at(i + 1, f), at(i + 1, b), at(i, b))
    // Standing seams.
    const [x, y] = clipped[i],
      [u, v] = clipped[i + 1],
      wide = Math.hypot(u - x, v - y)
    if (i === 1) continue
    for (let z = f - 0.5; z > b; z -= 0.52)
      k.box(
        (x + u) / 2,
        (y + v) / 2 + 0.045,
        z,
        wide,
        0.035,
        0.02,
        dim('#4b5054', 1.15),
        0,
        0,
        Math.atan2(v - y, u - x)
      )
  }
  // Roof lights over the bathroom, in the south slope.
  for (const z of [-5.4, -7.2])
    k.at(0.52, eaves + 0.82 + 0.07, z, 0, () => {
      k.box(0, 0, 0, 0.9, 0.06, 0.66, '#3b3f42', 0, 0, Math.PI / 4)
      k.box(-0.012, 0.014, 0, 0.78, 0.06, 0.54, 'glass:#5b6b75', 0, 0, Math.PI / 4)
    })
  flatRoof(k, s, [gable, right], [-strip, -front], flatTop, flat('#6b6e70'))
}

/** Louvred back, the low link and the garden room. */
function rear(k: Kit, s: Site) {
  onEdge(k, [gable, -back], [left, -back], (w) => {
    const hole = { x: [0.7, 3.1] as Vec2, y: [3.1, 4.5] as Vec2 }
    gableFace(k, w, hole)
    k.box(1.9, 3.8, 0.03, 2.4, 1.4, 0.05, copper)
    shuttered(k, 0.75, 1.75, 3.16, 4.44, 0.055)
    shuttered(k, 2.05, 3.05, 3.16, 4.44, 0.055)
  })
  const flatEdge = (w: number) => k.box(w / 2, low + 0.02, 0.02, w + 0.06, 0.12, 0.14, metal)
  side(k, s, [right, -strip], [right, -link], { tops: low, bands: brickBands, phase: 7 }, flatEdge)
  side(k, s, [right, -link], [gable, -link], { tops: low, bands: brickBands }, flatEdge)
  side(
    k,
    s,
    [left, -link],
    [left, -back],
    { tops: low, bands: brickBands, items: [pane(0.7, 3.5, 0.12, 2.3, undefined, [2.1])] },
    flatEdge
  )
  flatRoof(k, s, [left, right], [-link, -strip], low, flat('#6b6e70'))
  const ridge = (room + gable) / 2,
    peak = 4.05,
    foot = 2.75
  side(k, s, [gable, -link], [gable, -end], { tops: foot, bands: brickBands })
  side(
    k,
    s,
    [gable, -end],
    [room, -end],
    {
      tops: [
        [0, foot],
        [gable - ridge, peak],
        [gable - room, foot],
      ],
      bands: brickBands,
      items: [pane(1.05, 4.05, 0.12, 2.3, undefined, [2.05, 3.05])],
    },
    (w) => {
      soldiers(k, 1, 4.1, 2.3, heads)
      barge(k, [-0.1, foot], [w / 2, peak + 0.07], 0.06, 0.14, 0.16, metal)
      barge(k, [w / 2, peak + 0.07], [w + 0.1, foot], 0.06, 0.14, 0.16, metal)
    }
  )
  side(k, s, [room, -end], [room, -link], { tops: foot, bands: brickBands })
  side(k, s, [room, -link], [gable, -link], {
    tops: [
      [0, foot],
      [ridge - room, peak],
      [gable - room, foot],
    ],
    bands: brickBands,
  })
  const [f, b] = [-link + 0.06, -end - 0.12]
  for (const [e, t] of [
    [room, -1],
    [gable, 1],
  ] as const)
    plane(
      k,
      s,
      zinc,
      foot,
      [e + t * 0.12, foot - 0.03, f],
      [ridge, peak + 0.05, f],
      [ridge, peak + 0.05, b],
      [e + t * 0.12, foot - 0.03, b]
    )
}

/** Paved forecourt, bin store, gates and the old garden wall. */
function forecourt(k: Kit, s: Site) {
  ground(
    k,
    0.014,
    'flags:#d6cbbb',
    [left - 0.35, 0.05],
    [right + 0.35, 0.05],
    [right + 0.05, -front],
    [left, -front]
  )
  const tarmac = 'asphalt:#8b8986'
  ground(
    k,
    0.012,
    tarmac,
    [plan.gardenEnd, -0.1],
    [left - 0.35, -0.1],
    [left - 0.05, -plan.gardenLine],
    [plan.gardenEnd, -plan.gardenLine]
  )
  ground(k, 0.012, tarmac, [right + 0.05, -front - 0.4], [right + 0.35, 0.05], [6.6, 0.05], [6.4, -front - 0.4])
  ground(k, 0.02, 'flags:#8f8f8c', [1.9, -0.02], [right + 0.4, -0.02], [right + 0.4, 0.1], [1.9, 0.1])
  // Bin store with a planted roof.
  const y = s.grade(0.5, -0.9),
    [l, r, z] = [left, 1.35, -0.85]
  k.box((l + r) / 2, y + 0.62, (z - front) / 2, r - l - 0.04, 1.16, front + z - 0.04, dim(boards, 0.55))
  const planks = 14
  for (let i = 0; i < planks; i++) {
    const wide = (r - l) / planks
    k.box(
      l + (i + 0.5) * wide,
      y + 0.6,
      z + 0.01,
      wide - 0.012,
      1.14,
      0.024,
      dim(boards, 0.94 + (i % 3) * 0.05)
    )
  }
  for (const e of [l, r])
    for (let i = 0; i < 8; i++)
      k.box(e, y + 0.6, z - 0.08 - i * 0.142, 0.024, 1.14, 0.13, dim(boards, 0.9 + (i % 3) * 0.05))
  k.box((l + r) / 2 - 0.04, y + 1.0, z + 0.03, 0.24, 0.03, 0.02, '#8d9092')
  k.box((l + r) / 2, y + 1.24, (z - front) / 2 + 0.02, r - l + 0.06, 0.12, front + z + 0.06, metal)
  k.box((l + r) / 2, y + 1.3, (z - front) / 2 + 0.02, r - l - 0.04, 0.02, front + z - 0.06, '#5a4c36')
  const sedum = ['#8c8f4a', '#a08a4b', '#6d7d42', '#a7965d']
  for (let i = 0; i < 26; i++) {
    const [a, b] = [(i * 0.618) % 1, (i * 0.381) % 1]
    clump(
      k,
      [l + 0.1 + a * (r - l - 0.2), y + 1.3, z - 0.1 - b * (front + z - 0.2)],
      0.12 + (i % 4) * 0.02,
      0.3,
      sedum[i % 4],
      { seed: i, cards: 7 }
    )
  }
  terrain(k, () => k.at(2.5, 0, -front + 0.32, Math.PI / 2, () => bicycle(k, '#33473a', false)))

  // Purple gate to the passage beside no. 75.
  const g = -plan.gate,
    foot = s.grade(5.9, g)
  const purple = '#4b2f55'
  for (let i = 0; i < 9; i++)
    k.box(right + 0.1 + (i + 0.5) * 0.09, foot + 0.99, g, 0.082, 1.86, 0.035, dim(purple, i % 2 ? 1 : 1.08))
  k.box(5.92, foot + 1.94, g, 0.98, 0.06, 0.1, purple)
  for (const u of [right + 0.05, 6.37]) k.box(u, foot + 0.97, g, 0.07, 1.94, 0.09, purple)

  // Older arched gate of the garden, in a frame of new timber.
  const v = -plan.gardenLine,
    gate = s.grade(-1, v)
  for (let i = 0; i < 8; i++) {
    const u = -1.48 + (i + 0.5) * 0.115,
      high = 1.62 + 0.18 * (1 - ((i - 3.5) / 3.8) ** 2)
    k.box(u, gate + 0.04 + high / 2, v - 0.05, 0.108, high, 0.035, dim('#2c2a28', i % 3 ? 1 : 1.2))
  }
  for (const [u, wide] of [
    [-1.55, 0.09],
    [-0.5, 0.12],
    [-0.36, 0.12],
  ])
    k.box(u, gate + 0.97, v, wide, 1.94, 0.09, dim(boards, 0.86))
  k.box(-0.93, gate + 1.97, v, 1.36, 0.07, 0.14, dim(boards, 0.92))
  gardenWall(k, s)
}
function gardenWall(k: Kit, s: Site) {
  const v = -plan.gardenLine,
    parts = 5,
    from = plan.gardenEnd,
    wide = (-1.6 - from) / parts
  for (let i = 0; i < parts; i++) {
    const [a, b] = [from + i * wide, from + (i + 1) * wide],
      up = s.grade((a + b) / 2, v + 0.3) + 1.62
    for (const [p, q] of [
      [
        [a, v + 0.115],
        [b, v + 0.115],
      ],
      [
        [b, v - 0.115],
        [a, v - 0.115],
      ],
    ] as [Vec2, Vec2][])
      side(k, s, p, q, { tops: up, bands: [[99, oldBrick]], phase: a }, (w) =>
        soldiers(k, 0, w, up - 0.02, oldBrick, { high: 0.14, joint: '#7f735d', out: 0.03 })
      )
    k.box((a + b) / 2, up + 0.11, v, wide, 0.05, 0.27, '#8c7f68')
    for (const [u, p, q] of [
      [a, v - 0.115, v + 0.115],
      [b, v + 0.115, v - 0.115],
    ])
      if (i === 0 ? u === a : i === parts - 1 && u === b)
        side(k, s, [u, p], [u, q], { tops: up + 0.1, bands: [[99, oldBrick]] })
    if (i < parts - 1) continue
    // Lattice on the piece beside the gate.
    const y = up + 0.13
    for (const h of [0.02, 0.34]) k.box((a + b) / 2, y + h, v, wide, 0.035, 0.035, '#b79a6e')
    const n = Math.round(wide / 0.17)
    for (let j = 0; j < n; j++)
      for (const t of [-1, 1])
        k.box(
          a + ((j + 0.5) * wide) / n,
          y + 0.18,
          v + t * 0.008,
          0.42,
          0.022,
          0.012,
          '#b79a6e',
          0,
          0,
          (t * Math.PI) / 4
        )
  }
}

export default {
  id: 'w133504441',
  name: '73 Sedgwick Street',
  view: [1912.2, 485.2, 1903.2, 482.6, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      streetFront(k, s)
      flank(k, s)
      rear(k, s)
      roof(k, s)
      forecourt(k, s)
    })
    return true
  },
} satisfies BuildingDetail
