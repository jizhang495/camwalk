import { openWall, pierced, plane, upright } from '../regional/clareHallParts'
import {
  bands,
  eaves,
  frontage,
  gault,
  gaultGain,
  pitched,
  tile,
  windowBay,
  type Bay,
} from '../regional/croftGardensParts'
import { surveyFrame, type Plan } from '../regional/surveyFrame'
import { strip } from '../regional/wallFrame'
import { hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Adkins Building on the south side of Stephen Taylor Court.
// https://www.kings.cam.ac.uk/study/graduate-study/graduate-accommodation
// The two stair doors face the garden. FCBStudios' site sections show the
// double pitch and a wider run of paired windows towards the back garden.
const model: BuildingDetail = {
  id: 'w997797829',
  name: 'Stephen Taylor Court',
  aliases: ['Adkins Building', 'Croft Gardens House', 'King’s College Stephen Taylor Court'],
  view: [-795.8, 810, -803.4, 872.3, 4.5],
  wall: gault,
  eaves,
  roofRise: 4.15,
  mass(k, site) {
    if (site.points.length !== 10) return false
    surveyFrame(k, site, 0, (wall) => {
      // In order from the east gable to the west, on each side.
      const north: Plan[] = [
        [30.37, 16.88],
        [20.95, 13.33],
        [10.83, 11.3],
        [0.93, 11.42],
        [-11.04, 13.48],
      ]
      const south: Plan[] = [
        [33.91, 5.24],
        [23.63, 2.08],
        [10.79, 0],
        [0, 0],
        [-13.14, 2.52],
      ]
      const crest = 11.56,
        valley = 9.9
      for (let i = 0; i < 4; i++) {
        const outer = i === 0 || i === 3
        const front: Plan[] = [],
          rear: Plan[] = []
        wall(north[i], north[i + 1], (w, base, grade) => {
          const hand = i < 2 ? 1 : -1
          const x = (outer ? -0.29 * w : w / 2 - 0.95) * hand
          const y = (outer ? 0.17 : -0.18) * w * hand
          const entries: Bay[] = [
            [x, 'single', outer],
            [y, outer ? (i === 0 ? 'leftDoor' : 'rightDoor') : 'pair', !outer],
          ]
          const drains = [(x + y) / 2 + hand * (outer ? -0.51 : 0.51)]
          if (outer) drains.push(hand * (w / 2 - 0.35))
          front.push(
            ...frontage(
              k,
              w,
              base,
              grade,
              entries.sort((a, b) => a[0] - b[0]),
              drains,
              1.63
            )
          )
        })
        wall(south[i + 1], south[i], (w, base, grade) => {
          const pair = w * 0.25
          const middle = w / 2 - 0.95
          const entries: Bay[] = outer
            ? [
                [-pair, 'pair'],
                [pair, 'pair'],
              ]
            : i === 1
              ? [
                  [-middle, 'single'],
                  [0.15 * w, 'pair'],
                ]
              : [
                  [-0.15 * w, 'pair'],
                  [middle, 'single'],
                ]
          rear.push(...frontage(k, w, base, grade, entries, [outer ? 0 : (i === 1 ? -0.17 : 0.17) * w], 1.63))
        })
        const along = (n: number, depth: number): Plan => [
          north[n][0] + (south[n][0] - north[n][0]) * depth,
          north[n][1] + (south[n][1] - north[n][1]) * depth,
        ]
        pitched(k, north[i], north[i + 1], along(i, 0.28), along(i + 1, 0.28), crest, front)
        pitched(k, south[i + 1], south[i], along(i + 1, 0.72), along(i, 0.72), crest, rear)
        for (const [f, y, t, Y] of [
          [0.28, crest, 0.5, valley],
          [0.5, valley, 0.72, crest],
        ]) {
          plane(
            k,
            [
              [...along(i, f), y],
              [...along(i + 1, f), y],
              [...along(i + 1, t), Y],
              [...along(i, t), Y],
            ],
            tile
          )
        }
      }
      for (const side of [0, 4]) {
        wall(side ? north[4] : south[0], side ? south[4] : north[0], (w, base) => {
          const lights = [0.69, 3.84, 6.99].map((y) => hole(0, 1.31, y, 1.76))
          openWall(k, w, base, eaves - 1, lights.slice(0, 2), gault, [], 0.33, gaultGain)
          lights.forEach((h, i) => {
            windowBay(k, h, i + 1)
            if (!side) bands(k, 0, 1.31, h.y - (i ? 1.16 : 0.47), i ? 8 : 3)
          })
          // Newton's view through the Holmcroft loggia shows a wide panel
          // on the west gable. Its stepped shoulders rise to the valley.
          if (side) {
            for (let y = 0.16; y < valley - 0.08; y += 2 / 13) {
              if (lights.some((h) => y >= h.Y - 0.07 && y < h.Y + 0.15)) continue
              const outer = Math.min(2.39, valley - y)
              const gap = lights.some((h) => y + 0.08 > h.y && y < h.Y) ? 0.655 : 0
              if (!gap) bands(k, 0, outer * 2, y, 1)
              else for (const s of [-1, 1]) bands(k, (s * (outer + gap)) / 2, outer - gap, y, 1)
            }
          }
          const s = w * 0.22
          pierced(k, [-s, s], [eaves - 1, valley], [lights[2]], gault, 0.33, gaultGain)
          for (const hand of [-1, 1]) {
            const x = (hand * w) / 2,
              ridge = s * hand
            const cheek: Plan[] = [
              [0, valley],
              [ridge, valley],
              [ridge, crest],
            ]
            const gable: Plan[] = [
              [ridge, eaves - 1],
              [x, eaves - 1],
              [x, eaves],
              [ridge, crest],
            ]
            upright(k, hand > 0 ? cheek : cheek.reverse(), gault, 0, gaultGain)
            upright(k, hand > 0 ? gable : gable.reverse(), gault, 0, gaultGain)
            strip(k, [x, eaves, 0], [ridge, crest, 0], 0.15, 0.12, '#cbb29a')
            strip(k, [ridge, crest, 0], [0, valley, 0], 0.15, 0.12, '#cbb29a')
          }
        })
      }
    })
    return true
  },
}
export default model
