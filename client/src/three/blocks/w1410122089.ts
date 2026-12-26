import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, elevation, mix, panel, sheet, stroke, type Point } from './botolphMasonry'
import { both, flatRoof } from './sidneyCourts'
import type { BuildingDetail } from './types'

// An isolated 12 by 25 m outline from the 2025 footprints import, with
// no surveyed roof. The college describes marquee hire on this precise
// lawn. Represent a demountable structure rather than a permanent range.
const fabric = '#ece7da',
  tape = '#f9f6eb',
  edge = '#b2ad9f'
const frame = 'metal:#bebdb4',
  window = 'plateGlass:#e5dfcc'
const height = 2.698,
  peak = 4.734

function curtain(k: Kit, x: number, w: number, base: number) {
  const n = 10
  const line = (i: number, top: boolean): Point => [
    x + w * (i / n - 0.5),
    top ? height : base,
    top ? -0.012 : 0.031 * Math.cos(Math.PI * i),
  ]
  for (let i = 0; i < n; i++)
    sheet(
      k,
      line(i, false),
      line(i + 1, false),
      line(i + 1, true),
      line(i, true),
      fabric,
      i % 2 ? 0.758 : 0.917,
      0.955
    )
  panel(k, x, 0.198, 0.043, w, 0.071, edge)
}

function side(k: Kit, w: number, base: number, open: number[]) {
  const step = w / 5
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * step
    if (!open.includes(i)) curtain(k, x, step, base)
    else {
      panel(k, x, (height + base) / 2, -0.051, step, height - base, window)
      panel(k, x, (0.143 + base) / 2, 0.03, step, 0.143 - base, edge)
      for (const s of both) {
        const u = x + (s * step) / 2
        const a: Point = [u, base, 0.031],
          b: Point = [u, height, 0.031]
        const c: Point = [u - s * 0.944, height, 0.044],
          d: Point = [u - s * 0.219, 1.23, 0.157],
          e: Point = [u - s * 0.461, base, 0.064]
        if (s > 0) sheet(k, e, a, b, d, tape, 0.742, 0.918)
        else sheet(k, a, e, d, b, tape, 0.742, 0.918)
        if (s > 0) k.tri(d, b, c, fabric)
        else k.tri(d, c, b, fabric)
        stroke(k, u - s * 0.178, 1.231, u - s * 0.871, height, 0.111, 0.051, edge)
        k.box(u - s * 0.181, 1.241, 0.094, 0.303, 0.105, 0.119, '#cdb990')
      }
    }
    k.box(x - step / 2, (height + base) / 2, 0.014, 0.091, height - base, 0.121, frame)
    panel(k, x, height - 0.118, 0.106, step, 0.266, tape, 0.786, 1)
    k.box(x, height, 0.043, step, 0.074, 0.146, frame)
  }
}

function gable(k: Kit, w: number, base: number, ground: number, door: boolean) {
  k.tri([-w / 2, height, 0], [w / 2, height, 0], [0, peak, 0], fabric)
  for (const s of both) {
    const x = s * (w / 4 + 0.581)
    curtain(k, x, w / 2 - 1.162, base)
    k.box(s * w * 0.316, (height + base) / 2, 0.034, 0.074, height - base, 0.107, frame)
    k.box(
      (s * w) / 4,
      (height + peak) / 2,
      0.039,
      Math.hypot(w / 2, peak - height) + 0.076,
      0.092,
      0.111,
      tape,
      0,
      0,
      -s * Math.atan2(peak - height, w / 2)
    )
  }
  if (door) {
    const h = height - ground - 0.374
    panel(k, 0, ground + h / 2 + 0.06, -0.048, 2.312, h, window)
    for (const u of [-1.118, 0, 1.118]) k.box(u, ground + h / 2, 0.032, 0.103, h + 0.179, 0.152, frame)
    for (const y of [ground + 0.233, ground + 1.077, ground + h]) k.box(0, y, 0.055, 2.319, 0.132, 0.091, frame)
    for (const s of both) k.box(s * 0.119, ground + 1.131, 0.137, 0.046, 0.361, 0.082, 'metal:#6c6d65')
    panel(k, 0, height - 0.186, 0.02, 2.328, 0.415, fabric)
    k.box(0, ground + 0.021, -0.044, 2.338, 0.108, 0.39, 'flags:#b9b5a8')
  } else curtain(k, 0, 2.324, base)
  k.box(0, height, -0.018, w, 0.121, 0.161, frame)
}

function roof(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2) {
  const point = (i: number, mid: boolean) =>
    at(mix(mid ? a : c, mid ? b : d, i / 10), (mid ? peak : height) - (i % 2 ? 0.054 : 0))
  for (let i = 0; i < 10; i++) {
    sheet(k, point(i, false), point(i + 1, false), point(i + 1, true), point(i, true), i % 2 ? tape : fabric)
    if (i % 2 === 0) k.rod(...point(i, false), ...point(i, true), 0.035, frame, 6)
  }
}

function setting(k: Kit, x: number, z: number) {
  k.cyl(x, 0.521, z, 0.601, 0.601, 0.681, '#d9cfc2', 12)
  k.cyl(x, 0.889, z, 0.973, 0.973, 0.089, '#986f4d', 12)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    k.at(x + 1.129 * Math.sin(a), 0, z + 1.129 * Math.cos(a), a, () => {
      k.box(0, 0.484, 0, 0.461, 0.161, 0.397, edge)
      k.box(0, 0.799, 0.177, 0.447, 0.571, 0.056, fabric)
      for (const s of both) {
        panel(k, s * 0.133, 0.829, 0.212, 0.027, 0.319, edge)
        for (const z of [-0.153, 0.153]) panel(k, s * 0.179, 0.271, z, 0.047, 0.323, fabric)
      }
    })
  }
}

export default {
  id: 'w1410122089',
  name: 'Sidney Sussex, Fellows’ Lawn marquee',
  view: [224.302, -443.209, 205.222, -433.388, 4.05],
  wall: fabric,
  roof: tape,
  eaves: height,
  roofRise: peak - height,
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[0], p[1], (w, base, grade) => gable(k, w, base, grade(0), true))
    elevation(k, site, p[2], p[3], (w, base, grade) => gable(k, w, base, grade(0), false))
    elevation(k, site, p[1], p[2], (w, base) => {
      side(k, w, base, [1, 2, 3])
      for (const x of [-5.157, 0, 5.153]) setting(k, x, -3.173)
      for (const z of [-3.313, -7.616]) {
        for (let i = 0; i < 5; i++) {
          const x = ((i - 2) * w) / 5
          for (let j = 0; j < 6; j++) {
            const u = x + (w / 5) * (j / 6 - 0.5),
              v = u + w / 30
            const h = (n: number) => 3.361 - 0.245 * Math.sin((n * Math.PI) / 6)
            stroke(k, u, h(j), v, h(j + 1), z, 0.022, edge)
            panel(k, u, h(j) - 0.036, z + 0.03, 0.069, 0.077, '!#ffd895')
          }
        }
      }
    })
    elevation(k, site, p[3], p[0], (w, base) => side(k, w, base, [1, 3]))
    flatRoof(k, p, 0.124, 'herringbone:#bb976e')
    const end = mix(p[0], p[1], 0.5),
      other = mix(p[2], p[3], 0.5)
    roof(k, end, other, p[1], p[2])
    roof(k, other, end, p[3], p[0])
    for (const [a, b] of [
      [p[0], p[1]],
      [p[2], p[3]],
    ]) {
      for (const s of both) {
        const foot = s < 0 ? a : b,
          top = mix(a, b, 0.5)
        k.rod(...at(foot, height), ...at(top, peak), 0.053, tape, 6)
      }
    }
    return true
  },
} satisfies BuildingDetail
