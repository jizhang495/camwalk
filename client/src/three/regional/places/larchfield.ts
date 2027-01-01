import type { Kit } from '../../kit'
import { rigid } from '../../kit'
import { foliage, leafCard } from '../../plants'
import { cafeSet } from '../churchillGlass'
import { flats } from '../larchfieldParts'
import type { Place } from '../placePainters'
import { hedge, pave, shrub } from '../placeParts'
import { along } from '../wallFrame'
import { depth, garden, middle, privacyHeight, screens, table, young } from './plans/larchfield'

const { at } = garden
const white = '#e7e5de'

// The open slats, runners and climbing plants are particularly clear in
// the photograph looking north from the southern end of the garden.
// https://www.onthemarket.com/details/16308561/
function divider(k: Kit, u: number) {
  const a = at(u, 0.022),
    b = at(u, depth)
  const [x, z] = a
  rigid(k, k.ground(x, z), () =>
    along(k, u > 10 ? b : a, u > 10 ? a : b, (w) => {
      for (const y of [0.199, 1.241, privacyHeight - 0.061]) k.box(w / 2, y, 0, w + 0.048, 0.122, 0.078, white)
      for (let i = 0; i <= 13; i++) {
        const s = 0.051 + (i * (w - 0.102)) / 13
        k.box(
          s,
          1.145,
          0.049,
          0.112,
          2.345,
          i === 0 || i === 13 ? 0.089 : 0.048,
          i % 3 === 0 ? '#dbd9d0' : white
        )
      }
      if (u > 10) {
        const leaves = foliage('#638049')
        for (const x of [w * 0.327, w * 0.618, w * 0.832]) {
          const high = 1.202 + 0.371 * x
          k.cyl(x, 0.119, 0.278, 0.171, 0.121, 0.304, '#a45a42', 8)
          let last = x
          for (let j = 1; j <= 4; j++) {
            const top = x + 0.168 * Math.cos(2.77 * j + x)
            const y = (high * (j - 1)) / 4
            k.rod(last, y, 0.231, top, y + high / 4, 0.232, 0.016, '#665235', 4)
            for (let n = 0; n < 9; n++) {
              const a = j * 1.67 + n * 2.372
              const t = n / 9
              leafCard(
                k,
                (p, v) => [
                  last + (top - last) * t + 0.367 * v * Math.cos(a),
                  y + (high * t) / 4 + v * 0.285 + p * 0.119,
                  0.232 + 0.133 * v * Math.sin(a) + 0.019 * p,
                ],
                leaves.tints[n % 4]
              )
            }
            last = top
          }
        }
      }
    })
  )
}

function orchard(k: Kit) {
  for (const [i, [x, z]] of young.entries()) {
    rigid(k, k.ground(x, z), () => {
      const shift = i % 2 === 0 ? 0.103 : -0.105
      k.cyl(x + shift, 0.593, z, 0.022, 0.028, 1.302, '#9c8460', 5)
      k.cyl(x, 0.641, z, 0.015, 0.029, 1.443, '#715540', 5)
      for (const y of [0.601, 1.089])
        k.box(x + shift / 2, y, z, Math.abs(shift) + 0.073, 0.048, 0.063, '#444839')
      for (let j = 0; j < 4; j++) {
        const a = i + j * 2.4,
          dx = Math.cos(a) * 0.208,
          dz = Math.sin(a) * 0.208
        const y = 1.328 + j * 0.136
        k.rod(x, 0.995 + 0.086 * j, z, x + dx, y, z + dz, 0.014, '#796243', 4)
        // The stakes and individual shoots still show between the new
        // leaves, even in the summer view. Start each spray on its twig.
        const g = foliage(j % 2 ? '#719447' : '#819e52')
        for (let n = 0; n < 9; n++) {
          const f = 0.227 + n * 0.103,
            t = a + n * 2.39
          const c = Math.cos(t),
            s = Math.sin(t)
          const len = 0.179 + 0.087 * Math.cos(a + n * 0.917)
          leafCard(
            k,
            (u, v) => [
              x + dx * f + len * (c * v - s * u * 0.312),
              0.995 + 0.086 * j + (y - 0.995 - 0.086 * j) * f + len * (v * 0.922 + 0.126 * u),
              z + dz * f + len * (s * v + c * u * 0.312),
            ],
            g.tints[n % 4],
            [0.665, 1.222]
          )
        }
      }
    })
  }
}

export default {
  homes: { w176193793: flats, w192966813: flats },
  *paint(k) {
    for (const u of screens) divider(k, u)
    // The full-width north view shows a clipped hedge at the join
    // and a small table on the paved return just in front of it.
    // https://www.onthemarket.com/details/20320440/
    hedge(k, middle, 1.728, 1.139, '#495b33')
    const [x, z] = table
    rigid(k, k.ground(x, z), () => k.at(x, -0.014, z, garden.yaw(0), () => cafeSet(k, [0.16, Math.PI + 0.215])))
    yield
    for (const [l, r] of [
      [0.445, 3.989],
      [18.037, 26.754],
      [41.029, 44.595],
    ])
      pave(k, [at(l, 0.014), at(r, 0.014), at(r, 2.684), at(l, 2.684)], -0.014, 'flags:#bcb3a4')
    for (const [l, r] of [
      [3.989, 18.037],
      [26.754, 41.029],
    ])
      pave(k, [at(l, 0.014), at(r, 0.014), at(r, 1.132), at(l, 1.132)], -0.015, 'soil:#65503e')
    yield
    for (const [i, [u, d, w]] of [
      [0.044, 2.149, 0.75],
      [0.082, 0.926, 0.819],
      [3.976, 1.522, 0.62],
      [4.332, 0.73, 1.102],
      [5.293, 0.443, 0.76],
      [8.009, 0.55, 1.245],
      [8.752, 0.734, 0.915],
      [9.736, 0.603, 0.694],
      [10.323, 0.728, 0.785],
      [12.733, 0.77, 0.92],
      [13.642, 0.525, 1.172],
      [14.462, 0.784, 0.818],
      [16.407, 0.786, 0.62],
      [17.477, 0.666, 0.84],
      [18.092, 1.773, 0.87],
      [26.529, 1.442, 0.95],
      [27.414, 0.477, 0.748],
      [29.98, 0.643, 1.339],
      [31.283, 0.673, 0.772],
      [32.169, 0.588, 0.819],
      [34.608, 0.583, 0.715],
      [35.209, 0.565, 0.912],
      [36.041, 0.682, 1.024],
      [37.892, 0.624, 1.016],
      [38.978, 0.663, 0.959],
      [39.754, 0.654, 0.942],
      [40.673, 1.355, 0.785],
      [44.827, 0.707, 0.919],
      [44.982, 1.854, 0.829],
      [44.852, 2.549, 0.815],
      [45.464, 1.152, 0.826],
      [45.545, -0.436, 0.698],
      [45.634, -1.471, 1.085],
      [45.581, -2.449, 0.809],
      [45.574, -3.194, 1.029],
    ].entries()) {
      const [x, z] = at(u, d)
      shrub(k, x, z, w, u % 1 < 0.35 ? '#657849' : u % 1 > 0.74 ? '#55744c' : '#4f733b')
      if (i % 5 === 4) yield
    }
    yield
    orchard(k)
  },
} satisfies Place
