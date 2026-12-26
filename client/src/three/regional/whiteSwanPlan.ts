import type { Vec2 } from '../../geo'

// The adjoining yard wall on Kingston Street shares the pub's paint.
export const swanPaint = {
  cream: 'paintedStock:#f0eee6',
  teal: 'paintedStock:#29494a',
  board: '#18393a',
  trim: '#173130',
}

// July 2023, the White Swan at 107–109 Mill Road.
// https://camra.org.uk/pubs/white-swan-cambridge-131322
// The double doors stand across the corner with a rounded brick cheek
// either side. Estimate the turn from Kingston Street's first sash and
// the width of the doors. Keep the surveyed walls beyond the returns.
function towards(a: Vec2, b: Vec2, d: number): Vec2 {
  const u = b[0] - a[0],
    v = b[1] - a[1],
    scale = d / Math.hypot(u, v)
  return [a[0] + scale * u, a[1] + scale * v]
}

function cheek(a: Vec2, corner: Vec2, b: Vec2) {
  const at = (t: number): Vec2 => {
    const s = 1 - t
    return [
      s * s * a[0] + 2 * s * t * corner[0] + t * t * b[0],
      s * s * a[1] + 2 * s * t * corner[1] + t * t * b[1],
    ]
  }
  return [a, at(1 / 3), at(2 / 3), b]
}

export function whiteSwanCorner([, west, corner, north]: Vec2[]) {
  const cut = 1.78,
    turn = 0.31
  const a = towards(corner, west, cut),
    b = towards(corner, north, cut)
  return {
    mill: cheek(towards(corner, west, cut + turn), a, towards(a, b, turn)),
    kingston: cheek(towards(b, a, turn), b, towards(corner, north, cut + turn)),
  }
}

export function whiteSwanRing(points: Vec2[]) {
  const { mill, kingston } = whiteSwanCorner(points)
  return [...points.slice(0, 2), ...mill, ...kingston, ...points.slice(3)]
}
