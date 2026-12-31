import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { pierced, type Hole } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { iron, lintel, pots, sash, slate, white } from './corfieldCourt'
import {
  blond,
  butter,
  collection,
  cornerFloor,
  diningFloor,
  fascia,
  frame,
  pilaster,
  restaurant,
} from './jesusLaneCorner'
import type { BuildingDetail } from './types'

// 1 Bridge Street / Jesus Lane. Geograph 1732495 (2010) shows the posts,
// curved door returns and arc of the upper storeys. 6671363 (2019)
// includes the pink lantern and its roof. The current fascia follows
// https://thesushico.com/wp-content/uploads/2026/12/cambridge-1024x576.jpg.
const rose = 'plaster:#d69c87',
  lead = 'metal:#62646b',
  sand = 'stock:#ead19c'
const eaves = 9.579,
  parapet = 11.616
const sides = [-1, 1]

function bays(k: Kit, w: number, axes: number[], corner = false) {
  const holes: Hole[] = []
  for (const x of axes) {
    const mid = { x, w: corner ? 1.23 : 1.015, h: 2.009, sill: 3.852 }
    const upper = { x, w: mid.w, h: 1.516, sill: 7.079 }
    for (const o of [mid, upper]) {
      holes.push(o)
      sash(k, o, 3, o === mid ? 6 : 4)
      lintel(k, o, 'stock:#e2c898')
    }
  }
  pierced(k, rect(0, 3.304, w, eaves), holes, blond)
  k.box(w / 2, eaves - 0.021, -0.057, w + 0.021, 0.081, 0.236, 'portland:#c5ae87')
  k.box(w / 2, 3.638, 0.021, w + 0.005, 0.064, 0.086, sand)
  if (corner) k.box(w / 2, 8.954, 0.033, w + 0.01, 0.361, 0.106, 'plaster:#f1e2c7')
}

function post(k: Kit, x: number, numbered = false) {
  k.box(x, 1.485, -0.088, 0.311, 2.493, 0.31, white)
  k.box(x, 0.034, -0.093, 0.428, 0.745, 0.434, 'portland:#76766e')
  for (const y of [0.404, 2.446, 2.561]) {
    k.box(x, y, -0.082, 0.409, 0.081, 0.415, y < 1 ? '#969088' : white)
  }
  if (numbered) {
    for (const y of [1.479, 1.766]) panel(k, x, y, 0.073, 0.31, 0.012, '#ad9e7d')
    k.sign(x, 1.626, 0.077, 0.138, 0.232, '1', 'transparent', '#37312a', 0, { border: false })
  }
}

function entrance(k: Kit, w: number) {
  k.box(w / 2, 0.069, -0.773, w, 0.474, 0.112, frame)
  k.box(w / 2, 2.561, -0.691, w, 0.109, 0.101, frame)
  panel(k, w / 2, 1.427, -0.691, w - 0.162, 2.236, 'plateGlass:#a9b5bb')
  k.box(w / 2, 0.926, -0.625, w - 0.068, 0.16, 0.083, frame)
  k.box(w / 2, 0.27, -0.593, w + 0.173, 0.099, 0.263, frame)
  for (const s of sides) {
    k.box(w / 2 + s * (w / 2 - 0.045), 1.419, -0.61, 0.108, 2.367, 0.142, frame)
    k.box(w / 2 + s * (w / 2 - 0.022), 1.397, -0.573, 0.117, 2.322, 0.331, frame)
  }
  k.box(0.14, 1.262, -0.471, 0.032, 0.442, 0.053, 'metal:#b4864f')
  for (const y of [0.054, 0.166]) {
    k.cyl(w / 2, y, -0.98, y < 0.1 ? 0.811 : 0.692, y < 0.1 ? 0.853 : 0.721, 0.114, 'portland:#bcab96', 16)
  }
}

function attic(k: Kit, w: number, plaster: boolean, window: boolean) {
  const o = { x: w / 2, sill: 9.778, w: plaster ? 1.076 : 1.427, h: 1.212 }
  pierced(k, rect(0, eaves, w, parapet), window ? [o] : [], plaster ? rose : lead)
  if (window) {
    sash(k, o, 4, 4)
    k.box(w / 2, o.sill + o.h / 2, -0.032, 0.102, o.h, 0.106, white)
  }
  k.box(w / 2, parapet - 0.022, -0.032, w + 0.018, 0.071, 0.178, lead)
}

// Iron silhouette of the cooper and barrel over the shallow cap.
// https://www.theedkins.co.uk/jo/walks/features.htm
function vane(k: Kit) {
  k.box(0, 0.509, 0, 0.032, 1.264, 0.036, iron)
  k.box(0, 0.392, 0, 1.19, 0.026, 0.035, iron)
  k.box(0, 0.392, 0, 0.033, 0.026, 1.19, iron)
  k.box(0, 0.674, 0, 1.126, 0.047, 0.041, iron)
  k.cyl(0.195, 0.879, 0, 0.13, 0.167, 0.388, iron, 7)
  k.box(-0.209, 0.932, 0, 0.121, 0.502, 0.059, iron, 0, 0, -0.167)
  k.cyl(-0.159, 1.273, 0, 0.079, 0.09, 0.071, iron, 7, Math.PI / 2)
  k.box(-0.027, 1.118, 0, 0.285, 0.053, 0.064, iron, 0, 0, -0.371)
  k.box(0.087, 1.211, 0, 0.031, 0.321, 0.042, iron, 0, 0, -0.331)
  k.box(0.141, 1.354, 0, 0.156, 0.062, 0.054, iron, 0, 0, 0.331)
}

export default {
  id: 'w965378228',
  name: '1 Bridge Street at the Jesus Lane corner',
  view: [124.155, -415.513, 124.951, -423.735, 5.042],
  wall: blond,
  roof: slate,
  eaves: parapet,
  roofRise: 1.78,
  mass(k, { points: p }) {
    // The corner chord carries the doorway. Ease the two changes of
    // direction with short shoulders and retain the mapped middle bend.
    const m = (x: number, z: number): Vec2 => [
      p[3][0] + 0.99872 * x + 0.05064 * z,
      p[3][1] - 0.05064 * x + 0.99872 * z,
    ]
    const c = m(1.424, 0.408),
      arc = [p[3], m(0.571, 0.196), c, p[2], m(4.231, 0.343), p[1]]
    for (let i = 1; i < arc.length; i++) {
      along(k, arc[i - 1], arc[i], (w) => {
        const middle = i === 3
        bays(k, w, middle ? [w / 2] : [], middle)
        fascia(k, w, middle ? w / 2 : undefined)
        if (i === 4)
          k.sign(w / 2, 4.151, 0.047, 0.798, 0.148, 'JESUS LANE', '#ece7d9', '#2c2d2d', 0, {
            border: false,
            weight: 700,
          })
      })
    }
    along(k, p[4], p[3], (w) => {
      bays(k, w, [1.287, w - 0.854])
      fascia(k, w)
      for (const x of [0.287, 3.167, w - 0.207]) post(k, x)
      k.sign(3.118, 4.156, 0.043, 1.527, 0.171, 'BRIDGE STREET', '#ece7d9', '#292c2e', 0, {
        border: false,
        weight: 700,
      })
      k.box(w / 2, 2.678, -0.635, w, 0.141, 1.358, butter)
      k.box(0.068, 1.074, -0.273, 0.13, 3.085, 0.458, frame)
    })
    along(k, p[1], p[0], (w) => {
      bays(k, w, [0.694, 2.692, 4.706])
      fascia(k, w, 2.618)
      pilaster(k, w - 0.223)
      k.box(w - 0.258, 2.949, 0.111, 0.135, 0.636, 0.283, butter)
    })
    along(k, p[3], p[1], (w) => {
      k.at(0, 0, 0.175, 0, () => {
        post(k, 0.71, true)
        post(k, w - 0.691)
      })
      k.box(w / 2, 2.698, -0.654, w + 0.013, 0.149, 1.739, butter)
      k.at(1.787, 0, 0.619, 0, () => entrance(k, 1.263))
    })

    // The map follows the posts. Keep the bowed glass and the door
    // shallow enough that the solid shop meets the walker's reach.
    const reveal: Vec2[] = [
      [119.742, -428.633],
      [123.532, -424.083],
      m(0.745, -0.074),
      m(1.415, 0.036),
      m(1.613, 0.003),
      m(1.736, -0.046),
      m(1.818, -0.146),
    ]
    const right: Vec2[] = [
      m(3.051, -0.143),
      m(3.124, 0.018),
      m(3.392, 0.116),
      m(4.123, 0.075),
      m(4.749, 0.014),
      p[1],
      p[0],
    ]
    for (const run of [reveal, right]) {
      for (let i = 1; i < run.length; i++)
        along(k, run[i - 1], run[i], (w) => {
          if (w > 4) restaurant(k, w, 2, run === right)
          else {
            // Faceted return panes continue the view around the bow.
            k.box(w / 2, 0.086, -0.086, w + 0.01, 1.145, 0.189, 'portland:#d1b988')
            k.box(w / 2, 0.674, -0.013, w + 0.018, 0.073, 0.194, frame)
            panel(k, w / 2, 1.656, -0.062, w + 0.002, 1.943, 'plateGlass:#adb8bb')
            k.box(w / 2, 2.559, -0.048, w + 0.038, 0.163, 0.187, frame)
            k.box(0, 1.601, -0.037, 0.077, 1.933, 0.121, frame)
          }
        })
    }

    // Floor and ceiling follow the bowed panes rather than the outer
    // row of posts. Keep the step on the street side of the closed door.
    const room = [p[4], ...reveal, ...right, p[5]]
    const point = (i: number, y: number): Point => [room[i][0], y, room[i][1]]
    for (const [a, b, c] of ShapeUtils.triangulateShape(
      room.map(([x, z]) => new Vector2(x, z)),
      []
    )) {
      k.tri(point(a, cornerFloor), point(c, cornerFloor), point(b, cornerFloor), diningFloor)
      k.tri(point(a, 2.607), point(b, 2.607), point(c, 2.607), '#e1c79f')
    }
    along(k, p[1], p[0], () => k.at(0, cornerFloor, 0, 0, () => collection(k)))
    const pinkWest: Vec2 = [121.909, -425.436],
      pinkEast: Vec2 = [129.776, -425.565]
    const edge = [p[4], pinkWest, ...arc, pinkEast, p[0], p[5]]
    const cap: Point = [125.384, 13.258, -426.684]
    const lift = ([x, z]: Vec2, y: number): Point => [x, y, z]
    for (let i = 0; i < edge.length; i++) {
      const a = edge[i],
        b = edge[(i + 1) % edge.length]
      const party = i >= edge.length - 2
      along(k, a, b, (w) => {
        if (i === edge.length - 2 && k.scope === 'district') {
          // The public room continues through the first 6.44 m of the
          // party wall into w965378227. Keep both standalone masses closed.
          plate(k, rect(0, 2.607, w, parapet), [], blond)
          plate(k, rect(6.44, -0.78, w, 2.607), [], blond)
        } else if (party) plate(k, rect(0, -0.78, w, parapet), [], blond)
        else attic(k, w, i > 0 && i < edge.length - 3, w > 1.585)
      })
      pitch(
        k,
        [lift(a, parapet), lift(b, parapet), cap],
        i >= 1 && i < edge.length - 3 ? 'slate:#85868b' : slate
      )
      if (i > 0 && i < edge.length - 2) strip(k, lift(a, parapet), cap, 0.062, 0.057, lead)
    }
    k.at(...cap, 0.12, () => vane(k))
    along(k, p[4], p[3], () => pots(k, 0.889, -1.063, 11.321, 12.031, blond))
    along(k, p[1], p[0], () => pots(k, 4.978, -1.61, 11.23, 12.061, blond))
    return true
  },
} satisfies BuildingDetail
