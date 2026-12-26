import type { Vec2 } from '../../geo'
import { pipe, plot } from '../regional/fitzroyParts'
import { cover, light, type Hole } from '../regional/fitzroySouthParts'
import { at, door, front, main, otherWalls, wall } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// 13 James Street and the row north of it, houses of the 1980s in buff brick
// under brown boxed eaves, with a taller house at each end.
// https://www.geograph.org.uk/photo/945513 (1 September 2008) and 3165667 (2012)
// show a sliver of the south end. No photograph of the whole front was found,
// so the number of houses, their windows and doors are estimates from the
// outline. Heights follow the 2019 survey.
const brick = 'gault:#cdb185',
  tile = 'slate:#7d6a5e',
  brown = 'enamel:#4b3a30',
  boards = 'enamel:#3f332c',
  sill = 'gault:#b5926a',
  glass = 'glass:#5a6870'
const casement = (cols: number) => light({ cols, rows: 1, paint: brown, jamb: brick, sill: brown, glass, deep: 0.09, stile: 0.07, bar: 0.07 })
const end = 45.58
const walls = [0, 5.55, 9.62, 13.69, 17.76, 21.83, 25.31, 28.79, 32.64, 36.49, 40.36, end]
const leaves = ['enamel:#5a3a2c', 'enamel:#33495a', 'enamel:#6c2f2d', 'enamel:#35493e', 'enamel:#5a3a2c']

const model: BuildingDetail = {
  id: 'w171900571',
  name: '13 James Street',
  view: [999, -414, 991.5, -403, 2.8],
  wall: brick,
  roof: tile,
  eaves: 5.4,
  roofRise: 1.3,
  mass(k, site) {
    if (site.points.length !== 12) return false
    plot(k, site, 9, (p) => {
      const { base, grade } = p
      const row = main({ s: [5.5, 40.4], d: [0, 7.35], e: 5.4, ridge: 6.8, at: 3.4, rear: 5.15, tint: tile, ends: [0, 0], out: 0.35 }),
        south = main({ s: [0, 5.55], d: [0, 9.5], e: 5.4, ridge: 7.25, at: 4.6, rear: 5.3, tint: tile, ends: [0.15, 0.1], out: 0.35 }),
        north = main({ s: [40.35, end], d: [0, 9.2], e: 5.5, ridge: 7.4, at: 4.5, rear: 5.3, tint: tile, ends: [0.1, 0.15], out: 0.35 }),
        deep = main({ s: [21.83, 28.78], d: [0.4, 9], e: 5.55, ridge: 6.82, at: 3.6, rear: 5.1, tint: tile, ends: [0.08, 0.08], out: 0.3 }),
        roofs = [row, south, north, deep],
        top = cover(roofs)
      for (const q of roofs) q.paint(k, boards, 'enamel:#57483e', 0.22)
      walls.slice(1).forEach((b, i) => {
        const a = walls[i],
          y = grade((a + b) / 2),
          left = i % 2 === 0,
          d = left ? a + 0.95 : b - 0.95,
          // The narrow houses in the middle have narrower windows, clear of the door.
          wide = Math.min(1.75, b - a - 2.06),
          w = left ? b - 0.35 - wide / 2 : a + 0.35 + wide / 2
        const holes: Hole[] = [
          door(d, y + 0.05, 0.92, 2.08, { leaf: leaves[i % 5], face: i % 3 ? 'four' : 'boards', jamb: brick, frame: brown, deep: 0.12 }),
          at(w, y + 0.85, wide, 1.3, casement(3)),
          at(w, 3.4, wide - 0.05, 1.2, casement(3)),
          at(d, 3.5, 0.9, 1.1, casement(2)),
        ]
        front(k, p, a, b, top, brick, holes)
        // Sloping hood over the door, and a soldier course over the window.
        k.box(d, y + 2.42, 0.3, 1.4, 0.07, 0.72, tile, 0.42)
        k.box(d, y + 2.26, 0.58, 1.36, 0.12, 0.05, boards)
        for (const s of [-1, 1]) k.rod(d + s * 0.6, y + 1.9, 0.02, d + s * 0.6, y + 2.24, 0.5, 0.03, boards, 6)
        k.box(w, y + 2.26, 0.004, wide + 0.2, 0.22, 0.02, sill.replace('gault', 'stock'))
        if (i) pipe(k, a, base, 5.2, 0.08, boards)
      })
      const gable = (s: number, q: typeof row, left: boolean, d: number) => wall(k, left ? [s, d] : [s, 0], left ? [s, 0] : [s, d], 4.6, (u) => q.height([s + (left ? 0.05 : -0.05), u[1]]) ?? 5.2, brick)
      gable(5.54, south, false, 9.5)
      gable(40.36, north, true, 9.2)
      const back = (n: number, step: number, from: number): Hole[] =>
        Array.from({ length: n }, (_, i) => [
          at(from + i * step, base, 1.6, 2.05 - base, casement(2)),
          at(from + i * step, 3.4, 1.2, 1.15, casement(2)),
          at(from + 1.7 + i * step, 1.05, 0.8, 1, casement(1)),
        ]).flat()
      const south1 = (q: Vec2) => top(q)
      otherWalls(k, p, [0], south1, brick, undefined, { 1: [at(4.6, 3.5, 0.8, 1.1, casement(1))], 2: back(1, 4, 1.4), 4: back(3, 3.86, 1.2), 6: back(2, 3.45, 1.1), 8: back(4, 4.07, 1.2), 10: back(1, 4, 1.6), 11: [at(4.4, 3.5, 0.8, 1.1, casement(1))] })
    })
    return true
  },
}
export default model
