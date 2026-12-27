import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { bulstrodeDeck, bulstrodeDoor, bulstrodeLight, bulstrodeWall, type Opening } from './bulstrodeGardens'
import type { BuildingDetail } from './types'

const h = 8.2,
  brick = 'stock:#ceafa0',
  cap = 'metal:#55534c'
const colours = ['#576362', '#8b664f', '#4a5a65']

function garage(k: Kit, cut: Opening, x: number, y: number, paint: string) {
  cut(x, y, 2.44, 2.134)
  k.box(x, y + 1.07, -0.167, 2.455, 2.153, 0.082, '#514d48')
  k.box(x, y + 1.047, -0.113, 2.311, 2.051, 0.066, paint)
  for (const band of [0.513, 1.024, 1.535]) k.box(x, y + band, -0.074, 2.307, 0.027, 0.022, '#797369')
  k.box(x, y + 0.863, -0.064, 0.217, 0.045, 0.072, cap)
  k.box(x, y - 0.051, -0.018, 2.462, 0.121, 0.266, 'stone:#bdb5a6')
}

// The council's 2024 plan has three equal divisions with paired labels.
// Garage and entrance positions within them are inferred. The 2005
// planning report describes the solid end opposite Churchill Court.
export default {
  id: 'w169843791',
  name: 'Blenheim Court',
  partOf: 'w169843785',
  view: [-1317.53, -880.859, -1322.815, -860.742, 3.69],
  eaves: h,
  roofRise: 0,
  wall: brick,
  roof: cap,
  mass(k, b) {
    const level = foundationLevel(b)
    bulstrodeDeck(k, b.points, h)
    for (let i = 0; i < 4; i++) {
      bulstrodeWall(k, b.points, i, h, brick, (cut, w) => {
        k.box(0, h + 0.086, -0.072, w + 0.076, 0.269, 0.219, brick)
        k.box(0, h + 0.227, -0.061, w + 0.189, 0.072, 0.307, cap)
        if (i === 0 || i === 2) {
          k.box(-w / 2 + 0.31, 3.85, 0.049, 0.095, 8.58, 0.135, cap)
          return
        }
        const front = i === 1
        for (let j = 0; j < 3; j++) {
          const bay = ((j - 1) * w) / 3
          if (j !== 0) k.box(bay - w / 6, 3.97, 0.056, 0.212, 8.628, 0.159, 'stock:#c2a397')
          if (front) {
            k.box(bay, 2.636, 0.212, 2.822, 0.126, 0.74, cap)
            k.box(bay, 2.543, 0.204, 2.766, 0.077, 0.694, '#ded9ce')
          }
          for (const s of [-1, 1]) {
            const x = bay + (s * w) / 12
            const frame = front ? '#e7e1d4' : '#d9d6c9'
            if (front) {
              const entrance = bay + s * 0.737,
                drive = bay + s * 2.642
              garage(
                k,
                cut,
                drive,
                k.ground(drive, 0.15) - level + 0.037,
                'enamel:' + (s === -1 ? '#cecbc3' : '#c8c6be')
              )
              bulstrodeDoor(
                k,
                cut,
                entrance,
                k.ground(entrance, 0.173) - level + 0.087,
                colours[(j + (s > 0 ? 1 : 0)) % 3]
              )
            } else {
              const step = k.ground(x, 0.095) - level + 0.09
              bulstrodeLight(k, cut, x, step, 3.227, 2.284, frame, 3)
              k.box(x + s * 0.502, step + 0.979, -0.031, 0.053, 0.276, 0.115, cap)
            }
            bulstrodeLight(k, cut, x, front ? 3.308 : 2.926, 3.227, front ? 1.673 : 2.055, frame, 3, 1.18)
            bulstrodeLight(k, cut, x, 6.097, front ? 2.874 : 3.03, 1.518, frame, 3)
            if (front) k.box(x, 3.054, 0.015, 3.226, 0.471, 0.053, '#78685b')
          }
          k.box(bay, 5.346, 0.014, w / 3 - 0.22, 0.124, 0.114, 'stone:#c1b7a8')
        }
      })
    }
    return true
  },
} satisfies BuildingDetail
