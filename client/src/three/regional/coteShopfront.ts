import type { Kit } from '../kit'
import { stripedAwning } from './bridgeLaneParts'
import { plate, rect, type Point } from './magdaleneRiver'

// 21–24 Bridge Street, after the 2024 refit.
// https://www.cote.co.uk/restaurant/cambridge
// https://commons.wikimedia.org/wiki/File:1121967_II_21,_22,_23,_24,_BRIDGE_STREET_Cambridge_20250614_0001.jpg
const blue = 'matte:#194e81',
  ink = 'enamel:#112b39',
  white = '#ede8db',
  gold = 'metal:#bb9456'
const face = { border: false, font: 'Arial, sans-serif', height: 0.83, weight: 600, pixelsPerMetre: 410 }

// Plain lettering following the slope of the two signed blinds.
export function coteBlind(k: Kit, l: number, r: number, tall: boolean, signed: boolean) {
  const top = tall ? 3.925 : 3.347,
    drop = tall ? 0.903 : 0.752,
    out = tall ? 1.532 : 1.383
  stripedAwning(k, l, r, top, out, drop, blue, true)
  if (!signed) return
  const position = (x: number, y: number, up: number): Point => {
    const d = 0.72 - 0.793 * y
    return [(l + r) / 2 + x, top - drop * d + up, 0.1 + (out - 0.1) * d]
  }
  function panel(a: number, b: number, c: number, d: number, w: number, back = false) {
    const normal = Math.hypot(c - a, d - b),
      dx = ((d - b) * w) / (2 * normal),
      dy = ((a - c) * w) / (2 * normal)
    const point = (x: number, y: number) => position(x, y, back ? 0.005 : 0.009)
    const u = point(a + dx, b + dy),
      v = point(c + dx, d + dy),
      s = point(c - dx, d - dy),
      t = point(a - dx, b - dy)
    k.tri(u, v, s, back ? blue : white)
    k.tri(u, s, t, back ? blue : white)
  }
  panel(-0.674, 0, 0.674, 0, 0.444, true)
  for (const x of [-0.341, -0.106]) {
    const angle = x < -0.2 ? 0.713 : 0
    const arc = (i: number) => angle + ((Math.PI - angle) * i) / 7
    for (let i = 0; i < 14; i++)
      panel(
        x + 0.088 * Math.cos(arc(i)),
        0.082 * Math.sin(arc(i)),
        x + 0.088 * Math.cos(arc(i + 1)),
        0.082 * Math.sin(arc(i + 1)),
        0.021
      )
  }
  for (const s of [-1, 1]) {
    panel(-0.106, 0.147, -0.106 + s * 0.067, 0.105, 0.017)
    panel(s * 0.607, -0.168, s * 0.607, 0.168, 0.023)
  }
  for (const y of [-0.083, 0, 0.083]) panel(0.264, y, 0.421, y, 0.019)
  panel(0.264, -0.09, 0.264, 0.09, 0.02)
  panel(0.024, 0.083, 0.208, 0.083, 0.023)
  panel(0.116, 0.083, 0.116, -0.09, 0.022)
}

export function coteBoard(k: Kit) {
  k.at(5.35, 5.08, 0.636, Math.PI / 2, () => {
    k.box(0, 0.631, 0.01, 1.364, 0.041, 0.045, ink)
    k.rod(0.644, 0.914, 0, 0.241, 0.641, 0, 0.011, ink, 5)
    k.box(0.612, 0.618, 0, 0.04, 0.711, 0.166, ink)
    for (const s of [-1, 1]) k.box(s * 0.209, 0.544, 0, 0.029, 0.242, 0.039, ink)
    k.box(0, 0, 0, 0.817, 1.062, 0.07, ink)
    for (const a of [0, Math.PI])
      k.at(0, 0, 0, a, () => {
        k.sign(0, 0.047, 0.041, 0.651, 0.177, 'CÔTE', 'transparent', '#ecd6aa', 0, face)
        for (const s of [-1, 1]) k.box(0, s * 0.467, 0.044, 0.761, 0.009, 0.006, gold)
      })
  })
}

export function coteMenu(k: Kit, x: number, h: number) {
  k.box(x, h, 0.061, 0.399, 0.792, 0.095, gold)
  k.box(x, h, 0.115, 0.334, 0.713, 0.025, white)
  k.sign(x, h + 0.249, 0.132, 0.223, 0.063, 'CÔTE', 'transparent', '#132639', 0, face)
  for (let i = 0; i < 10; i++)
    k.box(x, h + 0.148 - i * 0.042, 0.129, i % 4 === 0 ? 0.156 : 0.263, 0.008, 0.004, '#596674')
}

// Roller blinds, pendant globes and the short café curtains on brass rails.
export function coteGlass(k: Kit, l: number, r: number, head: number, n: number, curtain = true) {
  const w = r - l,
    x = (l + r) / 2
  k.box(x, head - 0.577, -0.269, w - 0.024, 0.457, 0.037, '#b9ad97')
  k.box(x, head - 0.814, -0.253, w - 0.025, 0.022, 0.044, white)
  const h = head > 3 ? 2.036 : 1.825
  for (let i = 0; i < n; i++) {
    const u = l + ((i + 0.5) * w) / n
    k.box(u, (h + head) / 2, -0.645, 0.012, head - h + 0.14, 0.012, ink)
    k.cyl(u, h + 0.105, -0.645, 0.034, 0.041, 0.065, gold, 6)
    k.ball(u, h, -0.645, 0.118, 0.122, 0.118, 'light:#ffdc9f')
    k.sign(u, 1.165, -0.116, 0.235, 0.072, 'CÔTE', 'transparent', '#e0c590', 0, face)
  }
  if (!curtain) return
  k.box(x, 1.089, -0.291, w, 0.023, 0.026, gold)
  const count = Math.round(w / 0.138),
    sw = (w - 0.09) / count
  for (let j = 0; j < count; j++) {
    const a = l + 0.045 + sw * j
    plate(k, rect(a, 0.627, a + sw - 0.002, 1.128), [], j % 2 ? '#cabfae' : '#dcd5c5', -0.326)
    if (j % 2 === 0) k.box(a + 0.046, 1.093, -0.29, 0.045, 0.044, 0.067, '#52473b')
  }
}
