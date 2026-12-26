import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { board, onEdge, pipe, wall, type Site } from './gwydirParts'
import { coat, dim, face, shaded, type Coat } from './homeFinish'
import { inYard } from './sturtonYardParts'
import { bins, gateWall, leaves, piers, pole } from './sturtonYardPlan'
import { onYard } from './sturtonYardGround'

// Entrance of The Courtyard from Sturton Street: brick piers with weathered
// stone caps and grey plates, black iron gates folded inwards, black guard
// stones, the setts across the pavement, the bins and the telegraph pole.
// Seen on 12 September 2021, with the lettering of both plates:
// https://capturingcambridge.org/sturton-town/sturton-street/17-sturton-street/
// The letting brochure of 20 May 2025 still shows the gates and the bins. The
// yellow barrier arm of 2021 is no longer there.
const brick = coat('gault:#bda972'),
  cap = '#8d8067',
  iron = '#17191b'

/** Square brick pier in its own space, standing on Y = 0. */
function pier(k: Kit, half: number, high: number, paint: Coat) {
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () =>
      face(
        k,
        [
          [-half, -0.12, half],
          [half, -0.12, half],
          [half, high, half],
          [-half, high, half],
        ],
        i % 2 ? shaded(paint, 0.94) : paint,
        [
          [i * 2 * half, 0],
          [(i + 1) * 2 * half, 0],
          [(i + 1) * 2 * half, high],
          [i * 2 * half, high],
        ],
        [0.8, 0.8, 1, 1]
      )
    )
  // Band of stone at the height of the plates, then the worn cap.
  k.box(0, 1.53, 0, 2 * half + 0.012, 0.18, 2 * half + 0.012, '#a49a80')
  k.box(0, high + 0.05, 0, 2 * half + 0.12, 0.14, 2 * half + 0.12, cap)
  const b = half + 0.06,
    t = half - 0.1,
    [y, Y] = [high + 0.12, high + 0.25]
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      k.tri([-b, y, b], [b, y, b], [t, Y, t], cap)
      k.tri([-b, y, b], [t, Y, t], [-t, Y, t], cap)
    })
  k.tri([-t, Y, t], [t, Y, t], [t, Y, -t], cap)
  k.tri([-t, Y, t], [t, Y, -t], [-t, Y, -t], cap)
}
/** Grey plate with the name of the yard. */
function plate(k: Kit, x: number, y: number, z: number) {
  k.box(x - 0.012, y, z, 0.02, 0.5, 0.5, '#8f9698')
  board(
    k,
    x,
    y,
    z,
    0.48,
    0.48,
    (c, w, h) => {
      c.fillStyle = '#b4babb'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#4c5456'
      const line = (text: string, y: number, size: number) => {
        c.font = '600 ' + size * h + 'px Optima,Candara,sans-serif'
        c.fillText(text, w / 2, y * h, w * 0.9)
      }
      line('THE', 0.19, 0.13)
      line('COURTYARD', 0.37, 0.145)
      c.fillRect(w * 0.23, h * 0.508, w * 0.54, h * 0.008)
      line('11 - 19', 0.66, 0.115)
      line('STURTON ST', 0.82, 0.115)
      c.fillStyle = '#6d7476'
      for (const i of [0.05, 0.95])
        for (const j of [0.05, 0.95]) {
          c.beginPath()
          c.arc(i * w, j * h, 0.014 * w, 0, 7)
          c.fill()
        }
    },
    { yaw: Math.PI / 2, scale: 700 }
  )
}
/** Leaf of spear-headed bars with close short bars below and one brace. */
function leaf(k: Kit, s: Site, a: Vec2, b: Vec2) {
  const g = Math.max(s.grade(...a), s.grade(...b)) + 0.05
  onEdge(k, a, b, (w) => {
    k.box(0.02, g + 1, 0, 0.07, 2.05, 0.07, iron)
    k.box(w - 0.02, g + 0.98, 0, 0.055, 1.95, 0.055, iron)
    for (const y of [0.12, 0.86, 1.78]) k.box(w / 2, g + y, 0, w, 0.05, 0.03, iron)
    k.rod(0.05, g + 0.16, 0.014, w - 0.05, g + 1.74, 0.014, 0.018, iron, 4)
    const n = Math.round(w / 0.115)
    for (let i = 1; i < n; i++) {
      const x = (i * w) / n
      k.box(x, g + 1.02, 0, 0.02, 1.92, 0.02, iron)
      k.cyl(x, g + 2.04, 0, 0.001, 0.021, 0.13, iron, 4)
      if (i > 1) k.box(x - w / n / 2, g + 0.53, 0, 0.016, 0.95, 0.016, iron)
    }
  })
}
function bin(k: Kit, u: number, v: number, g: number, tint: string) {
  const dark = dim(tint, 0.75)
  k.at(u, g, v, 0, () => {
    k.box(0, 0.68, 0, 1.22, 0.96, 0.84, tint)
    for (const x of [-0.4, 0, 0.4]) k.box(x, 0.66, 0.43, 0.05, 0.86, 0.03, dark)
    k.box(0, 1.13, 0.02, 1.3, 0.08, 0.96, dark)
    k.box(0, 1.23, -0.02, 1.26, 0.13, 0.9, tint, -0.06)
    k.box(0.12, 0.78, 0.449, 0.24, 0.34, 0.01, '#d9dcdc')
    for (const x of [-0.5, 0.5])
      for (const z of [-0.32, 0.32]) k.cyl(x, 0.1, z, 0.1, 0.1, 0.05, '#1d1e20', 8, 0, 0, Math.PI / 2)
  })
}

export function paintEntrance(k: Kit, site: Feature) {
  onYard(k, () => {
    // Granite setts from the gate to the kerb, rounded by a century of carts.
    k.convexGround(
      [
        [45.9, 18.95],
        [45.9, 23.2],
        [46.84, 23.5],
        [46.88, 18.65],
      ],
      0.004,
      'setts:#d3d3d8'
    )
  })
  inYard(k, site, (s) => {
    piers.forEach(([u, v], i) => {
      const g = s.grade(u + 0.3, v),
        high = 1.86,
        lane = i ? -1 : 1
      k.at(u, g, v, 0, () => pier(k, 0.25, high, brick))
      plate(k, u + 0.272, g + 1.5, v)
      // Small notice on the face to the lane, without its text.
      k.box(u - 0.02, g + 1.25, v + lane * 0.262, 0.24, 0.28, 0.012, '#c3c8c8')
      // Guard stone.
      k.cyl(u + 0.2, g + 0.3, v + lane * 0.42, 0.13, 0.15, 0.7, iron, 10)
      k.ball(u + 0.2, g + 0.64, v + lane * 0.42, 0.13, 0.15, 0.13, iron)
    })
    // Blue bricks toothed into the edge of the north pier.
    const [u, v] = piers[0],
      g = s.grade(u + 0.3, v)
    for (let i = 0; i < 17; i++) {
      const w = i % 2 ? 0.12 : 0.23
      k.box(u + 0.246, g + 0.06 + i * 0.075, v - 0.25 + w / 2, 0.02, 0.062, w, i % 3 ? '#3b3d45' : '#474955')
    }
    // Wall from the pier to the house, with a brick coping.
    const [a, b] = gateWall
    for (const [p, q] of [
      [
        [b[0] + 0.12, b[1]],
        [a[0] + 0.12, a[1]],
      ],
      [
        [a[0] - 0.12, a[1]],
        [b[0] - 0.12, b[1]],
      ],
    ] as [Vec2, Vec2][])
      wall(k, s, p, q, { tops: 1.72, bands: [[99, brick]] })
    k.box((a[0] + b[0]) / 2, 1.76, (a[1] + b[1]) / 2, 0.3, 0.11, b[1] - a[1], '#8d8268')

    leaves.forEach(([hinge, end]) => leaf(k, s, hinge, end))

    const ground = s.grade((bins.west + bins.east) / 2, bins.south)
    bin(k, bins.west + 0.85, 17.75, ground, '#2b5f9e')
    bin(k, bins.east - 1.05, 17.75, ground, '#7c2a5c')
    // Telegraph pole of dark red timber, with its steps.
    const [x, z] = pole
    k.cyl(x, 4.2, z, 0.115, 0.15, 8.6, '#6e4433', 9)
    for (let i = 0; i < 8; i++) k.box(x, 3.1 + i * 0.6, z + (i % 2 ? 0.13 : -0.13), 0.02, 0.02, 0.16, '#4d5053')
    k.at(x, 0, z, 0, () => pipe(k, 0.13, 0, 5.2, 0, '#1e1f21', 0.02))
    k.box(x, 8.1, z, 0.9, 0.09, 0.09, '#5b3a2c')
    for (const t of [-0.36, 0.36]) k.cyl(x + t, 8.2, z, 0.04, 0.05, 0.12, '#e6e6e0', 7)
  })
}
