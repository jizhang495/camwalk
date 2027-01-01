import { terrainHeight } from '@camwalk/shared'
import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { leafCard } from '../../plants'
import { windowGlass } from '../../wallPanel'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { coat, panel, type Coat, type Point } from '../homeFinish'
import { solar } from '../janesCourt'
import { meshFence } from '../newStreetWorksParts'
import type { Place } from '../placePainters'
import { along, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  conservatory,
  corner,
  depth,
  gardens,
  handrails,
  rails,
  step,
  units,
  wire,
  type Unit,
} from './plans/cromeDitch'

const trim = '#e3e1d9',
  pipe = 'metal:#34322e',
  eaves = 2.492,
  ceiling = 2.284
const opening = (x: number, w: number, low: number, top = 2.206): Hole => ({
  kind: 'window',
  x,
  w,
  low,
  top,
  lights: 2,
  deep: 0.112,
})

function casements(k: Kit, stock: Coat, width: number, h: number, holes: Hole[], seed: number, living = false) {
  paintWall(k, {
    w: width,
    base: -0.58,
    tops: [
      [0, h],
      [width, h],
    ],
    holes,
    paint: () => stock,
    sills: 'street',
  })
  for (const { x, w, low, top, deep } of holes) {
    if (living) {
      casement(k, x, low, w, top - low, -deep, 0, 'plain', trim, seed)
      bar(k, x, low + 0.464, -deep + 0.034, w - 0.082, 0.058, 0.063, trim)
      bar(k, x, (top + low + 0.46) / 2, -deep + 0.032, 0.059, top - low - 0.5, 0.061, trim)
      bar(k, x + (seed % 2 ? 0.25 : -0.25) * w, top - 0.373, -deep + 0.032, w / 2 - 0.076, 0.054, 0.059, trim)
    } else casement(k, x, low, w, top - low, -deep, 2, 'top', trim, seed)
    k.box(x, low - 0.018, -0.024, w + 0.074, 0.057, 0.189, trim)
  }
}

// The glazed side of the porch has white boarding down to the floor.
// The same boards continue between the two living-room windows and roof.
function porch(k: Kit, h: Unit) {
  const { side: s } = h,
    centre = s * 3.105
  k.at(s * 2.33, 0, s > 0 ? -step : -0.51, (-s * Math.PI) / 2, () => {
    const w = step - 0.51
    k.box(w / 2, 0.568, -0.059, w, 1.161, 0.145, trim)
    for (let y = 0.142; y < 1.1; y += 0.149) k.box(w / 2, y, 0.023, w, 0.026, 0.032, '#d7d5cd')
    casement(k, w / 2, 1.15, w, ceiling - 1.15, -0.065, 3, 'mixed', trim, 58)
  })
  k.at(centre, 0, -0.51, 0, () => {
    k.box(0, 1.075, -0.059, 1.55, 2.425, 0.118, trim)
    k.box(0, 2.294, 0.343, 1.564, 0.087, 0.695, '#ded9cd')
    const x = -s * 0.184
    k.box(x, 1.171, 0.018, 0.945, 2.008, 0.057, '#bab7ab')
    k.box(x, 1.173, 0.058, 0.882, 1.974, 0.053, trim)
    windowGlass(k, s * 0.49, 1.688, 0.022, 0.347, 0.922, 81, false, 'glass:#8c8671')
    k.box(x, 1.01, 0.106, 0.298, 0.062, 0.043, 'metal:#514d42')
    k.box(0, 0.061, 0.342, 1.123, 0.194, 0.677, 'stone:#b8a687')
    k.box(0, -0.012, 0.796, 1.14, 0.188, 0.234, 'stone:#ac9d85')
    // The four panes of the half-round fanlight.
    const hub: Point = [x, 1.787, 0.093]
    for (let i = 0; i < 12; i++) {
      const arch = (j: number): Point => [
        x + 0.309 * Math.cos((j * Math.PI) / 12),
        1.787 + 0.305 * Math.sin((j * Math.PI) / 12),
        0.093,
      ]
      k.tri(hub, arch(i), arch(i + 1), 'glass:#605c4f')
      if (i % 3 === 0) k.rod(...hub, ...arch(i), 0.014, trim, 4)
    }
    if (h === corner)
      k.sign(0.036, 1.023, 0.093, 0.088, 0.097, '7', 'transparent', '#363431', 0, {
        border: false,
        weight: 600,
      })
  })
  k.box(s * 2.364, 1.047, -0.079, 0.108, 2.533, 0.118, trim)
  if (h !== corner) return
  // A rose climbs the trellis between the window and rainwater head.
  for (const x of [0.222, 0.538]) k.box(x, 1.021, -step + 0.053, 0.029, 1.836, 0.027, '#aa895f')
  for (let i = 0; i < 10; i++) k.box(0.379, 0.178 + 0.186 * i, -step + 0.061, 0.343, 0.023, 0.028, '#b39a79')
  for (let i = 0; i < 9; i++) {
    const x = 0.391 + 0.15 * Math.sin(i * 1.44)
    leafCard(
      k,
      (u, v) => [x + 0.216 * u, 0.31 + 0.144 * i + 0.234 * v, -step + 0.106 + u * 0.046],
      i % 2 ? '#5c7638' : '#658435'
    )
  }
  for (const x of handrails) {
    for (const z of [-0.425, 0.593]) k.cyl(x, 0.391, z, 0.021, 0.021, 1.126, 'metal:#848784', 6)
    k.rod(x, 0.939, -0.447, x, 0.939, 0.633, 0.027, 'metal:#858887', 6)
  }
}

function frontage(k: Kit, h: Unit, stock: Coat, seed: number) {
  const { width, side: s } = h
  const w = width - 3.88
  k.at(s > 0 ? 3.88 : -width, 0, 0, 0, () => {
    const x = (u: number) => (s > 0 ? u - 3.88 : width - u)
    const panes = [opening(x(5.68), 1.242, 0.485), opening(x(8.35), 1.233, 0.501)]
    casements(k, stock, w, eaves, s > 0 ? panes : panes.reverse(), seed)
  })
  k.at(s > 0 ? 0 : -2.33, 0, -step, 0, () => {
    casements(k, stock, 2.33, ceiling, [opening(s > 0 ? 1.27 : 1.06, 1.297, 0.422)], s > 0 ? 1 : 0, true)
  })
  k.at(s * 3.88, 0, s > 0 ? -0.51 : 0, (-s * Math.PI) / 2, () => panel(k, 0, 0.51, -0.43, eaves, 0, stock))
  porch(k, h)
  const x = s * (width - 0.131)
  k.cyl(x, 0.926, 0.053, 0.047, 0.047, 2.684, pipe, 6)
  k.rod(x, 2.059, 0.054, x, 2.307, 0.293, 0.048, pipe, 6)
}

function roof(k: Kit, h: Unit, stock: Coat) {
  const { side: s, width, ridge, id } = h
  const half = depth / 2,
    edge = width + 0.125
  const slope = (ridge - eaves) / half
  const fall = (z: number) => eaves - z * slope
  const tiles = 'pantile:#725944'
  function pitch(left: number, right: number, z: number, rear = false) {
    const a = s > 0 ? left : -right,
      b = s > 0 ? right : -left
    const y = fall(z),
      lip = rear ? -depth - z : z
    const x0 = rear ? b : a,
      x1 = rear ? a : b
    const strip: Point[] = [
      [x0, y, lip],
      [x1, y, lip],
      [x1, ridge, -half],
      [x0, ridge, -half],
    ]
    sheet(k, strip, tiles)
    k.box((a + b) / 2, y - 0.067, lip, b - a, 0.132, 0.052, trim)
    k.box((a + b) / 2, y - 0.023, lip + (rear ? -0.067 : 0.067), b - a, 0.078, 0.108, pipe)
    k.box((a + b) / 2, y - 0.121, lip + (rear ? 0.144 : -0.144), b - a, 0.032, 0.326, trim)
    return strip
  }
  const front = pitch(2.33, edge, 0.29)
  const rear = pitch(0, edge, 0.29, true)
  pitch(0, 2.33, -step + 0.227)
  // The two south-facing arrays at the paddock face the street. The other
  // registered installations face south over the back gardens.
  if (id === 'w179424804' || id === 'w201629961')
    solar(k, front, s > 0 ? [0.348, 0.807, 0.17, 0.861] : [0.281, 0.811, 0.17, 0.876], 3, 2)
  if (['w201629966', 'w201629937', 'w201629923', 'w201629964'].includes(id))
    solar(k, rear, [0.29, 0.713, 0.176, 0.868], 3, 2)
  if (h === corner) {
    // The aerial is on the paddock gable, just beyond the roof verge.
    const x = width + 0.214
    const metal = 'metal:#89877e'
    const y = ridge + 0.61
    k.cyl(x, ridge - 0.061, -half, 0.014, 0.014, 1.472, metal, 5)
    for (const j of [0.44, 0.67]) k.box(width + 0.106, ridge - j, -half, 0.232, 0.039, 0.054, metal)
    k.box(x, y, -half, 0.788, 0.017, 0.018, metal)
    for (let i = -2; i <= 2; i++) k.box(x + i * 0.158, y, -half, 0.018, 0.017, 0.425 + i * 0.044, metal)
  }
  k.rod(0, ridge, -half, s * edge, ridge, -half, 0.083, '#78604b', 6)
  k.at(s * width, 0, s > 0 ? 0 : -depth, (s * Math.PI) / 2, () => {
    paintWall(k, {
      w: depth,
      base: -0.612,
      tops: [
        [0, eaves],
        [half, ridge],
        [depth, eaves],
      ],
      paint: () => stock,
    })
    for (const end of [-0.29, depth + 0.29])
      k.rod(end, fall(0.29) - 0.051, 0.123, half, ridge - 0.047, 0.123, 0.074, '#d4cec0', 4)
  })
  // At the central step the eaves follow the inset wall, exposing a
  // tapering cheek. Each row of boarding dies into the slope.
  const mid = step - 0.227,
    head = fall(-mid) - 0.081
  const boards = Math.ceil((head - ceiling) / 0.163)
  const rise = (head - ceiling) / boards
  for (let i = 0; i < boards; i++) {
    const y = ceiling + (i + 0.5) * rise
    const run = (eaves - y + 0.03) / slope
    k.box(s * 1.165, y, -step + 0.012, 2.331, rise - 0.006, 0.067, trim)
    k.box(s * 2.321, y, (run - step) / 2, 0.05, rise - 0.006, run + step, trim)
  }
  k.box(s * 1.166, (head + ceiling) / 2, -step - 0.054, 2.334, head - ceiling, 0.069, '#9e988e')
  k.rod(s * 2.313, head, -mid, s * 2.313, fall(0.29) - 0.081, 0.29, 0.077, trim, 4)
  if (s > 0) {
    k.cyl(0.009, head / 2 - 0.026, -step + 0.102, 0.046, 0.046, head + 0.226, pipe, 6)
    k.rod(0.009, head - 0.13, -step + 0.102, 0.009, head + 0.021, -mid + 0.052, 0.044, pipe, 6)
  }
}

function rear(k: Kit, h: Unit, stock: Coat, seed: number) {
  const { width, side: s } = h
  const x = (u: number) => (s > 0 ? width - u : u)
  k.at(s > 0 ? width : 0, 0, -depth, Math.PI, () => {
    const high = [opening(x(8.128), 1.409, 1.343), opening(x(4.837), 1.196, 1.357)]
    const door: Hole = { ...opening(x(2.214), 0.921, 0.122), kind: 'door' }
    const holes = [...high, door]
    paintWall(k, {
      w: width,
      base: -0.59,
      tops: [
        [0, eaves],
        [width, eaves],
      ],
      holes: s > 0 ? holes : holes.reverse(),
      paint: () => stock,
    })
    for (const w of high) casement(k, w.x, w.low, w.w, w.top - w.low, -w.deep, 2, 'mixed', trim, seed++)
    k.box(door.x, 1.167, -0.055, door.w, 2.104, 0.102, trim)
    windowGlass(k, door.x, 1.541, 0.006, door.w - 0.139, 1.108, seed)
  })
  if (h !== corner) return
  const { left, right, to } = conservatory
  const w = right - left,
    d = -depth - to,
    x0 = (left + right) / 2,
    z0 = (to - depth) / 2
  k.box(x0, 2.392, z0, w + 0.218, 0.128, d + 0.178, trim)
  k.box(x0, 0.069, z0, w, 0.251, d, 'stone:#857965')
  for (const sign of [-1, 1]) {
    k.at(x0 + (sign * w) / 2, 0, z0, (sign * Math.PI) / 2, () => {
      k.box(0, 0.293, 0, d, 0.817, 0.119, 'brick:#875a44')
      casement(k, 0, 0.683, d, 1.682, 0, 3, 'plain', trim, 117)
    })
    k.at(x0 + (sign * (w - 0.746)) / 2, 0, to, Math.PI, () => {
      k.box(0, 0.303, 0, 0.757, 0.827, 0.126, 'brick:#875a44')
      casement(k, 0, 0.681, 0.75, 1.674, 0, 1, 'plain', trim, 120)
    })
  }
  k.at(x0, 0, to, Math.PI, () => casement(k, 0, 0.171, w - 1.492, 2.186, 0, 2, 'plain', trim, 122))
  // Air-source heat pump and flue in the garden photograph.
  k.at(5.845, 0, -8.586, Math.PI, () => {
    k.box(0, 0.132, 0, 1.162, 0.278, 0.524, 'stone:#817d73')
    k.box(0, 0.594, 0, 1.117, 0.768, 0.468, 'metal:#a3a399')
    k.cyl(-0.167, 0.582, 0.246, 0.316, 0.316, 0.05, '#403e38', 14, Math.PI / 2)
    k.cyl(-0.167, 0.582, 0.282, 0.083, 0.083, 0.051, '#605d5a', 8, Math.PI / 2)
    k.cyl(-0.396, 2.964, -0.48, 0.062, 0.062, 1.16, trim, 7)
  })
}

function draw(h: Unit, seed: number) {
  return (k: Kit, site: Feature) => {
    // Neighbours share a single ridge even on the falling ground.
    const lift = k.scope === 'building' ? 0 : terrainHeight(h.x, h.z) - foundationLevel(site)
    const stock = coat(
      ['gault:#b68e63:#b8a389:.51', 'gault:#ac845c:#b09473:.61', 'gault:#b68a5e:#bfa487:.67'][
        Math.floor(seed / 2) % 3
      ]
    )
    k.at(h.x, lift, h.z, h.yaw, () => {
      frontage(k, h, stock, seed)
      rear(k, h, stock, seed)
      roof(k, h, stock)
    })
  }
}

export default {
  homes: Object.fromEntries(units.map((h, i) => [h.id, draw(h, i)])),
  *paint(k) {
    yield* paintYard(k, gardens)
    meshFence(k, wire, 1.042, '#71695b', '#48483e')
    yield
    along(k, rails, 1.625, (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2])
        k.box(x, 0.405, 0, 0.098, 0.965, 0.096, 'wood:#78634c')
      for (const y of [0.344, 0.746]) k.box(0, y, 0.042, size, 0.098, 0.059, 'wood:#7a6852')
    })
  },
} satisfies Place
