import { sashWindow } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { glazed, pitched, sheet, type P3 } from './placeParts'
import type { Range } from './places/plans/ansteyFarm'
import { cedar, east, elm, row, west } from './places/plans/churchLanePairs'

const buff = 'mixedStock:#fff5cf:#baa98b:0.68'
const white = 'paintedStock:#ecebe6'
const slate = 'slate:#989389'
const frame = '#eeece4'
const pipe = 'enamel:#25282a'
const indigo = 'enamel:#254475'
const coving = 'honedStone:#a49377'
const brass = 'metal:#c7ac75'

function range(k: Kit, bounds: Range, eaves: number, ridge: number, wall: string) {
  const [l, r, b, f] = bounds
  masonry(k, bounds, eaves, wall)
  k.at((l + r) / 2, 0, (b + f) / 2, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: (f - b) / 2,
      eaves,
      ridge,
      wall,
      finish: slate,
      over: 0.109,
      verge: wall === white ? 0 : 0.037,
      trim: pipe,
    })
  )
}

// The party stacks run across the slate ridge. A string course at the
// bottom and two corbel courses separate the pale brick from the caps.
function chimney(
  k: Kit,
  x: number,
  z: number,
  width: number,
  depth: number,
  top: number,
  finish: string,
  pots: number
) {
  const low = top - 2.193
  k.box(x, (low + top) / 2, z, width, top - low, depth, finish)
  for (const [off, d] of [
    [0.92, 0.048],
    [0.208, 0.091],
    [0.105, 0.145],
  ]) {
    k.box(x, top - off, z, width + d, 0.082, depth + d, finish)
  }
  k.box(x, top, z, width + 0.117, 0.091, depth + 0.117, finish === white ? white : 'stone:#877964')
  for (let i = 0; i < pots; i++) {
    const u = z + depth * ((i + 0.5) / pots - 0.5),
      t = i === pots - 1 ? '#a88b65' : '#a55e43'
    k.cyl(x, top + 0.176, u, 0.101, 0.127, 0.341, t, 7)
    k.cyl(x, top + 0.316, u, 0.125, 0.125, 0.06, t, 7)
    k.cyl(x, top + 0.348, u, 0.097, 0.097, 0.009, '#44352c', 7)
  }
}

function aerial(k: Kit, x: number, z: number, y: number) {
  const metal = 'metal:#777675'
  k.rod(x, y - 2.244, z, x, y, z, 0.018, metal, 4)
  k.rod(x, y, z - 0.376, x, y, z + 0.491, 0.012, metal, 4)
  for (let j = 0; j < 7; j++) {
    const u = z - 0.345 + j * 0.137
    k.rod(x - 0.14, y, u, x + 0.14, y, u, 0.008, metal, 4)
  }
}

// Small rise and a longer, flared extrados on the rubbed brick arches.
function head(k: Kit, x: number, y: number, w: number) {
  const count = 2 * Math.ceil(w * 5.2) + 1
  const point = (t: number, top: boolean): P3 => [
    x + (w + (top ? 0.223 : 0.026)) * (t - 0.5),
    y + 4 * t * (1 - t) * 0.047 + (top ? 0.259 : 0.013),
    0.023,
  ]
  panel(k, x, y - 0.003, 0.011, w, 0.101, '#645745')
  panel(k, x, y + 0.128, 0.015, w + 0.058, 0.195, '#c5b89c')
  for (let i = 0; i < count; i++) {
    const a = (i + 0.047) / count,
      b = (i + 0.953) / count
    const tint = ['#a49375', '#b8a584', '#a59679', '#a79478', '#b3a282'][i % 5]
    sheet(k, [point(a, false), point(b, false), point(b, true), point(a, true)], tint)
  }
}

function light(k: Kit, x: number, up: boolean, curtains: boolean) {
  const y = up ? 3.923 : 1.506,
    w = up ? 0.937 : 1.431,
    h = up ? 1.208 : 1.381,
    n = up ? 2 : 3
  const seed = Math.round(x * 7)
  windowGlass(k, x, y, 0.013, w, h, seed, !up, up ? 'glass:#808488' : 'glass:#484c4c')
  if (curtains) {
    for (const sign of [-1, 1]) {
      const drop = w * (up ? 0.131 : 0.109)
      panel(k, x + sign * (w / 2 - drop / 2 - 0.047), y, 0.022, drop, h - 0.069, '#acaaa0')
      panel(k, x + sign * (w / 2 - drop - 0.022), y, 0.025, 0.019, h - 0.069, '#d6cfbb')
    }
  }
  for (let j = 0; j <= n; j++)
    k.box(x + (j / n - 0.5) * (w - 0.068), y, 0.039, j && j < n ? 0.079 : 0.068, h, 0.067, frame)
  for (const s of [-1, 1]) {
    k.box(x, y + s * (h / 2 - 0.033), 0.043, w, 0.066, 0.071, frame)
    panel(k, x, y + s * 0.139 * h, 0.029, w, 0.017, '#d9d8c9')
  }
  k.box(x, y - h / 2 - 0.038, 0.067, w + 0.119, 0.089, 0.176, coving)
  head(k, x, y + h / 2 + 0.028, w + 0.047)
}

// Two narrow moulded panels above and below the letter plate. Only the
// two later cottages have a radial light and a glazed transom above that.
function door(k: Kit, x: number, number: number) {
  const later = number < 17
  const w = later ? 0.827 : 0.936,
    y = later ? 0.217 : 0.151
  const tint = later ? 'enamel:#174f76' : indigo
  k.box(x, y + 1.048, 0.023, w, 2.096, 0.043, tint)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.027), y + 1.061, 0.054, 0.054, 2.122, 0.061, '#152239')
    for (const [dy, h] of [
      [0.455, 0.61],
      [later ? 1.263 : 1.514, later ? 0.597 : 0.921],
    ]) {
      const centre = x + s * (w * 0.191)
      panel(k, centre, y + dy, 0.049, w * 0.333, h, '#0d152d')
      k.box(centre, y + dy, 0.055, w * 0.333 - 0.038, h - 0.048, 0.014, tint)
    }
  }
  if (later) {
    k.box(x, y - 0.195, 0.175, w + 0.228, 0.165, 0.367, coving)
    windowGlass(
      k,
      x,
      y + 2.281,
      0.022,
      w,
      0.356,
      number,
      true,
      number === 15 ? 'glass:#553e2a' : 'glass:#3b4e51'
    )
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 2 - 0.024), y + 2.272, 0.042, 0.048, 0.348, 0.06, tint)
      k.box(x, y + 2.272 + s * 0.175, 0.042, w, 0.048, 0.061, tint)
    }
    k.box(x, y + 2.546, 0.024, w + 0.251, 0.172, 0.066, white)
    const base = y + 1.661
    for (let i = 0; i < 12; i++) {
      const edge = (j: number): P3 => [
        x + Math.cos((j * Math.PI) / 12) * 0.294,
        base + Math.sin((j * Math.PI) / 12) * 0.294,
        0.051,
      ]
      k.tri([x, base, 0.051], edge(i), edge(i + 1), 'glass:#536063')
      k.rod(...edge(i), ...edge(i + 1), 0.018, '#162640', 5)
      if (i % 3 === 0) k.rod(x, base, 0.056, ...edge(i), 0.014, '#162640', 5)
    }
    k.cyl(x, y + 1.476, 0.069, 0.043, 0.043, 0.041, brass, 7, Math.PI / 2)
  } else head(k, x, y + 2.122, w)
  k.box(x, y - 0.057, 0.099, w + 0.056, 0.147, 0.229, coving)
  k.box(x, y + 0.866, 0.071, 0.244, 0.074, 0.029, brass)
  panel(k, x, y + 0.867, 0.088, 0.21, 0.031, '#665440')
  k.cyl(
    x + (number === 17 || number === 15 ? -1 : 1) * w * 0.385,
    y + 0.974,
    0.088,
    0.028,
    0.028,
    0.073,
    brass,
    7,
    Math.PI / 2
  )
  k.sign(x, y + (later ? 1.593 : 1.855), 0.076, 0.114, 0.073, String(number), 'transparent', '#e1d6b7', 0, {
    border: false,
    weight: 600,
  })
}

export function terrace(k: Kit) {
  range(k, row, 5.317, 7.544, buff)
  for (const x of [3.63, 9.048]) chimney(k, x, 6.345, 0.699, 1.554, 9.189, buff, 2)
  aerial(k, 9.536, 6.372, 9.601)
  k.at(0, 0, row[2], Math.PI, () => {
    for (const [i, x] of [-0.285, 2.013, 4.981, 7.184, 10.614, 12.771].entries())
      light(k, -x, true, i === 1 || i === 2 || i === 5)
    for (const [i, x] of [2.013, 7.184, 10.614].entries()) light(k, -x, false, i !== 2)
    for (const [x, n] of [
      [-0.285, 19],
      [4.981, 18],
      [12.771, 17],
    ])
      door(k, -x, n)
    const x = -row[0] - 0.065
    k.rod(x, 0.013, 0.075, x, 5.017, 0.075, 0.049, pipe, 6)
    k.rod(x, 5.017, 0.075, x, 5.21, 0.218, 0.045, pipe, 6)
    // The black service drops break the long front between houses.
    for (const u of [3.646, 9.631]) panel(k, -u, 2.67, 0.021, 0.016, 4.922, '#504631')
    panel(k, -1.883, 2.57, 0.023, 6.388, 0.019, '#403e32')
    k.box(-8.896, 0.376, 0.062, 0.153, 0.21, 0.125, '#665647')
    k.box(-8.91, 0.177, 0.057, 0.031, 0.204, 0.038, pipe)
  })
  k.at(0, 0, row[3], 0, () => {
    for (const x of [1.491, 6.186, 11.272])
      for (const y of [0.863, 3.31]) glazed(k, x, y, 1.23, 1.218, { lights: 2, transom: 0.52 })
  })
}

// Return at the back of the later pair. Each half ends at the party wall,
// with a common ridge and its own short gutter over the garden.
function wing(k: Kit, bounds: Range, right: boolean) {
  const [l, r, b, f] = bounds,
    x = right ? r : l,
    ridge = cedar[1]
  const eaves = 5.532,
    top = 6.732
  masonry(k, bounds, eaves, white)
  const half: P3[] = [
    [x, eaves, b - 0.152],
    [x, eaves, f],
    [ridge, top, f],
    [ridge, top, b - 0.152],
  ]
  const gable: P3[] = [
    [x, eaves, f],
    [ridge, eaves, f],
    [ridge, top, f],
  ]
  sheet(k, right ? half.reverse() : half, slate)
  sheet(k, right ? gable.reverse() : gable, white)
  k.box(x, eaves - 0.064, (b + f) / 2, 0.116, 0.126, f - b, pipe)
  k.at((l + r) / 2, 0, f, 0, () => {
    for (const y of [0.865, 3.611]) glazed(k, 0, y, 1.084, 1.443, { lights: 1, transom: 0.5 })
  })
}

function sash(k: Kit, x: number, y: number, split: boolean) {
  const width = y < 3 ? 1.018 : 0.912
  sashWindow(k, x, y, 0.015, width, 1.749, split ? 2 : 1, frame)
  k.box(x, y - 0.918, 0.074, width + 0.151, 0.106, 0.162, 'enamel:#1e2d38')
  k.box(x, y + 0.938, 0.034, width + 0.327, 0.143, 0.085, 'paintedStock:#e0ded6')
  k.box(x, y + 0.959, 0.048, 0.106, 0.201, 0.085, white)
}

export function cottage(k: Kit, right: boolean) {
  const bounds = right ? elm : cedar
  const [l, r, b] = bounds
  range(k, bounds, 5.868, 7.973, white)
  wing(k, right ? east : west, right)
  chimney(k, right ? 34.815 : 26.126, 6.308, 0.493, 1.999, 8.887, right ? white : buff, right ? 2 : 4)
  if (right) aerial(k, 34.363, 6.332, 9.104)
  k.at(0, 0, b, Math.PI, () => {
    const mid = -(l + r) / 2
    k.box(mid, 5.594, 0.054, r - l, 0.146, 0.129, 'paintedStock:#e6e3d9')
    k.box(mid, 5.493, 0.035, r - l, 0.046, 0.114, white)
    const count = Math.round((r - l) / 0.244)
    for (let i = 0; i < count; i++)
      k.box(-l - ((i + 0.5) * (r - l)) / count, 5.584, 0.125, 0.115, 0.091, 0.094, frame)
    const outer = right ? -33.462 : -27.832
    for (const y of [1.821, 4.438]) sash(k, outer, y, !right)
    if (right) sash(k, -30.792, 4.438, false)
    door(k, right ? -30.697 : -29.403, right ? 14 : 15)
    if (right) {
      const x = -30.182
      k.rod(x, 0.022, 0.079, x, 5.354, 0.079, 0.042, pipe, 6)
      k.rod(x, 5.354, 0.079, x - 0.139, 5.716, 0.188, 0.043, pipe, 6)
      k.rod(x - 0.139, 5.716, 0.188, x - 0.139, 5.813, 0.188, 0.047, pipe, 6)
      for (const y of [1.698, 3.633, 5.363]) k.box(x, y, 0.066, 0.122, 0.051, 0.131, pipe)
    }
  })
}
