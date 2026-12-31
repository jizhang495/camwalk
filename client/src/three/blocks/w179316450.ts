import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { clay, house, red } from '../regional/laciesHouse'
import { pitched, sheet } from '../regional/placeParts'
import { houseFront, houseYaw } from '../regional/places/plans/laciesYard'
import { frameAt } from '../regional/solidSpans'
import { boardedDoor, lights, run } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// Lacies Farmhouse, Grantchester. The EA TL4055 survey resolves
// the tall main range, the lower mansard kitchen and two low returns.
// N Chadwick's photograph through the open drive shows the red brick,
// gault outbuilding, west porch and white garage door.
// https://www.geograph.org.uk/photo/5019015
// https://historicengland.org.uk/listing/the-list/list-entry/1162806
const grey = coat('gault:#b29771:#ae997d:0.43').tint
const dark = 'weatheredOak:#403834'
const white = '#e8e5d5'
const lead = 'metal:#3e3f41'
const oldTile = coat('mossyClay:#826349').tint

function porch(k: Kit) {
  k.at(0, 0, -5.175, 0, () => {
    k.box(-1.128, 1.147, 0, 2.262, 2.827, 0.166, grey)
    k.at(-1.109, 0, 0.085, 0, () => boardedDoor(k, 0))
    k.box(-2.121, 1.086, 2.596, 0.121, 2.668, 0.121, dark)
    k.box(-1.172, 2.332, 2.653, 2.319, 0.104, 0.111, dark)
    k.box(-1.151, 2.601, 1.359, 2.493, 0.117, 3.078, 'slate:#625953', 0.161)
    k.box(-1.108, 0.038, 1.364, 2.341, 0.151, 2.877, 'stone:#b6a590')
  })
}

function service(k: Kit) {
  k.at(0, 0, -8.431, 0, () => {
    k.box(-8.763, 1.214, -1.826, 17.526, 3.356, 3.654, grey)
    for (const x of [-8.01, -6.028]) lights(k, x, 2.106, 1.014, 1.098)
    k.at(-3.163, 0, 0.001, 0, () => boardedDoor(k, 0))
    k.box(-12.502, 0.906, 0.053, 3.702, 2.743, 0.088, dark)
    for (let j = 0; j < 6; j++) k.box(-12.5, 0.196 + j * 0.371, 0.113, 3.418, 0.358, 0.074, white)
    k.box(-12.532, 1.003, 0.165, 0.276, 0.051, 0.041, lead)
    k.rod(-16.955, -0.072, 0.072, -16.955, 2.715, 0.072, 0.061, lead, 6)
    k.rod(-4.498, -0.072, 0.072, -4.498, 2.715, 0.072, 0.061, lead, 6)
    k.at(-8.76, 0, -1.824, 0, () =>
      pitched(k, {
        w: 8.783,
        d: 1.824,
        eaves: 2.88,
        ridge: 5.463,
        finish: oldTile,
        wall: grey,
        trim: dark,
        over: 0.138,
      })
    )
  })
  // The two returns behind the lower range include a narrow spur.
  for (const [x, z, w, d, e, h] of [
    [3.501, -11.525, 8.911, 6.287, 3.458, 7.043],
    [-12.645, -13.956, 5.533, 3.813, 3.03, 5.004],
  ]) {
    k.at(x, 0, z, 0, () => {
      k.box(0, e / 2 - 0.241, 0, w, e + 0.482, d, grey)
      k.at(0, 0, -d / 2, Math.PI, () => {
        lights(k, -w * 0.24, 2.291, 1.131, 1.315)
        lights(k, w * 0.24, 2.291, 1.131, 1.315)
      })
      pitched(k, {
        w: w / 2,
        d: d / 2,
        eaves: e,
        ridge: h,
        finish: oldTile,
        wall: grey,
        trim: dark,
        over: 0.134,
      })
    })
  }
  k.box(-16.463, 1.052, -12.683, 2.107, 3.06, 1.3, grey)
  k.box(-16.462, 2.628, -12.683, 2.16, 0.138, 1.41, lead)
}

function back(k: Kit) {
  k.at(14.741, 0, -6.836, Math.PI, () => {
    k.box(0, 2.693, -0.079, 13.453, 6.262, 0.162, red.tint)
    for (const x of [-3.946, 0, 3.946]) {
      lights(k, x, 5.12, 1.26, 1.429, 4)
      if (x !== 0) lights(k, x, 2.573, 1.269, 1.718, 4)
    }
    const wall: [number, number][] = [
      [-1.423, 0],
      [-0.864, 0.81],
      [0.864, 0.81],
      [1.423, 0],
    ]
    // The listing describes a canted bay at the rear. Estimate its width.
    for (let i = 1; i < wall.length; i++) {
      const a = wall[i - 1],
        b = wall[i]
      run(k, a, b, (w) => {
        k.box(w / 2, 1.277, -0.042, w, 3.561, 0.094, red.tint)
        lights(k, w / 2, 2.726, w - 0.171, 1.918, i === 2 ? 4 : 2)
        k.box(w / 2, 2.999, 0.018, w + 0.043, 0.133, 0.122, white)
      })
      sheet(
        k,
        [
          [b[0], 3.071, b[1]],
          [a[0], 3.071, a[1]],
          [0, 3.486, -0.092],
        ],
        lead
      )
    }
  })
}

const model: BuildingDetail = {
  id: 'w179316450',
  name: 'Lacies Farmhouse',
  aliases: ['Lacies Farm', '34 Coton Road, Grantchester'],
  view: [-1925.246, 2493.867, -1898.447, 2466.941, 4.337],
  wall: red.tint,
  roof: clay.tint,
  eaves: 5.818,
  roofRise: 4.026,
  mass(k, site) {
    if (site.points.length !== 14) return false
    if (k.scope === 'district') {
      const level = foundationLevel(site),
        uv = frameAt([0, 0], -houseYaw)
      roofProfiles.set(site, (x, z) => {
        const [u, v] = uv(x - houseFront[0], z - houseFront[1])
        if (u >= 8.01) return level + 9.844 - 1.179 * Math.abs(v + 3.42)
        if (u < 0) return level + Math.max(2.88, 5.46 - 1.365 * Math.abs(v + 10.25))
        if (v < -8.431) return level + 7.044 - 1.144 * Math.abs(v + 11.525)
        const d = Math.abs(v + 4.213)
        return level + 7.456 - 0.575 * d - 1.25 * Math.max(0, d - 2.721)
      })
    }
    k.at(houseFront[0], 0, houseFront[1], houseYaw, () => {
      house(k)
      porch(k)
      service(k)
      back(k)
    })
    return true
  },
}
export default model
