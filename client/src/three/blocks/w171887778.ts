import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import {
  board,
  door,
  onEdge,
  onFront,
  opening,
  pipe,
  sash,
  slope,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, panel, sheet, type Point } from '../regional/homeFinish'
import { archHead, badge, hangingBadge, lid, yardWall } from '../regional/sixSixParts'
import type { BuildingDetail } from './types'

// 170 East Road, a pub of 1827 with a front of about 1880, once the Waggon and Horses, the Boat
// Race and The Snug. As it stood in 2023 and 2026: red brick over a black arcade, a crimson
// parapet with a ball over the cut corner, and a gault end towards Burleigh Place.
// https://capturingcambridge.org/the-kite/east-road/170-east-road/ (photograph of 2026)
// https://www.geograph.org.uk/photo/7826235 (N Chadwick, 16 July 2023, end wall and yard)
// https://www.geograph.org.uk/photo/5312200 (JThomas, 18 February 2017, East Road front)
// https://www.geograph.org.uk/photo/7036308 (Mr Addlepated, 29 October 2021, yard)
// Openings were placed along both fronts by perspective from the 2026 picture. The heights come from
// the same picture against the 1 m survey. The yard inside its walls and the flat roofs are estimates.
const black = coat('painted:#292a2e'),
  red = coat('brick:#684533'),
  gault = coat('gault:#94805c'),
  crimson = coat('painted:#551729'),
  slates = coat('slate:#6a6c70'),
  felt = coat('felt:#4a4b4d')
const paint = '#26272b',
  dark = '#17181a',
  blackBrick = 'paintedStock:#292a2e',
  wine = '#481424'
const level = { plinth: 0.68, string: 3.75, sill: 4.05, head: 5.98, band: 6.95, top: 7.55 }
const front: Bands = [
  [level.plinth, coat('painted:#481424')],
  [level.string, black],
  [level.band, red],
  [99, crimson],
]
const end: Bands = [
  [3.35, black],
  [99, gault],
]
const upper = (x: number, w = 0.93) => opening(x, w, level.sill, level.head, 0.16, '#202124')
const arch = (x: number, w: number, low: number): Opening => ({
  ...opening(x, w, low, 2.98, 0.17, paint),
  round: true,
})

/** Sash with its brick head, black sill and black apron. */
function upperSash(k: Kit, o: Opening) {
  sash(k, o, { frame: '#25262a', lights: 2, glass: 'glass:#4a5056' })
  archHead(k, o, '#7a3f31')
  k.box(o.x, o.low - 0.04, 0.01, o.w + 0.1, 0.09, 0.16, paint)
}
/** Blind arch or arched window of the black ground floor. */
function lower(k: Kit, o: Opening, glazed: boolean) {
  const [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
  sheet(k, l, r, o.low, o.top, -o.deep + 0.004, glazed ? 'glass:#23282e' : '#1f2023')
  if (!glazed) return
  k.box(o.x, (o.low + o.top) / 2, -0.13, 0.05, o.top - o.low, 0.05, dark)
  k.box(o.x, 2.36, -0.13, o.w, 0.05, 0.05, dark)
  // Sloping sill of brick under the glass.
  k.box(o.x, o.low - 0.12, -0.02, o.w + 0.04, 0.3, 0.16, paint, 0.5)
}
/** Flat pier with a moulded head beside the arches. */
function pier(k: Kit, x: number) {
  k.box(x, 1.6, 0.025, 0.24, 1.5, 0.09, paint)
  k.box(x, 0.98, 0.03, 0.32, 0.26, 0.12, paint)
  k.box(x, 2.38, 0.035, 0.32, 0.1, 0.13, paint)
  k.box(x, 2.27, 0.03, 0.28, 0.05, 0.11, paint)
}
/** Brick courses, parapet and coping of one front. */
function dress(k: Kit, w: number, l = 0, r = 0) {
  const x = w / 2 + (r - l) / 2,
    wide = w + l + r
  const course = coat('brick:#5a3a2e').tint
  k.box(x, 3.8, 0.02, wide, 0.09, 0.09, course)
  k.box(x, 3.88, 0.03, wide, 0.07, 0.12, course)
  k.box(x, 6.3, 0.012, wide, 0.075, 0.06, course)
  k.box(x, 6.46, 0.022, wide, 0.075, 0.08, course)
  k.box(x, 7.62, -0.15, wide + 0.04, 0.14, 0.42, 'brick:#6b5750')
  panelBack(k, w)
}
const panelBack = (k: Kit, w: number) =>
  k.at(w, 0, -0.3, Math.PI, () => panel(k, 0, w, 6.4, level.top, 0, coat('brick:#7c4a3a')))
/** Higher piece of the parapet with its own coping. */
function crest(k: Kit, x: number, w: number, high = 0.26) {
  k.box(x, level.top + high / 2 + 0.03, -0.15, w, high + 0.06, 0.31, 'paintedStock:#9a2745')
  k.box(x, level.top + high + 0.12, -0.15, w + 0.06, 0.13, 0.42, 'brick:#6b5750')
}
const plinth = (k: Kit, x: number, w: number) => {
  k.box(x, 0.24, 0.03, w, 0.84, 0.07, 'paintedStock:#8f2138')
  k.box(x, 0.675, 0.02, w, 0.05, 0.07, wine, 0.5)
}

const arches = [0.7, 2, 3.45, 4.85, 6.25, 7.7, 9.2].map((x) => arch(x, 0.93, 0.78))
const wide = [14.2, 15.75, 17.35].map((x) => arch(x, 1.18, 1.42))
const lone = arch(12.2, 1.1, 0.78)

function burleighFront(k: Kit, s: Site) {
  const w = s.width
  const windows = [1, 3.75, 6.5, 9.4, 12.3, 15.05, 16.7].map((x) => upper(x))
  wall(k, s, [0, 0], [w, 0], { tops: level.top, bands: front, ops: [...arches, lone, ...wide, ...windows] }, () => {
    for (const o of windows) upperSash(k, o)
    for (const o of [...arches, lone]) lower(k, o, false)
    for (const o of wide) lower(k, o, true)
    for (const x of [13.42, 14.98, 16.55, 18.1]) pier(k, x)
    plinth(k, w / 2, w)
    dress(k, w)
    crest(k, 0.3, 0.6, 0.2)
    crest(k, w - 0.35, 0.7)
    crest(k, w - 0.85, 0.32, 0.12)
    pipe(k, 5.55, 0.68, 6.9)
    pipe(k, 11.1, 0.68, 6.9)
    hangingBadge(k, 9.95, 5.15)
    // Small notices fixed in the blind arches, and lamps over the upper windows.
    for (const x of [3.45, 9.2]) k.box(x, 1.75, -0.14, 0.24, 0.85, 0.03, '#cfcdc6')
    for (const x of [2.4, 7.9, 13.6]) {
      k.rod(x, 6.62, 0.02, x, 6.56, 0.42, 0.012, dark, 4)
      k.box(x, 6.52, 0.46, 0.2, 0.05, 0.12, dark)
    }
    k.box(4.1, 3.3, 0.07, 0.2, 0.3, 0.14, '#d8d7d2')
    k.sign(17.8, 4.72, 0.02, 0.92, 0.17, 'BURLEIGH STREET', '#eeece4', '#1c1c1c', 0, {
      height: 0.62,
      weight: 600,
      font: 'Arial,sans-serif',
      pixelsPerMetre: 420,
    })
  })
}

function corner(k: Kit, s: Site) {
  const w = Math.hypot(1.11, 1.01),
    c = w / 2,
    way = opening(c, 1.22, 0.07, 2.4, 0.17, paint),
    window = upper(c, 1)
  wall(k, s, [18.33, 0], [19.44, -1.01], { tops: level.top, bands: front, ops: [way, window] }, () => {
    door(k, way, { paint: '#a51d2c', frame: '#1f2023', step: '#9a958b' })
    k.box(c, 1.2, -0.14, 0.02, 2.2, 0.02, '#6d1019')
    k.box(c, 0.13, -0.135, 1.06, 0.11, 0.03, 'metal:#c9c9c4')
    upperSash(k, window)
    dress(k, w, 0.06, 0.06)
    crest(k, c, w + 0.1)
    for (const x of [0.07, w - 0.07]) plinth(k, x, 0.14)
    k.box(c, level.top + 0.45, -0.15, 0.3, 0.12, 0.3, wine)
    k.cyl(c, level.top + 0.57, -0.15, 0.06, 0.1, 0.16, wine, 10)
    k.ball(c, level.top + 0.78, -0.15, 0.17, 0.17, 0.17, wine)
    k.box(c, 7.32, 0.012, 0.52, 0.32, 0.03, wine)
    k.sign(c, 7.32, 0.032, 0.46, 0.26, '1827', 'transparent', '#5f1024', 0, {
      raised: true,
      font: 'Georgia,serif',
      weight: 600,
      height: 0.72,
      pixelsPerMetre: 420,
    })
    badge(k, c, 6.36, 0.09, 1.02)
    // Cinema board without the event of the day.
    k.box(c, 3.1, 0.15, 1.42, 1.3, 0.3, dark)
    board(k, c, 3.1, 0.306, 1.4, 1.28, (g, W, H) => {
      g.fillStyle = '#1a1b1d'
      g.fillRect(0, 0, W, H)
      g.fillStyle = '#8d8367'
      g.font = `500 ${Math.round(H * 0.12)}px Arial,sans-serif`
      g.fillText('THE SIX SIX', W / 2, H * 0.11, W * 0.88)
      g.fillStyle = '#e6e8ea'
      for (let i = 0; i < 7; i++) g.fillRect(W * 0.03, H * (0.215 + i * 0.109), W * 0.94, H * 0.087)
    })
  })
}

function eastRoadFront(k: Kit, s: Site) {
  const ops = [arch(1.5, 1.16, 1.42), arch(3.1, 1.16, 1.42)],
    windows = [upper(1.2, 1), upper(3.5, 1)]
  wall(k, s, [19.44, -1.01], [19.5, -5.82], { tops: level.top, bands: front, ops: [...ops, ...windows] }, (w) => {
    for (const o of windows) upperSash(k, o)
    for (const o of ops) {
      lower(k, o, false)
      k.box(o.x, o.low - 0.1, -0.03, o.w + 0.04, 0.24, 0.16, paint, 0.5)
      // Glazed case with the bills of the month.
      k.box(o.x, 1.98, -0.11, 0.78, 1.14, 0.08, '#0f1011')
      board(k, o.x, 1.98, -0.066, 0.7, 1.06, (g, W, H) => {
        g.fillStyle = '#20242c'
        g.fillRect(0, 0, W, H)
        for (let i = 0; i < 15; i++) {
          const [u, v] = [(i % 3) / 3, Math.floor(i / 3) / 5]
          g.fillStyle = ['#8d99ab', '#b7bcc0', '#5f6f8c', '#a5a0a8', '#73808f'][(i * 7 + Math.floor(i / 3)) % 5]
          g.fillRect(W * (u + 0.02), H * (v + 0.014), W * 0.29, H * 0.172)
          g.fillStyle = '#2b3140'
          for (let j = 0; j < 3; j++) g.fillRect(W * (u + 0.05), H * (v + 0.04 + j * 0.045), W * (0.12 + ((i + j) % 3) * 0.05), H * 0.014)
        }
      })
    }
    for (const x of [0.72, 2.3, 3.88]) pier(k, x)
    plinth(k, w / 2, w)
    dress(k, w)
    crest(k, 0.35, 0.7)
    crest(k, 0.85, 0.32, 0.12)
    crest(k, w - 0.3, 0.6, 0.2)
    // Carved panel between the windows: a shell between two scrolls.
    k.box(2.35, 4.88, 0.015, 0.92, 0.6, 0.06, 'portland:#cfc6b4')
    for (let i = 0; i < 7; i++) {
      const t = (i / 6 - 0.5) * 2.3
      k.box(2.35 + 0.15 * Math.sin(t), 4.8 + 0.15 * Math.cos(t), 0.05, 0.05, 0.17, 0.05, 'portland:#ddd4c2', 0, 0, -t)
    }
    for (const d of [-1, 1]) {
      k.ball(2.35 + d * 0.3, 4.97, 0.045, 0.085, 0.085, 0.035, 'portland:#d8cfbd')
      k.ball(2.35 + d * 0.33, 4.76, 0.045, 0.06, 0.1, 0.035, 'portland:#d8cfbd')
    }
    k.box(0.36, 1.42, 0.05, 0.22, 0.32, 0.1, '#b01c28')
    pipe(k, w - 0.22, 0.1, 6.9)
    k.box(w - 0.22, 6.75, 0.08, 0.24, 0.24, 0.17, dark)
    hangingBadge(k, 0.42, 5.95, 0.86)
    k.rod(1.95, 6.66, 0.02, 1.95, 6.58, 0.4, 0.012, dark, 4)
    k.box(1.95, 6.54, 0.44, 0.22, 0.05, 0.12, dark)
  })
}

/** Main roof: hipped at both ends, behind the parapet of the two street fronts. */
function mainRoof(k: Kit, s: Site) {
  const g = 7.05,
    r = 6.5
  const a: Point = [0, g, -0.3],
    b: Point = [18.2, g, -0.3],
    c: Point = [19.13, g, -1.15],
    d: Point = [19.18, r, -6.02],
    e: Point = [0, r, -6.08],
    p: Point = [2.7, 8.7, -2.5],
    q: Point = [16.9, 8.7, -2.5]
  slope(k, s, [a, b, q, p], slates, g)
  slope(k, s, [d, e, p, q], slates, r)
  slope(k, s, [b, c, q], slates, g)
  slope(k, s, [c, d, q], slates, g)
  slope(k, s, [e, a, p], slates, r)
  for (const [m, n] of [
    [p, q],
    [p, a],
    [p, e],
    [q, c],
    [q, d],
  ])
    k.rod(m[0], m[1] + 0.01, m[2], n[0], n[1] + 0.03, n[2], 0.06, '#6d6b69', 6)
  // One stack at the end of the ridge, the other on the wall beside No. 169.
  const brick = coat('brick:#684533')
  stack(k, { x: 2.3, z: -3, wide: 0.95, long: 1.15, low: 7.2, top: 10.35, pots: 3, brick, clay: '#9e4a35' })
  for (const z of [-3.35, -3, -2.65]) k.cyl(2.62, 10.55, z, 0.09, 0.11, 0.4, '#9e4a35', 8)
  stack(k, { x: 15.9, z: -5.45, wide: 0.75, long: 1, low: 6.2, top: 9.7, pots: 2, brick, clay: '#9e4a35' })
  k.rod(3.3, 8.4, -3.2, 3.3, 11.7, -3.2, 0.018, 'metal:#8b8d8e', 5)
  for (let i = 0; i < 5; i++) k.box(3.3 + 0.18 * i - 0.2, 11.6, -3.2, 0.012, 0.012, 0.55, 'metal:#8b8d8e')
  k.box(3.45, 11.6, -3.2, 1.1, 0.015, 0.015, 'metal:#8b8d8e')
}

function endWall(k: Kit, s: Site) {
  // Gault brick up to the red return of the street front.
  const ops = [opening(0.62, 0.5, 4.75, 5.95, 0.12), opening(1.5, 0.55, 4.75, 5.95, 0.12)]
  wall(k, s, [0, -6.05], [0, -0.42], { tops: [[0, 6.5], [5.63, 7.04]], bands: end, ops }, () => {
    for (const o of ops) {
      sash(k, o, { frame: '#2b2c2e', lights: 1, glass: 'glass:#3a4047' })
      k.box(o.x, o.top + 0.1, 0.005, o.w + 0.24, 0.2, 0.05, 'portland:#a8a091')
      k.box(o.x, o.low - 0.05, 0.02, o.w + 0.2, 0.09, 0.14, 'portland:#a8a091')
    }
    badge(k, 3.75, 5.15, 0.02, 1.95)
    k.box(2.75, 6.73, 0.07, 5.55, 0.1, 0.12, dark, 0, 0, 0.0955)
    pipe(k, 0.2, 2.7, 6.45)
    for (const [x, y] of [
      [1.05, 3.95],
      [3.1, 3.85],
    ]) {
      k.rod(x, 2.75, 0.06, x, y, 0.06, 0.045, dark, 6)
      k.box(x, 3.4, 0.05, 0.07, 0.05, 0.08, dark)
    }
  })
  wall(k, s, [0, -0.42], [0, 0], { tops: level.top, bands: [[3.35, black], [99, red]] }, () => {
    k.box(0.21, 7.62, -0.15, 0.5, 0.14, 0.34, 'brick:#6b5750')
  })
  // Back of the parapet where it stands over the hip.
  onEdge(k, [19.5, -5.82], [19.18, -5.82], (w) => panel(k, 0, w, 6.2, level.top, 0, red))
}

const yard = '#a39c90'
/** Black single-storey rooms and the walled yard towards Burleigh Place. */
function rear(k: Kit, s: Site) {
  const low = 2.75,
    high = 3.35
  const rooms: Bands = [[99, black]]
  wall(k, s, [19.5, -5.95], [0, -6.05], { tops: 6.5, bands: [[99, gault]] }, () => {
    k.box(9.75, 6.45, 0.07, 19.5, 0.1, 0.12, dark)
    pipe(k, 6.3, 3.4, 6.4)
  })
  // Street wall of the low range, higher than its roof.
  onEdge(k, [-2.5, -1.12], [0.02, -1.12], (w) => {
    k.box(w / 2, (high - 0.5) / 2, -0.12, w, high + 0.5, 0.24, blackBrick)
    k.box(w / 2, high + 0.04, -0.12, w + 0.06, 0.08, 0.32, dark)
    k.box(w / 2 + 0.02, 0.24, 0.025, w, 0.84, 0.07, 'paintedStock:#8f2138')
    badge(k, w / 2 - 0.1, 1.75, 0.012, 1.45)
  })
  const twin = [opening(0.55, 0.5, 1.35, 2.2, 0.1), opening(1.25, 0.5, 1.35, 2.2, 0.1)]
  wall(k, s, [-2.48, -3.15], [-2.5, -1.12], { tops: low, bands: rooms, ops: twin }, () => {
    for (const o of twin) sash(k, o, { frame: '#d8d6ce', lights: 1, glass: 'glass:#454d55' })
  })
  const row = [opening(3.05, 0.95, 1.35, 2.2, 0.1), opening(4.55, 0.42, 1.35, 2.2, 0.1)]
  wall(k, s, [-4.44, -8.7], [-4.46, -3.2], { tops: low, bands: rooms, ops: row }, () => {
    sash(k, row[0], { frame: '#2b2c2e', lights: 2, glass: 'glass:#3a4047' })
    sash(k, row[1], { frame: '#d8d6ce', lights: 1, glass: 'glass:#454d55' })
  })
  wall(k, s, [-4.46, -3.2], [-2.48, -3.15], { tops: low, bands: rooms })
  wall(k, s, [3.6, -8.7], [-4.44, -8.7], { tops: low, bands: rooms }, () => pipe(k, 7.6, 0, low))
  lid(k, s, [[-4.46, -3.2], [0, -3.2], [0, -8.7], [-4.46, -8.7]], low, felt)
  lid(k, s, [[-2.5, -1.2], [0, -1.2], [0, -3.2], [-2.5, -3.2]], low, felt)
  lid(k, s, [[0, -6], [3.6, -6], [3.6, -8.7], [0, -8.7]], low, felt)
  for (const [x, z, w, d] of [
    [-2.23, -8.72, 4.5, 0.1],
    [-4.47, -5.95, 0.1, 5.5],
    [-2.51, -2.15, 0.1, 2.05],
    [-3.48, -3.18, 1.95, 0.1],
    [1.8, -8.72, 3.6, 0.1],
  ])
    k.box(x, low + 0.03, z, w, 0.12, d, 'metal:#3b3d40')
  k.box(-1.2, low + 0.16, -6.2, 0.7, 0.3, 0.7, 'metal:#9b9da0')
  // Kitchen wing with a slate roof, then the flat store behind No. 169.
  const peak: Vec2[] = [
    [0, 5.55],
    [2, 6.8],
    [4, 5.55],
  ]
  const wing: Bands = [[99, gault]]
  wall(k, s, [7.6, -11.25], [3.6, -11.25], { tops: peak, bands: wing, ops: [opening(2, 0.85, 3.7, 4.9, 0.1)] }, () =>
    sash(k, opening(2, 0.85, 3.7, 4.9, 0.1), { lights: 2 })
  )
  wall(k, s, [3.6, -11.25], [3.6, -6], { tops: 5.55, bands: wing }, () => pipe(k, 0.4, 0, 5.45))
  wall(k, s, [7.6, -6], [7.6, -11.25], { tops: 5.55, bands: wing })
  slope(k, s, [[3.42, 5.45, -5.9], [3.42, 5.45, -11.4], [5.6, 6.8, -11.4], [5.6, 6.8, -5.9]], slates, 5.45)
  slope(k, s, [[7.78, 5.45, -11.4], [7.78, 5.45, -5.9], [5.6, 6.8, -5.9], [5.6, 6.8, -11.4]], slates, 5.45)
  k.rod(5.6, 6.82, -5.9, 5.6, 6.82, -11.4, 0.06, '#6d6b69', 6)
  const store: Bands = [[99, coat('painted:#3a3b3f')]]
  wall(k, s, [12.56, -12.35], [5.27, -12.44], { tops: 3.5, bands: store, ops: [opening(2.2, 0.95, 0.06, 2.1, 0.1)] }, () =>
    door(k, opening(2.2, 0.95, 0.06, 2.1, 0.1), { paint: '#3b4045', frame: '#2a2b2e', kind: 'plain' })
  )
  wall(k, s, [12.5, -6.05], [12.56, -12.35], { tops: 3.5, bands: store })
  wall(k, s, [5.27, -12.44], [5.3, -11.25], { tops: 3.5, bands: store })
  lid(k, s, [[7.6, -6], [12.5, -6], [12.56, -12.35], [7.6, -12.4]], 3.5, felt)
  lid(k, s, [[5.27, -11.25], [7.6, -11.25], [7.6, -12.4], [5.27, -12.44]], 3.5, felt)
  // Yard walls. The boarded gates stand shut.
  const top = 2.35,
    foot = -0.4,
    cap = '#3a3b3e'
  yardWall(k, [3.6, -11.3], [3.65, -14.21], foot, top, blackBrick, cap)
  yardWall(k, [3.65, -14.21], [-3.43, -14.23], foot, top, blackBrick, cap)
  yardWall(k, [-3.43, -14.23], [-3.42, -12.55], foot, top, blackBrick, cap)
  yardWall(k, [-3.4, -10.05], [-3.38, -8.71], foot, top, blackBrick, cap)
  onEdge(k, [-3.42, -12.55], [-3.4, -10.05], (w) => {
    for (const s of [0, 1])
      for (let i = 0; i < 8; i++)
        k.box(((s + (i + 0.5) / 8) * w) / 2, 1.08 + 0.12 * Math.sin((Math.PI * (s ? 8 - i : i + 1)) / 14), -0.1, w / 16 - 0.012, 2, 0.05, '#222326')
    k.box(w / 2, 0.55, -0.15, w, 0.12, 0.05, dark)
    k.box(w / 2, 1.75, -0.15, w, 0.12, 0.05, dark)
  })
  terrain(k, () => {
    const at = (x: number, z: number): Point => [x, 0.015, z]
    k.tri(at(-3.4, -8.7), at(3.6, -8.7), at(3.65, -14.2), 'asphalt:' + yard)
    k.tri(at(-3.4, -8.7), at(3.65, -14.2), at(-3.4, -14.2), 'asphalt:' + yard)
  })
}

const model: BuildingDetail = {
  id: 'w171887778',
  name: 'The Six Six',
  aliases: ['170 East Road', 'The Snug', 'The Boat Race'],
  view: [1141.2, -141.2, 1130.4, -151.2, 4.2],
  mass(k, site) {
    onFront(k, site, 3, (s) => {
      burleighFront(k, s)
      corner(k, s)
      eastRoadFront(k, s)
      endWall(k, s)
      mainRoof(k, s)
      rear(k, s)
    })
    return true
  },
}
export default model
