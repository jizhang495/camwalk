import type { Kit } from '../kit'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { archLine, archRing, archTop, block, plate, ribbon } from '../regional/bodleyMasonry'
import { coat } from '../regional/homeFinish'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// St Athanasios from Hartington Grove. N Chadwick, 26 June 2021,
// https://www.geograph.org.uk/photo/7163664. The two gable windows,
// stepped corner piers, dormer and side porch are visible together.
// The plan and the intersecting roofs are in w338966910.
const dress = 'stone:#c8c3b7'
const masonry = coat('brick:#714d40').tint
const arch = coat('brick:#623f34').tint
const lead = 'metal:#494440'
const glass = 'glass:#4b585d'
const dark = 'leaded:#3f4249'
const frame = 'weatheredOak:#85685a'
const cap = 'honedStone:#837868'
const surround = 'honedStone:#cfbfa3'

// Five slender lights. The middle pair of mullions runs all the way
// up to the hood. The other two fork above the small pointed heads.
function greatWindow(k: Kit, north: boolean) {
  const a = north
    ? { x: 0, w: 3.62, sill: 2.56, spring: 4.97, apex: 7.01 }
    : { x: 0, w: 3.13, sill: 3.12, spring: 4.87, apex: 6.68 }
  const { sill, spring, w } = a
  const pitch = w / 5
  plate(k, archRing(a, 0.09), [], 0.043, dark)
  ribbon(k, archLine(a, 0.175), 0.217, -0.013, 0.117, arch)
  ribbon(k, archLine(a), 0.138, 0.036, 0.169, dress)
  for (let i = -2; i <= 2; i++) {
    const x = i * pitch
    const head = { x, w: pitch - 0.071, spring: spring - 0.141, apex: spring + 0.19, sill }
    ribbon(k, archLine(head, 0, 3), 0.064, 0.048, 0.118, dress)
    for (const t of [0.28, 0.71]) panel(k, x, sill + t * (spring - sill), 0.058, pitch, 0.021, lead)
  }
  for (const s of [-1, 1]) {
    block(k, (s * w) / 2, sill - 0.07, spring, 0.156, 0.006, 0.168, dress)
    const inner = s * pitch * 0.5
    block(k, inner, sill, archTop(a, inner), 0.118, 0.035, 0.155, dress)
    const fork = s * pitch * 1.5
    block(k, fork, sill, spring + 0.29, 0.097, 0.04, 0.135, dress)
    for (const branch of [0.89, 2.07]) {
      const end = s * pitch * branch
      ribbon(
        k,
        [
          [fork, spring + 0.23],
          [fork + 0.18 * (end - fork), spring + 0.52],
          [end, archTop(a, end)],
        ],
        0.083,
        0.042,
        0.128,
        dress
      )
    }
    block(k, s * (w / 2 + 0.077), spring - 0.15, spring + 0.087, 0.228, 0, 0.203, cap, true)
  }
  k.box(0, sill - 0.118, 0.102, w + 0.341, 0.238, 0.284, dress)
  const slit = north ? 7.84 : 7.58
  block(k, 0, slit - 0.34, slit + 0.34, 0.285, 0, 0.119, cap, true)
  panel(k, 0, slit, 0.126, 0.093, 0.504, '#413a33')
}

function shoulders(k: Kit, w: number) {
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.464)
    block(k, x, -0.153, 3.12, 0.945, -0.087, 0.343, masonry)
    block(k, x, 3.12, 6.173, 0.824, -0.148, 0.264, masonry)
    // The two weathered offsets have a sheltered lip below the wash.
    block(k, x, 3.028, 3.178, 0.991, -0.12, 0.388, cap, true)
    k.box(x, 3.197, 0.287, 0.992, 0.103, 0.233, cap, 0.48)
    block(k, x, 5.32, 5.603, 0.878, -0.106, 0.315, cap, true)
    k.box(x, 5.62, 0.246, 0.879, 0.086, 0.176, cap, 0.42)
    block(k, x, 6.129, 6.573, 0.893, -0.378, 0.32, dress, true)
    for (let j = -2; j <= 2; j++) panel(k, x + j * 0.14, 6.34, 0.327, 0.064, 0.263, lead)
    k.box(x, 6.594, -0.025, 1.038, 0.104, 0.842, cap)
  }
}

// A row of low, four-light windows under the long tiled slope.
function aisle(k: Kit, w: number, base: number) {
  const bay = w / 3
  for (let i = -1; i <= 1; i++) {
    const x = i * bay
    const pitch = (bay - 0.89) / 4
    panel(k, x, 1.974, 0.043, pitch * 4, 1.21, dark)
    for (let j = -2; j <= 2; j++)
      block(k, x + j * pitch, 1.34, 2.624, j % 2 ? 0.067 : 0.094, 0.01, 0.161, dress)
    k.box(x, 1.288, 0.088, pitch * 4 + 0.212, 0.151, 0.269, cap)
    k.box(x, 2.619, 0.071, pitch * 4 + 0.147, 0.106, 0.195, frame)
  }
  for (const s of [-1, 1]) {
    block(k, (s * bay) / 2, base, 1.234, 0.682, -0.03, 0.381, arch)
    block(k, (s * bay) / 2, 1.234, 2.795, 0.533, 0, 0.229, masonry)
    k.box((s * bay) / 2, 1.263, 0.158, 0.692, 0.199, 0.431, arch, 0.31)
  }
}

// The dormer cuts into the roof 2.5 m back from the aisle front.
// Its shallow bowed hood returns into the slope behind the glazing.
function dormer(k: Kit) {
  k.at(0.71, 5.122, -2.421, 0, () => {
    const half = 1.429
    const crown = (x: number) => 1.265 - 0.126 * x * x
    panel(k, 0, 0.478, 0.036, half * 2, 1.091, dark)
    for (let i = -4; i <= 4; i++) {
      const x = (i * half) / 4
      block(k, x, -0.047, crown(x), 0.068, -0.043, 0.097, frame)
    }
    for (const s of [-1, 1]) k.box(s * half, 0.422, -0.696, 0.082, 1.175, 1.435, lead)
    k.box(0, -0.062, 0.084, 3.059, 0.103, 0.253, lead)
    k.box(0, -0.012, 0.141, 3.09, 0.041, 0.194, 'metal:#858585', 0.15)
    for (let i = -4; i < 4; i++) {
      const x = 0.397 * i,
        u = x + 0.397,
        y = crown(x),
        v = crown(u)
      sheet(
        k,
        [
          [x, y, 0.172],
          [u, v, 0.172],
          [u, v, -1.839],
          [x, y, -1.839],
        ],
        lead
      )
      sheet(
        k,
        [
          [x, y - 0.081, 0.172],
          [u, v - 0.081, 0.172],
          [u, v, 0.172],
          [x, y, 0.172],
        ],
        lead
      )
      sheet(
        k,
        [
          [x, 0.89, 0.021],
          [u, 0.89, 0.021],
          [u, v, 0.021],
          [x, y, 0.021],
        ],
        frame
      )
    }
  })
}

// Edge 6 faces the path from Hartington Grove. The lettering on the
// red plaque is too small to read. The separate board is in the garden.
function porch(k: Kit, ground: number) {
  k.at(0, ground, 0, 0, () => {
    k.box(0, -0.025, 0.21, 1.94, 0.19, 0.42, cap)
    panel(k, 0, 1.194, 0.032, 1.72, 2.286, '#302722')
    for (const s of [-1, 1]) {
      const x = 0.402 * s
      block(k, x, 0.07, 2.17, 0.783, 0.043, 0.084, frame)
      panel(k, x, 1.685, 0.092, 0.526, 0.755, dark)
      block(k, x, 0.23, 1.053, 0.534, 0.079, 0.109, 'weatheredOak:#715747')
      k.box(x, 1.28, 0.117, 0.591, 0.063, 0.067, frame)
      k.box(0.099 * s, 1.074, 0.153, 0.031, 0.243, 0.036, lead)
      block(k, 0.879 * s, -0.06, 2.395, 0.156, 0.013, 0.223, surround)
      block(k, 1.026 * s, -0.093, 2.427, 0.151, -0.034, 0.293, surround)
      block(k, 1.231 * s, -0.125, 3.079, 0.305, -0.081, 0.364, masonry)
      // Alternate long and short stones tie the jambs into the brick.
      for (const y of [0.37, 0.97, 1.57, 2.17])
        block(k, 1.115 * s, y - 0.148, y + 0.148, 0.342, 0.235, 0.393, surround, true)
    }
    k.box(-0.432, 1.172, 0.126, 0.374, 0.151, 0.031, 'enamel:#b73d35')
    block(k, 0, 2.159, 2.463, 1.713, 0.05, 0.196, frame)
    block(k, 0, 2.35, 2.659, 2.169, 0.017, 0.307, surround, true)
    k.box(0, 2.677, 0.257, 2.298, 0.072, 0.275, cap, 0.12)
    ribbon(
      k,
      [
        [-0.926, 2.36],
        [-0.53, 2.475],
        [0, 2.523],
        [0.53, 2.475],
        [0.926, 2.36],
      ],
      0.129,
      0.152,
      0.426,
      cap
    )
    k.box(0, 2.613, 0.409, 0.246, 0.162, 0.094, lead)
    k.box(0, 3.112, 0.218, 2.918, 0.111, 0.543, arch)
  })
}

// The other elevations are only partially recorded. Retain their
// existing round-headed glazing and estimated fanlight divisions.
function light(k: Kit, x: number, y: number, width: number, straight: number) {
  const r = width / 2,
    head = y + straight
  k.box(x, y + straight / 2, 0.024, width, straight, 0.04, glass)
  k.box(x, y - 0.08, 0.085, width + 0.42, 0.17, 0.23, dress)
  for (const s of [-1, 1]) {
    k.box(x + s * (r + 0.082), y + straight / 2, 0.06, 0.164, straight, 0.12, arch)
    k.box(x + s * (r + 0.082), head - 0.08, 0.091, 0.28, 0.144, 0.21, dress)
    k.box(x + (s * r) / 3, y + straight / 2, 0.057, 0.046, straight, 0.045, lead)
  }
  for (const t of [0.45, 1]) k.box(x, y + t * straight, 0.06, width, 0.05, 0.05, lead)
  const point = (i: number, radius: number, z: number): P3 => [
    x + Math.cos((i * Math.PI) / 12) * radius,
    head + Math.sin((i * Math.PI) / 12) * radius,
    z,
  ]
  for (let i = 0; i < 12; i++) {
    sheet(k, [[x, head, 0.044], point(i, r, 0.044), point(i + 1, r, 0.044)], glass)
    sheet(
      k,
      [point(i, r, 0.115), point(i, r + 0.18, 0.115), point(i + 1, r + 0.18, 0.115), point(i + 1, r, 0.115)],
      i === 5 || i === 6 ? dress : arch
    )
    if (i % 3 === 0 && i) k.rod(x, head, 0.071, ...point(i, r, 0.071), 0.023, lead, 5)
  }
}

export default {
  id: 'w143733426',
  name: 'Greek Orthodox Church of St Athanasios',
  aliases: ['St Athanasios'],
  view: [1851.6, 1780.9, 1848.3, 1791.8, 3.92],
  extra(k, site, h) {
    walls(k, site, h, (face, base, i) => {
      const { w } = face
      k.box(0, 0.26 + base / 2, 0.018, w, 0.52 - base, 0.09, arch)
      if (i === 2 || i === 7) {
        greatWindow(k, i === 7)
        shoulders(k, w)
        return
      }
      if (i === 3) {
        // The pipe descends the return from the high cross-gable gutter.
        const x = 0.29 - w / 2
        k.cyl(x, (6.035 + base) / 2, 0.129, 0.059, 0.059, 6.035 - base, lead, 7)
        k.box(x, 6.036, 0.112, 0.233, 0.191, 0.278, lead)
        for (const y of [0.48, 3.32]) k.box(x, y, 0.088, 0.148, 0.064, 0.22, lead)
        return
      }
      if (i === 0 || i === 4) {
        aisle(k, w, base)
        if (i === 4) {
          dormer(k)
          // A small gabled stop terminates the sloping coping on edge 5.
          k.at(w / 2 - 0.064, 2.922, 0, 0, () => {
            k.box(0, -0.046, 0.031, 0.769, 0.161, 0.332, arch)
            sheet(
              k,
              [
                [-0.34, 0, 0.129],
                [0.34, 0, 0.129],
                [0, 0.519, 0.129],
              ],
              dress
            )
            sheet(
              k,
              [
                [0.34, 0, -0.189],
                [-0.34, 0, -0.189],
                [0, 0.519, -0.189],
              ],
              cap
            )
            ribbon(
              k,
              [
                [-0.36, 0],
                [0, 0.55],
                [0.36, 0],
              ],
              0.103,
              -0.201,
              0.21,
              cap
            )
          })
        }
        return
      }
      if (i === 5) {
        // Stepped coping, short parapet and rainwater head beside the porch.
        k.box(0, 4.284, 0.086, Math.hypot(w, 2.77), 0.116, 0.229, cap, 0, 0, Math.atan2(2.77, w))
        k.box(0, 2.932, 0.105, w + 0.186, 0.122, 0.329, arch)
        k.box(0, 2.814, 0.076, w + 0.104, 0.113, 0.22, masonry)
        k.box(0.169, 2.52, 0.124, 0.279, 0.267, 0.31, lead)
        k.box(0.169, 2.661, 0.132, 0.332, 0.063, 0.332, lead)
        k.cyl(0.169, (2.42 + base) / 2, 0.16, 0.054, 0.054, 2.42 - base, lead, 7)
        k.box(0.169, 0.48, 0.101, 0.137, 0.061, 0.252, lead)
        return
      }
      if (i === 6) return porch(k, threshold(k, site, face, 0))
      if (w < 6) return
      const count = i === 15 ? 3 : 2
      for (let j = 0; j < count; j++) light(k, w * ((j + 0.5) / count - 0.5), 1.53, 1.54, 2.61)
      for (let j = 0; j <= count; j++) {
        const x = (w - 0.62) * (j / count - 0.5)
        const top = i === 15 && j === count ? 3.32 : 4.5
        k.box(x, (top + base) / 2, 0.112, 0.49, top - base, 0.28, masonry)
        k.box(x, top + 0.03, 0.15, 0.56, 0.158, 0.34, dress, 0.24)
        k.box(x, 0.62, 0.154, 0.56, 0.18, 0.37, dress)
      }
    })
  },
} satisfies BuildingDetail
