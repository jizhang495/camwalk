import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { lights, onEdge, opening, wall, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { plantedWall } from '../regional/newmarketFoliage'
import { shopFront } from '../regional/newmarketStores'
import { bistro, counter } from './displayJoinery'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// The installer shows the screen turning the corner, interrupted by one
// high window. The red lettering on top is visible across the parking bays.
// https://www.viritopia.com/case-studies/nandos-cambridge
// https://www.geograph.org.uk/photo/7346502
const frame = '#302f2e',
  red = '#bb2930'
const timber = ['#7c6246', '#8f7050', '#70553f', '#73553d']
const sill = 0.081

function letters(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  k.sign(x, y, z, w, h, 'Nando’s', 'transparent', red, 0, {
    font: 'Georgia,serif',
    height: 0.934,
    weight: 800,
    raised: true,
  })
}

function outline(k: Kit) {
  // A bent red light tube, with the bird's tail, comb, legs and heart.
  const stroke = (points: Vec2[]) => {
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [u, v] = points[i]
      k.rod(x, y, 0.432, u, v, 0.432, 0.025, '#e63d35', 5)
    }
  }
  stroke([
    [-0.27, 0.17],
    [-0.55, 0.44],
    [-0.84, 0.43],
    [-1.08, 0.17],
    [-1.13, -0.128],
    [-0.9, -0.382],
    [-0.94, -0.145],
    [-0.78, 0.061],
    [-0.527, 0.038],
    [-0.401, -0.399],
    [-0.156, -0.639],
    [0.188, -0.683],
    [0.495, -0.486],
    [0.647, -0.153],
    [0.564, 0.12],
    [0.357, 0.293],
    [0.351, 0.576],
    [0.594, 0.738],
    [0.352, 0.815],
    [0.289, 1.061],
    [-0.082, 1.089],
    [-0.269, 0.826],
    [-0.209, 0.559],
    [-0.27, 0.17],
  ])
  stroke([
    [-0.205, 1.03],
    [-0.406, 1.051],
    [-0.473, 1.317],
    [-0.271, 1.585],
    [0.109, 1.663],
    [0.253, 1.443],
    [0.201, 1.117],
  ])
  stroke([
    [0.042, -0.439],
    [-0.237, -0.167],
    [-0.212, 0.004],
    [-0.05, 0.006],
    [0.053, -0.114],
    [0.16, 0.008],
    [0.329, 0.021],
    [0.32, -0.129],
    [0.042, -0.439],
  ])
  for (const s of [-1, 1])
    stroke([
      [s * 0.147, -0.673],
      [s * 0.159, -0.925],
      [s * 0.316, -1.069],
      [s * 0.013, -1.069],
    ])
}

function screen(k: Kit, s: Site) {
  const { width: w, ring } = s
  const left = 0.183,
    right = 10.486,
    door = 4.469
  const top = 3.609,
    ground = sill + 0.012
  const glass = opening((left + right) / 2, right - left, ground, top, 0.173, frame)
  wall(
    k,
    s,
    ring[0],
    ring[1],
    {
      tops: 5.67,
      bands: [
        [0.275, coat('zinc:#524e46')],
        [5.71, coat('plank:#4e3f33')],
      ],
      ops: [glass],
    },
    () => {
      const l = door - 0.763,
        r = door + 0.763
      for (const [a, b, n] of [
        [left, l, 3],
        [l, r, 1],
        [r, right, 5],
      ]) {
        const pane = opening((a + b) / 2, b - a, ground, top, glass.deep)
        lights(k, pane, { parts: n, frame, glass: clearPane, transom: 2.296 })
        for (let i = 0; i < n; i++)
          for (const y of [0.887, 1.496]) {
            const x = a + ((i + 0.5) * (b - a)) / n
            k.box(x, y, -0.132, 0.156, 0.022, 0.009, '#abafa3')
          }
      }
      k.box(r - 0.135, 1.19, -0.038, 0.039, 0.731, 0.042, 'metal:#c09656')
      for (const y of [0.866, 1.532]) k.box(r - 0.135, y, -0.101, 0.038, 0.031, 0.141, 'metal:#c09656')
      k.box(door, ground - 0.072, -0.024, 1.603, 0.143, 0.344, '#73695e')
      k.box(door, 2.689, -0.028, 2.261, 0.063, 0.038, frame)
      letters(k, door, 2.69, 0.038, 2.192, 0.598)
      for (let i = 0; i < 39; i++) {
        const y = 0.332 + i * 0.137
        const start = y < top ? right : 0
        k.box((w + start) / 2, y, 0.036, w - start, 0.093, 0.113, timber[i % 4])
      }
      plantedWall(k, 10.846, 0.675, w - 10.783, 4.208, 382)
      k.at(13.41, 2.396, 0.083, 0, () => outline(k))
      for (const x of [0.871, 3.501]) k.box(x, 5.831, -0.077, 0.048, 0.506, 0.053, frame)
      letters(k, 2.198, 6.046, 0.068, 3.611, 0.795)
    }
  )
  onEdge(k, ring[1], ring[2], () => {
    for (let i = 0; i < 39; i++) {
      const y = 0.332 + i * 0.137
      const l = y < 3.533 && y > 2.804 ? 4.134 : 0
      k.box((l + 14.541) / 2, y, 0.026, 14.541 - l, 0.093, 0.113, timber[(i + 1) % 4])
    }
    plantedWall(k, -0.071, 0.675, 4.52, 2.085, 73)
    plantedWall(k, -0.071, 3.577, 4.52, 1.306, 17)
    for (const x of [-0.071, 3.871]) plantedWall(k, x, 2.76, 0.573, 0.817, 98)
    letters(k, 2.197, 4.249, 0.479, 3.492, 0.802)
  })
}

// Nine rows of photovoltaic modules flank the two plant boxes in the
// existing study. The reported count is firm, the layout an estimate.
// https://www.nandos.co.uk/restaurants/cambridge-retail-park
function solar(k: Kit) {
  for (let j = 0; j < 9; j++) {
    const n = j === 8 ? 9 : 11
    const z = j === 8 ? -21.651 : -1.64 - j * 1.858
    for (let i = 0; i < n; i++) {
      const x = 7.714 + (i - (n - 1) / 2) * 1.284
      k.box(x, 5.548, z, 1.147, 0.061, 1.681, '#2e3b4f', 0.149)
    }
  }
}

// Visitor photographs show the clear clerestory behind the pendants,
// timber dividers, exposed tracks and an open kitchen behind a dark rail.
// https://www.rateyournandos.com/restaurant/cambridge-retail-park
function dining(k: Kit) {
  k.box(7.719, sill - 0.037, -5.741, 15.462, 0.072, 11.14, '#86705b')
  k.box(7.753, 4.828, -5.642, 15.515, 0.093, 11.26, '#4d4945')
  k.box(7.745, 2.382, -11.236, 15.566, 4.812, 0.141, '#70523a')
  k.box(15.297, 3.119, -16.481, 0.168, 1.381, 1.811, '#564f49')
  for (const z of [-1.701, -4.634, -7.432, -10.154]) {
    k.box(7.758, 4.68, z, 15.522, 0.178, 0.138, frame)
    k.box(7.758, 4.456, z, 15.51, 0.053, 0.051, 'metal:#9d7449')
  }
  for (let i = 0; i < 11; i++) {
    const x = 1.059 + i * 1.329,
      z = -2.376 - (i % 3) * 1.928
    const y = 2.419 + (i % 4) * 0.161
    k.cyl(x, (4.792 + y) / 2, z, 0.013, 0.013, 4.792 - y, frame, 5)
    k.cyl(x, y, z, 0.139, 0.234, 0.317, ['#a88967', '#6b5d53', '#bb8a68'][i % 3], 8)
    k.cyl(x, y - 0.159, z, 0.215, 0.215, 0.019, 'light:#ffe6a4', 8)
  }
  for (const z of [-1.916, -4.964, -8.316])
    for (const x of [1.86, 7.42, 10.581, 13.467]) {
      if (z < -7 && x > 9) continue
      k.at(x, sill, z, 0.167, () => bistro(k, '#b8865c', '#617465'))
    }
  k.at(11.411, sill, -8.959, 0, () => counter(k, 6.339, '#945f41', '#53463f'))
  k.box(11.336, 2.219, -11.136, 6.653, 2.201, 0.093, frame)
  for (let j = 0; j < 4; j++) {
    const x = 8.976 + j * 1.51
    k.box(x, 2.671, -11.039, 1.36, 0.697, 0.161, '#b4814b')
    k.box(x, 2.672, -10.946, 1.156, 0.553, 0.037, '#d6bd96')
  }
  k.box(3.912, 2.594, -11.093, 3.634, 2.033, 0.183, '#32524d')
  for (let i = 0; i < 7; i++)
    k.box(
      2.593 + i * 0.446,
      2.603,
      -10.981,
      0.343,
      1.131 + 0.099 * (i % 3),
      0.061,
      ['#b84936', '#ad9d59', '#b9744a'][i % 3],
      0,
      0,
      -0.29 + 0.077 * i
    )
  for (const x of [2.713, 6.123]) {
    k.cyl(x, 0.353, -1.131, 0.254, 0.175, 0.551, '#a9613c', 9)
    leafyShrub(k, [x, 0.571, -1.131], 0.951, 1.675, foliage('#768853'), { seed: x, cards: 42 })
  }
}

export default {
  id: 'w449838883',
  name: 'Nando’s',
  view: [1872.37, -496.273, 1868.406, -503.695, 1.596],
  mass(k, site) {
    return shopFront(k, site, 0, 5.67, (k, s) => {
      screen(k, s)
      solar(k)
      dining(k)
    })
  },
} satisfies BuildingDetail
