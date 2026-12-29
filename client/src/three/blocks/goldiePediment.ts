import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { strip } from '../regional/barnabasChurch'
import { plate } from '../regional/bodleyMasonry'
import { lights } from '../regional/boathouseParts'
import { coat, sheet, slope, type Point } from '../regional/defrevilleParts'
import { face } from '../regional/homeFinish'

// Stephen Craven, 23 August 2025, https://www.geograph.org.uk/photo/8137504
// The projecting fanlights, carved pediment and raised board belong to the
// central dormer. The two smaller ones repeat the sash and cornice.
export const tile = coat('agedClay:#504841')
export const eaves = 6.04,
  ridge = 10.37,
  peak = 4.18
const white = '#c5cecd',
  blue = '#72adaf',
  lead = 'metal:#797d80'
const gold = '#b38f54',
  shadow = '#735133'
const sides = [-1, 1]

// A small passant lion facing left, in low relief. The four quarters
// carry the same device. Keep the lifted paw and the loop of the tail.
function lion(k: Kit, x: number, y: number) {
  k.at(x, y, 0, 0, () => {
    const form: Vec2[] = [
      [-0.107, 0.086],
      [-0.074, 0.092],
      [-0.055, 0.066],
      [-0.058, 0.035],
      [0.059, 0.038],
      [0.101, 0.021],
      [0.111, -0.04],
      [0.14, -0.065],
      [0.137, -0.093],
      [0.091, -0.094],
      [0.112, -0.071],
      [0.074, -0.049],
      [0.06, -0.023],
      [0.041, -0.093],
      [0, -0.092],
      [0.019, -0.071],
      [0.02, -0.018],
      [-0.058, -0.015],
      [-0.062, -0.063],
      [-0.088, -0.1],
      [-0.128, -0.096],
      [-0.093, -0.061],
      [-0.103, -0.017],
      [-0.157, 0.023],
      [-0.169, 0.068],
      [-0.142, 0.054],
      [-0.128, 0.027],
      [-0.1, 0.02],
      [-0.123, 0.045],
    ]
    plate(
      k,
      form.map(([u, v]) => [u + 0.008, v - 0.011]),
      [],
      0.093,
      shadow
    )
    plate(k, form, [], 0.102, gold)
    strip(
      k,
      [
        [0.093, 0.017],
        [0.11, 0.072],
        [0.088, 0.096],
        [0.02, 0.083],
        [-0.009, 0.108],
      ],
      0.011,
      0.09,
      0.014,
      gold
    )
    k.tri([-0.105, 0.072, 0.106], [-0.094, 0.054, 0.106], [-0.081, 0.074, 0.106], shadow)
  })
}

function arms(k: Kit) {
  const ground: Vec2[] = [
    [-0.43, 0.32],
    [-0.32, 0.42],
    [0.32, 0.42],
    [0.43, 0.32],
    [0.39, 0.19],
    [0.38, -0.27],
    [0.32, -0.36],
    [0, -0.45],
    [-0.32, -0.36],
    [-0.38, -0.27],
    [-0.39, 0.19],
  ]
  plate(k, ground, [], 0.072, '#922d2a')
  strip(k, [...ground, ground[0]], 0.009, 0.005, 0.071, '#73413b')
  sheet(k, -0.066, 0.066, -0.428, 0.42, 0.081, white)
  for (const s of sides) {
    sheet(k, s < 0 ? -0.383 : 0.066, s < 0 ? -0.066 : 0.383, -0.055, 0.063, 0.081, white)
    for (const d of sides) lion(k, s * 0.229, d * 0.207)
    for (let i = 0; i < 3; i++) {
      const t = s * (0.13 + 0.084 * i)
      for (const [x, y] of [
        [0, t],
        [t, 0.004],
      ]) {
        k.tri([x - 0.013, y - 0.022, 0.086], [x + 0.013, y - 0.022, 0.086], [x, y + 0.025, 0.086], '#21202a')
      }
    }
  }
  k.box(0, 0.004, 0.088, 0.128, 0.087, 0.017, '#6b2121')
}

// Running scrolls of diminishing size either side of the shield.
function scroll(k: Kit, x: number, y: number, radius: number, s: number, z: number, tint: string) {
  const curl = Array.from({ length: 21 }, (_, i): Vec2 => {
    const a = i * 0.41 - 1.1,
      r = radius * (1 - i * 0.046)
    return [x + s * r * Math.cos(a), y - r * Math.sin(a)]
  })
  strip(k, curl, 0.046 * radius, z, 0.022, tint)
}

function relief(k: Kit) {
  const edge = '#bab19a'
  k.at(0, 0.575, 0, 0, () => arms(k))
  for (const s of sides) {
    scroll(k, 0.671 * s, 0.36, 0.318, s, 0.012, edge)
    scroll(k, 1.141 * s, 0.251, 0.193, s, 0.012, edge)
    const ribbon = (line: Vec2[]) =>
      strip(
        k,
        line.map(([u, y]) => [u * s, y]),
        0.016,
        0.014,
        0.021,
        edge
      )
    ribbon([
      [0.461, 0.785],
      [0.536, 0.655],
      [0.861, 0.466],
      [1.034, 0.492],
      [1.161, 0.559],
    ])
    ribbon([
      [0.955, 0.481],
      [0.964, 0.59],
      [1.01, 0.651],
    ])
    ribbon([
      [1.219, 0.107],
      [1.426, 0.093],
      [1.574, 0.181],
      [1.697, 0.153],
    ])
    ribbon([
      [0, 1.037],
      [0.104, 1.132],
      [0.219, 1.15],
      [0.251, 1.112],
      [0.19, 1.094],
    ])
    for (let i = 0; i < 6; i++) {
      const a = i * 0.38
      k.cyl(
        s * (0.827 - 0.301 * Math.cos(a)),
        0.318 - 0.161 * Math.sin(a),
        0.021,
        0.017,
        0.017,
        0.028,
        edge,
        6,
        Math.PI / 2
      )
    }
  }
}

function tablet(k: Kit) {
  const ink = '#303033'
  k.box(0, 6.954, 0.022, 1.28, 1.165, 0.09, ink)
  k.box(0, 6.954, 0.071, 1.15, 1.028, 0.024, '#bfc3bb')
  for (const s of sides) scroll(k, s * 0.343, 7.297, 0.119, s, 0.081, white)
  const line = (x: number, y: number, w: number, h: number, text: string) =>
    k.sign(x, y, 0.093, w, h, text, 'transparent', ink, 0, {
      border: false,
      font: 'Georgia,serif',
      height: 1.05,
      weight: 500,
      raised: true,
      pixelsPerMetre: 320,
    })
  line(0, 7.055, 1.005, 0.266, 'C.U.B.C.')
  line(0, 6.806, 0.764, 0.211, 'GOLDIE')
  line(-0.476, 6.778, 0.151, 0.155, '18')
  line(0.476, 6.778, 0.151, 0.155, '82')
  line(0, 6.594, 1.119, 0.188, 'BOAT HOUSE')
  // Small floodlight on a bracket below the tablet.
  k.box(0.18, 6.271, 0.162, 0.042, 0.19, 0.245, '#363434')
  k.box(0.18, 6.335, 0.289, 0.286, 0.287, 0.094, '#212021', -0.22)
}

function sash(k: Kit, x: number, open: number) {
  const pane = x < -1.65 ? '#919b9d' : x < 0 ? '#637076' : '#384344'
  lights(k, x, 6.45, 6.99, 0.752, [3, 2], white, { z: -0.057, bar: 0.025, edge: 0.041, glass: 'glass:' + pane })
  // Top-hung opening lights. Keep a dark reveal in the open gap
  // below the bottom rail and tilt the pane and bars as one leaf.
  sheet(k, x - 0.38, x + 0.38, 6.98, 7.57, -0.105, '#1f2324')
  const h = 0.406,
    y = 7.484 - (h * Math.cos(open)) / 2,
    z = -0.052 + (h * Math.sin(open)) / 2
  k.box(x, y, z, 0.75, h, 0.018, 'glass:' + pane, -open)
  for (const s of sides) {
    k.box(x + s * 0.353, y, z + 0.018, 0.045, h, 0.048, white, -open)
    k.box(x + s * 0.115, y, z + 0.014, 0.024, h, 0.029, white, -open)
  }
  for (const j of [-1, 0, 1]) {
    const dy = 0.184 * j
    k.box(
      x,
      y + dy * Math.cos(open),
      z + 0.02 - dy * Math.sin(open),
      0.709,
      j ? 0.038 : 0.022,
      0.04,
      white,
      -open
    )
  }
}

/** Three dormers set into the river pitch. Only the exposed parts
 * of the roof are drawn, including the two valleys behind each gable. */
export function frontRoof(k: Kit, left: number, right: number) {
  const point = (x: number, y: number): Point => [x, y, (-(y - eaves) * peak) / (ridge - eaves)]
  // All cuts of this pitch share one tile course datum at the gutter.
  const pitch = (ring: Point[]) =>
    face(
      k,
      ring,
      tile,
      ring.map(([x, y, z]) => [x, Math.hypot(y - eaves, z)])
    )
  const run = (l: number, r: number, base: number) =>
    pitch([point(l, base), point(r, base), point(r, ridge), point(l, ridge)])
  let edge = left
  for (const [x, half, top, apex] of [
    [3.075, 0.969, 7.865, 8.59],
    [8.525, 2.56, 7.943, 9.56],
    [13.78, 0.969, 7.865, 8.59],
  ]) {
    const broad = half > 2,
      l = x - half,
      r = x + half
    const sill = 6.35,
      front = point(x, sill)[2]
    run(edge, l, eaves)
    pitch([point(l, eaves), point(r, eaves), point(r, sill), point(l, sill)])
    run(l, r, apex)
    for (const side of sides) {
      const u = x + side * half,
        p = point(u, top)
      const end = point(u, apex),
        topPoint = point(x, apex)
      pitch(side < 0 ? [p, topPoint, end] : [p, end, topPoint])
      slope(k, [[u, top, front], p, point(x, apex), [x, apex, front]], tile)
      const a: Point = [u, sill, front],
        b: Point = [u, top, front]
      if (side < 0) k.tri(a, b, p, lead)
      else k.tri(a, p, b, lead)
    }
    k.at(x, 0, front, 0, () => {
      const trim = broad ? 0.112 : 0.071
      const h = apex - top
      k.box(0, 6.368, 0.029, 2 * half + 0.044, 0.073, 0.146, lead)
      k.box(0, 7.568, 0, 2 * half, 0.082, 0.13, blue)
      k.box(0, 6.419, 0, 2 * half, 0.066, 0.13, blue)
      for (const s of sides) {
        const jamb = broad ? 0.164 : 0.192
        k.box(s * (half - jamb / 2), 6.99, -0.01, jamb, 1.126, 0.223, blue)
        if (broad || s < 0) {
          const mid = broad ? s * (half - 0.939) : 0
          k.box(mid, 6.99, -0.018, 0.069, 1.126, 0.207, blue)
          for (const d of sides) sash(k, mid + d * 0.407, broad ? (s < 0 ? 0.29 : 0.621) : 0.1)
        }
        if (broad) {
          // Folded lead aprons over the tiles beneath each pair.
          const a = s < 0 ? -half : 0.722,
            b = s < 0 ? -0.722 : half
          k.tri([a + 0.031, 6.135, 0.246], [b - 0.031, 6.135, 0.246], [b, 6.353, 0.098], lead)
          k.tri([a + 0.031, 6.135, 0.246], [b, 6.353, 0.098], [a, 6.353, 0.098], lead)
          k.box(s * 0.739, 6.99, -0.007, 0.212, 1.126, 0.191, blue)
          k.box(s * 2.46, top + 0.153, 0.011, 0.208, 0.219, 0.202, white)
          k.cyl(s * 2.46, top + 0.305, 0.011, 0.062, 0.099, 0.17, white, 8)
          k.ball(s * 2.46, top + 0.441, 0.011, 0.086, 0.111, 0.086, white)
        }
      }
      if (broad) tablet(k)
      k.box(0, (7.6 + top) / 2, -0.017, 2 * half + 0.02, top - 7.6, 0.184, white)
      k.box(0, top - 0.107, 0.059, 2 * half + 0.185, 0.082, 0.134, '#acb6b8')
      k.box(0, top - 0.022, 0.047, 2 * half + 0.373, 0.086, 0.218, white)
      k.at(0, top, 0, 0, () => {
        plate(
          k,
          [
            [-half, 0],
            [half, 0],
            [0, h],
          ],
          [],
          0,
          'render:#928771'
        )
        strip(
          k,
          [
            [-half, 0],
            [0, h],
            [half, 0],
          ],
          trim / 2,
          0,
          0.156,
          white
        )
        strip(
          k,
          [
            [-half + 0.066, 0],
            [0, h - 0.073],
            [half - 0.066, 0],
          ],
          0.018,
          0,
          0.171,
          '#cfcec6'
        )
        if (broad) relief(k)
      })
    })
    edge = r
  }
  run(edge, right, eaves)
}
