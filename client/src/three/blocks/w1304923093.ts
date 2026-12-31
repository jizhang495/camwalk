import type { Kit } from '../kit'
import { lights, opening, wall, type Opening, type Site } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { shopDoors, shopFront } from '../regional/newmarketStores'
import { bistro, counter } from './displayJoinery'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// The red awning faces Newmarket Road. The entrance and long fascia
// turn the corner towards the raised approach from the car park.
// N Chadwick, https://www.geograph.org.uk/photo/5869601 (20 April 2018)
// and https://www.geograph.org.uk/photo/5600182 (29 June 2017).
const brick = coat('brick:#633e33')
const frame = '#393632'
const red = '#c5432f'
const floor = 0.327
const top = 4.65
const door = 19.557
const style = { font: '"Segoe Script",cursive', weight: 700, raised: true, height: 0.907 }

function shutter(k: Kit, o: Opening, large: boolean) {
  const { x, w, low, top, deep } = o,
    l = x - w / 2,
    r = x + w / 2
  sheet(k, l, r, low, top, -deep, large ? '#b6b1a4' : frame)
  const n = large ? 5 : 9
  for (let i = 1; i < n; i++) {
    const y = low + (i * (top - low)) / n
    sheet(k, l, r, y, y + 0.027, 0.009 - deep, large ? '#7d7a74' : '#232322')
  }
}

// Loaders and louvres occupy the same positions as in the street study.
// The slim canopy at this end deepens in front of the restaurant.
function approach(k: Kit, s: Site) {
  const { width: w, ring } = s
  const load = opening(5.637, 2.301, s.grade(5.637, 0.33), 2.3, 0.156)
  const air = opening(9.395, 1.801, s.grade(9.395, 0.33), 2.1, 0.135)
  const left = opening(14.438, 6.109, 0.704, 2.868, 0.105, frame)
  const right = opening(25.371, 7.638, 0.777, 2.868, 0.105, frame)
  const entry = opening(door, 3.884, s.grade(door, 0.3) + 0.043, 2.868, 0.218, frame)
  wall(
    k,
    s,
    ring[1],
    ring[2],
    { tops: top, bands: [[top + 0.1, brick]], ops: [load, air, left, right, entry] },
    () => {
      shutter(k, load, true)
      shutter(k, air, false)
      for (const o of [left, right]) {
        lights(k, o, { frame, parts: o === left ? 3 : 4, glass: clearPane })
        k.box(o.x, (o.low + 0.107) / 2, 0.024, o.w, o.low - 0.107, 0.066, frame)
      }
      shopDoors(k, entry, frame, 2.426)
      k.box(door, (entry.low + floor) / 2, -0.422, entry.w, floor - entry.low, 0.394, '#746c5c')
      k.box(w - 0.416, 2.434, 0.053, 0.829, 3.446, 0.122, frame)
      k.box(20.298, 3.284, 0.057, 17.821, 0.791, 0.122, '#533728')
      for (let i = 0; i < 8; i++) k.box(20.298, 2.926 + i * 0.101, 0.127, 17.821, 0.028, 0.049, '#382821')
      for (const x of [11.364, 14.932, 17.49, 21.604, 24.362, 27.278, 29.192])
        k.box(x, 3.285, 0.164, 0.057, 0.813, 0.077, frame)
      k.sign(24.221, 3.255, 0.217, 2.716, 0.631, 'Pizza Hut', 'transparent', '#e55b38', 0, style)
      k.box(door, 3.498, 0.546, 3.104, 0.691, 0.249, '#83392f')
      k.sign(door, 3.532, 0.674, 2.849, 0.548, 'Pizza Hut', 'transparent', '#fff1b4', 0, style)
      k.box(w / 2, 4.359, 0.926, w + 0.172, 0.574, 2.052, '#686765')
      k.box(w / 2, 4.037, 0.937, w + 0.183, 0.079, 2.044, frame)
      for (let i = 0; i < 41; i++) k.box(9.733 + i * 0.49, 3.961, 1.689, 0.092, 0.114, 0.092, 'light:#ffd298')
    }
  )
}

function road(k: Kit, s: Site) {
  const front = opening(8.042, 13.593, 0.832, 3.362, 0.132, frame)
  wall(k, s, s.ring[2], s.ring[3], { tops: top, bands: [[top + 0.1, brick]], ops: [front] }, (w) => {
    lights(k, front, { frame, parts: 5, glass: clearPane })
    k.box(w / 2, 4.362, 0.148, w + 0.103, 0.575, 0.352, '#797671')
    k.box(w / 2, 4.033, 0.153, w + 0.119, 0.086, 0.381, '#3f3430')
    k.box(front.x, 3.173, 0.586, front.w + 0.102, 0.065, 1.264, red, 0.421)
    k.box(front.x, 2.828, 1.157, front.w + 0.108, 0.241, 0.044, red)
    k.sign(
      front.x,
      2.831,
      1.183,
      front.w - 0.216,
      0.197,
      'Pizza    Beer    Ribs    Fries    Shakes    Ice Cream    Salad    Wine    Beer    Ribs    Fries',
      'transparent',
      '#f5e8cc',
      0,
      { ...style, raised: false, pixelsPerMetre: 144 }
    )
    for (const x of [1.274, 4.64, 8.024, 11.434, 14.812])
      k.rod(x, 2.599, 0.055, x, 2.903, 1.144, 0.022, frame, 6)
    k.sign(17.194, 3.053, 0.078, 4.073, 0.961, 'Pizza Hut', 'transparent', '#d84932', 0, style)
    for (const x of [1.828, 8.141, 15.089]) k.box(x, 3.593, 0.138, 0.343, 0.144, 0.263, '#dccfb6')
  })
}

// The night view shows pale tabletops below the valances and warm lights
// over the seating. The exact booth spacing and rear service line are estimates.
function booth(k: Kit, x: number, z: number) {
  k.box(x, 0.736, z, 2.469, 0.411, 0.468, '#823931')
  k.box(x, 1.195, z - 0.217, 2.469, 0.731, 0.139, '#a75441', -0.073)
  k.box(x, 0.948, z, 2.465, 0.111, 0.479, '#b7583f')
  for (const u of [x - 0.616, x + 0.616]) {
    k.cyl(u, 0.874, z + 0.614, 0.036, 0.036, 0.688, frame, 7)
    k.box(u, 1.233, z + 0.614, 1.038, 0.063, 0.695, '#d5a763')
  }
}

function dining(k: Kit) {
  k.box(20.793, floor - 0.039, -9.281, 18.926, 0.078, 18.188, '#967358')
  k.box(20.793, 3.833, -9.281, 18.926, 0.089, 18.188, '#645141')
  k.box(20.733, 2.056, -18.374, 19.103, 3.661, 0.134, '#934232')
  k.box(11.218, 2.056, -9.271, 0.156, 3.661, 18.334, '#a6704e')
  // Raised end away from the entrance follows the rising verge outside.
  k.box(28.161, 0.423, -9.263, 3.91, 0.211, 18.182, '#905e42')
  for (let i = 0; i < 5; i++) booth(k, 28.092, -2.393 - i * 2.912)
  for (const x of [13.019, 15.871, 22.931, 25.073])
    for (const z of [-1.384, -4.063, -6.718])
      k.at(x, floor, z, x < 16 ? 0.124 : -0.141, () => bistro(k, '#d09861', x < 16 ? '#6d4736' : red))
  k.at(16.738, floor, -9.216, 0, () => counter(k, 9.113, '#943b2c', '#da9858'))
  k.box(15.874, 1.831, -11.23, 8.437, 2.974, 0.129, '#7d392e')
  for (let i = 0; i < 5; i++) k.box(12.813 + 1.485 * i, 2.335, -11.104, 1.377, 0.682, 0.114, 'light:#fbd08c')
  for (const x of [14.014, 23.739, 28.519]) {
    k.box(x, 3.73, -7.716, 0.099, 0.136, 14.885, frame)
    for (let n = 0; n < (x > 28 ? 5 : 3); n++) {
      const z = -1.419 - n * 2.912
      k.cyl(x, 3.139, z, 0.017, 0.017, 1.088, frame, 6)
      k.cyl(x, 2.641, z, 0.173, 0.276, 0.367, '#b64a30', 12)
      k.cyl(x, 2.453, z, 0.262, 0.239, 0.031, 'light:#ffd58e', 12)
    }
  }
  // Roller blinds sit just inside both runs of windows.
  for (const [x, w] of [
    [14.438, 6.103],
    [25.371, 7.622],
  ])
    k.box(x, 2.646, -0.31, w, 0.431, 0.043, red)
  k.box(29.699, 2.991, -7.981, 0.048, 0.699, 13.569, red)
}

export default {
  id: 'w1304923093',
  name: 'Pizza Hut',
  view: [1877.884, -629.538, 1871.301, -623.345, 2.015],
  mass(k, site) {
    return shopFront(k, site, [1, 2], top, (k, s) => {
      approach(k, s)
      road(k, s)
      dining(k)
    })
  },
} satisfies BuildingDetail
