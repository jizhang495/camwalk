import { cap, dress, topBays } from '../guildhallBays'
import type { Kit } from '../kit'
import { disc, ring } from '../regional/judgeParts'
import { masonry, opening, panel, stroke } from './botolphMasonry'
import { both, brass, iron, ivory, roundHead } from './peasHillFronts'

const shade = 'honedStone:#937959'
const sash = '#e1deda'
const stone = 'honedStone:#ceb58f'
const ink = '#312926'
const head = 2.41

function arch(k: Kit, x: number, y: number, r: number, door = false) {
  roundHead(k, x, y, r, r, 0.13, 'glass:#47433d', sash)
  ring(k, x, y, 0.145, r + 0.067, r + 0.25, dress, 16, Math.PI)
  ring(k, x, y, 0.151, r + 0.067, r + 0.094, shade, 16, Math.PI)
  ring(k, x, y, 0.16, r + 0.106, r + 0.136, stone, 16, Math.PI)
  if (door) {
    ring(k, x, y, 0.17, r + 0.232, r + 0.281, stone, 16, Math.PI)
    k.cyl(x, y + r + 0.17, 0.185, 0.153, 0.081, 0.363, cap, 5)
  } else {
    ring(k, x, y, 0.142, r * 0.7, r * 0.7 + 0.024, sash, 12, Math.PI)
    for (const s of both)
      stroke(k, x + s * r * 0.35, y + r * 0.614, x + s * r * 0.5, y + r * 0.868, 0.143, 0.025, sash)
  }
}

function libraryLight(k: Kit, x: number, sill: number, y: number, clear: boolean) {
  const w = 1.39
  const h = y - sill
  const mid = (sill + y) / 2
  arch(k, x, y, w / 2)
  panel(k, x, mid, 0.113, w, h, clear ? 'plateGlass:#a6bdba' : 'glass:#596267')
  for (const s of both) {
    k.box(x + s * 0.725, mid, 0.124, 0.079, h, 0.065, sash)
    k.box(x + s * 0.86, y - 0.05, 0.125, 0.27, 0.124, 0.129, stone)
  }
  for (const v of [sill + 0.034, mid, y]) k.box(x, v, 0.139, w, 0.044, 0.047, sash)
  k.box(x, sill - 0.051, 0.144, w + 0.31, 0.114, 0.238, cap)
}

// Wheeler Street entrance when occupied by Jamie's Italian. The stonework
// survives the change of tenant. The upper cartouche is simplified.
// https://www.geograph.org.uk/photo/3044678
function portico(k: Kit, step: number) {
  const base = step + 0.064
  const bottom = Math.max(0.578, base + 0.643)
  k.box(0, step - 0.012, 0.176, 1.817, 0.192, 0.351, dress)
  arch(k, 0, head, 0.732, true)
  k.sign(0, head + 0.242, 0.188, 1.226, 0.195, 'Giggling Squid', 'transparent', '#f3d28a', 0, { border: false })
  k.box(0, head - 0.013, 0.152, 1.61, 0.098, 0.109, sash)
  for (const s of both) {
    const x = s * 0.38
    k.at(x, 0, 0.168, 0, () =>
      masonry(k, 0.76, base, head - 0.058, ink, [opening(0, 0.589, bottom, head - 0.154, 0.066)], '#504639')
    )
    panel(k, x, (bottom + head - 0.154) / 2, 0.104, 0.589, head - 0.154 - bottom, 'plateGlass:#acb8b8')
    k.box(x, (base + bottom) / 2, 0.182, 0.536, bottom - base - 0.183, 0.042, '#473d33')
    k.box(s * 0.104, base + 1.153, 0.214, 0.029, 0.566, 0.069, brass)
    k.box(s * 0.918, (head + step) / 2, 0.166, 0.31, head - step, 0.187, dress)
    k.box(s * 0.924, head - 0.025, 0.194, 0.384, 0.137, 0.239, cap)
    const u = s * 1.31
    const foot = step + 0.451
    k.box(u, step + 0.217, 0.227, 0.512, 0.47, 0.471, dress)
    k.cyl(u, (foot + 3.29) / 2, 0.322, 0.16, 0.201, 3.29 - foot, stone, 12)
    for (const v of [foot, foot + 0.074, 3.207, 3.287]) k.cyl(u, v, 0.322, 0.24, 0.24, 0.064, cap, 12)
    for (const t of both) {
      disc(k, u + t * 0.143, 3.322, 0.56, 0.118, stone)
      ring(k, u + t * 0.143, 3.322, 0.564, 0.039, 0.07, shade)
    }
    k.box(s * 0.942, step + 1.43, 0.297, 0.234, 0.401, 0.08, iron)
    panel(k, s * 0.942, step + 1.43, 0.339, 0.181, 0.32, ivory)
  }
  k.box(0, 3.535, 0.31, 3.205, 0.266, 0.555, dress)
  k.box(0, 3.533, 0.557, 1.842, 0.31, 0.14, stone)
  k.sign(0, 3.531, 0.634, 1.499, 0.133, 'FREE  LIBRARY', 'transparent', '#725b42', 0, { border: false })
  k.box(0, 3.722, 0.331, 3.338, 0.096, 0.611, shade)
  for (let i = -12; i <= 12; i++) k.box(i * 0.13, 3.782, 0.619, 0.078, 0.09, 0.085, cap)
  k.box(0, 3.873, 0.375, 3.516, 0.131, 0.731, stone)
  k.box(0, 4.183, 0.241, 2.551, 0.517, 0.342, cap)
  k.sign(0, 4.168, 0.421, 1.129, 0.148, 'A. D.  1884', 'transparent', '#775e44', 0, { border: false })
  k.box(0, 4.861, 0.216, 2.117, 0.851, 0.286, dress)
  k.tri([-1.218, 5.282, 0.363], [1.218, 5.282, 0.363], [0, 5.79, 0.363], stone)
  for (const s of both) {
    k.box(s * 0.612, 5.539, 0.372, 1.386, 0.091, 0.181, cap, 0, 0, s * -0.392)
    ring(k, s * 0.694, 4.879, 0.425, 0.174, 0.249, stone)
    disc(k, s * 0.592, 5.135, 0.429, 0.147, cap)
  }
  k.cyl(0, 4.902, 0.424, 0.373, 0.195, 0.602, stone, 6)
  for (const x of [-0.151, 0.151]) disc(k, x, 4.995, 0.782, 0.052, shade, 8)
}

// The arched sashes and yellow brick belong to the Free Library, unlike
// the bronze windows and ashlar base of the later Guildhall next door.
export function libraryFront(k: Kit, w: number, h: number, base: number, pitch: number, step: number) {
  const slots = Array.from({ length: 7 }, (_, i) => pitch * (i + 0.5) - w / 2)
  const cuts = slots
    .slice(1, 5)
    .map((x, i) => opening(x, i === 1 ? 1.52 : 1.412, i === 1 ? step : 0.579, head, 0.115))
  k.at(0, 0, 0.063, 0, () => masonry(k, w, base, h, 'gault:#d4c39a:#b6a07a:0.87', cuts, shade))
  for (const [i, x] of slots.entries()) {
    if (i === 2) k.at(x, 0, 0, 0, () => portico(k, step))
    else {
      libraryLight(k, x, 0.579, head, i >= 1 && i <= 4)
      libraryLight(k, x, 4.277, 6.679, false)
    }
    if (i === 1 || i === 3) {
      k.box(x, 0.652, 0.195, 1.229, 0.14, 0.216, iron)
      for (let j = -6; j <= 6; j++) {
        const u = x + j * 0.086
        const y = 0.81 + 0.044 * Math.cos(j * 3.39)
        for (const s of both) {
          k.tri(
            [u, 0.713, 0.209],
            [u + 0.087, 0.713, 0.202],
            [u + s * 0.092, y + 0.147, 0.224],
            s > 0 ? '#4e6c43' : '#82914c'
          )
        }
        disc(k, u, y, 0.268, 0.059, j % 3 ? '#eaa3ad' : '#ddd3c6', 6)
      }
    }
    topBays(k, x, Math.min(pitch * 0.57, 1.916), i + 1)
  }
  for (const y of [3.776, 7.907]) k.box(0, y, 0.114, w, 0.151, 0.202, cap)
}

// Single black leaf, narrow sidelights and planted trellises.
// https://www.geograph.org.uk/photo/6714523
export function sushiFront(k: Kit, step: number) {
  const black = 'enamel:#18181a'
  const base = step + 0.067
  const sill = Math.max(0.552, base + 0.784)
  const top = head - 0.251
  k.box(0, step - 0.012, 0.151, 1.647, 0.201, 0.298, dress)
  panel(k, 0, head + 0.292, 0.069, 1.527, 0.595, dress)
  arch(k, 0, head, 0.732, true)
  k.box(0, head + 0.279, 0.174, 0.297, 0.297, 0.049, '#b22e38', 0, 0, Math.PI / 4)
  for (const s of both)
    stroke(k, -0.133, head + 0.279 + s * 0.039, 0.416, head + 0.279 - s * 0.015, 0.206, 0.017, ivory)
  k.box(0, head - 0.123, 0.135, 1.589, 0.253, 0.169, black)
  k.sign(0, head - 0.126, 0.227, 1.392, 0.108, 'STICKS | N | SUSHI', 'transparent', '#f5d798', 0, {
    border: false,
  })
  k.box(0, (base + sill) / 2, 0.146, 1.526, sill - base, 0.144, black)
  panel(k, 0, (sill + top) / 2, 0.119, 1.517, top - sill, 'plateGlass:#a0b4b4')
  for (const s of both) {
    for (const side of [0.507, 0.735]) k.box(s * side, (base + top) / 2, 0.172, 0.067, top - base, 0.132, black)
    k.box(s * 0.931, (step + head) / 2, 0.1, 0.33, head - step, 0.13, dress)
    k.box(s * 0.941, head - 0.057, 0.114, 0.363, 0.152, 0.169, cap)
    const x = s * 1.04
    k.box(x, step + 0.245, 0.27, 0.406, 0.511, 0.343, black)
    for (const d of both) k.box(x + d * 0.152, step + 1.183, 0.214, 0.022, 1.43, 0.031, black)
    for (let i = 0; i < 7; i++) {
      const y = step + 0.562 + i * 0.217
      k.box(x, y, 0.222, 0.364, 0.022, 0.032, black)
      for (const d of both) {
        const u = x + 0.143 * Math.sin(i * 0.994)
        k.tri(
          [u, y - 0.062, 0.249],
          [u + d * 0.108, y + 0.063, 0.313],
          [u, y + 0.173, 0.265],
          i % 2 ? '#4d6a39' : '#688343'
        )
      }
    }
  }
  k.box(0, (sill + top) / 2, 0.172, 1.464, 0.035, 0.06, black)
  k.box(0.39, base + 0.695, 0.263, 0.027, 0.799, 0.033, brass)
  k.box(0.461, base + 1.084, 0.263, 0.167, 0.029, 0.033, brass)
  k.box(-1.61, base + 1.3, 0.107, 0.39, 0.527, 0.114, black)
  panel(k, -1.61, base + 1.26, 0.166, 0.267, 0.321, ivory)
  for (let i = 0; i < 6; i++)
    panel(k, -1.61, base + 1.363 - 0.039 * i, 0.168, i % 3 ? 0.201 : 0.133, 0.009, ink)
}
