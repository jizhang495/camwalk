import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, face, flat, sheet, type Point } from '../regional/homeFinish'
import {
  along,
  basket,
  board,
  door,
  eavesBoard,
  lights,
  lintel,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  stack,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { boards, boundary, paved } from '../regional/sturtonCorners'
import type { BuildingDetail } from './types'

// The Dobblers Inn, 184 Sturton Street, on the corner of Abbey Walk. It was the
// City Arms until about 1990. A gabled house of 1876 stands on the corner with
// its ground floor cut across, and a lower block with a parapet steps out
// beside it. White roughcast over a dark green ground floor.
// Seen on: https://capturingcambridge.org/sturton-town/sturton-street/city-arms-184-sturton-street/
// (2024, signs and paint), https://www.geograph.org.uk/photo/7826926 (16 July 2023),
// /6637942 (13 April 2019), /6559299 (17 February 2019), /5512634 (26 August 2017)
// and /799917 (12 May 2008). Opening sizes are scaled from the first. Eaves,
// ridges and the wings follow the 2019 survey. The yard side is an estimate.
const white = coat('dash:#dfded8'),
  green = coat('dash:#3b5348'),
  smooth = coat('painted:#384e44'),
  soot = coat('painted:#3a3e3d'),
  brick = coat('gault:#a08c6c'),
  dirty = coat('gault:#6f6558'),
  slates = coat('slate:#5f5b56')
const paint = '#30473c',
  bottle = '#283b32',
  cream = '#e9e4e0',
  iron = '#1d2022'
/** Corner house: eaves, ridge and depth. */
const eaves = 5.85,
  top = 8.65,
  deep = 7.3
/** Parapet block: parapet, eaves behind it, ridge and depth. */
const parapet = 5.6,
  low = 4.3,
  crown = 5,
  back = 12
const flatRoof = 2.72,
  floor = 2.9
const house: Bands = [
  [0.5, soot],
  [floor, smooth],
  [99, white],
]
const block: Bands = [
  [0.52, soot],
  [3.2, green],
  [99, white],
]
const yard: Bands = [[99, brick]]

const serif = '"Rockwell","Clarendon","Bookman Old Style",Georgia,serif'
function gableName(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#e8e9e6'
  c.fillRect(0, 0, w, h)
  c.strokeStyle = '#c6c9c5'
  c.lineWidth = h * 0.02
  c.strokeRect(0, 0, w, h)
  c.fillStyle = '#20372c'
  ;(
    [
      ['THE', 0.24, 0.5],
      ['DOBBLERS', 0.52, 0.88],
      ['INN', 0.8, 0.4],
    ] as const
  ).forEach(([line, y, wide]) => {
    c.font = `700 ${h * 0.235}px ${serif}`
    c.fillText(line, w / 2, h * y, w * wide)
  })
}
const strip = (text: string, size: number, wide = 0.92) =>
  function draw(c: CanvasRenderingContext2D, w: number, h: number) {
    c.fillStyle = '#24382f'
    c.fillRect(0, 0, w, h)
    c.strokeStyle = '#8fa096'
    c.lineWidth = Math.max(1, h * 0.03)
    c.strokeRect(h * 0.07, h * 0.07, w - h * 0.14, h - h * 0.14)
    c.fillStyle = '#edf0ec'
    c.font = `600 ${h * size}px ${serif}`
    c.fillText(text, w / 2, h * 0.53, w * wide)
  }
function entryName(c: CanvasRenderingContext2D, w: number, h: number) {
  strip('', 0.2)(c, w, h)
  c.font = `600 ${h * 0.23}px ${serif}`
  ;['THE', 'DOBBLERS', 'INN'].forEach((line, i) => c.fillText(line, w / 2, h * (0.24 + i * 0.27), w * 0.86))
}
function plate(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#dfe2df'
  c.fillRect(0, 0, w, h)
  c.fillStyle = '#26292a'
  c.font = `600 ${h * 0.66}px "Gill Sans","Gill Sans MT",Candara,sans-serif`
  c.fillText('ABBEY WALK', w / 2, h * 0.54, w * 0.9)
}
function motto(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#eef0ec'
  c.font = `italic 500 ${h * 0.82}px "Brush Script MT","Snell Roundhand","Apple Chancery","URW Chancery L",cursive`
  c.fillText('Brewing Family Since 1876', w / 2, h / 2, w * 0.98)
}
function offers(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#24382f'
  c.fillRect(0, 0, w, h)
  c.fillStyle = '#e8ece8'
  c.strokeStyle = '#b9c4bc'
  c.lineWidth = h * 0.006
  ;['Sky Sports HD', 'Big Screen TV', 'Open All Day', 'Cask Ales'].forEach((line, i) => {
    const y = h * (0.15 + i * 0.235)
    c.font = `600 ${h * 0.105}px ${serif}`
    c.fillText(line, w / 2, y, w * 0.86)
    if (i > 2) return
    const at = y + h * 0.12
    c.beginPath()
    c.moveTo(w * 0.12, at)
    c.lineTo(w * 0.88, at)
    c.stroke()
    c.save()
    c.translate(w / 2, at)
    c.rotate(Math.PI / 4)
    c.fillRect(-h * 0.013, -h * 0.013, h * 0.026, h * 0.026)
    c.restore()
  })
}
/** The hanging sign: a man in a black hat with a red scarf beside a white horse. */
function dobbler(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#5c1f26'
  c.fillRect(0, 0, w, h)
  c.fillStyle = '#e8c9a4'
  c.font = `600 ${h * 0.085}px ${serif}`
  c.fillText('Charles Wells', w / 2, h * 0.075, w * 0.86)
  const [l, t, r, b] = [w * 0.08, h * 0.16, w * 0.92, h * 0.94]
  const sky = c.createLinearGradient(0, t, 0, b)
  sky.addColorStop(0, '#3f86b9')
  sky.addColorStop(1, '#a9cfe0')
  c.fillStyle = sky
  c.fillRect(l, t, r - l, b - t)
  const oval = (x: number, y: number, rx: number, ry: number, tint: string, turn = 0) => {
    c.fillStyle = tint
    c.beginPath()
    c.ellipse(w * x, h * y, w * rx, h * ry, turn, 0, 7)
    c.fill()
  }
  c.save()
  c.beginPath()
  c.rect(l, t, r - l, b - t)
  c.clip()
  oval(0.5, 0.92, 0.6, 0.13, '#5f8a4c')
  // Horse: neck, head and ears on the right.
  oval(0.83, 0.68, 0.13, 0.17, '#e9e6df', 0.5)
  oval(0.7, 0.5, 0.075, 0.115, '#f1eee7', 0.5)
  oval(0.64, 0.58, 0.05, 0.045, '#dcd2c8', 0.4)
  oval(0.78, 0.4, 0.02, 0.04, '#e3ded4', 0.3)
  oval(0.715, 0.47, 0.014, 0.011, '#2a2522')
  oval(0.87, 0.53, 0.035, 0.12, '#c9c3b6', -0.5)
  // Man: coat, scarf, face and hat on the left.
  oval(0.34, 0.86, 0.25, 0.17, '#3b3a35')
  oval(0.35, 0.7, 0.12, 0.045, '#b32530')
  oval(0.35, 0.57, 0.105, 0.105, '#d9a583')
  oval(0.35, 0.635, 0.075, 0.035, '#8a6a55')
  oval(0.35, 0.49, 0.21, 0.032, '#17181a')
  oval(0.35, 0.44, 0.115, 0.065, '#1c1d1f')
  for (const x of [0.31, 0.39]) oval(x, 0.56, 0.013, 0.009, '#2a2522')
  c.fillStyle = '#a3242c'
  c.fillRect(l, h * 0.84, r - l, h * 0.1)
  c.fillStyle = '#f3e9cf'
  c.font = `700 ${h * 0.058}px ${serif}`
  c.fillText('THE DOBBLERS INN', w / 2, h * 0.892, w * 0.76)
  // Banner bent over the top of the picture.
  c.strokeStyle = '#efe3bd'
  c.lineWidth = h * 0.075
  c.beginPath()
  c.arc(w / 2, h * 0.62, h * 0.37, -Math.PI * 0.79, -Math.PI * 0.21)
  c.stroke()
  c.restore()
  c.fillStyle = '#3a2a1c'
  c.font = `700 ${h * 0.056}px ${serif}`
  const word = 'DOBBLERS INN'
  ;[...word].forEach((letter, i) => {
    const a = (-0.5 + (i - (word.length - 1) / 2) * 0.047) * Math.PI
    c.save()
    c.translate(w / 2 + h * 0.37 * Math.cos(a), h * 0.62 + h * 0.37 * Math.sin(a))
    c.rotate(a + Math.PI / 2)
    c.fillText(letter, 0, 0)
    c.restore()
  })
  c.strokeStyle = '#d8b56a'
  c.lineWidth = w * 0.012
  c.strokeRect(l, t, r - l, b - t)
}

/** Trough light on two arms over a board. */
function trough(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.3, w, 0.07, 0.11, iron)
  for (const d of [-0.4, 0, 0.4]) k.rod(x + d * w, y + 0.02, 0.28, x + d * w, y + 0.02, 0, 0.012, iron, 4)
}
/** Poster in a wooden case. */
function poster(k: Kit, x: number, y: number, w: number, h: number, frame: string, sheetTint: string) {
  k.box(x, y, 0.03, w, h, 0.05, frame)
  sheet(k, x - w / 2 + 0.045, x + w / 2 - 0.045, y - h / 2 + 0.05, y + h / 2 - 0.05, 0.058, sheetTint)
}
/** Pub window: panes under a top light, with an etched band behind them. */
function pubWindow(k: Kit, o: Opening, transom: number, parts: number) {
  lights(k, o, { frame: cream, parts: 1, transom, glass: 'glass:#434d52' })
  for (let i = 1; i < parts; i++)
    k.box(
      o.x - o.w / 2 + (i * o.w) / parts,
      (o.low + transom) / 2,
      0.034 - o.deep,
      0.055,
      transom - o.low,
      0.066,
      cream
    )
  sheet(k, o.x - o.w / 2 + 0.07, o.x + o.w / 2 - 0.07, o.low + 0.07, o.low + 0.42, 0.011 - o.deep, '#8d9893')
}

function cornerHouse(k: Kit, s: Site) {
  const [, , ne, nw, join] = s.ring
  const far = Math.hypot(ne[0] - nw[0], ne[1] - nw[1])
  const north = (u: number) => along(nw, ne, u)
  const cutN = north(1),
    cutW = along(nw, join, 1.1),
    wide = Math.hypot(join[0] - nw[0], join[1] - nw[1])

  // Abbey Walk. Distances run from the corner of the streets to the east.
  const step = s.grade(-4.95, -8.3) + 0.1
  const bar = opening(deep - 1.775, 1.31, 1.2, 2.37, 0.1, cream),
    side = opening(deep - 6.63, 1, step, 2.52, 0.14, '#23382e')
  wall(k, s, north(deep), cutN, { tops: floor, bands: house, ops: [bar, side] })
  wall(
    k,
    s,
    north(deep),
    nw,
    {
      base: floor,
      tops: [
        [0, eaves],
        [deep / 2, top],
        [deep, eaves],
      ],
      bands: house,
    },
    () => {
      const at = (u: number) => deep - u
      pubWindow(k, bar, 2.03, 1)
      door(k, side, { paint: bottle, frame: '#1f342a', kind: 'panels', over: 0.4, step: '#77756f' })
      k.box(at(3.8), 1.75, 0.03, 0.42, 0.62, 0.05, '#d9d8d2')
      sheet(k, at(3.98), at(3.62), 1.48, 2.02, 0.058, '#7f948a')
      fascia(k, at(3.04), deep)
      k.box((at(2.5) + deep) / 2 - 0.02, 2.62, 0.08, 2.46, 0.44, 0.16, paint)
      consoles(k, [at(2.45), at(1.02)])
      k.box((at(3.6) + at(1)) / 2, 1.05, 0.045, 2.6, 0.08, 0.09, paint)
      board(k, at(1.45), 4.47, 0.062, 2.38, 1.55, gableName)
      k.box(at(1.45), 4.47, 0.028, 2.42, 1.59, 0.06, '#cfd2cf')
      trough(k, at(1.45), 5.55, 2.1)
      board(k, at(2.25), 0.88, 0.022, 0.78, 0.15, plate, { scale: 520 })
      k.box(at(2.25), 0.88, 0.009, 0.8, 0.17, 0.02, '#c7cbc8')
      for (const u of [0.45, 2.85]) basket(k, at(u), 3.52, 0.4)
      k.box(at(5.3), 2.75, 0.07, 0.24, 0.16, 0.14, '#cfd2cf')
      pipe(k, at(4.62), 0.1, 2.85, 0.07, '#26352d')
    }
  )

  // Sturton Street.
  const front = opening(2.68 - 1.1, 1.22, 1.04, 2.41, 0.1, cream)
  wall(k, s, cutW, join, { tops: floor, bands: house, ops: [front] }, () => {
    pubWindow(k, front, 2.07, 1)
    sheet(k, front.x - 0.5, front.x - 0.22, 1.72, 1.98, 0.014 - front.deep, '#e2e1dc')
  })
  const uppers = [1.32, 3.58].map((x) => opening(x, 0.84, 3.55, 5.12, 0.14, '#cfd1ce'))
  wall(k, s, nw, join, { base: floor, tops: eaves, bands: house, ops: uppers }, () => {
    for (const o of uppers) {
      sash(k, o, { frame: '#e9ebe9', lights: 2, blind: o === uppers[1] ? 0.7 : 0 })
      lintel(k, o, paint, 0.42, 0.05, 0.16, 0.035)
      sill(k, o, paint, 0.1, 0.13, 0.12)
    }
    fascia(k, -0.3, wide - 0.32)
    board(k, 2.45, 3.09, 0.312, 3.1, 0.34, motto, { clear: true, scale: 420 })
    k.box(0.66 - 0.15, 2.62, 0.08, 1.62, 0.44, 0.16, paint)
    consoles(k, [1.24, 3.52])
    k.box((1.1 + wide) / 2, 1, 0.045, wide - 1.1, 0.08, 0.09, paint)
    poster(k, 3.86, 1.52, 0.42, 0.64, '#8c4a34', '#d8d3c4')
    k.box(0.4, 3.86, 0.1, 0.42, 0.24, 0.2, '#d9d6c4')
    basket(k, 2.45, 3.52, 0.4)
    pipe(k, wide - 0.1, 0.1, eaves - 0.2, 0.07, iron)
    k.box(3.95, 5.7, 0.12, 0.22, 0.1, 0.2, '#2a2d2e')
  })
  // Board across the corner.
  wall(k, s, cutN, cutW, { tops: 2.42, bands: house }, (w) => {
    k.box(w / 2, 1.7, 0.025, 1.3, 1.26, 0.05, paint)
    board(k, w / 2, 1.7, 0.056, 1.2, 1.16, offers, { scale: 420 })
    k.box(w / 2, 1.03, 0.05, w - 0.04, 0.09, 0.1, paint)
    k.box(w / 2, 2.38, 0.05, w - 0.1, 0.08, 0.1, paint)
  })
  const [a, b, c] = [cutN, nw, cutW].map(([x, z]): Point => [x, 2.41, z])
  k.tri(a, c, b, '#1c2e26')

  // The pavement runs on to the wall below the cut corner.
  if (k.scope === 'district') {
    const [x, z] = nw
    paved(
      k,
      s,
      [cutN, cutW, [-0.1, join[1] + 0.03]],
      [
        [x - 0.35, z - 1],
        [x - 0.3, z + 0.35],
        [-0.1, z + 0.5],
      ]
    )
  }

  // Sides over the yard.
  const inner = north(deep),
    south: Vec2 = [0, inner[1]]
  wall(k, s, join, south, {
    base: low - 0.2,
    tops: [
      [0, eaves],
      [deep / 2, top],
      [join[1] - inner[1], eaves],
    ],
    bands: [[99, white]],
  })
  const rear = opening(3.35, 0.9, 3.7, 5.1)
  wall(k, s, south, inner, { base: 2.5, tops: eaves, bands: yard, ops: [rear] }, () => {
    sash(k, rear, { frame: cream })
    sill(k, rear, cream)
  })
  roof(k, s, nw, join, inner, south)

  // The single storey along Abbey Walk with its raking parapet.
  const [near, end] = [north(9.9), north(far)]
  const toilets = opening(9.9 - 9.15, 0.84, 1.24, 2.1, 0.09, cream),
    slit = opening(far - 12.65, 0.42, 1.3, 2.1, 0.09, cream)
  const outer: Bands = [
    [0.4, soot],
    [99, smooth],
  ]
  wall(
    k,
    s,
    near,
    inner,
    {
      tops: [
        [0, flatRoof + 0.05],
        [9.9 - deep, 3.22],
      ],
      bands: outer,
      ops: [toilets],
    },
    () => {
      lights(k, toilets, { frame: cream, parts: 2, glass: 'glass:#a3aca8' })
      verge(
        k,
        [
          [0, flatRoof + 0.1],
          [9.9 - deep, 3.27],
        ],
        -0.1,
        '#8b8f8c',
        0.06,
        0.28
      )
    }
  )
  wall(k, s, end, near, { tops: flatRoof + 0.05, bands: outer, ops: [slit] }, (w) => {
    lights(k, slit, { frame: cream, parts: 1, glass: 'glass:#a3aca8' })
    for (const y of [1.8, 2.05]) k.box(w - 0.55, y, 0.015, 0.24, 0.16, 0.03, '#b9bcb8')
    k.box(w / 2, flatRoof + 0.075, -0.08, w, 0.05, 0.26, '#8b8f8c')
  })
}
function consoles(k: Kit, xs: number[]) {
  for (const x of xs) {
    k.box(x, 2.6, 0.2, 0.14, 0.4, 0.1, bottle)
    k.box(x, 2.76, 0.25, 0.14, 0.14, 0.1, paint)
    k.box(x, 2.4, 0.13, 0.12, 0.12, 0.14, bottle)
  }
}
/** Name board of the pub front with a moulding under and a lead cornice over it. */
function fascia(k: Kit, from: number, to: number) {
  const [x, w] = [(from + to) / 2, to - from]
  k.box(x, 3.07, 0.15, w, 0.45, 0.3, bottle)
  k.box(x, 2.85, 0.17, w + 0.02, 0.05, 0.36, paint)
  k.box(x, 3.32, 0.18, w + 0.02, 0.06, 0.4, paint)
  k.box(x, 3.37, 0.2, w + 0.06, 0.045, 0.46, '#59645d')
}

function roof(k: Kit, s: Site, nw: Vec2, join: Vec2, inner: Vec2, south: Vec2) {
  const rise = (top - eaves) / (deep / 2),
    over = 0.2
  const mid = deep / 2
  const len = Math.hypot(join[0] - nw[0], join[1] - nw[1])
  const [ux, uz] = [(join[0] - nw[0]) / len, (join[1] - nw[1]) / len]
  /** Point U metres from the north corner and BACK metres behind the street wall. */
  const at = (u: number, y: number, behind: number): Point => [
    nw[0] + ux * u + uz * behind,
    y,
    nw[1] + uz * u - ux * behind,
  ]
  const plane = (u: number, behind: number) => at(u, eaves + rise * behind, behind)
  slope(
    k,
    s,
    [plane(-0.03, -over), plane(len + 0.04, -over), plane(len + 0.04, mid), plane(-0.03, mid)],
    slates,
    eaves
  )
  slope(
    k,
    s,
    [
      [inner[0] - 0.03, eaves - rise * over, inner[1] - over],
      [south[0] + 0.04, eaves - rise * over, south[1] - over],
      plane(len + 0.04, mid),
      plane(-0.03, mid),
    ],
    slates,
    eaves
  )
  ridge(k, plane(0.2, mid), plane(len, mid), '#6b6a69')
  const trim = { trim: '#2b2e2f', gutter: iron, out: over, drop: rise * over }
  eavesBoard(k, nw, join, eaves, trim)
  eavesBoard(k, south, inner, eaves, trim)

  // Dormer in a white gablet.
  const [x, half, face0] = [1.95, 0.58, 0.7]
  const [sillAt, plate, peak] = [eaves + rise * face0 - 0.02, 7.36, 8]
  const meets = (y: number) => (y - eaves) / rise
  const tint = '#e5e6e4'
  onEdge(k, nw, join, () => {
    const z = -face0
    k.tri([x - half, sillAt, z], [x + half, sillAt, z], [x + half, plate, z], tint)
    k.tri([x - half, sillAt, z], [x + half, plate, z], [x - half, plate, z], tint)
    k.tri([x - half, plate, z], [x + half, plate, z], [x, peak - 0.03, z], tint)
    for (const d of [-1, 1]) {
      const e = x + d * half
      const [p, q, r]: Point[] = [
        [e, sillAt, z],
        [e, plate, z],
        [e, plate, -meets(plate)],
      ]
      if (d > 0) k.tri(p, r, q, '#dcdddb')
      else k.tri(p, q, r, '#dcdddb')
    }
    k.at(0, 0, z + 0.09, 0, () => {
      const o = opening(x, 0.78, sillAt + 0.12, plate + 0.1, 0.085)
      lights(k, o, { frame: '#eff0ee', parts: 1, transom: sillAt + 0.7, glass: 'glass:#8fa6b8' })
      k.box(x, sillAt + 0.1, -0.02, 0.9, 0.07, 0.14, tint)
    })
    verge(
      k,
      [
        [x - half - 0.12, plate - 0.13],
        [x, peak + 0.02],
        [x + half + 0.12, plate - 0.13],
      ],
      z + 0.13,
      tint,
      0.12,
      0.05
    )
  })
  const grow = 0.12,
    fall = (peak - plate) / half
  for (const d of [-1, 1]) {
    const y = plate - fall * grow + 0.02
    slope(
      k,
      s,
      [
        at(x + d * (half + grow), y, face0 - 0.16),
        at(x, peak + 0.02, face0 - 0.16),
        at(x, peak + 0.02, meets(peak) + 0.05),
        at(x + d * (half + grow), y, meets(y) + 0.05),
      ],
      slates,
      plate
    )
  }
  ridge(k, at(x, peak + 0.02, face0 - 0.16), at(x, peak + 0.02, meets(peak)), '#6b6a69', 0.06)

  // White stack flush with the gable, black at the head, with odd pots.
  const [cx, , cz] = at(0.37, 0, mid)
  k.at(cx, 0, cz, Math.atan2(-uz, ux), () => {
    const [w, l, a, b] = [0.72, 2.3, 7, 8.72]
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        const [f, d] = i % 2 ? [l, w / 2] : [w, l / 2]
        face(
          k,
          [
            [-f / 2, a, d],
            [f / 2, a, d],
            [f / 2, b, d],
            [-f / 2, b, d],
          ],
          white,
          [
            [0, a],
            [f, a],
            [f, b],
            [0, b],
          ]
        )
      })
    k.box(0, b, 0, w + 0.05, 0.07, l + 0.05, '#77746f')
    stack(k, { x: 0, z: 0, wide: w - 0.04, long: l - 0.04, low: b, top: 9.4, pots: 0, brick: dirty })
    ;(
      [
        [0.92, 0.62, '#a59c8d'],
        [0.5, 0.42, '#8a8174'],
        [0.08, 0.42, '#8a8174'],
        [-0.36, 0.36, '#a5553c'],
        [-0.84, 0.46, '#8a8174'],
      ] as const
    ).forEach(([z, h, clay]) => {
      k.cyl(0, 9.42 + h / 2, z, 0.105, 0.135, h, clay, 8)
      k.cyl(0, 9.42 + h, z, 0.13, 0.13, 0.07, clay, 8)
    })
  })
}

function parapetBlock(k: Kit, s: Site) {
  const [sw, se, , , join] = s.ring
  const W = sw[0]
  const edge = (z: number): Vec2 => [W + ((se[0] - W) * z) / se[1], z]
  // Door in the return towards Abbey Walk.
  const wide = -join[1]
  const entry = opening(0.68, 0.98, s.grade(-0.3, -1) + 0.08, 2.36, 0.22, '#1f342a')
  wall(
    k,
    s,
    join,
    [0, 0],
    {
      tops: parapet,
      bands: [
        [0.52, soot],
        [3, green],
        [99, white],
      ],
      ops: [entry],
    },
    () => {
      door(k, entry, { paint: bottle, frame: '#1f342a', kind: 'panels', step: '#6f6d68' })
      sheet(k, entry.x + 0.06, entry.x + 0.3, 1.5, 1.72, -0.165, '#dfe2dc')
      board(k, 0.68, 2.68, 0.045, 1.02, 0.5, entryName)
      k.box(0.68, 2.68, 0.02, 1.08, 0.56, 0.04, paint)
      k.box(wide / 2, 3.12, 0.02, wide, 0.25, 0.04, '#e6e7e4')
      k.box(1.42, 1.85, 0.02, 0.34, 0.5, 0.04, '#1a2521')
      // Copper lantern in the corner.
      const [x, y, z] = [0.6, 2.98, 0.34]
      k.rod(x, y + 0.42, 0, x, y + 0.36, z, 0.016, '#7b5335', 5)
      k.cyl(x, y, z, 0.15, 0.09, 0.3, 'glass:#cfc6a4', 6)
      k.cyl(x, y + 0.2, z, 0.04, 0.2, 0.13, '#a0653f', 6)
      k.cyl(x, y + 0.29, z, 0.045, 0.045, 0.08, '#a0653f', 6)
      k.cyl(x, y - 0.17, z, 0.1, 0.05, 0.05, '#a0653f', 6)
    }
  )
  const windows = [2.03, 4.13].map((x) => opening(x, 1.25, 1.13, 2.85, 0.13, cream))
  wall(k, s, [0, 0], sw, { tops: parapet, bands: block, ops: windows }, () => {
    for (const o of windows) {
      pubWindow(k, o, 2.36, 2)
      lintel(k, o, '#e9eae7', 0.37, 0.1, 0.24, 0.035)
      sill(k, o, '#e9eae7', 0.09, 0.09, 0.12)
    }
    board(k, 3.02, 3.46, 0.082, 3.68, 0.42, strip('THE DOBBLERS INN', 0.6))
    k.box(3.02, 3.46, 0.038, 3.76, 0.5, 0.075, bottle)
    trough(k, 3.02, 3.98, 3.1)
    poster(k, 3.08, 1.72, 0.44, 0.7, '#a06a2c', '#d9b25c')
    poster(k, 5.2, 1.78, 0.6, 0.94, bottle, '#36544a')
    for (const x of [0.98, 3.08, 5.2]) basket(k, x, 2.72, 0.4)
    sign(k)
    for (const x of [0.9, 5.3]) k.box(x, 5.32, 0.1, 0.16, 0.12, 0.2, '#2a2d2e')
  })
  k.box(W / 2, parapet + 0.03, -0.13, W + 0.06, 0.06, 0.34, '#8f9290')
  const inside = '#d3d5d2'
  k.box(W / 2, (low + parapet) / 2 - 0.1, -0.27, W - 0.04, parapet - low + 0.2, 0.02, inside)
  // Side walls. The parapet returns by a metre.
  const turn = edge(-1.05),
    corner = edge(-back)
  wall(k, s, sw, turn, { tops: parapet, bands: block })
  wall(k, s, turn, corner, { tops: low, bands: block, phase: 1.05 })
  onEdge(k, sw, turn, (w) => {
    k.box(w / 2, parapet + 0.03, -0.12, w, 0.06, 0.3, '#8f9290')
    k.box(w / 2, (low + parapet) / 2, -0.24, w, parapet - low, 0.02, inside)
    k.box(w - 0.01, (low + parapet) / 2, -0.13, 0.02, parapet - low, 0.24, inside)
  })
  const E: Vec2 = [0, -back]
  const rear = opening(2.2, 1, 1.05, 2.1)
  wall(
    k,
    s,
    corner,
    E,
    {
      tops: [
        [0, low],
        [corner[0] - 2.75, crown],
        [corner[0], low],
      ],
      bands: yard,
      ops: [rear],
    },
    () => lights(k, rear, { frame: cream, parts: 2 })
  )
  const [a, b, c, d]: Point[] = [
    [2.75, crown, -0.28],
    [2.75, crown, -back - 0.1],
    [-0.02, low, -0.28],
    [-0.02, low, -back - 0.1],
  ]
  slope(k, s, [c, a, b, d], slates, low)
  slope(k, s, [a, [W + 0.12, low - 0.03, -0.28], [corner[0] + 0.12, low - 0.03, -back - 0.1], b], slates, low)
  ridge(k, a, b, '#6b6a69', 0.08)
  eavesBoard(k, turn, corner, low, { trim: '#2b2e2f', gutter: iron, out: 0.12, drop: 0.03 })
}
function sign(k: Kit) {
  const x = 0.36
  k.box(x, 4.78, 0.7, 0.058, 1.5, 1, '#4c1a20')
  board(k, x, 4.78, 0.7, 0.94, 1.44, dobbler, { yaw: Math.PI / 2, sides: 2, scale: 460 })
  for (const y of [5.12, 4.2]) {
    k.box(x, y, 0.1, 0.05, 0.05, 0.24, iron)
    k.box(x, y, 0.02, 0.09, 0.22, 0.04, iron)
  }
  k.box(x, 4.0, 0.66, 0.05, 0.05, 1.2, iron)
  k.rod(x, 3.98, 0.02, x, 3.98, 1.24, 0.02, iron, 5)
  // Crest: an eagle over scrolls.
  k.box(x, 5.56, 0.7, 0.06, 0.08, 0.74, '#6a2429')
  k.ball(x, 5.72, 0.7, 0.05, 0.13, 0.15, '#6a2429')
  k.ball(x, 5.88, 0.66, 0.045, 0.06, 0.06, '#d9d4c8')
  for (const d of [-1, 1]) k.ball(x, 5.66, 0.7 + d * 0.24, 0.035, 0.08, 0.12, '#8d3a36')
}

function rear(k: Kit, s: Site) {
  const [, se, ne, nw] = s.ring
  const from = nw[1] - deep
  const inner = 2.6
  const felt = coat('felt:#5a5c5d')
  const lid = (x0: number, x1: number, z0: number, z1: number, y: number) =>
    slope(
      k,
      s,
      [
        [x0, y, z0],
        [x1, y, z0],
        [x1, y, z1],
        [x0, y, z1],
      ],
      felt,
      y
    )
  lid(ne[0] + 0.05, inner, from + 0.05, ne[1] + 0.02, flatRoof)
  k.box(-1.2, flatRoof + 0.09, -15.2, 1, 0.18, 1.2, '#b9c4c6')
  const [yardDoor, light] = [opening(1.2, 0.92, 0.05, 2.08), opening(3.5, 1.3, 1.05, 2.1)]
  wall(
    k,
    s,
    [inner, -back],
    [inner, ne[1]],
    { tops: flatRoof + 0.05, bands: yard, ops: [yardDoor, light] },
    () => {
      door(k, yardDoor, { paint: bottle, frame: cream, kind: 'plain' })
      lights(k, light, { frame: cream, parts: 2 })
      sill(k, light, cream)
    }
  )
  wall(k, s, [inner, ne[1]], ne, { tops: flatRoof + 0.05, bands: yard })

  // Two-storey wing behind the house.
  const [w, e, wing] = [-1.9, from - 3.35, 5.5]
  const upper = opening(1.7, 0.8, 3.75, 4.9)
  wall(k, s, [0, from], [0, e], { base: 2.5, tops: wing, bands: yard })
  wall(k, s, [0, e], [w, e], { base: 2.5, tops: wing, bands: yard })
  wall(k, s, [w, e], [w, from], { base: 2.5, tops: wing, bands: yard, ops: [upper] }, () => {
    sash(k, upper, { frame: cream })
    sill(k, upper, cream)
  })
  lid(w, 0, from, e, wing - 0.06)
  for (const [x, z, a, b] of [
    [w / 2, e, -w + 0.1, 0.2],
    [w, (from + e) / 2, 0.2, 3.35],
    [0, (from + e) / 2, 0.2, 3.35],
  ])
    k.box(x, wing + 0.02, z, a, 0.06, b, '#8f8a80')
  stack(k, {
    x: -0.95,
    z: e + 0.3,
    wide: 0.5,
    long: 0.9,
    low: wing - 0.1,
    top: 6.5,
    pots: 1,
    brick: dirty,
    across: true,
  })

  // Yard at the back with a paved floor and a boarded fence.
  const Y = 0.02
  const corners: Point[] = [
    [inner, Y, -back],
    [5.52, Y, -back],
    [se[0], Y, se[1]],
    [inner, Y, se[1]],
  ]
  face(
    k,
    corners,
    flat('asphalt:#a9a499'),
    corners.map(([x, , z]): Vec2 => [x, -z])
  )
  const fence = boards('#6f5f4c')
  for (const [p, q] of [
    [[5.52, -back], se],
    [se, [inner, se[1]]],
  ] as [Vec2, Vec2][])
    boundary(k, s, { from: p, to: q, high: 1.9, deep: 0.06 }, fence)
}

const model: BuildingDetail = {
  id: 'w52115600',
  name: 'The Dobblers Inn',
  aliases: ['Dobblers Inn', 'City Arms'],
  view: [1523.6, -167.8, 1531.7, -163.4, 4],
  mass(k, building) {
    onFront(k, building, 5, (s) => {
      cornerHouse(k, s)
      parapetBlock(k, s)
      rear(k, s)
    })
    return true
  },
}
export default model
