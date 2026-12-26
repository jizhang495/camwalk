import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { condenser, iron, labRange, lights, panel, pathBrick, pipe, quoin, roofLab } from './pathologyCourt'

const aluminium = 'metal:#b5c1c2'
const slate = 'metal:#75858b'
const brick = 'brick:#d7aa8f'
const glass = 'glass:#4e6074'
const oldFront = 9.72
const oldBack = 5.12
const stairWidth = 4.17

// Glazed staircase on the court side at the Hopkins junction. The inclined
// strings, landings and railings read through the outer metal mullions.
function stair(k: Kit, w: number) {
  k.box(0, 6.607, 0.042, w, 13.21, 0.134, 'glass:#374a56')
  for (let i = 0; i < 3; i++) {
    const y = 2.48 + i * 3.51
    const a = w * 0.352
    for (const s of [-1, 1]) {
      const p = y + (s === 1 ? 1.755 : 0)
      k.box(-s * a, p, 0.141, 0.81, 0.123, 0.133, aluminium)
      k.box(
        0,
        p + 0.877,
        0.13,
        Math.hypot(2 * a, 1.755),
        0.133,
        0.135,
        '#61737a',
        0,
        0,
        s * Math.atan2(0.877, a)
      )
      for (const h of [0.18, 0.68, 0.83])
        k.rod(-a, p + 0.877 + h - s * 0.87, 0.187, a, p + 0.877 + h + s * 0.87, 0.187, 0.026, aluminium, 5)
      for (let j = -1; j < 2; j++)
        panel(k, (a * j) / 2, p + 1.311 + j * s * 0.44, 0.216, 0.033, 0.814, '#bccecf')
    }
    k.box(0, y, 0.152, w, 0.12, 0.239, slate)
  }
  for (let i = 0; i <= 7; i++) k.box((i / 7 - 0.5) * w, 6.595, 0.212, 0.068, 13.19, 0.115, aluminium)
  k.box(0, 13.815, 0.158, w, 1.662, 0.09, slate, -0.301)
  k.box(0, 13.071, 0.369, w + 0.12, 0.094, 0.242, aluminium)
  k.box(0, 14.877, 0.04, w + 0.115, 0.141, 0.417, aluminium)
}

function linkEnd(k: Kit, w: number, street: boolean, door = 0) {
  const s = street ? -1 : 1
  const cant = street ? 1.684 : 2.29
  const front = w - cant
  const x = (-s * cant) / 2
  const post = street ? 1.04 : 1.37
  const strip = front - 2 * post
  // A shallow diagonal of glazing returns the upper floors to the map
  // corner while the lower wall follows the full mapped outline.
  k.box(x, 9.182, 0.362, front, 11.43, 0.744, brick)
  k.box(x, 3.487, 0.403, front + 0.055, 0.142, 0.863, aluminium)
  for (let i = 0; i < 3; i++) {
    const y = 5.596 + i * 3.551
    lights(k, x, y, 0.744, strip, 1.953, 4, 2, '#acb7b9', i === 2 ? 'glass:#8299ad' : glass)
    k.box(x, y - 1.008, 0.813, strip + 0.085, 0.071, 0.154, iron)
  }
  const span = Math.hypot(cant, 0.657)
  const inside = s * (w / 2 - cant)
  k.tri([inside, 3.492, 0.732], [(s * w) / 2, 3.492, 0.074], [inside, 3.492, 0.074], slate)
  k.tri([inside, 14.635, 0.732], [inside, 14.635, 0.074], [(s * w) / 2, 14.635, 0.074], slate)
  k.at((s * (w - cant)) / 2, 0, 0.403, s * Math.atan2(0.657, cant), () => {
    lights(k, 0, 9.064, 0, span, 11.134, 2, 6, '#a4b0b2', glass)
    for (const y of [3.57, 7.03, 10.56, 14.586]) k.box(0, y, 0.096, span, 0.127, 0.131, aluminium)
  })
  if (street) {
    lights(k, x, 1.853, 0, strip, 1.735, 4, 2, '#abb7b7', glass)
    lights(k, -(w - cant) / 2, 1.82, 0, cant - 0.237, 1.956, 2, 2, '#a4afb4', glass)
  } else {
    k.box(x, 1.702, 0.013, front - 0.36, 3.391, 0.069, '#292a2d')
    for (let i = 0; i < 6; i++) {
      const p = x + ((i - 2.5) * (front - 0.6)) / 6
      panel(k, p, 2.971, 0.053, (front - 0.81) / 6, 0.649, 'glass:#4a5358')
    }
    for (const side of [-1, 1]) {
      k.box(x + side * (front / 2 - 0.439), 1.714, 0.092, 0.776, 3.442, 0.213, brick)
      k.box(door + side * 0.679, 1.308, 0.091, 1.307, 2.603, 0.072, slate)
      panel(k, door + side * 0.679, 1.652, 0.134, 1.081, 0.71, 'glass:#273742')
    }
    for (const y of [1.786, 2.741]) condenser(k, w / 2 - cant * 0.61, y)
  }
  // Steel truss under a thin oversailing roof.
  const a = w / 2 + 0.14
  k.tri([-a, 14.818, 0.711], [a, 14.818, 0.711], [0, 16.117, 0.711], slate)
  k.box(0, 14.86, 0.779, w + 0.34, 0.163, 0.22, aluminium)
  k.box(0, 15.421, 0.872, 0.085, 1.079, 0.077, aluminium)
  for (const t of [-1, 1]) {
    k.rod(t * a * 0.65, 14.923, 0.823, 0, 15.953, 0.823, 0.063, aluminium, 6)
    k.box(
      (t * a) / 2,
      15.501,
      0.486,
      Math.hypot(a, 1.299) + 0.65,
      0.137,
      1.402,
      slate,
      0,
      0,
      -t * Math.atan2(1.299, a)
    )
  }
}

export default {
  id: 'w131636311',
  name: 'Pathology Link north wing',
  view: [260.997, 294.61, 276.37, 287.736, 6.48],
  wall: pathBrick,
  roof: slate,
  eaves: 14.9,
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (x > 299) {
      const centre = (oldBack - stairWidth) / 2
      k.at((oldBack - w) / 2, 0, 0, 0, () => {
        labRange(k, oldBack, 2)
        quoin(k, oldBack / 2 - 0.291, 11.378, 0)
      })
      k.at(centre, 0, 0, 0, () => linkEnd(k, w - oldBack - stairWidth, false, 0.878 - centre))
      k.at((w - stairWidth) / 2, 0, 0, 0, () => stair(k, stairWidth))
    } else if (w > 25) {
      // Only the first 5.18 m of this side are clear of Pathology.
      k.at(2.59 - w / 2, 0, 0, 0, () => {
        labRange(k, 5.18, 2)
        pipe(k, 2.381, 11.639)
      })
    } else if (z < 272) {
      k.at(1.798 - w / 2, 0, 0, 0, () => stair(k, 3.598))
    } else if (w > 15) {
      k.at(-oldFront / 2, 0, 0, 0, () => linkEnd(k, w - oldFront, true))
      k.at((w - oldFront) / 2, 0, 0, 0, () => {
        labRange(k, oldFront, 5, [], 3)
        pipe(k, -oldFront / 2 + 0.152, 11.61)
      })
    } else {
      for (const y of [1.846, 5.596, 9.147, 12.698])
        lights(k, 0, y, 0, w - 0.732, 1.935, w < 3 ? 2 : 3, 2, '#bdc8c9', glass)
      k.box(0, 14.891, 0.046, w, 0.102, 0.322, aluminium)
    }
    return true
  },
  extra(k) {
    // The street front is shorter than the court front. Connect the two
    // gable trusses across the roof, tapering towards Tennis Court Road.
    const front: [number, number, number] = [274.331, 16.116, 283.323]
    const rear: [number, number, number] = [299.803, 16.116, 275.832]
    for (const s of [-1, 1]) {
      const a: [number, number, number] = [front[0] + s * 1.708, 14.889, front[2] + s * 3.806]
      const b: [number, number, number] = [rear[0] + s * 2.404, 14.889, rear[2] + s * 5.277]
      k.tri(front, s > 0 ? a : b, s > 0 ? b : a, slate)
      k.tri(front, s > 0 ? b : rear, s > 0 ? rear : b, slate)
    }
    k.at(280.66, 14.9, 291.84, -1.154, () => roofLab(k, 4.51, 16.83, 3.5))
  },
} satisfies BuildingDetail
