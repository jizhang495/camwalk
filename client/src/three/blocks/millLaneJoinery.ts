import type { Kit } from '../kit'

export const cream = '#f0e9dc'
export const limestone = 'portland:#dbc7a9'
export const charcoal = 'metal:#45403b'
export const oak = 'matte:#8b5b3c'
export const sides = [-1, 1]

// Keep the meeting rails solid. The much narrower glazing bars lie
// almost flush with the glass and share its front plane orientation.
function glazingBar(k: Kit, x: number, y: number, z: number, w: number, h: number, paint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], paint)
  k.tri([l, b, z], [r, t, z], [l, t, z], paint)
}

/** A continuous meeting rail. Some of the short second-floor sashes
 * have a single row of smaller panes over the usual two below. */
export function sash(k: Kit, x: number, y: number, w: number, h: number, columns = 3, rows = 4, paint = cream) {
  k.box(x, y, 0.015, w + 0.096, h + 0.087, 0.079, '#453c34')
  k.box(x, y, 0.064, w, h, 0.067, paint)
  k.box(x, y, 0.096, w - 0.135, h - 0.135, 0.031, y < 3.7 ? 'glass:#55606a' : 'glass:#687889')
  for (let i = 1; i < columns; i++)
    glazingBar(k, x + (i / columns - 0.5) * (w - 0.117), y, 0.119, 0.028, h - 0.104, paint)
  for (let i = 1; i < rows; i++) {
    const v = y + (i / rows - 0.5) * (h - 0.109)
    if (i === Math.ceil(rows / 2)) k.box(x, v, 0.128, w - 0.109, 0.066, 0.048, paint)
    else glazingBar(k, x, v, 0.123, w - 0.109, 0.028, paint)
  }
  k.box(x, y - h / 2 - 0.064, 0.088, w + 0.211, 0.116, 0.225, limestone)
}

/** Segmental or round head above the spring line in the local wall plane. */
export function archedHead(
  k: Kit,
  x: number,
  y: number,
  w: number,
  rise: number,
  trim: number,
  edge: string,
  fill: string,
  z = 0.121,
  spokes = 0
) {
  const n = rise > w * 0.25 ? 16 : 10
  let u = x + w / 2,
    v = y
  for (let i = 1; i <= n; i++) {
    const a = (Math.PI * i) / n
    const p = x + (w / 2) * Math.cos(a),
      q = y + rise * Math.sin(a)
    k.tri([x, y, z], [u, v, z], [p, q, z], fill, [
      [0, 0],
      [u - x, v - y],
      [p - x, q - y],
    ])
    k.box(
      (p + u) / 2,
      (q + v) / 2,
      z + 0.014,
      Math.hypot(p - u, q - v) + trim * 0.259,
      trim,
      0.086,
      edge,
      0,
      0,
      Math.atan2(q - v, p - u)
    )
    u = p
    v = q
  }
  for (let i = 1; i <= spokes; i++) {
    const a = (Math.PI * i) / (spokes + 1)
    k.rod(x, y, z + 0.025, x + (w / 2) * Math.cos(a), y + rise * Math.sin(a), z + 0.025, 0.014, edge, 5)
  }
}

export function rainpipe(k: Kit, x: number, top: number) {
  k.cyl(x, (top - 0.605) / 2, 0.089, 0.061, 0.061, top + 0.605, charcoal, 8)
  for (let y = 0.61; y < top - 0.32; y += 2.71) k.cyl(x, y, 0.089, 0.078, 0.078, 0.095, charcoal, 8)
  k.box(x, top - 0.097, 0.091, 0.201, 0.206, 0.194, charcoal)
}
