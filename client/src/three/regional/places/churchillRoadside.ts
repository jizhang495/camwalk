import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { churchillDitch } from '../churchillDitch'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { thicket } from '../ruralParts'
import { bank, lamps, sign } from './plans/churchillRoadside'

// East Court and the grassy lip of the ditch, Smb1001, 16 October 2021.
// https://commons.wikimedia.org/wiki/File:Churchill_College_from_Madingley_Road.jpg
// West towards Wilberforce Road, Hugh Venables, 17 December 2014.
// https://www.geograph.org.uk/photo/4350461
// John Sutton, 7 January 2024. New short lamp heads, twin plates, pale gate.
// https://www.geograph.org.uk/photo/7685495
//
// Follow the lows of the EA 1 m terrain (December 2019, TL4055), holding
// off the shared path where its mapped edges overlap the survey. The ditch
// is narrower than the game terrain grid. Fold the banks up over the turf
// and keep a narrow runnel visible between them. Width and depth estimated.
const course: Vec2[] = [
  [-966.5, -830.1],
  [-988.5, -830.2],
  [-1014.8, -830.4],
  [-1033, -833.1],
  [-1063, -840.1],
  [-1085, -846.4],
  [-1115.7, -853.7],
  [-1136, -858.7],
  [-1148, -862.2],
  [-1172.5, -870.9],
]

// Both references look at the backs. Retain the metal edges and straps,
// leaving the unseen faces unlettered.
function plates(k: Kit) {
  const [x, z] = sign
  const steel = 'metal:#91968f'
  terrain(k, () =>
    k.at(x, 0, z, -1.81, () => {
      k.cyl(0, 1.5, 0, 0.037, 0.04, 3.2, steel, 8)
      for (const [y, w, h] of [
        [2.76, 0.86, 0.74],
        [2.1, 0.72, 0.49],
      ]) {
        k.box(0, y, 0.069, w, h, 0.029, y > 2.5 ? 'metal:#b1b5ac' : 'metal:#61625b')
        k.box(0, y, 0.086, w - 0.028, h - 0.028, 0.007, '#dfdfd6')
        for (const side of [-1, 1]) k.box(0, y + side * h * 0.31, 0.039, w - 0.03, 0.035, 0.034, steel)
      }
    })
  )
}

export default {
  *paint(k) {
    yield* churchillDitch(k, course)
    for (const line of bank) {
      thicket(k, line, 1.8, 1.35, { sprays: 3, rough: 0.27, core: ['#415b32', '#50633b', '#5c6e3a'] })
      yield
    }
    plates(k)
    for (const [p, yaw] of lamps) lampColumn(k, ...p, yaw, 9.3)
  },
} satisfies Place
