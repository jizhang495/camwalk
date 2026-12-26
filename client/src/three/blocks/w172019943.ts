import type { Vec2 } from '../../geo'
import { pipe, plot } from '../regional/fitzroyParts'
import { cover, light, Roof, wall } from '../regional/fitzroySouthParts'
import { iron, opening, pane, range, slates, white } from '../regional/burleighParts'
import type { BuildingDetail } from './types'

// 68 Paradise Street: flats behind the shops of Burleigh Street, reached through
// the yard. No photograph was found.
// Outline and heights follow the map and the 2019 survey: a slated range of
// 7.6 m, a lower one that slopes towards the shops, and a single storey towards the yard.
// Brick, windows and doors are estimates from the buildings around it.
const brick = 'gault:#ad8b67',
  mid = 5.5,
  step = 13.05

const model: BuildingDetail = {
  id: 'w172019943',
  name: '68 Paradise Street',
  view: [1024.5, -184.5, 1032.4, -193.8, 3.6],
  wall: brick,
  eaves: 6.2,
  roofRise: 1.4,
  mass(k, site) {
    if (site.points.length !== 7) return false
    plot(k, site, 5, (p) => {
      const { w, ring: r, base } = p
      const [a, b, c, d]: Vec2[] = [[mid, 0], [step, 0], [step, 5.6], [mid, 6.13]]
      const lean = new Roof(
          [
            { a: r[0], b: a, h: 6.2, slope: 0.12, out: 0.14 },
            { a, b: d, out: 0 },
            { a: d, b: r[6], h: 3.7, slope: 0.6, out: 0.12 },
            { a: r[6], b: r[0], out: 0 },
          ],
          slates
        ),
        high = new Roof(
          [
            { a, b, h: 6.2, slope: 0.45, out: 0.18 },
            { a: b, b: c, out: 0.12 },
            { a: r[5], b: d, h: 6.2, slope: 0.45, out: 0.15 },
            { a: d, b: a, out: 0.12 },
          ],
          slates
        )
      lean.paint(k, iron, iron)
      high.paint(k, iron, iron)
      const top = cover([lean, high]),
        lights = light({ cols: 2, paint: white, jamb: brick, glass: pane }),
        door = light({ paint: 'enamel:#4c5b56', glass: 'enamel:#4c5b56', jamb: brick })
      const y = p.grade(12)
      wall(k, r[0], a, base, cover([lean]), brick, [opening(1.7, 1.2, 1, 2.2, lights), opening(3.9, 1.2, 1, 2.2, lights), opening(1.7, 1.2, 4, 5.2, lights), opening(3.9, 1.2, 4, 5.2, lights)])
      wall(k, a, b, base, top, brick, [opening(1.4, 1.2, 1, 2.2, lights), opening(3.7, 1, y + 0.05, y + 2.15, door), opening(6, 1.2, 1, 2.2, lights), ...[1.4, 3.7, 6].map((x) => opening(x, 1.2, 4, 5.2, lights))])
      // End over the low part, towards Paradise Street.
      wall(k, b, c, 2.5, top, brick, [opening(1.6, 1.1, 3.9, 5.1, lights), opening(3.9, 1.1, 3.9, 5.1, lights)])
      wall(k, r[4], r[5], base, top, brick, [opening(2, 1.1, 1, 2.2, lights), opening(2, 1.1, 4, 5.2, lights)])
      wall(k, r[5], d, base, top, brick, [opening(1.7, 1.1, 1, 2.2, lights), opening(1.7, 1.1, 4, 5.2, lights)])
      wall(k, d, r[6], base, cover([lean]), brick, [opening(2.6, 1.1, 1, 2.2, lights)])
      wall(k, d, a, 3.4, top, brick)
      // A little inside the line that the map shares with nos 54–56.
      wall(k, [r[6][0] + 0.05, r[6][1]], [0.05, 0], base, cover([lean]), brick)
      range(k, {
        ring: [b, r[1], r[2], r[3], r[4]],
        low: base,
        top: 2.7,
        tint: brick,
        skip: [4],
        holes: { 1: [opening(1.3, 1, y + 0.05, y + 2.15, door), opening(3.4, 1.2, 1, 2, lights)] },
      })
      for (const x of [mid, w - 2.9]) pipe(k, x, base, 6, 0.09, iron)
    })
    return true
  },
}
export default model
