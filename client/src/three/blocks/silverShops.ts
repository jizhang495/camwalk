import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { camber } from './laundressMasonry'
import { dormer, mansard } from './silverRoofs'
import { plainSash, sashWindow } from './sashWindow'
import type { Elevation } from './types'

const navy = '#1e3049',
  trim = '#324867',
  black = 'metal:#2c2c30',
  red = '#ab634d'
const stock = 'stock:#ceb99f'
export const terraceShell = { wall: stock, roofRise: 0, roof: 'metal:#807d78' }

export function highSash(k: Kit, x: number, y: number, w = 1.169, height = 2.113, z = 0.073) {
  const head = y + height / 2
  k.box(x, y, z + 0.009, w + 0.147, height + 0.152, 0.055, '#523d35')
  const rear = z < 0.04
  camber(
    k,
    x,
    head + 0.12,
    z + 0.053,
    w + 0.162,
    0.058,
    '#523d35',
    rear ? '#a9957a' : red,
    rear ? '#b6a388' : '#bd785f'
  )
  sashWindow(k, x, y, z + 0.043, w, height, 3)
  k.box(x, y - height / 2 - 0.074, z + 0.073, w + 0.207, 0.122, 0.177, 'stone:#b39d88')
}

function drainPipe(k: Kit, x: number, h: number, grade: number) {
  k.box(x, h - 0.398, 0.167, 0.217, 0.292, 0.213, black)
  k.rod(x, grade, 0.177, x, h - 0.298, 0.177, 0.054, black)
  for (const v of [0.46, 2.66, h - 3.231, h - 0.88]) k.box(x, v, 0.161, 0.178, 0.058, 0.167, black)
}

export function streetWall(k: Kit, f: Elevation, house: number, tint: string, windows: number[]) {
  const { w, h } = f
  mansard(k, f, house)
  // Nos. 16 and 20 have openings through the brick skin.
  if (house === 16) k.box(0, h - 2.035, 0.012, w, 4.07, 0.102, tint)
  else if (house !== 20) k.box(0, h / 2 - 0.175, 0.012, w, h + 0.35, 0.102, tint)
  k.box(0, h - 0.39, 0.074, w, 0.158, 0.171, 'brick:#bb765f')
  k.box(0, h - 0.226, 0.103, w, 0.187, 0.232, tint)
  k.box(0, h - 0.083, 0.133, w, 0.098, 0.322, '#925943')
  k.box(0, h + 0.023, 0.157, w, 0.114, 0.359, 'metal:#513e3a')
  k.rod(-w / 2, h - 0.009, 0.307, w / 2, h - 0.009, 0.307, 0.084, black)
  for (const x of windows) highSash(k, x, h - 2.018)
  if (house !== 16 && house !== 18) drainPipe(k, house === 21 ? -w / 2 + 0.07 : w / 2 - 0.072, h, -0.136)
}

// The display window is set into a panelled stall riser, with an opaque
// blind behind one layer of plate glass. Some houses have vertical slats.
function display(k: Kit, x: number, w: number, bottom: number, top: number, house: number) {
  const sill = bottom + 0.551,
    h = top - sill,
    y = top - h / 2
  k.box(x, bottom + 0.049, 0.099, w, 0.987, 0.091, navy)
  const panels = house === 21 ? 6 : 8
  for (let i = 0; i < panels; i++)
    k.box(
      x + w * ((i + 0.5) / panels - 0.5),
      bottom + 0.267,
      0.151,
      w / panels - 0.052,
      0.366,
      0.036,
      i === 1 ? '#464954' : '#293d54'
    )
  k.box(x, sill, 0.14, w + 0.064, 0.092, 0.191, trim)
  if (house !== 16) k.box(x, y, 0.075, w, h, 0.044, house === 21 ? 'glass:#53606a' : 'glass:#49545a')
  const paint = house === 21 ? '#bdc2be' : navy
  if (house === 16) {
    // Leave the office blinds stacked at the jambs, behind the café glass.
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++)
        k.box(
          x + s * (w / 2 - 0.049 - i * 0.048),
          y + 0.053,
          -0.012,
          0.203,
          h - 0.176,
          0.017,
          '#b2a58e',
          0,
          1.28 * s
        )
  } else if (house === 17) {
    for (let i = 0; i < 13; i++) k.box(x, top - 0.064 - i * 0.094, 0.107, w, 0.089, 0.028, '#bda88e', 0.155)
  } else if (house !== 21) {
    const count = Math.round(w / 0.228)
    for (let i = 0; i < count; i++)
      k.box(
        x + w * ((i + 0.5) / count - 0.5),
        y + 0.053,
        0.106,
        w / count - 0.034,
        h - 0.176,
        0.017,
        i % 3 === 1 ? '#b8ac96' : '#b2a58e',
        0,
        0.102
      )
  }
  if (house !== 21) k.box(x, y, 0.138, w, h - 0.074, 0.009, 'plateGlass:#9eafbb')
  if (house === 19)
    for (const centre of [x - w / 3, x + w / 3]) {
      k.cyl(centre, top - 0.233, 0.152, 0.143, 0.143, 0.024, 'metal:#aca897', 12, Math.PI / 2)
      for (const v of [-0.063, 0, 0.063]) k.box(centre, top - 0.233 + v, 0.169, 0.208, 0.03, 0.025, '#48443c')
    }
  const lights = house === 18 ? 4 : 3
  for (let i = 0; i <= lights; i++) {
    const u = x + w * (i / lights - 0.5)
    k.box(u, y, 0.164, 0.055, h, 0.08, paint)
    if (i < lights) {
      if (house === 21 || i === 1 || house === 19)
        k.box(u + w / (2 * lights), top - 0.477, 0.16, w / lights, 0.048, 0.073, paint)
      if (house === 21) k.box(u + w / (2 * lights), sill + 0.919, 0.163, w / lights, 0.05, 0.076, paint)
    }
  }
}

function pilaster(k: Kit, x: number, w: number, base: number, h: number) {
  k.box(x, (h + base) / 2, 0.099, w, h - base, 0.184, navy)
  k.box(x, base + 0.167, 0.147, w + 0.052, 0.512, 0.17, trim)
  k.box(x, base + 0.449, 0.166, w + 0.072, 0.059, 0.162, navy)
  k.box(x, h - 0.862, 0.154, w + 0.064, 0.116, 0.152, trim)
}

function panelDoor(k: Kit, x: number, grade: number, head: number, w: number, paint: string, label?: string) {
  const raised = label === '18' ? 0.334 : 0.151,
    floor = grade + raised,
    h = 2.23
  k.box(x, (head + grade) / 2, 0.072, w + 0.205, head - grade, 0.052, '#19212d')
  k.box(x, floor + h / 2, 0.112, w, h, 0.067, paint)
  const over = head - floor - h - 0.096
  if (over > 0.109) {
    k.box(x, head - over / 2 - 0.044, 0.104, w, over, 0.043, 'glass:#3c4651')
    for (const side of [-1, 1])
      k.box(x + (side * w) / 6, head - over / 2 - 0.047, 0.14, 0.031, over, 0.059, trim)
  }
  for (const side of [-1, 1]) {
    for (const [level, height] of [
      [0.46, 0.589],
      [1.327, 0.824],
      [1.965, 0.272],
    ]) {
      const u = x + side * w * 0.219
      k.box(u, floor + level, 0.151, w * 0.382, height, 0.021, '#4c4a47')
      k.box(u, floor + level, 0.159, w * 0.344, height - 0.045, 0.031, paint)
    }
  }
  k.box(x, floor + 0.827, 0.175, 0.381, 0.07, 0.049, 'metal:#b69a71')
  k.box(x + w * 0.401, floor + 1.121, 0.171, 0.049, 0.152, 0.079, 'metal:#c2ab7c')
  k.box(x, grade + 0.012, 0.139, w + 0.146, 0.238, 0.212, 'stone:#bcae98')
  k.box(x, grade + raised / 2, 0.111, w + 0.138, raised, 0.149, 'stone:#d4c8b3')
  if (label)
    k.sign(x, floor + 1.752, 0.186, 0.163, 0.113, label, paint, label === '19' ? '#283233' : '#e8d8bb', 0, {
      weight: 600,
    })
}

export function shop(
  k: Kit,
  f: Elevation,
  id: string,
  house: 16 | 17 | 18 | 19 | 21,
  entry: 'left' | 'right' | 'pair'
) {
  const { w, h } = f,
    top = h - 3.28,
    head = top - 0.785
  const grade = (x: number) => streetThreshold(k, id, f, x)
  const side = entry === 'left' ? -1 : 1
  const entryWidth = entry === 'pair' ? 2.979 : 1.824
  const span = w - entryWidth - 0.441
  const divider = side * (w / 2 - entryWidth)
  const waist = grade((-side * entryWidth) / 2)
  if (house === 16) {
    const jamb = entryWidth + 0.221
    k.box((jamb - w) / 2, head / 2 - 0.111, 0.041, jamb, head + 0.221, 0.056, '#192332')
  } else k.box(0, head / 2 - 0.111, 0.053, w, head + 0.221, 0.032, '#192332')
  k.box(0, top - 0.424, 0.1, w, 0.843, 0.15, navy)
  k.box(0, top - 0.41, 0.183, w - 0.159, 0.507, 0.036, house === 21 ? '#aa3937' : '#293e59')
  for (const offset of [0, 0.132, 0.749])
    k.box(0, top - offset, 0.169, w, 0.079, offset ? 0.154 : 0.269, offset ? navy : trim)
  display(k, (-side * entryWidth) / 2, span, waist, head, house)
  for (const x of [-w / 2 + 0.117, divider, w / 2 - 0.117]) pilaster(k, x, 0.247, grade(x) - 0.103, top - 0.055)
  if (entry === 'pair') {
    const centre = w / 2 - entryWidth / 2
    pilaster(k, centre, 0.231, grade(centre) - 0.086, top - 0.049)
    panelDoor(k, centre - 0.741, grade(centre - 0.741), head, 1.049, navy, '21')
    panelDoor(k, centre + 0.679, grade(centre + 0.679), head, 0.968, '#a5332b')
  } else {
    const u = side * (w / 2 - entryWidth / 2 - 0.069)
    panelDoor(k, u, grade(u), head, 1.155, house === 19 ? '#9ca196' : navy, String(house))
    if (house === 18 || house === 19) k.box(u, top - 0.402, 0.217, 1.198, 0.357, 0.048, 'metal:#a79f8e')
  }
  if (house === 19 || house === 16)
    k.cyl(-w * 0.088, top - 0.411, 0.226, 0.118, 0.118, 0.089, '#a63630', 10, Math.PI / 2)
}

function serviceWindow(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.021, w + 0.162, h + 0.116, 0.067, '#655346')
  plainSash(k, x, y, 0.052, w, h)
  k.box(x, y - h / 2 - 0.072, 0.087, w + 0.235, 0.087, 0.192, 'stone:#aaa398')
  k.box(x, y + h / 2 + 0.123, 0.044, w + 0.182, 0.157, 0.11, 'stock:#bca990')
}

function yardGable(k: Kit, h: number, w: number) {
  const half = w / 2,
    top = h + 2.066
  k.box(0, h + 1.016, -0.648, w, 2.154, 1.323, stock)
  k.tri([-half, top, 0.02], [half, top, 0.02], [0, top + 1.552, 0.02], stock)
  for (const s of [-1, 1]) {
    const distance = Math.hypot(half, 1.552)
    k.box(
      (s * half) / 2,
      top + 0.774,
      -1.213,
      distance + 0.112,
      0.117,
      2.66,
      'slate:#827b78',
      0,
      0,
      -s * Math.atan2(1.552, half)
    )
    serviceWindow(k, s * 0.723, h + 1.086, 1.015, 1.37)
  }
}

export function yard(k: Kit, f: Elevation, id: string, house: number) {
  const { w, h, yaw } = f
  const end = Math.cos(yaw) > 0.9
  if (!end && w > 3.1) return
  k.box(0, h - 0.062, 0.036, w, 0.145, 0.168, 'metal:#5e5650')
  if (w > 3.5) {
    const broad = house === 17 || house === 19
    const us = broad ? [-1.746, 0, 1.746] : [-0.848, 0.848]
    for (const u of us) {
      serviceWindow(k, u, h - 1.98, 1.028, 1.845)
      serviceWindow(k, u, 1.718, 1.047, 1.657)
    }
    if (broad) yardGable(k, h, w - 0.213)
    else dormer(k, 0, h, true, true)
    drainPipe(k, -w / 2 + 0.122, h, -0.558)
  } else if (end) {
    const grade = streetThreshold(k, id, f, 0)
    if (house === 17 || house === 19 || house === 21) panelDoor(k, 0, grade, grade + 2.714, 1.063, '#53574f')
    else serviceWindow(k, 0, 1.44, 1.185, 1.51)
    serviceWindow(k, 0, h - 2.049, 1.086, 1.613)
    drainPipe(k, w / 2 - 0.137, h, grade)
  } else {
    serviceWindow(k, 0, 2.057, 0.873, 1.291)
    serviceWindow(k, 0, 4.91, 0.873, 1.291)
  }
}
