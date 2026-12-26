import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { along, arcade, ashlar, eaves, ketton, lead, lights, range, ridge, slate } from './nevileCourt'
import type { BuildingDetail } from './types'

// South elevation from the court, 6 September 2000. The three-light
// Essex windows stop at each broad pier and its black rainwater pipe.
// https://www.cambridge2000.com/cambridge2000/html/0009/P9062409.html
// https://www.cambridge2000.com/cambridge2000/html/0006/P6151300.html
const brick = 'brick:#be856e'
const gault = 'stock:#d4c0a0'
const roofTile = 'slate:#94756b'

// The long library annexe sits below the dormers and steps around the
// small projection between the Master's Garden and the stair pavilion.
// https://docs.planning.org.uk/20250131/179/SQWI42DXG9S00/kocenz8laslr8ml3.pdf#page=3
function annexe(k: Kit, w: number, bays: number) {
  k.box(w / 2, 0.07, 0.021, w, 0.768, 0.141, 'portland:#bba589')
  k.box(w / 2, 4.881, 0.039, w, 0.237, 0.145, ashlar)
  k.box(w / 2, 5.427, -0.058, w + 0.035, 0.109, 0.364, lead)
  for (let i = 0; i < bays; i++) {
    const x = (w * (i + 0.5)) / bays
    const width = Math.min(2.1, (0.575 * w) / bays)
    lights(k, x, 2.867, width, 2.496, 3, ashlar)
    k.box(x, 4.215, 0.037, width + 0.343, 0.126, 0.219, ketton)
    if (i) k.box(x - w / (2 * bays), 2.55, 0.047, 0.36, 4.24, 0.218, brick)
  }
}

function stack(k: Kit, x: number, w: number, top: number, flues: number) {
  k.box(x, (top + 5.29) / 2, 0.42, w, top - 5.29, 1.08, 'brick:#ae826a')
  for (let i = 0; i < flues; i++) {
    const u = x + w * ((i + 0.5) / flues - 0.5)
    k.box(u, (top + 10.4) / 2, 0.518, w / flues - 0.092, top - 10.4, 1.073, gault)
    k.cyl(u, top + 0.2, 0.454, 0.079, 0.134, 0.36, '#66513e', 6)
  }
  k.box(x, top - 0.1, 0.488, w + 0.17, 0.236, 1.307, gault)
  k.box(x, 10.433, 0.481, w + 0.106, 0.137, 1.214, 'stock:#a48f72')
}

// Seen from the north on 23 May 2026. Large stair gables interrupt a
// row of much smaller clay-roofed dormers between ribbed chimney stacks.
// https://commons.wikimedia.org/wiki/File:1106371_I_Trinity_College,_The_Buildings_surrounding,_Nevile%27s_Court,_north_range_Cambridge_20260523_0001.jpg
function garden(k: Kit, w: number) {
  k.box(w / 2, 9.951, 0.367, w, 0.132, 4.247, roofTile, 0.89)
  const gable = (x: number, w: number, stair: boolean) => {
    const h = stair ? 10.36 : 9.19
    const z = stair ? 2.475 : 1.88
    const rise = w * 0.529
    k.box(x, (5.38 + h) / 2, z / 2 - 0.08, w, h - 5.38, z + 0.16, gault)
    k.tri([x - w / 2, h, z], [x + w / 2, h, z], [x, h + rise, z], gault)
    for (const side of [-1, 1])
      k.box(
        x + (side * w) / 4,
        h + rise / 2,
        z / 2 - 0.122,
        Math.hypot(w / 2, rise) + 0.16,
        0.139,
        z + 0.42,
        roofTile,
        0,
        0,
        -side * Math.atan2(rise, w / 2)
      )
    k.at(x, 0, z, 0, () => {
      if (stair) {
        lights(k, 0, 7.122, 1.816, 2.136, 3, ashlar)
        lights(k, 0, 10.129, 1.132, 1.248, 2, ketton, false)
        k.box(0, 8.399, 0.07, w + 0.124, 0.172, 0.288, ketton)
      } else lights(k, 0, 8.419, w * 0.65, 1.339, w > 2.3 ? 3 : 2, ashlar, false)
    })
  }
  for (const x of [3.19, 23.26, 43.14]) gable(x, 4.21, true)
  for (const x of [10.72, 13.78, 19.04, 28.14, 34.46, 37.72, 47.79]) gable(x, 2.38, false)
  for (const [x, width, top, count] of [
    [7.49, 1.51, 14.16, 3],
    [16.54, 2.063, 14.621, 4],
    [26.08, 1.127, 14.23, 2],
    [31.58, 3.227, 14.751, 6],
    [40.27, 1.418, 14.11, 3],
    [50.487, 2.12, 14.28, 4],
  ])
    stack(k, x, width, top, count)
}

// The stair pavilion adjoins the north end of the Wren Library. Carry
// the river-facing plinth and cornice round the garden return.
function stair(k: Kit, w: number, n: number) {
  k.box(w / 2, 0.21, 0.052, w, 0.889, 0.174, ketton)
  for (const y of [4.42, 8.206, eaves]) k.box(w / 2, y, 0.062, w + 0.09, 0.178, 0.289, ashlar)
  for (let i = 0; i < n; i++) {
    const x = (w * (i + 0.5)) / n
    lights(k, x, 2.652, 1.43, 2.21, 2, ketton)
    lights(k, x, 6.444, 1.896, 2.46, 3, ashlar)
    lights(k, x, 9.762, 1.539, 1.412, 3, ashlar, false)
  }
}

export default {
  id: 'w166155984',
  name: 'Trinity College · Nevile’s Court north range',
  view: [-144.637, -329.284, -137.941, -356.533, 5.87],
  wall: ketton,
  roof: slate,
  eaves,
  mass(k, site) {
    const p = site.points
    // Assign the 5.4 m LiDAR eaves to the garden annexe and carry the
    // three storeys over the cloister to the opposite range's height.
    const gardenEast: Vec2 = [p[25][0] + 0.18 * (p[24][0] - p[25][0]), p[25][1] + 0.18 * (p[24][1] - p[25][1])]
    const gardenWest: Vec2 = [-164.111, -369.917]
    range(
      k,
      site,
      [p[11], p[3], p[28], p[27], p[26], p[25], gardenEast, gardenWest, p[14], p[13], p[12]],
      eaves,
      ketton,
      [0]
    )
    along(k, p[11], p[3], (w) => {
      arcade(k, w, 0.341, [4.51, 16.22, 26.27, 38.12, 47.48, 55.97, 62.84])
      ridge(k, 51.94, 6.726, eaves, 1.61)
      k.at(51.922, 0, 0, 0, () => ridge(k, 8.19, 5.038, eaves, 1.176))
    })
    along(k, gardenEast, gardenWest, (w) => garden(k, w))
    along(k, p[13], p[12], (w) => stair(k, w, 3))
    along(k, p[14], p[13], (w) => stair(k, w, 2))
    along(k, p[14], p[13], (w) => ridge(k, w, 10.781, eaves, 1.903))
    along(k, p[26], p[25], (w) => stair(k, w, 2))

    const lower = [p[14], gardenWest, gardenEast, ...p.slice(15, 25).reverse()]
    range(k, site, lower, 5.4, brick, [0, 1])
    along(k, gardenEast, p[24], (w) => annexe(k, w, 2))
    for (const [i, bays] of [
      [24, 9],
      [23, 1],
      [22, 1],
      [21, 1],
      [20, 2],
      [19, 0],
      [18, 0],
      [17, 0],
      [16, 1],
      [15, 0],
    ])
      along(k, p[i], p[i - 1], (w) => annexe(k, w, bays))

    // A short link folds back towards Hall and the Master's Lodge.
    range(k, site, [p[28], p[3], p[1], p[0], p[30], p[29]], 9.1, ketton, [0])
    along(k, p[1], p[30], (w) => ridge(k, w, 6.48, 9.1, 2.173))
    along(k, p[1], p[0], (w) => {
      lights(k, w / 2, 6.545, 1.771, 2.044, 3, ashlar)
      k.box(w / 2, 4.526, 0.055, w, 0.156, 0.254, ashlar)
      panel(k, w / 2, 1.575, 0.028, 1.333, 2.51, '#3b2b20')
      for (let j = -3; j <= 3; j++) panel(k, w / 2 + j * 0.174, 1.575, 0.051, 0.153, 2.34, '#574434')
      k.box(w / 2, 2.921, 0.048, 1.642, 0.19, 0.27, ashlar)
    })
    along(k, p[3], p[1], (w) => lights(k, w / 2, 6.545, 1.713, 2.044, 3, ashlar))
    return true
  },
} satisfies BuildingDetail
