import type { Kit } from '../kit'
import { plate, rect } from './magdaleneRiver'
import { pierced, type Hole } from './quaysideParts'
import { staffordBoard } from './staffordHouse'
import { lead, glass } from './bridgeRow'

// No. 12, Round Church Street. John Sutton’s view from the east shows the
// extra level, bowed white bay, blue sign and three frosted teaching lights.
// https://www.geograph.org.uk/photo/8361780 (7 July 2026)
const brick = 'stock:#dabb8b',
  frame = 'enamel:#543929',
  cap = 'metal:#73675d',
  white = 'matte:#eee8d9'

function casement(k: Kit, x: number, y: number, w: number, h: number, z = 0.048, tint = glass) {
  k.box(x, y, z, w, h, 0.101, frame)
  k.box(x, y, z + 0.052, w - 0.11, h - 0.13, 0.025, tint)
  k.box(x, y - h / 2 - 0.006, z + 0.037, w + 0.09, 0.064, 0.162, frame)
}

// A shallow bow over a low, straight plinth. Its depth is constrained
// by the footway. The glazing follows the same arc as the white render.
function bow(k: Kit, x: number, base: number, span = 0.397) {
  const radius = 2.565,
    n = 6
  const edge = (i: number) => {
    const a = ((2 * i) / n - 1) * span
    return [x + radius * Math.sin(a), 0.044 + radius * (Math.cos(a) - Math.cos(span))]
  }
  const bottom = base + 0.929
  for (let i = 0; i < n; i++) {
    const [l, p] = edge(i),
      [r, q] = edge(i + 1),
      w = Math.hypot(r - l, q - p)
    k.at((l + r) / 2, 0, (p + q) / 2, Math.atan2(p - q, r - l), () => {
      k.box(0, (bottom + 8.462) / 2, -0.006, w + 0.014, 8.462 - bottom, 0.048, white)
      k.box(0, bottom, -0.064, w + 0.012, 0.079, 0.262, cap)
      k.box(0, 9.882, 0.028, w + 0.006, 2.724, 0.014, glass)
      for (const y of [8.492, 10.897, 11.262]) k.box(0, y, 0.034, w + 0.019, 0.095, 0.099, frame)
      k.box(-w / 2, 9.907, 0.058, 0.056, 2.854, 0.095, frame)
      k.box(0, 11.348, 0.032, w + 0.043, 0.139, 0.229, lead)
    })
  }
}

// The projected glazing wraps the corner as far as the brick shaft.
// Estimate the short return from Sutton’s oblique July photograph.
export function classroomReturn(k: Kit, foot: number) {
  const width = 3.736
  k.box(width / 2, 10.05, -0.332, width, 2.717, 0.736, brick)
  k.box(width / 2, 11.407, -0.267, width + 0.018, 0.091, 0.796, lead)
  bow(k, 0.804, foot, 0.301)
  k.box(0.006, 4.671, 0.013, 0.116, 7.546, 0.092, white)
  k.box(0.016, 9.897, 0.077, 0.088, 2.854, 0.123, frame)
  for (const y of [3.143, 5.987, 9.411]) {
    casement(k, 2.341, y, 0.803, 1.369, 0.084)
    k.box(2.341, y + 0.741, 0.069, 0.927, 0.129, 0.163, 'stock:#bfa477')
    k.box(2.341, y - 0.743, 0.081, 0.965, 0.079, 0.199, cap)
  }
  k.box(2.338, 10.643, 0.083, 0.815, 0.579, 0.116, frame)
  k.box(2.338, 10.648, 0.138, 0.706, 0.521, 0.023, glass)
  k.box(3.368, (foot + 11.882) / 2, 0.059, 0.627, 10.21 - foot, 0.094, white)
  k.box(3.368, 11.118, 0.058, 0.627, 0.157, 0.182, cap)
  for (const x of [0.222, 1.461]) k.box(x, foot + 0.493, 0.074, 0.079, 1.113, 0.143, 'metal:#65593e')
}

function access(k: Kit, { x, sill, w, h }: Hole) {
  // The inspection puts classrooms here, with reception at No. 15.
  // Frosted glazing and the short view into the lobby keep the rooms private.
  k.at(x, sill, 0, 0, () => {
    k.box(0, -0.058, -0.811, w + 0.541, 0.108, 2.011, 'flags:#b1a793')
    k.box(0, h + 0.038, -0.921, w + 0.541, 0.09, 2.141, white)
    k.box(0, h / 2, -1.971, w + 0.541, h + 0.102, 0.142, '#59504b')
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 + 0.218), h / 2, -1.023, 0.124, h + 0.05, 1.993, white)
      k.box(s * (w / 2 - 0.036), h / 2, -0.143, 0.081, h, 0.121, frame)
      k.box(0, h / 2 + s * (h / 2 - 0.042), -0.143, w, 0.113, 0.134, frame)
    }
    plate(k, rect(-w / 2 + 0.031, 0.027, w / 2 - 0.032, h - 0.028), [], 'plateGlass:#779398', -0.157)
    k.box(-0.16, h / 2, -0.151, 0.052, h, 0.101, frame)
    k.cyl(0.004, 0.961, -0.042, 0.017, 0.017, 0.527, 'metal:#bbab8e', 8)
    k.box(0.005, 0.96, -0.108, 0.104, 0.094, 0.129, 'metal:#a99c8d')
    k.box(0, h + 0.062, 0.184, w + 0.498, 0.097, 0.418, 'metal:#c39756')
    k.box(0, h + 0.148, 0.022, w + 0.488, 0.147, 0.088, cap)
    k.box(w / 2 + 0.168, 1.248, 0.043, 0.208, 0.286, 0.068, '#284572')
    k.box(w / 2 + 0.168, 1.254, 0.078, 0.097, 0.031, 0.016, '#e5d6a8')
  })
}

export function staffordClassrooms(k: Kit, w: number, base: number, foot: number) {
  const start = 6.654,
    span = w - start,
    mid = start + span / 2,
    door = { x: 10.585, sill: foot + 0.102, w: 1.187, h: 2.35 }
  pierced(k, rect(start, base, w, 8.816), [door], brick, 0.186)
  k.box(mid, 10.04, -1.714, span, 2.663, 3.5, brick)
  k.box(mid, 11.402, -1.777, span + 0.117, 0.097, 3.707, lead)
  for (const x of [7.379, 8.363, 9.347]) casement(k, x, foot + 1.617, 0.982, 1.464, 0.057, 'glass:#aec3c6')
  k.box(8.361, foot + 2.426, 0.089, 3.028, 0.111, 0.166, frame)
  for (const x of [7.425, 8.897]) casement(k, x, 4.086, 0.793, 1.48)
  k.box(7.523, 5.354, 0.046, 1.728, 0.061, 0.08, 'stock:#af926a')
  for (const x of [8.663, 11.254]) k.box(x, 4.312, 0.046, 0.052, 2.11, 0.07, 'stock:#af926a')
  k.box(9.951, 5.354, 0.046, 2.632, 0.061, 0.08, 'stock:#af926a')
  for (const x of [9.892, 10.069]) k.box(x, 4.838, 0.049, 0.066, 0.251, 0.039, '#63503a')
  for (const x of [7.285, 8.794, 10.361]) casement(k, x, 7.339, 0.837, 1.519)
  k.box(11.017, 7.282, 0.085, 0.659, 0.093, 0.216, lead)
  k.box(mid, 8.701, 0.155, span + 0.048, 0.226, 0.48, cap)
  for (let i = 0; i < 5; i++) casement(k, 7.179 + i * 0.94, 9.979, 0.947, 1.927, 0.069, 'glass:#71899a')
  k.box(9.06, 9.611, 0.188, 4.692, 0.061, 0.102, lead)
  access(k, door)
  staffordBoard(k, 10.555, foot + 3.851)
  bow(k, w - 1.202, foot)
  for (const x of [w - 0.185, w - 1.327]) k.box(x, foot + 0.471, 0.061, 0.087, 1.102, 0.125, 'metal:#6c5b40')
}
