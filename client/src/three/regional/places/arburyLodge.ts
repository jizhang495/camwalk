import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { gardenWall, shrub } from '../placeParts'
import { along } from '../wallFrame'
import { masonry, paintYard } from '../yardParts'
import { at, edge, gate, walls, yard } from './plans/arburyLodge'

const brick = masonry('brick:#aa6638:#ab8d70:0.88')
const stone = 'stone:#c4b493'
const iron = 'metal:#302e2e'

// A fine hoop in each bay of the railing above a low stretcher wall.
function hoop(k: Kit, x: number, y: number, rx: number, ry: number) {
  const at = (i: number, r: number): [number, number, number] => [
    x + (rx + r) * Math.cos((i * Math.PI) / 4),
    y + (ry + r) * Math.sin((i * Math.PI) / 4),
    0.016,
  ]
  for (let i = 0; i < 8; i++) {
    k.tri(at(i, -0.009), at(i, 0.009), at(i + 1, 0.009), iron)
    k.tri(at(i, -0.009), at(i + 1, 0.009), at(i + 1, -0.009), iron)
  }
}

function railing(k: Kit, w: number) {
  const bays = Math.round(w / 0.354)
  const span = w / bays
  for (const y of [0.883, 1.219]) k.box(w / 2, y, 0, w, 0.028, 0.029, iron)
  for (let i = 0; i < bays; i++) {
    const x = span * (i + 0.5)
    k.box(x, 1.049, 0, 0.022, 0.362, 0.024, iron)
    hoop(k, x, 1.181, 0.103, 0.151)
    hoop(k, x, 0.983, 0.076, 0.096)
  }
}

function wall(k: Kit, l: number, r: number) {
  const a = edge(l),
    b = edge(r)
  gardenWall(k, [a, b], 0.787, brick, stone, 0.258)
  rigid(k, (k.ground(...a) + k.ground(...b)) / 2, () =>
    along(k, a, b, (w) => {
      for (const x of [0.217, w - 0.217]) {
        k.box(x, 0.509, 0, 0.436, 1.417, 0.321, brick)
        k.box(x, 1.248, 0, 0.483, 0.073, 0.373, stone)
      }
      // On both sides the wall runs on beyond the short rail panels.
      const width = Math.min(w - 0.875, 2.169)
      k.at(l < 0 ? w - 0.437 - width : 0.437, 0, 0, 0, () => railing(k, width))
    })
  )
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    for (const [a, b] of walls) {
      wall(k, a, b)
      yield
    }
    // The garden gate folds back beside the left pier to keep the
    // path to the porch clear. The service gate is in the block.
    rigid(k, k.ground(...gate[0]), () =>
      along(k, gate[0], gate[1], (w) => {
        for (const y of [0.155, 0.762, 1.038]) k.box(w / 2, y, 0, w, 0.031, 0.033, iron)
        for (let i = 0; i <= 8; i++) {
          const x = (w * i) / 8,
            top = 1.04 + 0.323 * Math.sin((i * Math.PI) / 8)
          k.box(x, (top + 0.098) / 2, 0, 0.021, top - 0.098, 0.022, iron)
          if (i < 8) {
            k.rod(x, top, 0, x + w / 8, 1.04 + 0.323 * Math.sin(((i + 1) * Math.PI) / 8), 0, 0.016, iron, 5)
            hoop(k, x + w / 16, 0.248, 0.07, 0.119)
          }
        }
      })
    )
    const [x, z] = at(8.451, -0.059)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.128, z, 0.175, 0.134, 0.387, 'matte:#343834', 9)
      k.cyl(x, 0.332, z, 0.142, 0.146, 0.023, 'matte:#c9aa6f', 9)
      k.cyl(x, 0.747, z, 0.023, 0.031, 0.81, 'matte:#594b36', 7)
    })
    k.at(0, 0.954, 0, 0, () => shrub(k, x, z, 0.463, '#326e73'))
  },
} satisfies Place
