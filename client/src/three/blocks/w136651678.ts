import { wallProfile } from '../foundations'
import { later, type Kit } from '../kit'
import { facing } from '../regional/castleHillParts'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans } from '../regional/homeBlockPlan'
import { coat, panel, sheet, type Coat } from '../regional/homeFinish'
import { bar, paintWall, type Hole } from '../regional/homeFronts'
import { inscription, paintedLine, smallPrint } from '../regional/millLettering'
import { stack } from '../regional/placeParts'
import { walkHeight } from '../walkHeight'
import { windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Carpenters Arms, 182–186 Victoria Road. Stephen Craven, 27 April 2024.
// https://www.geograph.org.uk/photo/7785740
// The 2017 and 2023 photographs in the site record also show the green
// cornice, black fascia, small brick porch and painted carpenters' tools.
const green = '#134b3e'
const wine = '#601e32'
const black = '#19191a'
const white = '#f7f4e8'
const iron = 'enamel:#1f2123'
const brass = 'metal:#cda259'
const flue = 'stock:#bcb9a3:#786e53:0.98'

function light(x: number, w: number, low: number, top: number, lights: number): Hole {
  return { kind: 'window', x, w, low, top, lights, deep: 0.144 }
}

// Two white sliding sashes above a dark three-light frame. The centre
// light downstairs is wider and the flanking green mullions are deeper.
function pubWindow(k: Kit, { x, w, low, top, lights, deep }: Hole, pale: boolean) {
  const h = top - low
  const y = low + h / 2
  const lower = lights === 3
  const tint = lower ? wine : white
  if (lower && !pale) {
    // The centre panes reflect more sky at the head and the sidelights
    // sit in the shade of the deep mullions. Keep the bar room dark.
    const side = w * 0.28
    for (const s of [-1, 1])
      windowGlass(k, x + (s * (w - side)) / 2, y, -deep, side, h, 3, true, 'glass:#352e2f')
    windowGlass(k, x, y - h / 4, -deep, w * 0.44, h / 2, 3, true, 'glass:#262426')
    windowGlass(k, x, y + h / 4, -deep, w * 0.44, h / 2, 3, false, 'glass:#37393a')
    bar(k, x, top - 0.08, -0.12, w * 0.4, 0.043, 0.037, '#302520')
  } else {
    const glass = lower ? 'glass:#828b8a' : pale ? 'glass:#b9b9ad' : 'glass:#717982'
    windowGlass(k, x, y, -deep, w, h, 3, lower, glass)
  }
  for (const s of [-1, 1]) {
    bar(k, x + s * (w / 2 - 0.028), y, -0.093, 0.06, h, 0.1, tint)
    bar(k, x, y + s * (h / 2 - 0.032), -0.096, w - 0.1, 0.068, 0.092, tint)
    if (lower) {
      const u = x + s * w * 0.22
      bar(k, u, y, -0.088, 0.128, h, 0.104, wine)
      bar(k, u, y, -0.026, 0.085, h, 0.097, green)
    }
  }
  bar(k, x, y, -0.091, w - 0.08, lower ? 0.047 : 0.041, 0.066, tint)
  if (lights === 2) bar(k, x, y, -0.082, 0.026, h - 0.108, 0.046, white)
  k.box(x, low - 0.044, -0.016, w + 0.16, 0.089, 0.289, green)
  if (lower) k.box(x, top + 0.132, 0.049, w + 0.317, 0.268, 0.142, green)
}

// White painted lettering on the piers beside the two bar windows.
function lettering(k: Kit, x: number, y: number, scale = 1) {
  for (const s of [-1, 1])
    inscription(
      k,
      x,
      y + s * 0.372 * scale,
      0.015,
      0.219 * scale,
      s > 0 ? 'PIZZA' : 'PINTS',
      white,
      false,
      5.15
    )
  k.box(x, y, 0.012, 0.584 * scale, 0.296 * scale, 0.014, white, 0, 0, 0.077)
  inscription(k, x, y, 0.026, 0.171 * scale, 'POTS', '#816c4a', false, 5.41)
}

function blade(k: Kit) {
  // The board projects from the pier beside the front window, clear
  // of the upstairs sash on the narrow splay. Letter both faces.
  const x = 0.79
  for (const y of [3.8, 5.13]) {
    k.box(x, y, 0.051, 0.103, 0.16, 0.106, iron)
    k.box(x, y, 0.684, 0.057, 0.056, 1.379, iron)
  }
  k.box(x, 3.8, 0.794, 0.46, 0.035, 0.035, iron)
  for (const z of [0.301, 1.04]) k.box(x, 3.847, z, 0.043, 0.1, 0.043, iron)
  k.box(x, 4.396, 0.671, 0.079, 1.066, 0.924, black)
  k.box(x, 5.002, 0.671, 0.094, 0.18, 0.958, '#b51b36')
  k.cyl(x, 5.132, 0.671, 0.129, 0.129, 0.103, '#b51b36', 10, 0, 0, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.rod(x, 3.8, 0.063, x + s * 0.22, 3.8, 0.794, 0.017, iron, 5)
    k.at(x + s * 0.044, 4.396, 0.671, (s * Math.PI) / 2, () => {
      k.cyl(0, 0.736, 0.015, 0.084, 0.084, 0.022, '#edc56f', 8, Math.PI / 2)
      for (const side of [-1, 1]) {
        k.box(side * 0.428, 0, 0, 0.017, 0.992, 0.012, brass)
        k.box(0, side * 0.488, 0, 0.858, 0.017, 0.012, brass)
      }
      smallPrint(k, -0.192, 0.592, 0.015, 0.465, 0.11, 'CHARLES', '#ffdc8d')
      paintedLine(k, 0.247, 0.592, 0.015, 0.324, 0.093, 'WELLS', '#ffdc8d')
      smallPrint(k, 0, 0.13, 0.012, 0.79, 0.165, 'CARPENTERS', white)
      smallPrint(k, 0, -0.124, 0.012, 0.57, 0.186, 'ARMS', white)
      for (const y of [-0.323, 0.299]) k.box(0, y, 0.002, 0.601, 0.018, 0.009, white)
      for (const side of [-1, 1]) k.box(side * 0.336, -0.11, 0.003, 0.083, 0.018, 0.009, white)
    })
  }
}

function corner(k: Kit, splay: boolean, w: number, x: number, phase: number) {
  const end = splay ? 0.166 : 0.083
  k.box(w / 2, 5.509, 0.081, w + end, 0.248, 0.301, '#113d35')
  k.box(w / 2, 5.656, 0.088, w + end, 0.053, 0.335, iron)
  k.box(x, 5.299, 0.061, splay ? 1.065 : 1.49, 0.16, 0.133, green)
  if (splay) {
    k.box(x, 3.267, 0.053, 1.548, 0.581, 0.159, green)
    smallPrint(k, x, 3.369, 0.146, 1.176, 0.216, 'CARPENTERS', white)
    smallPrint(k, x, 3.115, 0.146, 0.534, 0.216, 'ARMS', white)
    k.cyl(0.023, 2.754, 0.097, 0.052, 0.052, 5.562, iron, 7)
    return
  }
  k.at(0, -0.093, 0, 0, () => blade(k))
  lettering(k, 0.922, 1.73, 0.92)
  // A repaired field below the front sill runs in the wall's courses.
  const repair = coat('gault:#936f46:#85643f:0.58')
  panel(k, x - 0.868, x + 0.868, 0.315, 1.279, 0.009, repair, phase, 0.82, 1)
  k.box(x, 0.508, 0.056, 1.312, 0.202, 0.156, green)
  sheet(k, x - 0.527, x + 0.527, -0.055, 0.424, 0.029, '#0d0e10')
  for (let i = -6; i <= 6; i++) k.box(x + i * 0.08, 0.19, 0.052, 0.022, 0.49, 0.034, '#515553')
  k.box(0.924, 2.761, 0.041, 0.344, 0.344, 0.106, white)
  k.box(0.924, 2.761, 0.103, 0.27, 0.255, 0.021, 'grate:#727066')
  k.box(0.938, 0.75, 0.028, 0.195, 0.199, 0.057, '#d3ad27')
  inscription(k, 0.938, 0.75, 0.064, 0.14, 'H', black)
  // The uppermost flue is capped. The lower range has two smaller stacks.
  k.box(5.08, 7.54, -4.094, 0.628, 2.563, 1.071, flue)
  k.box(5.08, 8.506, -4.094, 0.68, 0.062, 1.117, '#786e56')
  k.box(5.08, 8.674, -4.094, 0.657, 0.271, 1.103, flue)
  k.box(5.08, 8.83, -4.094, 0.685, 0.056, 1.132, '#594d3c')
  stack(k, 10.73, -5.31, 6.04, 7.12, flue, 0)
  stack(k, 12.99, -5.5, 6.04, 6.82, flue, 2)
}

// The white emblem on the lower range has a compass between two
// crossed pairs of hammers. The hanging lantern is fixed to the porch.
function fascia(k: Kit) {
  k.box(1.032, 2.76, 0.106, 3.913, 0.543, 0.235, black)
  k.box(1.032, 3.039, 0.135, 4.02, 0.074, 0.273, green)
  smallPrint(k, 1.03, 2.757, 0.235, 2.98, 0.337, 'CARPENTERS ARMS', white)
  const mark = (x: number, y: number, w: number, turn: number) =>
    k.box(x, y, 0.028, w, 0.055, 0.029, white, 0, 0, turn)
  for (const s of [-1, 1]) {
    mark(0.8 + s * 0.176, 3.593, 0.791, -s * 1.16)
    for (const t of [-1, 1]) {
      const x = 0.8 + s * 0.699
      mark(x, 3.52, 0.531, t * 0.906)
      mark(x + t * 0.138, 3.699, 0.175, -t * 0.664)
    }
  }
  k.cyl(0.8, 3.984, 0.048, 0.084, 0.084, 0.04, white, 8, Math.PI / 2)
  k.cyl(0.8, 3.984, 0.077, 0.034, 0.034, 0.03, black, 8, Math.PI / 2)
}

function lantern(k: Kit, x: number) {
  k.rod(x, 3.255, 0.023, x, 4.073, 0.023, 0.029, iron, 6)
  for (let i = 0; i < 7; i++) {
    const t = (i * Math.PI) / 7
    const v = ((i + 1) * Math.PI) / 7
    k.rod(
      x,
      4.073 + Math.sin(t) * 0.306,
      0.38 - 0.357 * Math.cos(t),
      x,
      4.073 + Math.sin(v) * 0.306,
      0.38 - 0.357 * Math.cos(v),
      0.026,
      iron,
      5
    )
  }
  k.cyl(x, 3.859, 0.737, 0.025, 0.025, 0.44, iron, 6)
  k.cyl(x, 3.639, 0.737, 0.037, 0.357, 0.269, iron, 4)
  k.cyl(x, 3.344, 0.737, 0.28, 0.149, 0.338, 'glass:#a69d76', 4)
  k.cyl(x, 3.121, 0.737, 0.172, 0.029, 0.136, iron, 4)
}

function entry(k: Kit, x: number, step: number) {
  const y = step + 1.032
  k.box(x, y, -0.118, 0.98, 2.081, 0.072, '#45192b')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.424, y, -0.069, 0.116, 2.056, 0.078, wine)
    k.box(x + s * 0.178, y + 0.41, -0.068, 0.29, 1.003, 0.052, '#69233c')
    k.box(x + s * 0.178, y - 0.54, -0.068, 0.29, 0.681, 0.052, '#69233c')
  }
  k.box(x, y - 0.252, -0.023, 0.278, 0.063, 0.044, brass)
  k.box(x, step - 0.096, 0.192, 1.193, 0.196, 0.733, '#686058')
}

function front(
  k: Kit,
  edge: number,
  w: number,
  base: number,
  top: number,
  phase: number,
  step: number,
  brick: Coat
) {
  const tall = edge === 15 || edge === 0
  const splay = edge === 15
  const x = splay ? w / 2 + 0.089 : edge === 0 ? 2.313 : edge === 2 ? 3.029 : 2.962
  const bottom = tall
    ? light(x, splay ? 1.339 : 1.755, 1.348, 2.975, 3)
    : light(x, edge === 2 ? 1.408 : 1.732, 0.834, 2.213, 3)
  const upper = tall
    ? light(x, splay ? 0.854 : 1.161, 3.705, 5.218, 2)
    : light(edge === 2 ? 2.817 : 2.354, 0.842, 3.114, 4.613, 1)
  const holes = [bottom, upper]
  const door = w / 4
  if (edge === 3) holes.push({ ...light(door, 0.98, step, step + 2.08, 0), kind: 'door' })
  const foot = coat(splay ? 'gault:#9d7950:#82684b:1' : 'gault:#866842:#715f45:1')
  const plinth = coat('painted:#333337')
  paintWall(k, {
    w,
    base,
    tops: [
      [0, top],
      [w, top],
    ],
    holes,
    phase,
    sills: 'street',
    paint: (y) => (y < 1.345 ? foot : brick),
  })
  // Leave the stone step clear. The black plinth used to cross the door.
  if (edge === 3) {
    panel(k, 0, door - 0.49, base, 0.178, 0.007, plinth, phase, 0.67, 1)
    panel(k, door + 0.49, w, base, 0.178, 0.007, plinth, phase, 0.67, 1)
  } else panel(k, 0, w, base, tall ? 0.316 : 0.178, 0.007, plinth, phase, 0.67, 1)
  pubWindow(k, bottom, edge === 3)
  pubWindow(k, upper, splay || edge === 3)
  if (tall) corner(k, splay, w, x, phase)
  // The arm bends towards the porch from the pier beside the sash.
  else if (edge === 2) k.at(w - 0.439, 0, 0, -0.39, () => lantern(k, 0))
  else {
    entry(k, door, step)
    lettering(k, 0.268, 1.511, 0.806)
    fascia(k)
  }
}

export default {
  id: 'w136651678',
  name: 'Carpenters Arms',
  view: [-229.5, -1293.5, -221, -1305, 3.1],
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [main, ...rest] = plan.volumes
    const brick = coat(main.options.wall!)
    const p = site.points
    // Keep the plan for the porch, roofs, sides, rear and paths. The
    // pub windows have different sill levels either side of the porch.
    const walls = main.walls.map((wall) => {
      const edge = wall.source[0]
      if (wall.kind === 'step' || ![0, 2, 3, 15].includes(edge)) return wall
      const top = edge === 15 || edge === 0 ? 5.312 : 4.676
      const a = p[edge]
      const b = p[(edge + 1) % p.length]
      const base = k.scope === 'district' ? wallProfile(a, b, plan.datum, -0.12).base : 0
      later(k, () =>
        facing(k, a, b, (w) => {
          const dx = (b[0] - a[0]) / w
          const dz = (b[1] - a[1]) / w
          const phase = a[0] * dx + a[1] * dz
          const step =
            edge === 3 && k.scope === 'district'
              ? walkHeight(a[0] + (w * dx) / 4 - dz * 0.4, a[1] + (w * dz) / 4 + dx * 0.4) - plan.datum + 0.06
              : 0.03
          k.at(-w / 2, 0, 0, 0, () => front(k, edge, w, base, top, phase, step, brick))
        })
      )
      return { ...wall, foot: top, openings: [] }
    })
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...rest] })
    for (const i of [13, 14]) facing(k, p[i], p[i + 1], (w) => k.box(0, 0.118, 0.02, w, 0.388, 0.05, black))
    return true
  },
} satisfies BuildingDetail
