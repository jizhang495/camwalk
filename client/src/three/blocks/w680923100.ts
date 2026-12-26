import type { Kit } from '../kit'
import { drain } from './garretWindows'
import { courtWindow, laneLamp } from './laneWindows'
import { battlement, face, oakArch } from './trinityGreatCourt'
import type { BuildingDetail } from './types'

// The two canted lecture rooms survive in the plan on the west side of
// Angel Court. Use the neighbouring Tudor range's window and lamp details.
// https://historicengland.org.uk/listing/the-list/list-entry/1126268
// https://openlab.citytech.cuny.edu/montgomeryarch1230sp2017/files/2017/05/Portfolio-Cambridge-Trinity-College-Library.pdf#page=5
const brick = 'stock:#d6c2a7'
const dressing = 'stone:#d7b482'
const worn = 'stone:#b29671'

function courses(k: Kit, w: number, n: number, door = false) {
  if (!door) {
    k.box(0, 0.118, 0.013, w + 0.056, 0.603, 0.182, 'stock:#9d8b77')
    k.box(0, 0.441, 0.041, w + 0.105, 0.111, 0.23, worn, 0.186)
  }
  k.box(0, 4.398, 0.051, w + 0.084, 0.113, 0.214, worn)
  k.box(0, 4.482, 0.064, w + 0.102, 0.068, 0.257, dressing)
  k.box(0, 8.203, 0.041, w + 0.073, 0.153, 0.218, worn)
  if (n) battlement(k, w, 8.32, n, brick)
  else k.box(0, 8.536, 0, w, 0.488, 0.315, brick)
}

function transom(k: Kit, y: number, h: number, n: number, pitch: number) {
  courtWindow(k, 0, y, h, n, pitch, dressing)
  k.box(0, y + 0.645 * h, 0.106, n * pitch, 0.091, 0.152, dressing)
  if (n >= 3) k.box(0, y + h + 0.16, 0.115, n * pitch + 0.401, 0.082, 0.239, worn)
}

export default {
  id: 'w680923100',
  name: 'Trinity College · Angel Court lecture room bays',
  view: [28.769, -295.885, 16.564, -296.505, 3.915],
  wall: brick,
  roof: 'slate:#a6aaad',
  facade: () => true,
  extra(k, { points: p }) {
    function bay(a: number, b: number, count: number, n: number, pitch = 0.614) {
      face(k, p[a], p[b], (w) => {
        courses(k, w, n)
        transom(k, 1.071, 2.597, count, pitch)
        transom(k, 5.107, 2.463, count, pitch)
      })
    }
    // A broad shallow projection onto the grass, set between two
    // unequal recesses. Its north return meets the modern cross-wing.
    bay(16, 15, 2, 1, 0.524)
    bay(14, 13, 5, 3, 0.662)
    bay(12, 11, 3, 3, 0.685)
    for (const a of [15, 13])
      face(k, p[a], p[a - 1], (w) => {
        courses(k, w, 0)
        drain(k, 0, 8.287)
      })

    // Each end turns on a different pattern of short faces.
    bay(22, 21, 1, 1)
    bay(21, 19, 4, 3, 0.656)
    bay(19, 18, 1, 1, 0.521)
    bay(9, 8, 1, 1)
    bay(8, 7, 1, 1)
    bay(7, 5, 3, 2, 0.537)
    bay(5, 4, 1, 1)
    bay(4, 3, 1, 1, 0.511)
    for (const a of [10, 18, 17, 24, 23, 3, 2]) face(k, p[a], p[a - 1], (w) => courses(k, w, 0))
    face(k, p[25], p[24], (w) => {
      courses(k, w, 1)
      transom(k, 5.164, 2.204, 2, 0.56)
      drain(k, 0.875, 8.29)
    })
    face(k, p[26], p[25], (w) => {
      courses(k, w, 2, true)
      oakArch(k, 0.191, 0.728, 2.149, 0.479, dressing)
      laneLamp(k, 0.191, 3.479)
      transom(k, 5.191, 2.212, 2, 0.627)
    })
    face(k, p[1], p[0], (w) => {
      courses(k, w, 2)
      transom(k, 1.454, 1.942, 2, 0.572)
      transom(k, 5.15, 2.21, 2, 0.572)
    })
    // The long west wall and the northern part of the east wall are
    // shared with the Great Court and Angel Court ranges respectively.
  },
} satisfies BuildingDetail
