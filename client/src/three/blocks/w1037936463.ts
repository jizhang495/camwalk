import type { Vec2 } from '../../geo'
import { pipe, plot, side } from '../regional/fitzroyParts'
import { light, wall } from '../regional/fitzroySouthParts'
import { framed, fronts, iron, opening, pane, rail, range, solid, white } from '../regional/burleighParts'
import { cancerResearch } from './burleighWestDisplays'
import type { BuildingDetail } from './types'

// 52 Burleigh Street, Burleigh House: a low shop with a roof terrace, and behind it
// a plain brick block of four storeys. A lower wing reaches towards Paradise Street.
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, shop, terrace rail)
// https://www.geograph.org.uk/photo/7036314 (29 October 2021, top of the block over nos 48–50)
// Heights and depths follow the 2019 survey: shop 3.6 m, block 12.4 m, wing 6.9 m,
// two rooms on the roof. The windows of the block below its top floor and all
// of the wing are estimates.
const brick = 'gault:#a98d6d',
  shopBrick = 'gault:#9a6f52',
  front = 6.1,
  end = 20.9,
  low = 3.6,
  high = 12.4,
  head = 2.85

const model: BuildingDetail = {
  id: 'w1037936463',
  name: 'Burleigh House, 52 Burleigh Street',
  view: [1065.8, -206.2, 1060.6, -200.9, 4.6],
  wall: brick,
  eaves: high,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 7) return false
    plot(k, site, 2, (p) => {
      const { w, ring: r, base } = p
      const a: Vec2 = [0.11, front],
        b: Vec2 = [w + 0.55, front],
        c: Vec2 = [11.9, end],
        d: Vec2 = [0.38, end]
      const lights = framed({ paint: white, edge: 'portland:#c9bda4' })
      const rows = (xs: number[], from: number, wide = 1.5) => xs.flatMap((x) => [4.5, 7.4, 10.3].filter((y) => y >= from).map((y) => opening(x, wide, y, y + 1.35, lights)))
      // The block.
      range(k, {
        ring: [a, b, r[2], c, d],
        low: (i) => (i === 0 ? low - 0.3 : i === 3 ? 6.6 : base),
        top: high,
        tint: brick,
        coping: 'portland:#b9ae9a',
        holes: {
          0: [
            ...rows([2, 9.4], 4),
            ...[7.4, 10.3].map((y) => opening(5.7, 2.2, y, y + 1.35, framed({ cols: 3, paint: white, edge: 'portland:#c9bda4' }))),
            opening(5.7, 2, 3.7, 5.85, light({ cols: 2, paint: white, jamb: brick, glass: pane })),
          ],
          2: rows([3, 6.4, 9.8], 4),
          3: rows([2.4, 5.8, 9.2], 7),
          4: rows([4, 8, 12], 7),
        },
      })
      for (const y of [6.5, 9.4]) k.box(w / 2 + 0.4, y, -front + 0.02, w - 0.3, 0.14, 0.06, 'portland:#b9ae9a')
      const crown = high + 0.05
      for (const [i, q] of [a, b, c, d].entries()) rail(k, q, [b, c, d, a][i], crown, 0.95, 'metal:#6d7275', 1.6, 3)
      // Two rooms and the plant on the roof.
      for (const [x, z, u, v, h] of [[6, 12.2, 3, 3.4, 2.9], [9, 17.8, 3.2, 2.2, 2.5]] as const) {
        k.box(x, high - 0.25 + h / 2, -z, u, h, v, solid(brick))
        k.box(x, high - 0.2 + h, -z, u + 0.2, 0.12, v + 0.2, 'metal:#8f9394')
      }
      k.box(8.6, high + 0.7, -11.8, 1.5, 1.6, 1.5, 'metal:#a7abab')
      k.rod(6.6, high + 2.4, -12, 6.6, high + 5, -12, 0.05, 'metal:#c4c8c8', 6)

      // The shop, with paving and a rail on its roof.
      range(k, { ring: [r[0], r[1], b, a], low: base, top: low, tint: shopBrick, skip: [0, 2], drop: 0.12 })
      wall(k, r[0], r[1], head, low, shopBrick)
      rail(k, [0.1, 0.12], [w - 0.1, 0.12], low, 0.95, 'metal:#8b9092', 1.6, 2)
      for (const [x, z] of [[8.6, 1], [9.6, 1.2], [3, 1.1]]) {
        k.box(x, low + 0.1, -z, 0.5, 0.4, 0.5, 'matte:#8a5a43')
        k.ball(x, low + 0.6, -z, 0.4, 0.42, 0.4, 'foliage:#7d9858')
      }
      const violet = 'enamel:#3a3a86'
      fronts(
        k,
        p,
        [
          { l: 0.2, r: 3.45, goods: 'clear', trim: violet, board: { low: 2.6, high: 3.52, tint: '#38387f', text: 'CANCER RESEARCH UK', ink: '#eef0f8', at: [6.2, 3.06, 3.5, 0.4] }, over: [0.1, w - 0.08] },
          { l: 4.4, r: 5.6, goods: 'clear', trim: violet, clearDoor: true, door: [5, 1.15], board: { low: 2.6, high: 3.52, tint: '#38387f' }, over: [5, 5], deep: 0.5 },
          { l: 6.6, r: 9.95, goods: 'clear', trim: violet, board: { low: 2.6, high: 3.52, tint: '#38387f' }, over: [8, 8] },
        ],
        head,
        shopBrick
      )
      k.at(5.1, p.grade(5) + 0.045, -0.36, 0, () => cancerResearch(k))
      // Dotted letter C of the sign.
      for (let i = 0; i < 11; i++) {
        const t = 0.7 + (i * (2 * Math.PI - 1.4)) / 10
        k.box(1 + 0.3 * Math.cos(t), 3.06 + 0.3 * Math.sin(t), 0.128, 0.13, 0.1, 0.012, i % 3 ? 'enamel:#eef0f8' : 'enamel:#e0498c', 0, 0, t)
      }
      pipe(k, 10.6, base, 3.5, 0.08, 'enamel:#d9d9d5')

      // The wing behind.
      range(k, {
        ring: [d, c, r[3], r[4], r[5], r[6]],
        low: base,
        top: 6.9,
        tint: brick,
        skip: [0],
        coping: 'portland:#b9ae9a',
        holes: {
          1: [2, 5].flatMap((x) => [opening(x, 1.4, 1.3, 2.6, lights), opening(x, 1.4, 4.2, 5.5, lights)]),
          2: [1.6, 4.6].flatMap((x) => [opening(x, 1.4, 1.3, 2.6, lights), opening(x, 1.4, 4.2, 5.5, lights)]),
          3: [1.8, 5.4, 9].flatMap((x) => [opening(x, 1.4, 1.3, 2.6, lights), opening(x, 1.4, 4.2, 5.5, lights)]),
        },
      })
      side(k, r[4], r[5], () => {
        k.box(3.6, p.grade(5) + 1.05, 0.03, 1.1, 2.1, 0.06, 'enamel:#4f5a55')
        pipe(k, 7.3, base, 6.6, 0.08, iron)
      })
    })
    return true
  },
}
export default model
