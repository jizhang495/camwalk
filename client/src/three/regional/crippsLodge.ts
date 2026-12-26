import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import {
  board,
  ceiling,
  concrete,
  dark,
  glazedWall,
  pane,
  roofing,
  sheet,
  sheetAt,
  stand,
  steel,
  stone,
  yawOf,
} from './crippsBays'
import {
  buttresses,
  courtWall,
  lodgeAt,
  lodgeDir,
  lodgeRoof,
  lodgeRooms,
  lodgeWall,
  bushes,
  terrace,
  type Span,
} from './crippsLodgePlan'
import { cloister } from './crippsPlan'

// The porters' lodge at the north corner of the Cripps Building, and the garden
// wall of Merton Court. One photograph of about 2015 shows them from the roof:
// buff stone walls, a slot of glass below a flat roof of pebbles, covered steps
// beside the long building, and a wall with grey buttresses and a stone coping.
// https://www.rhpartnership.co.uk/projects/cripps-building
// The sides towards the service court, the doors and the glass between the steps
// and the hall are estimates.

const buff = 'stone:#eee5d5',
  grey = 'portland:#cfc7b6',
  edge = 2.5,
  top = 2.83

/** A plan rectangle of the lodge as a block. V runs away from the viewer of the south side. */
const block = (k: Kit, [a, b, c, d]: Span, y: number, high: number, finish: string) =>
  stand(k, [a, b, -d, -c], y, high, finish)
/** A low window just under the roof, in a frame of its own. */
function slotWindow(k: Kit, x: number, w: number) {
  sheetAt(k, x - w / 2, x + w / 2, 1.76, 2.3, 0.012, pane)
  for (const y of [1.76, 2.3]) k.box(x, y, 0.02, w + 0.08, 0.07, 0.07, dark)
  for (const u of [-w / 2, 0, w / 2]) k.box(x + u, 2.03, 0.02, 0.07, 0.6, 0.07, dark)
  k.box(x, 1.7, 0.03, w + 0.2, 0.06, 0.12, stone)
}
function atLodge(k: Kit, paint: () => void) {
  const [x, z] = lodgeAt(0, 0)
  rigid(k, cloister, () => k.at(x, 0, z, yawOf(lodgeDir), paint))
}

export function lodge(k: Kit) {
  atLodge(k, () => {
    for (const span of [...lodgeRooms, lodgeWall]) block(k, span, -2.5, edge, buff)
    // A pale edge runs round the roof. Pebbles lie on it, and lead over the steps.
    for (const [a, b, c, d] of lodgeRoof)
      block(k, [a - (a ? 0 : -0.04), b + (b > 21 ? 0.1 : 0), c - 0.1, d + 0.1], edge, top, concrete)
    block(k, [6.5, 8.75, 0.25, 7.95], top, top + 0.02, roofing)
    block(k, [8.75, 12.3, 0.25, 6.2], top, top + 0.02, roofing)
    block(k, [12.75, 21.05, -1.8, 3], top, top + 0.02, roofing)
    block(k, [0.3, 6.35, 0.25, 7.95], top, top + 0.02, board)
    k.cyl(10.6, top + 0.2, -3.4, 0.13, 0.13, 0.4, sheet, 10)
    k.box(16.8, top + 0.16, -0.9, 1.3, 0.3, 1.3, sheet)
    k.box(16.8, top + 0.33, -0.9, 1.1, 0.05, 1.1, pane)
    block(k, [3.9, 6.3, 7.85, 8.2], 2.2, edge, concrete)
    block(k, [0.1, 6.3, 5.2, 7.85], edge - 0.04, edge + 0.01, ceiling)

    // Glass towards the cloister, with the door beside the head of the steps.
    k.at(0.07, 0, -5.2, -Math.PI / 2, () => {
      glazedWall(k, 0.12, 5, 0.01, -0.36, 2.42, 1.2)
      k.box(0.73, 1.72, 0.03, 1.2, 0.06, 0.07, dark)
      k.box(1.18, 0.75, 0.09, 0.03, 0.5, 0.04, steel)
    })
    // Glass between the steps and the hall, down to the level of each floor.
    k.at(0, 0, -5.2, Math.PI, () => {
      glazedWall(k, -3.55, -0.2, 0.02, -0.34, 2.42, 1.12)
      glazedWall(k, -6.2, -3.62, 0.02, -0.74, 2.42, 1.29)
      k.box(-4.91, 1.42, 0.04, 2.5, 0.06, 0.07, dark)
      for (const s of [-1, 1]) k.box(-4.91 + s * 0.12, 0.36, 0.1, 0.03, 0.5, 0.04, steel)
    })
    // A rail follows the steps on the side of the outer wall.
    k.box(2.95, 0.36, -7.76, 1.75, 0.045, 0.045, steel, 0, 0, -0.33)

    // The forecourt sees one slot beside the hall, and the doors of the store.
    k.at(0, 0, -6.45, Math.PI, () => slotWindow(k, -10.75, 1.7))
    k.at(0, 0, -3.25, Math.PI, () => {
      for (const x of [-13.9, -20]) slotWindow(k, x, 1.6)
      k.box(-16.9, 0.62, 0.02, 2.02, 2.7, 0.08, dark)
      for (const s of [-1, 1]) {
        k.box(-16.9 + s * 0.48, 0.6, 0.06, 0.92, 2.58, 0.05, 'matte:#80603f')
        for (let i = -2; i <= 2; i++)
          k.box(-16.9 + s * 0.48 + i * 0.18, 0.6, 0.087, 0.012, 2.56, 0.008, 'matte:#5f452c')
        k.box(-16.9 + s * 0.1, 0.42, 0.11, 0.03, 0.4, 0.04, steel)
      }
    })
    // Over the service court the wall stands on lower ground.
    for (const x of [3.2, 8.4]) slotWindow(k, x, 1.8)
    k.at(0, 0, 2.05, 0, () => {
      for (const x of [14.6, 18.8]) slotWindow(k, x, 1.8)
    })
  })
}

const greens = [foliage('#5c7440'), foliage('#6f8a45'), foliage('#4f6a3c')]
/** The garden wall and the terrace below it, on the forecourt side of Merton Court. */
export function mertonCourt(k: Kit) {
  if (k.scope === 'building') return
  const { u, from, to, depth, top: crest, buttress } = courtWall
  atLodge(k, () => {
    block(k, [u - depth / 2, u + depth / 2, from, to], -1.4, crest, buff)
    block(k, [u - depth / 2 - 0.05, u + depth / 2 + 0.05, from, to + 0.05], crest, crest + 0.09, roofing)
    for (const v of buttresses) {
      const back = u - depth / 2,
        s = buttress / 2
      block(k, [back - 0.4, back, v - s, v + s], -1.4, crest - 0.75, grey)
      // The head slopes back to the wall.
      const [y, h] = [crest - 0.75, crest - 0.15]
      const at = (x: number, z: number, t: number): [number, number, number] => [x, t, -z]
      const [a, b, c, d] = [
        at(back - 0.4, v - s, y),
        at(back - 0.4, v + s, y),
        at(back, v + s, h),
        at(back, v - s, h),
      ]
      k.tri(b, a, d, grey)
      k.tri(b, d, c, grey)
      k.tri(a, at(back, v - s, y), d, grey)
      k.tri(at(back, v + s, y), b, c, grey)
    }
  })
  // The terrace ends in a step of long stones above the lawn.
  const n = 14,
    [start, end] = terrace.v
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => lodgeAt(terrace.from - 0.17, start + ((end - start) * j) / n))
    terrain(k, () =>
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf([b[0] - a[0], b[1] - a[1]]), () =>
        k.box(0, -0.02, 0, Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.012, 0.23, 0.36, 'portland:#d9ccb2')
      )
    )
    // Bare earth at the foot of the wall.
    const [c, d] = [i, i + 1].map((j) => lodgeAt(-0.28, start + ((end - start) * j) / n))
    terrain(k, () =>
      k.at((c[0] + d[0]) / 2, 0, (c[1] + d[1]) / 2, yawOf([d[0] - c[0], d[1] - c[1]]), () =>
        k.box(0, -0.03, 0, Math.hypot(d[0] - c[0], d[1] - c[1]), 0.17, 0.94, 'matte:#54453a')
      )
    )
  }
  for (const [i, { v, width, height }] of bushes.entries()) {
    const [x, z] = lodgeAt((terrace.bed[0] + terrace.bed[1]) / 2 - 0.1, v)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.05, z], width, height, greens[i % 3], { seed: i * 1.3, size: 0.4 })
    )
  }
}
