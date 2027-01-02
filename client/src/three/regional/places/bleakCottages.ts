import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { yawOf } from '../../roadPlan'
import { flatBlocks } from '../homeBlockPaint'
import { coat, panel } from '../homeFinish'
import type { Place } from '../placePainters'
import { glazed, stack } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden } from './plans/bleakCottages'

// RGL, 2016. The later view down the street still shows the high, steep
// gable, with pale stonework outlining a two-storey canted bay.
// https://capturingcambridge.org/coleridge/cherry-hinton-road/bleak-house-193-cherry-hinton-road/
// https://www.geograph.org.uk/photo/7913576
const brick = coat('gault:#cdb887')
const stone = 'stone:#deceb1'
const white = '#e3e0da'
const timber = '#3f3731'
const sash = { frame: white, lights: 1, glass: 'glass:#68717a', sill: stone }

function parapet(k: Kit, y: number, span: number, count: number) {
  k.box(0, y - 0.23, -0.046, span, 0.272, 0.21, stone)
  k.box(0, y - 0.387, -0.018, span + 0.05, 0.061, 0.33, 'stone:#a2937d')
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) / count - 0.5) * span
    k.box(x, y - 0.008, -0.049, 0.188, 0.18, 0.193, stone)
    k.box(x, y + 0.103, -0.041, 0.217, 0.046, 0.224, 'stone:#b09e81')
  }
}

function bayFace(k: Kit, span: number, light: number, teeth: number) {
  panel(k, -span / 2, span / 2, -0.16, 6.79, 0, brick)
  for (const bottom of [0.91, 4.16]) {
    glazed(k, 0, bottom, light, 1.86, { ...sash, transom: light > 1 ? 0.51 : 0.7 })
    k.box(0, bottom + 2.031, -0.006, span + 0.036, 0.318, 0.126, stone)
    k.box(0, bottom + 2.222, 0.006, span + 0.058, 0.065, 0.163, 'stone:#ab9b85')
    k.box(0, bottom - 0.062, 0.018, span + 0.048, 0.109, 0.151, stone)
  }
  parapet(k, 6.9, span, teeth)
}

function bay(k: Kit) {
  const a = 0.855
  const b = 0.968
  const depth = 0.808
  for (const s of [-1, 1])
    k.at(s * (a + b / 2), 0, depth / 2, s * Math.atan2(depth, b), () =>
      bayFace(k, Math.hypot(b, depth), 0.62, 3)
    )
  k.at(0, 0, depth, 0, () => bayFace(k, a * 2, 1.21, 4))
  k.tri([-a - b, 6.74, 0], [-a, 6.74, depth], [a, 6.74, depth], '#514e4c')
  k.tri([-a - b, 6.74, 0], [a, 6.74, depth], [a + b, 6.74, 0], '#514e4c')
  glazed(k, 0, 7.03, 0.99, 1.58, { ...sash, transom: 0.65, lintel: stone })
  // The recessed triangular panel has a short horizontal head.
  for (const s of [-1, 1]) {
    k.box(s * 1.38, 8.084, 0.04, 3.76, 0.125, 0.131, brick.tint, 0, 0, -s * 0.958)
    k.box(s * 2.48, 6.54, 0.051, 0.33, 0.175, 0.124, brick.tint)
  }
  k.box(0, 9.619, 0.047, 0.77, 0.114, 0.122, brick.tint)
}

function porch(k: Kit) {
  glazed(k, 1.425, 3.81, 1.19, 0.948, { frame: white, sill: stone })
  // Keep the green valance, omitting the old guest house name. The
  // council report records a change to residential use.
  // https://democracy.cambridge.gov.uk/documents/s40009/170963S73%20-%20Report.pdf
  const cloth = 'matte:#196b60'
  k.box(1.383, 3.012, 0.349, 2.35, 0.076, 0.734, cloth, 0.146)
  k.box(1.383, 2.896, 0.71, 2.35, 0.137, 0.054, cloth)
  for (let i = 0; i < 9; i++) k.cyl(0.339 + i * 0.261, 2.827, 0.706, 0.127, 0.127, 0.037, cloth, 8, Math.PI / 2)
  // Upper return is set back behind the lean-to.
  k.at(1.405, 0.19, -2.192, 0, () => {
    panel(k, -1.39, 1.238, 5.712, 7.56, 0, coat('dash:#ac9879'))
    for (const x of [-1.361, -0.671, 0.012, 0.695]) k.box(x, 6.624, 0.036, 0.077, 1.854, 0.072, timber)
    k.box(-0.059, 7.478, 0.026, 2.744, 0.117, 0.092, timber)
    for (const s of [-1, 1]) k.box(s * 0.343, 7.195, 0.032, 0.791, 0.069, 0.072, timber, 0, 0, -s * 0.476)
    glazed(k, 0, 5.79, 1.28, 1.172, { frame: white, sill: stone })
  })
}

function details(k: Kit, b: Feature) {
  const edge = b.points[7]
  k.at(edge[0], 0, edge[1], yawOf(edge, b.points[0]), () => {
    porch(k)
    k.at(5.405, 0, 0, 0, () => bay(k))
    k.at(8.93, 0, 0, 0, () => parapet(k, 3.622, 1.545, 3))
    for (const [x, y] of [
      [2.878, 4.96],
      [7.405, 6.38],
    ])
      k.cyl(x, y / 2, 0.088, 0.043, 0.043, y, x < 3 ? '#433d38' : white, 6)
    k.at(9.196, 0, -2.208, 0, () => glazed(k, 0, 3.79, 0.589, 0.82, { ...sash, transom: 0.71, frame: timber }))
    stack(k, 7.974, -1.012, 6.42, 10.76, 'stock:#dccba8', 1)
    stack(k, 7.23, -3.691, 7.47, 10.31, 'stock:#e5d8af', 3)
  })
}

export default {
  paint: (k) => paintYard(k, garden),
  homes: { w171768709: (k, b) => flatBlocks(k, b, details) },
} satisfies Place
