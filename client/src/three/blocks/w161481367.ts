import type { Kit } from '../kit'
import { fill, openWall, plane, quad, upright, wires } from '../regional/clareHallParts'
import { strip } from '../regional/wallFrame'
import { hole, type Hole } from '../regional/wychfieldParts'
import { hallEdge, hallPull, hallSurvey, iron } from './clareHallMain'
import type { BuildingDetail } from './types'

// The 27 June 2000 photograph looks across the south-east pier. Both openings
// fall away from the corner over silver mullions. The balcony faces the garden.
// https://www.clarehall.cam.ac.uk/facilities/
const brick = 'brick:#f3c7af',
  frame = 'metal:#bfc7ca',
  cap = 6.18

function corner(k: Kit, opening: Hole, east: boolean) {
  const { l, r } = opening,
    x = (l + r) / 2,
    w = r - l
  const a = east ? 5.46 : 4.99,
    b = east ? 4.85 : 5.46
  upright(
    k,
    [
      [l, a],
      [r, b],
      [r, 5.54],
      [l, 5.54],
    ],
    brick
  )
  strip(k, [l, a, -0.061], [r, b, -0.061], 0.145, 0.291, iron)
  if (east) {
    const transom = 4.82
    k.box(x, transom, -0.2, w, 0.081, 0.21, frame)
    upright(
      k,
      [
        [l, transom],
        [r, transom],
        [r, b],
        [l, a],
      ],
      'metal:#929fa4',
      -0.14
    )
    const panes = hole(x, w, 2.44, transom - 2.44)
    fill(k, [panes], { frame, lights: 6, deep: 0.285, tint: 'glass:#3a484e' })
    const doors = hole(x, w, opening.y, 2.25 - opening.y)
    fill(k, [doors], { frame: '#777e81', deep: 0.2, lights: 6, bars: [0.82], tint: 'glass:#2c3539' })
    hallPull(k, r - w / 4, opening.y, -0.135, w / 6)
    k.box(x, opening.y - 0.06, -0.025, w, 0.105, 0.37, '#aaa298')
    k.box(x, 2.34, 0.135, w, 0.24, 0.88, 'metal:#808a90')
    for (let i = 0; i < 7; i++) {
      const u = l + (w * (i + 0.5)) / 7
      k.box(u, 2.95, 0.512, w / 7 - 0.05, 0.55, 0.058, 'metal:#aab4bc')
      k.box(u - w / 14, 2.96, 0.557, 0.06, 1.2, 0.055, frame)
      k.box(u - w / 14, 2.37, 0.16, 0.072, 0.3, 0.91, frame)
    }
    k.box(r - 0.02, 2.96, 0.558, 0.061, 1.2, 0.058, frame)
    wires(k, l, r, 3.23, 0.568, 0.33, iron)
    k.box(x, 2.645, 0.55, w, 0.047, 0.054, iron)
  } else {
    quad(k, l, r, opening.y, 2.62, -0.205, '#68615e')
    for (let i = 1; i < 8; i++) k.box(l + (i * w) / 8, 1.32, -0.19, 0.036, 2.46, 0.043, '#736961')
    k.box(x, 2.67, -0.03, w, 0.22, 0.41, frame)
    for (let i = 0; i < 4; i++) {
      const left = l + (w * i) / 4,
        right = left + w / 4
      const low = a + ((b - a) * i) / 4,
        high = a + ((b - a) * (i + 1)) / 4
      upright(
        k,
        [
          [left, 2.7],
          [right, 2.7],
          [right, high],
          [left, low],
        ],
        'glass:#445259',
        -0.113
      )
      k.box(left, (low + 2.7) / 2, -0.075, 0.075, low - 2.7, 0.082, frame)
    }
    k.box(r - 0.03, (b + 2.7) / 2, -0.075, 0.064, b - 2.7, 0.082, frame)
  }
}

export default {
  id: 'w161481367',
  name: 'Anthony Low Building',
  partOf: 'r2162985',
  view: [-842.7, 43.3, -853.72, 33.5, 2.85],
  wall: brick,
  eaves: 5.3,
  roofRise: 1.1,
  roof: 'metal:#a8afb1',
  mass(k, site) {
    if (site.points.length !== 4) return false
    hallSurvey(k, site, 0, (wall, p) => {
      // Diagonal fold shown on Clare Hall's 2022 map.
      for (const side of [1, 3]) {
        const apex = p[side]
        plane(
          k,
          [
            [...p[0], 6.39],
            [...p[2], 6.39],
            [...apex, 5.64],
          ],
          'zinc:#b3bab8'
        )
      }
      p.forEach((a, i) => {
        const b = p[(i + 1) % 4]
        hallEdge(k, a, b, cap, cap, 'metal:#858e94', 0.105)
        const y = i % 2 ? 5.64 : 6.39,
          Y = i % 2 ? 6.39 : 5.64
        wall(a, b, (w, base, grade) => {
          const l = -w / 2,
            r = w / 2
          // Keep the sloping flashing behind the level brick parapet.
          strip(k, [l, y, -0.059], [r, Y, -0.059], 0.074, 0.074, 'metal:#c1c8cc')
          upright(
            k,
            [
              [l, 5.6],
              [r, 5.6],
              [r, Y],
              [l, y],
            ],
            brick,
            -0.045
          )
          const panes: Hole[] = []
          if (i === 0 || i === 3) {
            const east = i === 0
            const low = east ? grade(2.19) + 0.05 : grade(r - 2.33) + 0.038
            const opening = east
              ? { l: l + 0.46, r: r - 2.06, y: low, Y: 5.54, deep: 0.31 }
              : { l: r - 4.54, r: r - 0.42, y: low, Y: 5.54, deep: 0.23 }
            if (!east)
              panes.push(
                hole(l + 0.85, 0.84, 3.55, 0.89),
                hole(l + 2.2, 0.59, 1.7, 0.6),
                hole(l + 4.19, 1.21, 1.95, 1.2)
              )
            openWall(k, w, base, cap, [opening, ...panes], brick)
            corner(k, opening, east)
          } else if (i === 1) {
            const x = 3.26
            const entry = hole(x, 1.32, grade(x) + 0.05, 2.35)
            panes.push(hole(-3, 3.48, 0.77, 1.62), hole(-3, 3.48, 3.3, 1.58), hole(1.63, 1.12, 3.15, 1.69))
            openWall(k, w, base, cap, [...panes, entry], brick)
            fill(k, [entry], { frame: iron, lights: 1, bars: [0.25, 0.82] })
            hallPull(k, x, entry.y, -0.035, 1.32)
            k.box(x, entry.y - 0.05, 0.023, 1.46, 0.1, 0.34, '#bbb7b0')
            k.box(x, entry.Y + 0.18, 0.43, 1.9, 0.14, 0.95, frame)
          } else {
            panes.push(
              hole(-2.95, 1.06, 1.54, 0.85),
              hole(0.44, 1.08, 3.33, 1.14),
              hole(4.18, 0.85, 4.04, 0.72)
            )
            openWall(k, w, base, cap, panes, brick)
            k.box(l + 0.21, (base + cap) / 2, 0.077, 0.09, cap - base, 0.115, iron)
          }
          for (const light of panes) {
            fill(k, [light], { lights: light.r - light.l > 2 ? 3 : 1, frame: '#596167', sill: frame })
            k.box((light.l + light.r) / 2, light.Y + 0.042, 0.028, light.r - light.l + 0.092, 0.11, 0.16, iron)
          }
        })
      })
    })
    return true
  },
} satisfies BuildingDetail
