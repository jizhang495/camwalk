import type { Feature, Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import {
  archBand,
  cheek,
  chimney,
  hipped,
  level,
  on,
  pane,
  pierced,
  sash,
  shelf,
  type Hole,
} from '../groveParts'
import type { Place } from '../placePainters'
import { alongParts, pave, sheet, shrub, walls, type P3 } from '../placeParts'
import { benches, garden, rail, yard } from './plans/castleRoadside'

// No. 102 and the west stair of Titan House seen from the staggered crossing.
// https://www.geograph.org.uk/photo/6674874 (24 September 2019)
// https://www.cambridge2000.com/cambridge2000/html/0004/P4070643.html
// https://teeslaw.com/offices/cambridge/ (undated photograph of the full front)
// The old stair on the other side of the house was lost in the Babbage rebuild.
const gault = 'stock:#eee8c5:#ac9b78:0.65',
  ink = '#24272c',
  blue = 'enamel:#304c70'

function allways(k: Kit, site: Feature) {
  const p = site.points
  on(k, p[7], p[0], (w) => {
    const l = 1.7,
      eaves = 5.27
    // The grey boarded door is in the low wall of a side passage.
    const gate = { x: 0.84, w: 0.99, y: -0.13, h: 2.05, rise: 0.105, back: '#817e75' }
    pierced(k, [0, l], [-0.45, 2.93], gault, [gate])
    archBand(k, gate, 0.18, 'stock:#e0d8b0')
    for (let i = 0; i < 7; i++)
      pane(k, 0.365 + i * 0.135, 0.49 + i * 0.135, -0.12, 1.92, -0.092, i % 2 ? '#8f8e89' : '#a39889')
    k.box(1.17, 1.07, -0.06, 0.11, 0.042, 0.05, ink)
    k.box(l / 2, 2.91, -0.25, l, 0.11, 0.58, 'stock:#c7b589')

    const door = { x: 6.06, w: 0.91, y: 0.06, h: 2.35, deep: 0.17, back: 'enamel:#284574' }
    // The opening over the door is blind. A single meeting rail divides each sash.
    const lights = [3.66, 8.46, 12.36].flatMap((x) =>
      [0.74, 3.32].map((y) => ({ x, y, w: 0.99, h: 1.65, deep: 0.13 }))
    )
    pierced(k, [l, w], [-0.45, eaves], gault, [
      ...lights,
      door,
      { ...door, y: 3.32, h: 1.65, deep: 0.105, back: gault },
    ])
    for (const { x, y, w, h, deep } of lights) {
      sash(k, x, y, w, h, -deep, {
        cols: 1,
        rows: 2,
        fine: true,
        paint: blue,
        frame: 0.057,
        glass: y > 3 ? 'glass:#323d47' : 'glass:#515f6a',
      })
      k.box(x, y - 0.045, 0, w + 0.09, 0.09, 0.24, 'stone:#ac9c83')
      pane(k, x - w / 2 - 0.035, x + w / 2 + 0.035, y + h, y + h + 0.18, 0.009, 'stock:#dbcdad')
    }
    k.box(door.x, 3.28, 0, 1.04, 0.08, 0.22, 'stone:#ac9c83')
    k.cyl(6.13, 4.62, -0.038, 0.145, 0.145, 0.15, '#817d72', 12, Math.PI / 2)
    k.cyl(6.13, 4.62, 0.043, 0.13, 0.13, 0.035, '#e5e3db', 12, Math.PI / 2)
    k.cyl(6.13, 4.62, 0.063, 0.027, 0.027, 0.016, '#958778', 8, Math.PI / 2)
    // The small round dish has a bracket and feed arm beside the blind opening.
    k.box(7.08, 3.3, 0.11, 0.068, 0.21, 0.23, 'metal:#635d52')
    k.cyl(7.08, 3.42, 0.26, 0.227, 0.207, 0.06, 'metal:#74716a', 14, Math.PI / 2 - 0.34, 0.84)
    k.rod(7.08, 3.22, 0.27, 7.28, 3.26, 0.5, 0.026, '#524d46')
    pane(k, 5.67, 6.45, 2.09, 2.35, -0.15, 'glass:#303e50')
    for (const x of [5.855, 6.265])
      for (const [y, h] of [
        [0.54, 0.66],
        [1.32, 0.67],
        [1.87, 0.25],
      ]) {
        k.box(x, y, -0.142, 0.335, h, 0.065, blue)
        pane(k, x - 0.134, x + 0.134, y - h / 2 + 0.034, y + h / 2 - 0.034, -0.104, '#2c4875')
      }
    k.box(6.06, 0.93, -0.09, 0.32, 0.075, 0.06, 'metal:#b98c49')
    k.cyl(6.41, 1.02, -0.096, 0.039, 0.039, 0.112, 'metal:#be9b5b', 8, Math.PI / 2)
    k.box(6.06, -0.02, 0.083, 1.22, 0.25, 0.38, 'stone:#8d867c')
    k.rod(5.21, -0.05, 0.05, 5.21, 3.02, 0.05, 0.031, '#574d42')
    k.rod(5.21, 3.02, 0.05, 7.08, 3.02, 0.05, 0.013, '#574d42')
    k.rod(7.08, 3.02, 0.05, 7.08, 3.31, 0.05, 0.013, '#574d42')
    // The lower side wall returns to the yard, with the roof set back above it.
    const passage: Vec2[] = [
      [0, 0],
      [l, 0],
      [l, -7.6],
      [0, -7.6],
    ]
    level(k, passage, 2.91, '#615e5b')
    cheek(k, 0, -0.45, 2.91, 0, -7.6, 'stock:#cebd9d', -1)
    cheek(k, l, 2.9, eaves, 0, -7.6, gault, -1)
    cheek(k, w, -0.45, eaves, 0, -2.85, gault)
    on(k, [10.72, -7.6], [0, -7.6], (d) => {
      const holes = [2.11, 5.16, 7.65].flatMap((x) => [0.87, 3.45].map((y) => ({ x, y, w: 0.94, h: 1.42 })))
      pierced(k, [0, d - 1.7], [-0.55, eaves], gault, holes)
      pane(k, d - 1.7, d, -0.55, 2.91, 0, gault)
      for (const { x, y, w, h } of holes) sash(k, x, y, w, h, -0.1, { cols: 1, rows: 2, paint: blue })
    })
    cheek(k, 10.72, -0.5, eaves, -6.1, -7.6, gault)
    hipped(k, [l, -7.6, w, 0], [eaves, 6.98], 'slate:#767b83', {
      ends: [4.55, 4.5],
      over: 0.19,
      trim: ink,
      gutter: ink,
    })
    for (const x of [1.97, 10.91]) chimney(k, x, -3.7, [5.18, x < 3 ? 7.4 : 7.09], [0.72, 0.96], gault, 0)
  })
}

// Three arched bays break the top ribbon of glass. The last projects out of the
// wall. A taller barrel with the same blue central stile caps the stair.
const buff = 'stock:#f3cca9:#bd9e7c:0.52',
  course = 'brick:#d59776',
  frame = '#394858',
  lead = 'metal:#727879'
function barrel(k: Kit, x: number, y: number, r: number, deep: number, foot: number, stair = false) {
  const at = (i: number, radius: number, z: number): P3 => [
    x + Math.cos((i * Math.PI) / 12) * radius,
    y + Math.sin((i * Math.PI) / 12) * radius,
    z,
  ]
  const glass = 'glass:#8598a3'
  for (let i = 0; i < 12; i++) {
    k.tri([x, y, 0], at(i, r, 0), at(i + 1, r, 0), glass)
    k.tri([x, y, -deep], at(i + 1, r, -deep), at(i, r, -deep), lead)
    sheet(k, [at(i, r, 0), at(i, r, -deep), at(i + 1, r, -deep), at(i + 1, r, 0)], lead)
    sheet(k, [at(i, r - 0.12, 0.04), at(i, r, 0.04), at(i + 1, r, 0.04), at(i + 1, r - 0.12, 0.04)], frame)
    if (stair)
      for (let v = 1; v < deep; v += 1.18)
        sheet(
          k,
          [
            at(i, r + 0.018, -v),
            at(i, r + 0.018, -v - 0.064),
            at(i + 1, r + 0.018, -v - 0.064),
            at(i + 1, r + 0.018, -v),
          ],
          frame
        )
  }
  const l = x - r,
    t = x + r
  pane(k, l, t, foot, y, 0, glass)
  for (const u of [l, t]) {
    const side = u === l ? -1 : 1
    cheek(k, u, foot, y, 0, -deep, stair ? buff : frame, side)
    k.box(u - side * 0.057, (y + foot) / 2, 0.018, 0.114, y - foot, 0.11, stair ? buff : frame)
  }
  if (stair) {
    for (const v of [foot + 0.06, y - 1.26]) {
      pane(k, l + 0.11, t - 0.11, v, v + 1.22, 0.012, '#46586a')
      for (let i = 1; i < 9; i++) pane(k, l + 0.11, t - 0.11, v + i * 0.14, v + i * 0.14 + 0.028, 0.024, frame)
    }
    on(k, [t, -deep], [l, -deep], (d) => pane(k, 0, d, foot, y, 0, buff))
  } else {
    shelf(k, l, t, foot, 0, -deep, frame, -1)
    pane(k, l, t, foot, 7.27, 0.014, 'glass:#39464e')
    pane(k, l, t, 5.54, 7.27, 0.022, 'glass:#64717b')
    if (x > 15) pane(k, l + 0.12, x - 0.22, 4.97, 5.47, 0.03, '#777064')
  }
  for (const v of [foot + 0.08, ...(stair ? [y - 1.28, y - 2.72] : [5.54, 7.27]), y - 0.045])
    k.box(x, v, 0.033, r * 2, 0.114, 0.105, frame)
  k.box(
    x,
    (foot + y + r) / 2 - 0.05,
    0.073,
    stair ? 0.39 : 0.47,
    y + r - foot - 0.1,
    0.16,
    stair ? '#657c8d' : frame
  )
}

function titanFront(k: Kit, w: number, base: number) {
  const bays = [10.22, 17.87, 25.45],
    top = 8.88
  const holes: Hole[] = [
    ...[3.65, 6.45, 13.8, 21.55, 28.57, 31.08].flatMap((x, i) => [
      { x: x < 4 ? 3.01 : x, y: i === 1 ? 2.55 : 0.69, w: 1.14, h: 1.64 },
      ...(i === 1 ? [] : [{ x, y: i ? 4.29 : 4.13, w: 1.14, h: 1.64 }]),
    ]),
    ...bays.map((x) => ({ x, y: 0.38, w: 2.39, h: 2.2 })),
  ]
  pane(k, 0, 2, base, 5.91, 0, buff)
  pierced(k, [2, w], [base, 7.32], buff, holes)
  for (const { x, y, w, h } of holes) {
    sash(k, x, y, w, h, -0.1, {
      rows: 1,
      cols: 1,
      rail: false,
      paint: frame,
      frame: 0.1,
      glass: y > 2 ? 'glass:#424b50' : 'glass:#343d43',
    })
    if (w > 2) {
      k.box(x, y + h / 2, -0.046, 0.44, h, 0.09, frame)
      pane(k, x - w / 2, x + w / 2, y + 0.5, y + 0.59, 0.018, frame)
    } else if (x > 20) {
      const top = y + h - 0.11
      pane(k, x - 0.47, x + 0.47, top - (x < 30 ? 0.55 : 0.22), top, -0.065, '#7c7769')
    }
    for (const v of [y - 0.17, y + h]) pane(k, x - w / 2, x + w / 2, v, v + 0.17, 0.012, course)
  }
  // The tenant's round wall sign is between the two staggered openings.
  const ring = (i: number, r: number, z = 0.094): P3 => [
    6.06 + r * Math.cos((i * Math.PI) / 14),
    5.36 + r * Math.sin((i * Math.PI) / 14),
    z,
  ]
  for (let i = 0; i < 28; i++) {
    sheet(k, [ring(i, 0.65), ring(i, 0.75), ring(i + 1, 0.75), ring(i + 1, 0.65)], '#e5b23c')
    sheet(k, [ring(i, 0.75), ring(i, 0.75, 0), ring(i + 1, 0.75, 0), ring(i + 1, 0.75)], frame)
  }
  k.sign(6.17, 5.36, 0.084, 0.85, 0.41, 'Tees', 'transparent', ink, 0, {
    font: 'Arial,sans-serif',
    height: 0.95,
    border: false,
  })
  pane(k, 2, w, 7.12, 7.32, 0.015, course)
  pane(k, 2, w, 7.32, top, 0, 'glass:#8595a2')
  for (const y of [7.36, top - 0.04]) pane(k, 2, w, y - 0.05, y + 0.05, 0.029, frame)
  for (const [l, r] of [
    [2, 8.95],
    [11.49, 16.6],
    [19.14, 24.18],
    [26.72, w],
  ]) {
    for (let i = 0; i <= 5; i++) {
      const x = l + 0.08 + ((r - l - 0.16) * i) / 5,
        b = i === 2 || i === 5 ? 0.36 : 0.095
      pane(k, x - b / 2, x + b / 2, 7.32, top, 0.024, frame)
    }
    k.box((l + r) / 2, top + 0.01, 0.34, r - l + 0.15, 0.16, 0.74, frame)
  }
  for (const [i, x] of bays.entries()) {
    const out = i === 2 ? 0.55 : 0.08
    k.at(0, 0, out, 0, () => barrel(k, x, top, 1.31, 4.02, 4.13))
    pane(k, x - 1.29, x + 1.29, 3.93, 4.13, 0.017, course)
  }
  for (const x of [7.83, 12.83, 22.84, 27.52]) {
    k.cyl(x, 4.42, 0.09, 0.061, 0.061, 8.96, frame, 8)
    k.rod(x, 8.67, 0.09, x, 8.85, 0.65, 0.061, frame)
  }
}

function titan(k: Kit, site: Feature) {
  walls(k, site, 8.98, ({ w }, base, i) => {
    const l = -w / 2,
      r = w / 2
    if (i === 11) return k.at(l, 0, 0, 0, () => titanFront(k, w, base))
    if (i >= 7) return pane(k, l, r, base, i === 10 ? 5.91 : 6.05, 0, buff)
    const rear = i === 5,
      cols = rear ? 12 : i === 2 ? 3 : 1
    const holes: Hole[] = []
    for (let j = 0; j < cols; j++) {
      const x = l + (w * (j + 0.5)) / cols
      for (const y of [0.85, 4.19, 7.29]) {
        const entry = rear && j === 6 && y < 1
        holes.push({ x, y: entry ? 0.02 : y, w: entry ? 2.24 : 1.32, h: entry ? 2.52 : 1.58 })
      }
    }
    pierced(k, [l, r], [base, 8.98], buff, holes)
    for (const { x, y, w, h } of holes) {
      sash(k, x, y, w, h, -0.1, { paint: frame, cols: 2, rows: 1, rail: false })
      if (w > 2) {
        k.box(x, h + 0.26, 0.51, w + 0.6, 0.16, 1.04, frame)
        k.box(x, h / 2, 0, 0.04, 0.62, 0.1, 'metal:#b0b5b7')
      }
    }
  })
  on(k, site.points[11], site.points[0], (w) => {
    // The roof plan follows the parapets rather than the projecting stair.
    hipped(k, [2, -13.8, w, 0], [9.05, 11.68], 'slate:#695e51', { ends: [4.1, 4.1], over: 0.02, trim: frame })
    shelf(k, 0, 2, 5.91, 0, -3.26, lead)
    cheek(k, 2, 5.91, 7.32, 0, -3.26, buff, -1)
    cheek(k, 2, 7.32, 9.1, 0, -3.26, 'glass:#667681', -1)
    for (const z of [-0.07, -1.46, -2.89]) k.box(2, 8.16, z, 0.08, 1.73, 0.08, frame)
    k.box(1.68, 8.9, -1.29, 0.72, 0.16, 3.95, frame)
    shelf(k, -2.15, 2.03, 6.05, -3.2, -11.29, lead)
    shelf(k, 0.18, 2.03, 8.98, -11.28, -13.8, lead)
    shelf(k, w - 0.1, 35.01, 8.98, -3.8, -11, lead)
    k.at(0, 0, -3.18, 0, () => barrel(k, 1.18, 12.05, 1.58, 8.1, 6.04, true))
  })
}

// Folding tables leave a line past the clock wing. Keep the chalkboards
// off the public pavement, where their position changes from day to day.
function* pubYard(k: Kit) {
  const at = yard.at
  pave(k, [at(0, 0), at(yard.long, 0), at(yard.long, 1.58), at(0, 1.33)], -0.007, 'flags:#b9aca3')
  for (const [i, u] of benches.entries()) {
    const [x, z] = yard.at(u, 0.56)
    const paint = i ? '#712d4c' : '#206f72'
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yard.yaw(u), () => {
        for (let j = -1; j <= 1; j++) k.box(0, 0.74, j * 0.145, 1.65, 0.048, 0.137, paint)
        for (const s of [-1, 1]) {
          k.box(0, 0.43, s * 0.365, 1.65, 0.049, 0.19, paint)
          k.box(s * 0.57, 0.37, 0, 0.08, 0.075, 0.88, paint)
          for (const t of [-1, 1]) k.box(s * 0.57, 0.345, t * 0.236, 0.073, 0.8, 0.081, paint, -t * 0.53)
        }
      })
    )
    yield
  }
  for (const u of [5.21, 5.9]) {
    const [x, z] = yard.at(u, 0.38)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yard.yaw(u), () => {
        k.box(0, 0.18, 0, 0.65, 0.5, 0.64, 'wood:#6e4c3f')
        k.cyl(0, 1.02, 0, 0.05, 0.36, 1.43, 'foliage:#526537', 9)
      })
    )
  }
}

export default {
  homes: { w141699674: allways, w48630013: titan },
  *paint(k) {
    // The black knee rail belongs to the bed. The crossing's silver pedestrian
    // rails are on the far side of the pavement.
    pave(k, [garden.at(1.64, 0.03), ...rail, garden.at(32.24, 0.03)], -0.01, 'soil:#664b3c')
    yield* alongParts(k, rail, 1.87, (w, _i, last) => {
      const iron = 'enamel:#222831'
      k.box(0, 0.42, 0, w + 0.015, 0.066, 0.061, iron)
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.2, 0, 0.07, 0.48, 0.072, iron)
    })
    for (const x of [
      3.4, 5.85, 8.1, 9.1, 10, 10.94, 12.06, 14.7, 16.2, 19.62, 20.37, 21.3, 22.1, 23.1, 26.8, 29.61, 31.5,
    ]) {
      const large = (x > 8 && x < 12) || (x > 19 && x < 23)
      shrub(
        k,
        ...garden.at(x, 0.98 - x * 0.021),
        large ? 0.98 + 0.16 * Math.cos(x * 2) : 0.49,
        large ? '#45562d' : '#657238'
      )
      yield
    }
    yield* pubYard(k)
  },
} satisfies Place
