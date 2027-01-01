import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { pierced, rect, reveal, type Hole } from '../hostelParts'
import type { Place } from '../placePainters'
import { along, gardenWall, glazed, pave, sheet, shrub } from '../placeParts'
import { at, forecourt, pole, rails, row, stores, yaw } from './plans/trumpRoadside'

// The entrance slots and sedum stores interrupt the ground-floor brick.
// The zinc enclosures above are separate, with a lantern serving each stair.
// https://www.haysomwardmiller.co.uk/projects/residential/copy-of-trumpington-road
const brick = 'stock:#f1f1ff:#d2c7b8:0.72'
const render = 'render:#f5f2ea'
const zinc = 'enamel:#3f3e43'
const iron = 'enamel:#25242a'
const frame = '#2b2927'

function windowIn(k: Kit, hole: Hole, lights: number, colour: string, blind = false) {
  const [l, r, b, t] = hole
  reveal(k, hole, 0.146, b < 2.9 ? brick : render)
  k.at((l + r) / 2, 0, -0.146, 0, () => {
    glazed(k, 0, b, r - l, t - b, { lights, frame, glass: colour, sill: '' })
    k.box(0, b - 0.01, 0.079, r - l + 0.04, 0.045, 0.19, iron)
    if (blind)
      for (let j = 0; j < 7; j++)
        rect(
          k,
          -(r - l) / 2 + 0.07,
          (r - l) / 2 - 0.07,
          t - 0.095 - j * 0.052,
          t - 0.07 - j * 0.052,
          0.031,
          'glass:#888987'
        )
  })
}

function loft(k: Kit, depth: number, i: number) {
  const eave = 7.29,
    ridge = 8.51,
    pitch = Math.atan2(ridge - eave, 1.76)
  const h = 5.51
  for (const s of [-1, 1]) {
    const mid = s * 0.88,
      angle = -s * pitch
    k.box(
      mid,
      (eave + ridge) / 2,
      -depth / 2,
      Math.hypot(1.76, ridge - eave) + 0.065,
      0.11,
      depth + 0.18,
      zinc,
      0,
      0,
      angle
    )
    // Barge boards wrapped in the same standing seam as the sides.
    for (const z of [0.084, -depth - 0.084])
      k.box(mid, (eave + ridge) / 2 - 0.04, z, 2.18, 0.182, 0.045, '#3c3b3d', 0, 0, angle)
    k.box(s * 1.701, (eave + h) / 2, -depth / 2, 0.105, eave - h + 0.06, depth, zinc)
    for (let z = 0; z < depth; z += 0.49) {
      k.box(s * 1.77, (eave + h) / 2, -z, 0.042, eave - h, 0.027, iron)
      k.box(mid, (eave + ridge) / 2 + 0.064, -z, 2.14, 0.034, 0.022, iron, 0, 0, angle)
    }
  }
  // A fixed lower rail across four panes, with the two centre mullions
  // carried up to the pitched roof. The rear is an estimate.
  for (const front of [true, false])
    k.at(0, 0, front ? 0 : -depth, front ? 0 : Math.PI, () => {
      const glass = front && i === 0 ? 'glass:#b0bac1' : 'glass:#85959b'
      rect(k, -1.71, 1.71, h, 5.96, 0, '#332f30')
      rect(k, -1.71, 1.71, 5.96, eave, -0.067, glass)
      sheet(
        k,
        [
          [-1.72, eave, -0.067],
          [1.72, eave, -0.067],
          [0, ridge, -0.067],
        ],
        glass
      )
      for (const x of [-1.68, -0.84, 0, 0.84, 1.68]) {
        const top = ridge - Math.abs(x) * Math.tan(pitch)
        k.box(x, (top + 5.94) / 2, -0.01, x === 0 ? 0.105 : 0.077, top - 5.94, 0.126, frame)
      }
      for (const y of [5.95, 7.19]) k.box(0, y, 0.02, 3.46, 0.098, 0.077, frame)
      if (front) {
        for (const y of [6, 6.68]) k.box(0, y, 0.125, 3.41, 0.041, 0.045, iron)
        for (let j = -10; j <= 10; j++) k.box(j * 0.16, 6.34, 0.125, 0.021, 0.688, 0.021, iron)
        for (let j = -8; j <= 8; j++) k.box(j * 0.19, 5.737, 0.02, 0.024, 0.4, 0.041, zinc)
      }
    })
  for (let j = 0; j < Math.floor(depth / 1.8) - 1; j++)
    k.box(0.87, 7.998, -1.36 - j * 1.81, 1.6, 0.048, 1.765, 'glass:#27313c', 0, 0, -pitch)
}

function house(k: Kit, i: number) {
  const { u, v, left, right, depth } = row[i]
  const [x, z] = at(u, v)
  k.at(x, 0, z, yaw, () => {
    const wide = right - left
    const door: Hole = [left + 0.126, Math.min(-1.614, left + 1.342), -0.1, 2.35]
    const living: Hole = [-0.92, 0.93, 0.34, 2.35]
    const upper: Hole = [0.26, 1.34, 3.49, 5.14]
    pierced(k, [left, right, -0.44, 2.92], [door, living], brick)
    pierced(k, [left, right, 2.92, 5.51], [upper], render)
    windowIn(
      k,
      living,
      i === 3 ? 3 : 2,
      ['glass:#57666b', 'glass:#596461', 'glass:#3f4a49', 'glass:#727d77'][i],
      true
    )
    windowIn(k, upper, 2, i === 1 ? 'glass:#3c454f' : 'glass:#526165')
    // Recessed entrance and canopy return.
    const dx = (door[0] + door[1]) / 2,
      dw = door[1] - door[0]
    reveal(k, door, 0.425, '#63594d')
    rect(k, door[0], door[1], door[2], door[3], -0.422, iron)
    k.box(dx, 1.07, -0.392, dw - 0.134, 2.15, 0.044, '#50433b')
    k.box(dx - 0.256, 1.34, -0.355, 0.126, 1.21, 0.038, 'glass:#37454e')
    k.box(dx + 0.288, 1.14, -0.337, 0.037, 0.352, 0.052, 'metal:#b9b6b1')
    k.box(dx, -0.047, -0.157, dw, 0.12, 0.54, 'stone:#c6beb3')
    k.box(-1.242, 1.7, 0.046, 0.082, 0.257, 0.085, iron)
    k.box(-1.242, 1.82, 0.048, 0.078, 0.046, 0.088, 'light:#fff2da')
    k.box(-1.12, 5.02, 0.085, 0.21, 0.228, 0.154, '#989492')
    k.box((right + left) / 2, 5.508, -depth / 2, wide, 0.065, depth, '#605d58')
    // Glazing over the staircase stops short of the zinc bedroom.
    const link = -1.75 - left
    k.box(left + link / 2, 5.998, -3.67, link - 0.22, 0.916, 3.26, 'glass:#9dada9')
    k.box(left + link / 2, 6.49, -3.67, link - 0.13, 0.068, 3.34, zinc)
    for (const side of [-1, 1]) {
      const exposed = side < 0 && i > 0
      k.at(side < 0 ? left : right, 0, -depth / 2, (side * Math.PI) / 2, () => {
        rect(k, -depth / 2, depth / 2, -0.44, 2.92, 0, brick)
        const along = depth / 2 - 1.06
        const light: Hole = [along - 0.38, along + 0.38, 3.63, 5.12]
        pierced(k, [-depth / 2, depth / 2, 2.92, 5.51], exposed ? [light] : [], render)
        if (exposed) windowIn(k, light, 1, 'glass:#495755')
        if (i === 3 && side > 0) {
          glazed(k, -2.61, 0.97, 1.1, 1.42, { frame, lights: 1 })
          glazed(k, 2.9, 3.57, 1.105, 1.55, { frame, lights: 1 })
        }
      })
    }
    k.at((left + right) / 2, 0, -depth, Math.PI, () => {
      rect(k, -wide / 2, wide / 2, -0.44, 2.92, 0, brick)
      rect(k, -wide / 2, wide / 2, 2.92, 5.51, 0, render)
      glazed(k, 0, 0.09, 3.15, 2.25, { frame, lights: 3 })
      for (const j of [-1, 1]) glazed(k, 1.13 * j, 3.55, 1.36, 1.55, { frame })
    })
    loft(k, depth, i)
    if (i === 3) {
      k.box(2.44, 1.314, -1.57, 1.38, 3.192, 3.63, brick)
      k.box(2.44, 2.919, -1.57, 1.43, 0.075, 3.69, 'stone:#cbc2b4')
      k.at(2.66, 0, 0.245, 0, () => glazed(k, 0, 1.13, 0.407, 1.19, { frame, lights: 1 }))
    }
    if (!i) {
      k.box(-4.67, 1.314, -1.88, 2.26, 3.192, 3.76, brick)
      k.box(-4.67, 2.919, -1.88, 2.3, 0.075, 3.8, 'stone:#cbc2b4')
      glazed(k, -4.67, 1.62, 1.52, 0.72, { frame })
    }
  })
}

// A low gault wall and black bars stop on each side of the drive.
function fence(k: Kit, line: Vec2[]) {
  gardenWall(k, line, 0.285, brick, 'stone:#bdb4a7', 0.247)
  along(k, line, 1.85, (w, i, last) => {
    for (const y of [0.41, 1.14]) k.box(0, y, 0, w, 0.038, 0.039, iron)
    k.box(-w / 2, 0.778, 0, 0.063, 0.87, 0.063, iron)
    const n = Math.round(w / 0.147)
    for (let j = 1; j < n; j++) k.box((j / n - 0.5) * w, 0.792, 0, 0.017, 0.816, 0.017, iron)
    for (const x of [...(!i ? [-w / 2] : []), ...(last ? [w / 2] : [])]) {
      k.box(x, 0.578, 0, 0.38, 1.403, 0.38, brick)
      k.box(x, 1.304, 0, 0.421, 0.074, 0.421, 'stone:#c8bfb1')
    }
  })
}

export default {
  homes: Object.fromEntries(row.map(({ id }, i) => [id, (k: Kit) => house(k, i)])),
  *paint(k) {
    pave(k, forecourt, 0.015, 'herringbone:#c8bca8')
    for (const line of rails) {
      fence(k, line)
      yield
    }
    stores.forEach(([x, z]) => {
      rigid(k, terrainHeight(x, z), () =>
        k.at(x, 0, z, yaw, () => {
          k.box(0, 0.684, 0, 1.75, 1.818, 2.42, brick)
          k.box(0, 1.606, 0, 1.8, 0.087, 2.46, 'stone:#cfc6b6')
          k.box(0, 1.664, 0, 1.63, 0.044, 2.29, 'grass:#74834e')
          k.at(0.874, 0, 0, Math.PI / 2, () => {
            k.box(0, 0.764, 0.006, 1.59, 1.49, 0.03, '#4b4441')
            for (let n = -7; n <= 7; n++) k.box(n * 0.104, 0.747, 0.032, 0.082, 1.402, 0.026, '#68594b')
            k.box(-0.52, 0.86, 0.067, 0.041, 0.138, 0.044, iron)
          })
          k.box(0.44, 1.13, 1.243, 0.245, 0.334, 0.105, iron)
          k.cyl(0.44, 1.16, 1.31, 0.073, 0.073, 0.037, '#999693', 10, Math.PI / 2)
        })
      )
    })
    yield
    for (const [u, v] of [
      [-1.38, 3.78],
      [3.38, 9.75],
      [9.7, 13.29],
      [14.5, 16.54],
    ]) {
      pave(
        k,
        [at(u - 1.28, v - 0.52), at(u + 1.28, v - 0.52), at(u + 1.28, v + 0.52), at(u - 1.28, v + 0.52)],
        0.029,
        'aggregate:#705b46'
      )
      for (const delta of [-0.78, -0.21, 0.58, 0.96]) shrub(k, ...at(u + delta, v), 0.38 - delta * 0.07)
    }
    yield
    const [x, z] = pole
    rigid(k, terrainHeight(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.cyl(0, 2.78, 0, 0.061, 0.092, 5.91, 'bark:#57453b', 9)
        k.box(0, 5.34, 0.067, 0.116, 0.36, 0.14, iron)
        for (const y of [0.88, 1.06, 5.14, 5.38]) k.cyl(0, y, 0, 0.092, 0.092, 0.045, 'metal:#595554', 9)
        k.rod(0.08, 0, 0.047, 0.08, 2.41, 0.047, 0.032, 'metal:#6d706e')
      })
    )
  },
} satisfies Place
