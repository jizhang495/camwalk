import { panel, sheet, type Point } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { grocerExit } from './sidneyGrocerPlan'

// Hugh Venables, https://www.geograph.org.uk/photo/3363338. The upper
// brickwork stays square. Below it one sweeping cornice spans the gate
// and the windows turn back more tightly around two pale columns.
const frame = 'enamel:#545954'
const ivory = '#f3f1e9'
const stone = 'honedStone:#b1a896'
const glass = 'plateGlass:#91a4ab'
const { turn, setback } = grocerExit
const radius = setback / Math.tan(turn)
const centre = -radius * Math.cos(turn)

// A vertical strip along a circular arc in the gate's frame. Each end
// meets the flat shopfront at the same offset from the street line.
function band(k: Kit, low: number, high: number, offset: number, finish: string, cap = false) {
  const r = radius + offset
  const at = (i: number, y: number): Point => {
    const a = turn * (i / 6 - 1)
    return [r * Math.sin(a), y, centre + r * Math.cos(a)]
  }
  for (let i = 0; i < 12; i++) {
    sheet(k, at(i, low), at(i + 1, low), at(i + 1, high), at(i, high), finish)
    if (cap) {
      k.tri([0, high, centre], at(i, high), at(i + 1, high), finish)
      k.tri([0, low, centre], at(i + 1, low), at(i, low), finish)
    }
  }
}

function curvedWindow(k: Kit, side: number, base: number) {
  const r = 0.35
  const cx = (radius + 0.116 - r) * Math.sin(turn)
  const cz = centre + (radius + 0.116 - r) * Math.cos(turn)
  const at = (i: number, y: number, extra = 0): Point => {
    const a = turn - (i * (turn + 0.52)) / 9
    return [side * (cx + (r + extra) * Math.sin(a)), y, cz + (r + extra) * Math.cos(a)]
  }
  for (let i = 0; i < 9; i++) {
    const a = side < 0 ? i : i + 1,
      b = side < 0 ? i + 1 : i
    sheet(k, at(a, base, 0.074), at(b, base, 0.074), at(b, 0.43, 0.074), at(a, 0.43, 0.074), frame)
    sheet(k, at(a, 0.43, 0.113), at(b, 0.43, 0.113), at(b, 0.46, 0.113), at(a, 0.46, 0.113), frame)
    k.tri([side * cx, 0.46, cz], at(a, 0.46, 0.113), at(b, 0.46, 0.113), frame)
    sheet(k, at(a, 0.46), at(b, 0.46), at(b, 2.54), at(a, 2.54), glass)
  }
  const u = side * cx
  k.box(u, (base + 0.46) / 2, cz, 0.426, 0.46 - base, 0.472, frame)
  k.cyl(u, 1.484, cz + 0.077, 0.144, 0.144, 2.06, '#dbded1', 16)
  for (const y of [0.487, 2.477]) {
    k.cyl(u, y, cz + 0.077, 0.178, 0.178, 0.058, ivory, 16)
    k.cyl(u, y + (y < 1 ? 0.045 : -0.045), cz + 0.077, 0.155, 0.155, 0.029, 'metal:#948665', 16)
  }
}

// Origin at the midpoint of the diagonal, with +Z looking out at the corner.
export function cornerGate(k: Kit, base: number) {
  // Close the underside of the square upper storey over the bow.
  const half = setback * Math.cos(turn)
  k.tri([-half, 3.998, 0], [0, 3.998, setback * Math.sin(turn)], [half, 3.998, 0], ivory)
  band(k, 3.14, 4, 0.2285, ivory)
  band(k, 3.943, 4.047, 0.336, 'metal:#a1a19e', true)
  band(k, 3.11, 3.194, 0.2645, ivory, true)
  band(k, 2.542, 3.11, 0.117, 'glass:#313538')
  band(k, 2.496, 2.59, 0.2045, frame, true)
  k.box(0, 2.819, -0.121, 1.779, 0.61, 0.093, '#3b3c39')
  for (const angle of [-turn, -turn / 2, turn / 2, turn])
    k.box(
      (radius + 0.14) * Math.sin(angle),
      2.846,
      centre + (radius + 0.14) * Math.cos(angle),
      0.064,
      0.568,
      0.079,
      frame,
      0,
      angle
    )
  // The shallow curved step projects beyond the straight kick panel.
  band(k, base, 0.118, 0.028, stone, true)
  k.box(0, 0.195, -0.061, 1.167, 0.182, 0.379, stone)
  k.box(0, 0.288, -0.062, 1.166, 0.029, 0.389, 'metal:#9b9d92')
  for (const side of [-1, 1]) {
    curvedWindow(k, side, base)
    k.box(side * 0.558, 1.397, 0.019, 0.088, 2.231, 0.286, frame)
    k.box(side * 0.478, 1.403, 0.022, 0.082, 2.156, 0.091, frame)
  }
  k.box(0, 2.413, 0.025, 1.039, 0.168, 0.102, frame)
  k.box(0, 0.623, 0.025, 1.037, 0.621, 0.102, frame)
  for (const side of [-1, 1]) {
    k.box(0, 0.623, 0.025 + side * 0.053, 0.898, 0.388, 0.026, '#313735')
    k.box(0, 0.623, 0.025 + side * 0.071, 0.827, 0.318, 0.02, '#535951')
  }
  for (const y of [0.582, 1.327, 2.227]) k.cyl(-0.517, y, 0.087, 0.017, 0.017, 0.115, 'metal:#ac997c', 8)
  k.box(0.48, 1.138, 0.074, 0.042, 0.141, 0.012, 'metal:#ae9673')
  k.cyl(0.48, 1.139, 0.086, 0.019, 0.019, 0.015, '#30312f', 8, Math.PI / 2)
  panel(k, 0, 1.63, 0.025, 0.907, 1.41, glass)
  k.box(0, 1.618, 0.04, 0.251, 0.305, 0.018, '#e5e2d9')
  for (const [i, word] of ['Exit', 'Only'].entries())
    k.sign(0, 1.671 - i * 0.109, 0.051, 0.206, 0.103, word, 'transparent', '#2a3031', 0, {
      border: false,
      height: 0.97,
    })
}
