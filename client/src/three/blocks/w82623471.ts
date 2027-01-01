import type { Kit } from '../kit'
import { glazed, sheet, shrub, threshold, walls } from '../regional/placeParts'
import { lapBoards, shedDoor, shedRoof } from './sheepsGreen'
import type { BuildingDetail } from './types'

// The museum closed in 2013. Refer to Alison Avery's photographs for
// the fabric of the hut only, leaving the door shut and notice case empty.
const green = '#284438',
  trim = '#38362e',
  cover = 'ribbedMetal:#5b5a52',
  eaves = 2.49

function lantern(k: Kit, x: number) {
  const iron = 'metal:#2f312e'
  k.box(x, 1.992, 0.119, 0.061, 0.22, 0.216, iron)
  k.cyl(x, 1.969, 0.233, 0.093, 0.066, 0.207, 'glass:#a29878', 5)
  k.cyl(x, 2.113, 0.233, 0.031, 0.128, 0.086, iron, 5)
  k.cyl(x, 1.837, 0.233, 0.083, 0.019, 0.068, iron, 5)
}

export default {
  id: 'w82623471',
  name: 'Former Rupert Brooke Museum',
  partOf: 'w82623473',
  view: [-1444, 3005, -1452.75, 3002.5, 1.4],
  wall: trim,
  roof: cover,
  eaves,
  roofRise: 0.84,
  mass(k, site) {
    if (site.points.length !== 4) return false
    shedRoof(k, site.points, eaves, 0.84, cover, trim, trim)
    walls(k, site, eaves, (face, base, i) => {
      const half = face.w / 2
      sheet(
        k,
        [
          [-half, base, 0],
          [-half, eaves, 0],
          [half, eaves, 0],
          [half, base, 0],
        ],
        'weatheredOak:#615952'
      )
      k.at(0, base, 0, 0, () => lapBoards(k, face.w, eaves - base, '#4e453d'))
      k.box(-half, (base + eaves) / 2, 0, 0.117, eaves - base, 0.14, trim)
      k.box(0, 2.437, 0.103, face.w + 0.26, 0.142, 0.29, trim)
      if (i === 0 || i === 2) {
        k.box(0, 2.413, 0.276, face.w + 0.16, 0.086, 0.078, 'metal:#383935')
        k.cyl(half - 0.134, (2.4 + base) / 2, 0.214, 0.048, 0.048, 2.4 - base, 'metal:#343532', 7)
      }
      const windows = i === 0 ? [-5.24, -2.96, 3.04, 5.28] : i === 1 ? [0] : []
      k.at(0, 0, 0.053, 0, () => {
        for (const x of windows)
          glazed(k, x, 0.91, 1.489, 1.125, { frame: green, transom: 0.67, glass: 'glass:#33403b', sill: trim })
      })
      if (i !== 0) return
      const y = threshold(k, site, face, -0.47)
      k.at(0, 0, 0.056, 0, () => shedDoor(k, -0.47, y + 0.075, green, trim))
      k.box(-0.47, y, 0.236, 1.224, 0.134, 0.461, 'stone:#aa9e8a')
      for (const x of [-1.365, 0.44]) lantern(k, x)
      k.box(1.367, 1.439, 0.097, 1.012, 0.84, 0.111, green)
      k.box(1.367, 1.439, 0.159, 0.917, 0.741, 0.022, 'glass:#434f45')
      shrub(k, -5.717, 0.541, 0.794, '#52643d')
      shrub(k, -4.965, 0.574, 0.584, '#627247')
    })
    return true
  },
} satisfies BuildingDetail
