import type { Vec2 } from '../../../geo'
import { absolute, terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../roadPlan'
import type { Place } from '../placePainters'
import { gardenWall, hedge, lampColumn } from '../placeParts'
import { corner, cottage, gates, high, lamp, low, piers, planting, slope, yaw } from './plans/halifaxEntrance'

// Halifax Road looking towards Huntingdon Road, September 2020. The brick
// boundary rises towards the pale flank on the right, with a lamp in front.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=pDFPoFbG4nPj3AE7RwerjQ&heading=219.80&pitch=-6.30&fov=90
// Fit the wall and the shorter cottage boundary between the returns of
// w158280924 and w158286345 and the mapped paths. Heights, gate details,
// materials and planting within these two gardens are estimates.
const brick = 'brick:#a36d52'
const coping = 'brick:#794b3c'
const stone = 'stone:#c6b89e'

// Level courses under a single raking coping. Follow the ground at each
// pier so the sloping run meets the low wall and the step under the house.
function risingWall(k: Kit) {
  const [a, b] = slope
  const w = length(a, b)
  const left = k.ground(...a) + 0.94
  const right = k.ground(...b) + 1.87
  const base = Math.min(left - 0.94, right - 1.87) - 0.22
  absolute(k, () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.groundWall([0, left, 0.13], [0, base, 0.13], [w, base, 0.13], [w, right, 0.13], brick)
      k.groundWall([w, right, -0.13], [w, base, -0.13], [0, base, -0.13], [0, left, -0.13], brick)
      const rise = right - left
      k.box(
        w / 2,
        (left + right) / 2 + 0.026,
        0,
        Math.hypot(w, rise),
        0.067,
        0.32,
        coping,
        0,
        0,
        Math.atan2(rise, w)
      )
    })
  )
}

function pier(k: Kit, point: Vec2, size: number, height: number, tint: string) {
  terrain(k, () =>
    k.at(point[0], 0, point[1], yaw, () => {
      k.box(0, height / 2 - 0.13, 0, size, height + 0.1, size, tint)
      k.box(0, height - 0.04, 0, size + 0.06, 0.08, size + 0.06, stone)
    })
  )
}

export default {
  *paint(k) {
    gardenWall(k, corner, 0.94, brick, coping, 0.25)
    gardenWall(k, low, 0.94, brick, coping, 0.26)
    risingWall(k)
    gardenWall(k, high, 2.04, brick, coping, 0.26)
    for (const [point, height] of piers) pier(k, point, 0.34, height, brick)
    lampColumn(k, ...lamp, yaw, 5.7)
    yield

    gardenWall(k, cottage, 0.49, 'gault:#ad9874', stone)
    for (const [line, height] of planting) {
      hedge(k, line, height, 0.48, '#506b3d')
      yield
    }

    // Fold the iron gates back beside the path at 102 and the cottage drive.
    const paint = 'metal:#37433f'
    for (const {
      pier: [a, b],
      leaf: [start, end],
    } of gates) {
      pier(k, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 0.3, 1.22, 'gault:#ab9572')
      const w = length(start, end)
      terrain(k, () =>
        k.at(start[0], 0, start[1], yaw, () => {
          for (const h of [0.19, 0.92]) k.box(w / 2, h, 0, w, 0.045, 0.05, paint)
          for (let i = 0; i < 10; i++) k.box(((i + 0.5) * w) / 10, 0.56, 0, 0.024, 0.96, 0.024, paint)
        })
      )
      yield
    }
  },
} satisfies Place
