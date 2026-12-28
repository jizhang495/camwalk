import type { Kit } from '../kit'
import { collegeGlazing } from './collegeGlazing'
import { arch, panel, rakes, saddle } from './pembrokeCourts'

// W. D. Caröe's Pitt Building. Roger Kidd's 19 March 2014 view shows
// the steps below the oriels, the splayed lights and the twin pediments.
// https://www.geograph.org.uk/photo/3899478
export const red = 'brick:#c8b6af:#8c7663:0.96'
export const slate = 'slate:#948c82'
export const stone = 'portland:#f5e9d2'
export const oldStone = 'portland:#bda98c'
export const iron = 'metal:#433e38'
const cap = 'brick:#99847f:#725f54:0.9'

// One opening including its stone jambs. The leading sits behind both
// the vertical mullions and the outer face of each canted light.
export function lights(k: Kit, x: number, y: number, w: number, h: number, n: number) {
  const jamb = 0.106
  const pitch = (w - jamb) / n
  const mid = y + h / 2
  for (let i = 0; i <= n; i++) {
    const u = x + (i - n / 2) * pitch
    k.box(u, mid, -0.066, jamb, h, 0.164, stone)
    if (i === n) continue
    collegeGlazing(k, u + pitch / 2, mid, -0.067, pitch - jamb + 0.004, h - 0.23, {
      style: 'leaded',
      seed: u * 11 + y * 17,
      cols: Math.max(2, Math.round((pitch - jamb) / 0.22)),
      rows: Math.round((h - 0.23) / 0.28),
      // The high oriels catch the open sky. The lower side lights look
      // along the street and reflect the shaded buildings opposite.
      skyRows: y > 6 ? (n === 4 ? 3 : 2) : y > 4 && n > 1 ? 1 : 0,
    })
  }
  k.box(x, y + 0.063, -0.043, w + 0.044, 0.126, 0.235, stone)
  k.box(x, y + h - 0.058, -0.055, w, 0.116, 0.187, stone)
}

export function gate(k: Kit, x: number, step: number, top: number) {
  const r = 1.49,
    spring = step + 2.04,
    rise = 0.77,
    z = -0.398
  // A closed pair of leaves below the recessed fan. Both the arch and
  // its curved soffit stop at the back of the visible recess.
  arch(k, x, spring, z, 2 * r, rise, '#433c35', 16)
  const count = 16
  for (let i = 0; i < count; i++) {
    const point = (j: number, depth: number): [number, number, number] => [
      x - r * Math.cos((j * Math.PI) / count),
      spring + rise * Math.sin((j * Math.PI) / count),
      depth,
    ]
    const a = point(i, 0),
      b = point(i + 1, 0)
    k.tri(a, b, [b[0], top, 0], red)
    k.tri(a, [b[0], top, 0], [a[0], top, 0], red)
    k.tri(a, point(i, z), point(i + 1, z), cap, [
      [a[0], 0],
      [a[0], -z],
      [b[0], -z],
    ])
    k.tri(a, point(i + 1, z), b, cap, [
      [a[0], 0],
      [b[0], -z],
      [b[0], 0],
    ])
    const w = (2 * r) / count
    k.box(
      x + (i + 0.5 - count / 2) * w,
      (step + spring) / 2,
      z,
      w - 0.006,
      spring - step,
      0.081,
      ['#48403a', '#514944', '#59514b', '#453d39'][i % 4]
    )
  }
  k.box(x, step + 1, z + 0.047, 0.06, 2.01, 0.05, iron)
  k.box(x - 0.089, step + 1.007, z + 0.071, 0.118, 0.219, 0.035, 'metal:#8c785a')
  k.box(x - 0.102, step + 1.021, z + 0.105, 0.04, 0.139, 0.047, iron)
  k.box(x, spring, z + 0.049, 2 * r, 0.083, 0.057, '#6a5d4e')
  k.box(x, spring + rise + 0.16, 0.028, 0.345, 0.434, 0.127, stone)
  for (const side of [-1, 1]) {
    const u = x + side * r
    k.box(u + side * 0.055, (step + spring) / 2, z / 2, 0.11, spring - step, -z, red)
    k.box(u + side * 0.23, spring, 0.006, 0.47, 0.164, 0.092, oldStone)
    for (const y of [step + 0.56, spring - 0.12]) {
      k.box(x + (side * r) / 2, y, z + 0.055, r - 0.047, 0.104, 0.047, iron)
      for (let i = 1; i < 6; i++)
        k.box(x + (side * i * r) / 6, y, z + 0.084, 0.031, 0.031, 0.019, 'metal:#776852')
    }
  }
  k.box(x, step - 0.025, z / 2, 2 * r, 0.095, -z + 0.105, oldStone)
}

// A steep brick gable behind each pediment and above the smaller pairs.
// Cap the pitched sides with narrow, pale stone rakes and a ball finial.
export function gable(k: Kit, x: number, width: number, spring: number, rise: number, h: number) {
  const apex = spring + rise
  k.box(x, (h + spring) / 2 - 0.055, -1.68, width, spring - h + 0.11, 2.99, red)
  for (const s of [-1, 1]) {
    const z = s === 1 ? 0 : -3.16
    k.tri([x - (s * width) / 2, spring, z], [x + (s * width) / 2, spring, z], [x, apex, z], red)
  }
  // Keep the long UV axis parallel to the ridge. On a rotated rake
  // box the slate courses would run straight downhill to the gutter.
  k.at(x, 0, -1.58, Math.PI / 2, () => saddle(k, 0, 0, spring, 3.16, width / 2, rise, slate))
  rakes(k, x, spring, width, rise, 0.351, 0.022, 0.19, stone)
  for (const s of [-1, 1]) k.box(x + s * (width / 2 - 0.022), spring - 0.05, 0.01, 0.262, 0.164, 0.347, stone)
  k.box(x, apex + 0.073, 0, 0.202, 0.211, 0.219, stone)
  k.cyl(x, apex + 0.264, 0, 0.053, 0.092, 0.211, oldStone, 8)
  k.ball(x, apex + 0.432, 0, 0.089, 0.1, 0.089, stone)
}

// The lead line and moulding continue round each canted bay.
export function stringCourse(k: Kit, x: number, w: number) {
  k.box(x, 6.678, -0.048, w, 0.149, 0.242, stone)
  k.box(x, 6.742, 0.038, w, 0.052, 0.161, stone)
  k.box(x, 6.796, 0.037, w, 0.047, 0.173, 'metal:#787775')
}

// Keep the main face and short side lights at their own angles. A single
// bay has a narrow corbel, three lights below and four in the attic.
export function oriel(k: Kit, x: number, h: number) {
  const depth = 0.71
  const cant = (front: number, back: number, draw: (width: number, side: boolean) => void) => {
    k.at(x, 0, depth, 0, () => draw(front, false))
    const run = (back - front) / 2
    for (const s of [-1, 1])
      k.at(x + (s * (front + run)) / 2, 0, depth / 2, s * Math.atan2(depth, run), () =>
        draw(Math.hypot(depth, run), true)
      )
  }
  // The corbel is carried by a central pier split by a narrow light.
  k.box(x, 0.872, -0.018, 0.74, 0.877, 0.205, stone)
  for (const s of [-1, 1]) k.box(x + s * 0.261, 2.203, -0.008, 0.218, 1.786, 0.19, stone)
  panel(k, x, 2.244, 0.046, 0.307, 1.639, '#332e29')
  for (let i = 1; i < 6; i++) panel(k, x, 1.425 + i * 0.273, 0.052, 0.307, 0.019, iron)
  k.box(x, 3.152, -0.014, 0.74, 0.188, 0.204, stone)
  k.box(x, 3.256, 0.098, 0.998, 0.108, 0.282, oldStone)
  k.box(x, 3.402, 0.171, 1.28, 0.188, 0.42, stone)
  k.box(x, 3.548, 0.198, 1.83, 0.118, 0.518, oldStone)
  k.box(x, 3.714, 0.253, 2.12, 0.259, 0.686, stone)
  k.box(x, 3.879, 0.328, 2.489, 0.134, 0.789, stone)
  cant(2.25, 3.11, (w, side) => {
    panel(k, 0, 4.246, 0, w, 0.612, red)
    lights(k, 0, 4.552, w, 2.071, side ? 1 : 3)
    stringCourse(k, 0, w + 0.062)
    panel(k, 0, 7.41, 0, w, 1.35, red)
  })
  // The upper bay spreads beyond the lower light. Corbel out in brick.
  for (const side of [-1, 1])
    for (let i = 0; i < 5; i++)
      k.box(x + side * (1.043 + i * 0.048), 7.677 + i * 0.09, 0.344, 0.361, 0.094, 0.782, i % 2 ? red : cap)
  cant(2.84, 3.42, (w, side) => lights(k, 0, 8.083, w, 1.687, side ? 1 : 4))
  gable(k, x, 3.42, 9.728, 2.643, h)
  k.tri([x - 1.51, 9.77, 0.725], [x + 1.51, 9.77, 0.725], [x, 10.464, 0.725], stone)
  k.box(x, 9.775, 0.366, 3.045, 0.118, 0.879, stone)
  rakes(k, x, 9.77, 3.014, 0.698, 0.824, 0.342, 0.109, 'metal:#8c9190')
  rakes(k, x, 9.744, 3.107, 0.731, 0.13, 0.766, 0.112, stone)
}

// Individual shafts rise above a common brick base. The roof grid
// smooths these thin stacks, so use the street silhouette for the tops.
export function stack(k: Kit, x: number, z: number, h: number, top: number, pitch = 0.697) {
  const shoulder = top - 1.91
  k.box(x, (h + shoulder) / 2, z, 3 * pitch + 0.089, shoulder - h, 1.27, red)
  k.box(x, shoulder - 0.077, z, 3 * pitch + 0.179, 0.173, 1.35, cap)
  for (const i of [-1, 0, 1]) {
    const u = x + i * pitch,
      v = z + (i === 0 ? -0.19 : 0.098),
      y = top - i * 0.061
    k.box(u, (shoulder + y) / 2, v, pitch - 0.012, y - shoulder, 0.908, red)
    k.box(u, y - 0.119, v, pitch + 0.015, 0.105, 0.961, cap)
    k.box(u, y - 0.021, v, pitch + 0.036, 0.069, 1.021, red)
    k.box(u, y + 0.013, v, pitch - 0.186, 0.034, 0.793, '#352f29')
  }
}
