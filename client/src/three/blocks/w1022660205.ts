import type { Kit } from '../kit'
import { coat, flat } from '../regional/homeFinish'
import type { Hole } from '../regional/homeFronts'
import { cover } from '../regional/wallFrame'
import { atHeight, staffDoor, steelLights, yardWall } from './coldhamsRail'
import type { BuildingDetail } from './types'

// Small detached plant building between the depot and the cycle bridge.
// The chimney node falls about 1.45 m inside the east face.
// https://www.openstreetmap.org/node/9431770661
// https://greatercambridgeplanning.org/media/1lql15qj/cd231-daylight-and-sunlight-report.pdf#page=32
const eave = 3.9
const wall = coat('brick:#a05c45'),
  foot = coat('brick:#75473a')
const paint = (y: number) => (y < 0.53 ? foot : wall)
const metal = 'metal:#626a65',
  coping = 'stone:#b9b7af'

function flue(k: Kit) {
  const brick = 'brick:#d6987b'
  k.at(4.22, 0, -1.45, 0, () => {
    k.box(0, 4.93, 0, 2.31, 2.39, 2.29, brick)
    k.box(0, 6.12, 0, 2.39, 0.162, 2.36, coping)
    k.box(0, 9.59, 0, 1.96, 6.94, 1.92, brick)
    for (const y of [7.11, 10.28, 12.55]) k.box(0, y, 0, 2.03, 0.079, 1.99, metal)
    k.box(0, 13.08, 0, 2.12, 0.291, 2.09, brick)
    k.box(0, 13.26, 0, 2.23, 0.155, 2.17, 'stone:#88827b')
    k.box(0, 13.347, 0, 1.68, 0.026, 1.61, '#343332')
  })
}

function vent(k: Kit, cut: Hole[], x: number, w: number) {
  steelLights(k, cut, x, w, 1.62, 3.02, 1, metal, '#2e383a')
  for (let i = 0; i < 9; i++) k.box(x, 1.76 + i * 0.136, -0.021, w - 0.13, 0.079, 0.126, 'metal:#747d7e', -0.43)
  k.box(x, 3.124, 0.019, w + 0.34, 0.162, 0.143, coping)
}

export default {
  id: 'w1022660205',
  name: 'Coldham Lane depot chimney house',
  partOf: 'w45270666',
  view: [2055.6, -328.29, 2047.8, -319.2, 2.15],
  eaves: eave,
  roofRise: 0,
  mass(k, site) {
    cover(
      k,
      site.points.map((p) => atHeight(p, eave)),
      flat('metal:#86837e')
    )
    const level = [eave, eave]
    yardWall(k, site, 0, level, paint, (w, cut) => {
      flue(k)
      for (const x of [1.82, w - 1.72]) vent(k, cut, x, 1.59)
    })
    yardWall(k, site, 1, level, paint, (w, cut, ground) => {
      for (const x of [2.13, 7.69]) {
        steelLights(k, cut, x, 2.62, 1.97, 3.08, 4, 'metal:#a5aaa7')
        k.box(x, 3.18, 0.029, 3.09, 0.169, 0.133, coping)
      }
      k.box(4.91, 2.95, 0.096, 0.48, 0.21, 0.19, metal)
      k.box(4.91, 2.89, 0.184, 0.39, 0.112, 0.109, '#ddd6bf')
      for (const x of [0.23, w - 0.22]) {
        const low = ground(x) - 0.12
        k.box(x, (eave + low) / 2, 0.108, 0.115, eave - low, 0.162, metal)
      }
    })
    yardWall(k, site, 2, level, paint, (_, cut) => {
      for (const x of [1.95, 5.96]) {
        steelLights(k, cut, x, 2.88, 1.42, 2.86, 4, metal, 'glass:#435253')
        k.box(x, 2.24, -0.027, 2.81, 0.057, 0.115, metal)
        k.box(x, 2.96, 0.011, 3.32, 0.159, 0.14, coping)
      }
    })
    yardWall(k, site, 3, level, paint, (w, cut, ground) => {
      const low = ground(3.15) - 0.058
      for (const x of [2.56, 3.74]) staffDoor(k, cut, x, low, 'enamel:#495c61', false)
      k.box(3.15, low + 2.32, 0.12, 2.66, 0.184, 0.39, coping)
      vent(k, cut, 7.37, 2.95)
      for (const x of [0.19, w - 0.21]) k.box(x, 1.87, 0.068, 0.137, 4.01, 0.148, metal)
    })
    return true
  },
} satisfies BuildingDetail
