import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { shopWindow } from './burleighRowParts'
import { courses, pierced } from './stationOffices'

const cherry = 'enamel:#89102a',
  cream = '#fff5df',
  ink = '#242425',
  steel = 'metal:#c7bbaa',
  dark = 'metal:#36393b',
  print = { border: false, weight: 900, font: 'Arial,sans-serif', height: 0.9 },
  mint = 'enamel:#398553'

// Each bay is glazed once, set within the original brick reveal. The two
// middle lights become closed doors with paired pulls and kick plates.
function shopLights(k: Kit, [l, r]: Vec2, z: number, columns: number, doors = false, foot = 0, top = 2.51) {
  const x = (l + r) / 2,
    w = r - l
  k.at(0, 0, z, 0, () => shopWindow(k, [l, r], [foot, top], { clear: true, frame: dark, panes: columns }))
  if (!doors) return
  for (const s of [-1, 1]) {
    const handle = x + s * 0.107
    k.box(x + (s * w) / (2 * columns), foot + 0.134, z - 0.009, w / columns - 0.05, 0.215, 0.054, dark)
    k.rod(handle, 0.862, z + 0.116, handle, 1.445, z + 0.116, 0.018, steel, 7)
    for (const y of [0.875, 1.432]) k.rod(handle, y, z + 0.116, handle, y, z, 0.017, steel, 7)
  }
  for (const y of [0.75, 1.46])
    for (let u = l + 0.105; u < r; u += 0.14) panel(k, u, y, z - 0.019, 0.031, 0.031, cream)
}

function beans(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y, z, 0.34, 0.34, 0.025, cherry, 20, Math.PI / 2)
  k.sign(x, y + 0.1, z + 0.02, 0.491, 0.119, 'COSTA', 'transparent', cream, 0, print)
  for (const dx of [-0.08, 0, 0.08])
    k.box(x + dx, y - 0.035, z + 0.023, 0.047, 0.115, 0.012, cream, 0, 0, -0.57)
  k.sign(x, y - 0.185, z + 0.02, 0.391, 0.074, 'COFFEE', 'transparent', cream, 0, print)
}

export function costaCorner(k: Kit, w: number, entry: boolean) {
  shopLights(k, [-w / 2, w / 2], 0, entry ? 4 : 2, entry, 0.04, 2.36)
  k.box(0, 2.78, -0.065, w, 0.84, 0.112, cherry)
  if (entry) {
    k.sign(0, 2.87, 0.009, 1.52, 0.356, 'COSTA', 'transparent', cream, 0, print)
    k.sign(0, 2.57, 0.009, 0.87, 0.123, 'COFFEE', 'transparent', cream, 0, print)
  }
}

// Pale floral films obscure the lower part of the windows at Mina.
// The starbursts are printed on the film. Lay their points flat on the pane.
function etching(k: Kit, l: number, r: number, n: number) {
  const w = (r - l) / n
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * w
    panel(k, x, 0.922, -0.212, w - 0.092, 0.961, '#91a19e')
    const point = (a: number, r: number): [number, number, number] => [
      x + r * Math.cos(a),
      0.922 + r * Math.sin(a),
      -0.205,
    ]
    for (let j = 0; j < 16; j++) {
      const a = (j * Math.PI) / 8
      k.tri(point(a - 0.164, 0.24), point(a, 0.462), point(a + 0.164, 0.24), cream)
      k.tri(point(a + 0.164, 0.24), point(a, 0.087), point(a - 0.164, 0.24), cream)
    }
    for (const dx of [-1, 1])
      for (const dy of [-1, 1])
        panel(k, x + dx * (w / 2 - 0.136), 0.922 + dy * 0.385, -0.205, 0.099, 0.099, cream)
  }
}

// One continuous face at Aston House, measured from its surveyed corner.
// January 2024 https://www.geograph.org.uk/photo/7701398 shows the wide
// burgundy fascia, a narrower side light and Mina's black canopy.
export function astonStreet(k: Kit, span: Vec2, base: number, side: boolean, brick: string, red: string) {
  const openings: Vec2[] = side
    ? [
        [0.64, 2.97],
        [3.97, 9.92],
      ]
    : [
        [4.92, 9.71],
        [10.31, 12.12],
        [13.52, 15.51],
        [15.74, 18.76],
        [19.05, 20.77],
        [21.71, 25.07],
        [25.46, 28.9],
        [29.25, 32.77],
      ]
  pierced(k, span, [base, 3.2], [0.086, 2.95], openings, 0.26, brick)
  courses(k, span, [0.55, 1.15, 1.75, 2.35], 0.075, red, openings, [0.086, 2.95], 0.006)
  openings.forEach(([l, r], i) => {
    const x = (l + r) / 2,
      w = r - l
    if (side || i < 2) {
      const sign = side ? i === 1 : i === 0
      const top = sign ? 2.36 : 2.95
      shopLights(k, [l, r], -0.21, sign ? 4 : 2, false, 0.086, top)
      if (sign) {
        k.box(x, 2.655, -0.092, w, 0.59, 0.273, cherry)
        k.sign(x, 2.699, 0.055, 1.42, 0.345, 'COSTA', 'transparent', cream, 0, print)
        if (!side) k.sign(x, 2.453, 0.055, 0.736, 0.104, 'COFFEE', 'transparent', cream, 0, print)
        if (side) beans(k, l + 0.727, 1.913, -0.117)
      }
      return
    }
    const entrance = i === 3
    const panes = entrance ? 4 : i < 5 ? 2 : 3
    shopLights(k, [l, r], -0.21, panes, entrance, 0.086, 2.95)
    if (!entrance) etching(k, l, r, panes)
    if (i < 5 && !entrance) k.box(x, 2.469, -0.205, w, 0.063, 0.112, dark)
    if (entrance) {
      k.box(x, 2.447, -0.147, w, 0.772, 0.11, ink)
      k.box(x, 2.96, 0.5, w + 0.275, 0.086, 1.36, dark)
      k.sign(x, 2.452, -0.081, w - 0.16, 0.37, 'Mina SteakHouse', 'transparent', cream, 0, {
        font: 'Georgia,serif',
        border: false,
      })
    }
  })
  if (side) {
    // Large tilted stacks of takeaway cups screen the northernmost bay.
    panel(k, 1.805, 1.52, -0.285, 2.33, 2.86, '#493236')
    for (const u of [1.17, 2.27])
      k.at(u, 1.42, -0.279, 0, () => {
        for (let i = 0; i < 6; i++) {
          const x = 0.081 * i - 0.17
          k.box(x, -0.92 + i * 0.343, 0.014, 0.73, 0.34, 0.009, cherry, 0, 0, -0.23)
          k.box(x + 0.017, -0.791 + i * 0.343, 0.025, 0.81, 0.056, 0.012, cream, 0, 0, -0.23)
        }
      })
    k.at(10.65, 0, 0.428, Math.PI / 2, () => {
      beans(k, 0, 2.736, 0)
      k.box(0.33, 2.736, 0, 0.23, 0.052, 0.057, dark)
    })
  } else {
    k.box(27.23, 2.722, 0.471, 11.43, 0.092, 1.38, ink, 0.365)
    k.box(27.23, 2.303, 1.113, 11.43, 0.364, 0.068, ink)
    for (const x of [23.49, 27.25, 31.01])
      k.sign(x, 2.31, 1.154, 3.051, 0.155, 'STEAK   SEAFOOD   BURGERS', 'transparent', cream, 0, {
        border: false,
        font: 'Georgia,serif',
      })
  }
}

// Co-op in June 2016, https://www.geograph.org.uk/photo/4981582
export function coopWindow(k: Kit, [l, r]: Vec2, foot: number, entry: boolean) {
  const x = (l + r) / 2
  shopLights(k, [l, r], -0.21, entry ? 4 : 2, entry, foot, 2.397)
  k.box(x, 2.66, -0.13, r - l, 0.524, 0.22, mint)
  k.sign(x, 2.658, -0.009, 1.12, 0.304, 'Co-op', 'transparent', cream, 0, print)
}

export function coopCorner(k: Kit, w: number) {
  shopLights(k, [-w / 2, w / 2], 0, 2, false, 0.15, 3.2)
  k.box(0, 2.603, -0.07, w - 0.08, 0.433, 0.021, mint)
  for (const y of [0.792, 1.381])
    for (let u = 0.113; u < w; u += 0.139) panel(k, u - w / 2, y, -0.019, 0.04, 0.04, cream)
}
