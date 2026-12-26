import type { Kit } from '../kit'
import {
  arch,
  between,
  downpipe,
  edge,
  gault,
  granaryDoor,
  lead,
  light,
  pitch,
  sash,
  stack,
  stock,
  stone,
  tile,
  wall,
} from './darwinCollege'
import type { BuildingDetail } from './types'

const eave = 8.116
const top = 12.03

function arcade(k: Kit, x: number, width: number) {
  // Two blind round arches turn the corner into the service yard.
  const impost = 4.085
  const stopped = 'stock:#b3a58d'
  k.box(x, 2.02, 0.004, width + 0.079, 4.144, 0.023, stopped)
  const inner = (i: number): [number, number, number] => [
    x + (width / 2) * Math.cos((Math.PI * i) / 12),
    impost + 1.021 * Math.sin((Math.PI * i) / 12),
    0.016,
  ]
  for (let i = 0; i < 12; i++) k.tri([x, impost, 0.016], inner(i), inner(i + 1), stopped)
  for (const side of [-1, 1]) {
    k.box(x + side * (width / 2 + 0.107), 1.966, 0.012, 0.213, 4.23, 0.173, 'stock:#dfcfaf')
    k.box(x + (side * width) / 2, 2.021, 0.052, 0.028, 4.123, 0.085, '#72604f')
    k.box(x + side * (width / 2 + 0.097), impost - 0.038, 0.071, 0.276, 0.138, 0.182, stone)
  }
  arch(k, x, impost, width, 1.021, 0.231)
  light(k, x, 5.937, 1.24, 0.647, 2, 1)
  k.box(x, 6.388, 0.019, 1.51, 0.167, 0.083, 'stock:#c6b49b')
}

function streetGable(k: Kit, w: number) {
  wall(k, w, eave, gault)
  k.tri([-w / 2, eave, 0], [w / 2, eave, 0], [0, top, 0], gault)
  for (const side of [-1, 1]) {
    k.rod((w * side) / 2, eave, 0.122, 0, top, 0.122, 0.126, '#564b3d', 4)
    arcade(k, side * 1.642, 2.046)
    k.box(side * 3.406, 4.073, 0.021, 1.271, 0.153, 0.176, stone)
  }
  k.box(0, 4.073, 0.027, 1.022, 0.153, 0.19, stone)
  granaryDoor(k, -1.642, 0.103, 1.066, 2.589)
  k.cyl(-1.642, 3.88, 0.075, 0.248, 0.248, 0.067, 'enamel:#3f6b9a', 20, Math.PI / 2)
  light(k, 1.642, 1.991, 1.168, 1.406, 4, 3)
  k.box(0, 8.365, 0.019, 4.665, 2.271, 0.085, 'stone:#b2a184')
  for (const x of [-1.577, 0, 1.577])
    k.at(x, 0, 0.067, 0, () => light(k, 0, 8.385, 1.27, 2.042, 2, 4, 'glass:#596474'))
  k.box(0, 7.267, 0.085, 4.761, 0.115, 0.226, stone)
  k.box(0, 9.475, 0.081, 4.74, 0.145, 0.217, stone)
  downpipe(k, -w / 2 + 0.099, eave)
}

function linkBay(k: Kit, w: number) {
  wall(k, w, 3.035, gault)
  k.box(0, 3.045, 0.008, w + 0.12, 0.161, 0.299, stone)
}

const model: BuildingDetail = {
  id: 'w138164885',
  name: 'Old Granary street gable',
  view: [-204.781, 293.328, -195.426, 306.179, 5.21],
  mass(k, { points: p }) {
    const ridge = between(p[0], p[1]),
      joint = between(p[5], p[7])
    edge(k, p[0], p[1], (w) => streetGable(k, w))
    edge(k, p[1], p[4], (w) => {
      wall(k, w, eave, gault)
      for (const x of [-1.227, 1.246]) arcade(k, x, 1.919)
      for (const x of [-2.461, 0, 2.476]) k.box(x, 4.073, 0.041, 0.39, 0.142, 0.16, stone)
      granaryDoor(k, 1.391, 0.129, 1.038, 2.354)
      downpipe(k, -w / 2 + 0.143, eave)
      k.box(0, eave - 0.046, 0.072, w + 0.11, 0.188, 0.238, '#544637')
    })
    edge(k, p[4], p[5], (w) => wall(k, w, eave, gault))
    edge(k, p[5], p[7], (w) => wall(k, w, eave, gault))
    edge(k, p[7], p[8], (w) => {
      wall(k, w, eave, gault)
      light(k, 0, 2.336, 1.178, 0.763, 1, 1)
      light(k, 0, 4.843, 1.262, 1.89, 3, 4)
      k.box(0, 7.429, 0.215, 1.383, 1.704, 0.53, sash)
      k.at(0, 0, 0.471, 0, () => light(k, 0, 7.399, 1.219, 1.536, 3, 3))
      k.box(0, 8.275, 0.198, 1.604, 0.134, 0.746, lead)
    })
    edge(k, p[8], p[9], (w) => {
      wall(k, w, eave, stock)
      light(k, -0.951, 4.979, 1.25, 1.849, 3, 4)
      downpipe(k, -w / 2 + 0.113, eave)
    })
    edge(k, p[9], p[0], (w) => {
      wall(k, w, eave, gault)
      light(k, -1.352, 5.917, 1.3, 1.387, 3, 3)
      k.box(w / 2 - 1.07, 4.447, 0.475, 2.139, 1.669, 1.033, sash)
      k.at(w / 2 - 1.07, 0, 0.994, 0, () => light(k, 0, 4.474, 1.949, 1.452, 4, 2))
      k.at(w / 2, 0, 0.471, Math.PI / 2, () => light(k, 0, 4.467, 0.856, 1.451, 2, 2))
      k.box(w / 2 - 1.07, 5.311, 0.529, 2.263, 0.137, 1.241, lead)
    })
    // Small link to the library, below the white oriel seen from the street.
    edge(k, p[11], p[0], (w) => linkBay(k, w))
    edge(k, p[9], p[10], (w) => linkBay(k, w))
    edge(k, p[10], p[11], (w) => linkBay(k, w))
    pitch(k, p[11], p[0], 3.081, p[10], p[9], 3.113, lead)

    // At the turn towards the pond the ridge meets the long balcony range.
    const valley = between(ridge, joint, 0.79)
    const bend = between(ridge, joint, 0.538),
      hip = between(ridge, joint, 0.897)
    pitch(k, p[1], p[4], eave, ridge, valley, top, tile)
    pitch(k, p[4], p[5], eave, valley, joint, top, tile)
    pitch(k, p[7], p[8], eave, joint, hip, top, tile)
    pitch(k, p[8], p[9], eave, hip, bend, top, tile)
    pitch(k, p[9], p[0], eave, bend, ridge, top, tile)
    k.rod(ridge[0], top, ridge[1], joint[0], top, joint[1], 0.104, '#956447', 6)
    stack(k, bend[0], bend[1], top + 0.458, 3)
    return true
  },
}
export default model
