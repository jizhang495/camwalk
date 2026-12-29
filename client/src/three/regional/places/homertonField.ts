import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { alongParts, pave, shrub, type P3 } from '../placeParts'
import { plot } from '../yardPlan'
import plan, { lamps, rails, screen } from './plans/homertonField'

// From the playing field, https://www.geograph.org.uk/photo/7172048.
// Fit the hardstanding to the two internal walls and carry it round to
// the east service doors. Both it and the extra strip of turf stop at
// the fence. The other edge of the strip meets w1436200879 exactly.
function ground(k: Kit) {
  pave(
    k,
    [
      [1006.7, 2104.3],
      [1007.2, 2095.1],
      [1024.2, 2096],
      [1024.544, 2088.862],
      [1025.24, 2088.9],
      [1027.36, 2100.03],
      rails[1],
      screen[2],
      screen[1],
      screen[0],
    ],
    -0.021,
    'aggregate:#b1a894'
  )
  pave(
    k,
    [screen[0], screen[1], ...rails, [1036.1, 2116.4], [1028.6, 2108.1], [1021.3, 2104.5], [1011.1, 2103.8]],
    -0.046,
    'grass:#78a556'
  )

  // A flush cover with a thin rim and a worn margin in the foreground.
  const at: Vec2 = [1035.32, 2116.53]
  const outside = plot(at, 0.36, 0.92, 0.78)
  const rim = plot(at, 0.36, 0.74, 0.61)
  const lid = plot(at, 0.36, 0.7, 0.57)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    pave(k, [outside[i], outside[j], rim[j], rim[i]], -0.036, 'grass:#b1a068')
    pave(k, [rim[i], rim[j], lid[j], lid[i]], -0.02, 'metal:#77746c')
  }
  pave(k, lid, -0.021, 'aggregate:#8a8982')
}

// The field tree carries low, light sprays. Behind the gable the darker
// crowns overlap. Use the surveyed row, keeping the space below it clear.
function* canopy(k: Kit) {
  for (const [index, [x, z, height, width]] of plan.trees.entries()) {
    const base = k.ground(x, z)
    const { tints } = foliage(index ? '#617b33' : '#8b9e49')
    const count = index ? 36 : 60
    absolute(k, () => {
      for (let i = 0; i < count; i++) {
        const a = index + i * 2.4
        const c = Math.cos(a),
          s = Math.sin(a)
        const t = i / count
        const y = base + 3.15 + (height - 5.3) * t
        const reach = width * (0.43 - 0.15 * t * t + 0.06 * Math.sin(4.7 * i))
        // A leafy spray fills the end of a limb, not the full crown radius.
        const rise = 0.73 + t * 0.84 + 0.43 * Math.cos(1.4 * i)
        leafCard(
          k,
          (u, v) => [
            x + c * reach * (0.61 + 0.39 * v) - s * 0.51 * u,
            y + rise * v + 0.57 * u,
            z + s * reach * (0.61 + 0.39 * v) + c * 0.51 * u,
          ],
          tints[i % tints.length],
          [0.58, 1.14]
        )
      }
    })
    yield
  }
}

const silver = ['#999487', '#aba599', '#88887f', '#b7b2a6', '#968e7b', '#aca99f', '#807d70']

// One lapped face per plank. The back closes the seams and carries
// the two rails inside the yard. At the bend the boards turn towards
// the sun, while their lower ends darken near the grass.
function* boarding(k: Kit) {
  let start = 0
  yield* alongParts(k, screen, 1.83, (size) => {
    const half = size / 2
    k.box(-half, 0.97, 0, 0.095, 2.16, 0.11, 'matte:#837c6e')
    k.box(0, 0.98, -0.008, size, 2.1, 0.048, 'matte:#746f62')
    for (const y of [0.35, 1.72]) k.box(0, y, -0.056, size, 0.084, 0.05, 'matte:#887e6d')
    const n = Math.round(size / 0.132)
    const base = k.ground(-half, 0)
    const rise = k.ground(half, 0) - base
    rigid(k, base, () => {
      for (let i = 0; i < n; i++) {
        const j = start + i
        const l = (i * size) / n - half
        const r = l + size / n - 0.004
        const y = (rise * i) / n
        const h = 2.04 + 0.01 * Math.sin(j * 8.6)
        const a: P3 = [l, y - 0.07, 0.023]
        const b: P3 = [r, y + rise / n - 0.07, 0.041]
        const c: P3 = [r, y + rise / n + h, 0.041]
        const d: P3 = [l, y + h, 0.023]
        const tint = 'weatheredOak:' + silver[Math.floor(j * 2.78) % silver.length]
        // The boards age together in patches. Offset the vertical grain
        // per plank so the same knot does not repeat in every panel.
        const weather = 0.92 + 0.08 * Math.sin(j * 0.27)
        const foot = weather * (0.49 + 0.16 * Math.sin(j * 5.31))
        const u = (j * 0.47) % 2,
          v = (j * 0.83) % 2
        const U = u + r - l,
          V = v + h + 0.07
        k.tri(
          a,
          b,
          c,
          tint,
          [
            [u, v],
            [U, v],
            [U, V],
          ],
          [foot, foot, 1.1 * weather]
        )
        k.tri(
          a,
          c,
          d,
          tint,
          [
            [u, v],
            [U, V],
            [u, V],
          ],
          [foot, 1.1 * weather, weather]
        )
      }
    })
    start += n
  })
}

const black = 'enamel:#21272b'

function* iron(k: Kit) {
  yield* alongParts(k, rails, 2.26, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, 1.01, 0, 0.065, 2.2, 0.065, black)
      k.box(x, 2.11, 0, 0.081, 0.035, 0.081, 'metal:#404448')
    }
    for (const y of [0.08, 1.97]) k.box(0, y, 0, size, 0.054, 0.055, black)
    const count = Math.round(size / 0.125)
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count - 0.5) * size
      k.box(x, 1.06, 0, 0.024, 2.03, 0.024, black)
    }
  })
}

export default {
  *paint(k) {
    ground(k)
    yield
    yield* boarding(k)
    yield* iron(k)
    yield* canopy(k)
    for (const [x, z] of lamps) {
      terrain(k, () =>
        k.at(x, 0, z, 2.35, () => {
          k.cyl(0, 0.4, 0, 0.066, 0.074, 1, black, 8)
          k.cyl(0, 2.24, 0, 0.037, 0.052, 2.72, black, 8)
          k.cyl(0, 0.9, 0, 0.052, 0.07, 0.05, black, 8)
          k.box(0, 3.59, 0.2, 0.14, 0.09, 0.48, 'metal:#56595c')
          k.box(0, 3.54, 0.26, 0.109, 0.019, 0.32, '#eee9d9')
        })
      )
      yield
    }
    shrub(k, 1011.95, 2102.98, 0.54, '#627c3b')
    shrub(k, 1012.38, 2102.6, 0.38, '#526839')
  },
} satisfies Place
