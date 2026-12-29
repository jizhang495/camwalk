import type { Kit } from '../kit'
import { wall } from '../regional/trumpingtonRowParts'
import { opening, panel, stroke } from './botolphMasonry'

// The 1960s west link facing the small boat court. Chris Holifield,
// Geograph 8315105, 9 May 2026. Separate from the Lensfield Road door.
const alloy = 'enamel:#d4d3bc',
  bronze = 'metal:#514f47',
  concrete = 'render:#b5a88b',
  jamb = 6.49,
  axis = 8.1,
  span = 2 * (axis - jamb),
  head = 3.417

function bulkhead(k: Kit, x: number, y: number, z: number) {
  const rim = 'enamel:#858980'
  k.cyl(x, y, z, 0.213, 0.213, 0.098, rim, 12, Math.PI / 2)
  k.cyl(x, y, z + 0.054, 0.196, 0.196, 0.061, 'enamel:#e4eee7', 12, Math.PI / 2)
  k.box(x, y, z + 0.094, 0.029, 0.425, 0.045, rim)
}

// Board marks below the render and the little display behind the boat.
// Only the size and position of the plaque are clear. Draw a plain
// hull diagram here, without reproducing the photographed print.
function boatWall(k: Kit) {
  const boards = 43
  for (let i = 0; i < boards; i++) {
    const depth = [0.115, 0.094, 0.119, 0.1, 0.106][i % 5]
    k.box(
      ((i + 0.5) * jamb) / boards,
      0.018,
      depth / 2 - 0.015,
      jamb / boards,
      1.31,
      depth,
      i % 3 === 1 ? 'render:#9d967f' : 'render:#a9a089'
    )
  }
  k.box(jamb / 2, 0.728, 0.06, jamb, 0.11, 0.162, concrete)
  k.at(4.155, 1.319, 0.086, 0, () => {
    const ink = '#456066'
    k.box(0, 0, -0.043, 1.275, 0.855, 0.086, 'metal:#98a4a1')
    panel(k, 0, 0, 0.007, 1.23, 0.806, 'enamel:#e3ece7')
    panel(k, 0, 0.323, 0.016, 1.186, 0.084, ink)
    panel(k, 0, -0.269, 0.016, 1.113, 0.055, '#9fb1af')
    stroke(k, -0.496, 0.015, -0.34, -0.137, 0.017, 0.033, ink)
    stroke(k, -0.34, -0.137, 0.37, -0.137, 0.017, 0.033, ink)
    stroke(k, 0.37, -0.137, 0.493, 0.015, 0.017, 0.033, ink)
    stroke(k, -0.498, 0.015, 0.495, 0.015, 0.018, 0.026, ink)
    stroke(k, 0.178, 0.019, 0.178, 0.224, 0.018, 0.02, ink)
  })
}

// A single reflective screen, with a short lined vestibule behind it.
// Keep the central leaves closed on the mapped footprint.
function vestibule(k: Kit, sill: number) {
  const h = head - sill,
    mid = (head + sill) / 2
  panel(k, 0, mid, -1.061, span, h, '#655f52', 0.45, 0.83)
  panel(k, -0.044, mid - 0.015, -1.05, 1.854, h - 0.077, 'glass:#455453', 0.62, 0.91)
  for (const x of [-0.954, -0.493, -0.041, 0.414, 0.883])
    k.box(x, mid, -1.016, 0.037, h, 0.054, 'metal:#87918a')
  for (const y of [sill + 0.57, mid, head - 0.442])
    k.box(-0.044, y, -1.014, 1.854, 0.038, 0.057, 'metal:#87918a')
  k.box(0, head - 0.054, -0.704, 1.506, 0.058, 0.203, 'light:#9c9782')
  k.box(1.227, mid, -0.895, 0.539, h, 0.24, 'enamel:#556c68')
  k.box(-1.231, sill + 0.178, -0.73, 0.49, 0.356, 0.429, '#555044')
  panel(k, -1.231, sill + 0.211, -0.506, 0.468, 0.201, '#a23e31')
  for (const x of [-1.459, -1.003]) k.box(x, sill + 0.542, -0.509, 0.034, 0.375, 0.05, alloy)
  k.box(-1.231, sill + 0.733, -0.711, 0.493, 0.033, 0.452, alloy)
  for (const x of [-1.579, -0.846, 0, 0.846, 1.579]) k.box(x, mid, -0.111, 0.044, h, 0.078, bronze)
  for (const y of [sill + 0.038, head - 0.069]) k.box(0, y, -0.093, span, 0.079, 0.113, bronze)
  panel(k, 0, mid, -0.15, span, h, 'plateGlass:#7d928f')
  for (const s of [-1, 1]) {
    k.box(s * 0.129, sill + 1.19, -0.048, 0.029, 0.562, 0.039, 'metal:#b4bcaf')
    for (const y of [sill + 0.94, sill + 1.438]) k.box(s * 0.129, y, -0.095, 0.034, 0.032, 0.104, bronze)
  }
  // Twin rows of manifestation dots, interrupted at the glazing joints.
  for (const y of [sill + 1.14, sill + 1.371])
    for (let i = -7; i < 8; i++)
      if (i !== 0 && Math.abs(i) !== 4) panel(k, i * 0.206, y, -0.137, 0.041, 0.041, '#e1e2d7')
  for (const [i, line] of ['POLAR', 'MUSEUM'].entries())
    k.sign(0.461, sill + 1.646 - i * 0.15, -0.137, 0.535, 0.17, line, 'transparent', '#c8cdc5', 0, {
      border: false,
      weight: 600,
      pixelsPerMetre: 480,
      font: 'Arial, sans-serif',
      tracking: 0.047,
    })
}

function upper(k: Kit, end: number) {
  // Two complete three-by-three groups and a further pair of lights
  // on the short return partly hidden behind the tree.
  const lo = 4.046,
    hi = 6.681,
    h = hi - lo,
    mid = (hi + lo) / 2,
    edges = [0.041, 2.836, jamb, end - 0.07]
  const frames = edges.slice(1).map((u, i) => opening((u + edges[i]) / 2, u - edges[i] - 0.134, lo, hi, 0.142))
  wall(k, [0, end], [4.007, 7.505], alloy, frames, '#9e9b83')
  for (const [i, { x, w, depth }] of frames.entries()) {
    const count = i === 0 ? 2 : 3
    for (let col = 0; col < count; col++) {
      const u = x + ((col + 0.5) / count - 0.5) * w
      const tint = (i + col) % 2 ? 'glass:#586963' : 'glass:#5f645c'
      panel(k, u, mid, -depth, w / count, h, tint, 0.54, 1.05)
    }
    for (let j = 0; j <= count; j++) k.box(x + (j / count - 0.5) * w, mid, -0.07, 0.073, h, 0.15, alloy)
    for (const j of [1, 2]) {
      const y = lo + (j * h) / 3
      k.box(x, y, -0.065, w, 0.089, 0.161, alloy)
      k.box(x, y - 0.046, -0.043, w, 0.022, 0.113, bronze)
    }
    k.box(x, lo - 0.011, -0.022, w + 0.113, 0.099, 0.261, alloy)
  }
  k.box(end / 2, 7.5, 0, end, 0.14, 0.3, alloy)
}

export function polarWest(k: Kit, width: number, sill: number) {
  // The adjoining brick return starts at local 22.9 m behind the
  // street line. Stop the frontage against its face.
  const end = width - 0.1
  wall(k, [0, end], [-0.7, head], 'render:#c9c2a8', [opening(axis, span, sill, head, 1.061)], '#777360')
  k.at(axis, 0, 0, 0, () => vestibule(k, sill))
  boatWall(k)
  for (const x of [0.12, 2.836, jamb - 0.093, axis + span / 2 + 0.091])
    k.box(x, 1.689, 0.052, 0.177, 3.467, 0.156, concrete)
  k.box(end / 2, 3.712, 0.094, end, 0.59, 0.411, concrete)
  k.sign(4.411, 3.706, 0.311, 6.984, 0.445, 'SCOTT POLAR RESEARCH INSTITUTE', 'transparent', '#393938', 0, {
    border: false,
    weight: 600,
    font: 'Arial, sans-serif',
    tracking: 0.043,
    raised: true,
  })
  bulkhead(k, 4.627, 3.114, 0.075)
  bulkhead(k, axis, 3.712, 0.354)
  upper(k, end)
}
