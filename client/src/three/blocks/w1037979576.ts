import { pipe, plot, shop, side } from '../regional/fitzroyParts'
import { apron, band, brick, bronze, cover, light, otherWalls, piers, Roof, tile, wall, type Hole } from '../regional/fitzroySouthParts'
import { showcase } from './w104589293'
import type { BuildingDetail } from './types'

// 38 Fitzroy Street at the corner of City Road, 1980s, the tallest of this
// row: buff brick with small square windows under a hipped tiled roof.
// The outline, the height and the roof are measured (survey of 2019). No close
// view of the building was found. The brick, tile and small windows follow
// 32 to 36 beside it on https://www.geograph.org.uk/photo/1681986, and their
// places, the shop fronts and the doors are estimates. The boards are blank.
const eave = 9,
  slope = 0.47,
  out = 0.55,
  head = 3.7
const red = 'enamel:#b9bcba',
  dark = 'enamel:#33383c'

const model: BuildingDetail = {
  id: 'w1037979576',
  name: '38 Fitzroy Street',
  view: [956.5, -307, 953.6, -299.3, 5],
  wall: brick,
  roof: tile,
  eaves: eave,
  roofRise: 2.8,
  mass(k, site) {
    if (site.points.length !== 6) return false
    // Slabs across the closed end of City Road, from this wall to the former bank.
    apron(
      k,
      'flags:#d0cbc0',
      [[953.8, -299.3], [952.8, -291.7], [961.7, -291.7], [963.6, -294], [966, -299], [963, -303.9], [957.6, -301.2]],
      [[953.4, -291.7], [950.3, -273], [958.2, -272.5], [961.7, -291.7]]
    )
    plot(k, site, 3, (p) => {
      const { w, ring: r, base, grade } = p,
        same = { h: eave, slope, out }
      const north = new Roof([
          { a: r[0], b: r[1], ...same },
          { a: r[1], b: r[2], h: eave, slope, out: 0.02, bare: true },
          { a: [14, 14.5], b: [-1, 14.5], out: 0, bare: true },
          { a: r[5], b: r[0], ...same },
        ]),
        south = new Roof([
          { a: [r[4][0], r[4][1]], b: [13, 7.8], h: eave, slope, out: 0.4 },
          { a: r[1], b: r[2], h: eave, slope, out: 0.02, bare: true },
          { a: r[2], b: r[3], h: eave, slope, out: 0.1 },
          { a: r[3], b: r[4], ...same },
        ])
      const top = cover([north, south])
      north.paint(k)
      south.paint(k)

      const small = light({ paint: 'enamel:#e9e8e2', deep: 0.09, sill: band, cols: 1, stile: 0.055, glass: 'glass:#5a6a74' })
      const pairs = (xs: number[], b: number, h: number): Hole[] =>
        xs.flatMap((x) => [-0.55, 0.55].map((s) => ({ l: x + s - 0.4, r: x + s + 0.4, b, t: b + h, paint: small })))
      // Fitzroy Street.
      wall(k, r[0], r[1], head, top, brick, [...pairs([2.4, 5.9, 9.4], 5, 0.95), ...pairs([2.4, 5.9, 9.4], 7.3, 0.85)])
      piers(k, [[0, 0.9], [w - 0.7, w]], base, head, brick, 0.55)
      shop(k, { l: 0.9, r: w - 0.7, goods: 'shelves', trim: red, door: [w / 2, 2] }, grade, head - 0.02, 2)
      k.box(w / 2 + 0.1, 3.36, -0.05, w - 1.6, 0.66, 0.14, dark)
      side(k, r[0], r[1], (q) => k.box(q / 2, 4.02, 0.02, q, 0.2, 0.06, band))
      // City Road: a window near the corner, a door and a blank wall with small windows.
      const foot = grade(0) + 0.45
      wall(k, r[5], r[0], base, top, brick, [
        { l: 1.2, r: 6.6, b: foot, t: head - 0.05, paint: showcase(dark, red, 3) },
        ...pairs([2.2, 5.6], 5, 0.95),
        ...pairs([2.2, 5.6], 7.3, 0.85),
      ])
      wall(k, r[3], r[4], base, top, brick, [
        { l: 2.2, r: 5, b: base + 0.3, t: 2.9, paint: light({ paint: 'grate:#7d8182', deep: 0.14, glass: 'enamel:#6b6f70' }) },
        { l: 6.4, r: 7.4, b: base + 0.2, t: 2.25, paint: light({ paint: bronze, deep: 0.14, glass: 'enamel:#514741' }) },
        ...[9.6, 13, 16.4].map((x): Hole => ({ l: x - 0.75, r: x + 0.75, b: 1.35, t: 2.5, paint: light({ cols: 2, paint: 'enamel:#e9e8e2' }) })),
        ...pairs([2.6, 6.2, 9.8, 13.4, 16.8], 5, 0.95),
        ...pairs([2.6, 6.2, 9.8, 13.4, 16.8], 7.3, 0.85),
      ])
      for (const i of [3, 5]) side(k, r[i], r[(i + 1) % 6], (q) => k.box(q / 2, 4.02, 0.02, q, 0.2, 0.06, band))
      side(k, r[3], r[4], (q) => {
        for (const x of [0.4, 8, q - 0.35]) pipe(k, x, base, eave - 0.2, 0.1)
      })
      otherWalls(k, p, [0, 3, 5], top, brick)
    })
    return true
  },
}
export default model
