import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { casement, frame } from '../orchardAsterParts'
import { pipe } from '../orchardFacades'
import { balcony, barge, foyer, house, mullions, roofPlane } from '../orchardFoxgloveParts'
import type { Place } from '../placePainters'
import { lampColumn, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { bike, east, garden, grit, lamp, origin, plate, small, west, yaw } from './plans/orchardFoxgloveCorner'

const buff = coat('gault:#d6b58c')
const peach = coat('render:#e4a37b')
const h = 8.83
function mainRoof(k: Kit, right: boolean) {
  const z = -3.161,
    H = 11.563,
    t = h - 0.173
  const middle: P3 = [13.864, H, z]
  const seam: P3 = [13.864, t, 0.632],
    back: P3 = [13.864, t, -6.946]
  if (right) {
    const fork: P3 = [20.125, H, z],
      end: P3 = [20.125, 12.358, -8.128]
    const a: P3 = [24.219, t, 0.632],
      b: P3 = [24.219, t, -12.174],
      c: P3 = [15.998, t, -12.174],
      d: P3 = [15.998, t, -6.946]
    roofPlane(k, [seam, a, fork, middle])
    roofPlane(k, [middle, fork, d, back])
    roofPlane(k, [a, b, end, fork])
    roofPlane(k, [d, c, end, fork])
    roofPlane(k, [c, b, end])
  } else {
    const fork: P3 = [0.985, H, z],
      end: P3 = [-1.403, 11.436, -11.77]
    // End the two eaves separately behind the diagonal stair gable.
    const front: P3 = [0.277, t, 0.632],
      side: P3 = [-3.137, t, -1.439],
      b: P3 = [-6.74, t, -15.108],
      c: P3 = [2.613, t, -16.895],
      d: P3 = [5.836, t, -6.946]
    roofPlane(k, [seam, front, fork, middle])
    roofPlane(k, [middle, fork, d, back])
    roofPlane(k, [side, b, end, fork])
    roofPlane(k, [d, c, end, fork])
    roofPlane(k, [c, b, end])
  }
}

// Brick stair with tall corner casements. The verge projects beyond
// the two neighbouring roof planes on both sides of the entrance.
function gable(k: Kit, w: number) {
  const l = -w / 2,
    r = w / 2,
    y = 11.402
  const tip: P3 = [0, y + 0.19, 1.281],
    back: P3 = [0, y + 0.19, -4.831]
  sheet(
    k,
    [
      [l, h, 0],
      [r, h, 0],
      [0, y, 0],
    ],
    buff.tint
  )
  for (const s of [-1, 1]) {
    const x = s * (r + 0.354),
      corner: P3 = [x, h - 0.14, 1.281]
    roofPlane(k, [tip, corner, [x, h - 0.14, -0.716], back], true)
    barge(k, tip, corner)
    for (const level of [3.931, 6.818]) {
      mullions(k, s * (r - 0.756), level, 1.218, 1.819)
      k.at(s * r, 0, -0.376, (s * Math.PI) / 2, () => mullions(k, 0, level, 0.628, 1.812, 1))
    }
  }
}

// The peach band continues across the property break. Count from
// the left pier to keep the two balcony stacks and stair lights aligned.
function flats(k: Kit, x: number, windows: number[], bath: number, narrow?: number) {
  for (const [level, y] of [1.498, 4.378, 7.379].entries()) {
    casement(k, x, y - 0.222, 2.037, 2.12, 3, 'none')
    if (level) balcony(k, x, y - 1.352, 2.638)
    for (const u of windows) mullions(k, u, y, 1.071, level === 0 ? 1.172 : 1.417)
    if (narrow !== undefined) mullions(k, narrow, y, 0.759, 1.391)
    casement(k, bath, y + 0.163, 0.588, 0.62, 1, 'none')
  }
  for (const s of [-1, 1]) k.box(x + s * 1.319, 2.94, 1.087, 0.051, 6.071, 0.056, frame)
}
function wing(k: Kit, site: Feature) {
  const right = site.id === 'w262206605',
    ring = right ? east : west
  k.at(origin[0], 0, origin[1], yaw, () => mainRoof(k, right))
  if (right) house(k, site, small, 'matte:#744a37')
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      const l = -w / 2,
        r = w / 2
      if (i === (right ? 6 : 5)) return
      panel(k, l, r, base, h, 0, buff)
      if (!right && i === 0) {
        gable(k, w)
        return
      }
      k.box(0, h - 0.174, 0.119, w, 0.158, 0.368, 'enamel:#dad8cd')
      k.box(0, h - 0.073, 0.262, w, 0.074, 0.153, frame)
      if (!right && (i === 2 || i === 10)) {
        if (i === 2) panel(k, l, r, 2.456, h, 0.028, peach)
        foyer(k, w, i === 10, 1.168)
        for (const y of [4.108, 7.037]) mullions(k, 0, y, 1.093, 1.754)
        return
      }
      if (!right && (i === 1 || i === 3 || i === 11)) return
      if (!right && i === 4) {
        panel(k, l + 2.748, r, 2.673, h - 0.144, 0.019, peach)
        flats(k, l + 9.122, [l + 3.719, l + 5.735], l + 1.619)
        pipe(k, l + 0.624, h)
        return
      }
      if (right && i === 0) {
        panel(k, l, r - 3.428, 2.673, h - 0.144, 0.019, peach)
        flats(k, r - 1.811, [l + 1.702], l + 3.661, l + 5.33)
        pipe(k, r - 0.135, h)
        return
      }
      if (!right && i === 9) {
        panel(k, l + 1.17, r - 1.976, 2.673, h - 0.142, 0.019, peach)
        flats(k, l + 1.853, [l + 4.951, l + 6.728], r - 1.525)
        pipe(k, r - 0.357, h)
        return
      }
      if (right && (i === 2 || i === 3)) return
      if (w < 3.1) return
      const count = Math.max(1, Math.floor(w / 2.526))
      for (let j = 0; j < count; j++)
        for (const y of [1.355, 4.311, 7.291])
          mullions(k, w * ((j + 0.5) / count - 0.5), y, j % 2 ? 0.876 : 1.198)
      pipe(k, r - 0.201, h)
    },
    ring
  )
}
export default {
  homes: { w262206603: wing, w262206605: wing },
  *paint(k) {
    yield* paintYard(k, garden)
    lampColumn(k, ...lamp, yaw, 7.043, 'metal:#45454a')
    onGround(k, bike, yaw, () => {
      k.box(0, 1.176, 0, 0.069, 2.418, 0.071, 'metal:#8d8982')
      k.cyl(0, 2.344, 0, 0.232, 0.232, 0.061, 'enamel:#2d6394', 10, Math.PI / 2)
    })
    onGround(k, plate, yaw, () => {
      for (const s of [-1, 1]) k.box(s * 0.614, 0.312, 0, 0.063, 0.91, 0.071, frame)
      k.box(0, 0.679, 0, 1.27, 0.191, 0.062, frame)
      k.box(0, 0.676, 0.031, 1.121, 0.123, 0.043, '#e6e1ce')
    })
    onGround(k, grit, yaw - 0.544, () => {
      k.box(0, 0.247, 0, 0.729, 0.51, 0.542, 'enamel:#cda465')
      k.box(0, 0.526, 0, 0.786, 0.085, 0.6, 'enamel:#dfbd7e', 0.094)
    })
  },
} satisfies Place
