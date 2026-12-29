import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { panel } from '../wallPanel'
import { collegeGlazing } from './collegeGlazing'
import { battlements, brick, dress } from './queensLane'
import type { BuildingDetail } from './types'

// John Sutton's Queens’ Lane views, 21 February 2014 and 16 December 2022.
// https://www.geograph.org.uk/photo/3856475
// https://www.geograph.org.uk/photo/3856464
// https://www.geograph.org.uk/photo/7362975
const old = 'mixedStock:#bfa4a5:#8d8077:0.76'
const breast = 'mixedStock:#d9b4ac:#a99680:0.82'
const fired = 'brick:#dbb1ae:#a08577:0.92'
const trim = limestone('#bfb9ac', 0.16)
const hood = limestone('#d3d1c9')
const stained = limestone('#a9a69f', 0.36)
const plinth = 0.875
type Point = [number, number, number]

// Darkened lower courses on both the wall and the projecting breasts.
// Keep the Flemish bond on one metre grid through the change of tone.
function masonry(k: Kit, x: number, z: number, w: number, h: number, finish: string) {
  // Material-colour exports need one tint per triangle.
  if (k.scope === 'building') return panel(k, x, h / 2, z, w, h, finish)
  // Patchy weathering across several courses. The soot line is much more
  // distinct on the breast in Sutton's close view than between the lights.
  const n = Math.ceil(w / 1.35)
  const patina = (u: number, y: number) => 1 + 0.18 * Math.sin(2.1 * u + y) + 0.12 * Math.cos(u - 2.3 * y)
  const belt = (y: number, t: number, lo: number, hi: number) => {
    for (let i = 0; i < n; i++) {
      const l = x + w * (i / n - 0.5),
        r = x + w * ((i + 1) / n - 0.5)
      const a: Point = [l, y, z],
        c: Point = [r, t, z]
      const a0 = lo * patina(l, y),
        b0 = lo * patina(r, y),
        c0 = hi * patina(r, t),
        d0 = hi * patina(l, t)
      k.tri(a, [r, y, z], c, finish, undefined, [a0, b0, c0])
      k.tri(a, c, [l, t, z], finish, undefined, [a0, c0, d0])
    }
  }
  const dark = finish === breast ? 0.54 : 0.77
  belt(0, 3.08, 0.42, dark)
  belt(3.08, 3.48, dark, 1.08)
  belt(3.48, 6.42, 1.08, 0.88)
  belt(6.42, h, 0.88, 0.79)
}

function stack(k: Kit, x: number, cap: number, w: number) {
  k.box(x, 5.07, -0.108, w, 10.24, 1.028, breast)
  masonry(k, x, 0.418, w, 10.19, breast)
  k.box(x, plinth, -0.108, w + 0.095, 0.16, 1.118, trim)
  k.box(x, 3.484, -0.108, w + 0.046, 0.065, 1.076, old)
  k.box(x, 10.21, -0.108, (w + 1.69) / 2, 0.153, 0.949, breast)
  k.box(x, 10.36, -0.108, 1.69, 0.15, 0.817, breast)

  // Wrap the brick courses around the eight faces at their true lengths.
  // The three flues separate at the parapet, below the projecting caps.
  for (const j of [-1, 0, 1]) {
    const u = x + j * 0.547,
      z = -0.068,
      top = cap - 0.33
    const corner = (i: number, y: number): Point => {
      const a = ((i + 0.5) * Math.PI) / 4
      return [u + 0.27 * Math.sin(a), y, z + 0.27 * Math.cos(a)]
    }
    const step = 0.54 * Math.sin(Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const a = corner(i, 10.42),
        c = corner(i + 1, top)
      const s = u + step * i
      k.tri(a, corner(i + 1, 10.42), c, fired, [
        [s, 10.42],
        [s + step, 10.42],
        [s + step, top],
      ])
      k.tri(a, c, corner(i, top), fired, [
        [s, 10.42],
        [s + step, top],
        [s, top],
      ])
    }
    k.cyl(u, 10.511, z, 0.294, 0.294, 0.158, old, 8)
    k.cyl(u, cap - 0.303, z, 0.318, 0.318, 0.098, old, 8)
    k.cyl(u, cap - 0.209, z, 0.28, 0.28, 0.094, 'stone:#b89a88', 8)
    k.cyl(u, cap - 0.081, z, 0.095, 0.095, 0.163, 'matte:#743d32', 8)
  }
}

// Run brick courses around a segmental relieving arch. The header joints
// fan out above the stone hood while the infill keeps its horizontal beds.
function relievingArch(k: Kit, x: number, y: number, single: boolean) {
  const radius = single ? 0.367 : 0.68,
    sweep = single ? 1.3 : 1.25
  const arch = y < 4 ? 'brick:#9db6c4:#635e5a:0.88' : 'brick:#adb6b5:#75695f:0.87'
  const centre = y - radius * Math.cos(sweep)
  const point = (a: number, r: number): Point => [x + r * Math.sin(a), centre + r * Math.cos(a), 0.03]
  for (let i = -5; i < 5; i++) {
    const a = (i * sweep) / 5,
      b = ((i + 1) * sweep) / 5
    const l = a * (radius + 0.11),
      r = b * (radius + 0.11)
    const p = point(a, radius),
      q = point(b, radius + 0.22)
    k.tri(p, point(b, radius), q, arch, [
      [0, l],
      [0, r],
      [0.22, r],
    ])
    k.tri(p, q, point(a, radius + 0.22), arch, [
      [0, l],
      [0.22, r],
      [0.22, l],
    ])
  }
}

function lights(k: Kit, x: number, y: number, single: boolean) {
  const ground = y < 3,
    upper = y > 8,
    h = upper ? 1.22 : ground ? 1.36 : 1.683,
    n = single ? 1 : 2,
    pitch = 0.816,
    w = pitch * n + 0.137,
    head = y + h / 2 + 0.156
  for (let i = 0; i <= n; i++) {
    const u = x + (i - n / 2) * pitch
    const jamb = ground ? (i === 0 ? trim : hood) : stained
    k.box(u, y, 0.074, 0.137, h, 0.136, jamb)
    if (i === n) continue
    if (ground) {
      // Sutton's close-up shows six rows with a finer grid in the single light.
      collegeGlazing(k, u + pitch / 2, y, 0.052, pitch - 0.135, h, {
        style: 'leaded',
        seed: u * 13,
        cols: single ? 4 : 3,
        rows: 6,
        skyRows: 0,
      })
    } else k.box(u + pitch / 2, y, 0.038, pitch - 0.135, h, 0.029, 'lattice:#dee2e3')
  }
  k.box(x, y - h / 2 - 0.055, 0.079, w + 0.045, 0.11, 0.169, ground ? hood : trim)
  k.box(x, head - 0.094, 0.073, w, 0.124, 0.146, ground ? trim : stained)
  k.box(x, head, 0.122, w + 0.19, 0.064, 0.254, hood)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 + 0.049)
    k.box(u, head - 0.154, 0.105, 0.092, 0.27, 0.218, trim)
    k.box(u + s * 0.05, head - 0.302, 0.104, 0.19, 0.062, 0.216, trim)
  }
  if (!upper) relievingArch(k, x, head + 0.06, single)
}

// Walnut Tree Court, east range of 1617–19. The third floor dates to
// c. 1780 and the crenellation to 1823. Flues rise between paired lights.
// https://www.greatercambridgeplanning.org/media/hovnqyd5/queen-s-land-and-king-s-lane.pdf#page=2
// https://theedkins.co.uk/jo/walks/laqueensb.jpg
export default {
  id: 'w148215565',
  name: 'Queens’ College Walnut Tree Court',
  view: [-81.55, 136.4, -89.57, 139.04, 4.5],
  eaves: 10.1,
  wall: brick,
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) < 0.94 || w < 30) return false
    masonry(k, 0, 0.012, w, h, old)
    battlements(k, 0, w, h + 0.218, -0.081)
    k.box(0, h - 0.184, 0.036, w, 0.136, 0.187, dress)
    k.box(0, plinth, 0.036, w, 0.16, 0.181, trim)

    // Distances north from the projecting stair. Keep the first three
    // survey returns. The fourth group behind the vestry is photo-estimated.
    for (const [d, cap] of [
      [4.24, 13.685],
      [12.4, 13.66],
      [19.61, 12.874],
      [27.86, 12.84],
    ]) {
      stack(k, d - w / 2, cap, d === 12.4 ? 2.32 : 1.82)
    }
    // The northern gap shows a pair flanked by narrower lights. The exact
    // location of the closer photographed single-and-pair bay is uncertain.
    for (const y of [1.98, 4.784, 8.337]) {
      for (const d of [1.65, 6.851, 9.883, 23.84, 29.894]) lights(k, d - w / 2, y, false)
      for (const d of [21.75, 25.9]) lights(k, d - w / 2, y, true)
      lights(k, (y < 8 ? 14.6 : 14.759) - w / 2, y, y < 8)
      lights(k, (y < 8 ? 16.98 : 17.244) - w / 2, y, false)
    }
    return true
  },
} satisfies BuildingDetail
