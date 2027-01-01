import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { boardedDoor, lights, lime, run, slope, stack, wall } from './grantchesterCottages'

// Nos. 9, 11 and 13 Coton Road. One continuous roof over three
// mapped plots. The listing describes five attic openings and three
// boarded doors. Their spacing behind the hedge is approximate.
// https://historicengland.org.uk/listing/the-list/list-entry/1309488
// https://www.geograph.org.uk/photo/6442061 13 April 2020
// https://www.geograph.org.uk/photo/6835263 2 May 2021
export const reed = 'thatch:#494538'
export const cut = 'thatch:#53483c'
export const eave = 2.83
export const top = 6.466
export const ridge = -3.406
export const front = 0.625
export const east = 6.32
export const west = 11.54
export const gable = 18.175
export const apex = 1.515
export const finish = { wall: lime, roof: reed, eaves: eave, roofRise: top - eave }

export function cottage(
  k: Kit,
  b: Feature,
  a: number,
  d: number,
  windows: number[],
  door: number,
  paint: () => void
) {
  // +X runs west towards Burnt Close. Anchor all three sections
  // to the same threshold, including their separate survey heights.
  run(k, [-1690.9, 2568.9], [-1715, 2566.8], () => {
    const floor = k.scope === 'district' ? k.ground(8.787, 0.26) : 0
    const lift = k.scope === 'district' ? floor - foundationLevel(b) : 0
    k.at(0, lift, 0, 0, () => {
      wall(k, a, d, 3.265, 0.232)
      for (const x of windows) lights(k, x, 2.062, 1.295, 0.954)
      const step = k.scope === 'district' ? k.ground(door, 0.269) - floor : 0
      k.at(door, step + 0.046, 0, 0, () => boardedDoor(k, 0))
      const left = a === 0 ? apex : a
      const right = d === gable ? d + 0.264 : d
      const hoods = windows.map((x) => ({ x, width: 1.262, head: 4.076, face: 0.094, peak: 0.114 }))
      slope(k, left, right, [eave, front], [top, ridge], reed, hoods)
      sheet(
        k,
        [
          [right, 2.296, -8.981],
          [left, 2.296, -8.981],
          [left, top, ridge],
          [right, top, ridge],
        ],
        reed
      )
      const angle = Math.atan2(top - eave, front - ridge)
      const centre = (left + right) / 2
      k.box(centre, top - 0.025, ridge, right - left, 0.157, 0.201, '#50483b')
      k.box(centre, top - 0.163, ridge + 0.242, right - left, 0.122, 0.593, '#493f32', angle)
      sheet(
        k,
        [
          [left, top - 0.306, ridge + 0.504],
          [right, top - 0.306, ridge + 0.504],
          [right, top + 0.092, ridge + 0.063],
          [left, top + 0.092, ridge + 0.063],
        ],
        cut
      )
      paint()
    })
  })
  return true
}

export function chimney(k: Kit, x: number, h: number) {
  stack(k, x, ridge, h, 0, 'stock:#b8af9a')
  k.cyl(x, h + 0.214, ridge, 0.121, 0.143, 0.446, '#ae7252', 9)
  k.cyl(x, h + 0.406, ridge, 0.16, 0.16, 0.056, '#a96448', 9)
  k.cyl(x, h + 0.465, ridge, 0.109, 0.109, 0.104, '#383532', 8)
}

// The rear cross wing reaches over the party line between 9 and 11.
export function rearWing(k: Kit, left: number, right: number) {
  const z = -11.273
  const middle = 5.662
  const height = (x: number) => 6.191 - 0.883 * Math.abs(x - middle)
  const panel = (a: number, b: number) => {
    sheet(
      k,
      [
        [b, height(b), z - 0.22],
        [a, height(a), z - 0.22],
        [a, height(a), -3.41],
        [b, height(b), -3.41],
      ],
      reed
    )
    sheet(
      k,
      [
        [b, 2.44, z],
        [a, 2.44, z],
        [a, height(a), z],
        [b, height(b), z],
      ],
      lime
    )
  }
  if (left < middle) {
    panel(left, middle)
    panel(middle, right)
  } else panel(left, right)
  k.at(right, 0, z, Math.PI, () => {
    wall(k, 0, right - left, 2.453)
    lights(k, (right - left) / 2, 2.078, 1.358, 1.01)
  })
}
