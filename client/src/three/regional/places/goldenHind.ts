import type { Vec2 } from '../../../geo'
import { panel, stroke, type Point } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { festoon } from '../festoon'
import { alongParts, gravelUV, hedge, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { borders, boundary, garden, notice, planters, sign, tables, yaw } from './plans/goldenHind'

// Round picnic tables with eight individual seats, mint planters and the
// hanging ship board in the operator's views from Milton Road and the terrace.
// https://www.greeneking.co.uk/pubs/cambridgeshire/golden-hind
const oak = '#b78d53',
  iron = 'enamel:#21272a',
  green = '#10493e',
  mint = '#90b6a9'

function picnic(k: Kit, shade: number) {
  k.cyl(0, 0.75, 0, 0.626, 0.626, 0.066, oak, 16)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      k.box(0, 0.321, 0.449, 0.094, 0.101, 0.926, oak)
      k.box(0, 0.312, 0.445, 0.081, 0.944, 0.087, oak, 0.714)
      k.box(0, 0.345, 0.859, 0.724, 0.109, 0.097, oak)
      for (const x of [-0.304, 0.304]) {
        k.box(x, 0.182, 0.858, 0.085, 0.448, 0.09, oak)
        k.cyl(x, 0.435, 0.856, 0.154, 0.154, 0.049, oak, 8)
      }
    })
  k.cyl(0.237, 0.861, 0.134, 0.064, 0.111, 0.153, '#ad572e', 7)
  if (!shade) return
  k.cyl(0, 1.475, 0, 0.028, 0.028, 1.522, '#613925', 7)
  const point = (n: number): Point => [
    1.155 * Math.cos((n * Math.PI) / 4),
    1.889,
    1.155 * Math.sin((n * Math.PI) / 4),
  ]
  for (let i = 0; i < 8; i++) {
    k.tri([0, 2.236, 0], point(i + 1), point(i), i % 2 ? '#075635' : '#105937')
    const [x, y, z] = point(i)
    k.tri(
      [x, y + 0.008, z],
      [x * 0.905 - 0.025 * z, y + 0.043, z * 0.905 + 0.025 * x],
      [x * 0.905 + 0.025 * z, y + 0.043, z * 0.905 - 0.025 * x],
      '#d8bc8f'
    )
  }
  k.cyl(0, 2.186, 0, 0.061, 0.317, 0.127, '#0c543b', 8)
  k.cyl(0, 2.281, 0, 0.021, 0.087, 0.081, '#694534', 6)
}

function trough(k: Kit, seed: number) {
  k.box(0, 0.187, 0, 0.534, 0.471, 1.484, mint)
  k.box(0, 0.456, 0, 0.591, 0.069, 1.515, '#a4c4b1')
  k.box(0, 0.494, 0, 0.502, 0.015, 1.422, '#695035')
  for (const s of [-1, 1]) k.box(0, 0.19, s * 0.724, 0.567, 0.469, 0.071, mint)
  k.box(0, 0.221, 0, 0.538, 0.011, 1.431, '#668878')
  for (let i = 0; i < 3; i++) {
    const z = (i - 1) * 0.475
    leafyShrub(k, [0, 0.482, z], 0.592, 0.246, foliage('#708438'), {
      cards: 20,
      seed: 17 * i + seed,
      size: 0.152,
    })
    for (let j = 0; j < 5; j++) {
      const x = 0.134 * Math.sin(seed + i + j * 2.2),
        y = 0.683 + 0.026 * Math.sin(i + j)
      const u = z + 0.067 * j - 0.132
      k.tri([x - 0.018, y - 0.13, u], [x, y, u - 0.015], [x + 0.024, y - 0.13, u + 0.01], '#688234')
      k.tri(
        [x - 0.034, y, u - 0.02],
        [x + 0.039, y, u],
        [x, y - 0.037, u + 0.016],
        j % 2 ? '#ecb146' : '#e2cf7e'
      )
    }
  }
}

function hanging(k: Kit) {
  k.box(0, 1.75, 0, 0.153, 3.675, 0.096, iron)
  for (const s of [-1, 1]) k.box(s * 0.501, 4.228, 0, 0.037, 1.501, 0.067, iron)
  k.box(0, 4.962, 0, 1.246, 0.064, 0.086, iron)
  k.box(0, 4.153, 0, 0.969, 1.361, 0.139, green)
  k.box(0, 5.182, 0, 0.892, 0.308, 0.132, green)
  k.box(0, 2.148, 0, 0.757, 1.049, 0.156, green)
  for (const angle of [0, Math.PI])
    k.at(0, 0, 0, angle, () => {
      const style = { font: 'Arial,sans-serif', height: 0.81, border: false }
      panel(k, 0, 4.153, 0.072, 0.881, 1.264, '#efe7d5')
      // Mast, two yards and canvas sails over a dark hull.
      for (const s of [-1, 0, 1]) {
        const x = s * 0.164,
          h = s === 0 ? 4.668 : 4.523
        stroke(k, x, 4.001, x - 0.028, h, 0.086, 0.015, iron)
        for (let j = 0; j < 2; j++) {
          const y = h - j * 0.162 - 0.065
          stroke(k, x - 0.114, y - 0.023, x + 0.067, y + 0.021, 0.093, 0.017, '#66432d')
          k.tri([x - 0.089, y, 0.088], [x + 0.043, y, 0.088], [x + 0.067, y - 0.162, 0.088], '#9c8e72')
        }
      }
      stroke(k, -0.206, 3.986, 0.166, 3.986, 0.097, 0.095, '#654331')
      stroke(k, 0.151, 3.975, 0.278, 4.062, 0.098, 0.062, '#643826')
      stroke(k, -0.204, 3.979, -0.284, 4.077, 0.098, 0.065, '#764b2e')
      stroke(k, -0.228, 3.925, 0.204, 3.925, 0.099, 0.028, '#618994')
      k.sign(0, 3.721, 0.09, 0.795, 0.134, 'GOLDEN HIND', 'transparent', '#21272a', 0, style)
      k.sign(0, 5.178, 0.074, 0.853, 0.167, 'GREENE KING', 'transparent', '#f8efdf', 0, style)
      k.sign(0, 2.161, 0.084, 0.632, 0.117, 'PUB FOOD', 'transparent', '#f6f1df', 0, style)
      for (const s of [-1, 1]) panel(k, 0, 2.151 + s * 0.143, 0.082, 0.633, 0.011, '#ab9c7f')
    })
}

export default {
  *paint(k) {
    const stand = ([x, z]: Vec2, draw: () => void, angle = yaw) =>
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle, draw))
    pave(
      k,
      [
        garden(-11.1, -22.69),
        garden(-11.1, 3.326),
        boundary[0][0],
        boundary[0][1],
        boundary[1][0],
        garden(-1.792, 9.596),
        garden(-1.791, 1.038),
        garden(0, 0),
        garden(0, -22.653),
      ],
      -0.021,
      'aggregate:#978778',
      gravelUV
    )
    pave(
      k,
      [
        garden(0, 0),
        garden(-1.791, 1.038),
        garden(-1.792, 9.596),
        boundary[1][1],
        garden(32.83, 9.437),
        garden(32.83, -0.042),
      ],
      0.01,
      'flags:#cab292'
    )
    for (const line of boundary) {
      yield* alongParts(k, line, 4.939, (w, _i, last) => {
        k.box(0, 0.152, 0, w + 0.014, 0.492, 0.241, 'brick:#9e6146')
        k.box(0, 0.435, 0, w + 0.019, 0.099, 0.287, 'stone:#94816d')
        for (const x of last ? [-w / 2, w / 2] : [-w / 2]) {
          k.box(x, 0.314, 0, 0.381, 0.846, 0.334, 'brick:#a76244')
          k.box(x, 0.768, 0, 0.459, 0.075, 0.414, 'stone:#ac9783')
        }
      })
    }
    for (const [i, line] of borders.entries()) {
      hedge(k, line, 1.113, 1.105, i % 2 ? '#6f832f' : '#708338')
      yield* alongParts(k, line, 1.482, (w, j) => {
        k.box(0, 0.119, 0, w + 0.018, 0.416, 1.51, 'brick:#9e6549')
        rigid(k, k.ground(0, 0), () =>
          leafyShrub(
            k,
            [0, 0.453, 0],
            1.68,
            1.507 + 0.162 * Math.cos(j + 2 * i),
            foliage(j % 3 ? '#728832' : '#798942'),
            { seed: i + j, cards: 90, size: 0.298 }
          )
        )
      })
    }
    stand(sign, () => hanging(k), yaw - Math.PI / 2)
    // The timber posts sit on the garden side of the roadside piers.
    const posts = [0, 2, 4, 6].map((i) => garden(-2.741 + 4.775 * i, 9.439 + (0.87 * i) / 7))
    for (const point of posts) stand(point, () => k.box(0, 1.783, 0, 0.146, 2.694, 0.146, '#948572'))
    festoon(
      k,
      posts.map((point): [Vec2, number] => [point, 3.071])
    )
    yield
    stand(
      notice,
      () => {
        for (const x of [-0.95, 0.95]) k.box(x, 0.886, 0, 0.064, 2.023, 0.055, iron)
        k.box(0, 1.304, 0, 2.066, 1.104, 0.107, green)
        panel(k, 0, 1.304, 0.057, 1.945, 0.992, '#ede8d8')
        panel(k, 0.682, 1.304, 0.059, 0.573, 0.991, '#255949')
        for (const y of [0.958, 1.654]) panel(k, -0.342, y, 0.061, 1.012, 0.017, mint)
        k.sign(-0.342, 1.411, 0.065, 1.061, 0.224, 'Pub food', 'transparent', '#164d43', 0, { border: false })
        k.sign(-0.342, 1.146, 0.066, 1.068, 0.167, 'Golden Hind', 'transparent', '#9b613b', 0, {
          border: false,
        })
        for (const y of [1.103, 1.546]) {
          k.cyl(0.638, y, 0.073, 0.219, 0.219, 0.017, '#fff9eb', 12, Math.PI / 2)
          k.cyl(0.638, y, 0.091, 0.159, 0.159, 0.019, '#c28444', 10, Math.PI / 2)
          for (let j = 0; j < 6; j++)
            k.box(
              0.638 + 0.102 * Math.sin(j),
              y + 0.102 * Math.cos(j),
              0.116,
              0.081,
              0.059,
              0.018,
              ['#a23b21', '#59823b', '#f2bb56'][j % 3],
              0,
              0,
              j
            )
        }
      },
      yaw - 0.949
    )
    for (const { at, shade } of tables) {
      stand(at, () => picnic(k, shade))
      yield
    }
    for (const [i, at] of planters.entries()) {
      stand(at, () => trough(k, i))
      yield
    }
  },
} satisfies Place
