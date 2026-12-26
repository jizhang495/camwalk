import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import type { Place } from '../placePainters'
import { pave, pitched, sheet, threshold, walls, type P3 } from '../placeParts'

// Schofield House and Weiss House, Clare St Regis. Both follow the
// new OSM outlines. The EA composite has a flat 8.7 m return for the
// street building. Keep that as the eaves and use the pitched roof of
// the replacement described by the College in 2021.
// https://stories.clare.cam.ac.uk/st-regis/index.html
// Pale brick, dark plinth and gable details, soldier lintels, zinc
// dormers and integral swift boxes, Brick Development Association
// https://www.brick.org.uk/brick-bulletin/beautiful-replacement-for-tired-old-building
// Entrance relief and red banner
// https://www.bdonline.co.uk/sponsored-content/clare-college-cambridge-regenerates-st-regis-accommodation-with-vandersanden/5122391.article
// Blue plaque on the street elevation in 2025
// https://stories.clare.cam.ac.uk/ClareNews2025-blue-plaque/index.html
// The gable spacing, windows, inner court, zinc seams, door positions
// and flagstones are estimates. Small original shapes suggest the birds.
const stock = 'stock:#c4b89f'
const dark = 'brick:#655f59'
const lintel = 'stock:#b1a38c'
const zinc = 'metal:#494e52'
const frame = 'metal:#343b3e'
const glass = 'glass:#46545d'

function opening(k: Kit, x: number, sill: number, w: number, h: number, light: boolean) {
  const y = sill + h / 2
  k.box(x, y, 0.022, w, h, 0.066, frame)
  k.box(x, y, 0.06, w - 0.17, h - 0.17, 0.019, light ? 'glass:#627070' : glass)
  k.box(x + w * 0.19, y, 0.083, 0.063, h - 0.09, 0.047, frame)
  k.box(x, sill - 0.05, 0.077, w + 0.08, 0.095, 0.2, zinc)
  k.box(x, sill + h + 0.119, 0.014, w + 0.09, 0.238, 0.036, lintel)
  if (light) {
    k.box(x, y + h * 0.36, 0.08, w - 0.19, h * 0.15, 0.018, '#b3b1a4')
    k.box(x, y + h * 0.28, 0.092, w - 0.18, 0.023, 0.027, frame)
  }
}

function doorway(k: Kit, x: number, y: number) {
  k.box(x, (2.63 + y) / 2, 0.017, 2.37, 2.63 - y, 0.095, frame)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.556, 1.09 + y, 0.077, 1.035, 2.07, 0.035, glass)
    k.box(x + s * 0.556, 0.87 + y, 0.111, 1.054, 0.092, 0.035, frame)
    k.box(x + s * 0.12, 1.16 + y, 0.149, 0.038, 0.67, 0.067, 'metal:#c1b9a8')
  }
  k.box(x, 2.4, 0.078, 2.16, 0.285, 0.031, 'glass:#4d595e')
  k.box(x, y - 0.038, 0.145, 2.39, 0.087, 0.315, 'stone:#aaa79b')
  k.box(x - 1.4, y + 1.31, 0.1, 0.176, 0.202, 0.12, '#b5362d')
}

function entrance(k: Kit, y: number) {
  doorway(k, 0, y)
  k.box(0, 2.97, 0.06, 3.29, 0.52, 0.16, '#902e27')
  k.sign(0, 2.97, 0.146, 3.16, 0.455, 'CLARE COLLEGE', '#902e27', '#f1cd8d', 0, {
    font: 'serif',
    tracking: 0.12,
    border: false,
  })
  // A flight up either side of the opening and across the pale brick.
  for (const [x, y, t] of [
    [-1.72, 3.66, 0.35],
    [1.53, 4.15, -0.26],
    [-1.41, 4.9, -0.35],
    [-1.85, 5.65, 0.34],
    [0.63, 5.94, -0.05],
    [1.66, 6.7, 0.37],
    [-1.48, 7.28, -0.25],
    [1.74, 7.93, 0.17],
    [0.05, 8.36, 0.21],
  ]) {
    const p = (u: number, v: number): P3 => [
      x + u * Math.cos(t) - v * Math.sin(t),
      y + v * Math.cos(t) + u * Math.sin(t),
      0.071,
    ]
    const tint = y > 8 ? '#d2a144' : '#323133'
    k.tri(p(-0.39, -0.12), p(0.018, 0), p(-0.145, 0.075), tint)
    k.tri(p(-0.02, 0), p(0.39, -0.12), p(0.16, 0.072), tint)
    k.tri(p(-0.107, 0.057), p(0, -0.132), p(0.092, 0.065), tint)
  }
  // Enamel roundel with a thin white border on the right jamb.
  for (const [r, z, tint] of [
    [0.296, 0.047, '#194970'],
    [0.276, 0.066, '#e5ebdc'],
    [0.262, 0.081, '#224f7f'],
  ] as const)
    k.cyl(1.85, 1.66, z, r, r, 0.032, tint, 24, Math.PI / 2)
  for (const j of [-2, -1, 0, 1, 2])
    k.box(1.85, 1.66 + j * 0.05, 0.1, 0.315 - Math.abs(j) * 0.046, 0.013, 0.006, '#d7e0db')
}

function dormer(k: Kit, x: number, eaves: number) {
  // Local +Z is the facade. A shallow box over the rooms in the roof.
  k.box(x, eaves + 0.91, -1.59, 1.7, 1.93, 2.42, zinc)
  k.box(x, eaves + 1.9, -1.59, 1.85, 0.1, 2.56, frame)
  k.box(x, eaves + 1.005, -0.359, 1.435, 1.49, 0.06, frame)
  k.box(x, eaves + 1.005, -0.317, 1.278, 1.34, 0.027, glass)
  k.box(x + 0.2, eaves + 1.005, -0.277, 0.054, 1.39, 0.053, frame)
}

function frontGable(k: Kit, x: number) {
  // Each return dies into the main roof one slope before the ridge.
  const half = 5.34,
    y = 8.7,
    top = 12.04
  k.at(x, 0, 0.11, 0, () => {
    sheet(
      k,
      [
        [-half, y, 0],
        [half, y, 0],
        [0, top, 0],
      ],
      stock
    )
    for (const s of [-1, 1]) {
      const a: P3 = [s * half, y, 0.073],
        b: P3 = [0, top, 0.073],
        c: P3 = [0, top, -5.4]
      sheet(k, s > 0 ? [a, c, b] : [a, b, c], zinc)
      k.rod(a[0], a[1], a[2], b[0], b[1], b[2], 0.105, dark, 6)
      k.box(s * 1.58, y + 0.87, 0.025, 0.206, 0.079, 0.083, '#353637')
      k.box(s * 2.13, y + 0.87, 0.025, 0.206, 0.079, 0.083, '#353637')
    }
    opening(k, 0, y + 0.29, 1.61, 1.65, false)
  })
}

function schofield(k: Kit, b: Feature) {
  const h = 8.7
  walls(k, b, h, (f, base, i) => {
    const { w } = f
    k.box(0, (h + base) / 2, -0.13, w + 0.05, h - base, 0.26, stock)
    k.box(0, (0.36 + base) / 2, 0.01, w, 0.36 - base, 0.073, dark)
    if (i === 2) {
      entrance(k, threshold(k, b, f, 0))
      for (const s of [-1, 1]) {
        const centre = s * 8.4
        frontGable(k, centre)
        // Repeated soldier courses and paired projecting brick jambs.
        for (const dx of [-5.3, 5.3]) {
          k.box(centre + dx, 4.53, 0.06, 0.32, 8.35, 0.19, stock)
          for (const rise of [3.01, 5.91]) k.box(centre + dx, rise, 0.12, 0.36, 0.11, 0.145, dark)
        }
        for (let j = 0; j < 3; j++) {
          const x = centre + (j - 1) * 3.51
          for (let floor = 0; floor < 3; floor++)
            opening(k, x, floor * 2.9 + 0.48, 1.89, 2.03, (floor + j + (s > 0 ? 1 : 0)) % 4 === 0)
        }
      }
      opening(k, 0, 3.62, 1.35, 1.89, false)
      opening(k, 0, 6.49, 1.35, 1.63, false)
      dormer(k, 0, h)
    } else {
      const count = i === 0 ? 9 : 3
      for (let j = 0; j < count; j++) {
        const x = ((j + 0.5) / count - 0.5) * w
        for (let floor = 0; floor < 3; floor++) {
          if (!floor && i === 0 && j === 4) doorway(k, x, threshold(k, b, f, x))
          else opening(k, x, 0.51 + floor * 2.9, i ? 1.33 : 1.71, 1.96, (j + floor) % 5 === 0)
        }
        if (!i && j % 2 === 0) dormer(k, x, h)
      }
    }
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.21), 4.22, 0.063, 0.076, 8.36, 0.108, zinc)
  })
  const [a, c] = b.points.slice(2)
  k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, yawOf(a, c), () => {
    k.at(0, 0, -5.8, 0, () => {
      pitched(k, {
        w: length(a, c) / 2,
        d: 5.8,
        eaves: h,
        ridge: 12.22,
        over: 0.13,
        verge: 0.1,
        wall: dark,
        finish: zinc,
        trim: '#42474b',
      })
    })
  })
}

function weiss(k: Kit, b: Feature) {
  // Two offset parallel ridges. The narrow stair in the north-east
  // corner has a flat cap where the shorter pitch ends.
  const h = 5.8
  const ring = b.points.map(([x, z]) => new Vector2(x, z))
  for (const face of ShapeUtils.triangulateShape(ring, [])) {
    const [a, b, c] = face.map((i): P3 => [ring[i].x, h - 0.03, ring[i].y])
    k.tri(a, c, b, zinc)
  }
  walls(k, b, h, (f, base, i) => {
    const { w } = f
    k.box(0, (h + base) / 2, -0.125, w + 0.04, h - base, 0.25, stock)
    k.box(0, (base + 0.35) / 2, 0.014, w, 0.35 - base, 0.063, dark)
    if (w < 3.2) return
    const count = Math.max(1, Math.floor(w / 3.26))
    for (let j = 0; j < count; j++) {
      const x = ((j + 0.5) / count - 0.5) * w
      if ((i === 3 && j === 7) || (i === 7 && j === 2) || (i === 4 && j === 1))
        doorway(k, x, threshold(k, b, f, x))
      else opening(k, x, 0.5, 1.73, 1.95, j % 3 === 0)
      opening(k, x, 3.39, 1.73, 1.95, (j + i) % 4 === 0)
      if ((i === 3 || i === 7) && j % 2 === 1) dormer(k, x, h)
    }
    k.box(-w / 2 + 0.18, 2.85, 0.066, 0.082, 5.7, 0.106, zinc)
  })
  const [a, c] = b.points.slice(3, 5)
  k.at(a[0], 0, a[1], yawOf(a, c), () => {
    for (const [x, z, w, d] of [
      [16.58, -4.05, 16.58, 4.05],
      [16.19, -12.57, 13.94, 4.49],
    ])
      k.at(x, 0, z, 0, () =>
        pitched(k, {
          w,
          d,
          eaves: h,
          ridge: 8.36,
          finish: zinc,
          wall: dark,
          over: 0.14,
          verge: 0.11,
          trim: '#3c4146',
        })
      )
  })
}
export default {
  homes: { w1022673930: schofield, w1022673932: weiss },
  paint(k) {
    pave(
      k,
      [
        [879.94, -1246.07],
        [877.25, -1254.26],
        [872.87, -1252.82],
        [875.56, -1244.63],
      ],
      0.016,
      'flags:#c0bbae'
    )
  },
} satisfies Place
