import { panel } from '../wallPanel'
import type { Kit } from '../kit'

type Point = [number, number, number]

// Small upright stock on a solid shelf. Leave the hidden base open and
// cap the top with a fan from its rim, avoiding a central vertex.
export function cup(
  k: Kit,
  x: number,
  y: number,
  z: number,
  top: number,
  bottom: number,
  h: number,
  tint: string,
  sides = 5
) {
  const rim: Point = [x + top, y + h / 2, z]
  let a: Point = [x + bottom, y - h / 2, z],
    b = rim
  for (let i = 1; i <= sides; i++) {
    const angle = (-i * 2 * Math.PI) / sides
    const c = Math.cos(angle),
      s = Math.sin(angle)
    const u: Point = [x + c * bottom, y - h / 2, z + s * bottom]
    const v: Point = [x + c * top, y + h / 2, z + s * top]
    if (bottom) k.tri(a, u, v, tint)
    if (top) k.tri(a, v, b, tint)
    if (top && i > 1 && i < sides) k.tri(rim, b, v, tint)
    a = u
    b = v
  }
}

// An octahedron for small rounded objects seen through a shop window.
export function bead(
  k: Kit,
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
  rz: number,
  tint: string
) {
  const top: Point = [x, y + ry, z],
    foot: Point = [x, y - ry, z]
  const ring: Point[] = [
    [x + rx, y, z],
    [x, y, z - rz],
    [x - rx, y, z],
    [x, y, z + rz],
  ]
  for (const [i, a] of ring.entries()) {
    const b = ring[(i + 1) % 4]
    k.tri(a, b, top, tint)
    k.tri(b, a, foot, tint)
  }
}

// Flat circular graphics on menus, fascia boards and the ends of rolls.
export function disc(k: Kit, x: number, y: number, z: number, r: number, tint: string, sides = 8) {
  const start: Point = [x + r, y, z]
  const rim = (i: number): Point => {
    const a = (i * 2 * Math.PI) / sides
    return [x + r * Math.cos(a), y + r * Math.sin(a), z]
  }
  for (let i = 1; i < sides - 1; i++) k.tri(start, rim(i), rim(i + 1), tint)
}

// Paired upholstered dining chairs on box bases. Keep the table height
// and spacing of displayJoinery so plates and pendants line up.
export function bistro(k: Kit, wood: string, seat: string) {
  const leg = '#332c29'
  cup(k, 0, 0.021, 0, 0.178, 0.218, 0.042, leg)
  k.box(0, 0.374, 0, 0.064, 0.668, 0.064, leg)
  cup(k, 0, 0.729, 0, 0.348, 0.348, 0.042, wood, 8)
  for (const s of [-1, 1]) {
    k.box(s * 0.588, 0.242, 0, 0.401, 0.484, 0.395, seat)
    k.box(s * 0.79, 0.647, 0, 0.048, 0.394, 0.403, seat, 0, 0, -s * 0.104)
  }
  cup(k, 0.114, 0.795, 0.094, 0.047, 0.031, 0.09, '#fffbec')
}

// Short shelves seen at the back of a shop. Each course of goods has
// one solid core, with individually coloured packs facing the window.
export function shelves(k: Kit, w: number, wood: string, stock: readonly string[], rows = 4) {
  k.box(0, 1.05, -0.158, w, 2.1, 0.024, wood)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.015), 1.05, 0.012, 0.03, 2.1, 0.316, wood)
  const rise = 1.956 / rows
  const count = Math.max(1, Math.min(8, Math.round(w / 0.36)))
  const pitch = (w - 0.06) / count
  for (let row = 0; row <= rows; row++) {
    const y = 0.104 + row * rise
    k.box(0, y + 0.02, 0.012, w - 0.06, 0.04, 0.316, wood)
    if (!stock.length || row === rows) continue
    const h = (rise - 0.04) * (row % 2 ? 0.76 : 0.86)
    k.box(0, y + 0.04 + h / 2, 0.02, w - 0.062, h, 0.212, '#4c3931')
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5 - count / 2) * pitch
      panel(k, x, y + 0.04 + h / 2, 0.13, pitch * 0.96, h, stock[(row + i) % stock.length])
      panel(k, x, y + 0.04 + h * 0.64, 0.135, pitch * 0.57, h * 0.19, '#e7dac0')
    }
  }
}
