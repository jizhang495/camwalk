import type { Kit } from '../kit'
import { onEdge, opening, wall, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { shopDoors, shopFront } from '../regional/newmarketStores'
import { lining } from './displayJoinery'
import { bottleShelf } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// The store photograph puts the door inside the car park. A service
// leaf and a circular plaque stand to its left.
// https://www.majestic.co.uk/stores/cambridge
const dark = '#323338'
const wood = '#745138'

function racks(k: Kit) {
  lining(k, 6.153, 3.436, 5.454, '#b8b6ad', '#73685f')
  // Two upright wooden runs and a low central stack of cases.
  for (const s of [-1, 1]) {
    k.at(1.398 * s, 0, -5.392, 0, () => bottleShelf(k, 2.761, wood))
    k.at(3.014 * s, 0, -2.973, (-s * Math.PI) / 2, () => bottleShelf(k, 2.326, wood))
  }
  for (let j = 0; j < 3; j++) {
    const x = j % 2 ? -1.302 : 1.482,
      z = -2.474 - 0.661 * j
    for (let i = 0; i < 3; i++) {
      const y = 0.146 + 0.298 * i
      k.box(x, y, z, 1.046, 0.294, 0.634, i % 2 ? '#c29e71' : '#c9ac79')
      k.box(x, y, z + 0.32, 0.088, 0.286, 0.011, '#e7d8bd')
      k.box(x - 0.311, y, z + 0.32, 0.11, 0.063, 0.011, '#4f3f37')
    }
  }
}

function poster(k: Kit, x: number) {
  k.box(x, 1.428, 0.033, 0.872, 1.329, 0.068, '#414245')
  k.box(x, 1.428, 0.074, 0.811, 1.271, 0.019, '#d7cdc1')
  k.box(x, 1.462, 0.086, 0.798, 0.691, 0.013, '#943933')
  k.box(x, 1.464, 0.099, 0.111, 0.439, 0.022, '#343d38')
  k.box(x, 1.707, 0.099, 0.042, 0.165, 0.022, '#47453f')
  k.box(x, 1.447, 0.122, 0.116, 0.17, 0.029, '#dfd1a5')
}

function entrance(k: Kit, s: Site) {
  const { ring, width: w } = s
  const low = s.grade(8.486, 0) + 0.064
  const doors = opening(8.486, 4.958, low, 2.777, 0.244, dark)
  const side = opening(4.814, 0.861, s.grade(4.814, 0) + 0.075, 2.191, 0.135)
  wall(k, s, ring[4], ring[5], {
    tops: 3.941,
    bands: [[4, coat('painted:#e3e2dd')]],
    ops: [side, doors],
  })
  k.at(doors.x, low, -doors.deep, 0, () => racks(k))
  shopDoors(k, doors, dark, 2.379)
  k.box(side.x, (side.low + side.top) / 2, -0.132, side.w, side.top - side.low, 0.077, '#48494e')
  k.box(side.x, 1.759, -0.076, 0.179, 0.216, 0.046, '#d9d3c4')
  k.box(side.x + 0.288, 1.154, -0.047, 0.134, 0.04, 0.09, '#a5a59f')
  k.box(5.622, 1.432, 0.035, 0.116, 0.178, 0.069, dark)
  poster(k, 0.862)
  poster(k, 11.921)
  // Horizontal timber extends down one narrow pier at the left.
  for (let i = 0; i < 20; i++) {
    const left = 2.351,
      right = i >= 14 ? w + 0.039 : 3.94
    const tint = ['#413f3f', '#45413f', '#454344'][i % 3]
    k.box((left + right) / 2, 0.23 + i * 0.187, 0.064, right - left, 0.18, 0.134, tint)
  }
  k.sign(8.421, 3.33, 0.155, 7.143, 0.802, 'MAJESTIC WINE', 'transparent', '#ebe8dd', 0, {
    font: 'Georgia,serif',
    weight: 600,
    raised: true,
    height: 0.848,
    tracking: 0.017,
  })
  k.cyl(3.148, 1.47, 0.169, 0.463, 0.463, 0.069, '#27292b', 20, Math.PI / 2)
  k.cyl(3.148, 1.47, 0.211, 0.321, 0.321, 0.022, '#b5b2a4', 20, Math.PI / 2)
  k.cyl(3.148, 1.47, 0.233, 0.284, 0.284, 0.027, '#343539', 16, Math.PI / 2)
  k.sign(3.148, 1.458, 0.255, 0.384, 0.328, 'M', 'transparent', '#ded6b7', 0, { font: 'Georgia,serif' })
  onEdge(k, ring[3], ring[4], (len) => {
    k.box(len - 4.089, 3.269, 0.078, 8.176, 0.507, 0.151, dark)
    for (const x of [len - 6.47, len - 3.82, len - 1.26]) poster(k, x)
  })
}

export default {
  id: 'w171931899',
  name: 'Majestic Wine',
  view: [1808.368, -584.908, 1799.029, -580.66, 2.1],
  mass: (k, site) => shopFront(k, site, 4, 3.941, entrance),
} satisfies BuildingDetail
