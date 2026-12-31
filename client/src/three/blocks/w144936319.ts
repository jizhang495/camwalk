import type { Kit } from '../kit'
import { casement, iron, ivory } from '../regional/bartonLakeParts'
import { openWall, plane, quad, ridged, upright } from '../regional/clareHallParts'
import { coat } from '../regional/homeFinish'
import { surveyFrame, type Wall } from '../regional/surveyFrame'
import { strip } from '../regional/wallFrame'
import { hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// 89a is partly visible to the right of No. 89 in NP Architects’ view
// dated 2 July 2017. The green garage has a white truss. The other
// roof lines follow the 2019 EA height profile.
// https://www.nparchitects.co.uk/portfolios/89-barton-road-single-dwelling/
const brick = coat('brick:#886045:#aa907d:0.46'),
  tile = 'plain:#514846'
const eaves = 5.29,
  top = 7.22

function garage(k: Kit, wall: Wall) {
  wall([0, 0], [3.36, 0], (w, base) => {
    const h = hole(0, 2.83, 0.02, 2.127)
    openWall(k, w, base, 2.29, [h], brick.tint, [], 0.125, brick.gain)
    quad(k, h.l, h.r, h.y, h.Y, -0.119, 'plank:#6f9e88')
    for (let i = 1; i < 19; i++) {
      const x = h.l + ((h.r - h.l) * i) / 19
      quad(k, x - 0.008, x + 0.008, h.y, h.Y, -0.101, '#3d6f62')
    }
    k.box(0, 0.92, -0.087, 0.176, 0.057, 0.067, 'metal:#555750')
    upright(
      k,
      [
        [-1.68, 2.29],
        [1.68, 2.29],
        [0, 3.55],
      ],
      'dash:#827666'
    )
    for (const s of [-1, 1]) {
      k.box(s * 1.47, 1.138, 0.019, 0.137, 2.29, 0.103, ivory)
      strip(k, [s * 1.71, 2.29, 0.078], [0, 3.56, 0.078], 0.149, 0.136, ivory)
      strip(k, [0, 2.31, 0.04], [s * 0.86, 2.91, 0.04], 0.092, 0.076, ivory)
    }
    k.box(0, 2.237, 0.033, w, 0.155, 0.155, ivory)
    k.box(0, 2.88, 0.026, 0.12, 1.22, 0.109, ivory)
  })
  wall([0, 8.63], [0, 0], (w, base) => openWall(k, w, base, 2.29, [], brick.tint))
  wall([2.11, 8.63], [0, 8.63], (w, base) => openWall(k, w, base, 2.29, [], brick.tint))
  k.at(3.36, 0, -8.63, Math.PI, () =>
    upright(
      k,
      [
        [0, 2.29],
        [3.36, 2.29],
        [1.68, 3.55],
      ],
      brick.tint
    )
  )
  ridged(k, [0, 3.36], [0, 8.63], 2.29, 3.55, 'd', tile, { over: 0.18, trim: ivory })
}

// Only the garage and part of the neighbouring brickwork are seen clearly.
// Preserve the short returns of the mapped outline, with simple casements.
function house(k: Kit, wall: Wall) {
  const range = (l: number, r: number, d: number, rear: boolean) => {
    wall([rear ? r : l, d], [rear ? l : r, d], (w, base) => {
      const lights = [hole(0, 2.33, 0.77, 1.53), hole(0, 2.02, 3.48, 1.39)]
      openWall(k, w, base, eaves, lights, brick.tint, [[0, top]], 0.14, brick.gain)
      lights.forEach((h, i) => casement(k, h, 3, i + Number(rear), ivory))
    })
  }
  range(6.16, 10.91, 0, false)
  range(5.22, 9.23, 12.69, true)
  ridged(k, [6.16, 10.91], [0, 7.14], eaves, top, 'd', tile, { over: 0.16, trim: ivory })
  ridged(k, [5.22, 9.23], [6.62, 12.69], eaves, top, 'd', tile, { over: 0.16, trim: ivory })
  ridged(k, [3.36, 10.91], [1.9, 10.9], eaves, top, 'u', tile, { over: 0.21, trim: ivory })
  wall(
    [3.36, 1.9],
    [6.16, 1.9],
    (w) => {
      const h = hole(0, 1.48, 3.71, 1.19)
      openWall(k, w, 2.91, eaves, [h], brick.tint, [], 0.14, brick.gain)
      casement(k, h, 2, 1, ivory)
    },
    2.91
  )
  wall([6.16, 1.9], [6.16, 0], (w) => openWall(k, w, 2.89, eaves, [], brick.tint), 2.89)
  wall([3.36, 0], [6.16, 0], (w, base, grade) => {
    const door = hole(-0.14, 1.16, grade(-0.14) + 0.05, 2.18),
      h = hole(0.95, 0.59, 0.77, 1.43)
    openWall(k, w, base, 2.66, [door, h], brick.tint, [], 0.14, brick.gain)
    casement(k, h, 1, 3, ivory)
    quad(k, door.l, door.r, door.y, door.Y, -0.139, 'wood:#365447')
    for (const s of [-1, 1]) {
      k.box(-0.14 + s * 0.53, door.y + 1.09, -0.07, 0.094, 2.18, 0.148, ivory)
      k.box(-0.14 + s * 0.208, door.y + 1.54, -0.121, 0.31, 0.804, 0.044, 'glass:#485557')
    }
    k.box(-0.14, door.y + 1.01, -0.082, 0.33, 0.082, 0.074, iron)
  })
  plane(
    k,
    [
      [3.31, -0.22, 2.55],
      [6.19, -0.22, 2.55],
      [6.19, 1.94, 3.26],
      [3.31, 1.94, 3.26],
    ],
    tile
  )
  k.box(4.75, 2.52, 0.19, 2.91, 0.143, 0.135, ivory)
  wall([3.36, 1.9], [3.36, 0], (w) => openWall(k, w, 2.17, 2.61, [], brick.tint, [[-w / 2, 3.26]]), 2.17)
  wall([10.91, 0], [10.91, 1.9], (w) => openWall(k, w, 2.79, eaves, [], brick.tint), 2.79)
  for (const u of [3.36, 10.91]) {
    const left = u === 3.36,
      foot = left ? 2.17 : 2.79
    wall(
      [u, left ? 10.9 : 1.9],
      [u, left ? 1.9 : 10.9],
      (w) => {
        const h = hole(0, 1.23, 3.78, 1.07)
        openWall(k, w, foot, eaves, [h], brick.tint, [[0, top]], 0.14, brick.gain)
        casement(k, h, 2, 0, ivory)
      },
      foot
    )
  }
  wall([10.91, 10.9], [9.23, 10.9], (w, base) => openWall(k, w, base, eaves, [], brick.tint))
  wall([5.22, 10.9], [3.36, 10.9], (w) => openWall(k, w, 2.8, eaves, [], brick.tint), 2.8)
  for (const u of [5.22, 9.23])
    wall([u, u === 5.22 ? 12.69 : 10.9], [u, u === 5.22 ? 10.9 : 12.69], (w, base) =>
      openWall(k, w, base, eaves, [], brick.tint)
    )
  for (const [l, r, d, D] of [
    [10.91, 13.93, 0, 10.91],
    [2.11, 5.22, 8.63, 11.51],
  ]) {
    const front = d === 0
    wall([front ? l : r, front ? d : D], [front ? r : l, front ? d : D], (w, base) => {
      const h = hole(0, 1.91, 0.83, 1.39)
      openWall(k, w, base, 2.81, [h], brick.tint, [], 0.14, brick.gain)
      casement(k, h, 3, 4, ivory)
    })
    if (front) wall([r, D], [l, D], (w, base) => openWall(k, w, base, 2.8, [], brick.tint))
    wall([front ? r : l, front ? d : D], [front ? r : l, front ? D : d], (w, base) =>
      openWall(k, w, base, 2.81, [], brick.tint)
    )
    k.box((l + r) / 2, 2.792, -(d + D) / 2, r - l + 0.114, 0.156, D - d + 0.126, 'zinc:#716760')
  }
}
export default {
  id: 'w144936319',
  name: '89a Barton Road',
  view: [-1286.909, 673.705, -1283.72, 691, 3.42],
  eaves,
  roofRise: top - eaves,
  mass(k, site) {
    if (site.points.length !== 10) return false
    surveyFrame(k, site, 7, (wall) => {
      garage(k, wall)
      house(k, wall)
    })
    return true
  },
} satisfies BuildingDetail
