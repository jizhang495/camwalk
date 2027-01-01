import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { terrain, type Kit } from '../../kit'
import {
  entry,
  frontBay,
  frontage,
  ivory,
  lights,
  pipe,
  render,
  roof,
  skylights,
  trim,
} from '../kendalCornerParts'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pave, sheet, stack } from '../placeParts'
import { paintYard } from '../yardParts'
import { at, corner, depth, endBay, fold, frontBays, seam, start, turn, yard, yaw } from './plans/kendalCorner'

const old = 'render:#d0c4a9'
const near = 'render:#e8e1cf'
const slate = 'slate:#766a61'

// Separate crops use the same level so the long gutters and shared ridge
// remain continuous. The most recent return is missing from the height scan.
function row(k: Kit, site: Feature, draw: () => void) {
  k.at(start[0], k.scope === 'building' ? 0 : 2.947 - foundationLevel(site), start[1], yaw, draw)
}

function terrace(k: Kit, l: number, r: number, wall: string) {
  const span = r - l
  k.at(l, 0, 0, 0, () => frontage(k, span, wall))
  k.at(r, 0, -depth, Math.PI, () => {
    frontage(k, span, wall)
    for (const x of [1.567, span - 1.523]) glazed(k, x, 3.559, 1.416, 1.297, { transom: 0.755 })
  })
  roof(k, l, r)
}

// Two low rear additions. Keep the back doors private, as on the street.
function kitchen(k: Kit, l: number, r: number, d: number) {
  const w = r - l
  k.at(r, 0, -depth, Math.PI, () => {
    k.box(w / 2, 1.263, d / 2, w, 2.964, d, near)
    k.box(w / 2, 2.782, d / 2, w + 0.084, 0.115, d + 0.083, slate)
    k.at(0, 0, d, 0, () => {
      houseDoor(k, w - 0.74, 0.11, '#716f62')
      glazed(k, (w - 1.182) / 2, 0.942, Math.min(w - 1.712, 2.12), 1.246, { transom: 0.74 })
    })
  })
}

function older(k: Kit, site: Feature) {
  row(k, site, () => {
    const left = site.id === 'w131105939'
    const l = left ? 0 : 6.65,
      r = left ? 6.65 : 13.31
    const wall = left ? old : near
    terrace(k, l, r, wall)
    const centre = frontBays[left ? 0 : 1]
    frontBay(k, centre, wall)
    lights(k, centre, 3.571, 1.521, 1.321, 2)
    lights(k, l + 1.713, 3.641, 1.287, 1.239, 2)
    houseDoor(k, l + 1.64, 0.129, left ? '#454c47' : '#4f615c')
    k.box(l + 1.64, 2.333, 0.327, 1.414, 0.139, 0.769, ivory)
    k.box(l + 1.64, 2.429, 0.32, 1.503, 0.085, 0.83, slate)
    k.at(r, 0, -depth, Math.PI, () => {
      glazed(k, 1.559, 0.867, 1.706, 1.37, { transom: 0.766 })
      if (left) houseDoor(k, 5.215, 0.108, '#695a51')
    })
    if (left) {
      k.at(0, 0, -depth, -Math.PI / 2, () => {
        frontage(k, depth, wall)
        glazed(k, 3.032, 3.695, 0.757, 1.162, { lights: 1, transom: 0.701 })
        glazed(k, 1.639, 1.245, 0.698, 0.954, { lights: 1 })
        pipe(k, 6.913)
      })
      stack(k, 6.437, -3.88, 7.162, 8.733, 'brick:#826955', 3)
    } else {
      kitchen(k, 6.65, 10.28, 3.59)
      pipe(k, 13.23)
    }
  })
}

function original(k: Kit, site: Feature) {
  row(k, site, () => {
    terrace(k, 13.31, seam, near)
    frontBay(k, frontBays[2], near)
    entry(k, 18.232, false)
    for (const x of [frontBays[2], 18.225]) lights(k, x, 3.568, 1.411, 1.343, 2, true)
    skylights(k, [15.027, 17.016, 18.685])
    // Square capped stack and aerial immediately west of the new roof lights.
    k.box(13.845, 7.888, -3.803, 0.751, 2.085, 0.825, 'brick:#89654e')
    k.box(13.845, 8.941, -3.803, 0.819, 0.096, 0.887, '#56493e')
    k.rod(14.298, 7.686, -3.716, 14.298, 8.995, -3.716, 0.018, trim, 5)
    k.rod(14.298, 8.889, -4.16, 14.298, 8.889, -3.22, 0.016, trim, 5)
    for (const z of [-4.118, -3.919, -3.61, -3.341]) k.rod(14.141, 8.901, z, 14.455, 8.901, z, 0.012, trim, 5)
    k.box(19.368, 0.596, 0.083, 0.453, 0.493, 0.199, '#d4cebd')
    k.box(19.368, 0.597, 0.192, 0.386, 0.421, 0.032, ivory)
    for (const x of [19.28, 19.431]) k.cyl(x, 0.191, 0.11, 0.019, 0.023, 0.398, '#9a9381', 6)
    kitchen(k, 13.31, 19.02, 2.32)
  })
}

function addition(k: Kit, site: Feature) {
  row(k, site, () => {
    k.at(seam, 0, 0, 0, () => frontage(k, corner - seam, render))
    entry(k, 21.209, true)
    lights(k, 20.866, 3.744, 1.238, 1.194, 2)
    glazed(k, 22.486, 1.197, 0.547, 1.072, { lights: 1, transom: 0.631 })
    skylights(k, [20.154, 21.604])
    roof(k, seam, corner)
    // The second bay, one last roof light, and a plain single-light
    // window face the other side of the bend.
    const back = depth * Math.tan(fold / 2)
    k.at(corner, 0, 0, fold, () => {
      frontage(k, 5.66, render)
      frontBay(k, endBay, render, true)
      lights(k, 0.843, 3.721, 1.067, 1.205, 2)
      lights(k, endBay, 3.714, 1.577, 1.232, 3)
      glazed(k, 1.573, 0.992, 0.552, 1.25, { lights: 1 })
      for (const x of [0.195, 0.882]) k.box(x, 2.234, 0.075, 0.096, 0.148, 0.137, '#c9bfaa')
      pipe(k, 4.897)
      skylights(k, [1.326])
      k.at(5.66, 0, 0, Math.PI / 2, () => {
        frontage(k, depth, render)
        glazed(k, 4.325, 3.738, 0.784, 1.017, { lights: 1 })
        pipe(k, depth - 0.229)
      })
      k.at(5.66, 0, -depth, Math.PI, () => {
        frontage(k, 5.66 - back, render)
        for (const y of [0.832, 3.592]) glazed(k, 1.319, y, 1.572, 1.251, { transom: 0.761 })
        houseDoor(k, 3.196, 0.134, '#829197')
      })
    })
    k.at(corner - back, 0, -depth, Math.PI, () => {
      frontage(k, corner - back - seam, render)
      glazed(k, 1.268, 3.584, 0.927, 1.222)
      glazed(k, 1.268, 1.16, 0.992, 1.08)
    })
    // Blue engineering brick edging round the low sloped landing.
    const high = 0.19
    const course = 'herringbone:#aa654b'
    k.box(21.347, 0.043, 0.573, 1.636, 0.291, 1.144, course)
    for (const z of [0.819, 1.154]) {
      sheet(
        k,
        [
          [22.165, high, z],
          [23.848, 0.026, z],
          [23.848, 0.026, z - 0.089],
          [22.165, high, z - 0.089],
        ],
        trim
      )
      k.box(21.347, high, z - 0.045, 1.636, 0.024, 0.09, 'brick:#544e4c')
    }
    k.box(22.974, -0.009, 0.568, 1.645, 0.235, 1.136, course, 0, 0, -0.098)
  })
}

export default {
  homes: { w131105939: older, w430102162: older, w430102629: original, w1546989162: addition },
  *paint(k) {
    yield* paintYard(k, yard)
    terrain(k, () => {
      for (const [l, r] of [
        [19.614, 20.473],
        [17.194, 17.262],
      ]) {
        pave(
          k,
          [at(l, 0), at(Math.min(l + 0.104, r), 0), at(r, 5.97), at(r - 0.098, 5.97)],
          -0.012,
          'brick:#50474a'
        )
      }
      pave(
        k,
        [turn(0.08, 5.049), turn(6.725, 5.049), turn(6.725, 5.163), turn(0.08, 5.163)],
        -0.009,
        'metal:#585455'
      )
    })
  },
} satisfies Place
