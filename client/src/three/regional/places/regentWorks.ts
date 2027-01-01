import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { plate } from '../bodleyMasonry'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { alongParts, pave } from '../placeParts'
import { at, boxes, cabin, face, hoarding, planterYaw } from './plans/regentWorks'

// 19–35 Regent Street, Cambridge News, 25 October 2026. Draw the exposed
// gable, boards, canteen and Parker’s Tavern planters seen from the drive.
// Keep Regent Terrace open. The photograph includes temporary road
// closures, so the side of the compound and the cabin are set back.
const ink = 'metal:#25292e'
const blue = '#4f67be'
const trim = '#364ea6'
const white = '#eceade'
const gold = '#ffca2f'

/** The exposed north end of 37–39. Follow the existing regentTerrace
 * roof and its street datum without changing the shop or display. */
function gable(k: Kit) {
  const level = (k.ground(547.4, 284.2) + k.ground(562, 310.9)) / 2
  rigid(k, level, () =>
    k.at(547.4, 0, 284.2, -Math.atan2(26.7, 14.6) - Math.PI / 2, () => {
      // The party wall was left in darker brick on the previous model.
      plate(
        k,
        [
          [-8.91, -0.15],
          [0.02, -0.15],
          [0.02, 11.22],
          [-2.54, 13.16],
          [-6.46, 13.16],
          [-8.91, 11.27],
        ],
        [],
        0.038,
        coat('gault:#c19a70')
      )
      // A dark infill follows the line of a lower pitched roof. Its
      // joints can be counted in the side view over the site hoardings.
      k.at(-3.58, 0, 0.059, 0, () => {
        const half = 2.69,
          top = 10.83,
          rise = 1.29
        plate(
          k,
          [
            [-half, 0.2],
            [half, 0.2],
            [half, top],
            [0, top + rise],
            [-half, top],
          ],
          [],
          0,
          coat('felt:#676872')
        )
        const rail = '#96989b'
        for (let i = -3; i <= 3; i++) {
          const x = (i * half) / 3,
            h = top + rise * (1 - Math.abs(i) / 3)
          k.box(x, (h + 0.2) / 2, 0.017, 0.03, h - 0.2, 0.024, rail)
        }
        for (let i = 0; i <= 14; i++) {
          const y = top - (13 - i) * 0.79,
            w = half * (i > 13 ? 1 - 0.79 / rise : 1)
          k.box(0, y, 0.02, 2 * w, 0.03, 0.026, rail)
          for (let j = -2; j <= 2; j++)
            if (Math.abs((j * half) / 3) < w)
              k.box((j * half) / 3, y, 0.038, 0.091, 0.073, 0.026, 'metal:#8a8a88')
        }
        for (const s of [-1, 1]) k.rod(0, top + rise, 0.016, s * half, top, 0.016, 0.024, rail, 5)
      })
    })
  )
}

// A double row of site cabins with the steel stair, landing and rails.
// Clearance to both paths sets the usable width of the upper room.
function canteen(k: Kit) {
  const [x, z] = cabin
  const sky = '#288ccc',
    dark = '#2473ae'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, face, () => {
      for (const floor of [0, 2.78]) {
        k.box(0, floor + 1.332, -0.43, 4.82, 2.807, 2.29, sky)
        for (const y of [floor + 0.039, floor + 2.708]) k.box(0, y, -0.43, 4.875, 0.122, 2.328, dark)
        for (let i = -13; i <= 13; i++) k.box(0.174 * i, floor + 1.38, 0.716, 0.024, 2.507, 0.027, '#3894cb')
        for (const s of [-1, 1]) {
          k.box(s * 2.382, floor + 1.382, 0.72, 0.088, 2.631, 0.076, dark)
          for (let i = 0; i < 12; i++)
            k.box(s * 2.414, floor + 1.39, 0.572 - 0.179 * i, 0.033, 2.547, 0.038, dark)
        }
      }
      for (const s of [-1, 1]) {
        const u = s * 1.779
        k.box(u, 4.562, 0.761, 0.817, 1.079, 0.073, white)
        k.box(u, 4.503, 0.806, 0.695, 0.84, 0.037, 'glass:#505356')
        const y = s > 0 ? 4.696 : 4.835
        for (let h = y; h < 5.045; h += 0.068) k.box(u, h, 0.841, 0.704, 0.062, 0.033, 'metal:#d8dad5')
      }
      k.box(0, 3.965, 0.772, 0.966, 2.147, 0.085, dark)
      k.box(0, 3.965, 0.826, 0.847, 2.079, 0.06, sky)
      k.box(-0.33, 3.989, 0.867, 0.126, 0.041, 0.053, 'metal:#d6d4c8')
      k.sign(0, 4.466, 0.868, 0.568, 0.242, 'SITE CANTEEN', white, '#34383f')
      k.box(-0.09, 2.807, 1.115, 1.038, 0.107, 0.781, ink)
      for (const u of [-0.58, 0.403]) {
        k.box(u, 3.36, 1.48, 0.036, 1.134, 0.04, ink)
        k.box(u, 1.33, 1.466, 0.06, 2.78, 0.068, ink)
      }
      for (const y of [3.15, 3.55, 3.93]) {
        k.box(-0.09, y, 1.48, 1, 0.029, 0.038, ink)
        k.box(-0.58, y, 1.145, 0.039, 0.033, 0.719, ink)
        k.rod(0.42, y, 1.48, 2.407, y - 2.75, 1.48, 0.021, ink, 5)
      }
      for (let i = 0; i < 14; i++)
        k.box(0.5 + i * 0.141, 2.66 - i * 0.193, 1.15, 0.157, 0.045, 0.73, 'metal:#4b5055')
      for (const h of [0.79, 1.49]) k.rod(0.403, 2.76, h, 2.405, 0.012, h, 0.049, ink, 5)
      for (const i of [0, 1, 2, 3]) k.box(0.914 + i * 0.484, 2.594 - i * 0.67, 1.48, 0.035, 1.12, 0.039, ink)
    })
  )
}

function lamp(k: Kit) {
  k.box(0, 2.175, 0.049, 0.24, 0.107, 0.047, ink)
  k.box(0, 2.175, 0.084, 0.219, 0.079, 0.047, '#b7d4bd')
}

/** Public notices go on the return and along the road. The small
 * photographs and drawings on their boards are represented in relief. */
function notice(k: Kit, w: number, safety: boolean) {
  const wide = Math.min(w * 0.912, 1.75)
  k.box(0, 1.527, 0.051, wide, 1.044, 0.023, white)
  if (safety) {
    k.box(0, 1.927, 0.074, wide * 0.92, 0.164, 0.024, 'painted:#ac3632')
    for (let i = -1; i <= 1; i++) {
      const x = wide * i * 0.302
      k.cyl(x, 1.548, 0.075, 0.109, 0.109, 0.03, i ? '#236795' : '#e4b237', i ? 9 : 3, Math.PI / 2)
      for (const y of [1.335, 1.258]) k.box(x, y, 0.081, wide * 0.216, 0.033, 0.023, '#8a8e8e')
    }
  } else {
    k.box(0, 1.505, 0.067, wide * 0.88, 0.749, 0.012, '#c6c7c2')
    for (let i = 0; i < 4; i++) {
      const h = 0.362 + (i % 3) * 0.115
      k.box(
        (i - 1.5) * wide * 0.181,
        1.154 + h / 2,
        0.079,
        wide * 0.172,
        h,
        0.018,
        i % 2 ? '#a0968b' : '#948673'
      )
    }
    k.box(0, 1.985, 0.071, wide * 0.723, 0.04, 0.014, '#71787c')
  }
}

function lettering(k: Kit, large: boolean) {
  const style = { font: 'Georgia,serif', height: 0.75, weight: 500, tracking: 0.047 }
  const tone = '#382719'
  const width = large ? 0.352 : 0.62
  k.sign(
    0,
    large ? 0.125 : 0.094,
    0.016,
    width,
    large ? 0.063 : 0.112,
    'PARKER’S',
    'transparent',
    tone,
    0,
    style
  )
  k.sign(
    0,
    large ? -0.148 : -0.013,
    0.016,
    width,
    large ? 0.051 : 0.083,
    'TAVERN  1834',
    'transparent',
    tone,
    0,
    style
  )
  if (!large) k.sign(0, -0.121, 0.016, 0.489, 0.052, 'RESTAURANT & BAR', 'transparent', tone, 0, style)
}

function planter(k: Kit, i: number) {
  const [x, z] = boxes[i]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, planterYaw, () => {
      k.box(0, 0.333, 0, 0.684, 0.479, 0.395, gold)
      k.box(0, 0.581, 0, 0.727, 0.032, 0.432, gold)
      k.box(0, 0.6, 0, 0.626, 0.014, 0.327, '#352b20')
      for (const a of [-1, 1])
        for (const b of [-1, 1]) k.box(a * 0.334, 0.274, b * 0.188, 0.049, 0.591, 0.047, gold)
      if (i !== 2) k.at(0, 0.323, 0.19, 0, () => lettering(k, false))
      else for (let j = 0; j < 4; j++) k.box(0, 0.191 + j * 0.094, 0.198, 0.62, 0.011, 0.014, '#b27919')
      for (const s of [-1, 1]) {
        for (let j = 0; j < 4; j++) k.box(s * 0.344, 0.191 + j * 0.094, 0, 0.017, 0.011, 0.325, '#b27919')
        k.box(s * 0.139, 0.667, 0, 0.031, 0.2, 0.036, '#574938')
        leafyShrub(
          k,
          [s * 0.146, 0.62, 0],
          0.67,
          0.746 + 0.084 * Math.sin(i * 1.52 + s),
          foliage(i % 3 ? '#859547' : '#749841'),
          { cards: 49, size: 0.204, seed: i * 17 + s + 4 }
        )
      }
    })
  )
}

/** Project from the hotel return above the clear apron. */
function tavern(k: Kit) {
  const [x, z] = at(-54.91, 10.06)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, face, () => {
      k.box(0.654, 3.75, 0, 1.605, 0.042, 0.044, ink)
      k.box(-0.027, 3.746, 0, 0.21, 0.275, 0.126, ink)
      k.rod(0.12, 3.736, 0.004, 0.365, 3.947, 0.004, 0.018, ink, 5)
      k.rod(0.365, 3.947, 0.004, 0.603, 3.736, 0.004, 0.018, ink, 5)
      for (const a of [0.736, 1.084]) k.box(a, 3.524, 0, 0.016, 0.432, 0.019, ink)
      k.box(0.91, 3.081, 0, 0.391, 0.489, 0.058, gold)
      k.cyl(0.91, 3.261, 0, 0.181, 0.181, 0.049, gold, 16, Math.PI / 2)
      for (const y of [2.838, 3.321]) k.box(0.91, y, 0, 0.439, 0.021, 0.087, gold)
      for (const a of [0.718, 1.102]) k.box(a, 3.077, 0, 0.018, 0.515, 0.073, gold)
      for (const s of [-1, 1]) k.at(0.91, 3.077, s * 0.022, s === 1 ? 0 : Math.PI, () => lettering(k, true))
    })
  )
}

export default {
  *paint(k) {
    pave(k, hoarding, -0.013, 'aggregate:#a29586')
    let serial = 0
    yield* alongParts(k, hoarding, 1.22, (size) => {
      k.box(0, 1.156, 0, size + 0.014, 2.487, 0.054, serial % 3 === 1 ? '#5369b8' : blue)
      k.box(-size / 2, 1.192, 0, 0.028, 2.396, 0.081, trim)
      k.box(0, 2.377, 0, size + 0.016, 0.131, 0.103, trim)
      k.box(0, 0.037, 0, size + 0.016, 0.159, 0.092, trim)
      if (serial % 3 === 0 || (serial >= 36 && serial < 42)) lamp(k)
      if ((serial >= 35 && serial < 41) || (serial >= 42 && serial % 9 === 0)) notice(k, size, serial % 3 === 0)
      serial++
    })
    gable(k)
    yield
    canteen(k)
    yield
    tavern(k)
    for (let i = 0; i < boxes.length; i++) {
      planter(k, i)
      yield
    }
  },
} satisfies Place
