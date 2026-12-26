import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { flatRoof, roofOf } from './castleRowParts'
import { breast, tables } from './castleRowPlan'
import { downpipe, side, type Item } from './catharineParts'
import { board, door, lights, sill, stack, verge, type Opening, type Site } from './gwydirParts'
import { coat, dim, panel, sheet, type Coat } from './homeFinish'

// The Architect, 43 Castle Street, built in 1937 as the County Arms. Red brick below
// blue-grey boards and dark timbers, herringbone brick round the middle window, a
// cross gable over it, half hips with flared eaves and a tall chimney at each end.
// Seen: https://www.geograph.org.uk/photo/7796879 (27 April 2024, the front),
// https://www.geograph.org.uk/photo/5342403 (10 December 2016, front and lane),
// https://www.geograph.org.uk/photo/4385109 (16 February 2015, lane and chimney),
// https://www.rightmove.co.uk/properties/89738928 (June 2026, the back from the air).
// Measured: ridge, eaves and the low back in the Environment Agency 1 m survey of
// 11 December 2019. Estimates: chimney tops, the yard side and the windows at the back.
const brick = coat('brick:#825843'),
  nog = '#86503c',
  tiles = coat('plain:#483b34'),
  flatBrick = coat('brick:#7c4f3e'),
  board1 = '#a9b9ba',
  timber = '#4b545d',
  frame = '#b3c0c1',
  black = '#23262a',
  stone = '#8b8072'
const all: [number, Coat][] = [[99, brick]]
/** Depth of the high range, its ridge, and where the half hips begin. */
const deep = 9.22,
  mid = -4.6

/** Grey frame with leaded top lights over a transom. */
const pane = (x: number, w: number, low: number, top: number, parts: number, transom?: number, leaded = true): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low,
  top,
  deep: 0.07,
  paint: (k, o) => {
    lights(k, o, { frame, parts, transom, glass: 'glass:#39434d' })
    if (leaded) leads(k, o, parts, transom ?? low)
    sill(k, o, transom ? stone : frame, 0.08, 0.08, 0.08)
  },
})
/** Fine lead bars in the lights above LOW. */
function leads(k: Kit, { x, w, top, deep: d }: Opening, parts: number, low: number, tint = '#6b757b') {
  const n = parts * 3,
    rows = Math.max(2, Math.round((top - low) / 0.21))
  for (let i = 1; i < n; i++)
    if (i % 3) sheet(k, x - w / 2 + (i * w) / n - 0.006, x - w / 2 + (i * w) / n + 0.006, low, top - 0.05, -d + 0.014, tint) // prettier-ignore
  for (let i = 1; i < rows; i++) {
    const y = low + (i * (top - low)) / rows
    sheet(k, x - w / 2 + 0.05, x + w / 2 - 0.05, y - 0.006, y + 0.006, -d + 0.014, tint)
  }
}
/** Boards with cover strips and pointed blind panels under a window. */
function boards(k: Kit, l: number, r: number, low: number, top: number, arches = 0, arch: Vec2 = [0, 0], z = 0.03) {
  const n = Math.max(2, Math.round((r - l) / 0.52))
  for (let i = 0; i <= n; i++) k.box(l + ((r - l) * i) / n, (low + top) / 2, z, 0.045, top - low, 0.03, dim(board1, 0.94))
  if (!arches) return
  const [y0, y1] = arch,
    w = (r - l) / arches
  for (let i = 0; i < arches; i++) {
    const x = l + (i + 0.5) * w
    for (const t of [-1, 1]) {
      // Two leaning strips make the ogee head of each panel.
      k.box(x + t * w * 0.38, (y0 + y1) / 2 - 0.12, z + 0.004, 0.035, y1 - y0 - 0.24, 0.03, dim(board1, 0.9))
      k.box(x + t * w * 0.29, y1 - 0.13, z + 0.004, 0.035, 0.28, 0.03, dim(board1, 0.9), 0, 0, t * 0.62)
      k.box(x + t * w * 0.1, y1 + 0.05, z + 0.004, 0.035, 0.24, 0.03, dim(board1, 0.9), 0, 0, t * 0.9)
    }
  }
}
/** Bricks laid in a herringbone between the timbers. */
function herringbone(k: Kit, l: number, r: number, low: number, top: number) {
  sheet(k, l, r, low, top, 0.012, '#a08673')
  const a = 0.205,
    b = 0.07,
    s = Math.SQRT1_2
  for (let j = 0, y = low; y < top - 0.05; j++, y += b / s) {
    for (let i = 0, x = l; x < r; i++, x += a * s) {
      const t = i % 2 ? 1 : -1,
        u = x + (a * s) / 2
      if (u + 0.07 > r || y + 0.13 > top) continue
      k.box(u, y + 0.075, 0.012, a - 0.008, b - 0.012, 0.02, (i * 7 + j * 5) % 4 ? nog : dim(nog, 0.84 + ((i + j) % 3) * 0.12), 0, 0, t * 0.785) // prettier-ignore
    }
  }
}
const post = (k: Kit, x: number, low: number, top: number, wide = 0.15, z = 0.045, lean = 0) =>
  k.box(x, (low + top) / 2, z, wide, top - low, 0.09, timber, 0, 0, lean)

/** The compasses of the sign, white on black. */
function compass(c: CanvasRenderingContext2D, x: number, y: number, h: number, ink: string) {
  c.strokeStyle = c.fillStyle = ink
  c.lineCap = 'round'
  c.lineWidth = h * 0.045
  for (const t of [-1, 1]) {
    c.beginPath()
    c.moveTo(x + t * h * 0.03, y - h * 0.3)
    c.lineTo(x + t * h * 0.2, y + h * 0.42)
    c.stroke()
  }
  c.beginPath()
  c.arc(x, y - h * 0.36, h * 0.06, 0, 7)
  c.fill()
  c.fillRect(x - h * 0.018, y - h * 0.52, h * 0.036, h * 0.12)
  c.lineWidth = h * 0.03
  c.beginPath()
  c.arc(x, y - h * 0.3, h * 0.42, 1.2, 1.95)
  c.stroke()
}

export function architect(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(6.2, 0.7),
    beam = y + 2.78,
    eaves = y + 5.62,
    knee = y + 6.2,
    ridge = y + 9.25,
    hip = y + 7.6
  /** Height of the main slope at Z, measured from the wall face. */
  const slope = (z: number) => {
    const d = Math.min(-z, deep + z)
    return d < 0.75 ? eaves + ((knee - eaves) * d) / 0.75 : knee + ((ridge - knee) * (d - 0.75)) / (-mid - 0.75)
  }
  const cut = 0.75 + ((hip - knee) * (-mid - 0.75)) / (ridge - knee)
  front(k, s, y, { w, beam, eaves })
  // End walls with their half hips, brick to the first floor and boards above.
  const outline = (d: number): Vec2[] => [
    [0, eaves],
    [0.75, knee],
    [cut, hip],
    [d - cut, hip],
    [d - 0.75, knee],
    [d, eaves],
  ]
  const boardCoat = coat('board:' + board1)
  side(
    k,
    s,
    [0, -deep],
    [0, 0],
    {
      tops: outline(deep),
      bands: all,
      items: [
        pane(1.45, 1.0, y + 1.0, y + 2.62, 2, y + 2.0),
        pane(7.35, 1.05, y + 1.0, y + 2.62, 2, y + 2.0),
        pane(7.35, 1.0, y + 3.95, y + 5.25, 2),
      ],
    },
    () => {
      const [l, r] = [deep + breast.to, deep],
        back = deep + breast.from
      // Boards stand on the brick between the breast and the corner, and in the gable.
      const win: Vec2 = [6.8, 7.9]
      panel(k, l, win[0], beam + 0.1, eaves, 0.02, boardCoat)
      panel(k, win[1], r, beam + 0.1, eaves, 0.02, boardCoat)
      panel(k, win[0], win[1], beam + 0.1, y + 3.9, 0.02, boardCoat)
      panel(k, win[0], win[1], y + 5.28, eaves, 0.02, boardCoat)
      gable(k, 0, back, eaves, slope, boardCoat)
      gable(k, l, r, eaves, slope, boardCoat)
      boards(k, l, r, beam + 0.12, y + 3.88, 0)
      boards(k, win[0] - 0.05, win[1] + 0.05, beam + 0.12, y + 3.86, 2, [beam + 0.3, y + 3.6])
      k.box((l + r) / 2, beam + 0.03, 0.05, r - l, 0.15, 0.12, timber)
      k.box((l + r) / 2, eaves, 0.045, r - l, 0.09, 0.09, timber)
      k.box(back / 2, eaves, 0.045, back, 0.11, 0.09, timber)
      flare(k, outline(deep), 0.3)
    }
  )
  side(
    k,
    s,
    [w, 0],
    [w - 0.08, -deep],
    { tops: outline(deep), bands: all, items: [pane(7.6, 0.9, y + 3.9, y + 5.1, 2)] },
    () => {
      gable(k, 0, deep, eaves, slope, boardCoat)
      k.box(deep / 2, eaves, 0.045, deep, 0.1, 0.09, timber)
      flare(k, outline(deep), 0.12)
    }
  )
  // Wall to the yard, with the stair in a small gable of its own.
  side(k, s, [w - 0.08, -deep], [0, -deep], {
    tops: eaves,
    bands: all,
    items: [
      pane(2.1, 1.3, y + 4.0, y + 5.2, 3),
      pane(8.9, 1.3, y + 4.0, y + 5.2, 3),
      pane(1.9, 1.1, y + 1.1, y + 2.5, 2),
    ],
  })
  roofs(k, s, w, { eaves, knee, ridge, hip, cut })
  stair(k, s, y)
  // Chimneys. The one to the lane stands on a breast that shows from the pavement.
  const [b0, b1] = [breast.from, breast.to],
    out = breast.out
  k.at(-out, 0, 0, 0, () => {
    side(k, s, [0, b0], [0, b1], { tops: y + 7.75, bands: all, base: s.foot([-out, b0], [-out, b1]) }, (n) => {
      board(k, n / 2, y + 2.62, 0.016, 1.05, 0.17, (c, u, v) => {
        c.fillStyle = '#e6e3d8'
        c.fillRect(0, 0, u, v)
        c.fillStyle = '#26282a'
        c.font = `600 ${v * 0.66}px Arial`
        c.fillText('WHYMANS LANE', u / 2, v * 0.54, u * 0.94)
      })
      hanging(k, n / 2 - 0.2, y + 3.95, 0.95, 0.72)
    })
  })
  const foot = s.foot([-out, b0], [-out, b1])
  side(k, s, [0, b0], [-out, b0], { tops: y + 7.75, bands: all, base: foot })
  side(k, s, [-out, b1], [0, b1], { tops: y + 7.75, bands: all, base: foot })
  k.box(-out / 2, y + 7.78, (b0 + b1) / 2, out + 0.08, 0.08, b1 - b0 + 0.08, '#7a4335')
  shafts(k, 0.18, (b0 + b1) / 2, y + 7.4, y + 11.25, 1.75)
  shafts(k, w - 0.62, mid + 0.2, y + 7.4, y + 10.95, 1.35)
  low(k, s, y)
}

/** Boards over the brick of an end wall, from the eaves to the half hip. */
function gable(k: Kit, l: number, r: number, from: number, slope: (z: number) => number, paint: Coat) {
  const n = Math.max(4, Math.round((r - l) / 0.3)),
    hip = slope(-3)
  const top = (x: number) => Math.min(slope(x - deep), hip) - 0.02
  for (let i = 0; i < n; i++) {
    const [a, b] = [l + ((r - l) * i) / n, l + ((r - l) * (i + 1)) / n]
    const [p, q] = [top(a), top(b)]
    if (Math.max(p, q) < from + 0.02) continue
    k.tri([a, from, 0.02], [b, from, 0.02], [b, Math.max(q, from), 0.02], paint.tint)
    k.tri([a, from, 0.02], [b, Math.max(q, from), 0.02], [a, Math.max(p, from), 0.02], paint.tint)
  }
  for (let x = Math.ceil(l / 0.62) * 0.62; x < r - 0.05; x += 0.62) {
    const h = top(x) - from
    if (h > 0.2 && x > l + 0.05) k.box(x, from + h / 2, 0.035, 0.045, h, 0.03, dim(board1, 0.94))
  }
}
/** Dark boards that follow the flared edge of the roof. */
function flare(k: Kit, line: Vec2[], out: number) {
  const [a, , , , , b] = line
  const l: Vec2[] = [[a[0] - 0.35, a[1] - 0.12], ...line.slice(0, 3)],
    r: Vec2[] = [...line.slice(3), [b[0] + 0.35, b[1] - 0.12]]
  for (const run of [l, r]) verge(k, run, out, timber, 0.3, 0.07)
  k.box((line[2][0] + line[3][0]) / 2, line[2][1] - 0.05, out - 0.06, line[3][0] - line[2][0] + 0.3, 0.13, 0.16, '#26282a') // prettier-ignore
}

function front(k: Kit, s: Site, y: number, { w, beam, eaves }: { w: number; beam: number; eaves: number }) {
  const [l, r] = [3.62, 8.78],
    boardCoat = coat('board:' + board1),
    way: Vec2 = [4.32, 8.08]
  side(
    k,
    s,
    [0, 0],
    [w, 0],
    {
      tops: eaves,
      bands: [
        [beam, brick],
        [99, boardCoat],
      ],
      items: [
        pane(1.82, 1.9, y + 0.98, y + 2.66, 3, y + 1.98),
        pane(10.18, 1.6, y + 0.98, y + 2.66, 3, y + 1.98),
        pane(1.86, 1.85, y + 4.2, y + 5.3, 3),
        pane(10.2, 1.55, y + 4.2, y + 5.3, 3),
        {
          from: way[0],
          to: way[1],
          top: y + 2.36,
          deep: 0.42,
          lining: '#2b2d30',
          paint: (kit, o) => entrance(kit, o),
        },
      ],
    },
    () => {
      for (const t of [0, 1]) {
        const [a, b] = t ? [r, w] : [0, l]
        const p: Vec2 = t ? [9.42, 10.98] : [0.93, 2.79]
        boards(k, a + 0.03, p[0] - 0.06, beam + 0.12, eaves - 0.08)
        boards(k, p[1] + 0.06, b - 0.03, beam + 0.12, eaves - 0.08)
        boards(k, p[0], p[1], beam + 0.12, y + 4.06, 3, [beam + 0.35, y + 3.82])
        k.box((a + b) / 2, beam + 0.03, 0.05, b - a, 0.17, 0.12, timber)
      }
      // Piers of the doorway and the vents over them.
      for (const x of [3.96, 8.44]) {
        k.at(x, 0, 0.12, 0, () => {
          panel(k, -0.36, 0.36, s.grade(x, 0.4) - 0.2, y + 2.7, 0, brick)
          for (const t of [-1, 1]) k.at(t * 0.36, 0, t < 0 ? -0.12 : 0, (t * Math.PI) / 2, () => panel(k, 0, 0.12, s.grade(x, 0.4) - 0.2, y + 2.7, 0, brick)) // prettier-ignore
        })
        k.box(x, y + 2.71, 0.06, 0.78, 0.06, 0.16, stone)
        for (const [d, at] of [[0.25, x > 6 ? x - 0.1 : x + 0.1]]) k.box(at, y + 2.3, 0.16, 0.13, d, 0.1, '#1d1f21')
        k.box(x > 6 ? 8.3 : 4.02, y + 1.55, 0.135, 0.32, 0.44, 0.04, '#e6e4dc')
        k.box(x > 6 ? 8.3 : 4.02, y + 1.55, 0.157, 0.26, 0.37, 0.006, '#cfccc1')
      }
      k.sign((way[0] + way[1]) / 2, y + 2.55, 0.17, 3.5, 0.36, 'ARCHITECT', '#24272b', '#f6f2e6', 0, { font: 'Georgia', height: 0.78, border: false, weight: 700, tracking: 0.17 }) // prettier-ignore
      k.box((way[0] + way[1]) / 2, y + 2.55, 0.08, 3.62, 0.42, 0.16, '#24272b')
      // Middle of the first floor: herringbone between timbers, and the boxed window.
      const [a, b] = [l, r],
        m = (a + b) / 2,
        rail = y + 4.12,
        [ol, or] = [m - 1.12, m + 1.12]
      for (const [p, q] of [[a, ol], [or, b]] as Vec2[]) herringbone(k, p, q, beam + 0.12, eaves - 0.05)
      herringbone(k, ol, or, beam + 0.12, y + 4.12)
      k.box(m, beam + 0.03, 0.06, b - a + 0.1, 0.2, 0.14, timber)
      k.box(m, eaves - 0.02, 0.06, b - a, 0.16, 0.14, timber)
      for (const x of [a + 0.08, a + 0.72, ol - 0.02, or + 0.02, b - 0.72, b - 0.08]) post(k, x, beam + 0.12, eaves - 0.08)
      for (const [p, q] of [[a, ol], [or, b]]) k.box((p + q) / 2, rail, 0.05, q - p, 0.14, 0.085, timber)
      for (let i = 1; i < 4; i++) post(k, ol + (i * (or - ol)) / 4, beam + 0.12, y + 4.0, 0.12)
      for (const t of [-1, 1]) {
        // Curved braces as three short straight pieces.
        const from = t < 0 ? a + 0.2 : b - 0.2
        for (let i = 0; i < 5; i++) {
          const u = i / 5,
            v = (i + 1) / 5
          const p: Vec2 = [from - t * 1.12 * u ** 1.35, eaves - 0.15 - (eaves - beam - 0.4) * u],
            q: Vec2 = [from - t * 1.12 * v ** 1.35, eaves - 0.15 - (eaves - beam - 0.4) * v]
          k.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0.055, 0.14, Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.05, 0.085, timber, 0, 0, Math.atan2(p[0] - q[0], q[1] - p[1]) + Math.PI) // prettier-ignore
        }
      }
      box(k, m, y + 4.14, y + 5.48)
      sign(k, m, y)
      for (const x of [0.2, w - 0.22]) downpipe(k, x, s.grade(x, 0.4), eaves - 0.1, 0.09, '#1f2123')
    }
  )
}
/** Boxed casements with four leaded lights. */
function box(k: Kit, m: number, low: number, top: number) {
  const w = 2.2,
    out = 0.34
  k.box(m, low - 0.06, out / 2 + 0.03, w + 0.12, 0.12, out + 0.1, black)
  k.box(m, top + 0.05, out / 2, w + 0.06, 0.12, out + 0.04, timber)
  for (const t of [-1, 1]) {
    k.box(m + t * (w / 2 - 0.05), (low + top) / 2, out / 2, 0.1, top - low, out, timber)
    k.box(m + t * 0.62, low - 0.22, 0.12, 0.09, 0.34, 0.12, black, 0.4)
  }
  const o: Opening = { x: m, w: w - 0.16, low: low + 0.02, top: top - 0.02, deep: -out + 0.05 }
  lights(k, o, { frame: '#e2e6e3', parts: 4, glass: 'glass:#39434d' })
  leads(k, o, 4, low)
}
/** Arm with the round board of the pub over the middle of the front. */
function sign(k: Kit, x: number, y: number) {
  k.box(x, y + 4.0, 0.98, 0.07, 0.1, 1.55, black)
  k.rod(x, y + 3.35, 0.1, x, y + 3.95, 0.72, 0.03, black, 6)
  for (const z of [1.05, 1.5]) k.rod(x, y + 3.76, z, x, y + 3.96, z, 0.012, black, 5)
  k.cyl(x, y + 3.36, 1.28, 0.42, 0.42, 0.05, '#17181a', 24, 0, 0, Math.PI / 2)
  round(k, x, y + 3.36, 1.28)
}
function hanging(k: Kit, x: number, y: number, out: number, d: number) {
  k.box(x, y + 0.42, out / 2, 0.05, 0.06, out, black)
  for (const z of [out - 0.12, out - d + 0.12]) k.rod(x, y + 0.3, z, x, y + 0.42, z, 0.01, black, 4)
  k.cyl(x, y - 0.02, out - d / 2, d / 2, d / 2, 0.05, '#17181a', 22, 0, 0, Math.PI / 2)
  round(k, x, y - 0.02, out - d / 2, d * 0.9)
}
const round = (k: Kit, x: number, y: number, z: number, d = 0.76) =>
  board(
    k,
    x,
    y,
    z,
    d,
    d,
    (c, w, h) => {
      c.clearRect(0, 0, w, h)
      compass(c, w / 2, h / 2, h * 0.78, '#f2f1ec')
    },
    { yaw: Math.PI / 2, sides: 2, clear: true }
  )

/** Double doors between two side windows, set back over a tiled step. */
function entrance(k: Kit, o: Opening) {
  const z = -o.deep,
    navy = '#27303c',
    { low, top } = o,
    h = top - low
  k.box(o.x, low + 0.06, z / 2 + 0.06, o.w, 0.12, -z + 0.18, '#7c3f31')
  k.box(o.x, low + h / 2, z - 0.04, o.w, h, 0.06, navy)
  const [dl, dr] = [o.x - 0.82, o.x + 0.82]
  for (const [a, b] of [[o.x - o.w / 2 + 0.06, dl - 0.1], [dr + 0.1, o.x + o.w / 2 - 0.06]]) {
    k.box((a + b) / 2, low + 0.42, z + 0.01, b - a, 0.6, 0.05, '#6d5747')
    sheet(k, a, b, low + 0.78, top - 0.06, z + 0.004, 'glass:#3c3a36')
    for (let i = 0; i <= 3; i++) k.box(a + ((b - a) * i) / 3, (low + 0.78 + top - 0.06) / 2, z + 0.02, 0.035, h - 0.84, 0.03, navy)
    for (const v of [0.78, 1.3, 1.82]) k.box((a + b) / 2, low + v, z + 0.022, b - a, 0.035, 0.03, navy)
  }
  for (const [a, b] of [[dl, o.x - 0.01], [o.x + 0.01, dr]]) {
    const m = (a + b) / 2,
      n = b - a - 0.05
    k.box(m, low + 0.12 + 1.0, z + 0.03, n, 2.0, 0.05, dim(navy, 0.95))
    for (const t of [-1, 1])
      for (const v of [1.05, 1.42, 1.79]) {
        const u = m + (t * n) / 4.6
        sheet(k, u - 0.15, u + 0.15, low + v, low + v + 0.31, z + 0.058, 'glass:#4a443b')
      }
    k.box(m, low + 0.62, z + 0.056, n - 0.18, 0.62, 0.01, dim(navy, 1.2))
    k.box(a < o.x - 0.1 ? b - 0.09 : a + 0.09, low + 1.1, z + 0.08, 0.03, 0.26, 0.05, '#b7b5ad')
  }
  // Slates with the menu in chalk. Their words are not legible in the photographs.
  for (const x of [o.x - o.w / 2 + 0.42, o.x + o.w / 2 - 0.42]) {
    k.box(x, low + 0.72, z + 0.2, 0.5, 1.2, 0.03, '#1d1f22', -0.08)
    for (let i = 0; i < 5; i++) k.box(x, low + 0.36 + i * 0.17, z + 0.2 + 0.018 - (i - 2) * 0.0135, 0.2 + ((i * 3) % 4) * 0.045, 0.022, 0.012, '#cfd0cb') // prettier-ignore
  }
  k.box(o.x, low - 0.02, 0.34, 1.5, 0.1, 0.42, '#8d867a')
}

function roofs(k: Kit, s: Site, w: number, { eaves, knee, ridge, hip, cut }: Record<'eaves' | 'knee' | 'ridge' | 'hip' | 'cut', number>) {
  const lay = roofOf(k, s, tiles, eaves),
    o = 0.32,
    [l, r] = [-0.34, w + 0.12],
    // The ridge ends where the half hips meet it.
    e0 = 1.75,
    e1 = w - 1.65,
    low = eaves - 0.13
  const rows: [number, number][] = [
    [o, low],
    [-0.75, knee],
    [-cut, hip],
    [mid, ridge],
  ]
  for (const back of [false, true]) {
    const z = (v: number) => (back ? -deep - v : v)
    for (let i = 0; i < 2; i++) {
      const [[a, p], [b, q]] = [rows[i], rows[i + 1]]
      lay([l, p, z(a)], [r, p, z(a)], [r, q, z(b)], [l, q, z(b)])
    }
    lay([l, hip, z(-cut)], [r, hip, z(-cut)], [e1, ridge, mid], [e0, ridge, mid])
  }
  lay([l, hip, -cut], [l, hip, -deep + cut], [e0, ridge, mid])
  lay([r, hip, -cut], [r, hip, -deep + cut], [e1, ridge, mid])
  k.rod(e0, ridge + 0.04, mid, e1, ridge + 0.04, mid, 0.1, '#5d4a3e', 7)
  // Bonnet tiles on the four short hips.
  for (const [x, z] of [[l, -cut], [l, -deep + cut], [r, -cut], [r, -deep + cut]]) {
    const top = x < 0 ? e0 : e1
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) / 8
      k.box(x + (top - x) * t, hip + (ridge - hip) * t + 0.05, z + (mid - z) * t, 0.24, 0.07, 0.24, '#6a5042', 0, 0.78)
    }
  }
  for (const [a, b] of [[l, 3.05], [9.3, r]]) k.box((a + b) / 2, low + 0.02, o + 0.05, b - a, 0.11, 0.12, '#1f2123')
  k.box(w / 2, low + 0.02, -deep - o - 0.05, w, 0.11, 0.12, '#1f2123')
  // Cross gable over the middle, with flared boards.
  const m = 6.2,
    face = 0.42,
    half = 3.0,
    peak = ridge - 0.25,
    foot = eaves - 0.12,
    bend: Vec2 = [2.2, eaves + 0.62]
  const line: Vec2[] = [
    [m - half, foot],
    [m - bend[0], bend[1]],
    [m, peak],
    [m + bend[0], bend[1]],
    [m + half, foot],
  ]
  // The tiles run back until the main slope covers them.
  const reach = (h: number) => (h < knee ? 0.4 : -0.75 + ((h - knee) * (mid + 0.75)) / (ridge - knee)) - 0.12
  for (const [i, j] of [[0, 1], [1, 2], [4, 3], [3, 2]]) {
    const [p, q] = [line[i], line[j]]
    lay([p[0], p[1], face + 0.14], [q[0], q[1], face + 0.14], [q[0], q[1], reach(q[1])], [p[0], p[1], reach(p[1]) - 0.3])
  }
  k.rod(m, peak + 0.05, face + 0.16, m, peak + 0.05, reach(peak), 0.1, '#7a4c3b', 7)
  const fill = coat('board:' + board1).tint
  k.at(0, 0, face - 0.12, 0, () => {
    const inner = line.map(([x, v]): Vec2 => [x, v - 0.02])
    const base = eaves + 0.05
    for (const [a, b] of [[1, 2], [2, 3]]) k.tri([inner[a][0], base, 0], [inner[b][0], base, 0], [inner[a === 1 ? 2 : 2][0], inner[2][1], 0], fill) // prettier-ignore
    k.tri([inner[1][0], base, 0], [inner[2][0], inner[2][1], 0], [inner[1][0], inner[1][1], 0], fill)
    k.tri([inner[3][0], base, 0], [inner[3][0], inner[3][1], 0], [inner[2][0], inner[2][1], 0], fill)
    for (const t of [-1, 1]) k.tri([m + t * bend[0], base, 0], [m + t * half * 0.93, base, 0], [m + t * bend[0], bend[1], 0], fill) // prettier-ignore
    // Tracery of the gable: posts, a rail and two sweeping ribs.
    const rib = dim(board1, 0.88),
      top = (x: number) => bend[1] + ((peak - bend[1]) * (bend[0] - Math.abs(x - m))) / bend[0]
    for (const d of [-1.35, -0.68, 0, 0.68, 1.35]) k.box(m + d, (base + top(m + d)) / 2 - 0.06, 0.02, 0.07, top(m + d) - base - 0.12, 0.04, rib) // prettier-ignore
    k.box(m, base + 1.45, 0.022, 2.0, 0.07, 0.04, rib)
    for (const t of [-1, 1])
      for (let i = 0; i < 6; i++) {
        const [a, b] = [i / 6, (i + 1) / 6].map((u): Vec2 => [m + t * (0.08 + 1.35 * u ** 1.6), base + 1.4 - 1.2 * Math.sin((u * Math.PI) / 2)]) // prettier-ignore
        k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.026, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.03, 0.06, 0.04, rib, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])) // prettier-ignore
      }
    k.box(m, base - 0.08, 0.03, 2 * half - 0.5, 0.2, 0.14, timber)
    k.box(m, base - 0.22, -0.13, 2 * half - 0.6, 0.06, 0.4, dim(timber, 0.7))
  })
  verge(k, line.map(([x, v]): Vec2 => [x, v - 0.02]), face + 0.1, timber, 0.32, 0.08)
  verge(k, line.map(([x, v]): Vec2 => [x, v + 0.07]), face + 0.09, '#7d4b38', 0.07, 0.16)
  for (const x of [m - 2.75, m - 1.75, m + 1.75, m + 2.75]) k.cyl(x, eaves - 0.24, 0.5, 0.05, 0.07, 0.15, black, 8, 0.4)
}

/** Projection for the stair at the back, under a gable of its own. */
function stair(k: Kit, s: Site, y: number) {
  const [l, r, b] = [4.9, 8.1, -11.35],
    e = y + 5.9,
    t = y + 7.6,
    m = (l + r) / 2
  side(k, s, [r, -deep], [r, b], { tops: e, bands: all })
  side(k, s, [l, b], [l, -deep], { tops: e, bands: all })
  side(k, s, [r, b], [l, b], { tops: [[0, e], [(r - l) / 2, t], [r - l, e]], bands: all, items: [pane(1.6, 1.2, y + 4.0, y + 5.6, 2)] }) // prettier-ignore
  const lay = roofOf(k, s, tiles, e)
  for (const x of [l - 0.2, r + 0.2]) lay([x, e - 0.1, b - 0.2], [m, t + 0.02, b - 0.2], [m, t + 0.02, -6.4], [x, e - 0.1, -8.4])
}
/** Low flat ranges behind the house. */
function low(k: Kit, s: Site, y: number) {
  const [p0, p1, p2, p3, p4, , , p7, p8, p9, p10, p11] = s.ring
  const bands: [number, Coat][] = [[99, flatBrick]]
  const [A, B] = [y + 3.55, y + 3.05]
  const run = (a: Vec2, b: Vec2, top: number, items: Item[] = []) => side(k, s, a, b, { tops: top, bands, items })
  run(p4, [0, -deep], A, [
    pane(1.3, 1.05, y + 0.85, y + 2.3, 2, y + 1.75),
    { from: 2.65, to: 3.6, top: y + 2.1, deep: 0.12, paint: (kit, o) => door(kit, { ...o, low: o.low + 0.012 }, { paint: '#2b2f33', frame: '#8b979d', over: 0.35, kind: 'boards' }) }, // prettier-ignore
    pane(5.0, 1.05, y + 0.85, y + 2.3, 2, y + 1.75),
  ])
  const back: Vec2 = [p8[0], -deep]
  run(back, p9, A, [pane(3.2, 1.0, y + 1.0, y + 2.2, 2)])
  run(p9, p4, A, [pane(1.3, 1.0, y + 1.0, y + 2.2, 2)])
  flatRoof(k, [p4, [0, -deep], back, p9], A, '#6f675e')
  // The front part of the flat roof is hidden by the house, so only its three outer edges get a parapet.
  run(p2, p3, B)
  run(p1, p2, B, [pane(1.6, 0.9, y + 1.2, y + 2.1, 2)])
  run(p10, p11, B, [pane(2.2, 0.9, y + 1.1, y + 2.1, 2)])
  run(p0, p1, B)
  run(p11, p0, B, [
    { from: 1.1, to: 2.1, top: y + 2.0, deep: 0.12, paint: (kit, o) => door(kit, { ...o, low: o.low + 0.012 }, { paint: '#4d5a55', frame: '#8b979d', kind: 'boards' }) }, // prettier-ignore
  ])
  flatRoof(k, [p2, p3, p10, [p10[0], p1[1]]], B, '#6f675e')
  flatRoof(k, [p0, p1, [p10[0], p1[1]], p11], B, '#6f675e')
  // Strip of roof between the low range and the corner of the house.
  k.box((p8[0] + p7[0]) / 2, y + 2.6, -deep - 0.02, p7[0] - p8[0], 0.05, 0.05, '#4a4c4d')
  k.box(3.3, A + 0.16, -11.9, 0.95, 0.5, 0.95, '#b6b8b6')
  k.cyl(6.2, A + 0.3, -13.6, 0.16, 0.16, 0.8, '#a9abaa', 10)
}

/** Stack with moulded base and a row of eight-sided flues under one cap. */
function shafts(k: Kit, x: number, z: number, low: number, top: number, long: number) {
  stack(k, { x, z, wide: 0.86, long, low, top: low + 1.35, pots: 0, brick })
  const n = long > 1.6 ? 3 : 2,
    from = low + 1.35
  for (let i = 0; i < n; i++) {
    const d = (i - (n - 1) / 2) * 0.54
    k.cyl(x, (from + top) / 2, z + d, 0.29, 0.29, top - from - 0.3, brick.tint, 8)
    for (const [h, r] of [[0.08, 0.34], [top - from - 0.5, 0.33], [top - from - 0.36, 0.37], [top - from - 0.2, 0.41]]) k.cyl(x, from + h, z + d, r, r, 0.15, i % 2 ? '#7d4334' : '#824637', 8) // prettier-ignore
    k.cyl(x, top + 0.03, z + d, 0.12, 0.14, 0.2, '#5b3a2e', 8)
  }
}

/** The tables on the pavement before the front. */
export function pubTables(k: Kit) {
  const oak = 'matte:#a3764a'
  const table = () => {
    for (const z of [-0.24, -0.08, 0.08, 0.24]) k.box(z, 0.74, 0, 0.145, 0.04, 1.4, oak)
    for (const s of [-1, 1]) {
      for (const z of [0.6, 0.72]) k.box(s * z, 0.44, 0, 0.115, 0.04, 1.4, oak)
      k.box(0, 0.37, s * 0.48, 1.45, 0.09, 0.05, oak)
      k.box(0, 0.68, s * 0.48, 0.66, 0.08, 0.05, oak)
      for (const t of [-1, 1]) k.box(t * 0.36, 0.36, s * 0.48, 0.09, 0.82, 0.05, oak, 0, 0, t * 0.42)
    }
  }
  return (at: (x: number, z: number) => Vec2, yaw: number) =>
    terrain(k, () => {
      for (const { x, z } of tables) {
        const [u, v] = at(x, z)
        k.at(u, 0, v, yaw, table)
      }
    })
}
