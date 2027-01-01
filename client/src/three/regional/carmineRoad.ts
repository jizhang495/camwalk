import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { iron, light, screen, silver, slate, volume } from './avalonMeadows'
import { coveredRoom } from './chargerCorner'
import { garageDoor } from './placeParts'
import type { House, Range } from './places/plans/avalonMeadows'

const brick = 'stock:#f8d596:#b6936a:0.52'
const wood = 'wood:#915335'

function kitchen(k: Kit) {
  k.box(-1.626, 1.109, 0.274, 1.487, 2.225, 0.568, 'enamel:#777473')
  k.at(0, 0, 0.558, 0, () => light(k, -1.626, 0.484, 1.344, 1.568))
  k.box(-1.626, 2.167, 0.27, 1.535, 0.165, 0.623, silver)
  for (let i = 0; i < 8; i++) panel(k, -1.626, 1.388 + i * 0.073, 0.633, 1.091, 0.012, '#57504b')
}

// The electric shutter and pier bound the carport. The side facing
// the garden remains open, beneath a lower cross section of roof.
export function linked(k: Kit, h: House, bay: Range, number: number) {
  const {
    roofs: [r],
    doors: [door],
  } = h
  volume(k, r, brick, () => {
    kitchen(k)
    light(k, -1.614, 3.156, 1.254, 1.413)
    light(k, 1.869, 3.191, 0.658, 1.424)
    k.box(-3.312, 2.564, 0.079, 0.084, 5.774, 0.093, iron)
    k.box(-2.827, r.ridge + 0.246, -r.depth / 2, 0.449, 1.816, 0.768, silver)
    k.box(-2.827, r.ridge + 1.164, -r.depth / 2, 0.492, 0.077, 0.813, iron)
    k.at(0, 0, -r.depth, Math.PI, () => {
      light(k, -1.837, 0.145, 1.274, 2.076)
      light(k, -1.967, 3.323, 0.664, 1.278)
      light(k, 1.324, 0.117, 1.578, 2.125)
      light(k, 1.358, 3.187, 1.151, 1.424)
      if (number === 4) {
        // Narrow plant trellis above the back doors.
        for (let i = 0; i < 6; i++) k.box(-2.329 + i * 0.842, 2.713, 0.102, 0.036, 1.223, 0.039, 'wood:#795235')
        for (let i = 0; i < 5; i++) k.box(-0.218, 2.354 + i * 0.181, 0.133, 4.727, 0.038, 0.033, 'wood:#795235')
      }
    })
  })
  // Timber panelled storage and a recessed glazed strip under the
  // projecting canopy. The clipped brick beds stop short of the door.
  screen(k, door)
  k.at(door.origin[0], door.lift, door.origin[1], door.yaw, () => {
    k.box(-1.526, 1.044, 0.46, 0.789, 2.242, 0.901, wood)
    for (let i = 0; i < 7; i++) panel(k, -1.781 + i * 0.091, 1.08, 0.914, 0.011, 2.143, '#65412f')
    panel(k, 0, 1.568, 0.123, 0.687, 0.173, 'glass:#47433f')
    k.at(0, 0, 0.101, 0, () => light(k, 1.554, 1.07, 0.459, 1.055))
    k.box(1.636, 1.093, 0.811, 0.086, 2.29, 0.089, wood)
    k.box(0.816, 1.842, 0.161, 0.203, 0.106, 0.183, iron)
    if (number === 4) k.sign(0.815, 1.637, 0.122, 0.162, 0.152, '4', '#eee4c8', '#22211e', 0, { border: false })
  })
  coveredRoom(k, bay, 1, brick, slate, 1, () => {
    garageDoor(k, 0, 0, 3.146, 'wood:#76503b', 'wood:#553925')
    k.box(0, 1.044, 0.084, 0.113, 0.15, 0.042, iron)
    light(k, -0.065, 3.142, 1.364, 1.493)
    k.at(0, 0, -bay.depth, Math.PI, () => light(k, 0.261, 3.186, 1.285, 1.321))
  })
}

export function shortHouse(k: Kit, h: House) {
  const r = h.roofs[0]
  volume(k, r, 'stock:#f8da9e:#b19a6b:0.54', () => {
    for (const x of [-2.957, 0.163, 3.139]) light(k, x, 3.01, 1.224, 1.494)
    light(k, -2.997, 0.638, 1.469, 1.513)
    light(k, 0.177, 0.453, 1.311, 1.719)
    k.at(0, 0, -r.depth, Math.PI, () => {
      for (const x of [-2.765, 2.683]) {
        light(k, x, 0.177, 1.648, 2.067)
        light(k, x, 3.117, 1.271, 1.356)
      }
    })
    k.box(-4.598, 2.512, 0.079, 0.076, 5.674, 0.089, iron)
  })
  screen(k, h.doors[0])
}
