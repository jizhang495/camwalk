import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBricks, side, type Item } from './catharineParts'
import { along, archRing, board, onEdge, opening, sash, type Opening, type Site } from './gwydirParts'
import { coat, dim, shaded, sheet, type Coat } from './homeFinish'
import { P } from './rossParts'

// Fronts of 201 Mill Road to the corner of Ross Street. The terrace is on a picture of
// 31 August 2021 at https://capturingcambridge.org/mill-road-area/mill-road/203-mill-road/,
// used as a reference only, and the plaque on another of the same day at
// https://capturingcambridge.org/mill-road-area/mill-road/207-mill-road/.
export const gauged = coat('brick:#8f5444'),
  slate = coat('slate:#50535a')
export const cream = '#d8c9ab',
  chalk = '#dcd9cf',
  buff = '#cfab78',
  white = '#eceae4',
  black = '#222326'

/** White or dark sash of one light over one, without a head of its own. */
const upper = (x: number, w: number, low: number, high: number, frame: string): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low,
  top: high,
  deep: 0.12,
  arch: 0.09,
  paint: (k, o) => sash(k, o, { frame, lights: 1 }),
})
/** Two sashes on the first floor. `hood` draws the stone over and under them. */
export const pair = (x: number, frame: string, low = 3.78, high = 5.62): Item[] =>
  [-0.55, 0.55].map((d) => upper(x + d, 0.82, low, high, frame))
export function hood(k: Kit, x: number, tint: string, pier: boolean, low = 3.78, high = 5.62) {
  k.box(x, high + 0.17, 0.03, 2.36, 0.26, 0.1, tint)
  k.box(x, high + 0.32, 0.06, 2.5, 0.08, 0.17, dim(tint, 1.03))
  for (const t of [-1, 1]) {
    k.box(x + t * 1.11, high - 0.06, 0.03, 0.18, 0.24, 0.1, tint)
    k.box(x + t * 1.11, high - 0.21, 0.04, 0.12, 0.08, 0.12, dim(tint, 0.95))
  }
  if (pier) {
    k.box(x, (low + high) / 2, 0.015, 0.24, high - low, 0.07, tint)
    k.box(x, high - 0.1, 0.03, 0.3, 0.12, 0.1, tint)
  }
  k.box(x, low - 0.07, 0.03, 2.16, 0.13, 0.2, tint)
}
/** Panelled door under a plain light, between stone pilasters. */
export const villaDoor = (x: number, paint: string, stone: string): Item => ({
  from: x - 0.48,
  to: x + 0.48,
  top: 2.68,
  deep: 0.2,
  lining: stone,
  paint: (k, o) => {
    const z = -o.deep,
      h = 2.05,
      mid = o.low + h / 2
    sheet(k, x - 0.48, x + 0.48, o.low + h, o.top, z + 0.01, 'glass:#5a666b')
    k.box(x, o.low + h + 0.02, z + 0.04, 0.96, 0.07, 0.08, white)
    k.box(x, mid, z + 0.03, 0.96, h, 0.05, paint)
    for (const t of [-1, 1])
      for (const [y, high] of [
        [0.5, 0.62],
        [1.38, 0.86],
      ]) {
        k.box(x + t * 0.21, o.low + y, z + 0.058, 0.3, high, 0.012, dim(paint, 0.72))
        k.box(x + t * 0.21, o.low + y, z + 0.066, 0.23, high - 0.07, 0.012, dim(paint, 1.12))
      }
    k.box(x, o.low + 0.93, z + 0.07, 0.24, 0.05, 0.02, '#b9a561')
    k.box(x, o.low - 0.05, 0.05, 1.1, 0.13, 0.5, '#a8a196')
    for (const t of [-1, 1]) {
      k.box(x + t * 0.6, (o.low + o.top) / 2, 0.03, 0.22, o.top - o.low, 0.1, stone)
      k.box(x + t * 0.6, o.top - 0.06, 0.05, 0.28, 0.12, 0.15, stone)
    }
    k.box(x, o.top + 0.13, 0.04, 1.46, 0.27, 0.12, stone)
    k.box(x, o.top + 0.3, 0.08, 1.6, 0.09, 0.21, dim(stone, 1.03))
  },
})
/** Stone bay with sashes on three sides, given by its corners on the ground. `rail` puts an iron balcony on top. */
export function stoneBay(
  k: Kit,
  s: Site,
  ring: Vec2[],
  stone: string,
  frame: string,
  fronts: number,
  rail?: string
) {
  const [sill, head, top] = [0.78, 2.72, 3.36]
  for (let i = 1; i < 4; i++) {
    const [a, b] = [P(ring[i - 1]), P(ring[i])]
    onEdge(k, a, b, (w) => {
      const foot = s.foot(a, b) - 0.05,
        n = i === 2 ? fronts : 1,
        edge = i === 2 ? 0.13 : 0.1,
        gap = 0.2,
        light = (w - 2 * edge - gap * (n - 1)) / n
      k.box(w / 2, (foot + sill) / 2, -0.06, w, sill - foot, 0.12, stone)
      k.box(w / 2, sill - 0.05, 0, w + 0.05, 0.1, 0.2, dim(stone, 1.03))
      k.box(w / 2, 0.24, 0.005, w + 0.02, 0.08, 0.04, dim(stone, 0.94))
      const post = (x: number, wide: number) => {
        k.box(x, (sill + head) / 2, -0.05, wide, head - sill, 0.12, stone)
        k.box(x, head - 0.09, 0.005, wide + 0.05, 0.13, 0.07, dim(stone, 1.03))
        k.box(x, sill + 0.08, 0.005, wide + 0.04, 0.14, 0.05, dim(stone, 1.02))
      }
      post(edge / 2, edge)
      post(w - edge / 2, edge)
      for (let j = 0; j < n; j++) {
        const x = edge + light / 2 + j * (light + gap)
        sash(k, opening(x, light, sill, head, 0.09), { frame, lights: 1, glass: 'glass:#56646a' })
        // Corners of a flat arch.
        for (const t of [-1, 1])
          k.tri(
            [x + (t * light) / 2, head, -0.012],
            [x + (t * light) / 2, head - 0.13, -0.012],
            [x + t * (light / 2 - 0.2), head, -0.012],
            stone
          )
        for (const t of [-1, 1])
          k.tri(
            [x + t * (light / 2 - 0.2), head, -0.012],
            [x + (t * light) / 2, head - 0.13, -0.012],
            [x + (t * light) / 2, head, -0.012],
            stone
          )
        if (j) post(x - light / 2 - gap / 2, gap)
      }
      k.box(w / 2, (head + top) / 2, -0.05, w, top - head, 0.14, stone)
      k.box(w / 2, head + 0.12, 0.02, w + 0.04, 0.05, 0.06, dim(stone, 0.93))
      k.box(w / 2, top - 0.08, 0.05, w + 0.12, 0.09, 0.22, dim(stone, 1.04))
      k.box(w / 2, top, 0.08, w + 0.2, 0.08, 0.3, dim(stone, 1.06))
      if (rail) {
        // Iron balcony with bars and rings.
        for (const y of [0.1, 0.42, 0.54]) k.box(w / 2, top + 0.04 + y, -0.05, w, 0.025, 0.025, rail)
        const m = Math.max(2, Math.round(w / 0.16))
        for (let j = 0; j <= m; j++) k.box((j * w) / m, top + 0.32, -0.05, 0.016, 0.52, 0.016, rail)
        for (let j = 0; j < m; j += 2) {
          const x = ((j + 0.5) * w) / m
          k.rod(x - 0.06, top + 0.2, -0.05, x + 0.06, top + 0.38, -0.05, 0.009, rail, 4)
          k.rod(x + 0.06, top + 0.2, -0.05, x - 0.06, top + 0.38, -0.05, 0.009, rail, 4)
        }
      }
    })
  }
  const lead = ring.map(([u, v]) => [u, top + 0.045, -v] as [number, number, number])
  for (const [a, b, c] of [
    [0, 1, 2],
    [0, 2, 3],
  ])
    k.tri(lead[a], lead[b], lead[c], '#8b8c8a')
}
/** Tall brick dormer flush with the wall, under a curved head with a ball at each corner. */
export function brickDormer(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  x: number,
  eaves: number,
  brick: Coat,
  stone: string
) {
  const [a, b] = [along(p, q, x - 0.93), along(p, q, x + 0.93)],
    w = 1.86,
    [side0, crown] = [8.5, 8.92]
  const arc = Array.from({ length: 9 }, (_, i): Vec2 => {
    const t = i / 4 - 1
    return [0.16 + ((t + 1) / 2) * (w - 0.32), side0 + (crown - side0) * (1 - t * t)]
  })
  const [low, high] = [eaves + 0.5, 8.22]
  side(
    k,
    s,
    a,
    b,
    {
      base: eaves - 0.35,
      tops: [[0, side0], [0.16, side0 - 0.001], ...arc.slice(1, -1), [w - 0.16, side0 - 0.001], [w, side0]],
      bands: [[99, brick]],
      items: [
        {
          from: w / 2 - 0.46,
          to: w / 2 + 0.46,
          low,
          top: high,
          deep: 0.09,
          paint: (k, o) => sash(k, o, { frame: white, lights: 1 }),
        },
      ],
    },
    () => {
      k.box(w / 2, high + 0.12, 0.02, 1.12, 0.23, 0.08, stone)
      k.box(w / 2, low - 0.05, 0.03, 1.1, 0.1, 0.18, stone)
      // Moulded bricks along the curve, and the balls.
      for (let i = 1; i < arc.length; i++)
        k.rod(arc[i - 1][0], arc[i - 1][1] + 0.02, 0.02, arc[i][0], arc[i][1] + 0.02, 0.02, 0.065, '#7a4435', 6)
      k.box(w / 2, 8.44, 0.03, w + 0.06, 0.07, 0.12, '#84503f')
      for (const t of [0.08, w - 0.08]) {
        k.box(t, side0 + 0.04, 0, 0.2, 0.1, 0.2, '#84503f')
        k.ball(t, side0 + 0.2, 0, 0.1, 0.1, 0.1, '#7d4636')
      }
      // Slated cheeks and top, as far as the roof behind.
      for (const t of [0.03, w - 0.03])
        k.box(t, (eaves + side0) / 2, -0.06, 0.06, side0 - eaves, 0.115, '#7a4a3c')
      k.box(w / 2, (eaves + side0) / 2 - 0.1, -1.8, w - 0.02, side0 - eaves + 0.16, 3.38, '#53565d')
    }
  )
}
/** Stone blocks up the corner of a front, long and short in turn. `t` is the way into the wall. */
export function quoins(k: Kit, x: number, t: 1 | -1, low: number, top: number, stone: string) {
  const n = Math.round((top - low) / 0.3),
    h = (top - low) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? 0.2 : 0.34
    k.box(x + (t * w) / 2, low + (i + 0.5) * h, 0.012, w, h - 0.012, 0.045, stone)
  }
}
/** Plaque between the two houses in the middle of the row. */
export function plaque(k: Kit, x: number) {
  const [w, h, y] = [0.96, 0.74, 4.68]
  k.box(x, y, 0.03, w, h, 0.06, cream)
  k.box(x, y - h / 2 - 0.03, 0.06, w + 0.12, 0.07, 0.14, dim(cream, 1.04))
  for (const t of [-1, 1]) {
    k.box(x + (t * (w - 0.08)) / 2, y, 0.05, 0.08, h, 0.09, dim(cream, 1.04))
    k.box(x, y + (t * (h - 0.08)) / 2, 0.05, w, 0.08, 0.09, dim(cream, 1.04))
  }
  board(k, x, y, 0.064, w - 0.18, h - 0.18, (c, W, H) => {
    c.fillStyle = cream
    c.fillRect(0, 0, W, H)
    // Raised field with hollow corners.
    const [l, t, r, b, q] = [W * 0.08, H * 0.08, W * 0.92, H * 0.92, H * 0.17]
    c.beginPath()
    c.moveTo(l + q, t)
    c.lineTo(r - q, t)
    c.arc(r, t, q, Math.PI, Math.PI / 2, true)
    c.lineTo(r, b - q)
    c.arc(r, b, q, -Math.PI / 2, Math.PI, true)
    c.lineTo(l + q, b)
    c.arc(l, b, q, 0, -Math.PI / 2, true)
    c.lineTo(l, t + q)
    c.arc(l, t, q, Math.PI / 2, 0, true)
    c.closePath()
    c.fillStyle = '#e2d5b9'
    c.fill()
    c.strokeStyle = '#a2947a'
    c.lineWidth = H * 0.012
    c.stroke()
    c.fillStyle = '#8b7c62'
    c.font = `600 ${Math.round(H * 0.16)}px Georgia, serif`
    // The first line follows an arch.
    const word = 'ROCHESTER',
      R = H * 1.05
    ;[...word].forEach((letter, i) => {
      const a = ((i - (word.length - 1) / 2) * W * 0.082) / R
      c.save()
      c.translate(W / 2 + R * Math.sin(a), H * 0.29 + R * (1 - Math.cos(a)))
      c.rotate(a)
      c.fillText(letter, 0, 0)
      c.restore()
    })
    c.fillText('VILLAS', W / 2, H * 0.55, W * 0.5)
    c.fillText('1889.', W / 2, H * 0.77, W * 0.4)
  })
}

/** One-over-one sash under a gauged red arch, on a cream sill, for the side to Ross Street. */
export const tall = (x: number, w: number, low: number, high: number): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low,
  top: high,
  deep: 0.13,
  arch: 0.13,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1, glass: low < 2 ? 'glass:#59666c' : undefined })
    archBricks(k, o, 0.13, gauged, 0.24, '#7c3527')
    k.box(x, low - 0.07, -0.02, w + 0.26, 0.14, 0.24, '#c9ad82')
  },
})
/** Sash under a low brick arch for the back and the gault wing. */
export const plain = (x: number, w: number, low: number, high: number, brick: Coat): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low,
  top: high,
  deep: 0.1,
  arch: 0.07,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1 })
    archBricks(k, o, 0.07, shaded(brick, 0.85))
    k.box(x, low - 0.05, 0, w + 0.14, 0.1, 0.2, '#b9a888')
  },
})

const sand = '#cdb18a',
  dark = '#3a2a28'
/** Round-arched doorway: stone surround on moulded imposts, a dark hood and an iron gate. */
export const portal = (x: number): Item => ({
  from: x - 0.66,
  to: x + 0.66,
  top: 3.12,
  deep: 0.55,
  lining: sand,
  paint: (k, o: Opening) => {
    const round = { ...o, round: true, deep: 0.55 },
      spring = o.top - o.w / 2,
      z = -o.deep
    // Dark door with two long panels under a round light.
    k.box(x, o.low + 1.08, z + 0.03, 1.32, 2.16, 0.05, dark)
    for (const t of [-1, 1]) {
      k.box(x + t * 0.3, o.low + 0.55, z + 0.06, 0.42, 0.75, 0.02, dim(dark, 1.25))
      k.box(x + t * 0.3, o.low + 1.55, z + 0.06, 0.42, 0.95, 0.02, dim(dark, 1.25))
    }
    k.box(x, o.low + 2.2, z + 0.05, 1.32, 0.09, 0.09, dim(dark, 0.9))
    sheet(k, x - 0.66, x + 0.66, o.low + 2.24, o.top, z + 0.015, 'glass:#454d52')
    for (const t of [-0.35, 0, 0.35])
      k.rod(x, spring, z + 0.03, x + t * 1.5, spring + 0.6, z + 0.03, 0.018, dark, 4)
    archRing(k, round, sand, 0.2, 0.05, 0.035)
    // Hood over the ring.
    const n = 14
    for (let i = 0; i < n; i++) {
      const p = (j: number, r: number): [number, number] => {
        const a = Math.PI * (1 - j / n)
        return [x + r * Math.cos(a), spring + r * Math.sin(a)]
      }
      const [a, b] = [p(i, 0.95), p(i + 1, 0.95)]
      k.rod(a[0], a[1], 0.05, b[0], b[1], 0.05, 0.075, '#4a3a35', 6)
    }
    for (const t of [-1, 1]) {
      const c = x + t * 0.79
      k.box(c, (o.low + spring) / 2, 0.03, 0.24, spring - o.low, 0.09, sand)
      k.box(c, spring - 0.03, 0.06, 0.42, 0.13, 0.19, sand)
      k.box(c, spring - 0.13, 0.05, 0.34, 0.08, 0.14, dim(sand, 0.94))
      k.box(c, o.low + 0.3, 0.05, 0.34, 0.6, 0.14, dim(sand, 1.02))
      k.box(x + t * 1.12, spring - 0.42, 0.05, 0.2, 0.16, 0.09, '#2b2c2f')
    }
    k.box(x, o.low - 0.05, -0.2, 1.32, 0.12, 0.85, '#a79e90')
    // Gate.
    for (const y of [0.12, 0.98]) k.box(x, o.low + y, -0.1, 1.28, 0.035, 0.03, black)
    for (let i = 0; i <= 10; i++) k.cyl(x - 0.62 + i * 0.124, o.low + 0.55, -0.1, 0.009, 0.009, 1.02, black, 5)
  },
})
export function plinth(k: Kit, w: number, foot: (x: number) => number, gaps: Vec2[] = []) {
  let from = 0
  for (const [a, b] of [...gaps, [w, w] as Vec2]) {
    if (a - from > 0.05) {
      const low = Math.min(foot(from), foot(a)) - 0.12
      k.box((from + a) / 2, (low + 0.75) / 2, 0.02, a - from, 0.75 - low, 0.08, '#c7a680')
      k.box((from + a) / 2, 0.775, 0.025, a - from, 0.05, 0.11, '#d3b48d')
    }
    from = b
  }
}
/** Dark moulding over the ground floor. */
export function string(k: Kit, w: number, gaps: Vec2[] = []) {
  let from = 0
  for (const [a, b] of [...gaps, [w, w] as Vec2]) {
    if (a - from > 0.05) k.box((from + a) / 2, 3.34, 0.03, a - from, 0.09, 0.07, '#5a332b')
    from = b
  }
}
