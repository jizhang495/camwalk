import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pitched, stack } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { first, yard, yaw } from './plans/fenWright'

// Nos. 12 and 14 share a long gabled roof, just beyond April Cottage.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=19
// https://www.geograph.org.uk/photo/8381249
// The distant views give the colour of the gable and the garden profile.
// Use the 2022 height model for the lower returns. Openings are estimates.
const turn = Math.PI / 2
const brick = 'stock:#b28464:#90684d:0.25'
const roof = 'concreteTile:#766b5c'
const trim = '#ece7dc'
const iron = 'metal:#3a3935'

function bay(k: Kit, l: number, r: number, z: number, d: number, eaves: number, ridge: number) {
  const x = (l + r) / 2,
    w = (r - l) / 2
  k.box(x, (eaves - 0.549) / 2, z - d / 2, w * 2, eaves + 0.549, d, brick)
  k.at(x, 0, z - d / 2, 0, () =>
    pitched(k, { w, d: d / 2, eaves, ridge, wall: brick, finish: roof, trim, verge: 0, over: 0.133 })
  )
}

function fourteen(k: Kit) {
  // The long north wing steps down twice along the garden boundary.
  bay(k, -2.95, 0, -1.128, 5.571, 5.129, 6.245)
  bay(k, -4.458, -2.95, -1.128, 5.31, 2.388, 2.966)
  bay(k, -6.52, -1.139, -6.427, 3.143, 2.352, 3.172)
  k.at(0, 0, -1.128, 0, () => {
    for (const y of [0.924, 3.59]) glazed(k, -1.517, y, 1.541, 1.214, { transom: 0.714 })
    houseDoor(k, -3.702, 0.087, '#504d47', trim, false)
  })
  k.at(-6.52, 0, -6.427, -turn, () => glazed(k, -1.605, 0.906, 1.427, 1.28, { transom: 0.712 }))
  k.at(-3.714, 0, -9.57, Math.PI, () => glazed(k, 0, 0.871, 2.556, 1.426, { lights: 3, transom: 0.693 }))
  stack(k, 5.852, -3.35, 6.105, 7.641, brick, 2)
}

function twelve(k: Kit) {
  bay(k, 12.398, 13.979, -3.061, 3.076, 2.547, 3.082)
  bay(k, 6.231, 9.628, -6.713, 3.784, 2.388, 3.025)
  k.at(7.929, 0, -10.497, Math.PI, () => glazed(k, 0, 0.814, 2.44, 1.26, { lights: 3, transom: 0.685 }))
  k.at(12.398, 0, 0, turn, () => {
    for (const y of [1.22, 3.641]) glazed(k, 1.432, y, 0.941, 1.052, { transom: 0.657 })
    downpipe(k, 0.188, 0.126, 5.171, iron)
  })
}

function home(k: Kit, north: boolean) {
  const l = north ? 0 : 6.231,
    r = north ? 6.231 : 12.398
  const door = north ? 1.214 : 10.946
  const front = north ? 4.097 : 8.263
  bay(k, l, r, 0, 6.729, 5.345, 6.83)
  houseDoor(k, door, 0.139, north ? '#48595c' : '#664335')
  k.box(door, 2.346, 0.301, 1.762, 0.117, 0.782, trim)
  glazed(k, door, 3.557, 1.291, 1.186, { transom: 0.692 })
  for (const y of [0.818, 3.346]) glazed(k, front, y, 2.125, 1.427, { lights: 3, transom: 0.723 })
  downpipe(k, north ? 0.134 : 12.236, 0.11, 5.229, iron)
  k.at((l + r) / 2, 0, -6.729, Math.PI, () => {
    for (const x of [-1.578, 1.578]) glazed(k, x, 3.527, 1.742, 1.263, { lights: 3, transom: 0.736 })
    houseDoor(k, north ? 1.861 : -1.873, 0.14, '#736b59', trim, false)
    if (north) glazed(k, -0.93, 0.804, 2.749, 1.361, { lights: 4, transom: 0.725 })
  })
  if (north) fourteen(k)
  else twelve(k)
}

function half(north: boolean) {
  return (k: Kit) => rigid(k, 2.491, () => k.at(first[0], 0, first[1], yaw, () => home(k, north)))
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: { w211724203: half(true), w607106576: half(false) },
} satisfies Place
