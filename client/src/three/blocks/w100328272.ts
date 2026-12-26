import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  brick,
  brickFace,
  cope,
  eaves,
  frame,
  gableSky,
  mullioned,
  pipe,
  pitch,
  plinth,
  pots,
  stack,
  string,
  type Point,
} from '../regional/westcottStone'
import { archHead, at, dormer, light, middle, oakDoor, range, tiles } from './westcottCourt'
import type { BuildingDetail } from './types'

// Temple Moore's southern section and the later east range, from Old Court.
// https://www.westcott.cam.ac.uk/wp-content/uploads/2021/03/access-featured.jpg
// https://www.westcott.cam.ac.uk/wp-content/uploads/2021/02/hero-bg-2.jpg
// https://historicengland.org.uk/listing/the-list/list-entry/1331855
const eave = 7.42,
  ridge = 12.2

// The two unequal gables rise out of the west roof plane, with valleys
// running from their feet to the line of the main roof behind.
function crossGable(k: Kit, x: number, half: number, paired: boolean) {
  const apex = paired ? 11.943 : 11.214
  const gable = { x, half, foot: eave + 0.105, apex, shoulder: 0.109 }
  const lights = paired
    ? [-1.03, 1.03].map((d) => light(x + d, 2, 7.824, 9.106))
    : [light(x, 3, 7.857, 9.109, { quoins: true })]
  brickFace(k, x - half, x + half, eave, gableSky(gable), lights)
  for (const window of lights) mullioned(k, window, window.style)
  cope(k, gable, 0, true)
  const height = apex - 0.154
  const depth = ((4.23 + x * 0.0098) * (height - eave)) / (ridge - eave)
  const front: Point = [x, height, -0.039],
    back: Point = [x, height, -depth]
  for (const s of [-1, 1]) pitch(k, [[x + s * (half - 0.181), eave, -0.04], front, back], tiles)
  k.rod(...front, ...back, 0.075, 'slate:#ac755b', 6)
}

export default {
  id: 'w100328272',
  name: 'East range of Westcott Old Court',
  view: [343.187, -451.803, 370.679, -446.183, 5.51],
  wall: brick,
  roof: tiles,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const [nw, ne, returnN, bayN, bayS, returnS, doorPoint, se, , sw] = site.points
    const wall = range(k, site)
    const lower = [
      [-16.48, 2],
      [-13.52, 2],
      [-9.66, 2],
      [-6.563, 3],
      [-3.267, 4],
      [0.565, 3],
      [6.46, 2],
      [9.73, 3],
      [13.08, 4],
    ]
    const upper = [
      [-16.48, 2],
      [-13.24, 3],
      [-9.864, 3],
      [-6.563, 3],
      [-3.267, 4],
      [0.565, 3],
      [3.66, 2],
      [6.46, 2],
      [9.73, 3],
      [13.08, 4],
      [15.81, 1],
    ]
    const lights = [
      ...lower.map(([x, n]) => light(x, n, 1.08, 3.08, { transom: 1.198, cusped: x > 8 })),
      ...upper.map(([x, n]) => light(x, n, 4.738, 6.664, { cusped: x > 8, quoins: x > 8 && n > 1 })),
    ]
    // The second and third thresholds meet footways w335347584 and
    // w335347585. The short stretch after the latter abuts the chapel.
    const doors = [
      frame(-11.55, 1.187, 0.266, 2.744),
      frame(3.843, 1.298, 0.129, 2.744),
      frame(15.734, 1.126, 0.061, 2.744),
    ]
    wall(nw, sw, eave, lights, {
      cut: doors,
      paint: (w, base) => {
        let start = -w / 2
        for (const door of doors) {
          plinth(k, start, door.x - door.w / 2 - 0.21, base)
          start = door.x + door.w / 2 + 0.21
          k.at(door.x, 0, 0, 0, () => {
            oakDoor(k, 0, door.w, door.sill, door.head)
            archHead(k, door.w, 2.129, 0.375, 0.135)
            string(k, -door.w / 2 - 0.288, door.w / 2 + 0.288, 2.92)
          })
        }
        plinth(k, start, w / 2, base)
        crossGable(k, -11.49, 3.76, true)
        crossGable(k, 5.057, 3.16, false)
        for (const [a, b] of [
          [-w / 2, -15.25],
          [-7.73, 1.897],
          [8.217, w / 2],
        ])
          eaves(k, a, b, eave - 0.059, 0.139)
        for (const x of [-15.32, -7.67, 1.919, 8.226]) pipe(k, x, base, eave - 0.026, 0, false)
        for (const x of [-5.79, -1.437]) dormer(k, x, eave, 0.864, true)
        for (const x of [9.437, 11.679, 13.921, 16.163]) dormer(k, x, eave, 0.919)
        for (const [x, span, top] of [
          [-14.737, 0.72, 14.32],
          [-8.622, 0.974, 14.31],
          [-1.64, 0.868, 14.19],
          [6.38, 1.24, 14.301],
          [16.01, 1.057, 14.227],
        ]) {
          const z = -4.23 - x * 0.0098
          stack(k, x, z, span, 1.367, 10.18, top)
          pots(k, x, top, z, 3, 'z', 0.41)
        }
      },
    })
    const north = at(middle(nw, ne), ridge),
      south = at(middle(sw, se), ridge)
    pitch(k, [at(nw, eave), at(sw, eave), south, north], tiles)
    pitch(k, [north, south, at(se, eave), at(returnS, eave), at(returnN, eave), at(ne, eave)], tiles)
    k.rod(...north, ...south, 0.091, 'slate:#ae7d61', 6)

    // The projecting room at the north end makes a third, east-facing
    // gable. Its shallow shoulders have their own returns on the map.
    wall(
      bayS,
      bayN,
      eave,
      [
        light(-1.623, 3, 1.123, 3.153, { transom: 1.185 }),
        light(1.623, 3, 1.123, 3.153, { transom: 1.185 }),
        light(-1.623, 3, 4.766, 6.573),
        light(1.623, 3, 4.766, 6.573),
        light(0, 3, 8.106, 9.55),
      ],
      {
        gable: ridge,
        paint: (w, base) => {
          plinth(k, -w / 2, w / 2, base)
          string(k, -w / 2, w / 2, 3.786)
        },
      }
    )
    wall(returnS, bayS, eave)
    wall(bayN, returnN, eave)
    wall(returnN, ne, eave, [light(0, 2, 1.21, 2.826), light(0, 2, 4.77, 6.37)], {
      paint: (w, base) => {
        plinth(k, -w / 2, w / 2, base)
        eaves(k, -w / 2, w / 2, eave - 0.056, 0.159)
      },
    })
    const tip = at(middle(bayN, bayS), ridge)
    const meeting: Point = [376.9, ridge, -456.584]
    pitch(k, [at(bayS, eave), at(returnS, eave), meeting, tip], tiles)
    pitch(k, [at(bayN, eave), at(returnN, eave), meeting, tip], tiles)
    k.rod(...tip, ...meeting, 0.078, 'slate:#a9795f', 6)

    // New Court side, including the return to the rear of the chapel.
    const east = [-11.086, -8.073, -4.919, -1.611, 1.715, 4.974, 8.195, 11.042]
    // The path falls by half a metre below the Old Court datum here.
    const path = k.scope === 'district' ? k.ground(...doorPoint) - foundationLevel(site) : 0
    const backDoor = frame(east[2], 1.24, path + 0.117, path + 2.49)
    wall(
      se,
      returnS,
      eave,
      [
        ...east.flatMap((x, j) => (j === 2 ? [] : [light(x, j % 3 ? 3 : 2, 1.132, 3.06, { transom: 1.217 })])),
        ...east.map((x, j) => light(x, j % 3 ? 3 : 2, 4.722, 6.506)),
      ],
      {
        cut: [backDoor],
        paint: (w, base) => {
          plinth(k, -w / 2, backDoor.x - 0.869, base)
          plinth(k, backDoor.x + 0.869, w / 2, base)
          oakDoor(k, backDoor.x, backDoor.w, backDoor.sill, backDoor.head)
          eaves(k, -w / 2, w / 2, eave - 0.039, 0.157)
          for (const x of [-9.504, 0.08, 9.578]) pipe(k, x, base, eave - 0.058, 0, false)
          for (const x of [-10.723, -6.444, -2.077, 2.324, 6.531, 10.492]) dormer(k, x, eave, 0.903, true)
        },
      }
    )
    wall(
      ne,
      nw,
      eave,
      [
        light(-1.846, 2, 1.064, 2.941),
        light(1.704, 2, 1.064, 2.941),
        light(-1.846, 2, 4.814, 6.489),
        light(1.704, 2, 4.814, 6.489),
        light(0, 2, 8.284, 9.618),
      ],
      { gable: ridge, paint: (w, base) => plinth(k, -w / 2, w / 2, base) }
    )
    wall(
      sw,
      se,
      eave,
      [
        light(-0.45, 2, 1.091, 3.121, { transom: 1.15 }),
        light(2.24, 3, 1.091, 3.121, { transom: 1.15 }),
        light(-0.45, 2, 4.669, 6.57),
        light(2.24, 3, 4.669, 6.57),
        light(0, 3, 8.217, 9.853, { cusped: true }),
      ],
      {
        gable: ridge,
        paint: (w, base) => {
          plinth(k, -w / 2 + 2.551, w / 2, base)
          string(k, -w / 2 + 2.551, w / 2, 3.729)
        },
      }
    )
    return true
  },
} satisfies BuildingDetail
