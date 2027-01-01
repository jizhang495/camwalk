import { clippedHedge } from '../regional/clippedHedge'
import { climber } from '../regional/defrevilleParts'
import { garageDoor, glazed, pitched } from '../regional/placeParts'
import { length, yawOf } from '../roadPlan'
import { millBoarding } from './millBoarding'
import type { BuildingDetail } from './types'

// Mill Way looking west from the bridge. John Sutton, 17 May 2022.
// https://www.geograph.org.uk/photo/7174370
const wall = 'stock:#b8aa94'
const roof = 'agedClay:#a38c70'
const grey = ['#98938a', '#a19d91', '#908c83']
const ivory = '#efe9db'
const eaves = 2.86
const ridge = 5.67
export default {
  id: 'w201277396',
  name: 'Mill Way garage and annexe',
  view: [-1361.11, 3156.52, -1378.6, 3153.55, 3.15],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points: p }) {
    const d = length(p[0], p[1]) / 2,
      w = length(p[1], p[2]) / 2
    const base = k.scope === 'building' ? -0.12 : -0.28
    k.at((p[0][0] + p[2][0]) / 2, 0, (p[0][1] + p[2][1]) / 2, yawOf(p[3], p[0]), () => {
      k.box(0, (eaves + base) / 2, 0, 2 * w, eaves - base, 2 * d, wall)
      pitched(k, { w, d, eaves, ridge, finish: roof, wall: '#373331', trim: ivory, over: 0.17, verge: 0.16 })
      for (const s of [-1, 1]) {
        k.at(s * w, 0, 0, (s * Math.PI) / 2, () => {
          millBoarding(k, d, 2.19, eaves, ridge, grey)
          k.at(0, 0, 0.044, 0, () =>
            glazed(k, 0, 3.53, 1.105, 0.755, { lights: 2, glass: 'glass:#606c54', frame: ivory, sill: ivory })
          )
          if (s > 0) {
            garageDoor(k, 0, -0.04, 3.75, '#caccc5', ivory)
            k.box(0, 0.93, 0.101, 0.147, 0.037, 0.052, 'metal:#454342')
            if (k.scope === 'district') {
              clippedHedge(
                k,
                [
                  [-d, 0.252],
                  [-d + 0.56, 0.252],
                ],
                0.98,
                0.46,
                '#65713f'
              )
              climber(
                k,
                [
                  [-d + 0.26, 0.84],
                  [-d + 0.27, 2.16],
                  [-d + 0.76, 2.1],
                ],
                0.59,
                84,
                ['#849c50', '#7e9847', '#688942'],
                0.28,
                0.052
              )
            }
          }
        })
        k.at(0, 0, s * d, s > 0 ? 0 : Math.PI, () => millBoarding(k, w, 2.19, eaves, eaves, grey))
      }
      k.at(0, 0, d, 0, () => glazed(k, w - 1.38, 1.59, 0.94, 0.52, { lights: 2, frame: ivory }))
    })
    return true
  },
} satisfies BuildingDetail
