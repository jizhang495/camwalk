import type { Kit } from '../kit'
import { beam } from '../regional/conduitShell'
import { parking } from '../regional/places/plans/scienceParkGateway'
import { panel } from '../wallPanel'
import { charcoal, silver } from './scienceParkOfficeParts'
import type { BuildingDetail } from './types'

// D09 B005. The TL4560 surface and Bourne's aerial show half-levels
// rather than a single floor across the whole width of the car park.
const concrete = 'castConcrete:#aba9a4',
  finish = 'metal:#e7e6e1',
  screen = 'ribbedMetal:#485567'
const stripe = 'marking:#e8e5d9'
const width = 31.956,
  depth = 71.42,
  top = 12.08,
  half = width / 2

function floors(k: Kit) {
  for (const side of [0, 1]) {
    const x = side * half,
      h = side === 0 ? 11.06 : 9.55
    for (let i = 1; i < (side ? 3 : 4); i++)
      k.box(x + half / 2, h - 3.052 * i - 0.139, -depth / 2, half, 0.278, depth - 0.264, concrete)
    const topSlab = (l: number, r: number, back: number, front: number) => {
      k.box((l + r) / 2, h - 0.139, (back + front) / 2, r - l, 0.278, front - back, concrete)
      k.box((l + r) / 2, h - 0.019, (back + front) / 2, r - l, 0.062, front - back, 'asphalt:#7a7979')
    }
    topSlab(x, side === 0 ? 11.56 : width, -depth + 0.132, -0.132)
    if (!side) {
      topSlab(11.56, half, -depth + 0.132, -66.417)
      topSlab(11.56, half, -61.583, -9.837)
      topSlab(11.56, half, -5.003, -0.132)
    }

    for (const start of [x + 0.43, x + half - 5.261]) {
      const nearWall = start < 1 || start > 26
      const z = nearWall ? -1.381 : -10.375,
        n = nearWall ? 27 : 20
      for (let i = 0; i <= n; i++) k.box(start + 2.41, h + 0.027, z - 2.541 * i, 4.83, 0.015, 0.075, stripe)
      k.box(start + (start === x + 0.43 ? 4.805 : 0), h + 0.026, z - 1.27 * n, 0.065, 0.014, 2.54 * n, stripe)
    }
    for (const z of [-12, -32, -52]) {
      const m = x + half / 2,
        d = side === 0 ? 1 : -1
      k.box(m, h + 0.034, z, 0.103, 0.014, 2.624, stripe)
      k.tri(
        [m + d * 0.56, h + 0.045, z + d * 0.758],
        [m - d * 0.56, h + 0.045, z + d * 0.758],
        [m, h + 0.045, z + d * 1.86],
        stripe
      )
    }
  }
  k.box(half, -0.172, -depth / 2, width, 0.479, depth, 'asphalt:#655f5a')
  for (let i = 0; i <= 9; i++) {
    const z = -1.731 - i * 7.522
    for (const x of [0.578, 15.826, 31.33]) {
      if (x > 31 && Math.abs(z + 16.203) < 3.5) continue
      k.box(x, 5.31, z, 0.247, 10.601, 0.315, charcoal)
    }
  }
  // Two breaks at the ends of the central row connect the top decks.
  for (const z of [-7.42, -64]) {
    beam(k, [11.56, 11.055, z], [20.396, 9.564, z], 0.157, 4.833, 'asphalt:#706d69')
    for (const side of [-1, 1])
      beam(k, [11.56, 11.258, z + side * 2.401], [20.396, 9.767, z + side * 2.401], 0.307, 0.153, silver)
  }
  for (let i = 0; i < 11; i++) {
    const z = -10.365 - 4.635 * i
    k.box(half, 11.614, z, 0.081, 1.151, 0.093, silver)
    k.box(half, 11.49, z - 2.308, 0.082, 0.766, 4.645, 'ribbedMetal:#a7aba9')
  }
}

function hexagons(k: Kit) {
  // Deep folded surrounds over the stair core. The reflected colours
  // vary slightly behind the screen in Maple's finished elevation.
  for (let row = 0; row < 9; row++) {
    for (let i = 0; i < 5 - (row % 2); i++) {
      const x = 13.916 + i * 1.016 + (row % 2) * 0.508,
        y = 10.872 - row * 0.88
      const tint = ['glass:#264569', 'glass:#1e3c60', 'glass:#314f71'][(i + 2 * row) % 3]
      for (let j = 0; j < 6; j++) {
        const a = ((j + 0.5) * Math.PI) / 3,
          b = a + Math.PI / 3
        const ax = x + Math.cos(a) * 0.552,
          ay = y + Math.sin(a) * 0.552
        const bx = x + Math.cos(b) * 0.552,
          by = y + Math.sin(b) * 0.552
        k.tri([x, y, 0.028], [ax, ay, 0.028], [bx, by, 0.028], tint)
        beam(k, [ax, ay, 0.102], [bx, by, 0.102], 0.034, 0.185, 'metal:#535a63')
      }
    }
  }
}

// Open slatted infill exposes the half-decks between the solid blades.
function infill(k: Kit, x: number, w: number, y = 0) {
  const h = top - y,
    n = Math.ceil(w / 0.463)
  for (let j = 0; j < n; j++) panel(k, x + ((j + 0.5) * w) / n, y + h / 2, -0.381, (w / n) * 0.574, h, screen)
  const rows = Math.ceil(h / 0.381)
  for (let j = 0; j <= rows; j++) panel(k, x + w / 2, y + (h * j) / rows, -0.375, w, 0.042, screen)
}

function stair(k: Kit, east: boolean) {
  k.box(half, 6.049, -2.162, 7.263, 12.397, 4.337, 'metal:#425679')
  k.box(half, 12.283, -2.168, 7.289, 0.091, 4.375, silver)
  k.box(17.867, 1.179, 0.038, 1.797, 2.382, 0.085, charcoal)
  for (const d of [-1, 1]) {
    k.box(17.867 + d * 0.419, 1.198, 0.087, 0.794, 2.165, 0.033, 'metal:#222934')
    k.box(17.867 + d * 0.18, 1.352, 0.11, 0.116, 0.702, 0.026, 'glass:#637885')
    k.box(17.867 + d * 0.072, 1.039, 0.159, 0.045, 0.344, 0.075, silver)
  }
  k.box(17.867, 2.464, 0.309, 1.932, 0.119, 0.776, charcoal)
  k.box(17.867, 2.727, 0.135, 0.154, 0.223, 0.149, 'light:#f4f1da')
  k.box(19.07, 1.721, 0.059, 0.273, 0.194, 0.077, silver)
  if (east) hexagons(k)
  for (const s of [-1, 1]) {
    const x = s === 1 ? 19.596 : 0
    infill(k, x, 12.36)
    for (const [u, w] of [
      [1.077, 2.154],
      [3.457, 1.48],
      [5.215, 0.867],
      [6.524, 0.642],
      [7.697, 0.538],
      [8.664, 0.389],
      [9.557, 0.25],
      [10.301, 0.226],
      [11.062, 0.212],
    ]) {
      const at = s === 1 ? width - u : u
      k.box(at, 5.884, -0.128, w, 12.39, 0.376, finish)
      for (const y of [2.998, 6.051, 9.104]) panel(k, at, y, 0.065, w, 0.017, 'metal:#9498a0')
      if (w > 1) panel(k, at, 5.884, 0.066, 0.017, 12.39, 'metal:#a0a4ab')
    }
  }
}

function side(k: Kit, entry: boolean) {
  // Leave a drive-width opening centred on w1356684825.
  const slit = entry ? 16.203 : -8
  if (entry) {
    infill(k, 0, slit - 3.41)
    infill(k, slit + 3.41, depth - slit - 3.41)
    infill(k, slit - 3.41, 6.82, 2.734)
    k.box(slit, 2.609, -0.06, 6.937, 0.247, 0.213, 'metal:#c5ad5f')
    k.box(slit - 3.066, 0.69, -0.698, 0.293, 1.256, 0.366, charcoal)
    k.box(slit, 0.972, -0.683, 6.19, 0.122, 0.091, stripe)
    for (let i = -6; i <= 6; i++) k.box(slit + 0.482 * i, 0.972, -0.63, 0.212, 0.123, 0.023, 'enamel:#9d433c')
  } else infill(k, 0, depth)
  for (let i = 0; i < 53; i++) {
    const x = 0.448 + i * 1.356,
      t = 0.5 + 0.5 * Math.cos((4 * Math.PI * x) / depth)
    if (t < 0.202) continue
    const low = Math.abs(x - slit) < 3.632 ? 2.717 : -0.331
    k.box(x, (low + top) / 2, -0.112, 0.135 + 0.871 * t, top - low, 0.303, finish)
  }
}

export default {
  id: 'w860340586',
  name: 'Car park at 1 and 2 Cambridge Science Park',
  view: [2122.419, -2888.692, 2107.129, -2898.243, 5.168],
  wall: finish,
  roof: 'asphalt:#7a7979',
  eaves: top,
  roofRise: 0,
  mass(k) {
    k.at(...parking, () => {
      floors(k)
      stair(k, true)
      k.at(width, 0, -depth, Math.PI, () => stair(k, false))
      k.at(0, 0, -depth, -Math.PI / 2, () => side(k, false))
      k.at(width, 0, 0, Math.PI / 2, () => side(k, true))
    })
    return true
  },
} satisfies BuildingDetail
