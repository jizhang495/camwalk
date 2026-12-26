import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { plate, type Point } from '../regional/magdaleneRiver'
import { rect } from '../regional/mitreParts'
import { axes } from '../regional/quaysidePlan'
import { paveWay } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// 5–7 Portugal Place, a showroom and offices of 1939: large buff tiles, a wide
// steel shop window set back under a dark band, and a clerestory that runs the
// whole length below a deep grey fascia.
// https://commons.wikimedia.org/wiki/File:7-9_Portugal_Place,_Cambridge.jpg
// https://www.geograph.org.uk/photo/6254820
// Yard side with its blue door and red brick corner:
// https://www.geograph.org.uk/photo/8005709 (28 March 2025)
// Heights follow the 2022 lidar surface. The far rear walls are estimates.
const tile = 'render:#d3b697',
  joint = '#b89c80',
  steel = 'enamel:#3c4146',
  fascia = 'enamel:#565d63',
  top = 7.85,
  render = 'render:#8c8b86',
  red = 'stock:#b98c7c'

/** Joints of the tile slabs over part of the wall. */
function joints(k: Kit, l: number, r: number, low: number, high: number, z = 0.004) {
  const rows = Math.max(1, Math.round((high - low) / 0.46)),
    h = (high - low) / rows
  for (let i = 1; i < rows; i++) k.box((l + r) / 2, low + i * h, z, r - l, 0.009, 0.006, joint)
  for (let i = 0; i < rows; i++)
    for (let x = l + (i % 2 ? 0.46 : 0.92); x < r - 0.1; x += 0.92)
      k.box(x, low + (i + 0.5) * h, z, 0.009, h, 0.006, joint)
}

const model: BuildingDetail = {
  id: 'w172399436',
  name: '5–7 Portugal Place',
  view: [62.6, -582.2, 67.4, -576.8, 4],
  wall: tile,
  roof: 'matte:#74777a',
  eaves: top,
  mass(k, site) {
    const p = site.points
    if (p.length !== 7) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.5 : -0.12,
      F = axes(p[5], p[6]),
      w = F.w,
      level = foundationLevel(site)
    along(k, p[5], p[6], () => {
      paveWay(k, 0, w, 0, 'flags:#b7ae9e', 1)
      const g = inStreet ? walkHeight(...F.map([w / 2, -0.4])) - level : 0
      const [sill, head, band] = [g + 0.72, g + 3.05, g + 3.3],
        [low, high] = [5.45, 6.75],
        [l, r] = [2.05, w - 0.3],
        back = -0.5
      // Tiles between the band and the clerestory, on the plinth, the pier and the right-hand end.
      plate(k, rect(0, band, w, low), [], tile)
      joints(k, 0, w, band, low)
      plate(k, rect(l, base, w, sill), [], tile)
      joints(k, l, w, g + 0.2, sill)
      plate(k, rect(r, sill, w, head), [], tile)
      k.box((l + w) / 2, g + 0.06, 0.12, w - l + 0.1, 0.24, 0.42, 'flags:#7d7a74')
      // The end of the pier is rounded towards the window.
      const bend = 7,
        [a, b] = [1.12, l]
      const turn: Vec2[] = [
        [a, -0.02],
        ...Array.from({ length: bend + 1 }, (_, i): Vec2 => {
          const t = ((i / bend) * Math.PI) / 2
          return [b - 0.42 + 0.42 * Math.sin(t), -0.44 + 0.42 * Math.cos(t)]
        }),
        [b, back],
      ]
      let run = 0
      for (let i = 1; i < turn.length; i++) {
        const [[x, z], [u, v]] = [turn[i - 1], turn[i]],
          next = run + Math.hypot(u - x, v - z)
        k.tri([x, base, z], [u, base, v], [u, head, v], tile, [
          [run, 0],
          [next, 0],
          [next, head - base],
        ])
        k.tri([x, base, z], [u, head, v], [x, head, z], tile, [
          [run, 0],
          [next, head - base],
          [run, head - base],
        ])
        run = next
      }
      for (let y = g + 0.46; y < head; y += 0.46)
        k.box((a + b - 0.42) / 2, y, -0.016, b - a - 0.42, 0.009, 0.008, joint)
      k.box(a, (base + head) / 2, (back - 0.12) / 2, 0.02, head - base, 0.6, tile)
      // Soffit and dark band over the set back front.
      k.box(w / 2, (head + band) / 2, -0.3, w, band - head, 0.68, steel)
      k.box(w / 2, head - 0.01, -0.3, w - 0.1, 0.03, 0.62, '#8f8a80')

      // Shop window with a transom and posts.
      k.box((l + r) / 2, (sill + head) / 2, back - 1.6, r - l, head - sill, 0.04, 'matte:#a7a59c')
      k.box(l + 2.2, sill + 1.1, back - 1.57, 1.3, 0.9, 0.02, 'matte:#77848c')
      k.box(l + 5.6, sill + 1.1, back - 1.57, 0.9, 2, 0.02, 'matte:#6f6a62')
      k.box((l + r) / 2, head - 0.02, back - 0.8, r - l, 0.04, 1.6, 'matte:#c9c7be')
      k.box((l + r) / 2, sill - 0.03, back - 0.75, r - l, 0.05, 1.7, '#8b8378')
      k.box((l + r) / 2, sill - 0.01, -0.24, r - l, 0.06, 0.56, tile)
      k.box((l + r) / 2, (sill + head) / 2, back, r - l, head - sill, 0.014, 'plateGlass:#a1b7be')
      const posts = [l, l + 0.75, l + 3.35, l + 5.95, r]
      for (const x of posts) k.box(x, (sill + head) / 2, back + 0.03, 0.06, head - sill, 0.1, steel)
      for (const y of [sill + 0.03, head - 0.62, head - 0.04])
        k.box((l + r) / 2, y, back + 0.03, r - l, 0.055, 0.09, steel)
      k.box((l + r) / 2, sill + 0.62, back + 0.012, r - l, 0.2, 0.008, '#c9d3cf')
      for (const s of [l + 1.1, l + 4.4, l + 7]) {
        k.box(s, sill + 0.36, back - 0.8, 1.3, 0.05, 0.6, '#cbb48f')
        k.box(s + 0.2, sill + 0.55, back - 0.8, 0.5, 0.33, 0.04, '#34383b')
      }
      // Grey door beside No. 8, under a small light.
      k.box(0.57, g + 1.06, back - 0.04, 0.92, 2.12, 0.05, 'enamel:#626a72')
      k.box(0.57, g + 2.56, back - 0.03, 0.9, 0.8, 0.03, 'glass:#4a5660')
      for (const x of [0.08, 1.06]) k.box(x, (g + head) / 2, back, 0.08, head - g, 0.12, steel)
      k.box(0.57, g + 2.16, back, 0.94, 0.07, 0.12, steel)
      k.box(0.94, g + 1.05, back + 0.02, 0.03, 0.3, 0.05, 'metal:#a7a9a8')
      k.box(1.3, g + 1.45, 0, 0.13, 0.34, 0.03, '#d6d4cd')

      // Clerestory in one line, with thin posts.
      k.box(w / 2, (low + high) / 2, -0.12, w, high - low, 0.03, 'glass:#5d6c78')
      const n = 11
      for (let i = 0; i <= n; i++) {
        const x = 0.04 + ((w - 0.08) * i) / n
        k.box(x, (low + high) / 2, -0.06, 0.06, high - low, 0.12, steel)
        // Blinds behind every pane.
        if (i < n)
          for (let j = 0; j < 5; j++)
            k.box(x + 0.12 + j * 0.18, (low + high) / 2, -0.1, 0.13, high - low - 0.12, 0.006, 'matte:#9aa3a6')
      }
      k.box(w / 2, low - 0.02, 0.03, w + 0.02, 0.09, 0.2, steel)
      k.box(w / 2, (high + top) / 2, -0.02, w + 0.06, top - high, 0.24, fascia)
      k.box(w / 2, top + 0.03, -0.05, w + 0.1, 0.07, 0.36, steel)
    })
    // The sides and the rear. The low lock-ups hide the foot of the west wall.
    along(k, p[6], p[0], (v) => {
      const door = rect(v - 3.1, 3.15, v - 2.05, 5.3)
      plate(k, rect(0, base, v - 0.45, top), [door], render)
      plate(k, rect(v - 0.45, base, v, top), [], red)
      k.box(v - 2.575, 4.22, -0.06, 1.05, 2.15, 0.05, 'enamel:#5c7384')
      for (let i = 1; i < 6; i++) k.box(v - 3.1 + i * 0.175, 4.22, -0.032, 0.012, 2.1, 0.008, '#46596a')
      k.ball(v - 2.6, 5.75, 0.08, 0.15, 0.15, 0.1, '#e8e6dc')
    })
    const lights = (v: number, list: number[]) => list.map((t) => rect(v * t - 0.6, 4.4, v * t + 0.6, 5.8))
    for (const [i, list] of [
      [0, [0.3, 0.72]],
      [1, []],
      [2, [0.5]],
      [3, [0.2, 0.5, 0.8]],
      [4, []],
    ] as const)
      along(k, p[i], p[i + 1], (v) => {
        const holes = lights(v, [...list])
        plate(k, rect(0, base, v, top), holes, i === 4 ? tile : red)
        for (const [[l, b], , [r, t]] of holes) {
          k.box((l + r) / 2, (b + t) / 2, -0.09, r - l, t - b, 0.05, '#dedbd2')
          for (const s of [-1, 1])
            k.box((l + r) / 2 + s * 0.29, (b + t) / 2, -0.06, 0.52, t - b - 0.12, 0.03, 'glass:#354153')
          k.box((l + r) / 2, b - 0.04, 0.02, r - l + 0.14, 0.08, 0.18, '#c8c2b4')
        }
      })
    // Flat roof behind a low kerb.
    const deck = p.map(([x, z]): Point => [x, top - 0.02, z])
    for (const [a, b, c] of [
      [6, 0, 1],
      [6, 1, 4],
      [6, 4, 5],
      [1, 2, 3],
      [1, 3, 4],
    ])
      k.tri(deck[c], deck[b], deck[a], 'matte:#74777a')
    for (let i = 0; i < p.length; i++) {
      if (i === 5) continue
      along(k, p[i], p[(i + 1) % p.length], (v) => k.box(v / 2, top + 0.02, -0.12, v, 0.14, 0.28, '#7c8082'))
    }
    return true
  },
}
export default model
