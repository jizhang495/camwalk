import { panel } from './botolphMasonry'
import {
  bands,
  bronze,
  casement,
  dress,
  glazedEntry,
  group,
  lantern,
  plumStock,
  zinc,
} from './downingArchaeology'
import { downingRange, type Wall } from './downingLabs'
import type { BuildingDetail } from './types'

const parapet = 12.022

// The central five are grouped under one ribbon window. The corner
// faces are blind with downpipes and bands carried round the chamfer.
function broad(wall: Wall, face: number) {
  const { k, w } = wall
  const entrance = face === 0
  const east = face === 5
  const cx = entrance ? -0.316 : 0
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 2.069)
    group(wall, x, 1.824, 2)
    casement(wall, x, 1.757, east ? 1.186 : 0.773, 3.271, 1, false, 0.767)
    panel(k, x, 4.298, 0.068, 2.005, 0.887, dress, 0.94, 0.78)
    for (let i = 0; i < 3; i++)
      k.box(s * (w / 2 - 0.658 - i * 0.912), 12.211, 0.017, 0.174, 0.405, 0.226, dress)
    k.box(s * (w / 2 - 1.494), 12.451, -0.013, 3.012, 0.148, 0.327, dress)
  }
  group(wall, cx, 4.512, 5)
  if (entrance) {
    glazedEntry(wall, -0.653, 2.416, 5)
    k.box(-0.653, 3.691, 0.104, 3.631, 0.442, 0.289, dress)
    panel(k, cx, 4.276, 0.111, 4.709, 0.854, dress)
  } else casement(wall, 0, 3.604, east ? 1.186 : 0.742, 3.234, east ? 2 : 3, false, 0.747)
  if (east) {
    // Low cellar lights and heavy sloping sills beside the museum racks.
    for (const x of [2.069 - w / 2, 0, w / 2 - 2.069]) {
      const width = x === 0 ? 3.604 : 1.757
      casement(wall, x, width, 0.129, 0.576, x === 0 ? 2 : 1, false, 0)
      k.box(x, 0.879, 0.064, width + 0.244, 0.441, 0.212, dress)
      k.box(x, 1.133, 0.057, width + 0.256, 0.126, 0.32, dress, 0.253)
    }
  }
  bands(wall, parapet)
  k.box(0, 12.849, -1.519, 8.624, 1.765, 0.474, plumStock)
  panel(k, 0, 12.886, -1.257, 6.788, 1.303, bronze)
  for (let j = -2; j <= 2; j++) panel(k, j * 1.348, 12.906, -1.244, 1.258, 1.136, 'glass:#6d879c', 0.961, 0.741)
  k.box(0, 13.642, -1.357, 8.804, 0.22, 0.906, 'metal:#393c43')
}

export default {
  id: 'w28342985',
  name: 'McDonald Institute courtyard pavilion',
  view: [266.029, 148.553, 286.805, 139.53, 6.925],
  wall: plumStock,
  roof: zinc,
  eaves: parapet,
  mass(k, site) {
    const face = downingRange(k, site, dress, parapet)
    for (const [a, b] of [
      [0, 2],
      [3, 4],
      [5, 6],
      [7, 8],
    ])
      face(a, b, (w) => broad(w, a), plumStock)
    for (const [a, b] of [
      [2, 3],
      [4, 5],
      [6, 7],
      [8, 0],
    ])
      face(
        a,
        b,
        (w) => {
          bands(w, parapet)
          k.box(-0.472, 5.984, 0.133, 0.103, 12.097, 0.143, bronze)
          k.box(-0.472, 11.831, 0.138, 0.281, 0.233, 0.226, bronze)
        },
        plumStock
      )
    k.at(295.213, 0, 135.806, 0.4025, () => {
      k.box(0, 12.818, 0, 14.467, 1.763, 14.102, plumStock)
      k.box(0, 13.663, 0, 14.558, 0.19, 14.274, zinc)
      // A pale pierced drum below the octagonal louvres.
      k.cyl(0, 14.262, 0, 3.866, 3.866, 1.203, dress, 8, 0, -Math.PI / 8)
      for (let i = 0; i < 8; i++)
        k.at(0, 0, 0, (i * Math.PI) / 4, () => {
          for (const u of [-0.884, 0, 0.884]) panel(k, u, 14.495, 3.589, 0.397, 0.376, '#302e2c')
        })
    })
    lantern(k, 295.213, 135.806, 14.851, 2.784, 2.31, 0.4025)
    return true
  },
} satisfies BuildingDetail
