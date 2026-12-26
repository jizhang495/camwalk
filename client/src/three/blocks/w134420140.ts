import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, face, sheet } from '../regional/homeFinish'
import {
  board,
  door,
  eavesBoard,
  lights,
  onEdge,
  onFront,
  opening,
  pitch,
  ridge,
  sash,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { gates } from '../regional/gwydirPlan'
import { gateLeaf } from '../regional/gwydirYard'
import type { BuildingDetail } from './types'

// Unit 10 of the Gwydir Enterprise Centre, a small gault workshop of 1897. Its
// gable to the yard road has a red terracotta plaque for the Diamond Jubilee of
// Queen Victoria. The side to the street is painted white over a mossy lean-to.
// Seen on: https://www.geograph.org.uk/photo/6353800 (26 December 2019, used to
// scale the openings), https://www.geograph.org.uk/photo/6353796 (the plaque,
// same day) and https://www.geograph.org.uk/photo/4825665 (29 November 2015).
// The ridge follows the 2019 survey. The other two sides are not on a
// photograph, so their windows are estimates.
const brick = coat('gault:#93886b'),
  clean = coat('gault:#bba271'),
  white = coat('painted:#e9e5da'),
  slates = coat('slate:#686967'),
  moss = coat('slate:#54562f')
const frame = '#eceae3',
  iron = '#2b2d30',
  terra = '#a2473a'
const split = 1.95,
  mid = 6.6,
  eaves = 4.6,
  top = 7
const plain: Bands = [[99, brick]]

/** Segmental head: brick fills the corners under the curve, a gauged arch stands over it. */
function arched(k: Kit, o: Opening, rise = 0.12) {
  const n = 6,
    at = (i: number, lift = 0): Vec2 => {
      const t = (i / n) * 2 - 1
      return [o.x + (t * o.w) / 2, o.top - rise * t * t + lift]
    }
  for (let i = 0; i < n; i++) {
    const [a, b] = [at(i), at(i + 1)]
    const corner: Vec2[] = [a, b, [b[0], o.top + 0.001], [a[0], o.top + 0.001]]
    face(
      k,
      corner.map(([x, y]) => [x, y, 0]),
      brick,
      corner
    )
    k.tri([b[0], b[1], 0], [a[0], a[1], 0], [a[0], a[1], -o.deep], dim('#7a705a', 0.7))
    k.tri([b[0], b[1], 0], [a[0], a[1], -o.deep], [b[0], b[1], -o.deep], dim('#7a705a', 0.7))
  }
  const count = Math.round(o.w / 0.082)
  for (let i = 0; i < count; i++) {
    const t = ((i + 0.5) / count) * 2 - 1
    k.box(
      o.x + t * (o.w / 2 + 0.03),
      o.top - rise * t * t + 0.115,
      0.004,
      0.066,
      0.225,
      0.02,
      i % 3 ? 'stock:#b7a57c' : 'stock:#a08f6c',
      0,
      0,
      -t * 0.22
    )
  }
}

function plaque(c: CanvasRenderingContext2D, w: number, h: number) {
  const dark = '#6e2c24',
    lit = '#c26a58'
  c.fillStyle = terra
  c.fillRect(0, 0, w, h)
  c.lineWidth = w * 0.008
  const line = (x: number, y: number, u: number, v: number) => {
    c.strokeStyle = dark
    c.strokeRect(x, y, u - x, v - y)
    c.strokeStyle = lit
    c.strokeRect(x + w * 0.008, y + w * 0.008, u - x, v - y)
  }
  const m = w * 0.13
  line(w * 0.03, w * 0.03, w * 0.97, h - w * 0.03)
  line(m, m, w - m, h - m)
  const [x, y] = [w / 2, h / 2]
  for (const [r, tint] of [
    [0.37, dark],
    [0.36, terra],
    [0.26, dark],
    [0.25, '#b05546'],
  ] as const) {
    c.fillStyle = tint
    c.beginPath()
    c.arc(x, y, w * r, 0, 7)
    c.fill()
  }
  const text = (s: string, size: number) => {
    c.font = `600 ${w * size}px "Gill Sans","Gill Sans MT",Candara,sans-serif`
    c.fillStyle = dark
    c.fillText(s, w * 0.004, w * 0.004)
    c.fillStyle = '#e0a08e'
    c.fillText(s, 0, 0)
  }
  const put = (s: string, u: number, v: number, turn: number, size = 0.062) => {
    c.save()
    c.translate(u, v)
    c.rotate(turn)
    text(s, size)
    c.restore()
  }
  put('CANADA  AUSTRALIA', x, w * 0.082, 0)
  put('GIBRALR MALTA CYPRUS EGYPT', x, h - w * 0.078, 0, 0.048)
  put('W.INDIES', w * 0.082, h * 0.31, -Math.PI / 2)
  put('AFRICA', w * 0.082, h * 0.69, -Math.PI / 2)
  put('NW ZEALAND', w * 0.918, h * 0.31, Math.PI / 2, 0.055)
  put('BURMAH', w * 0.918, h * 0.69, Math.PI / 2)
  c.fillStyle = terra
  for (const s of [-1, 1]) c.fillRect(x + s * w * 0.36 - w * 0.125, y - w * 0.045, w * 0.25, w * 0.09)
  put('EMPRESS', w * 0.145, y, 0, 0.05)
  put('OF INDIA', w * 0.858, y, 0, 0.05)
  const ring = (s: string, from: number, to: number, r: number, flip = 1) => {
    ;[...s].forEach((l, i) => {
      const a = from + ((to - from) * i) / (s.length - 1)
      put(l, x + w * r * Math.cos(a), y + w * r * Math.sin(a), a + (flip * Math.PI) / 2, 0.055)
    })
  }
  ring('VICTORIA 60 YEARS QUEEN', Math.PI * 1.08, Math.PI * 1.92, 0.306)
  ring('OF GREAT BRITAIN & IRELAND', Math.PI * 0.9, Math.PI * 0.1, 0.306, -1)
  // Head of the Queen in profile, with her veil.
  const part = (tint: string, pts: number[][]) => {
    c.fillStyle = tint
    c.beginPath()
    pts.forEach(([u, v], i) => (i ? c.lineTo(x + u * w, y + v * w) : c.moveTo(x + u * w, y + v * w)))
    c.fill()
  }
  part('#8e3c31', [
    [-0.17, 0.18],
    [-0.16, -0.05],
    [-0.1, -0.17],
    [0.01, -0.2],
    [0.07, -0.17],
    [0.03, -0.1],
    [-0.05, -0.06],
    [-0.07, 0.08],
    [-0.12, 0.2],
  ])
  part('#c77463', [
    [-0.12, 0.23],
    [-0.05, 0.1],
    [-0.06, -0.07],
    [0.03, -0.12],
    [0.08, -0.12],
    [0.09, -0.05],
    [0.125, 0.01],
    [0.1, 0.03],
    [0.1, 0.08],
    [0.06, 0.11],
    [0.02, 0.11],
    [0.03, 0.19],
    [0.09, 0.23],
  ])
  part('#8e3c31', [
    [0.055, -0.035],
    [0.09, -0.04],
    [0.085, -0.025],
    [0.06, -0.022],
  ])
  part('#8e3c31', [
    [0.075, 0.053],
    [0.1, 0.05],
    [0.1, 0.058],
    [0.078, 0.062],
  ])
}

function gable(k: Kit, s: Site, w: number) {
  const uppers = [opening(4.15, 1.06, 2.85, 4.86, 0.12), opening(9.12, 1.06, 2.85, 4.86, 0.12)]
  const small = opening(4.1, 0.9, 1.56, 2.04, 0.1),
    entry = opening(5.36, 0.8, s.grade(5.36, 0.3) + 0.04, 2.14, 0.14)
  const shutters = [opening(8.55, 1.3, 0.2, 2.2, 0.1), opening(10.28, 1.42, 0.2, 2.2, 0.1)]
  const local = (o: Opening) => ({ ...o, x: o.x - split })
  wall(
    k,
    s,
    [split, 0],
    [w, 0],
    {
      tops: [
        [0, eaves],
        [mid - split, top],
        [w - split, eaves],
      ],
      bands: plain,
      ops: [...uppers, small, entry, ...shutters].map(local),
    },
    () => {
      for (const o of uppers.map(local)) {
        arched(k, o)
        sash(k, { ...o, top: o.top - 0.04 }, { frame, lights: 2, glass: 'glass:#8e989a' })
        k.box(o.x, o.low - 0.06, 0.01, o.w + 0.24, 0.13, 0.2, '#4b483f')
      }
      // A cleaner patch of brick closes the old doorway round the small window.
      const p = local(small)
      sheet(k, p.x - 0.5, p.x + 0.5, p.top, p.top + 0.55, 0.004, clean.tint)
      sheet(k, p.x - 0.5, p.x + 0.5, 0.25, p.low, 0.004, clean.tint)
      lights(k, p, { frame, parts: 2, glass: 'glass:#8c9494' })
      sill(k, p, frame, 0.05, 0.06, 0.04)
      const d = local(entry)
      arched(k, d, 0.07)
      door(k, d, { paint: '#8b9196', frame: '#d9d9d4', step: '#96918a' })
      for (const o of shutters.map(local)) {
        sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.06, '#dfe2e2')
        for (let y = o.low + 0.05; y < o.top - 0.05; y += 0.078)
          sheet(k, o.x - o.w / 2, o.x + o.w / 2, y, y + 0.014, -0.057, '#b4b9ba')
        k.box(o.x, o.top + 0.03, 0.08, o.w + 0.16, 0.24, 0.24, '#e4e6e5')
        for (const t of [-1, 1])
          k.box(o.x + t * (o.w / 2 + 0.03), (o.low + o.top) / 2, 0.01, 0.08, o.top - o.low, 0.06, '#d3d7d7')
        k.box(o.x, o.low - 0.05, 0.02, o.w + 0.1, 0.1, 0.16, '#8a857a')
      }
      // The plaque with its scrolled crest and the date.
      const x = mid - split
      k.box(x, 4.27, 0.02, 0.64, 0.6, 0.06, terra)
      board(k, x, 4.27, 0.052, 0.62, 0.58, plaque, { scale: 1500 })
      k.box(x, 4.6, 0.03, 0.5, 0.05, 0.08, '#8d3d32')
      k.cyl(x, 4.7, 0.035, 0.09, 0.09, 0.06, '#8d3d32', 12, Math.PI / 2)
      for (const t of [-1, 1]) {
        k.cyl(x + t * 0.14, 4.7, 0.03, 0.045, 0.045, 0.05, terra, 8, Math.PI / 2)
        k.cyl(x + t * 0.22, 4.65, 0.03, 0.035, 0.035, 0.05, terra, 8, Math.PI / 2)
        k.box(x + t * 0.17, 4.655, 0.03, 0.14, 0.03, 0.05, terra, 0, 0, t * -0.5)
      }
      k.sign(x, 4.7, 0.068, 0.13, 0.07, '1897', 'transparent', '#e0a08e', 0, { height: 0.9, border: false })
      // Alarm, bracket for the wires, lamps and the number.
      k.box(x - 0.55, 5.3, 0.05, 0.2, 0.36, 0.09, '#e3e6ea')
      k.box(x - 0.55, 5.3, 0.097, 0.15, 0.24, 0.01, '#2f4c8c')
      k.box(x - 0.18, 5.32, 0.07, 0.24, 0.3, 0.1, '#3b3c3d')
      for (const u of [p.x - 0.55, p.x + 0.62])
        k.cyl(u, 2.36, 0.07, 0.11, 0.11, 0.1, '#2a2b2c', 10, Math.PI / 2)
      k.box(p.x - 1.25 + 0.2, 1.95, 0.06, 0.34, 0.36, 0.12, '#4a3c33')
      k.box(p.x + 0.66, 1.62, 0.02, 0.17, 0.3, 0.02, '#f0f0ec')
      k.sign(p.x + 0.66, 1.66, 0.032, 0.15, 0.15, '10', '#f0f0ec', '#1f2022', 0, {
        height: 0.75,
        border: false,
        font: 'Arial,sans-serif',
      })
    }
  )
}

function rest(k: Kit, s: Site, w: number) {
  const D = -s.ring[1][1]
  const line: Vec2[] = [
    [0, eaves],
    [w - mid, top],
    [w - split, eaves],
  ]
  // South gable and the west side.
  const south = [opening(2.4, 1.06, 2.85, 4.75), opening(6.9, 1.06, 2.85, 4.75), opening(4.6, 1.2, 0.95, 2.1)]
  wall(k, s, [w, -D], [split, -D], { tops: line, bands: plain, ops: south }, () => {
    for (const o of south) {
      if (o.low > 2) sash(k, o, { frame })
      else lights(k, o, { frame, parts: 2 })
      sill(k, o, '#4b483f')
    }
  })
  const west = opening(D / 2, 1.1, 2.9, 4.1)
  wall(k, s, [w, 0], [w, -D], { tops: eaves, bands: plain, ops: [west] }, () => {
    sash(k, west, { frame })
    sill(k, west, '#4b483f')
  })
  pitch(k, s, [w, 0], [w, -D], {
    eaves,
    run: w - mid,
    rise: top - eaves,
    out: 0.14,
    ends: [0.05, 0.05],
    paint: slates,
    trim: '#3b3a37',
    gutter: iron,
  })
  // Street side: white above a lean-to with moss on its slates.
  const casement = opening(D - 2.6, 1.42, 3.36, 4.46, 0.08)
  wall(
    k,
    s,
    [split, -D],
    [split, 0],
    { base: 1.9, tops: eaves, bands: [[99, white]], ops: [casement] },
    (l) => {
      lights(k, casement, { frame, parts: 2, glass: 'glass:#a3acab' })
      k.box(l / 2, 2.52, 0.02, l, 0.1, 0.05, '#8f9395')
      k.box(l / 2, eaves - 0.14, 0.02, l, 0.12, 0.05, '#d9d5c9')
      k.cyl(0.06, 3.45, 0.06, 0.045, 0.045, 2.1, iron, 7)
    }
  )
  pitch(k, s, [split, -D], [split, 0], {
    eaves,
    run: mid - split,
    rise: top - eaves,
    out: 0.18,
    ends: [0.05, 0.05],
    paint: slates,
    trim: '#cfcabd',
    gutter: iron,
  })
  ridge(k, [mid, top, 0.05], [mid, top, -D - 0.05])
  for (const [p, q] of [
    [
      [split, 0],
      [w, 0],
    ],
    [
      [w, -D],
      [split, -D],
    ],
  ] as [Vec2, Vec2][])
    onEdge(k, p, q, (l) => {
      const t = p[0] === split ? mid - split : w - mid
      verge(
        k,
        [
          [0, eaves],
          [t, top],
          [l, eaves],
        ],
        0.025,
        '#6f6a5d',
        0.07,
        0.06
      )
    })
  const [low, high] = [1.85, 2.5]
  wall(k, s, [0, -D], [0, 0], { tops: low, bands: [[99, white]] }, () =>
    k.box(3.6, 0.95, 0.02, 0.4, 0.22, 0.04, '#c9c3b2')
  )
  const entry = opening(1.32, 0.94, s.grade(1.3, 0.3) + 0.03, 2.05, 0.1)
  wall(
    k,
    s,
    [0, 0],
    [split, 0],
    {
      tops: [
        [0, low],
        [split, high],
      ],
      bands: [[99, clean]],
      ops: [entry],
    },
    () => {
      door(k, entry, { paint: '#e8e9e6', frame: '#dfe0dc', step: '#96918a' })
      verge(
        k,
        [
          [-0.14, low - 0.02],
          [split, high + 0.04],
        ],
        0.06,
        '#c9ccca',
        0.2,
        0.05
      )
      k.box(1.62, 2.2, 0.08, 0.3, 0.09, 0.12, '#dfe3e2')
    }
  )
  wall(k, s, [split, -D], [0, -D], {
    tops: [
      [0, high],
      [split, low],
    ],
    bands: [[99, clean]],
  })
  slope(
    k,
    s,
    [
      [-0.16, low - 0.05, 0.1],
      [split, high, 0.1],
      [split, high, -D - 0.1],
      [-0.16, low - 0.05, -D - 0.1],
    ],
    moss,
    low
  )
  eavesBoard(k, [0, -D], [0, 0], low, {
    trim: '#cfcabd',
    gutter: '#d6d8d4',
    out: 0.14,
    drop: 0.05,
    ends: [0.08, 0.08],
  })
  // Roof light in the lean-to.
  const tilt = Math.atan2(high - low, split)
  k.box(1.05, 2.27, -2, 0.98, 0.07, 0.72, '#4b4a40', 0, 0, tilt)
  k.box(1.04, 2.31, -2, 0.84, 0.03, 0.58, 'glass:#6b7779', 0, 0, tilt)
}

const model: BuildingDetail = {
  id: 'w134420140',
  name: 'Jubilee workshop, Gwydir Enterprise Centre',
  partOf: 'w134420139',
  view: [1456.6, 34.6, 1449.6, 38, 3],
  mass(k, building) {
    onFront(k, building, 2, (s) => {
      gable(k, s, s.width)
      rest(k, s, s.width)
      if (k.scope === 'district')
        for (const [a, b] of gates.shop) gateLeaf(k, a, b, s.grade((a[0] + b[0]) / 2, a[1]))
    })
    return true
  },
}
export default model
