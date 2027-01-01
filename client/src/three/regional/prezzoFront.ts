import type { Kit } from '../kit'
import { shopfront, type Pane } from './bridgeLaneParts'
import type { Point } from './magdaleneRiver'

// Two blue fronts meeting at the river corner of 32 Bridge Street.
// https://www.prezzo.co.uk/restaurants/cambridge/
// The freestanding signs and tables are drawn separately, at pavement level.
const blue = 'enamel:#0565ae',
  edge = 'enamel:#034779',
  ivory = '#e9ddc7',
  cloth = '#eeeadd',
  ink = 'metal:#21242b'
const type = { border: false, height: 0.82, weight: 700, pixelsPerMetre: 425 }
const head = 3.044,
  high = 3.921

function lettering(k: Kit, x: number, w: number) {
  k.sign(x, 3.468, 0.146, w, 0.367, 'PREZZO ITALIAN', 'transparent', '#fff1de', 0, type)
  for (const s of [-1, 0, 1]) {
    const p = x + s * w * 0.423
    k.cyl(p, 3.87, 0.181, 0.063, 0.076, 0.094, ink, 7)
    k.rod(p, 3.832, 0.181, p, 4.031, 0.372, 0.018, ink, 5)
    k.rod(p, 4.031, 0.372, p, 4.006, 0.522, 0.018, ink, 5)
    k.rod(p, 4.006, 0.522, p, 3.849, 0.616, 0.018, ink, 5)
    k.cyl(p, 3.781, 0.616, 0.089, 0.125, 0.147, ink, 8)
    k.cyl(p, 3.703, 0.616, 0.111, 0.104, 0.019, 'light:#ffeda8', 8)
  }
}

function blind(k: Kit, l: number, r: number) {
  const front = 1.504,
    top = 3.064,
    low = 2.653
  const n = 2 * Math.round((r - l) / 0.164)
  for (let i = 0; i < n; i++) {
    const a = l + ((r - l) * i) / n,
      b = a + (r - l) / n
    const pts: Point[] = [
      [a, low, front],
      [b, low, front],
      [b, top, 0.184],
      [a, top, 0.184],
    ]
    for (const [x, y, z] of [
      [0, 1, 2],
      [0, 2, 3],
      [1, 0, 2],
      [2, 0, 3],
    ])
      k.tri(pts[x], pts[y], pts[z], i % 2 ? blue : cloth)
  }
  k.box((l + r) / 2, top + 0.019, 0.161, r - l + 0.049, 0.082, 0.128, ink)
  k.box((l + r) / 2, low - 0.049, front, r - l + 0.032, 0.125, 0.045, blue)
  for (const x of [l + 0.055, r - 0.055]) k.rod(x, 2.584, 0.103, x, low, front - 0.037, 0.017, ink, 5)
}

function menu(k: Kit, x: number, w: number) {
  k.box(x, 1.625, 0.02, w, 2.941, 0.064, ivory)
  k.box(x, 1.584, 0.062, w * 0.69, 0.736, 0.059, blue)
  k.box(x, 1.584, 0.094, w * 0.594, 0.668, 0.016, '#f6ebd8')
  for (let i = 0; i < 9; i++)
    k.box(x - 0.019, 1.793 - i * 0.048, 0.106, w * (i % 3 ? 0.464 : 0.31), 0.013, 0.007, '#635c56')
}

// Thin ivory reveals on the dining side. The blue glazing sits in
// front of the rear faces so that both halves of the room see outside.
function blueFront(k: Kit, l: number, r: number, base: number, foot: number, bays: Pane[]) {
  shopfront(k, l, r, base, blue, bays, { foot, head, high, low: 3.09, panel: ivory, clear: true })
  let start = l
  for (const p of bays) {
    if (p.l > start) k.box((p.l + start) / 2, 1.491, -0.18, p.l - start, 3.679, 0.266, ivory)
    if (p.sill) k.box((p.l + p.r) / 2, foot + p.sill / 2, -0.162, p.r - p.l, p.sill, 0.253, ivory)
    start = p.r
  }
  k.box((start + r) / 2, 1.491, -0.18, r - start, 3.679, 0.266, ivory)
  k.box((l + r) / 2, 3.155, -0.194, r - l, 0.218, 0.259, ivory)
}

export function prezzoStreet(k: Kit, w: number, base: number) {
  blueFront(k, 0, w, base, 0, [
    { l: 0.73, r: 4.229, bays: 4, sill: 0.628 },
    { l: 5.289, r: 7.154, bays: 2, door: true },
    { l: 7.759, r: w - 0.407, bays: 4, sill: 0.628 },
  ])
  for (const x of [2.548, 9.564]) blind(k, x - 1.945, x + 1.945)
  lettering(k, 6.129, 2.783)
  menu(k, 4.755, 0.985)
  k.sign(9.663, 3.391, 0.147, 1.995, 0.123, 'HOME OF THE ITALIAN CLASSICS', 'transparent', cloth, 0, type)
}

export function prezzoRiver(k: Kit, base: number) {
  blueFront(k, 15.5, 30, Math.min(-0.34, base), -0.29, [
    { l: 16.116, r: 18.94, bays: 3, sill: 0.611 },
    { l: 19.28, r: 20.968, bays: 2, door: true },
    { l: 22.416, r: 24.157, bays: 2, sill: 0.627 },
    { l: 25.264, r: 29.283, bays: 5, sill: 0.627 },
  ])
  for (const [l, r] of [
    [15.824, 21.158],
    [22.301, 29.47],
  ]) {
    lettering(k, (l + r) / 2, 3.168)
    blind(k, l, r)
  }
  k.box(21.693, 1.904, 0.045, 1.337, 4.085, 0.198, 'matte:#ede0c6')
  k.box(24.742, 1.451, 0.037, 0.896, 3.216, 0.193, ivory)
  k.box(28.321, 4.339, 0.035, 0.785, 0.195, 0.055, 'stone:#eee6d7')
  k.sign(28.321, 4.337, 0.067, 0.719, 0.112, 'QUAYSIDE', 'transparent', '#454342', 0, type)
}
