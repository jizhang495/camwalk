import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { iron, stone } from './garretWindows'
import { climber, downpipe, lead, panel, slate } from './trinityHall'

const stock = 'stock:#d4ba97',
  frame = '#d3ceb8',
  paint = '#435249'

function casement(k: Kit, x: number, w: number) {
  k.box(x, 1.983, 0.036, w + 0.168, 1.25, 0.118, 'stock:#b39b7d')
  k.box(x, 1.986, 0.091, w, 1.107, 0.058, frame)
  k.box(x, 1.985, 0.12, w - 0.124, 0.987, 0.037, 'glass:#414f54')
  k.box(x, 1.98, 0.146, 0.078, 1.002, 0.054, frame)
  for (const s of [-1, 1]) panel(k, x + s * w * 0.24, 1.98, 0.151, 0.029, 0.989, frame)
  panel(k, x, 2.117, 0.166, w - 0.102, 0.057, frame)
  k.box(x, 1.362, 0.093, w + 0.212, 0.126, 0.216, stone)
}

// Historical outline and west door retained by the map. The replacement
// music gallery stands farther north, across the existing diagonal path.
export default {
  id: 'w151178515',
  name: 'Trinity Hall · Former Avery Court shelter',
  tenantUnverified: true,
  view: [-124.256, -171.159, -123.391, -158.97, 2.22],
  wall: stock,
  eaves: 3.094,
  roof: slate,
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (z < -158) {
      // The earlier visitor diagram and planning record establish the
      // single storey only. Estimate high lights under the court eaves.
      k.box(0, 0.293, 0.027, w, 0.634, 0.093, 'stock:#ac9375')
      k.box(0, 0.613, 0.058, w, 0.084, 0.187, stone)
      k.box(0, h - 0.186, 0.061, w, 0.218, 0.178, paint)
      k.box(0, h - 0.056, 0.137, w + 0.087, 0.116, 0.233, iron)
      for (const u of [-3.611, -1.292, 1.303, 3.601]) casement(k, u, 1.621)
      for (const u of [-5.171, 5.141]) downpipe(k, u, h - 0.139)
      climber(k, 0.114, 1.119, 2.687)
      climber(k, -2.612, 1.153, 1.584)
      climber(k, 4.658, 0.976, 2.249)
    } else if (w < 6) {
      const west = x < -125
      const side = west ? 1 : -1
      const left = -w / 2,
        right = w / 2
      k.tri([left, h - 0.022, 0.012], [right, h - 0.022, 0.012], [side * right, h + 0.756, 0.012], stock)
      k.box(
        0,
        h + 0.376,
        0.027,
        Math.hypot(w, 0.754) + 0.132,
        0.125,
        0.184,
        lead,
        0,
        0,
        side * Math.atan2(0.754, w)
      )
      if (west) {
        const u = 0.42
        k.box(u, 1.199, 0.043, 1.516, 2.408, 0.123, stone)
        k.box(u, 1.101, 0.102, 1.231, 2.216, 0.079, '#333d35')
        for (let i = -4; i <= 4; i++) k.box(u + i * 0.13, 1.101, 0.148, 0.119, 2.137, 0.042, paint)
        for (const y of [0.388, 1.774]) k.box(u, y, 0.171, 1.194, 0.059, 0.043, iron)
        k.box(u - 0.486, 1.122, 0.197, 0.06, 0.165, 0.076, iron)
        k.box(u, 0.059, 0.115, 1.544, 0.131, 0.256, stone)
        casement(k, -1.573, 1.298)
      } else {
        casement(k, 1.243, 1.619)
        k.box(-1.327, 2.421, 0.026, 0.994, 0.534, 0.078, iron)
        for (let i = -2; i < 3; i++) k.box(-1.327, 2.421 + i * 0.097, 0.079, 0.942, 0.068, 0.127, paint, 0.39)
      }
    } else {
      // The long back edge follows the existing wall w165737403.
      k.box(0, h + 0.353, -0.056, w, 0.783, 0.162, stock)
      k.box(0, h + 0.776, 0.016, w + 0.094, 0.141, 0.261, stone)
    }
    return true
  },
  extra(k, _, h) {
    type Point = [number, number, number]
    const a: Point = [-128.89, h, -158.64],
      b: Point = [-130.15, h + 0.753, -152.96]
    const c: Point = [-115.82, h + 0.753, -154.16],
      d: Point = [-117.9, h, -159.42]
    k.tri(a, b, c, slate, [
      [0, 0],
      [-1.709, 5.677],
      [12.669, 5.677],
    ])
    k.tri(a, c, d, slate, [
      [0, 0],
      [12.669, 5.677],
      [11.017, 0],
    ])
  },
} satisfies BuildingDetail
