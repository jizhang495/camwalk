import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { coat } from '../regional/homeFinish'
import { glazed, walls } from '../regional/placeParts'
import { classroom, school, schoolYaw } from '../regional/places/plans/arburyWest'
import type { BuildingDetail } from './types'

// St Laurence Catholic Primary School, D11 B060-S1.
// https://commons.wikimedia.org/wiki/File:St_Laurence_Catholic_Primary_School,_Arbury_Road,_Cambridge.jpg
// Smb1001, 16 October 2022. Ground floor glazing, blue panels, brickwork,
// solar panels, clerestory and the shallow entrance canopy.
// https://www.geograph.org.uk/photo/5238338
// Hugh Venables, 11 December 2016. Side overlooking the playground.
// Estimate the returns and rear courts from the footprint and EA 1 m
// heights. The classrooms remain closed, with their blinds part drawn.

const brick = coat('gault:#b69272').tint
const chalk = 'matte:#edeae1'
const white = '#f4f0e7'
const blue = 'enamel:#28528a'
const felt = 'matte:#504e4c'
const steel = 'metal:#838b91'

/** White transomed frames with blue solid panels below the classroom sills. */
function lights(k: Kit, x: number, w: number, n: number, blinds: number[] = []) {
  glazed(k, x, 0.13, w, 2.53, { frame: white, lights: n, transom: 0.843, sill: '', glass: 'glass:#35434b' })
  const span = (w - 0.06) / n
  for (let j = 0; j < n; j++) {
    const u = x + span * (j + 0.5 - n / 2)
    k.box(u, 0.505, 0.036, span - 0.054, 0.717, 0.036, blue)
    const blind = blinds[j]
    if (blind) k.box(u, 2.223 - blind / 2, 0.037, span - 0.065, blind, 0.01, '#c0ccc0')
  }
  k.box(x, 0.87, 0.057, w, 0.068, 0.053, white)
}

function entrance(k: Kit) {
  lights(k, 2.198, 1.838, 2, [1.25, 1.25])
  glazed(k, -0.13, 0.025, 2.5, 2.66, { lights: 2, transom: 0.84, glass: 'glass:#6e8b93', sill: '' })
  for (let s = -1; s <= 1; s += 2) {
    k.box(-0.13 + s * 0.63, 0.3, 0.051, 1.18, 0.42, 0.04, '#c1cbd1')
    k.box(-0.13 + s * 0.104, 1.1, 0.091, 0.028, 0.56, 0.045, steel)
    k.box(-0.13 + s * 1.41, 1.37, 1.13, 0.095, 2.81, 0.095, white)
  }
  // The entrance surround spans the shallow arch above the double doors.
  for (let i = -4; i < 4; i++) {
    const height = (j: number) => 3.04 - 0.013 * j * j
    k.rod(-0.13 + i * 0.38, height(i), 1.15, -0.13 + (i + 1) * 0.38, height(i + 1), 1.15, 0.069, chalk, 8)
  }
  k.box(-0.13, 2.785, 0.59, 3.03, 0.07, 1.29, chalk)
}

/** The two wings and the short glazed link in the entrance court. */
function front(k: Kit, i: number, w: number) {
  if (i === 1) return entrance(k)
  if (i === 29) {
    lights(k, w / 2 - 3.52, 6.5, 4, [0, 1.29, 1.23, 1.05])
    lights(k, -w / 2 + 3.33, 5.22, 3, [0.72, 0, 1.2])
    return
  }
  if (i === 3) {
    const l = -w / 2
    lights(k, l + 2.04, 0.86, 1)
    lights(k, l + 5.84, 3.16, 2, [1.16, 1.14])
    glazed(k, l + 8, 0.08, 1.05, 2.6, { lights: 1, transom: 0.843, glass: 'glass:#313d3c', sill: '' })
    k.box(l + 7.67, 1.02, 0.07, 0.125, 0.035, 0.06, white)
    lights(k, l + 12.17, 3.58, 2, [1.26, 0.73])
    glazed(k, w / 2 - 1.87, 1.21, 2.31, 1.42, { lights: 1, transom: 0.71, frame: white })
    k.box(l + 4.11, 2.64, 0.079, 0.19, 0.23, 0.117, '#efb564')
    return
  }
  // West and east returns beside the courtyard.
  lights(k, -w / 2 + 2.46, 3.93, 2, [0.91, 1.12])
  lights(k, w / 2 - 1.75, 2.42, 2)
}

function roof(k: Kit) {
  // Clerestory over the central hall is the only large roof step in
  // the view from the road. The ground floor continues underneath.
  k.box(4.86, 4.245, -21.11, 10.93, 2.04, 10.86, chalk)
  k.box(4.86, 5.315, -21.11, 11.11, 0.115, 11.08, felt)
  k.at(4.86, 0, -15.68, 0, () => {
    for (let i = 0; i < 4; i++)
      glazed(k, -4.013 + i * 2.675, 3.49, 2.53, 0.99, {
        frame: white,
        lights: 2,
        glass: 'glass:#496480',
        sill: '',
      })
  })
  // Low rows of solar collectors just visible above the fascia.
  for (const [left, n, z] of [
    [-16.8, 9, -1.26],
    [7.8, 10, -1.15],
    [8.6, 9, -3.7],
  ]) {
    for (let j = 0; j < n; j++) {
      const x = left + 1.66 * j
      k.box(x, 3.39, z, 1.63, 0.051, 0.99, 'metal:#38475b', 0.199)
      k.box(x, 3.421, z - 0.435, 1.59, 0.041, 0.08, steel)
    }
  }
  k.box(-8.93, 3.64, -4.27, 0.48, 0.92, 0.58, brick)
  k.cyl(-8.93, 4.3, -4.27, 0.082, 0.082, 0.56, steel, 8)
  k.box(-11.8, 3.56, -5.33, 2.36, 0.7, 1.11, 'metal:#b0b3ae')
  for (let i = 0; i < 5; i++) k.box(-11.81, 3.34 + i * 0.1, -4.74, 2.14, 0.048, 0.15, steel)
}

export default {
  id: 'w28594251',
  name: 'St Laurence Catholic Primary School',
  aliases: ['St Laurence Primary School'],
  view: [177.86, -2950.85, 204.22, -2966.89, 1.65],
  eaves: 3.23,
  roofRise: 0,
  mass(k, site) {
    const ring = site.points.slice()
    ring[2] = classroom[2]
    ring[3] = classroom[3]
    walls(
      k,
      site,
      3.23,
      ({ w }, base, i) => {
        k.box(0, (3.21 + base) / 2, -0.12, w + 0.01, 3.21 - base, 0.24, brick)
        k.box(0, 2.93, -0.05, w + 0.113, 0.54, 0.24, chalk)
        k.box(0, 3.22, -0.04, w + 0.15, 0.084, 0.24, felt)
        if (i < 4 || i === 29) front(k, i, w)
        else if (w > 5.1) {
          const n = Math.max(1, Math.round(w / 6.7))
          for (let j = 0; j < n; j++) {
            const x = (w * (j + 0.5)) / n - w / 2
            lights(k, x, Math.min(5.4, w / n - 1.15), 3, j % 2 ? [1.18, 0.66] : [0, 1.09, 1.17])
          }
        }
        if (w > 9) k.cyl(w / 2 - 0.17, 1.59, 0.117, 0.044, 0.044, 3.21, '#e4e5dc', 8)
      },
      ring
    )
    deck(k, ring, 3.21, felt)
    const [x, z] = school(0, 0)
    k.at(x, 0, z, schoolYaw, () => roof(k))
    return true
  },
} satisfies BuildingDetail
