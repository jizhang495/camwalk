import type { Vec2 } from '../../geo'
import { brick, coping, eaves, frame, pipe, pitch, plinth, string } from '../regional/westcottStone'
import { panel } from '../wallPanel'
import { arch, archedLight, at, cloister, light, middle, range, tiles } from './westcottCourt'
import type { BuildingDetail } from './types'

// Morley Horder's chapel. A pair of high three-light windows on each side
// and narrower sanctuary lights leave the lower part of the nave blind.
// https://commons.wikimedia.org/wiki/File:Westcott_House_Chapel.jpg
// https://www.patrickcomerford.com/2021/05/praying-in-lent-and-easter-2021-92.html
const eave = 7.87,
  ridge = 12.1
const chancel = 6.66,
  lower = 8.96
export default {
  id: 'w772209672',
  name: 'Chapel cloister at Westcott Old Court',
  view: [364.175, -448.309, 360.94, -431.04, 5.46],
  wall: brick,
  roof: tiles,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const [nw, , join, notch, ne, se, bend, sw] = site.points
    const wall = range(k, site)
    const north: Vec2 = [365.44, -430.195]
    // The western arch sits at the end of footway w335347583.
    const bays = [-3.56, -0.1, 3.3].map((x) => arch(x, 2.55))
    const lights = (s: number) => [0.31, 3.41].map((x) => frame(s * x, 1.812, 4.712, 6.792))
    const court = lights(-1)
    wall(north, nw, eave, [], {
      cut: [...bays, ...court],
      paint: (w, foot) => {
        for (const win of court) archedLight(k, win, 3, true)
        for (const [j, bay] of bays.entries()) cloister(k, bay, j === 2 ? 'chapel' : 'wall')
        for (const x of [-1.83, 1.63]) {
          k.box(x, 2.982, -0.107, 0.966, 0.267, 0.435, coping)
          k.box(x, 3.159, -0.135, 0.995, 0.125, 0.49, 'stone:#cbc4b2', -0.28)
        }
        string(k, -w / 2, w / 2, 3.63)
        k.box(0, 0.086, 0.036, w - 0.018, 0.171, 0.182, coping)
        eaves(k, -w / 2, w / 2, eave - 0.054, 0.201)
        pipe(k, w / 2 - 0.224, foot, eave - 0.085, 0, false)
      },
    })
    const rear = lights(1)
    wall(sw, bend, eave, [], {
      cut: rear,
      paint: (w, foot) => {
        for (const win of rear) archedLight(k, win, 3, true)
        plinth(k, -w / 2, w / 2, foot, 0.72)
        string(k, -w / 2, w / 2, 4.435)
        for (const x of [-1.72, 1.65]) {
          k.box(x, 2.421, 0.047, 0.543, 4.069, 0.184, brick)
          k.box(x, 4.472, 0.075, 0.612, 0.154, 0.225, coping)
        }
        eaves(k, -w / 2, w / 2, eave - 0.054, 0.202)
        for (const s of [-1, 1]) pipe(k, s * (w / 2 - 0.23), foot, eave - 0.085, 0, false)
      },
    })
    wall(nw, sw, eave, [], { gable: ridge })
    wall(bend, north, eave, [], {
      low: chancel - 0.28,
      gable: ridge,
      paint: () => panel(k, 0, 10.155, 0.02, 0.157, 0.702, '#3f362d'),
    })
    const west = at(middle(sw, nw), ridge),
      east = at(middle(bend, north), ridge)
    pitch(k, [at(north, eave), at(nw, eave), west, east], tiles)
    pitch(k, [at(sw, eave), at(bend, eave), east, west], tiles)
    k.rod(...west, ...east, 0.077, 'slate:#ab7b61', 6)

    // The ridge steps down sharply just east of the kink in the south wall.
    // The short return on the north side tucks into the corner of Block F.
    wall(bend, se, chancel, [light(0.05, 1, 4.073, 5.78)], {
      paint: (w, foot) => {
        plinth(k, -w / 2, w / 2, foot, 0.72)
        eaves(k, -w / 2, w / 2, chancel - 0.042, 0.181)
        pipe(k, w / 2 - 0.191, foot, chancel - 0.106, 0, false)
      },
    })
    wall(se, ne, chancel, [], {
      gable: lower,
      paint: (w, foot) => {
        plinth(k, -w / 2, w / 2, foot, 0.72)
        panel(k, 0, 7.544, 0.012, 0.124, 0.489, '#4a382e')
      },
    })
    wall(ne, notch, chancel)
    wall(notch, join, chancel)
    wall(join, north, chancel, [light(0, 1, 4.073, 5.78), light(0, 1, 1.108, 2.313)], {
      paint: (w, foot) => {
        plinth(k, -w / 2, w / 2, foot, 0.72)
        eaves(k, -w / 2, w / 2, chancel - 0.042, 0.181)
      },
    })
    const l = at([364.739, -426.028], lower),
      r = at(middle(ne, se), lower)
    pitch(k, [at(bend, chancel), at(se, chancel), r, l], tiles)
    pitch(k, [at(north, chancel), at(join, chancel), at(notch, chancel), l], tiles)
    pitch(k, [at(notch, chancel), at(ne, chancel), r, l], tiles)
    k.rod(...l, ...r, 0.077, 'slate:#ab7b61', 6)
    return true
  },
} satisfies BuildingDetail
