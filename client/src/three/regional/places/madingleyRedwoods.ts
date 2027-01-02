import { terrain, type Kit } from '../../kit'
import { column } from '../madingleyFurniture'
import { strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { thicket, tuft } from '../ruralParts'
import plan, { box, lamps, sign, yaw } from './plans/madingleyRedwoods'

// Looking east from the shared path across Lansdowne Road. Estimate the
// dimensions of the low street sign and the louvred box from their posts.
// Richard Humphrey, 10 December 2009. https://www.geograph.org.uk/photo/1614407
function nameplate(k: Kit) {
  const iron = 'metal:#978771'
  k.at(sign[0], 0, sign[1], yaw, () => {
    for (const x of [-0.52, 0.52]) k.box(x, 0.51, -0.04, 0.05, 1.29, 0.048, iron)
    k.box(0, 1.1, 0, 1.83, 0.193, 0.033, 'metal:#b5b4a8')
    k.sign(-0.092, 1.1, 0.018, 1.62, 0.184, 'LANSDOWNE ROAD', '#efeee7', '#252628', 0, {
      font: 'Arial,sans-serif',
      height: 0.69,
      border: false,
      tracking: 0.035,
    })
    // Blue no-through-road panel on the southern end.
    k.box(0.82, 1.1, 0.017, 0.18, 0.18, 0.008, 'enamel:#1472a2')
    k.box(0.82, 1.083, 0.023, 0.027, 0.096, 0.004, '#f6f4eb')
    k.box(0.82, 1.145, 0.023, 0.11, 0.042, 0.004, '#f6f4eb')
    k.box(0.82, 1.145, 0.026, 0.094, 0.03, 0.003, 'enamel:#b9312f')
  })
  k.at(box[0], 0, box[1], yaw, () => {
    const green = 'metal:#678776'
    k.box(0, 0.34, 0, 0.49, 0.92, 0.36, green)
    k.box(0, 0.81, 0, 0.51, 0.04, 0.39, 'metal:#647d72')
    k.box(0, 0.445, 0.182, 0.417, 0.645, 0.012, 'metal:#263e38')
    for (let i = 0; i < 6; i++) k.box(0, 0.187 + i * 0.104, 0.196, 0.414, 0.082, 0.029, green, -0.19)
  })
}

// Keep the mapped north cycle track w75894526 and the south footway
// w270695246. The Redwoods has replaced the temporary hoardings in
// Hugh Venables' 2019 view, but the trees continue along the road.
// https://www.geograph.org.uk/photo/6761422
// https://www.geograph.org.uk/photo/6638976 (John Sutton, 14 October 2020)
export default {
  *paint(k) {
    terrain(k, () => {
      nameplate(k)
      // A strip of older red surfacing at the back of w75894526.
      // Meet the raised walk along its whole length, leaving the
      // two drives and the kerb drops clear.
      strip(
        k,
        [
          [-2085.31, -1053.25],
          [-2018.52, -1046.11],
        ],
        -1.45,
        -0.29,
        -0.012,
        -0.012,
        'asphalt:#b99c8d'
      )
      // A short return of worn yellow lines at the mouth. Leave the
      // lowered crossing n895779617 and both pavements unobstructed.
      for (const side of [-1, 1])
        for (const out of [2.63, 2.78])
          stripe(
            k,
            [
              [-2091.48, -1052.91],
              [-2091.4, -1053.9],
              [-2089.82, -1061.63],
            ],
            side * out,
            0.071,
            'marking:#c3ac67'
          )
    })
    yield
    for (const [x, z, yaw] of lamps) {
      terrain(k, () => column(k, x, z, yaw))
      yield
    }
    for (const [name, line, depth, height] of plan.walls) {
      const clipped = name === 'garden' || name === 'garden-west'
      thicket(
        k,
        line,
        depth,
        height,
        clipped ? { rough: 0.05, sprays: 7, size: 0.43 } : { sprays: 4, size: 0.69 }
      )
      yield
    }
    // Tufts in the narrow bank between the cabinet and the path.
    for (let i = 0; i < 20; i++) {
      tuft(
        k,
        -2086.6 + ((i * 7) % 19) * 0.133,
        -1055.23 - ((i * 3) % 13) * 0.061,
        0.09 + (i % 5) * 0.018,
        '#7d9155'
      )
    }
  },
} satisfies Place
