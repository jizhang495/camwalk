import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { archBricks, ground, type Item } from './catharineParts'
import { board, lights, room, sash, sill } from './gwydirParts'
import { dim, sheet, type Coat } from './homeFinish'

// Windows, doorcases, shop boards and lettering for The Empress and for the shops at the
// corner of Thoday Street and Mill Road.

export const white = '#eeece5'
type Pane = { glass?: string; lights?: number; rows?: number; frame?: string; blind?: number }
/** Sash with a painted sill in a plain opening. */
export const sashAt = (
  at: number,
  w: number,
  low: number,
  top: number,
  { tint = white, deep = 0.12, lining, ...pane }: Pane & { tint?: string; deep?: number; lining?: string } = {}
): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep,
  lining,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1, ...pane })
    sill(k, o, tint, 0.07, 0.1, 0.08)
  },
})
/** Two sashes side by side with a post between them. */
export const pair = (at: number, w: number, low: number, top: number, tint = white): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.12,
  paint: (k, o) => {
    const half = (w - 0.1) / 2
    for (const s of [-1, 1])
      sash(k, { ...o, x: at + (s * (half + 0.1)) / 2, w: half }, { frame: white, lights: 1 })
    k.box(at, (low + top) / 2, -0.07, 0.12, top - low, 0.11, white)
    sill(k, o, tint, 0.06, 0.09, 0.08)
  },
})
/** Sash under a flat arch of red bricks, with a sill of the same. */
export const arched = (at: number, w: number, low: number, top: number, red: Coat, rise = 0.16): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.11,
  arch: rise,
  paint: (k, o) => {
    sash(k, o, { frame: '#e4e1d8', lights: 1 })
    archBricks(k, o, rise, red, 0.23, '#7c4a40')
    k.box(at, low - 0.05, 0, w + 0.14, 0.1, 0.2, '#5b352f')
  },
})
/** Two hinged lights in a plain opening. */
export const casement = (at: number, w: number, low: number, top: number, sillTint = '#b9b3a4'): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.1,
  paint: (k, o) => {
    lights(k, o, { frame: '#e9e8e4', parts: w > 1 ? 2 : 1, transom: w > 1 ? top - 0.36 : undefined })
    sill(k, o, sillTint, 0.05, 0.07, 0.06)
  },
})

/** Post with a foot and a cap beside a door. */
function pilaster(k: Kit, x: number, low: number, top: number, wide: number, paint: string, out = 0.1) {
  k.box(x, (low + top) / 2, out / 2, wide, top - low, out, paint)
  k.box(x, low + 0.13, out / 2 + 0.012, wide + 0.05, 0.26, out + 0.024, dim(paint, 0.95))
  k.box(x, top - 0.06, out / 2 + 0.015, wide + 0.06, 0.12, out + 0.03, paint)
}
/** White case round one door or more. `posts` are their centres, `at` the middle of the hood. */
export function doorcase(
  k: Kit,
  {
    at,
    posts,
    low,
    top,
    wide,
    post = 0.2,
    head = 0.2,
    out = 0.28,
    pediment,
    paint = white,
  }: {
    at: number
    posts: number[]
    low: number
    top: number
    wide: number
    post?: number
    head?: number
    out?: number
    pediment?: string
    paint?: string
  }
) {
  for (const x of posts) pilaster(k, x, low, top, post, paint)
  k.box(at, top + head / 2, 0.06, wide - 0.22, head, 0.12, paint)
  k.box(at, top + head + 0.03, out / 2 - 0.02, wide - 0.1, 0.06, out - 0.04, dim(paint, 0.95))
  k.box(at, top + head + 0.095, out / 2, wide, 0.07, out, paint)
  const y = top + head + 0.13
  if (!pediment) {
    k.box(at, y + 0.012, out / 2 - 0.01, wide + 0.02, 0.025, out, '#7c8288')
    return
  }
  const half = wide / 2,
    rise = half * 0.42
  k.tri([at - half + 0.05, y, 0.05], [at + half - 0.05, y, 0.05], [at, y + rise, 0.05], pediment)
  for (const s of [-1, 1]) {
    const turn = -s * Math.atan2(rise, half),
      long = Math.hypot(half, rise)
    k.box(at + (s * half) / 2, y + rise / 2 + 0.03, out / 2, long + 0.05, 0.08, out, paint, 0, 0, turn)
    k.box(
      at + (s * half) / 2,
      y + rise / 2 + 0.082,
      out / 2,
      long + 0.1,
      0.03,
      out + 0.05,
      '#62676c',
      0,
      0,
      turn
    )
  }
}

export const serif = '"Playfair Display", Georgia, "Times New Roman", serif'
/** Letters fixed to a wall, without a board behind them. */
export function letters(
  k: Kit,
  text: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  tint: string,
  { font = `700 1em ${serif}`, scale = 300 }: { font?: string; scale?: number } = {}
) {
  board(
    k,
    x,
    y,
    z,
    w,
    h,
    (c, W, H) => {
      c.fillStyle = tint
      c.font = font.replace('1em', H * 0.98 + 'px')
      c.fillText(text, W / 2, H * 0.54, W * 0.98)
    },
    { scale, clear: true }
  )
}
/** Painted board with a rounded top and lines of lettering. */
export function listBoard(k: Kit, x: number, low: number, w: number, h: number, lines: string[], z = 0.03) {
  const green = '#12402c',
    gold = '#e6dfbf'
  k.box(x, low + (h - w * 0.2) / 2, z / 2, w, h - w * 0.2, z, green)
  board(
    k,
    x,
    low + h / 2,
    z + 0.006,
    w,
    h,
    (c, W, H) => {
      const arch = W * 0.2
      c.beginPath()
      c.moveTo(0, H)
      c.lineTo(0, arch)
      c.lineTo(W * 0.1, arch)
      c.quadraticCurveTo(W * 0.5, -arch, W * 0.9, arch)
      c.lineTo(W, arch)
      c.lineTo(W, H)
      c.closePath()
      c.fillStyle = green
      c.fill()
      c.fillStyle = gold
      const step = (H - arch) / (lines.length + 0.6)
      lines.forEach((t, i) => {
        const big = i < 2
        c.font = `${big ? 700 : 600} ${Math.min(step * (big ? 0.82 : 0.6), W * (big ? 0.17 : 0.115))}px ${serif}`
        c.fillText(t, W / 2, arch + step * (i + 0.55), W * 0.9)
      })
    },
    { scale: 340, clear: true }
  )
}
/** Lamp on a long thin arm over a sign. It reaches out and `aside`. */
export function armLamp(k: Kit, x: number, y: number, aside: number, out = 0.55) {
  const iron = '#1b1c1e'
  k.box(x, y, 0.015, 0.09, 0.12, 0.03, iron)
  k.rod(x, y, 0.02, x + aside, y + 0.03, out, 0.013, iron, 5)
  k.rod(x + aside, y + 0.03, out, x + aside, y - 0.1, out, 0.01, iron, 4)
  k.box(x + aside, y - 0.15, out - 0.03, 0.12, 0.11, 0.1, iron, 0.6)
  k.box(x + aside, y - 0.18, out - 0.09, 0.09, 0.07, 0.02, '#d9d6c8', 0.6)
}

/** Depth of a gap for a shop front, whose edges the front itself covers. */
const thin = 0.001
/** A wall without the edges of its gaps, which would show as hairlines at a corner of the building. */
export function edgeless(k: Kit, wall: () => void) {
  const tri = k.tri
  k.tri = (a, b, c, ...finish) => {
    if (![a, b, c].some((p) => p[2] === -thin)) tri.call(k, a, b, c, ...finish)
  }
  wall()
  k.tri = tri
}
/** Opening in a wall that a shop front fills, from the foot of the wall up to its board. */
export const shopGap = (from: number, to: number, foot: number, top: number): Item => ({
  from,
  to,
  low: foot,
  top,
  deep: thin,
  paint: () => {},
})
/** Dark posters behind the glass of a shop, without their text. */
export function posters(k: Kit, at: [x: number, low: number, w: number, h: number][], z = -0.1) {
  for (const [x, low, w, h] of at) {
    k.box(x, low + h / 2, z, w, h, 0.012, '#1b1d20')
    for (const [i, t] of [0.78, 0.6, 0.44, 0.3].entries())
      sheet(
        k,
        x - w * 0.3,
        x + w * 0.3,
        low + h * t,
        low + h * t + 0.035,
        z + 0.008,
        i % 2 ? '#c9b34a' : '#c8cacb'
      )
  }
}

/** Board and cornice over a shop from X to Y, as deep as those of the shop fronts beside them. */
export function shopBoard(
  k: Kit,
  [l, r]: Vec2,
  top: number,
  high: number,
  { fascia, paint, shade, wrap }: { fascia: string; paint: string; shade: string; wrap?: boolean }
) {
  // Round the corner every course runs on by as much as it stands out.
  const run = (y: number, h: number, z: number, d: number, tint: string) => {
    const a = l - (wrap ? z + d / 2 : 0)
    k.box((a + r) / 2, y, z, r - a, h, d, tint)
  }
  run(top + high / 2, high, 0.03, 0.18, fascia)
  run(top + 0.02, 0.05, 0.05, 0.2, shade)
  run(top + high + 0.04, 0.09, 0.08, 0.32, paint)
  run(top + high + 0.11, 0.05, 0.055, 0.36, paint)
  run(top + high + 0.145, 0.02, 0.05, 0.34, '#8b9093')
}
/** Cards hung in rows behind the glass of a shop window. */
export function cards(k: Kit, [l, r]: Vec2, [low, top]: Vec2, columns: number, rows: number, z = -0.12) {
  const [w, h] = [(r - l) / columns, (top - low) / rows]
  const tints = ['#dfe3e2', '#d5dcdf', '#e6e4dc', '#cfd9dc']
  for (let i = 0; i < columns; i++)
    for (let j = 0; j < rows; j++) {
      const [x, y] = [l + (i + 0.5) * w, low + (j + 0.5) * h],
        n = i * 3 + j
      k.box(x, y, z, w * 0.72, h * 0.78, 0.012, tints[n % 4])
      sheet(
        k,
        x - w * 0.29,
        x + w * 0.29,
        y - h * 0.02,
        y + h * 0.29,
        z + 0.008,
        ['#7f9cab', '#93a37f', '#a98d74'][n % 3]
      )
      sheet(k, x - w * 0.29, x + w * 0.29, y - h * 0.28, y - h * 0.2, z + 0.008, '#2f6d95')
    }
}
/** Shop door with one large pane over two panels, at the back of its opening. */
export function shopLeaf(k: Kit, x: number, low: number, w: number, h: number, z: number, paint: string) {
  const dark = dim(paint, 0.72)
  k.box(x, low + h / 2, z, w, h, 0.05, paint)
  const l = x - w / 2 + 0.11,
    r = x + w / 2 - 0.11
  sheet(k, l - 0.02, r + 0.02, low + h * 0.44 - 0.02, low + h - 0.09, z + 0.0265, dark)
  sheet(k, l, r, low + h * 0.44, low + h - 0.11, z + 0.029, room(x + 2))
  for (const s of [0, 1]) {
    const [a, b] = [l + (s * (r - l)) / 2 + s * 0.03, l + ((s + 1) * (r - l)) / 2 - (1 - s) * 0.03]
    sheet(k, a, b, low + 0.14, low + h * 0.34, z + 0.0265, dark)
    sheet(k, a + 0.015, b - 0.01, low + 0.15, low + h * 0.34 - 0.015, z + 0.029, paint)
  }
  k.box(x, low + h * 0.39, z + 0.03, 0.26, 0.05, 0.015, '#a9a9a2')
  k.box(l - 0.05, low + h * 0.47, z + 0.045, 0.025, 0.2, 0.04, '#a9a9a2')
}

/** Slab paving from the walls to under the public pavement. The fronts turn a little from house to house. */
export function slabs(k: Kit, width: number, out: number, from = -0.3) {
  const [to, finish] = [width + 0.3, 'pavement:#bfbab0']
  ground(k, 0.012, finish, [from, 0], [to, 0], [to, out], [from, out])
  if (k.scope === 'building') return
  // The edge falls to the pavement where that comes down to the road.
  terrain(k, () => {
    const [low, end] = [-0.04, out + 0.4]
    k.tri([from, 0.012, out], [to, low, end], [to, 0.012, out], finish)
    k.tri([from, 0.012, out], [from, low, end], [to, low, end], finish)
  })
}
