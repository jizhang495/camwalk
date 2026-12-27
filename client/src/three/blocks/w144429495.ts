import type { Kit } from '../kit'
import { bulkhead, casing, elevations, hopper, lights, shutter, staffDoor } from './swannsMetalwork'
import { showroom } from './swannsShowroom'
import type { BuildingDetail } from './types'

// No 13 occupies the east side of Swann’s Road. The service workshops
// moved to Mercers Row. The council describes the new showroom glazing in
// https://democracy.cambridge.gov.uk/documents/s36919/160851FUL%20-%20Report.pdf
// The arrangement of makes around the court and all glazing pitches are estimates.
const eaves = 7.9
const graphite = 'enamel:#303237',
  white = '#e5e7e4'
const zinc = 'metal:#929c9e'
const gold = 'enamel:#ffca13'
type Point = [number, number, number]

function lettering(k: Kit, x: number, y: number, width: number, name: string, colour: string) {
  k.sign(x, y, 0.167, width, 1.11, name, 'transparent', colour, 0, {
    font: 'Arial,sans-serif',
    weight: 600,
    height: 0.948,
    tracking: 0.101,
    raised: true,
  })
}

// The two long elevations parallel the yard lane and the back of the depot.
// Leave the narrow north-west passage free of loading doors and canopies.
function serviceSide(k: Kit, w: number, foot: number, grade: (x: number) => number, lane: boolean) {
  casing(k, 0, foot, 0.76, w + 0.024, 'stone:#a5a69d')
  casing(k, 0, 0.76, eaves, w + 0.024, '#c8cdcc')
  for (const y of [0.773, 4.284, 6.955]) k.box(0, y, 0.023, w, 0.045, 0.068, zinc)
  for (let j = 1; j < 10; j++) k.box(w * (j / 10 - 0.5), 5.621, 0.021, 0.048, 2.622, 0.056, zinc)
  for (const s of [-1, 1]) {
    hopper(k, s * (w / 2 - 0.36), foot, eaves - 0.055)
    bulkhead(k, s * w * 0.34, 3.549)
  }
  if (lane) {
    shutter(k, 4.51, 3.88, grade(4.51), 3.884, 'metal:#899492')
    staffDoor(k, 8.007, grade(8.007) + 0.045, graphite)
    lights(k, -12.21, 5.147, 6.477, 5.81, 4, graphite, false)
    lights(k, -4.19, 5.147, 6.477, 5.81, 4, graphite, false)
    lights(k, -16.32, 1.208, 2.721, 2.386, 2, graphite)
    for (const x of [-9.01, -1.7, 12.84]) k.box(x, 2.488, 0.034, 0.085, 3.435, 0.099, zinc)
  } else {
    staffDoor(k, -0.82, grade(-0.82) + 0.042, 'enamel:#686f72')
    lights(k, 9.51, 4.979, 6.376, 4.71, 3, graphite)
    lights(k, 15.42, 4.979, 6.376, 4.71, 3, graphite)
    for (const x of [-14.684, -12.71]) {
      k.box(x, 2.559, 0.041, 1.49, 0.905, 0.109, graphite)
      for (let j = 0; j < 6; j++) k.box(x, 2.211 + j * 0.136, 0.108, 1.424, 0.061, 0.09, zinc, 0.36)
    }
  }
}

export default {
  id: 'w144429495',
  name: 'John Banks Group',
  aliases: ['John Banks Renault Cambridge', 'John Banks Dacia Cambridge', 'John Banks Alpine Cambridge'],
  view: [2307.936, -1139.653, 2296.362, -1153.646, 3.65],
  eaves,
  roofRise: 0,
  wall: white,
  roof: zinc,
  mass(k, site) {
    const top = site.points.map(([x, z]): Point => [x, eaves, z])
    for (const [a, b, c] of [
      [0, 1, 7],
      [7, 1, 6],
      [1, 2, 3],
      [1, 3, 6],
      [3, 4, 5],
      [3, 5, 6],
    ])
      k.tri(top[a], top[b], top[c], 'metal:#a5acae')
    elevations(k, site, ({ edge, width: w, foot, grade }) => {
      k.box(0, eaves + 0.012, -0.037, w + 0.124, 0.147, 0.356, zinc)
      if (edge === 0) {
        showroom(k, w, foot, eaves, graphite, {
          left: -9.6,
          right: 8,
          floor: grade(-6.3) + 0.058,
          head: 5.397,
          bays: 8,
          door: 1,
          cars: [
            [-2.81, 0.222, 'enamel:#eeeae1'],
            [1.58, -0.457, 'enamel:#ad3232'],
            [5.38, -0.168, 'enamel:#759090'],
          ],
        })
        k.box(0, 5.321, 0.046, w, 0.126, 0.216, graphite)
        lettering(k, -3.24, 6.569, 8.14, 'RENAULT', '#f7f8ef')
        k.box(9.065, (eaves + foot) / 2, 0.061, 1.83, eaves - foot, 0.195, gold)
        for (const y of [2.78, 5.485]) k.box(9.065, y, 0.155, 1.82, 0.042, 0.031, '#c39113')
        // Rooflight strips behind the roadside parapet on the broad wing.
        for (const x of [-7.254, -3.514, 0.226, 3.966, 7.706]) {
          k.box(x, eaves + 0.082, -10.27, 1.103, 0.196, 14.917, zinc)
          k.box(x, eaves + 0.183, -10.27, 0.948, 0.092, 14.716, 'glass:#aac0c4')
        }
      } else if (edge === 1) {
        showroom(k, w, foot, eaves, white, {
          left: -6.26,
          right: 6.04,
          floor: grade(-5.235) + 0.049,
          head: 4.369,
          bays: 6,
          door: 0,
          cars: [
            [-1.43, -0.263, 'enamel:#616f65'],
            [3.51, 0.394, 'enamel:#cfcebf'],
          ],
        })
        k.box(0, 5.587, 0.028, w - 0.122, 2.427, 0.193, 'enamel:#536449')
        lettering(k, 0, 5.614, 5.94, 'DACIA', '#f4f6ee')
        bulkhead(k, -5.666, 7.395)
        bulkhead(k, 5.666, 7.395)
      } else if (edge === 2) {
        showroom(k, w, foot, eaves, white, {
          left: -0.23,
          right: 5.87,
          floor: grade(4.853) + 0.046,
          head: 3.62,
          bays: 3,
          door: 2,
          cars: [[1.716, 0.337, 'enamel:#276ab9']],
          coupe: true,
        })
        lights(k, -3.371, 0.733, 3.124, 4.247, 3, graphite, false)
        k.box(0, 4.475, 0.035, w - 0.275, 1.617, 0.173, 'enamel:#245486')
        lettering(k, 0, 4.473, 6.014, 'ALPINE', '#f6f6ed')
        for (const x of [-3.344, 3.344]) lights(k, x, 5.714, 7.047, 4.656, 3, graphite, false)
        for (const x of [-5.734, 5.734]) bulkhead(k, x, 3.324)
      } else if (edge === 3 || edge === 4) {
        casing(k, 0, foot, eaves, w + 0.028, white)
        k.box(0, 3.857, 0.043, w, 0.139, 0.119, zinc)
        lights(k, 0, 5.215, 6.797, w - 1.365, 3, graphite)
        if (edge === 3) {
          staffDoor(k, -1.729, grade(-1.729) + 0.045, graphite, true)
          lights(k, 0.92, 0.723, 2.567, 2.783, 2, graphite)
        } else {
          lights(k, 0, 0.823, 2.782, 3.84, 3, graphite)
          bulkhead(k, 0, 3.408)
        }
      } else if (edge === 7) {
        showroom(k, w, foot, eaves, graphite, {
          left: -8.355,
          right: 3.555,
          floor: 0.723,
          head: 5.397,
          bays: 6,
          cars: [
            [-5.762, 0.79, 'enamel:#334969'],
            [-0.26, -0.418, 'enamel:#ddd9ca'],
          ],
        })
        k.box(0, 5.307, 0.059, w, 0.144, 0.215, graphite)
        lettering(k, -2.41, 6.535, 8.96, 'John Banks', '#f6f7ef')
        lights(k, 6.861, 1.215, 3.558, 4.28, 3, zinc, false)
        hopper(k, -9.706, foot, eaves)
      } else serviceSide(k, w, foot, grade, edge === 5)
    })
    return true
  },
} satisfies BuildingDetail
