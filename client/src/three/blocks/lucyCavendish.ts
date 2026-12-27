import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { masonry, opening, panel } from './botolphMasonry'

// Elevations of Lucy Cavendish College. The villa has white frames and leaded
// top lights, Oldham Hall has dark paired lights and the lodge has oak posts.
export type Light = [
  x: number,
  width: number,
  sill: number,
  head: number,
  lights?: number,
  kind?: 'oak' | 'door' | 'panelled' | 'leaded' | 'arch',
]
export const cream = '#f1ece1',
  stone = 'portland:#d5cabb',
  oak = '#a67b52'
const panes = ['glass:#354252', 'glass:#48535b', 'glass:#293645', 'glass:#414f57']

export function frontage(
  k: Kit,
  w: number,
  bottom: number,
  top: number,
  brick: string,
  lights: Light[] = [],
  villa = false
) {
  const holes = lights.map(([x, width, sill, head, , kind]) =>
    opening(x, width, sill, head, kind === 'door' || kind === 'panelled' ? 0.21 : 0.13)
  )
  masonry(k, w, bottom, top, brick, holes, villa ? '#a36a4a' : '#84503a')
  lights.forEach(([, , , , n = 1, kind], i) => {
    const { x, w, sill, head, depth } = holes[i],
      h = head - sill,
      y = (sill + head) / 2,
      z = -depth
    const door = kind === 'door' || kind === 'panelled'
    const timber = kind === 'oak' || kind === 'door'
    const frame = timber ? oak : villa ? cream : '#302e2a'
    const trim = timber ? 0.09 : 0.067
    const glass = panes[(Math.round(Math.abs(x * 4)) + i) % panes.length]
    panel(k, x, y, z, w, h, frame)
    const span = (w - trim) / n
    for (let j = 0; j < n; j++) {
      const u = x + (j - (n - 1) / 2) * span,
        clear = span - trim
      panel(k, u, y, z + 0.011, clear, h - 2 * trim, kind === 'panelled' ? '#614231' : glass, 0.94, 0.57)
      if (j > 0) k.box(u - span / 2, y, z + 0.018, trim, h - 0.04, 0.044, frame)
      if (kind === 'panelled') {
        panel(k, u, head - 0.55, z + 0.02, clear - 0.11, 0.7, glass)
        for (const d of [-1, 1])
          panel(k, u + d * clear * 0.225, sill + 0.69, z + 0.02, clear * 0.36, 0.91, '#7e5741')
      }
      if (door)
        k.box(
          u + (j ? -1 : 1) * (clear / 2 - 0.09),
          sill + 1.05,
          z + 0.059,
          0.035,
          0.36,
          0.065,
          'metal:#baa984'
        )
      if (kind === 'leaded' || kind === 'arch') {
        const at = head - 0.34
        for (const side of [-1, 0, 1]) panel(k, u + (side * clear) / 4, at, z + 0.02, 0.012, 0.5, '#87867b')
        panel(k, u, at, z + 0.021, clear, 0.014, '#919087')
      }
    }
    if (villa || timber) k.box(x, head - Math.min(h * 0.32, 0.59), z + 0.035, w - 0.04, 0.065, 0.052, frame)
    k.box(
      x,
      sill - 0.053,
      door ? -0.04 : -0.01,
      w + 0.12,
      0.095,
      door ? 0.46 : 0.26,
      door || villa ? stone : 'portland:#c8bbae'
    )
    if (villa && !door && kind !== 'arch') k.box(x, head + 0.107, 0.014, w + 0.26, 0.21, 0.085, 'stone:#e8c693')
  })
}

/** Above the single-storey parts, walls turn back inside the mapped outline. */
export function upper(
  k: Kit,
  a: Vec2,
  b: Vec2,
  low: number,
  high: number,
  brick: string,
  windows: Light[] = [],
  villa = false
) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
    frontage(k, length(a, b), low, high, brick, windows, villa)
  )
}
