import { openWall, plane, upright } from '../regional/clareHallParts'
import {
  bands,
  clay,
  entrance,
  metal,
  oriel,
  pipe,
  screen,
  tile,
  windowBay,
} from '../regional/croftGardensParts'
import { surveyFrame } from '../regional/surveyFrame'
import { strip } from '../regional/wallFrame'
import { hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Croft Gardens House, Stephen Taylor Court. The red graduate villa is new construction.
// East and south, May 2023: https://www.cambridge2000.com/cambridge2000/html/2023/P5213157o.html
// FCBStudios sections and Building D plans show the stair against the west wall and
// a communal kitchen behind the northern oriel. The rear roof ties are estimated.
const model: BuildingDetail = {
  id: 'w1235798299',
  name: 'Croft Gardens House',
  partOf: 'w997797829',
  view: [-818, 836.5, -829, 823, 5.1],
  wall: clay,
  eaves: 9.68,
  roofRise: 2.58,
  mass(k, site) {
    if (site.points.length !== 6) return false
    surveyFrame(k, site, 1, (wall) => {
      const e = 9.68,
        peak = 12.26
      wall([0, 0], [6.44, 0], (w, base) => {
        openWall(k, w, base, e, [], clay, [[0, peak]])
        for (const end of [-w / 2, w / 2]) strip(k, [end, e, 0], [0, peak, 0], 0.12, 0.13, '#b98464')
        bands(k, 0, 1.26, 0.3, 68, true)
        screen(k, 0, 8.97)
      })
      wall([6.44, 0], [6.44, 16.8], (w, base) => {
        const centres = [2.43, 4.39, 8.53, 10.49, 14.64].map((d) => d - w / 2)
        const windows = centres.flatMap((x) => [0.72, 3.87, 7.02].map((y) => hole(x, 1.31, y, 1.8)))
        openWall(k, w, base, e, windows, clay, [], 0.33)
        upright(
          k,
          [
            [1.96, e],
            [8.4, e],
            [5.18, peak],
          ],
          clay
        )
        screen(k, 5.18, 9.47)
        windows.forEach((h, i) => {
          const x = (h.l + h.r) / 2
          if (i % 3 !== 2) bands(k, x, 1.31, h.y + 1.96, 8, true)
          windowBay(k, h, 3 + i, i === 3 || i === 6 ? 'study' : undefined, true)
        })
        for (const x of [-7.75, -1.84, 7.79]) pipe(k, x, base, 9.35)
      })
      // The two ridges meet over the north-east rooms.
      wall([6.44, 16.8], [-2.54, 16.8], (w, base) => {
        const x = 3.22 - w / 2
        const windows = [hole(x, 2.08, 0.48, 1.91), ...[1, 4.15, 7.3].map((y) => hole(2.53, 1.06, y, 1.38))]
        openWall(k, w, base, e, windows, clay, [], 0.33)
        upright(
          k,
          [
            [-w / 2, e],
            [x + 3.22, e],
            [x, peak],
          ],
          clay
        )
        windows.forEach((h, i) => windowBay(k, h, i + 4, undefined, true))
        oriel(k, x)
      })
      wall([-2.54, 16.8], [-2.54, 6.2], (w, base, grade) => {
        const door = hole(2.2, 1.6, grade(2.2), 2.3, 0.48)
        openWall(k, w, base, e, [door], clay)
        entrance(k, door)
        pipe(k, -w / 2 + 0.31, base, 9.46)
      })
      wall([-2.54, 6.2], [0, 6.2], (w, base, grade) => {
        const door = hole(0, 1.27, grade(0), 2.31, 0.48)
        const stair = [3.87, 7.02].map((y) => hole(0, 1.27, y, 1.8))
        openWall(k, w, base, e, [door, ...stair], clay, [], 0.33)
        entrance(k, door)
        stair.forEach((h, i) => windowBay(k, h, i, undefined, true))
      })
      wall([0, 6.2], [0, 0], (w, base) => {
        const windows = [0.72, 3.87, 7.02].map((y) => hole(-1.88, 1.31, y, 1.8))
        openWall(k, w, base, e, windows, clay, [], 0.33)
        windows.forEach((h, i) => windowBay(k, h, i + 5, undefined, true))
        bands(k, 1.28, 1.31, 0.3, 59, true)
      })
      plane(
        k,
        [
          [0, 0, e],
          [0, 16.8, e],
          [3.22, 16.8, peak],
          [3.22, 0, peak],
        ],
        tile
      )
      plane(
        k,
        [
          [6.44, 0, e],
          [6.44, 10.36, e],
          [3.22, 13.58, peak],
          [3.22, 0, peak],
        ],
        tile
      )
      plane(
        k,
        [
          [3.22, 13.58, peak],
          [6.44, 13.58, peak],
          [6.44, 10.36, e],
        ],
        tile
      )
      plane(
        k,
        [
          [3.22, 13.58, peak],
          [6.44, 13.58, peak],
          [6.44, 16.8, e],
        ],
        tile
      )
      plane(
        k,
        [
          [3.22, 13.58, peak],
          [3.22, 16.8, peak],
          [6.44, 16.8, e],
        ],
        tile
      )
      k.box(-1.27, e - 0.04, -11.5, 2.61, 0.12, 10.68, metal)
      k.box(0, e - 0.05, -11.5, 0.075, 0.12, 10.6, metal)
    })
    return true
  },
}
export default model
