import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, ashlar, iron, pipe, quad, slate } from './oldPress'
import { basement, courses, courtEave, grille, heights, railing, sash, sills, stock } from './oldPressCourt'

// Blore's north range, photographed from under the southern link in
// the 2008 site analysis, photo 14. The last two bays bridge the drive.
// https://www.greatercambridgeplanning.org/media/cc4dc5wr/mill-lane-site-analysis.pdf#page=24
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=48
const opening = 4.312
const offset = 0.42
const high = courtEave + offset
const depth = 5.514

function creeper(k: Kit) {
  // Trails crossing the upper sill from the east wall, avoiding the glass.
  for (const [x, y, dx, dy, n] of [
    [11.192, 4.74, -0.083, 7.18, 32],
    [11.123, 7.422, -4.56, 0.68, 22],
    [10.96, 11.84, -2.55, -0.748, 14],
    [10.91, 8.208, -2.287, 1.176, 12],
  ]) {
    k.rod(x, y, 0.183, x + dx, y + dy, 0.194, 0.033, '#624634', 5)
    for (let i = 0; i < n; i++) {
      const u = x + (dx * i) / n + 0.159 * Math.sin(4.09 * i),
        v = y + (dy * i) / n + 0.161 * Math.cos(i * 1.71),
        z = 0.197 + 0.022 * (i % 4)
      const r = 0.268 + 0.048 * (i % 3)
      const tint = i % 3 ? 'xuLeaves:#6b7439' : 'xuLeaves:#854331'
      k.tri([u - r, v - r, z], [u + r, v - r, z + 0.019], [u + r, v + r, z], tint, [
        [0, 0],
        [1, 0],
        [1, 1],
      ])
      k.tri([u - r, v - r, z], [u + r, v + r, z], [u - r, v + r, z - 0.02], tint, [
        [0, 0],
        [1, 1],
        [0, 1],
      ])
    }
  }
}

function court(k: Kit, w: number) {
  k.at(0, offset, 0, 0, () => {
    courses(k, w)
    const pitch = (w - 0.311) / 11
    for (let i = -5; i <= 5; i++) {
      const x = i * pitch - 0.101
      for (const j of [1, 2]) sash(k, x, sills[j], heights[j], (i + j) % 3 ? 'glass:#60707d' : 'glass:#697884')
    }
    for (let i = 0; i < 5; i++) {
      const x = -10.096 + i * 4.075
      sash(k, x, sills[0], heights[0], i === 3 ? 'glass:#70545a' : 'glass:#52606c', 1.264)
      basement(k, x, 0.312, 1.294)
    }
    k.box(-1.972, 0.583, 0.037, 18.968, 0.155, 0.151, aged)
    railing(k, -1.921, 18.831, -0.549, 0.549)
    pipe(k, -4.949, 11.54, -0.344)
    pipe(k, 7.173, 11.556, -0.594)
  })
  creeper(k)
}

function gateway(k: Kit, w: number) {
  for (const x of [-1, 1])
    k.box(x * (w / 2 + 0.096), opening / 2 - 0.129, 0.012, 0.231, opening + 0.304, 0.287, aged)
  k.box(0, opening - 0.042, 0.061, w + 0.57, 0.195, 0.286, ashlar)
  k.box(0, opening - 0.163, 0.006, w + 0.266, 0.078, 0.248, iron)
  // The current collision surface spans the private undercroft. Keep
  // the sight line through it, with closed leaves at both ends.
  k.at(0, 0, -0.072, 0, () => grille(k, w, opening - 0.211))
}

export default {
  id: 'w136330922',
  name: 'Blore’s north range and Silver Street passage',
  view: [3.568, 228.756, -3.6, 208.528, 5.445],
  wall: stock,
  roof: slate,
  eaves: high,
  roofRise: 1.196,
  mass(k, { points }) {
    const [x, z] = points[4],
      [u, v] = points[1]
    const w = Math.hypot(u - x, v - z)
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      // Front and rear openings are offset along the skewed east wall.
      const front = 9.664,
        rear = 9.402,
        clear = 3.379
      const a = -w / 2,
        b = 7.628
      k.box((a + b) / 2, (high - 0.339) / 2, -depth / 2, b - a, high + 0.339, depth, stock)
      k.box(9.429, (high + opening) / 2, -depth / 2 + 0.012, 3.663, high - opening, depth - 0.018, stock)
      for (const s of [-1, 1]) {
        const centre = (rear + front) / 2 + s * (clear / 2 + 0.122)
        k.box(
          centre,
          (high - 0.29) / 2,
          -depth / 2,
          0.256,
          high + 0.29,
          depth - 0.057,
          stock,
          0,
          Math.atan2(front - rear, depth)
        )
      }
      k.box(7.742, 1.998, -0.146, 0.251, 4.57, 0.319, stock)
      k.at(front, 0, 0, 0, () => gateway(k, clear))
      k.at(rear, 0, -depth, Math.PI, () => {
        gateway(k, clear)
        for (const y of [5.251, 8.969]) {
          for (const s of [-1, 1]) sash(k, s * 0.955, y, 2.201, 'glass:#536574')
          k.box(0, y - 0.104, 0.039, 3.941, 0.127, 0.193, ashlar)
        }
      })
      const ridge = high + 1.196
      quad(k, [a, high, 0], [w / 2, high, 0], [11.366, ridge, -2.75], [a, ridge, -2.75], slate)
      quad(k, [a, ridge, -2.75], [11.366, ridge, -2.75], [11.264, high, -depth], [a, high, -depth], slate)
      k.at(a, 0, 0, -Math.PI / 2, () => k.tri([-depth, high, 0], [0, high, 0], [-2.75, ridge, 0], stock))
      k.at(w / 2, 0, 0, Math.PI / 2 + Math.atan2(0.247, depth), () =>
        k.tri([0, high, 0], [depth, high, 0], [2.75, ridge, 0], stock)
      )
      k.box(-0.037, ridge, -2.75, w - 0.178, 0.103, 0.157, iron)
      court(k, w)
    })
    return true
  },
} satisfies BuildingDetail
