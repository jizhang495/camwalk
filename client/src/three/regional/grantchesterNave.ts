import { terrain, type Kit } from '../kit'
import { archLine, plate, ribbon, tileSlope, type Arch, type Pt } from './bodleyMasonry'
import {
  aisle,
  arcade,
  choir,
  east,
  entry,
  half,
  nave,
  pews,
  piers,
  porch,
  stalls,
} from './grantchesterChurchPlan'

// The 11 August 2023 views along both axes show a single side aisle,
// a gallery under the organ, and a chequered brick walk between oak pews.
// https://www.geograph.org.uk/photo/7565229 and /photo/7565235
const oak = 'weatheredOak:#a1683f'
const dark = 'weatheredOak:#70402a'
const edge = '#b47848'
const plaster = 'render:#efdbb6'
const stone = 'portland:#e2d5bd'
const brass = 'metal:#ecb75e'
const north = Math.PI
const facingEast = Math.PI / 2

// Fit a continuous stone or tile surface over the same ground that the
// walker stands on. This keeps the north threshold flush on sloping ground.
function floor(k: Kit) {
  const tile = (l: number, r: number, b: number, f: number, h: number, tint: string) => {
    const uv: Pt[] = [
      [l, b],
      [l, f],
      [r, f],
      [r, b],
    ]
    for (const [a, c, d] of [
      [0, 1, 2],
      [0, 2, 3],
    ])
      k.tri([uv[a][0], h, uv[a][1]], [uv[c][0], h, uv[c][1]], [uv[d][0], h, uv[d][1]], tint, [
        uv[a],
        uv[c],
        uv[d],
      ])
  }
  tile(0.18, nave - 0.1, -half + 0.24, aisle - 0.22, 0.038, 'flags:#cab59e')
  tile(nave - 0.1, east - 0.2, -choir + 0.2, choir - 0.2, 0.038, 'flags:#e5ccae')
  tile(porch - 1.06, porch + 1.06, entry, -half + 0.24, 0.038, 'flags:#bdab91')
  tile(2.7, nave - 0.1, -0.39, 0.39, 0.045, 'herringbone:#d5ad86')
  for (let i = 0; i < 80; i++) {
    const x = 2.7 + i * 0.2
    for (const side of [-1, 1])
      for (let j = 0; j < 2; j++) {
        const z = side * (0.49 + 0.2 * j)
        tile(x, x + 0.195, z - 0.097, z + 0.097, 0.046, (i + j + Math.floor(i / 4)) % 2 ? '#9a4b36' : '#453936')
      }
  }
  tile(26.42, 28.84, -1.88, 1.88, 0.049, '#934434')
}

function pew(k: Kit, x: number, z: number, length: number) {
  k.box(x, 0.46, z, 0.44, 0.075, length, oak)
  k.box(x - 0.19, 0.69, z, 0.075, 0.51, length, dark, 0, 0, 0.11)
  k.box(x - 0.224, 0.945, z, 0.097, 0.082, length + 0.035, edge)
  k.box(x - 0.19, 0.24, z, 0.07, 0.45, length - 0.04, dark)
  for (const s of [-1, 1]) {
    const end = z + (s * length) / 2
    k.box(x, 0.36, end, 0.49, 0.72, 0.08, oak)
    k.box(x - 0.16, 0.81, end, 0.21, 0.32, 0.089, oak, 0, 0, 0.19)
    k.box(x + 0.07, 0.718, end, 0.36, 0.046, 0.089, edge)
  }
}

// A pointed arch open to the floor, with a deep stone soffit and
// a projecting order on each face.
function arch(k: Kit, a: Arch, span: number, h: number, depth: number, peak = h) {
  const l = a.x - span / 2,
    r = a.x + span / 2
  const head = archLine(a)
  const outline: Pt[] = [
    [l, a.spring],
    [l, h],
  ]
  if (peak > h) outline.push([a.x, peak])
  outline.push([r, h], [r, a.spring], ...head)
  plate(k, outline, [], 0, plaster)
  plate(k, outline, [], -depth, plaster)
  ribbon(k, archLine(a, 0.055), 0.12, -depth, 0.002, stone)
  const mould = archLine(a, 0.079)
  ribbon(k, mould, 0.14, -0.07, 0.07, stone)
  ribbon(k, mould, 0.14, 0.07 - depth, -0.07 - depth, stone)
}

function arcadeWall(k: Kit) {
  k.at(0, 0, arcade + 0.26, 0, () => {
    for (const x of piers.slice(1, -1)) {
      k.cyl(x, 0.78, -0.26, 0.295, 0.315, 3.65, stone, 8)
      k.cyl(x, 2.6, -0.26, 0.407, 0.305, 0.16, stone, 8)
      k.cyl(x, 2.7, -0.26, 0.425, 0.425, 0.073, stone, 8)
      terrain(k, () => k.cyl(x, 0.025, -0.26, 0.31, 0.425, 0.39, stone, 8))
    }
    for (let i = 1; i < piers.length; i++) {
      const x = (piers[i - 1] + piers[i]) / 2
      arch(k, { x, w: 4, sill: 0, spring: 2.73, apex: 4.83 }, 4.57, 5.77, 0.52)
    }
    for (const x of [0.46, nave - 0.46]) k.box(x, 0.78, -0.26, 0.48, 3.94, 0.52, stone)
  })
  k.at(nave, 0, 0, facingEast, () => {
    const chancel = { x: 0, w: 3.92, sill: 0, spring: 4.27, apex: 6.66 }
    arch(k, chancel, half * 2, 5.46, 0.5, 9.97)
    for (const s of [-1, 1]) {
      k.box(s * ((half + 1.96) / 2), 1.53, -0.25, half - 1.96, 5.48, 0.5, plaster)
      k.box(s * 2.014, 1.52, -0.25, 0.115, 5.5, 0.61, stone)
      k.box(s * 2.023, 4.24, -0.25, 0.17, 0.17, 0.75, stone)
    }
  })
}

function roof(k: Kit) {
  // The trusses run back into the wall brackets, clear of the south arcade.
  for (const x of piers) {
    for (const s of [-1, 1]) {
      k.rod(x, 5.46, s * 3.51, x, 9.34, 0, 0.123, dark, 4)
      k.rod(x, 4.87, s * 3.2, x, 7.184, s * 1.95, 0.104, dark, 4)
      k.box(x, 5.24, s * 3.25, 0.165, 1.18, 0.17, dark)
      k.box(x, 4.66, s * 3.25, 0.265, 0.18, 0.29, stone)
      k.box(x, 5.362, s * 3.04, 0.283, 0.114, 0.418, dark)
      k.box(x, 5.461, s * 2.958, 0.156, 0.065, 0.141, 'light:#ffe8ae')
    }
    k.box(x, 8.06, 0, 0.18, 0.21, 2.8, dark)
    k.box(x, 4.36, 5.31, 0.15, 0.16, 3.85, dark, 0.09)
  }
  for (const z of [-2.14, 0, 2.14]) k.box(nave / 2, z ? 6.95 : 9.27, z, nave, 0.19, 0.13, dark)
  for (let i = 1; i < 20; i++)
    for (const s of [-1, 1]) {
      const x = (i * nave) / 20
      k.rod(x, 5.539, s * 3.592, x, 9.645, 0, 0.052, oak, 4)
    }
  // The pitched exterior hides a lower, canted timber ceiling in the
  // chancel. The straight crown is visible over the east window.
  const vault: Pt[] = [
    [-2.61, 5.017],
    [-2.201, 6.093],
    [-1.229, 7.096],
    [-0.603, 7.388],
    [0.603, 7.388],
    [1.229, 7.096],
    [2.201, 6.093],
    [2.61, 5.017],
  ]
  for (let i = 1; i < vault.length; i++) {
    const [a, h] = vault[i - 1],
      [b, H] = vault[i]
    tileSlope(k, [nave, h, a], [east, h, a], [east, H, b], [nave, H, b], 'weatheredOak:#534033')
    for (let j = 0; j < 6; j++) {
      const x = nave + 0.25 + j * 1.91
      k.rod(x, h - 0.041, a, x, H - 0.041, b, 0.065, dark, 4)
    }
  }
}

// Seven timber arches, with a broader and much flatter central opening.
function galleryArch(k: Kit, x: number, width: number) {
  const span = width / 2
  const top = archLine({ x, w: width, sill: 0, spring: 0, apex: span + 0.093 }, 0, 5).map(
    ([u, v]): Pt => [u, 2.036 + (v * 0.315) / (span + 0.093)]
  )
  plate(k, [[x - span, 2.438], [x + span, 2.438], ...top], [], 0.035, oak)
  ribbon(k, top, 0.073, -0.04, 0.081, dark)
  ribbon(k, top, 0.026, 0.081, 0.091, edge)
}

function organ(k: Kit) {
  k.at(2.69, 0, 0, facingEast, () => {
    // Daylight beyond the gallery comes through the shut west glazing.
    k.box(0, 1.068, -2.203, 1.52, 2.41, 0.042, dark)
    for (const s of [-1, 1]) {
      k.box(s * 0.349, 1.329, -2.174, 0.59, 1.128, 0.019, 'light:#f5ebd2')
      k.box(s * 0.349, 0.399, -2.174, 0.59, 0.584, 0.021, oak)
    }
    k.box(0, 2.087, -2.174, 1.326, 0.196, 0.019, 'light:#fff2db')
    galleryArch(k, 0, 1.783)
    k.box(0, 2.48, -1.22, 6.55, 0.17, 2.57, dark)
    k.box(0, 3.03, 0, 6.51, 1.07, 0.18, oak)
    for (const [y, h] of [
      [2.51, 0.095],
      [2.74, 0.047],
      [3.57, 0.081],
    ])
      k.box(0, y, 0.092, 6.55, h, 0.108, edge)
    for (let i = -10; i <= 10; i++) {
      const x = i * 0.304
      k.box(x, 3.14, 0.098, 0.25, 0.695, 0.031, dark)
      k.box(x, 3.13, 0.115, 0.221, 0.661, 0.02, oak)
      k.box(x, 2.625, 0.098, 0.091, 0.09, 0.022, dark, 0, 0, 0.785)
    }
    for (const s of [-1, 1]) {
      k.box(s * 2.1, 1.08, -0.19, 2.31, 2.79, 0.205, s > 0 ? '#a9302c' : '#b48046')
      k.box(s * 2.09, 0.42, -0.024, 2.3, 1.01, 0.16, oak)
      for (let i = 0; i <= 3; i++) {
        const x = s * (0.932 + i * 0.771)
        k.box(x, 1.11, 0.024, 0.083, 2.77, 0.108, dark)
        k.box(x, 2.03, 0.023, 0.14, 0.07, 0.149, edge)
        if (i === 3) continue
        const u = x + s * 0.386
        galleryArch(k, u, 0.684)
        for (let j = 0; j < 3; j++)
          k.box(
            u + (j - 1) * 0.19,
            1.58 + 0.18 * (j % 2),
            -0.075,
            0.15,
            0.265,
            0.023,
            ['#f4eecc', '#ccdcda', '#ddbc93'][j]
          )
      }
    }
    const green = 'enamel:#38443d'
    k.box(0, 5.03, -0.96, 1.93, 3.1, 0.92, green)
    k.box(0, 5.1, -0.472, 1.67, 1.57, 0.05, '#2c241e')
    for (const s of [-1, 1]) {
      k.box(s * 0.886, 5.1, -0.395, 0.115, 3.13, 0.17, green)
      k.box(s * 0.886, 6.66, -0.39, 0.189, 0.105, 0.21, brass)
    }
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.148,
        rise = 1.18 - Math.abs(i) * 0.138
      k.cyl(x, 5.145, -0.375, 0.064, 0.064, 1.43, 'metal:#bfc4a2', 8)
      k.cyl(x, 4.33, -0.375, 0.063, 0.022, 0.207, brass, 8)
      k.cyl(x, 5.98 + rise / 2, -0.394, 0.063, 0.063, rise, 'metal:#75a99a', 8)
      k.box(x, 4.65, -0.311, 0.083, 0.079, 0.023, brass)
    }
    k.box(0, 5.927, -0.379, 1.86, 0.077, 0.206, brass)
  })
}

function chancel(k: Kit) {
  // Paired arches, interlocking lower panels and the stair handrail
  // on the oak pulpit, photographed 11 August 2023 (Geograph 7565218).
  k.at(17.54, 0, -2.17, 0, () => {
    k.box(0, 0.93, 0, 0.99, 1.86, 1, dark)
    for (const y of [0.107, 0.924, 1.897]) k.box(0, y, 0, 1.12, 0.069, 1.11, edge)
    for (const angle of [0, north, -facingEast])
      k.at(0, 0, 0, angle, () => {
        k.box(0, 1.008, 0.511, 0.79, 1.71, 0.026, oak)
        for (const s of [-1, 1]) {
          k.box(s * 0.423, 0.984, 0.534, 0.081, 1.722, 0.078, edge)
          k.box(s * 0.331, 1.278, 0.543, 0.04, 0.611, 0.043, dark)
          k.box(s * 0.331, 1.548, 0.559, 0.102, 0.051, 0.077, edge)
        }
        const head = archLine({ x: 0, w: 0.661, sill: 0.95, spring: 1.52, apex: 1.859 }, 0, 6)
        ribbon(k, head, 0.061, 0.526, 0.581, dark)
        ribbon(k, head, 0.017, 0.58, 0.591, edge)
        k.box(0, 0.519, 0.536, 0.304, 0.654, 0.051, dark)
        k.box(0, 0.519, 0.536, 0.654, 0.261, 0.058, dark)
        k.box(0, 0.519, 0.574, 0.237, 0.438, 0.035, oak)
        k.box(0, 0.519, 0.593, 0.181, 0.365, 0.021, edge)
      })
    for (let i = 0; i < 4; i++) {
      const x = 1.35 - i * 0.24
      k.box(x, 0.11 * (i + 1), 0, 0.25, 0.22 * (i + 1), 0.71, oak)
      k.cyl(x, 0.534 + i * 0.22, 0.36, 0.021, 0.03, 0.755, dark, 6)
    }
    k.rod(1.45, 0.83, 0.36, 0.48, 1.69, 0.36, 0.046, oak)
    k.rod(1.45, 0.22, 0.36, 1.45, 0.83, 0.36, 0.043, dark)
    k.box(-0.33, 2.01, 0, 0.43, 0.078, 0.68, oak, 0, 0, -0.27)
  })
  for (const s of [-1, 1]) {
    for (const x of stalls)
      k.at(x, 0, s * 1.88, s > 0 ? north : 0, () => {
        k.box(0, 0.42, 0.07, 2.35, 0.84, 0.69, dark)
        k.box(0, 1.03, 0.03, 2.35, 0.081, 0.82, edge)
        k.box(0, 0.59, -0.42, 2.35, 1.27, 0.09, oak)
        k.box(0, 0.83, 0.465, 2.28, 0.064, 0.15, '#8b3433')
        for (const u of [-1.12, -0.39, 0.39, 1.12]) k.box(u, 0.53, 0.44, 0.06, 1.05, 0.13, edge)
      })
    k.cyl(27.13, 0.87, s * 1.94, 0.039, 0.057, 1.61, brass, 8)
    k.cyl(27.13, 0.119, s * 1.94, 0.1, 0.25, 0.18, brass, 8)
    k.box(27.13, 1.629, s * 1.94, 0.053, 0.041, 0.62, brass)
    for (const d of [-0.27, 0, 0.27]) k.cyl(27.13, 1.827, s * 1.94 + d, 0.029, 0.03, 0.412, '#f6e6c6', 6)
  }
  k.box(27.91, 0.13, 0, 1.29, 0.23, 2.871, stone)
  k.box(27.91, 0.745, 0, 0.87, 1.018, 2.23, oak)
  k.box(27.91, 1.287, 0, 1.04, 0.08, 2.37, '#ffecd2')
  for (const z of [-0.763, 0, 0.763]) {
    k.box(27.469, 0.779, z, 0.041, 0.801, 0.689, dark)
    k.box(27.441, 0.779, z, 0.031, 0.739, 0.625, oak)
  }
  k.box(28.13, 1.669, 0, 0.047, 0.71, 0.052, brass)
  k.box(28.13, 1.839, 0, 0.05, 0.051, 0.41, brass)
}

function pewCandles(k: Kit) {
  const iron = 'metal:#594838'
  for (const s of [-1, 1]) {
    const z = s * 2.129
    k.cyl(8.142, 0.911, z, 0.024, 0.037, 1.771, iron, 7)
    for (let j = -2; j <= 2; j++) {
      const h = 2.044 - Math.abs(j) * 0.055
      const v = z + j * 0.179
      k.rod(8.142, 1.58, z, 8.142, h - 0.153, v, 0.012, iron, 5)
      k.cyl(8.142, h - 0.074, v, 0.012, 0.012, 0.163, iron, 5)
      k.cyl(8.142, h, v, 0.059, 0.024, 0.044, brass, 7)
      k.cyl(8.142, h + 0.116, v, 0.019, 0.021, 0.212, '#ffedca', 6)
    }
  }
}

export function churchInterior(k: Kit) {
  arcadeWall(k)
  roof(k)
  organ(k)
  terrain(k, () => {
    floor(k)
    chancel(k)
    pewCandles(k)
    for (const x of pews) {
      for (const s of [-1, 1]) pew(k, x, s * 1.92, 2.16)
      pew(k, x, 6.12, 1.54)
    }
    // Tapered stone font at the west end of the south aisle.
    k.cyl(2.69, 0.45, 4.38, 0.266, 0.31, 0.81, stone, 8)
    k.cyl(2.69, 0.895, 4.38, 0.431, 0.318, 0.323, stone, 12)
    k.cyl(2.69, 1.059, 4.38, 0.334, 0.334, 0.012, '#4a433d', 12)
  })
}
