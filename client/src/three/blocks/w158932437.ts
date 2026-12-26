import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, on, panel, sheet, slope, wall, type Light, type Look } from '../regional/defrevilleParts'
import {
  bow,
  doorGreen,
  flatArch,
  gault,
  oldGault,
  pipe,
  sashes,
  shutterGreen,
  slates,
  voussoirs,
  white,
  type Sash,
} from '../regional/mertonParts'
import type { BuildingDetail } from './types'

// West and north from the 16 October 2021 view on Wikimedia Commons.
// RCHME (1959), no. 294, describes the square recesses on the garden side.
// https://commons.wikimedia.org/wiki/File:Merton_Cottage,_Queen's_Road,_Cambridge.jpg
// https://www.british-history.ac.uk/rchme/cambs/pp358-391
const coping = 'stone:#c9bda5'
const look: Look = { brick: gault, red: oldGault, stone: coping }
const head = coat('gault:#948673')
const parapet = 7.2
const base = -0.32
const entry = 9.68
const opening = ({ x, w, low, top, deep }: Sash): Light => ({ x, w, low, top, deep, panes: 'open' })
const light = (x: number, w: number, upper: boolean, cols = 2): Sash => ({
  x,
  w,
  low: upper ? 4.48 : 1.26,
  top: upper ? 6.28 : 3.33,
  cols,
  rows: [1, 1],
})

function windowLight(k: Kit, s: Sash) {
  sashes(k, s)
  flatArch(k, s.x, s.top, s.w, head, 0.27)
  k.box(s.x, s.low - 0.045, -0.012, s.w + 0.18, 0.106, 0.2, shutterGreen)
}

// The cants, panelled aprons and mouldings turn together. Keep the brick
// foot of each bay inside the player's stand-off from the straight outline.
function bay(k: Kit, x: number) {
  const corners: Vec2[] = [
    [x - 1.52, 0],
    [x - 0.76, -0.26],
    [x + 0.76, -0.26],
    [x + 1.52, 0],
  ]
  for (let i = 0; i < 3; i++)
    on(k, corners[i], corners[i + 1], (w) => {
      const c = w / 2
      panel(k, 0, w, base, 1.23, 0, oldGault, x)
      k.box(c, 1.222, 0, w + 0.026, 0.12, 0.115, shutterGreen)
      k.box(c, 3.94, -0.05, w, 5.34, 0.12, white)
      for (const upper of [false, true]) {
        const s = light(c, w - 0.136, upper, i === 1 ? 2 : 1)
        sashes(k, {
          ...s,
          deep: -0.035,
          low: upper ? 4.45 : 1.31,
          top: upper ? 6.47 : 3.51,
          inside: upper ? undefined : 'curtains',
        })
      }
      k.box(c, 3.98, 0.026, w - 0.15, 0.68, 0.034, shutterGreen)
      for (const y of [3.54, 4.415]) k.box(c, y, 0.05, w + 0.027, 0.045, 0.134, 'matte:#78766f')
      k.box(c, 6.59, 0.035, w + 0.04, 0.139, 0.17, white)
      k.box(c, 6.713, 0.051, w + 0.058, 0.108, 0.23, 'matte:#d3d2cc')
      k.box(c, 6.794, 0.053, w + 0.076, 0.055, 0.25, 'metal:#70787b')
    })
  slope(
    k,
    corners.map(([u, v]) => [u, 6.815, -v]),
    flat('metal:#777d81')
  )
}

function door(k: Kit, x: number, low: number, w: number, top: number) {
  const h = top - low
  k.box(x, low + h / 2, -0.079, w, h, 0.052, doorGreen)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.029), low + h / 2, -0.041, 0.058, h, 0.075, white)
    for (const [y, f] of [
      [0.21, 0.3],
      [0.61, 0.38],
      [0.89, 0.11],
    ]) {
      k.box(x + s * w * 0.21, low + h * y, -0.048, w * 0.338, h * f, 0.022, 'enamel:#0b221e')
      k.box(x + s * w * 0.21, low + h * y, -0.037, w * 0.27, h * f - 0.065, 0.02, 'enamel:#26473c')
    }
  }
  k.box(x, top - 0.036, -0.04, w - 0.11, 0.072, 0.07, white)
  k.box(x, low + 0.82, -0.016, 0.27, 0.084, 0.04, 'metal:#aa905e')
  k.ball(x + w * 0.36, low + 1, -0.002, 0.037, 0.037, 0.047, 'metal:#c0a069')
}

// An iron trellis with curved brackets and a thin ridged canopy. The steps
// and rails are compressed in depth until there is a collision plan here.
function porch(k: Kit) {
  const iron = 'enamel:#1a302c'
  const stone = 'stone:#aca48e'
  k.at(entry, 0, 0, 0, () => {
    for (let i = 0; i < 3; i++) {
      const depth = 0.73 - i * 0.2
      k.box(0, 0.045 + i * 0.155, depth / 2 - 0.06, 1.99 - i * 0.065, 0.16, depth + 0.12, stone)
    }
    for (const s of [-1, 1]) {
      const x = s * 0.89
      for (const z of [0.055, 0.319]) {
        k.box(x, 1.845, z, 0.052, 2.83, 0.052, iron)
        k.box(x, 0.56, z, 0.088, 0.26, 0.08, iron)
      }
      k.box(x, 1.26, 0.19, 0.06, 0.06, 0.305, iron)
      for (const y of [3.06, 3.23]) k.box(x, y, 0.58, 0.057, 0.056, 1.103, iron)
      for (let i = 1; i < 4; i++) k.box(x, 0.852, i * 0.079, 0.023, 0.804, 0.022, iron)
      k.at(x, 0, 0.58, (s * Math.PI) / 2, () => {
        bow(
          k,
          [-s * 0.208, 2.58],
          0.47,
          s < 0 ? [Math.PI / 2, Math.PI] : [0, Math.PI / 2],
          0,
          [0.038, 0.044],
          iron,
          7
        )
        for (let i = -6; i <= 6; i++) k.box(i * 0.08, 3.14, 0, 0.018, 0.126, 0.018, iron)
      })
      bow(
        k,
        [s * 0.35, 2.54],
        0.52,
        s < 0 ? [Math.PI / 2, Math.PI] : [0, Math.PI / 2],
        0.319,
        [0.043, 0.047],
        iron,
        6
      )
      k.box(s * 0.534, 3.326, 0.588, 1.095, 0.062, 1.25, iron, 0, 0, -s * 0.122)
    }
    k.box(0, 3.058, 0.322, 1.842, 0.056, 0.053, iron)
    for (let i = -9; i <= 9; i++) k.box(i * 0.091, 3.16, 0.322, 0.018, 0.206, 0.018, iron)
  })
}

function front(k: Kit, w: number) {
  const lower = light(2.03, 1.13, false)
  const north = [light(2.03, 1.13, true), lower]
  const arch = { x: entry, w: 2.64, head: 6.917, rise: 0.667, sill: 0.39 }
  wall(k, [0, 0], [w, 0], parapet, look, {
    base,
    lights: [
      ...north.map(opening),
      { x: entry, w: arch.w, low: arch.sill, top: arch.head, rise: arch.rise, panes: 'open', deep: 0.065 },
    ],
    more: () => {
      north.forEach((s) => windowLight(k, s))
      // Keep the pale lower blind 12 mm clear of the glass and behind the meeting rail.
      const half = lower.w / 2 - 0.055
      sheet(
        k,
        lower.x - half,
        lower.x + half,
        lower.low + 0.055,
        (lower.low + lower.top) / 2,
        -0.084,
        '#cfd3d6'
      )
      k.box(2.13, 3.897, 0.013, 4.26, 0.089, 0.066, gault.tint)
      voussoirs(k, arch, 0.164, head)
      for (const s of [-1, 1]) k.box(entry + s * 1.53, 6.236, 0.022, 0.48, 0.125, 0.123, coping)
      const upper: Sash = { ...light(arch.w / 2, 1.12, true, 3), rows: [2, 2], top: 6.12 }
      wall(k, [entry - arch.w / 2, 0.065], [entry + arch.w / 2, 0.065], arch.head, look, {
        base: arch.sill - 0.01,
        lights: [opening(upper), { x: arch.w / 2, w: 1.05, low: 0.43, top: 2.8, panes: 'open' }],
        more: () => {
          windowLight(k, upper)
          door(k, arch.w / 2, 0.43, 1.05, 2.8)
        },
      })
      for (const x of [5.98, 13.35]) bay(k, x)
      pipe(k, 4.283, 6.55, 0.05)
      k.box(4.28, 6.53, 0.078, 0.204, 0.164, 0.188, 'metal:#48484a')
      k.box(0.46, 2, 0.012, 0.771, 0.187, 0.04, doorGreen)
      k.sign(0.46, 2, 0.035, 0.74, 0.17, 'Merton Cottage', '#153325', white, 0, {
        border: false,
        height: 0.65,
        pixelsPerMetre: 600,
      })
      porch(k)
    },
  })
}

function end(k: Kit, a: Vec2, b: Vec2, edge: number) {
  const garden = edge === 0 || edge === 2
  const windows: Sash[] = []
  if (edge === 3) {
    windows.push(light(3.27, 1.02, false, 1), light(6.84, 1.33, false), light(4.53, 1.06, true, 1))
  } else if (garden) {
    for (const x of edge === 2 ? [1.58, 4.85, 8.15] : [2.76])
      for (const upper of [false, true]) windows.push(light(x, 1.16, upper))
  } else if (edge === 1) windows.push(light(1.75, 0.82, true, 1))
  else windows.push(light(3.1, 1.13, false), light(3.1, 1.13, true))
  const lights = windows.map(opening)
  if (edge === 3) lights.push({ x: 5.17, w: 0.979, low: 0.26, top: 2.39, panes: 'open' })
  wall(k, a, b, parapet, look, {
    base,
    lights,
    more: (w) => {
      windows.forEach((s) => windowLight(k, s))
      if (edge === 3) {
        door(k, 5.17, 0.26, 0.979, 2.39)
        k.box(5.17, 0.122, 0.084, 1.16, 0.276, 0.316, coping)
        pipe(k, 4.12, 6.92, 0.118)
        k.box(5.83, 3.58, 0.057, 3.47, 0.087, 0.091, 'metal:#383a39')
      }
      if (garden) {
        for (const x of edge === 2 ? [0.16, 3.224, 6.508, w - 0.16] : [0.16, w - 0.16])
          k.box(x, 3.35, 0.04, 0.32, 6.53, 0.1, gault.tint)
        k.box(w / 2, 6.73, 0.046, w, 0.264, 0.111, gault.tint)
        pipe(k, w - 0.5, 6.57, -0.1)
      }
    },
  })
}

export default {
  id: 'w158932437',
  name: 'Merton Cottage',
  partOf: 'w158932436',
  view: [-437.2, -604.6, -411.55, -600.8, 3.4],
  eaves: 7.1,
  roofRise: 0.1,
  wall: gault.tint,
  roof: slates.tint,
  mass(k, site) {
    const [a, b] = [site.points[4], site.points[5]]
    const angle = Math.atan2(a[1] - b[1], b[0] - a[0])
    const c = Math.cos(angle),
      s = Math.sin(angle)
    // Set the bare front slightly in from the outline to allow for the bays.
    const plan = site.points.map(
      ([x, z], i): Vec2 => [
        (x - a[0]) * c - (z - a[1]) * s,
        i === 4 || i === 5 ? 0.12 : -(x - a[0]) * s - (z - a[1]) * c,
      ]
    )
    k.at(a[0], 0, a[1], angle, () => {
      for (const [i, p] of plan.entries()) {
        const q = plan[(i + 1) % 6]
        if (i === 4) on(k, p, q, (w) => front(k, w))
        else end(k, p, q, i)
        on(k, p, q, (w) => {
          k.box(w / 2, 7.235, 0, w + 0.025, 0.081, 0.188, coping)
          k.box(w / 2, 0.018, 0.007, w, 0.46, 0.062, oldGault.tint)
        })
      }
      // The survey gives a nearly level roof behind the parapet. One high patch
      // lies towards the north-east. Red pots show above the right bay.
      for (const indices of [
        [4, 5, 0, 1],
        [4, 1, 2, 3],
      ])
        slope(
          k,
          indices.map((i) => [plan[i][0], parapet, -plan[i][1]]),
          slates
        )
      for (const [x, d] of [
        [3.12, 7.06],
        [12.48, 3.82],
      ]) {
        k.box(x, 7.701, -d, 1.086, 1.12, 0.594, oldGault.tint)
        k.box(x, 8.23, -d, 1.163, 0.158, 0.689, head.tint)
        for (const dx of [-0.345, 0, 0.345]) k.cyl(x + dx, 8.551, -d, 0.116, 0.139, 0.502, 'matte:#ad6652', 8)
      }
    })
    return true
  },
} satisfies BuildingDetail
