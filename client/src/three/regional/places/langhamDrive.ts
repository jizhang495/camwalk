import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { at, bushes, hinge, yard, yaw } from './plans/langhamDrive'

// Red-painted ironwork at the little gate, folded back along the path.
function gate(k: Kit) {
  const red = 'matte:#773b30'
  const top = (i: number) => 0.8 + 0.12 * Math.cos((i * Math.PI) / 8) ** 2
  stand(k, hinge, yaw, () => {
    k.box(0, 0.45, 0, 0.054, 1, 0.054, red)
    k.box(0, 0.08, -0.44, 0.026, 0.032, 0.88, red)
    k.box(0, 0.71, -0.44, 0.026, 0.025, 0.88, red)
    for (let i = 1; i <= 8; i++) {
      const z = -i * 0.11
      k.box(0, (top(i) + 0.08) / 2, z, 0.016, top(i) - 0.08, 0.016, red)
      k.rod(0, top(i - 1), z + 0.11, 0, top(i), z, 0.012, red, 5)
    }
  })
}

// Mown grass over the verge, highest in the middle. Follow the crossfall
// and the rounded corners of birchVerges, down to the worn edges.
function turf(k: Kit, from: number, to: number) {
  const rows = [
    [0.17, 0.12, 0.006],
    [0.27, 0.09, 0.02],
    [0.53, 0, 0.032],
    [1.07, 0.06, 0.03],
    [1.3, 0.28, 0.018],
    [1.375, 0.34, 0.006],
  ].map(([behind, inset, rise]) =>
    [from + inset, from + 0.48, to - 0.48, to - inset].map((s, i): [number, number, number] => {
      const [x, z] = at(s, 2.95 + behind)
      return [x, 0.042 + (behind * 0.036) / 2.5 + (i === 0 || i === 3 ? 0.006 : rise), z]
    })
  )
  terrain(k, () => {
    for (let j = 1; j < rows.length; j++) {
      for (let i = 1; i < rows[j].length; i++) {
        const tint = j === 1 || j === 5 || i !== 2 ? 'grass:#8aaa55' : 'grass:#70b24d'
        const [a, b] = [rows[j - 1][i - 1], rows[j - 1][i]]
        const [c, d] = [rows[j][i], rows[j][i - 1]]
        k.tri(a, b, c, tint)
        k.tri(a, c, d, tint)
      }
    }
  })
}

function* paint(k: Kit) {
  yield* paintYard(k, yard)
  gate(k)
  for (const [
    i,
    {
      centre: [x, z],
      width,
      height,
      tint,
    },
  ] of bushes.entries()) {
    const look = { seed: 68 + i, sides: 12, cards: i ? 196 : 760, size: i ? 0.2 : 0.32 }
    rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0, z], width, height, foliage(tint), look))
    yield
  }
  turf(k, 45.2, 51.6)
  turf(k, 61, 67.5)
}

export default { paint } satisfies Place
