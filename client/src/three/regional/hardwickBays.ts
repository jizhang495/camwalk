import type { Vec2 } from '../../geo'
import { foldedPane } from '../blocks/collegeGlazing'
import type { Kit } from '../kit'
import {
  archRing,
  door,
  lintel,
  opening,
  pipe,
  room,
  sash,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat, face, flat, sheet, type Point } from './homeFinish'
import { capOver, curvedHead, parapetOver } from './homeFronts'
import type { Home } from './places/plans/hardwickWest'

// House fronts read from Mr Ignavy's 2 August 2024 view. On the red
// terrace the cream string runs into the sills of paired upper sashes.
// Their red heads have pale triangular ends and a painted keystone.
// https://www.geograph.org.uk/photo/7937199
const white = '#f5f2e9',
  iron = '#2a2829',
  red = '#aa503b'
const redBrick = ['#a35642', '#b06047', '#a34d38', '#aa543e', '#ab533d', '#a9533c']
const stone = [
  '#decfb9',
  '#efede8',
  '#eceae3',
  '#f3e8d5',
  '#f0f3f1',
  '#ccb798',
  '#ecc8a5',
  '#faf9f4',
  '#d7c8ad',
  '#c9b79f',
]
const doors: Record<string, string[]> = {
  w174752188: [
    '#6e432e',
    '#434b53',
    '#714433',
    '#383f45',
    '#33536b',
    '#bcbfb3',
    '#f0eee1',
    '#805153',
    '#27453c',
    '#892b23',
  ],
  w174752215: ['#833737'],
  w174752189: ['#325547', '#485242'],
  w174752187: ['#78332d', '#2b4968'],
  w174752216: ['#494747', '#4d8092'],
  w174752194: ['#373537'],
  w174752217: ['#634137'],
}
const gault = 'gault:#cfb782:#ac9479:.71'

function finish(home: Home) {
  const { i, form } = home
  if (form === 'battlement') return 'brick:' + redBrick[i] + ':#c6a98b:.49'
  if (form === 'apricot') return 'painted:#f1c89d'
  if (form === 'parapet' && i === 7) return 'painted:#f3f1e8'
  if (form === 'gable') return 'brick:#a5553e'
  return gault
}

function wedges(k: Kit, o: Opening, splay: number) {
  const { x, w, top, deep } = o
  curvedHead(k, x, w, top, deep, flat(red))
  lintel(k, o, red, 0.224, 0, splay, 0.025)
  k.tri([x - 0.029, top, 0.029], [x + 0.029, top, 0.029], [x + 0.096, top + 0.224, 0.029], white)
  k.tri([x - 0.029, top, 0.029], [x + 0.096, top + 0.224, 0.029], [x - 0.096, top + 0.224, 0.029], white)
  for (const side of [-1, 1]) {
    const u = x + (side * w) / 2
    k.tri(
      [u + Math.min(0, side) * splay, top, 0.029],
      [u + Math.max(0, side) * splay, top, 0.029],
      [u + side * splay, top + 0.224, 0.029],
      white
    )
  }
}

// On the nearest three bays in the 2024 photograph a pale curtain,
// brown blinds and white shutters show through the different sashes.
function slats(k: Kit, o: Opening, whole: boolean, tint: string) {
  const { x, w, top, low, deep } = o
  const half = w / 2 - 0.055,
    mid = (low + top) / 2
  for (let y = low + 0.087; y < (whole ? top : mid) - 0.09; y += 0.067) {
    sheet(k, x - half, x + half, y, y + 0.038, (y < mid ? 0.018 : 0.037) - deep, tint)
  }
}

// Each sash has its own reveal. The small roundels in the stone band
// above the gault row are the same as those in Canterbury Street.
function bay(k: Kit, s: Site, h: Home, foot: number, y: number, eaves: number, tint: string) {
  const { i, bay: line, form, centre, wide, out } = h
  const tall = form === 'tall',
    crenels = form === 'battlement',
    roundels = form === 'parapet'
  const base = y + 0.657,
    head = tall ? eaves - 0.287 : y + (crenels ? 3.091 : 2.863)
  const bands: Bands = [[base, coat(finish(h))]]
  if (tall) bands.push([y + 3.184, flat(tint)], [eaves - 2.565, coat('brick:#a55640')])
  bands.push([10, flat(tint)])
  for (let n = 1; n < line.length; n++) {
    const a = line[n - 1],
      b = line[n],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    const light = (low: number, top: number) => opening(w / 2, w - (n === 2 ? 0.318 : 0.231), low, top, 0.126)
    const ops = [light(y + 0.728, y + (tall ? 2.936 : crenels ? 2.692 : 2.496))]
    if (tall) ops.push(light(eaves - 2.409, eaves - 0.548))
    wall(k, s, a, b, { base: foot, tops: head, bands, ops }, () => {
      for (const o of ops) {
        sash(k, o, {
          frame: white,
          lights: 1,
          glass: crenels && i === 3 ? 'glass:#82929a' : room(i * 5 + n),
          blind: !crenels && (i + n) % 5 === 0 ? 0.568 : undefined,
        })
        if (crenels) curvedHead(k, o.x, o.w, o.top, o.deep, flat(tint))
        if (crenels && i === 3) {
          const width = (o.w - 0.11) * 0.47
          for (const x of [o.x - o.w / 2 + 0.055, o.x + o.w / 2 - 0.055 - width])
            foldedPane(k, x, (o.low + o.top) / 2, 0.039 - o.deep, width, o.top - o.low - 0.11, 'glass:#cfdee4')
        }
        if (crenels && i === 4) slats(k, o, true, n === 2 ? 'glass:#b0a791' : 'glass:#857765')
        if ((crenels && i === 5) || (tall && n === 3 && o === ops[0])) slats(k, o, false, 'glass:#d5cbb7')
      }
      k.box(w / 2, base + 0.017, 0.028, w + 0.042, 0.097, 0.134, tint)
      if (tall) k.box(w / 2, eaves - 2.49, 0.037, w + 0.046, 0.155, 0.144, tint)
    })
  }
  if (crenels || roundels) {
    parapetOver(k, { shape: 'canted', storeys: 1, top: form, roundels, centre, wide, out }, line, head, tint)
    return
  }
  capOver(k, line, head, 0.082, 0.128, tall ? iron : tint)
  if (tall) {
    const peak: Point = [centre, head + 1.087, 0]
    const at = ([x, z]: Vec2): Point => [x, head + 0.128, z]
    const slate = coat('slate:#45474b')
    for (let i = 1; i < line.length; i++) {
      slope(k, s, [at(line[i - 1]), at(line[i]), peak], slate, head)
    }
    // Return the two sides into the main pitch above the gutter.
    for (const p of [line[0], line[3]]) slope(k, s, [at(p), peak, [centre, peak[1], -2.12]], slate, head)
  }
}

// The red cottage beyond the white pair has a short front gable above
// the sash. The two slates meet the main roof along the valleys.
function gable(k: Kit, s: Site, x: number, eaves: number, run: number) {
  const crest = eaves + 1.473
  const line: Vec2[] = [
    [x - 1.525, eaves],
    [x, crest],
    [x + 1.525, eaves],
  ]
  const wall = [line[0], line[2], line[1]]
  face(
    k,
    wall.map(([a, b]): Point => [a, b, 0.021]),
    coat('brick:#a5553e'),
    wall
  )
  for (const [a, b] of [line[0], line[2]]) {
    slope(
      k,
      s,
      [
        [a, b, -0.018],
        [a, b, 0.18],
        [x, crest, 0.18],
        [x, crest, -run],
      ],
      coat('slate:#454348'),
      eaves
    )
  }
  verge(k, line, 0.176, iron, 0.166, 0.077)
  verge(k, line, 0.191, '#ded2b7', 0.058, 0.086)
}

export function frontage(k: Kit, s: Site, h: Home, id: string, eaves: number) {
  const { i, l, r, gate, w, form, centre } = h
  const dressed = form === 'battlement',
    stoneBay = form === 'parapet'
  const whitePair = id === 'w174752189'
  const front = whitePair ? 'painted:#f6f5ee' : finish(h)
  const tint = id === 'w174752188' ? stone[i] : stoneBay ? '#c9b496' : white
  const paint = doors[id][i]
  const y = s.grade(l + gate, 0.126),
    foot = s.foot([l, 0], [r, 0])
  const arch = dressed || form === 'apricot' || form === 'gable'
  const doorAt = opening(gate, 1.038, y + 0.183, y + (arch ? 2.857 : 2.623), arch ? 0.296 : 0.178)
  if (arch) doorAt.round = true
  const top = eaves - 0.489
  const ops = [doorAt]
  if (dressed) {
    for (const side of [-1, 1]) ops.push(opening(centre + side * 0.503, 0.872, top - 1.641, top, 0.162))
    ops.push(opening(gate, 0.82, top - 1.641, top, 0.162))
  } else {
    ops.push(opening(gate, 1.018, top - 1.614, top, 0.144))
    if (form !== 'tall') ops.push(opening(centre, 1.212, top - 1.614, top, 0.144))
  }
  if (!h.bay.length) ops.push(opening(centre, 1.291, y + 0.754, y + 2.598, 0.147))
  const work = coat(front)
  const accent = coat(dressed ? 'painted:#f6e6cd' : 'brick:#a45239')
  const bands: Bands = dressed
    ? [
        [y + 2.091, work],
        [y + 2.201, accent],
        [top - 1.756, work],
        [top - 1.641, accent],
        [10, work],
      ]
    : front === gault
      ? [
          [top - 1.743, work],
          [top - 1.641, accent],
          [10, work],
        ]
      : [[10, work]]
  wall(k, s, [l, 0], [r, 0], { tops: eaves, ops, bands, phase: l }, () => {
    door(k, doorAt, { paint, frame: arch ? paint : white, over: arch ? 0.65 : 0.376, glass: room(i + 2) })
    if (arch) {
      archRing(k, doorAt, tint, 0.219, 0.184, 0.046)
      k.box(gate, doorAt.top + 0.11, 0.048, 0.149, 0.239, 0.073, tint)
    } else lintel(k, doorAt, stoneBay ? tint : white, 0.191, 0.124, 0)
    for (const [j, o] of ops.slice(1).entries()) {
      sash(k, o, { lights: 1, glass: room(4 * i + j), blind: (i + j) % 5 === 1 ? 0.37 : undefined })
      sill(k, o, white, 0.114, 0.089, 0.047)
      if (dressed) wedges(k, o, j < 2 ? 0.066 : 0.113)
      else lintel(k, o, front === gault && !stoneBay ? '#dbc89e' : tint, 0.208, 0.097, 0)
    }
    if (dressed) {
      k.box(centre, top - 0.821, 0.008, 0.132, 1.641, 0.049, tint)
      k.box(centre, top - 1.563, 0.026, 0.17, 0.155, 0.08, tint)
    }
    if (h.bay.length) bay(k, s, h, foot, y, eaves, tint)
    if (form === 'gable') gable(k, s, centre, eaves, 2.327)
    if (i % 2 === 0 || dressed || stoneBay) {
      const at = dressed && (i === 3 || i === 5) ? gate - 0.939 : w - 0.059
      pipe(k, at, y + 0.05, eaves - 0.139, 0.075, dressed && i === 4 ? '#c19164' : iron)
    }
    if (dressed || stoneBay) {
      const n = Math.round(w / 0.269)
      for (let j = 0; j < n; j++)
        k.box((w * (j + 0.5)) / n, eaves - 0.225, 0.04, 0.118, 0.091, 0.094, dressed ? '#954432' : tint)
    }
  })
}
