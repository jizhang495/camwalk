import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { fan, panel } from '../regional/hughesHall'
import { sheet, stack } from '../regional/placeParts'
import {
  archHead,
  commonRoom,
  dormer,
  gardenVine,
  mullioned,
  ornament,
  panelledBand,
  wall as red,
} from '../regional/wolfsonBredonParts'
import {
  brick,
  cap,
  deck,
  felt,
  from,
  gardenRoom,
  glass,
  lead,
  lights,
  metal,
  range,
  rect,
  seen,
  shell,
  timber,
} from '../regional/wolfsonParts'
import { link } from '../regional/wolfsonPassagePlan'
import type { BuildingDetail } from './types'

// Bredon House, 1914, the first home of the college. Red brick under brown tiles with a
// gabled wing at each end. The college office of 1977 joins it on the east.
// Seen: the garden front in April 2014 and April 2024. Gallery views of both sides below.
// https://commons.wikimedia.org/wiki/File:Bredon_House,_Wolfson_College_Cambridge_(13760253093).jpg
// https://commons.wikimedia.org/wiki/File:Bredon_House,_Wolfson_College.jpg
// https://www.cambridge-colleges.co.uk/wolfson-college/
// https://www.wolfson.cam.ac.uk/about/college-timeline/bredon-house
// The Cambridge Colleges pictures are in its December 2020 gallery. Dates
// of exposure unknown. The furniture behind both ground windows is estimated.
// Measured: ridges 8.9 and 9.2 m, back range 8.3 m, office 6.3 m, link 5.9 m.
// Environment Agency lidar, December 2019.
// Estimated: windows of the yard side east of the stair, and the east side of the office.
const tile = seen('agedClay:#594333'),
  shaded = seen('mossyClay:#564834'),
  dark = 'matte:#38352f',
  plaster = 'render:#d8cba9'

/** Glazed arch at the loggia and by the northern porch. */
function arch(k: Kit, x: number, w: number, spring: number, z: number, finish: string) {
  const r = w / 2,
    n = 16
  const points: Vec2[] = [
    [x - r, 0],
    [x + r, 0],
  ]
  for (let i = 0; i <= n; i++)
    points.push([x + r * Math.cos((i * Math.PI) / n), spring + r * Math.sin((i * Math.PI) / n)])
  fan(k, points, z, finish)
}

// The upper floor continues over the step-free path to Lee Court.
// The sill and pier at the garden end frame a narrow slot beside the opening.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3786-1024x683.jpg
function courtPassage(k: Kit) {
  const { west, east, north, south } = link
  const stock = seen('gault:#ac7b4e:#916848:0.46')
  const head = 2.3 // headroom in estatePlan
  k.at(west, 0, -5, -Math.PI / 2, () => {
    panel(k, 0, 5 + north, -0.35, 5.9, 0, stock)
    panel(k, 5 + south, 8, -0.35, 5.9, 0, stock)
    panel(k, 5 + north, 5 + south, head, 5.9, 0, stock)
    range(k, 8, 'n', { h: 5.9, floors: 2, bare: true, edge: 0.35 })
  })
  k.at(east, 0, 3, Math.PI / 2, () => {
    panel(k, 3 - north, 8, -0.35, 5.9, 0, stock)
    panel(k, 0, 3 - north, head, 5.9, 0, stock)
    lights(k, 6, 0.78, 0.9, 1.55, 15, 0.5)
    lights(k, 2, 3.63, 0.9, 1.55, 11, 0.5)
    lights(k, 6, 3.63, 0.9, 1.55, 18, 0.5)
    k.box(4, 5.725, 0.06, 8.1, 0.35, 0.2, lead)
  })
  panel(k, west, east, -0.35, head, north, stock)
  const pier = 0.322
  k.at(0, 0, south, Math.PI, () => panel(k, -22.27, -west, -0.35, head, 0, stock))
  k.at(22.27, 0, 3, Math.PI / 2, () => panel(k, 0, 3 - south, -0.35, head, 0, stock))
  const w = east - 22.27
  k.box(east - w / 2, 0.329, (south + 3) / 2, w, 1.04, 3 - south, stock)
  k.box(east - w / 2, 0.877, (south + 3) / 2, w, 0.056, 3 - south + 0.024, lead)
  k.box(east - pier / 2, (head + 0.905) / 2, south + pier / 2, pier, head - 0.905, pier, stock)
  deck(k, rect(west, east, north, 3), head, '#857969', true)
  deck(k, rect(west, east, -5, 3), 5.88, felt)
}

const model: BuildingDetail = {
  id: 'w137260094',
  name: 'Bredon House',
  aliases: ['Wolfson College Office'],
  view: [-1094, 608, -1096, 590.8, 3.6],
  wall: red,
  roof: tile,
  eaves: 5.4,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 8) return false
    from(k, site.points[7], site.points[0], () => {
      const roof = { finish: tile, wall: red, over: 0.35, verge: 0.12, trim: dark }
      // West wing, from the garden to the yard
      commonRoom(k, 0, 6.4, 4.68, 2.226, false)
      arch(k, 1.75, 2.13, 1.76, 0.02, dark)
      arch(k, 1.75, 1.94, 1.76, 0.04, glass)
      archHead(k, 1.75, 1.76, 1.04, red)
      for (const x of [1.1, 1.75, 2.4]) k.box(x, 0.88, 0.06, 0.06, 1.76, 0.05, dark)
      for (const x of [1.41, 2.09]) panel(k, x - 0.305, x + 0.305, 0.088, 0.762, 0.049, 'matte:#426563')
      mullioned(k, 4.01, 4.06, 2.283, 1.302, 5)
      panelledBand(k, 4.01, 3.401)
      gardenVine(k)
      for (const x of [6.29, 14.82]) {
        k.rod(x, 0, 0.089, x, 4.602, 0.089, 0.051, 'metal:#44392f', 6)
        k.rod(x, 4.602, 0.089, x + (x < 10 ? 0.381 : -0.381), 5.405, -0.037, 0.051, 'metal:#44392f', 6)
      }
      ornament(k, 3.2, 7.472)
      shell(k, rect(0, 6.4, -11.6, 0), [-0.35, 5], red, [
        null,
        undefined,
        (w) => {
          mullioned(k, w / 2, 3.7, 1.5, 1.2, 3)
          for (const x of [1.6, 4.8]) mullioned(k, x, 1, 0.7, 1, 2)
        },
        undefined,
      ])
      cap(k, [0, 6.4, -11.6, 0], 'z', { ...roof, eaves: 5, ridge: 8.9 })
      // Middle, with three dormers and a timbered oriel
      shell(k, rect(6.4, 14.7, -7.2, -0.35), [-0.35, 5.72], red, [
        (w) => {
          for (const [x, n] of [
            [1.35, 3],
            [6.7, 2],
          ]) {
            mullioned(k, x, 4.025, 1.23, 1.187, n + 1)
          }
          mullioned(k, 1.35, 0.8, 1.3, 1.6, 3, true)
          k.box(4.1, 4.129, 0.187, 2, 2.392, 0.385, plaster)
          k.box(4.1, 5.332, 0.27, 2.2, 0.134, 0.599, dark)
          for (let i = 0; i <= 6; i++) k.box(3.13 + i * 0.323, 3.45, 0.42, 0.1, 1.1, 0.05, dark)
          k.box(4.1, 2.93, 0.42, 2.1, 0.12, 0.06, dark)
          k.at(0, 0, 0.423, 0, () => mullioned(k, 4.1, 4.102, 1.91, 1.134, 4))
          mullioned(k, 4.1, 0.8, 1.7, 1.6, 4, true)
          // Garden door
          k.box(6.7, 1.29, 0.046, 1.437, 2.58, 0.114, dark)
          for (const s of [-0.32, 0.32]) {
            const x = 6.7 + s
            panel(k, x - 0.275, x + 0.275, 0.363, 2.439, 0.108, glass)
            for (const y of [0.851, 1.363, 1.89]) k.box(x, y, 0.119, 0.572, 0.058, 0.04, dark)
            k.box(x, 1.411, 0.116, 0.048, 2.088, 0.038, dark)
          }
          k.box(6.784, 1.147, 0.161, 0.027, 0.274, 0.063, 'metal:#b58c54')
          k.box(6.7, 0.066, 0.221, 1.661, 0.143, 0.519, 'portland:#b8a790')
        },
        null,
        (w) => {
          // Timbered upper wall over the porch
          k.box(w / 2, 4.75, 0.04, w, 1.5, 0.1, plaster)
          for (let i = 0; i <= 8; i++) k.box(0.1 + (i * (w - 0.2)) / 8, 4.75, 0.1, 0.13, 1.5, 0.05, dark)
          k.at(0, 0, 0.134, 0, () => {
            for (const x of [3.6, 5.2, 6.8]) mullioned(k, x, 4.2, 1, 1.05, 2)
          })
        },
        null,
      ])
      // Run the higher range back into both slopes to form continuous valleys.
      cap(k, [3.23, 17.618, -7.2, -0.35], 'x', {
        ...roof,
        eaves: 5.72,
        ridge: 9.2,
        hips: [0.54, 0.59],
        over: 0.171,
        verge: 0,
      })
      dormer(k, 8.383, 1.148, false)
      dormer(k, 10.55, 1.481, true)
      dormer(k, 12.742, 1.148, false)
      // East gable to the garden
      commonRoom(k, 14.7, 20.6, 17.283, 2.216, true)
      mullioned(k, 17.283, 4.027, 2.188, 1.296, 4)
      ornament(k, 17.65, 7.561)
      shell(k, rect(14.7, 20.6, -7.2, 0), [-0.35, 5], red, [null, undefined, null, undefined])
      cap(k, [14.7, 20.6, -7.2, 0], 'z', { ...roof, eaves: 5, ridge: 9.1 })
      // Stair gable to the yard, and the range behind it
      shell(k, rect(12, 18, -12, -7), [-0.35, 5], red, [
        null,
        undefined,
        (w) => {
          mullioned(k, 1.591, 4.187, 1.074, 1.361, 2)
          mullioned(k, 3.89, 2.373, 1.244, 3.023, 2, true)
          ornament(k, 3.022, 6.885)
          // The yard light over the stair and the two main climbing stems.
          k.box(2.991, 5.834, 0.143, 0.084, 0.251, 0.333, 'metal:#595d5e')
          k.box(2.991, 5.905, 0.423, 0.151, 0.119, 0.323, '#aea9a1', 0.147)
          for (const [x, dx] of [
            [2.462, 0.529],
            [5.323, -0.277],
          ]) {
            const bark = '#5e4435'
            k.rod(x, 0, 0.142, x + dx, 1.277, 0.211, 0.089, bark, 5)
            for (const s of [-1, 1]) {
              const u = x + dx + s * 0.099
              k.rod(x + dx, 1.277, 0.211, u, 2.704, 0.183, 0.041, bark, 5)
              k.rod(u, 2.704, 0.183, u + s * 0.151, 4.292, 0.123, 0.021, bark, 4)
              k.rod(u, 2.704, 0.183, x + s * 0.64, 2.741, 0.167, 0.034, bark, 4)
              k.rod(u, 2.704, 0.183, x + s * 0.311, 3.312, 0.171, 0.019, bark, 4)
            }
          }
          mullioned(k, 1.5, 0.95, 1.2, 1.3, 2)
          mullioned(k, 4.4, 0.95, 0.9, 1.1, 2)
        },
        undefined,
      ])
      cap(k, [12, 18, -12, -5], 'z', { ...roof, eaves: 5, ridge: 8.8 })
      shell(k, rect(18, 24.4, -12, -5), [-0.35, 4.6], red, [
        undefined,
        (w) => mullioned(k, w / 2, 2.9, 1, 1.1, 2),
        (w) => {
          mullioned(k, 1.2, 3.1, 0.6, 0.85, 1)
          mullioned(k, 4.3, 3.1, 0.6, 0.85, 1)
          mullioned(k, w - 1.9, 0.9, 1.7, 1.3, 4)
          k.box(2.86, 2.531, 0.677, 5.634, 0.132, 1.393, tile, 0.298)
          k.box(2.86, 2.294, 1.358, 5.712, 0.109, 0.116, 'metal:#443834')
        },
        null,
      ])
      for (const x of [12.084, 17.932, 24.282]) {
        const high = x === 24.282 ? 4.268 : 4.562
        k.rod(x, 0, -12.123, x, high, -12.123, 0.058, 'metal:#4f4339', 7)
      }
      // The gutter stops at the return, before the tall stair light.
      cap(k, [17.84, 24.4, -12, -5], 'x', { ...roof, finish: shaded, eaves: 4.6, ridge: 8.2 })
      // Porch in the yard: brick arch and gable before a lean-to
      shell(k, rect(6.4, 12, -10.1, -7.2), [-0.35, 2.5], red, [
        null,
        null,
        (w) => {
          mullioned(k, 0.8, 1.2, 0.8, 0.9, 2)
          mullioned(k, w - 0.8, 1.2, 0.8, 0.9, 2)
        },
        null,
      ])
      sheet(
        k,
        [
          [12, 2.4, -10.45],
          [6.4, 2.4, -10.45],
          [6.4, 4.1, -7.15],
          [12, 4.1, -7.15],
        ],
        tile
      )
      const porch = seen('brick:#b5794f')
      shell(k, rect(7.7, 10.7, -11.5, -8.6), [-0.35, 2.7], porch, [
        null,
        undefined,
        (w) => {
          arch(k, w / 2, 1.83, 1.954, 0.02, dark)
          arch(k, w / 2, 1.632, 1.954, 0.04, glass)
          archHead(k, w / 2, 1.954, 0.847, porch)
          k.box(w / 2, 0.977, 0.05, 1.632, 1.954, 0.06, timber)
          for (const side of [-1, 1]) {
            const x = w / 2 + side * 0.408
            panel(k, x - 0.332, x + 0.332, 0.608, 1.871, 0.091, glass)
            k.box(x, 1.231, 0.103, 0.046, 1.295, 0.062, timber)
            k.box(x, 1.235, 0.103, 0.694, 0.064, 0.062, timber)
          }
          k.box(w / 2, 0.977, 0.085, 0.043, 1.954, 0.02, dark)
          k.box(1.592, 0.986, 0.137, 0.043, 0.314, 0.091, 'metal:#be9e64')
          k.box(0.362, 1.265, 0.067, 0.262, 0.353, 0.052, '#555857')
        },
        undefined,
      ])
      cap(k, [7.7, 10.7, -11.5, -7.4], 'z', { ...roof, wall: porch, eaves: 2.7, ridge: 4.5, over: 0.2 })
      for (const [x, z, top, pots] of [
        [4.52, -4.41, 10.272, 3],
        [9.605, -4.46, 10.613, 2],
        [19.185, -5.76, 10.51, 2],
        [22.6, -8.4, 9.6, 2],
      ])
        stack(k, x, z, 6, top, red, pots)
      courtPassage(k)
      // College office
      const office = rect(24.6, 35, -12.2, -3.2)
      shell(k, office, [-0.35, 5.4], brick, [
        (w) => gardenRoom(k, w, { open: 3, n: 8 }),
        (w) => gardenRoom(k, w, { open: 0, n: 6 }),
        (w) => gardenRoom(k, w, { open: 0, n: 8 }),
        // Plain end above the roofs of the old house
        (w) =>
          sheet(
            k,
            [
              [0, 5.4, 0],
              [w, 5.4, 0],
              [w - 0.45, 6.3, -0.42],
              [0.45, 6.3, -0.42],
            ],
            lead
          ),
      ])
      cap(k, [25, 34.6, -11.7, -3.7], 'x', {
        eaves: 6.28,
        ridge: 6.6,
        finish: metal,
        wall: lead,
        hips: [2, 2],
        over: 0.05,
        trim: lead,
      })
    })
    return true
  },
}
export default model
