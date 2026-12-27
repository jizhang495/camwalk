import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// The path runs between the two curved stair enclosures. Keep both ends
// legible from outside, including the stairs seen through the steel grid.
// https://contemporaryartsociety.org/objects/fata-morgana-teahouse-2017
// https://www.geograph.org.uk/photo/5532774
const silver = 'metal:#c5cacc',
  steel = 'metal:#90989a',
  dark = 'metal:#636b70'
const slab = 0.245,
  floor = 4,
  rim = 7.13
type Point = [number, number, number]

// Open ribbons in both directions give a view to the lake. A slight turn
// to the vertical strips makes the grid close up towards a tangent.
function grid(k: Kit, w: number, bottom: number, top: number) {
  const nx = Math.round(w / 0.078)
  for (let i = 0; i < nx; i++) {
    const x = ((i + 0.5) * w) / nx
    const a: Point = [x - 0.012, bottom, -0.014],
      b: Point = [x + 0.012, bottom, 0.014]
    const c: Point = [b[0], top, b[2]],
      d: Point = [a[0], top, a[2]]
    k.tri(a, b, c, silver)
    k.tri(c, d, a, silver)
  }
  for (let y = bottom + 0.1; y < top - 0.025; y += 0.225) {
    k.tri([0, y, 0.016], [w, y, 0.016], [w, y + 0.015, 0.016], steel)
    k.tri([0, y, 0.016], [w, y + 0.015, 0.016], [0, y + 0.015, 0.016], steel)
  }
}

function stairs(k: Kit) {
  for (const side of [0, Math.PI]) {
    k.at(0, 0, 0, side + 0.24, () => {
      const rise = (floor - slab) / 21
      for (let i = 0; i < 21; i++) {
        const angle = 0.39 + 0.1115 * i
        const y = slab + (i + 1) * rise
        k.at(0, 0, 0, angle, () => {
          k.box(0, y - 0.06, 2.77, 0.39, 0.088, 1.15, 'grate:#8a9192')
          // The sloping stringers connect the treads back to the slab.
          for (const r of [2.22, 3.31]) {
            const half = r * Math.tan(0.1115 / 2)
            const lo = y - 0.04 - rise / 2
            const a: Point = [-half, lo - 0.149, r],
              b: Point = [half, lo + rise - 0.149, r]
            const c: Point = [half, lo + rise, r],
              d: Point = [-half, lo, r]
            k.tri(a, b, c, dark)
            k.tri(c, d, a, dark)
          }
          k.rod(-0.124, y + 0.86, 2.21, 0.124, y + 0.86 + rise, 2.21, 0.032, silver, 6)
          if (i % 3 === 0 || i === 20) k.box(0, y + 0.45, 2.21, 0.043, 0.99, 0.043, dark)
        })
      }
      for (let j = -3; j <= 3; j++) {
        k.at(0, 0, 0, j * 0.215, () => {
          // Tapered slats meet on radii so the seat tops don't overlap.
          const a: Point = [-0.137, floor + 0.46, 1.29],
            b: Point = [-0.189, floor + 0.46, 1.77]
          const c: Point = [0.189, floor + 0.46, 1.77],
            d: Point = [0.137, floor + 0.46, 1.29]
          k.tri(a, b, c, 'grate:#a5abad')
          k.tri(c, d, a, 'grate:#a5abad')
          k.box(0, floor + 0.43, 1.741, 0.361, 0.057, 0.056, steel)
          if (j % 2) k.box(0, floor + 0.225, 1.53, 0.065, 0.47, 0.39, steel)
        })
      }
    })
  }
}

export default {
  id: 'w501347100',
  name: 'Fata Morgana Teahouse',
  aliases: ['Fata Morgana Tea House'],
  view: [-2489.9, -1748.7, -2483.96, -1738.16, 3.65],
  eaves: rim,
  roofRise: 0,
  wall: steel,
  roof: silver,
  mass(k, site) {
    const cx = -2482.1,
      cz = -1734.97
    // Round the mapped corners while keeping the lattice within 16 cm
    // of the octagon. Four chords span each original edge.
    function ring(n: number): Vec2 {
      const j = Math.floor(n / 4) % 8,
        t = (n % 4) / 4
      const [x, z] = site.points[j],
        [u, v] = site.points[(j + 1) % 8]
      const r = 0.965 + 0.264 * t * (1 - t)
      return [(x - cx + (u - x) * t) * r, (z - cz + (v - z) * t) * r]
    }
    k.at(cx, 0, cz, 0, () => {
      stairs(k)
      for (let n = 0; n < 32; n++) {
        const [x, z] = ring(n),
          [u, v] = ring(n + 1)
        const w = Math.hypot(u - x, v - z)
        const open = n === 3 || n === 4 || n === 21 || n === 22
        const sheet = 'stone:#ccc8bd'
        k.tri([0, slab, 0], [x, slab, z], [u, slab, v], sheet)
        k.tri([0, rim, 0], [x, rim, z], [u, rim, v], silver)
        // The central deck narrows beside each stair flight.
        const a: Point = [x * 0.56, floor, z * 0.56],
          b: Point = [u * 0.56, floor, v * 0.56]
        const c: Point = [x, floor, z],
          d: Point = [u, floor, v]
        k.tri([0, floor, 0], a, b, dark)
        if (n % 16 >= 2 && n % 16 < 10) {
          k.tri(a, c, d, steel)
          k.tri(d, b, a, steel)
        }
        k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
          k.tri([0, -0.35, 0], [w, -0.35, 0], [w, slab, 0], sheet)
          k.tri([w, slab, 0], [0, slab, 0], [0, -0.35, 0], sheet)
          k.box(w / 2, floor - 0.099, 0, w, 0.184, 0.22, dark)
          k.box(w / 2, rim - 0.047, 0, w, 0.15, 0.196, silver)
          k.box(w / 2, rim - 0.144, 0, w, 0.048, 0.125, steel)
          if ((n % 4 === 0 && n !== 4) || [3, 5, 21, 23].includes(n))
            k.cyl(0, (rim + slab) / 2, -0.05, 0.061, 0.061, rim - slab, steel, 8)
          if (open) {
            // The collision ring currently stops the walker at this point.
            for (const y of [0.59, 1.23]) k.rod(0, y, 0, w, y, 0, 0.031, steel, 6)
          } else grid(k, w, slab, floor - 0.171)
          grid(k, w, floor, rim - 0.14)
        })
      }
    })
    return true
  },
} satisfies BuildingDetail
