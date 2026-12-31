import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { opening, type Site } from '../regional/gwydirParts'
import { pave } from '../regional/placeParts'
import { cup } from '../regional/shopProps'
import { panel } from '../wallPanel'
import { clearPane, norfolkDoor } from './norfolkJoinery'

const white = '#ecebe6'
const black = '#302e2b'
const metal = 'metal:#bdb7aa'
const brick = 'stock:#d8c29f:#a2947d:0.76'

// Mr Ignavy, 9 April 2026, https://www.geograph.org.uk/photo/8298170
// The left brick pier carries each successive step. There is no second
// support or solid wall where the walk turns towards the next shop.
export function coveredWalk(k: Kit, s: Site, corner = false) {
  const w = s.width,
    [ex, ez] = s.ring[0]
  const finish = 'render:#f1f2ee'
  k.box(w / 2, 2.875, -3.5, w + 0.053, 0.41, 7.1, finish)
  if (!corner) k.box(ex / 2, 2.882, (ez - 7.05) / 2, -ex, 0.396, 7.05 + ez, finish)
  for (let i = 0; i < (corner ? 25 : 21); i++) k.box(w / 2, 2.668, -0.133 * i, w, 0.008, 0.007, '#cecbbc')
  k.box(0.41, 1.244, -0.2425, 0.82, 2.862, 0.485, brick)
  k.box(w / 2, 3.029, 0.065, w, 0.092, 0.06, white)
  k.rod(0.04, 2.982, 0.103, w * 0.73, 2.931, 0.101, 0.009, black, 4)
  k.rod(w * 0.73, 2.931, 0.101, w - 0.02, 2.988, 0.103, 0.009, black, 4)
  if (k.scope !== 'district') return
  // Both neighbours derive the same boundary from their shared map vertex.
  // Stop just inside the existing pavement, running obliquely to the shops.
  const outer = (p: Vec2): Vec2 => {
    const [x, z] = s.map(...p)
    const run = (-79.86 + 0.197 * (x - 1306.19) - z) / (1 - 0.197 * 0.225)
    return s.local([x + 0.225 * run, z + run])
  }
  const west: Vec2[] = corner
    ? [
        [-2.1, 1.62],
        [-2.1, -7.11],
        [0.05, -7.11],
        [0.05, -3.34],
      ]
    : [outer(s.ring[0]), [ex, ez - 3.36], [0.05, ez - 3.36], [0.05, -3.07]]
  pave(k, [...west, [w, corner ? -3.34 : -3.07], outer(s.ring[3])], 0.004, 'flags:#b29e83', ([x, z]) => [
    x * 0.73,
    z * 0.73,
  ])
  pave(
    k,
    [
      [0, 0.025],
      [w, 0.025],
      [w, 0.392],
      [0, 0.392],
    ],
    0.015,
    'setts:#ab997e'
  )
  if (corner) return
  terrain(k, () => {
    for (let i = 0; i < 30; i++) k.box(0.39 + (i + 0.5) * 0.154, 0.013, -2.895, 0.151, 0.02, 0.186, '#504743')
  })
}

type Front = {
  door: number
  frame: string
  base: number
  pier: string
  flat: string
  floor: string
  plaster: string
  stall?: string
  leaf?: string
  kickplate?: number
  privacy?: boolean
  flatNumber?: string
}

// The painted piers are the datum. The glass sits about 18 cm behind
// them, with a further recess to the glazed leaf. All doors remain shut.
function windows(
  k: Kit,
  { door, frame, base, stall = frame, leaf = frame, kickplate = 0.447, privacy }: Front
) {
  for (const [a, b] of [
    [0.39, door - 0.43],
    [door + 0.43, 5.01],
  ]) {
    const x = (a + b) / 2,
      w = b - a
    k.box(x, (base - 0.18) / 2, -0.318, w, base + 0.18, 0.294, stall)
    k.box(x, base, -0.314, w, 0.062, 0.412, frame)
    for (const u of [a + 0.023, b - 0.023])
      k.box(u, (base + 2.01) / 2, -0.177, 0.046, 2.01 - base, 0.106, frame)
    k.box(x, 1.994, -0.177, w, 0.044, 0.106, frame)
    const low = privacy ? 1.4 : base + 0.025
    panel(k, x, (low + 1.98) / 2, -0.189, w - 0.072, 1.98 - low, clearPane)
    if (privacy) {
      panel(k, x, (base + low) / 2, -0.19, w - 0.072, low - base, 'glass:#bac7c9')
      k.box(x, low, -0.18, w, 0.034, 0.064, frame)
    }
  }
  for (const side of [-1, 1]) k.box(door + 0.448 * side, 1.018, -0.253, 0.04, 1.976, 0.247, frame)
  k.box(door, 0.017, -0.313, 0.867, 0.224, 0.29, '#49413c')
  norfolkDoor(k, opening(door, 0.855, 0.13, 2.024, 0.361), 1.962, leaf, kickplate, 1.891)
  k.box(door, 0.134, -0.758, 0.803, 0.011, 0.609, '#383532')
}

// Separate entrance to the flat, under a dark fanlight. The house
// numbers are visible beside Eko and Fu in the reference photographs.
function flatDoor(k: Kit, w: number, { flat, flatNumber }: Front) {
  const span = w - 5.43,
    x = w - span / 2
  k.box(x, 1.24, -0.087, span + 0.02, 2.88, 0.128, white)
  k.box(x, 1.097, -0.004, span - 0.084, 1.932, 0.052, flat)
  for (let i = 1; i < 7; i++)
    k.box(x + ((i - 3.5) * (span - 0.089)) / 7, 1.09, 0.024, 0.009, 1.929, 0.007, black)
  k.box(x, 2.38, -0.011, span - 0.1, 0.495, 0.05, 'glass:#485052')
  k.box(x, 0.068, -0.004, span, 0.14, 0.182, '#5d5550')
  if (flatNumber)
    k.sign(x, 1.817, 0.036, 0.235, 0.143, flatNumber, 'transparent', '#ead4a1', 0, { border: false })
  k.box(x + span * 0.355, 1.056, 0.058, 0.04, 0.098, 0.065, metal)
  k.box(x, 0.91, 0.041, 0.254, 0.055, 0.024, 'metal:#a9997e')
}

// A shallow, enclosed room. The stock, furniture and fittings are
// individual to each business. Set them out from the two outer piers.
export function recessedShop(k: Kit, s: Site, front: Front, fit: (k: Kit) => void) {
  coveredWalk(k, s)
  const { pier, plaster, floor } = front
  const [left, step] = s.ring[0]
  const corner = step - (s.site.id === 'w134385097' ? 3.31 : 2.78)
  k.box(left / 2, 1.255, corner - 0.095, -left + 0.196, 2.85, 0.192, 'paintedStock:#ece8dd')
  const side = left + 0.32
  k.box(side, 1.34, corner + 0.01, 0.54, 2.62, 0.036, white)
  for (const [y, h] of [
    [0.49, 0.55],
    [1.43, 1.086],
    [2.37, 0.448],
  ])
    panel(k, side, y, corner + 0.032, 0.436, h, 'glass:#4c5353')
  k.at(0, 0, -2.78, 0, () => {
    const right = 5.43
    k.box(0.195, 1.237, -0.19, 0.39, 2.866, 0.38, pier)
    k.box(5.22, 1.237, -0.19, 0.42, 2.866, 0.38, pier)
    k.box(2.7, 2.335, -0.308, 4.62, 0.67, 0.233, black)
    k.box(2.7, 2.6, -0.121, 4.62, 0.14, 0.24, white)
    k.box(0.073, 1.237, -2.928, 0.146, 2.866, 5.096, pier)
    k.box(right - 0.079, 1.237, -2.921, 0.158, 2.866, 5.082, pier)
    k.box(2.705, 1.237, -5.463, right, 2.866, 0.11, plaster)
    k.box(2.71, 2.698, -3.005, 5.36, 0.088, 5.08, '#e3dacb')
    k.box(2.709, -0.023, -2.899, 5.23, 0.306, 5.18, floor)
    for (const side of [0.208, 5.21]) k.box(side, 1.38, -2.915, 0.134, 2.548, 5.069, plaster)
    for (const x of [1.33, 3.986])
      for (const z of [-1.189, -3.91]) k.box(x, 2.625, z, 1.239, 0.058, 0.165, 'light:#fff3d9')
    flatDoor(k, s.width, front)
    windows(k, front)
    fit(k)
  })
}

export function shopLights(k: Kit, xs: number[], wide = false) {
  const reach = wide ? 0.71 : 0.57
  k.box(2.68, 2.656, reach, 4.62, 0.022, 0.026, '#cdc9bd')
  for (const x of xs) {
    k.box(x, 2.593, reach, 0.042, 0.119, 0.046, black)
    if (wide) {
      k.box(x, 2.505, reach, 0.282, 0.155, 0.199, black, -0.19)
      k.box(x, 2.427, reach + 0.011, 0.238, 0.012, 0.15, '#efe6ce', -0.19)
    } else {
      cup(k, x, 2.5, reach, 0.032, 0.047, 0.134, black, 8)
      k.cyl(x, 2.434, reach, 0.039, 0.039, 0.009, '#ece5cf', 8)
    }
  }
}

export function cafeTable(k: Kit, x: number, z: number, oak: string, openBack = false) {
  k.box(x, 0.871, z, 0.757, 0.05, 0.747, oak)
  k.box(x, 0.49, z, 0.081, 0.717, 0.081, black)
  k.box(x, 0.152, z, 0.388, 0.042, 0.394, black)
  for (const dir of [-1, 1]) {
    const seat = z + dir * 0.584
    k.box(x, 0.559, seat, 0.443, 0.042, 0.403, oak)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.182, 0.332, seat - dir * 0.16, 0.043, 0.416, 0.043, black)
      k.box(x + s * 0.182, 0.572, seat + dir * 0.161, 0.043, 0.891, 0.043, oak)
    }
    if (openBack)
      for (const y of [0.792, 0.898, 0.985]) k.box(x, y, seat + dir * 0.16, 0.368, 0.044, 0.031, oak)
    else k.box(x, 0.832, seat + dir * 0.17, 0.429, 0.376, 0.05, oak)
  }
  cup(k, x + 0.205, 0.947, z - 0.145, 0.051, 0.035, 0.102, '#e8e2cf', 7)
  cup(k, x + 0.205, 0.995, z - 0.145, 0.042, 0.042, 0.006, '#785342', 7)
}
