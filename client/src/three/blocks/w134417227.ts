import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, sheet } from '../regional/homeFinish'
import {
  eavesBoard,
  flags,
  onEdge,
  onFront,
  opening,
  slope,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// The former tape shop at the head of Gwydir Street, a single-storey lean-to
// against No. 2. Red frames, a blue door between two display windows, black
// tiles below them and a weathered grey board above.
// Seen on: https://www.geograph.org.uk/photo/5293470 (25 February 2017, used to
// scale the front) and https://www.geograph.org.uk/photo/5688018 (22 February
// 2018). The newest view on https://theedkins.co.uk/jo/gwydir/house2a.htm shows
// it closed and boarded, so the fascia carries no name. The height follows the
// 2019 survey, and the back is not on a photograph.
const red = '#b3221f',
  tile = '#151618',
  gap = '#5a5a58',
  boards = '#8d8b88'
const brick = coat('gault:#a4926a'),
  plain: Bands = [[99, brick]]
const parapet = 3.52,
  head = 2.66,
  stall = 0.7

/** Black glazed tiles with a few missing, on the riser under a window. */
function tiled(k: Kit, l: number, r: number, low: number, seed: number) {
  k.box((l + r) / 2, (low + stall) / 2, -0.06, r - l, stall - low, 0.12, gap)
  const size = 0.152,
    rows = Math.ceil((stall - low) / size),
    n = Math.round((r - l) / size),
    w = (r - l) / n
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < n; i++) {
      // The lost ones lie near the pavement.
      const luck = Math.abs(Math.sin((i + 1) * 12.9 + (j + 1) * 78.2 + seed) * 43758.5) % 1
      if (luck < (j ? 0.04 : 0.22)) continue
      const y = stall - (rows - 1 - j) * size
      sheet(
        k,
        l + i * w + 0.004,
        l + (i + 1) * w - 0.004,
        Math.max(low, y - size + 0.004),
        y - 0.004,
        0.006,
        luck > 0.8 ? '#1f2124' : tile
      )
    }
}

function shopfront(k: Kit, s: Site, w: number) {
  const low = s.foot([0, 0], [w, 0])
  const step = s.grade(2.62, 0.3) + 0.03
  const [doorL, doorR, deep] = [2.24, 3.12, 0.85]
  // Brick pier at the free end, black pilaster beside No. 2.
  k.box(0.14, (low + head) / 2, -0.1, 0.28, head - low, 0.24, 'stock:#c9b98e')
  k.box(0.14, 0.2, 0.012, 0.29, 0.62, 0.03, 'brick:#a5624c')
  k.box(w - 0.11, (low + head) / 2, -0.04, 0.22, head - low, 0.12, '#191a1c')
  tiled(k, 0.28, doorL, low, 1)
  tiled(k, 3.42, w - 0.22, low, 5)
  // The right-hand window turns back to the door at an angle.
  const back: Vec2 = [doorR, -deep]
  onEdge(k, back, [3.42, 0], (l) => tiled(k, 0, l, low, 9))

  const glazed = (l: number, r: number) => {
    const m = (l + r) / 2,
      wide = r - l
    k.box(m, stall + 0.035, 0.02, wide, 0.09, 0.14, red)
    k.box(m, head - 0.05, 0.01, wide, 0.1, 0.12, red)
    for (const x of [l + 0.045, r - 0.045]) k.box(x, (stall + head) / 2, 0.01, 0.09, head - stall, 0.12, red)
    // White boards close the inside of the window behind the glass.
    const n = Math.max(2, Math.round(wide / 0.62))
    for (let i = 0; i < n; i++) {
      const [a, b] = [l + 0.09 + (i * (wide - 0.18)) / n, l + 0.09 + ((i + 1) * (wide - 0.18)) / n]
      sheet(k, a + 0.004, b - 0.004, stall + 0.07, head - 0.09, -0.16, i % 2 ? '#c5c3ba' : '#cfcdc4')
    }
    k.box(m, 1.62, -0.13, wide - 0.2, 0.05, 0.03, '#a8a498')
    k.box(m, (stall + head) / 2, -0.03, wide - 0.17, head - stall - 0.16, 0.012, 'plateGlass:#aebdc0')
    k.box(m, stall + 0.03, -0.12, wide - 0.1, 0.03, 0.24, '#8f8b82')
  }
  glazed(0.28, doorL)
  glazed(3.42, w - 0.22)
  onEdge(k, back, [3.42, 0], (l) => glazed(0, l))
  // Straight side of the recess, then the door.
  onEdge(k, [doorL, 0], [doorL, -deep], (l) => {
    tiled(k, 0, l, low, 3)
    glazed(0, l)
  })
  k.at(0, 0, -deep, 0, () => {
    const m = (doorL + doorR) / 2,
      wide = doorR - doorL
    k.box(m, (step + head) / 2, 0.02, wide, head - step, 0.05, red)
    k.box(m, step + 1.02, 0.05, wide - 0.14, 2.02, 0.05, '#1f3a78')
    for (const [y, h] of [
      [0.55, 0.75],
      [1.5, 0.8],
    ])
      sheet(k, m - wide / 2 + 0.2, m + wide / 2 - 0.2, step + y - h / 2, step + y + h / 2, 0.077, '#1a3168')
    sheet(k, m - wide / 2 + 0.09, m + wide / 2 - 0.09, step + 2.1, head - 0.06, 0.047, 'glass:#3a4246')
    k.box(m + 0.28, step + 1.05, 0.09, 0.04, 0.1, 0.05, '#b9b7b0')
  })
  const floor = '#6f6c66'
  k.tri([doorL, step, 0], [3.42, step, 0], [doorR, step, -deep], floor)
  k.tri([doorL, step, 0], [doorR, step, -deep], [doorL, step, -deep], floor)
  k.tri([3.42, head, 0], [doorL, head, 0], [doorL, head, -deep], '#8a2a27')
  k.tri([3.42, head, 0], [doorL, head, -deep], [doorR, head, -deep], '#8a2a27')

  // Weathered boards over the window, a bare panel where the name was, and a ragged strip of felt on top.
  k.box(w / 2, (head + parapet) / 2, -0.04, w, parapet - head, 0.12, boards)
  const lines = [2.86, 3.08, 3.3]
  for (const y of lines) sheet(k, 0, w, y - 0.006, y + 0.006, 0.022, '#6a6866')
  ;[0.9, 2.1, 3.3, 4.5].forEach((x, i) =>
    sheet(k, x - 0.004, x + 0.004, i % 2 ? 2.86 : head, i % 2 ? 3.3 : 3.08, 0.023, '#6f6d6b')
  )
  k.box(2.75, 3.1, 0.03, 3.3, 0.5, 0.03, '#a5a4a1')
  for (const x of [1.16, 2.2, 3.3, 4.34])
    for (const y of [2.9, 3.3]) k.box(x, y, 0.048, 0.025, 0.025, 0.012, '#6c6b69')
  k.box(w / 2, head + 0.02, 0.03, w, 0.06, 0.14, red)
  for (let i = 0; i < 9; i++)
    k.box(
      ((i + 0.5) * w) / 9,
      parapet + 0.02 + (i % 3) * 0.012,
      -0.05,
      w / 9 + 0.01,
      0.06 + (i % 2) * 0.03,
      0.17,
      i % 2 ? '#3b3532' : '#46403c'
    )
}

function shell(k: Kit, s: Site, w: number) {
  const [, se, ne] = s.ring
  const [low, high] = [3.1, 4.25]
  const front = -0.12
  const depth = (x: number) => ne[1] + ((se[1] - ne[1]) * (x - ne[0])) / (se[0] - ne[0])
  const at = (x: number) => low + ((high - low) * x) / w
  // Boarded gable of the lean-to over the parapet.
  wall(
    k,
    s,
    [0.6, front],
    [w, front],
    {
      base: 2.9,
      tops: [
        [0, at(0.6)],
        [w - 0.6, high],
      ],
      bands: [[99, flat('#232426')]],
    },
    () => {
      k.box(
        (w - 0.6) / 2,
        (at(0.6) + high) / 2 + 0.03,
        0.05,
        Math.hypot(w - 0.6, high - at(0.6)),
        0.12,
        0.09,
        '#8b8984',
        0,
        0,
        Math.atan2(high - at(0.6), w - 0.6)
      )
    }
  )
  slope(
    k,
    s,
    [
      [0.02, at(0.02), front],
      [w, high, front],
      [se[0], high, se[1] - 0.12],
      [ne[0] - 0.05, at(ne[0]), ne[1] - 0.12],
    ],
    coat('felt:#5b5a59'),
    low
  )
  // The free side leans in towards the back of the plot.
  const edge: Vec2 = [ne[0], depth(ne[0])]
  slope(
    k,
    s,
    [
      [0.02, at(0.02), front],
      [ne[0] - 0.05, at(ne[0]), ne[1] - 0.12],
      [ne[0] - 0.14, at(0.02) - 0.02, ne[1] - 0.12],
    ],
    coat('felt:#5b5a59'),
    low
  )
  const light = opening(3.3, 0.9, 1.5, 2.3)
  wall(k, s, edge, [0, 0], { tops: 3.1, bands: plain, ops: [light] }, () =>
    sheet(k, 2.85, 3.75, 1.5, 2.3, -0.1, 'glass:#5b6468')
  )
  eavesBoard(k, edge, [0, -0.2], low + 0.06, { trim: '#55524e', gutter: '#26282b', out: 0.08, drop: 0.02 })
  const entry = opening(1.2, 0.86, 0.03, 2.05)
  wall(
    k,
    s,
    se,
    edge,
    {
      tops: [
        [0, high],
        [se[0] - ne[0], at(ne[0])],
      ],
      bands: plain,
      ops: [entry],
    },
    () => {
      k.box(1.2, 1.04, -0.08, 0.86, 2.02, 0.05, '#5c5f5e')
    }
  )
}

const model: BuildingDetail = {
  id: 'w134417227',
  name: 'Former tape shop, Gwydir Street',
  tenantUnverified: true,
  view: [1463.6, -51.6, 1470.2, -54, 2],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      flags(k, s.width)
      shopfront(k, s, s.width)
      shell(k, s, s.width)
    })
    return true
  },
}
export default model
