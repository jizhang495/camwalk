import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { panel } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { door, gutter, hip, light, pitch, range } from './westRoadVillas'

// The college's 2013 plan distinguishes this pair of hipped outbuildings
// from the two-storey service wing of Finella, across the narrow drive.
// https://www.cai.cam.ac.uk/sites/default/files/harvey-court-map.pdf
const buff = 'stock:#cdbb9b',
  stone = 'stone:#cbbfa8',
  iron = 'metal:#494f4d'
const turn = Math.PI / 2

function boarded(k: Kit, x: number, base: number, w: number) {
  const h = 2.559,
    y = base + h / 2
  k.box(x, y, 0.013, w + 0.164, h + 0.095, 0.041, '#474538')
  for (const side of [-1, 1]) {
    const u = x + (side * w) / 4
    k.box(u, y, 0.046, w / 2 - 0.021, h, 0.037, '#69736a')
    for (let i = 1; i < 7; i++) panel(k, u + ((i / 7 - 0.5) * w) / 2, y, 0.071, 0.022, h, '#4e5b52')
    for (const v of [base + 0.316, base + 2.23]) panel(k, x + side * w * 0.348, v, 0.075, w * 0.32, 0.063, iron)
    k.box(x + side * 0.113, y - 0.095, 0.109, 0.04, 0.246, 0.067, iron)
  }
  k.box(x, base + h + 0.14, 0.043, w + 0.436, 0.204, 0.143, stone)
  k.box(x, base - 0.041, 0.064, w + 0.17, 0.183, 0.206, stone)
}

function smallWing(k: Kit) {
  // The long narrow western return is under trees. A lower lean-to
  // abuts the centre, without a tower at the isolated survey maximum.
  range(k, -14.04, -6.237, -6.49, -2.552, 2.981, 'stock:#baaa90')
  k.box(-10.271, 3.042, -4.386, 7.807, 0.143, 3.962, 'metal:#787f79', 0.029)
  k.box(-10.251, 2.933, -2.469, 7.801, 0.099, 0.151, gutter)
  k.at(-10.271, 0, -2.552, 0, () => {
    door(k, -2.43, 0.382, 1.017, '#626c62')
    light(k, 0.757, 1.384, 2.441, 1.651, 3, 2, 1)
    k.box(3.422, 1.557, 0.062, 0.09, 2.831, 0.095, gutter)
  })
  k.at(-10.271, 0, -6.237, Math.PI, () => {
    for (const x of [-1.864, 1.864]) panel(k, x, 2.392, 0.039, 0.831, 0.219, 'grate:#4a443a')
  })
  k.at(-14.04, 0, -4.386, -turn, () => light(k, 0, 1.673, 2.419, 1.32, 3, 1, 0))
}

export default {
  id: 'w137040677',
  name: 'Finella north yard roofs',
  view: [-392.495, 239.381, -389.243, 254.48, 2.528],
  wall: buff,
  roof: pitch,
  eaves: 4.5,
  roofRise: 1.532,
  mass(k, b) {
    const a = b.points[1]
    k.at(a[0], 0, a[1], yawOf(a, b.points[0]), () => {
      // A taller transverse block, a short northern shoulder and a
      // lower east wing set back from the central yard doors.
      range(k, -6.49, -5.068, 0, 2.649, 4.5, buff)
      range(k, -6.49, -6.32, -3.177, -5.068, 4.5, buff)
      range(k, 0, -5.106, 9.157, 0, 3.791, buff)
      hip(k, -6.674, -6.474, 0.207, 2.803, 4.5, 6.032)
      hip(k, -0.265, -5.277, 9.352, 0.164, 3.81, 5.094)
      smallWing(k)
      k.at(-3.245, 0, 2.649, 0, () => {
        boarded(k, -1.277, 0.059, 2.711)
        light(k, 1.687, 1.163, 2.772, 1.582, 3, 3, 2)
        light(k, -1.284, 3.196, 3.885, 1.765, 3, 1, 0)
      })
      k.at(-4.831, 0, -6.32, Math.PI, () => {
        light(k, 0, 1.35, 2.917, 1.697, 3, 3, 2)
        k.box(1.326, 2.228, 0.065, 0.091, 4.447, 0.093, gutter)
      })
      k.at(-1.594, 0, -5.068, Math.PI, () => {
        light(k, 0, 2.293, 3.639, 1.187, 2, 2, 1)
      })
      k.at(-6.49, 0, -2.552, -turn, () => {
        light(k, 1.357, 1.233, 2.839, 1.171, 2, 3, 2)
        light(k, 3.796, 1.233, 2.839, 1.171, 2, 3, 2)
      })
      for (const x of [2.284, 6.81]) boarded(k, x, x > 5 ? -0.241 : -0.103, 3.157)
      k.box(8.906, 1.757, 0.073, 0.107, 4.073, 0.101, gutter)
      k.at(9.157, 0, -5.106, Math.PI, () => {
        for (const x of [2.329, 6.81]) {
          light(k, x, 1.784, 2.861, 1.985, 3, 2, 1)
          k.box(x, 3.014, 0.028, 2.177, 0.149, 0.14, buff)
        }
        k.box(0.211, 1.716, 0.073, 0.091, 4.073, 0.091, gutter)
      })
      k.at(9.157, 0, -2.553, turn, () => {
        light(k, 0.911, 1.159, 2.622, 1.379, 2, 3, 2)
        door(k, -1.093, -0.223, 1.055, '#48584b')
      })
    })
    return true
  },
} satisfies BuildingDetail
