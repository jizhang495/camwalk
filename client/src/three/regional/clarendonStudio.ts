import type { Feature } from '../../geo'
import { region } from '../../geo/region'
import { opening, panel } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { garages, rows } from './clarendonPlan'
import { plainLight } from './earlStreetParts'
import { brick, door, floor, gable, onFront } from './parkerParts'
import { slope } from './wesleyCourt'

// The Studio, a low house behind Clarendon Street, and the two garages before it. Only its
// roof shows over them in https://www.geograph.org.uk/photo/1182410 (17 February 2009).
// Height and plan follow the map and the 2022 height survey. Openings are estimates.
const wall = 'stock:#f1ecd8',
  tiles = 'slate:#b98f7c',
  trim = '#e6e1d4'

export function clarendonStudio(k: Kit, site: Feature) {
  // The long wall faces the street. The map steps back at the south end.
  onFront(k, site, 4, (w, base, grade) => {
    const step = 4.95,
      [near, far] = [8.3, 10.78],
      g = grade(w / 2, 0.4),
      [low, top] = [g + 3.6, g + 5.25]
    const light = (x: number, wide = 1.3) => opening(x, wide, g + 1, g + 2.2, 0.1)
    brick(k, [0, 0], [w, 0], base, low, wall, [light(2.2), opening(5, 0.95, g + 0.1, g + 2.15, 0.1), light(8, 1.8)], (o) =>
      o.sill < g + 0.5 ? door(k, o, 'enamel:#41574f', { light: 0.02, bars: 1 }) : plainLight(k, o)
    )
    gable(k, [w, 0], [w, -near], base, [[0, low], [near / 2, top], [near, low]], wall)
    brick(k, [w, -near], [step, -near], base, low, wall, [light((w - step) / 2, 1.8)], (o) => plainLight(k, o))
    brick(k, [step, -near], [step, -far], base, low, wall)
    gable(
      k,
      [step, -near / 2],
      [step, -far],
      low - 0.5,
      [
        [0, top - 0.04],
        [far - near / 2, low - 0.28],
      ],
      wall
    )
    brick(k, [step, -far], [0, -far], base, low - 0.2, wall, [light(step / 2, 1.5)], (o) => plainLight(k, o))
    gable(k, [0, -far], [0, 0], base, [[0, low - 0.25], [far - near / 2, top], [far, low]], wall)
    const o = 0.25,
      rise = (top - low) / (near / 2)
    slope(k, tiles, [-o, low - rise * o, o], [w + o, low - rise * o, o], [w + o, top, -near / 2], [-o, top, -near / 2])
    slope(k, tiles, [w + o, low - rise * o, -near - o], [step, low - rise * o, -near - o], [step, top, -near / 2], [w + o, top, -near / 2])
    slope(k, tiles, [step + 0.05, low - 0.3, -far - o], [-o, low - 0.3, -far - o], [-o, top, -near / 2], [step + 0.05, top, -near / 2])
    k.box(w / 2, top + 0.03, -near / 2, w + 2 * o, 0.1, 0.24, 'slate:#9a7565')
    for (const x of [-o, w + o])
      for (const s of [-1, 1])
        k.box(x, (low + top) / 2 - 0.12, -near / 2 + (s * (near + o)) / 4, 0.04, 0.2, Math.hypot(near / 2 + o, top - low) + 0.1, trim, s * Math.atan2(top - low, near / 2))
    k.box(w / 2, low - 0.1, o + 0.06, w + 2 * o, 0.1, 0.11, '#3a3a38')
  })
  if (k.scope !== 'district') return true
  const row = region.buildings.find((f) => f.id === rows.east.id)!
  // Flat garages at the pavement: a white boarded door and a dark roller door.
  onFront(k, row, rows.east.edge, (_, base, grade) => {
    const { l, r, front, back, high } = garages,
      m = (l + r) / 2,
      brickwork = 'stock:#bdb39c'
    k.at(0, 0, front, 0, () => {
      const g = grade(m, front + 0.3),
        t = g + high,
        deep = front - back
      brick(k, [l, 0], [r, 0], base, t, brickwork, [m - 1.42, m + 1.42].map((x) => opening(x - l, 2.3, g + 0.02, g + 2.05, 0.12)), (o) => {
        const white = o.x < 0,
          h = o.head - o.sill
        k.box(o.x, (o.sill + o.head) / 2, -0.1, o.w, h, 0.05, white ? '#ece9e0' : '#2c2e30')
        const n = white ? 10 : 20
        for (let i = 1; i < n; i++)
          white
            ? k.box(o.x + (i / n - 0.5) * o.w, (o.sill + o.head) / 2, -0.073, 0.014, h, 0.008, '#c6c2b6')
            : k.box(o.x, o.sill + (i * h) / n, -0.073, o.w, 0.02, 0.012, '#1b1d1f')
        k.box(o.x, o.sill + 1.0, -0.06, 0.12, 0.05, 0.04, '#6b6b66')
      })
      brick(k, [r, 0], [r, -deep], base, t, brickwork)
      brick(k, [r, -deep], [l, -deep], base, t, brickwork)
      brick(k, [l, -deep], [l, 0], base, t, brickwork)
      k.box(m, t + 0.03, -deep / 2, r - l + 0.16, 0.08, deep + 0.16, 'matte:#6f7072')
      k.box(m, t - 0.02, 0.07, r - l + 0.18, 0.18, 0.05, trim)
      panel(k, m, g + 1.6, 0.005, 0.2, 0.28, '#d8d2bf')
      // Brick wall beyond them, and the tarred yard beside No. 1.
      const end = garages.wall,
        h = grade((r + end) / 2, front + 0.3)
      k.box((r + end) / 2, h + 0.85, -0.12, end - r, 2.1, 0.23, brickwork)
      k.box((r + end) / 2, h + 1.93, -0.12, end - r + 0.04, 0.08, 0.31, 'stock:#a99f86')
      floor(k, [106.35, l, -6.6, 0.3], grade(107.6, front - 2) + 0.012, 'asphalt:#a9a49b')
    })
  })
  return true
}
