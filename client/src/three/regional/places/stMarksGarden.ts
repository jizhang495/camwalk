import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import garden, { board, cross, facing, planting, pole, sign } from './plans/stMarksGarden'

// https://www.warmemorialsonline.org.uk/memorial/231666 (NHLE 1430662).
// About four metres overall. Size the stages from the 2022 photograph, before
// the inscriptions were recut. Leave the names and the small tablet unlettered.
function memorial(k: Kit) {
  const stone = 'portland:#f5f1e8',
    step = 'portland:#dad4c6'
  const octagon = Math.PI / 8
  k.cyl(0, 0.01, 0, 0.89, 0.89, 0.22, step, 8, 0, octagon)
  k.cyl(0, 0.19, 0, 0.75, 0.75, 0.14, step, 8, 0, octagon)
  // The two chamfers meet the square faces of the plinth.
  k.cyl(0, 0.35, 0, 0.63, 0.83, 0.18, step, 4, 0, Math.PI / 4)
  k.box(0, 0.84, 0, 0.89, 0.8, 0.89, stone)
  k.cyl(0, 1.28, 0, 0.54, 0.63, 0.08, stone, 4, 0, Math.PI / 4)
  k.box(0, 0.33, 0.62, 0.46, 0.13, 0.29, stone, 0.32)
  k.cyl(0, 1.365, 0, 0.26, 0.32, 0.09, stone, 8, 0, octagon)
  k.cyl(0, 1.47, 0, 0.16, 0.24, 0.12, stone, 8, 0, octagon)
  k.cyl(0, 2.465, 0, 0.115, 0.16, 1.87, stone, 8, 0, octagon)
  k.box(0, 3.775, 0, 0.18, 0.75, 0.18, stone)
  for (const side of [-1, 1]) k.box(side * 0.26, 3.74, 0, 0.34, 0.17, 0.17, stone)
}

// Oxblood timber case and pinned paper sizes from Geograph 7092141.
function noticeboard(k: Kit) {
  const frame = '#8a5047'
  for (const side of [-1, 1]) k.box(side * 0.63, 0.57, -0.035, 0.095, 1.34, 0.095, frame)
  k.box(0, 1.7, 0, 1.44, 1.05, 0.12, frame)
  k.box(0, 1.7, 0.068, 1.31, 0.9, 0.02, '#44292b')
  k.box(0, 1.7, 0.09, 0.045, 0.9, 0.04, frame)
  k.box(0, 2.235, 0, 1.53, 0.082, 0.22, frame, 0.12)
  k.box(-0.39, 1.86, 0.085, 0.37, 0.23, 0.01, '#998b81')
  k.box(-0.47, 1.51, 0.085, 0.21, 0.3, 0.01, '#ede4dd')
  k.box(-0.47, 1.54, 0.096, 0.2, 0.057, 0.012, '#b34b45')
  k.box(-0.21, 1.51, 0.085, 0.21, 0.3, 0.01, '#cdd9da')
  k.box(0.37, 1.98, 0.085, 0.26, 0.18, 0.01, '#e4dfda')
  k.box(0.34, 1.65, 0.085, 0.47, 0.37, 0.01, '#d4dae1')
  k.box(0.34, 1.77, 0.096, 0.42, 0.04, 0.012, '#8599ae')
}

export default {
  *paint(k) {
    // The narrow walk bends towards the north porch. Stop under its sill.
    pave(
      k,
      [
        [-627.65, 824.87],
        [-629.68, 824.67],
        [-630.61, 828.24],
        [-632.41, 830.83],
        [-630.39, 830.89],
        [-628.65, 828.59],
      ],
      0.015,
      'asphalt:#a89f94'
    )
    pave(
      k,
      [
        [-634.37, 824.18],
        [-635.83, 824.02],
        [-635.6, 825.87],
        [-632.84, 827.55],
        [-632.47, 826.86],
        [-634.3, 825.29],
      ],
      0.012,
      'aggregate:#d4bc8d'
    )
    // The short clipped hedge shows a broken outer layer of leaves against
    // a shaded core. Run the leafy side towards the Barton Road pavement.
    for (const [, line, depth, height] of garden.walls) {
      thicket(k, line, depth, height, {
        core: ['#b0b493', '#a4ad8a', '#bec1a2'],
        tints: ['#c1c8c7', '#a7b5a6', '#d7d9ac', '#b0bfa3'],
        rough: 0.065,
        sprays: 14,
        size: 0.32,
      })
      yield
    }
    stand(k, cross, facing, () => memorial(k))
    stand(k, board, facing, () => noticeboard(k))
    stand(k, pole, 0, () => {
      k.cyl(0, 3, 0, 0.028, 0.052, 6.2, 'enamel:#edece6', 8)
      k.ball(0, 6.1, 0, 0.055, 0.055, 0.055, 'metal:#baac83')
    })
    stand(k, sign, facing, () => {
      k.cyl(0, 1.4, 0, 0.042, 0.042, 2.99, 'enamel:#343c36', 8)
      k.box(0, 2.83, 0.05, 0.37, 0.24, 0.026, 'enamel:#d9ddd7')
      k.box(0, 2.85, 0.07, 0.33, 0.16, 0.018, 'enamel:#385e83')
    })
    yield
    for (const plant of planting) {
      shrub(k, ...plant)
      yield
    }
  },
} satisfies Place
