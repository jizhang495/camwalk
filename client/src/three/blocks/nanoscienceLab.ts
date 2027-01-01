import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { sheet, type Point } from '../regional/westCambridgeLabs'

// Nanoscience Centre, w14473066. Local x runs west along the laboratory,
// depth d south from The Green. Jim Barton, 21 February 2019.
// https://www.geograph.org.uk/photo/6068476
// Cross section and floor plan in Cambridge Architecture 52, p. 4.
// https://www.noguidedbus.com/pdf/CAMBS_ARC_2005_52.pdf#page=4
const steel = 'metal:#999fa2',
  edge = 'metal:#3d4246',
  dark = 'metal:#58606a',
  pale = 'matte:#e4e5df'
const end = (d: number, y: number, out = 0): Point => [-0.369 * d - out, y, -d]

// The EA profile on TL4055 crests just over 8 m behind the service wall,
// then falls much more slowly towards the high windows of the inner court.
const roof = (d: number) =>
  d < 8.14 ? 7.62 - 4.04 * ((8.14 - d) / 8.93) ** 2.36 : 7.62 - 0.00417 * (d - 8.14) ** 2
const stations = [
  -0.79, -0.2, 0.43, 1.1, 1.94, 2.86, 3.99, 5.42, 6.65, 8.14, 10.8, 14.41, 18.57, 22.14, 25.85, 28.58,
]

function sweep(k: Kit, w: number) {
  for (let j = 1; j < stations.length; j++) {
    const a = stations[j - 1],
      b = stations[j],
      A = roof(a),
      B = roof(b)
    const east = (d: number, y: number) => end(d, y, 1.57)
    const west = (d: number, y: number): Point => [w + 0.5, y, -d]
    sheet(k, east(a, A), west(a, A), west(b, B), east(b, B), 'metal:#777f83')
    // Return the eave over both ends. The eastern edge follows the
    // skew end wall all the way to the link with the office range.
    sheet(k, east(a, A - 0.33), east(b, B - 0.33), end(b, B - 0.33), end(a, A - 0.33), steel)
    for (const point of [east, west]) {
      sheet(k, point(a, A - 0.33), point(b, B - 0.33), point(b, B), point(a, A), steel)
      k.rod(...point(a, A), ...point(b, B), 0.107, edge, 7)
    }
    sheet(k, [w - 0.09, A - 0.33, -a], [w - 0.09, B - 0.33, -b], west(b, B - 0.33), west(a, A - 0.33), steel)
    const base = (d: number) => (d <= 1.1 ? (1.05 - d) / 0.572 : -0.76)
    sheet(
      k,
      end(b, base(b)),
      end(a, base(a)),
      end(a, A - 0.312),
      end(b, B - 0.312),
      b <= 5.42 ? 'matte:#4a535e' : '#e4e7e6'
    )
    sheet(
      k,
      [w - 0.09, Math.min(4.31, A - 0.42), -a],
      [w - 0.09, Math.min(4.31, B - 0.42), -b],
      [w - 0.09, B - 0.31, -b],
      [w - 0.09, A - 0.31, -a],
      edge
    )
    for (let i = 1; i < 22; i++) {
      const x = (w * i) / 22
      sheet(k, [x, A, -a], [x, B, -b], [x, B + 0.045, -b], [x, A + 0.045, -a], steel)
    }
  }
  k.box(w / 2 - 0.5, 3.423, 0.777, w + 1.91, 0.354, 0.15, edge)
  k.box(w / 2 - 6, 5.765, -28.5, w + 12.33, 0.185, 0.308, edge)
  k.box(w / 2 - 5.211, 4.725, -28.39, w + 10.5, 2.274, 0.18, 'metal:#666f71')
  for (let i = 0; i < 25; i++)
    panel(
      k,
      ((w + 10.42) * (i + 0.5)) / 25 - 10.42,
      5.142,
      -28.508,
      (w + 10.42) / 25 - 0.18,
      1.064,
      'glass:#536f77'
    )
}

function eastWall(k: Kit) {
  // The light end screen stops above a strip of dark glass. The return
  // facing the eaves is louvred and has much heavier horizontal rails.
  for (let i = 0; i < 7; i++) {
    const a = 5.43 + i * 2.386,
      b = a + 2.386
    sheet(
      k,
      end(b, -0.42, 0.029),
      end(a, -0.42, 0.029),
      end(a, 2.37, 0.029),
      end(b, 2.37, 0.029),
      i % 3 === 1 ? 'glass:#435358' : 'glass:#344248'
    )
    k.rod(...end(a, -0.42, 0.052), ...end(a, 2.392, 0.052), 0.032, dark, 6)
  }
  for (const y of [0.16, 2.369]) k.rod(...end(5.43, y, 0.061), ...end(22.139, y, 0.061), 0.048, edge, 6)
  for (const d of [4.72, 5.41]) k.rod(...end(d, 0, 0.084), ...end(d, roof(d) - 0.316, 0.084), 0.086, edge, 7)
  for (let i = 0; i < 8; i++) {
    const y = 0.587 + i * 0.674
    const d = Math.max(1.098 - 0.583 * y, (y - 4.09) * 1.435 + 0.29)
    k.rod(...end(d, y, 0.1), ...end(4.72, y, 0.1), 0.061, 'metal:#646b72', 6)
  }
}

// The inclined wall has mechanised sliding panels. Keep the dark plinth
// on the footprint below the angled panels. Gate positions are estimates.
function service(k: Kit, w: number, base: number) {
  const bay = w / 18
  k.box(w / 2, (0.19 + base) / 2, -0.543, w, 0.19 - base, 1.111, 'castConcrete:#676c6b')
  const pitch = 0.572,
    angle = Math.atan(pitch),
    z = (y: number) => -0.999 + pitch * (y - 0.18)
  k.tri([0, 1.93, 0], [0, 0.18, -1], end(1, 0.18), dark)
  for (let i = 0; i < 18; i++) {
    const u = bay * (i + 0.5),
      y = 1.727
    const gate = i >= 5 && i < 9
    k.box(u, y, z(y), bay + 0.004, 3.589, 0.125, gate ? pale : i % 5 === 1 ? 'metal:#687077' : dark, angle)
    k.box(u - bay / 2, y, z(y) + 0.113, 0.119, 3.584, 0.146, edge, angle)
    if (i === 6 || i === 7) k.box(u, 1.468, z(1.468) + 0.096, bay - 0.74, 2.108, 0.048, 'matte:#b3b6b3', angle)
    for (let j = 0; j < 4; j++) {
      const v = 0.831 + 0.635 * j
      k.box(u, v, z(v) + 0.135, bay - 0.175, 0.053, 0.136, gate ? edge : 'metal:#777c82', angle)
    }
  }
}

export function nanoscienceLab(k: Kit, w: number, base: number) {
  sweep(k, w)
  eastWall(k)
  service(k, w, base)
}
