import type { BuildingDetail } from './types'
import type { Vec2 } from '../../geo'
import {
  cornice,
  iron,
  ketton,
  pitch,
  ranges,
  riverfront,
  riverStone,
  roof,
  stack,
  valley,
} from './clareOldCourt'

// North half of the west range. Nine tall sash bays in the Master's Garden.
// The five mullioned bays inside the court return onto the Hall and end at
// the private door n1527257425. The river gate belongs to w139308031.
// https://stories.clare.cam.ac.uk/the-campaign-for-old-court/index.html
// https://architecturetoday.co.uk/clare-college-cambridge-witherford-watson-mann-architects/
export default {
  id: 'w139308035',
  name: 'Clare College west range and lodge',
  view: [-152.928, -128.826, -180.855, -126.105, 6.75],
  wall: ketton,
  roof,
  eaves: cornice + 0.539,
  roofRise: 0,
  facade(k, { w, h, z, yaw }) {
    k.at(0, h - cornice, 0, 0, () => {
      if (Math.sin(yaw) < -0.9) {
        if (z < -145) riverfront(k, 0, w, 1, 0)
        else if (z < -132) riverfront(k, 0, w, 4, 1)
        else riverfront(k, -0.456, w - 0.912, 4, 5)
      } else if (Math.sin(yaw) > 0.9) {
        const length = 14.1
        ranges(k, -w / 2 + 0.817 + length / 2, length, 5, 2, 'right')
      } else if (z < -140) {
        // Quieter brick end facing the River Room. The photographed recesses
        // are blind here, unlike the Master's Garden return.
        k.box(0, 5.042, 0.026, w, 12.706, 0.141, 'mixedStock:#bcbb9b:#a4a08f:0.68')
        k.box(0, 11.354, 0.093, w, 0.247, 0.396, riverStone.trim)
        // The corner hopper and iron pipe fall on the brick return.
        const outlet = w / 2 - 0.132
        k.cyl(outlet, 5.098, 0.157, 0.066, 0.066, 12.018, iron, 8)
        k.box(outlet, 11.102, 0.163, 0.353, 0.239, 0.285, iron)
        for (const y of [1.21, 4.65, 7.75, 10.676]) k.box(outlet, y, 0.151, 0.215, 0.096, 0.168, iron)
        // Blind panels sit behind the stone reveals in the winter view.
        // https://www.geograph.org.uk/photo/712555
        for (const y of [1.862, 5.615, 9.241]) {
          k.box(1.798, y, 0.096, 1.239, 2.023, 0.036, 'mixedStock:#a0a08a:#847e70:0.68')
          for (const s of [-1, 1]) {
            k.box(1.798 + s * 0.6845, y, 0.108, 0.13, 2.023, 0.156, riverStone.trim)
            k.box(1.798, y + s * 1.0785, 0.108, 1.499, 0.134, 0.156, riverStone.trim)
          }
        }
      }
    })
    return true
  },
  extra(k, { points: p }, h) {
    k.at(0, h - cornice, 0, 0, () => {
      const north: Vec2 = [-187.449, -141.068],
        south: Vec2 = [-184.725, -118.365]
      const east: Vec2 = [-182.125, -139.53]
      pitch(k, p[2], p[8], north, south, 2.54)
      pitch(k, p[7], p[5], south, north, 2.54)
      pitch(k, p[3], p[2], north, north, 2.54)
      pitch(k, p[4], p[3], east, north, 2.54)
      valley(k, p[5], east, north)
      // The 2008 and 2023 river views show one shaft on the Lodge.
      // The broad survey patch at the north corner may be temporary
      // works. It does not resolve a separate shaft.
      // https://www.geograph.org.uk/photo/7790512
      stack(k, -185.8, -127.93, 18.83, riverStone)
    })
  },
} satisfies BuildingDetail
