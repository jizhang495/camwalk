import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { sheet, type P3 } from './placeParts'
import { rail, roofLight, zinc } from './ansteyRectory'
import type { timber } from './places/plans/ansteyEast'

type House = (typeof timber)[number]
const wood = 'weatheredOak:#a59480'
const dark = 'metal:#555350'
const sash = 'metal:#888881'
const glazed = 'glass:#67716e'
const trims = ['#b6a48c', '#a49177', '#ac977e', '#968775', '#b4a485', '#93816c']

// Raised cover strips cast narrow shadows across the vertical cladding.
// The windows have deep reveals and project only slightly past the strips.
function boards(k: Kit, l: number, r: number, top: number | ((x: number) => number)) {
  const n = Math.round((r - l) / 0.153)
  for (let i = 0; i < n; i++) {
    const x = l + ((r - l) * (i + 0.5)) / n
    const h = typeof top === 'number' ? top : top(x)
    panel(k, x - 0.036, h / 2, 0.008, 0.033, h, '#65564a')
    // Both edges stand proud of the boards. The reverse and ends
    // are buried in the wall, eaves and plinth.
    const tint = 'weatheredOak:' + trims[(i * 13 + Math.floor(i / 7)) % trims.length]
    panel(k, x, h / 2, 0.036, 0.047, h, tint)
    for (const side of [-1, 1]) {
      const u = x + side * 0.0235
      const z = side < 0 ? 0 : 0.036
      const a: P3 = [u, 0, z],
        c: P3 = [u, h, 0.036 - z]
      k.tri(a, [u, 0, 0.036 - z], c, tint)
      k.tri(a, c, [u, h, z], tint)
    }
  }
}

// A single stair is visible behind the tall court light in Agnese
// Sanvito's photograph. Keep the return flight behind a real pane.
// Both runs, their landing and the rear lining fit in the first bay.
const stairWidth = 2.443
const stairLight = 10.476
const stairDepth = 1.929

function staircase(k: Kit) {
  const lining = 'matte:#cdc5ac'
  const grain = 'weatheredOak:#c7b893'
  const width = stairWidth - 0.078,
    half = width / 2
  for (const side of [-1, 1])
    k.box(side * (half - 0.017), 2.585, -stairDepth / 2, 0.034, 4.944, stairDepth, lining)
  k.box(0, 2.585, -stairDepth, width, 4.944, 0.058, 'matte:#948d78')
  k.box(0, 4.996, -stairDepth / 2, width, 0.085, stairDepth, lining)
  k.box(0, 0.032, -stairDepth / 2, width, 0.161, stairDepth, grain)
  const rise = 0.198,
    run = 0.222,
    landing = 0.423
  const y = 0.111 + rise * 7
  k.box((half + landing) / 2, y - 0.073, -0.931, half - landing, 0.146, 1.829, grain)
  for (const side of [-1, 1]) {
    const z = side > 0 ? -0.484 : -1.381
    for (let j = 0; j < 7; j++) {
      const x = landing - (j + 0.5) * run,
        top = y + (side > 0 ? -j : j + 1) * rise
      k.box(x, top - 0.034, z, run + 0.029, 0.068, 0.833, grain)
      k.box(x - side * 0.079, top - rise / 2, z, 0.04, rise, 0.826, '#877865')
      if (j % 2 === 0) k.box(x, top + 0.375, z + side * 0.376, 0.036, 0.833, 0.036, grain)
    }
    const x = landing - run * 3.5,
      mid = y - side * rise * 3.5
    k.box(
      x,
      mid - 0.089,
      z + 0.392,
      Math.hypot(run * 7, rise * 7),
      0.163,
      0.072,
      lining,
      0,
      0,
      side * Math.atan2(rise, run)
    )
    k.rod(
      x - run * 3.5,
      mid + 0.877 - side * rise * 3.5,
      z + side * 0.376,
      x + run * 3.5,
      mid + 0.877 + side * rise * 3.5,
      z + side * 0.376,
      0.034,
      grain,
      5
    )
  }
  k.box(-1.063, y + 7 * rise - 0.138, -0.987, 0.148, 0.273, 1.864, lining)
}

function opening(
  k: Kit,
  x: number,
  base: number,
  w: number,
  top: number,
  type: 'fixed' | 'door' | 'stair' = 'fixed'
) {
  const door = type === 'door'
  const mid = (base + top) / 2,
    h = top - base
  panel(k, x, mid, 0.064, w, h, door ? '#686560' : type === 'stair' ? 'plateGlass:#a1b7be' : glazed)
  const frame = door ? '#65594b' : sash
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.029), mid, 0.071, 0.058, h, 0.081, frame)
  k.box(x, top - 0.037, 0.074, w, 0.074, 0.074, dark)
  k.box(x, base + 0.02, 0.089, w + 0.041, 0.043, 0.136, frame)
  if (door) {
    for (let i = 1; i < 6; i++) panel(k, x + w * (i / 6 - 0.5), mid, 0.068, 0.008, h - 0.176, '#4e4a43')
    k.box(x + 0.374, 1.005, 0.099, 0.022, 0.315, 0.069, 'metal:#bbb9b0')
  } else if (h > 3.1) k.box(x, 2.281, 0.083, w, 0.094, 0.044, sash)
}

function rain(k: Kit, x: number) {
  k.cyl(x, 2.665, 0.117, 0.049, 0.049, 5.482, 'metal:#cacac0', 8)
  for (const y of [0.929, 3.922]) k.box(x, y, 0.107, 0.134, 0.04, 0.154, rail)
}

function entry(k: Kit, x: number) {
  opening(k, x, 0.094, 0.979, 2.217, 'door')
  k.box(x - 0.861, 1.314, 0.131, 0.342, 0.397, 0.229, 'metal:#756f59')
  k.box(x - 0.861, 1.428, 0.254, 0.311, 0.04, 0.038, dark)
  k.box(x - 0.681, 2.029, 0.098, 0.113, 0.112, 0.134, '#cbc7b6')
}

// The two photographs look along different sides of the same court.
// One pair has narrow stair lights. The other has two storeys of glass
// between the entrances. The far halves are laid out by reflection.
function courtSide(k: Kit, [l, r]: House['front'], stair: boolean) {
  const w = (r - l) / 2
  if (stair) {
    const x = l + stairLight
    boards(k, l, x - stairWidth / 2, 5.372)
    boards(k, x + stairWidth / 2, r, 5.372)
    k.at(x, 0, 0, 0, () => staircase(k))
  } else boards(k, l, r, 5.372)
  for (const side of [-1, 1]) {
    const at = (u: number) => (side === 1 ? l + u : r - u)
    opening(k, at(1.772), 0.116, 2.254, 2.212)
    opening(k, at(1.772), 3.943, 1.271, 5.019)
    rain(k, at(3.357))
    opening(k, at(4.581), 0.106, 0.421, 2.212)
    opening(k, at(5.277), 3.943, 1.114, 5.019)
    entry(k, at(stair ? 6.673 : 7.171))
    if (stair) opening(k, at(stairLight), 0.113, stairWidth, 5.057, side === 1 ? 'stair' : 'fixed')
    else {
      opening(k, at(8.349), 2.819, 1.275, 5.019)
      opening(k, at(10.598), 0.109, 2.273, 2.211)
      opening(k, at(11.566), 2.819, 0.654, 5.019)
    }
    opening(k, at(w - 1.154), 0.102, 0.871, 2.178, 'door')
    panel(k, at(w - 1.273), 4.978, 0.048, 0.323, 0.218, rail)
    for (let j = -2; j <= 2; j++) panel(k, at(w - 1.273), 4.977 + j * 0.032, 0.054, 0.294, 0.011, '#2c3033')
  }
  k.rod(l - 0.061, 5.422, 0.142, r + 0.062, 5.422, 0.142, 0.073, rail, 7)
  k.box(l + w, 5.341, 0.051, 2 * w, 0.139, 0.148, '#716859')
}

function gardenSide(k: Kit, w: number) {
  boards(k, -w, 0, 5.129)
  const gap = w / 8
  for (let j = 0; j < 8; j++) {
    const x = -gap * (j + 0.5)
    opening(k, x, 4.022, 1.379, 5.064)
    opening(k, x, 0.115, 2.371, 2.447)
  }
  k.rod(-w - 0.08, 5.191, 0.147, 0.078, 5.191, 0.147, 0.068, rail, 7)
}

// The survey resolves a shallow ridge over the front doors, then
// a valley and a higher ridge behind it. The garden side has eight
// inset rooflights and three short zinc boxes breaking the skyline.
function roof(k: Kit, [l, r, b, f]: House['front'], garden: boolean, stair = false) {
  const top = garden ? 7.622 : 6.311
  const front = garden ? 5.661 : 5.467
  const rear = garden ? 5.237 : 5.661
  const ridge = garden ? -5.935 : -2.789
  const w = r - l,
    x = l + w / 2,
    base = Math.min(front, rear) - 0.073
  function wall(a: number, c: number, front = f) {
    k.box((a + c) / 2, (base - 0.38) / 2, (b + front) / 2, c - a, base + 0.38, front - b, wood)
  }
  if (stair) {
    const u = l + stairLight,
      h = stairWidth / 2 - 0.039
    wall(l, u - h)
    wall(u - h, u + h, -stairDepth)
    wall(u + h, r)
    k.box(u, (base + 5.057) / 2, -stairDepth / 2, 2 * h, base - 5.057, stairDepth, wood)
    k.box(u, -0.133, -stairDepth / 2, 2 * h, 0.492, stairDepth, wood)
  } else wall(l, r)
  for (const u of [l, r]) {
    const end: P3[] = [
      [u, base, b],
      [u, base, f],
      [u, front, f],
      [u, top, ridge],
      [u, rear, b],
    ]
    sheet(k, u === l ? end : end.reverse(), wood)
    const side = u === l ? -1 : 1
    k.at(u, 0, 0, (side * Math.PI) / 2, () => {
      boards(k, side < 0 ? b : -f, side < 0 ? f : -b, (x) => {
        const z = -side * x
        const slope = z > ridge ? (top - front) / (f - ridge) : (top - rear) / (ridge - b)
        return top - Math.abs(z - ridge) * slope - 0.078
      })
    })
    for (const [v, y] of [
      [b, rear],
      [f, front],
    ])
      k.rod(u, y, v, u, top, ridge, 0.103, rail, 4)
  }
  for (const [s, v, y] of [
    [1, f, front],
    [-1, b, rear],
  ]) {
    const slope = (top - y) / Math.abs(v - ridge)
    const outside = garden ? s < 0 : s > 0
    k.at(x, 0, v, s > 0 ? 0 : Math.PI, () => {
      k.box(0, (base + y) / 2, 0, w, y - base, 0.032, wood)
      const d = Math.abs(v - ridge)
      const over = outside ? 0.136 : 0
      const band = (a: number, c: number, lift: number, finish: string) =>
        sheet(
          k,
          [
            [a, y - over * slope + lift, over],
            [c, y - over * slope + lift, over],
            [c, top + lift, -d],
            [a, top + lift, -d],
          ],
          finish
        )
      band(-w / 2 - 0.087, w / 2 + 0.087, 0, zinc)
      if (outside) {
        const n = Math.round(w / 0.485)
        for (let j = 0; j < n; j++) {
          const u = w * (j / n - 0.5)
          band(u, u + 0.017, 0.019, '#777c79')
        }
        if (garden)
          for (let j = 0; j < 8; j++)
            roofLight(k, w * ((j + 0.5) / 8 - 0.5), y + slope * 0.764, -0.764, 1.402, 0.789, slope)
      }
    })
  }
  k.box(x, top, ridge, w + 0.13, 0.061, 0.129, rail)
  if (garden)
    for (const u of [l + 0.839, x, r - 0.856]) {
      k.box(u, top - 0.016, ridge, 1.578, 0.731, 0.746, zinc)
      k.box(u, top + 0.348, ridge, 1.644, 0.061, 0.791, rail)
    }
}
export function timberHouse(k: Kit, pair: House) {
  const { front, back } = pair
  roof(k, front, false, pair.stair)
  roof(k, back, true)
  courtSide(k, front, pair.stair)
  k.at(0, 0, back[2], Math.PI, () => gardenSide(k, back[1]))
}
