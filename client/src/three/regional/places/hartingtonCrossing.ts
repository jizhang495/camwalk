import { rigid, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { rockRibbon } from '../hartingtonPaving'
import type { Place } from '../placePainters'
import { boardFence, gardenWall, lampColumn } from '../placeParts'
import { thicket } from '../ruralParts'
import { wallIvy } from '../wallIvy'
import {
  boards,
  cyclePost,
  gardenWallLine,
  namePlate,
  northBack,
  northLamp,
  northWall,
  planting,
  southLamp,
  southPost,
  southReturn,
  southWall,
  yaw,
} from './plans/hartingtonCrossing'

// Hartington Grove towards Hills Road, John Sutton, 26 May 2024.
// https://www.geograph.org.uk/photo/7782442
// The north return is in sun. The high wall continues beyond the gable,
// with the climbing stems thickest near its western end.
function returnWall(k: Kit) {
  gardenWall(k, northBack, 2.16, 'stock:#c4b89d', 'stone:#bdb7a6', 0.24)
  const [a, b] = northBack
  rigid(k, k.ground(...a), () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      wallIvy(
        k,
        74,
        [
          [0.05, 0.1],
          [0.94, 0.16],
          [1.16, 1.68],
          [2.29, 2.06],
          [3.31, 1.74],
          [4.25, 1.94],
          [5.35, 1.7],
          [6.41, 2.15],
          [6.35, 2.6],
          [5.03, 2.42],
          [3.46, 2.56],
          [2.51, 3.02],
          [1.65, 2.83],
          [0.44, 2.44],
        ],
        '#648541',
        { size: 0.4, each: 2, out: () => 0.13 }
      )
    })
  )
}

const zinc = 'metal:#a4adb1'
const black = 'enamel:#2e3033'
const white = '#e8e8d9'

// Two small cycle direction plates face east. The street name below
// is legible. Leave the small destination lettering unassigned.
function plates(k: Kit) {
  rigid(k, k.ground(...cyclePost), () =>
    k.at(cyclePost[0], 0, cyclePost[1], yaw + Math.PI / 2, () => {
      k.cyl(0, 1.64, 0, 0.046, 0.069, 3.6, zinc, 8)
      k.cyl(0, 0.421, 0, 0.088, 0.091, 0.98, zinc, 8)
      k.box(0, 2.78, -0.062, 0.78, 1.1, 0.033, 'metal:#8b9599')
      for (const h of [2.47, 2.66]) {
        k.box(0, h, 0.079, 0.8, 0.174, 0.036, white)
        k.box(0, h, 0.103, 0.775, 0.154, 0.021, 'enamel:#163751')
        const across = h < 2.5
        const x = across ? 0.3 : -0.3
        k.box(x, h, 0.12, across ? 0.1 : 0.018, across ? 0.018 : 0.1, 0.009, white)
        for (const sign of [-1, 1]) {
          k.box(
            x + (across ? 0.027 : sign * 0.018),
            h + (across ? sign * 0.018 : 0.027),
            0.12,
            0.061,
            0.016,
            0.009,
            white,
            0,
            0,
            -sign * 0.785
          )
          const wheel = (across ? -0.24 : -0.12) + sign * 0.052
          k.cyl(wheel, h - 0.018, 0.12, 0.031, 0.031, 0.012, white, 10, Math.PI / 2)
          k.cyl(wheel, h - 0.018, 0.128, 0.021, 0.021, 0.008, '#17334c', 10, Math.PI / 2)
        }
        k.box(across ? -0.24 : -0.12, h + 0.009, 0.121, 0.109, 0.016, 0.012, white)
      }
    })
  )
  rigid(k, k.ground(...namePlate), () =>
    k.at(namePlate[0], 0, namePlate[1], yaw, () => {
      for (const x of [-0.52, 0.52]) k.box(x, 0.454, 0, 0.067, 1.16, 0.067, black)
      k.box(0, 1.036, 0.026, 1.37, 0.183, 0.038, zinc)
      k.sign(0, 1.036, 0.048, 1.354, 0.168, 'HARTINGTON GROVE', '#e6e5dd', '#262b2f', 0, {
        font: 'Arial,sans-serif',
        weight: 700,
        height: 0.76,
        border: false,
        pixelsPerMetre: 490,
      })
    })
  )
  // The other pole shows the back of a sign and two mounting bands.
  rigid(k, k.ground(...southPost), () =>
    k.at(southPost[0], 0, southPost[1], yaw, () => {
      k.cyl(0, 1.86, 0, 0.047, 0.063, 3.81, zinc, 9)
      k.cyl(0, 0.487, 0, 0.086, 0.094, 1.12, 'enamel:#cbd0cf', 9)
      k.cyl(0, 0.136, 0, 0.092, 0.096, 0.444, black, 9)
      k.box(0, 3.12, -0.063, 0.55, 0.92, 0.035, zinc)
      for (const h of [2.73, 3.51]) k.box(0, h, 0.009, 0.553, 0.039, 0.14, 'metal:#75868a')
    })
  )
}

export default {
  ribbon: rockRibbon,
  *paint(k) {
    gardenWall(k, southReturn, 0.96, 'brick:#c49279', 'brick:#9b7163')
    gardenWall(k, southWall, 0.63, 'brick:#b17b60', 'brick:#95624b')
    gardenWall(k, northWall, 0.54, 'stock:#c8bb98', 'stone:#a29985', 0.23)
    gardenWall(k, gardenWallLine, 0.98, 'stock:#c6b99c', 'stone:#a39b88', 0.23)
    boardFence(k, boards, 1.73, '#786959')
    yield
    returnWall(k)
    yield
    for (const [name, line, depth, height] of planting) {
      const front = name === 'north' || name === 'south'
      thicket(k, line, depth, height, {
        core: ['#52783d', '#608840', '#506f37'],
        rough: 0.1,
        sprays: front ? 6 : 3,
        size: front ? 0.7 : 0.87,
      })
      yield
    }
    lampColumn(k, ...southLamp, yaw + Math.PI, 5.75, zinc)
    lampColumn(k, ...northLamp, yaw, 5.7, zinc)
    plates(k)
  },
} satisfies Place
