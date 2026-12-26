import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  boards,
  both,
  brickWall,
  gault,
  hipped,
  light,
  pipe,
  plinth,
  redBrick,
  redDark,
  slates,
  sooty,
} from '../regional/emmanuelRoadSouth'
import { panelledDoor, pots, shaft } from '../regional/jesusLaneHouses'
import { pave } from '../regional/placeParts'
import { frameOf } from '../regional/solidSpans'
import { passage, passageHigh } from '../regional/unitarianPlan'
import { slope } from '../regional/wesleyCourt'
import { elevation, masonry, opening, panel, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 3 Emmanuel Road, mid 19th century, listed grade II (NHLE 1331856). Two
// storeys of grey gault between giant pilasters, behind a parapet.
// Straight view, 17 February 2009: https://www.geograph.org.uk/photo/1257709
// North flank, stack and the yard door, 22 February 2008: https://www.geograph.org.uk/photo/711205
// South return, 26 June 2021: https://www.geograph.org.uk/photo/7176442
// The front door was bright blue in 2008 and 2009. Views of 26 October 2013
// (https://www.geograph.org.uk/photo/3815284) and 2021 show it dark green.
//
// The mapped front runs on to No. 2 as well. In the photographs and in the
// airborne survey the house takes the first 9.9 m, then comes the red wall of a
// small yard. The link beyond it belongs to No. 2 and is drawn with that house.
export const houseWidth = 9.9
/** The yard wall ends here and the link of No. 2 begins. */
export const yardEnd = 11.55
const range = 4.63,
  wing = 8.75,
  back = 10.9
const top = 7,
  taenia = 6.05
const green = '#1d3a35',
  yardGreen = '#2f6240',
  cased = '#e9e8e2'

/** Map position from metres along the front and metres behind it. */
export function numberThree(points: Vec2[]) {
  const at = frameOf(points[4], points[5]),
    half = Math.hypot(points[5][0] - points[4][0], points[5][1] - points[4][1]) / 2
  return (u: number, d: number) => at(u - half, -d)
}

/** Brick entablature: a double band, a plain frieze, a row of dentils and the coping. */
function crown(k: Kit, w: number, l: number, r: number) {
  const band = (low: number, high: number, out: number, tint: string) =>
    k.box(
      ((r - l) * out) / 2,
      (low + high) / 2,
      (out - 0.1) / 2,
      w + (l + r) * out,
      high - low,
      out + 0.1,
      tint
    )
  band(taenia - 0.06, taenia, 0.12, sooty)
  band(taenia, taenia + 0.05, 0.15, gault)
  band(6.58, 6.68, 0.17, sooty)
  band(6.68, 6.94, 0.1, gault)
  band(6.94, top, 0.17, '#5d5a52')
  // Deep shadow between the dentils.
  band(6.34, 6.58, 0.012, '#46423a')
  const n = Math.round((w + 0.1) / 0.165)
  for (let i = 0; i < n; i++)
    k.box((i + 0.5) * ((w + 0.1) / n) - (w + 0.1) / 2, 6.46, 0.06, 0.085, 0.24, 0.12, gault)
  band(6.3, 6.35, 0.06, sooty)
}

function doorcase(k: Kit, x: number, step: number) {
  const w = 0.84,
    head = 2.47
  panelledDoor(k, x, step, w, head - step, -0.13, green, [
    [0.06, 0.31],
    [0.37, 0.73],
    [0.78, 0.95],
  ])
  // Plain light over the door.
  panel(k, x, 2.62, -0.1, w, 0.27, 'glass:#2a3034')
  k.box(x, 2.48, -0.08, w, 0.05, 0.08, cased)
  for (const s of both) {
    const u = x + s * 0.57
    k.box(u, (step + 2.8) / 2, 0.05, 0.3, 2.8 - step, 0.14, cased)
    k.box(u, step + 0.13, 0.08, 0.34, 0.26, 0.18, cased)
    k.box(u, 2.63, 0.08, 0.33, 0.3, 0.16, cased)
    k.box(u, 2.63, 0.165, 0.18, 0.16, 0.012, '#c9c8c1')
    // Flutes, as shadow lines between the fillets.
    for (let i = -2; i <= 2; i++) k.box(u + i * 0.05, 1.42, 0.122, 0.017, 1.96, 0.006, '#aaa9a2')
  }
  k.box(x, 2.85, 0.1, 1.56, 0.1, 0.3, cased)
  k.box(x, 2.92, 0.14, 1.78, 0.05, 0.4, cased)
  const rise = 0.6,
    half = 0.93,
    t = Math.atan2(rise, half)
  k.tri([x - half, 2.94, 0.1], [x + half, 2.94, 0.1], [x, 2.94 + rise, 0.1], '#d8d7d0')
  for (const s of both) {
    const l = Math.hypot(rise, half) + 0.06
    k.box(x + (s * half) / 2, 2.98 + rise / 2, 0.13, l, 0.09, 0.4, cased, 0, 0, -s * t)
    k.box(
      x + s * (half / 2 + 0.015),
      3.045 + rise / 2,
      0.15,
      l + 0.04,
      0.03,
      0.46,
      'metal:#7d8285',
      0,
      0,
      -s * t
    )
    // Four small blocks over each pilaster.
    for (let i = 0; i < 4; i++) k.box(x + s * 0.57 + (i - 1.5) * 0.08, 2.79, 0.17, 0.045, 0.05, 0.05, cased)
  }
  k.box(x, step / 2 - 0.05, 0.12, 1.5, step + 0.1, 0.46, 'stone:#a49c8d')
}

function front(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const at = (u: number) => u - w / 2
  const step = grade(at(5.23)) + 0.13
  const lights = [
    ...[2.36, 7.88].flatMap((u) => [
      light(at(u), 1.02, 0.92, 2.82, { ledge: '#e8e6df' }),
      light(at(u), 1.02, 3.76, 5.62, { ledge: '#e8e6df' }),
    ]),
    light(at(5.23), 0.74, 3.76, 5.62, { columns: 2, ledge: '#e8e6df' }),
  ]
  brickWall(k, w, base, top, lights, { doors: [opening(at(5.23), 0.84, step, 2.76, 0.16)] })
  // Four courses of dark brick run along the foot, over the pilasters as well.
  plinth(k, w, base, 0.34, [[at(4.5), at(5.96)]])
  const pilaster = (u: number, wide: number, high: number) => {
    k.box(at(u), (0.34 + high) / 2, 0.02, wide, high - 0.34, 0.2, gault)
    k.box(at(u), (base + 0.34) / 2, 0.03, wide + 0.02, 0.34 - base, 0.2, sooty)
  }
  // Wide end pilasters carry the band. The two inner ones have stone caps.
  for (const [a, b] of [
    [0, 0.83],
    [9.22, 9.9],
  ])
    pilaster((a + b) / 2, b - a, taenia)
  for (const u of [4.23, 6.23]) {
    pilaster(u, 0.52, 5.7)
    for (const [y, high, wide] of [
      [5.7, 0.05, 0.6],
      [5.77, 0.1, 0.56],
      [5.86, 0.08, 0.66],
      [5.94, 0.08, 0.74],
    ])
      k.box(at(u), y, 0.05, wide, high, 0.26 + (wide - 0.52) / 2, 'stone:#f0e7d0')
  }
  crown(k, w, 1, 1)
  doorcase(k, at(5.23), step)
}

/** Broad stack on an end wall, with the coping swept up to it on both sides. */
function endStack(k: Kit, x: number, wide: number, high: number, out: number) {
  k.box(x, 3.6, out / 2 - 0.1, wide, 7.6, out + 0.2, gault)
  for (const s of both) {
    const n = 6
    for (let i = 0; i < n; i++) {
      // Quarter curve from the coping up to the foot of the shaft.
      const [a, b] = [i / n, (i + 1) / n],
        y = (t: number) => top + 0.55 * (1 - Math.sqrt(1 - (1 - t) ** 2))
      const [p, q] = [x + s * (wide / 2 + 0.55 * a), x + s * (wide / 2 + 0.55 * b)]
      const mid = (y(a) + y(b)) / 2
      k.box((p + q) / 2, (top - 0.1 + mid) / 2, -0.05, Math.abs(q - p), mid - top + 0.1, 0.32, gault)
      k.box((p + q) / 2, mid + 0.02, -0.04, Math.abs(q - p) + 0.03, 0.05, 0.4, '#5d5a52')
    }
  }
  shaft(k, x, -0.22, wide - 0.12, 0.62, 7.3, high, gault)
}

const model: BuildingDetail = {
  id: 'w171463867',
  name: '3 Emmanuel Road',
  view: [555, -106, 568.5, -103, 4],
  wall: gault,
  roof: slates,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    const at = numberThree(site.points)
    const wall = (a: Vec2, b: Vec2, paint: Parameters<typeof elevation>[4]) => elevation(k, site, a, b, paint)
    wall(at(0, 0), at(houseWidth, 0), (w, base, grade) => front(k, w, base, grade))
    wall(at(houseWidth, 0), at(houseWidth, range), (w, base) => {
      brickWall(k, w, base, top)
      crown(k, w, 1, 0)
      pipe(k, -w / 2 + 1.5, 2.9, 5.7)
      k.at(0.3, 0, 0, 0, () => shaft(k, 0, -0.35, 1.5, 0.6, 6.6, 7.95, gault))
    })
    wall(at(houseWidth, range), at(0, range), (w, base) => brickWall(k, w, base, 6.5))
    // North flank: the front range with its stack, then the lower rear wing.
    wall(at(0, range), at(0, 0), (w, base) => {
      brickWall(k, w, base, top)
      crown(k, w, 0, 1)
      endStack(k, w / 2 - 2.55, 1.75, 8.75, 0.14)
      pipe(k, w / 2 - 0.62, 5.1, 5.75, 0.1)
      k.rod(w / 2 - 0.62, 5.1, 0.12, w / 2 - 1.95, 2.9, 0.26, 0.042, 'metal:#2c2b29', 8)
      k.rod(w / 2 - 1.95, 2.9, 0.26, w / 2 - 3.9, 0.9, 0.12, 0.042, 'metal:#2c2b29', 8)
      k.cyl(w / 2 - 3.9, 3.1, 0.12, 0.045, 0.045, 5.2, 'metal:#2c2b29', 8)
    })
    const eaves = 5.45
    wall(at(0, back), at(0, range), (w, base) => {
      brickWall(k, w, base, eaves, [
        light(w / 2 - 1.15, 0.92, 3.2, 4.95),
        light(w / 2 - 1.15, 0.92, 0.95, 2.6),
        light(w / 2 - 3.9, 0.92, 3.2, 4.95),
      ])
      k.box(0, eaves - 0.02, 0.09, w, 0.12, 0.2, 'metal:#2c2b29')
    })
    // The back and the yard side are not on any photograph.
    wall(at(wing, back), at(0, back), (w, base) => {
      brickWall(
        k,
        w,
        base,
        eaves,
        [-2.6, 0.2, 2.6].map((x) => light(x, 0.95, 3.2, 4.9)),
        { doors: [opening(0.2, 0.95, 0.08, 2.15, 0.12)] }
      )
      boards(k, 0.2, 0.08, 0.95, 2.07, -0.1, '#3b4a46')
      k.box(0, eaves - 0.02, 0.09, w + 0.2, 0.12, 0.2, 'metal:#2c2b29')
    })
    wall(at(wing, range), at(wing, back), (w, base) => {
      brickWall(k, w, base, eaves, [
        light(-1.4, 0.9, 3.2, 4.9),
        light(1.6, 0.9, 3.2, 4.9),
        light(1.6, 0.9, 0.95, 2.5),
      ])
      k.box(0, eaves - 0.02, 0.09, w, 0.12, 0.2, 'metal:#2c2b29')
    })
    // Front range: a low double pitch behind the parapet.
    const p = (u: number, d: number, y: number): Point => {
      const [x, z] = at(u, d)
      return [x, y, z]
    }
    const w = houseWidth
    slope(k, slates, p(0.05, 0.1, 6.42), p(w - 0.05, 0.1, 6.42), p(w - 0.05, 2.5, 6.86), p(0.05, 2.5, 6.86))
    slope(
      k,
      slates,
      p(w - 0.05, range + 0.12, 6.45),
      p(0.05, range + 0.12, 6.45),
      p(0.05, 2.5, 6.86),
      p(w - 0.05, 2.5, 6.86)
    )
    const [r, s, t, u] = [
      at(wing + 0.12, range - 0.4),
      at(wing + 0.12, back + 0.14),
      at(-0.14, back + 0.14),
      at(-0.14, range - 0.4),
    ]
    // The ridge of the wing dies into the roof of the front range.
    hipped(k, [u, r, s, t], eaves + 0.05, { a: at(4.4, 3), b: at(4.4, back - 3), y: 6.75 }, true)
    // A small stack in the rear wing shows over the parapet.
    const [x, z] = at(6.4, 7.4),
      yaw = Math.atan2(site.points[4][1] - site.points[5][1], site.points[5][0] - site.points[4][0])
    k.at(x, 0, z, yaw, () => {
      shaft(k, 0, 0, 0.8, 0.6, 5.6, 7.9, gault)
      pots(k, [[0, 0]], 7.9, '#cdaa7c', 0.3)
    })
    // Red wall of the yard with its door and a weathered offset.
    wall(at(w, 0), at(yardEnd, 0), (wide, base, grade) => {
      const step = grade(-0.2) + 0.1,
        door = opening(-0.2, 0.86, step, 2.2, 0.16)
      masonry(k, wide, base, 2.94, redBrick, [door], redBrick)
      boards(k, door.x, step, door.w, door.head - step, -0.12, yardGreen)
      for (const q of both) k.box(door.x + q * 0.4, (step + 2.2) / 2, -0.06, 0.07, 2.2 - step, 0.1, cased)
      k.box(door.x, 2.36, 0.012, 1.14, 0.32, 0.03, redDark)
      k.box(door.x, step / 2 - 0.06, 0.02, 1, step + 0.12, 0.34, 'stone:#93877a')
      k.box(0, 2.98, -0.1, wide, 0.08, 0.42, 'stone:#8c8779', 0.12)
      k.box(wide / 2 - 0.23, (base + 0.95) / 2, 0.06, 0.46, 0.95 - base, 0.14, redBrick)
      k.box(wide / 2 - 0.23, 0.98, 0.07, 0.5, 0.08, 0.2, 'stone:#a79a84', 0.3)
    })
    wall(at(yardEnd, range), at(w, range), (wide, base) => {
      masonry(k, wide, base, 2.5, redBrick)
      k.box(0, 2.54, -0.06, wide, 0.08, 0.3, 'stone:#8c8779')
    })
    if (k.scope !== 'building')
      pave(k, [at(w, 0), at(yardEnd, 0), at(yardEnd, range), at(w, range)], -0.03, 'flags:#a39c8f')
    // Boarded gate to the passage beside No. 4, dipping in the middle.
    wall(passage[0], passage[1], (wide, base) => {
      const n = 14,
        dip = (x: number) => passageHigh - 0.16 * (1 - (2 * x) ** 2)
      for (let i = 0; i < n; i++) {
        const [a, b] = [i / n - 0.5, (i + 1) / n - 0.5],
          high = dip((a + b) / 2)
        k.box(
          ((a + b) / 2) * wide,
          (high + base) / 2,
          -0.05,
          wide / n - 0.012,
          high - base,
          0.04,
          i % 3 ? '#6d6253' : '#5f564a'
        )
      }
      for (const y of [0.45, 1.55]) k.box(0, y, -0.09, wide, 0.1, 0.04, '#5a5145')
      for (const q of both) k.box(q * (wide / 2 - 0.05), 1.02, -0.06, 0.12, 2.2, 0.14, '#544b3f')
      k.box(0, 1, -0.02, 0.02, 1.8, 0.02, '#3c352c')
    })
    return true
  },
}
export default model
