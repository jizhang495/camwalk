import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  creeper,
  dim,
  mullioned,
  roof,
  wall,
  white,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { grounds, onSite, pave, railing } from '../regional/hamiltonParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The narrow white house east of 13 Hamilton Road: painted brick under one gable,
// French windows with an iron rail above a tall window in three lights, a climber
// at the corner and a slatted store for bins in front.
// https://www.geograph.org.uk/photo/8438865 (19 October 2026)
// The photograph shows it taller than the height survey, which is probably older
// than the upper floor, so the heights come from the photograph. The number on the
// door is unknown. The sides, the back and the rear wing are estimates.
const brick = coat('painted:#e6e3da'),
  slate = coat('slate:#686b6f')
const look: Look = { brick, red: brick, stone: '#dedbd1' }
const wide = 3.92,
  rear = 11.1,
  eaves = 5.35,
  ridge = 6.95
const tops: Vec2[] = [
  [0, eaves],
  [wide / 2, ridge],
  [wide, eaves],
]
const glazed = (x: number, w: number, low: number, top: number): Light => ({
  x,
  w,
  low,
  top,
  panes: 'open',
  head: 'none',
  deep: 0.12,
})

function house(k: Kit) {
  const upper = glazed(1.85, 1.12, 3.05, 5.15),
    lower = glazed(1.75, 1.6, 0.55, 2.35),
    door = glazed(3.35, 0.82, 0.05, 2.2)
  wall(k, [0, 0], [wide, 0], tops, look, {
    lights: [upper, lower, door],
    more: () => {
      const frame = '#4a4038'
      k.at(upper.x - 0.56, 0, -0.05, 0, () =>
        mullioned(k, 1.12, 3.05, 5.15, 2, { transom: 0.82, frame: white })
      )
      k.at(lower.x - 0.8, 0, -0.05, 0, () => mullioned(k, 1.6, 0.55, 2.35, 3, { transom: 0, frame }))
      k.box(door.x, 1.12, -0.08, 0.8, 2.12, 0.06, '#37423c')
      k.box(door.x, 1.72, -0.04, 0.4, 0.6, 0.03, 'glass:#35404a')
      k.at(upper.x - 0.72, 0, 0.16, 0, () => railing(k, 1.44, 2.98, 3.98, { spikes: false, every: 0.11 }))
      k.box(upper.x, 2.98, 0.08, 1.48, 0.05, 0.2, '#26282a')
      downpipe(k, 0.12, eaves - 0.2, 0, '#2e3032')
      if (k.scope === 'district') {
        creeper(
          k,
          [
            [2.75, 0.1],
            [2.8, 2.4],
            [3.2, 3.1],
            [3.5, 4],
          ],
          0.7,
          90,
          ['#6f8c4c', '#7f9c58', '#5f7a40'],
          0.28
        )
        creeper(
          k,
          [
            [2.7, 2.6],
            [1.2, 2.75],
            [0.6, 2.7],
          ],
          0.32,
          45,
          ['#6f8c4c', '#7f9c58', '#5f7a40'],
          0.24
        )
      }
    },
  })
  const sash = (x: number, low: number): Light => ({
    x,
    w: 0.8,
    low,
    top: low + 1.1,
    panes: [1, 1],
    head: 'none',
  })
  wall(k, [wide, 0], [wide, rear], eaves, look, { lights: [sash(3, 3.6), sash(3, 1)] })
  wall(k, [wide, rear], [0, rear], tops, look, { lights: [sash(2, 3.6), sash(2, 1)] })
  wall(k, [0, rear], [0, 0], eaves, look, { lights: [sash(3.4, 3.8)] })
  // Lower wing at the back, with a lean-to roof.
  const [a, b, near] = [wide, 6.95, 5.55]
  wall(
    k,
    [a, near],
    [b, near],
    [
      [0, 4.9],
      [b - a, 2.9],
    ],
    look,
    {
      lights: [glazed(1.5, 0.9, 0.05, 2.15)],
      more: () => {
        k.at(1.05, 0, -0.05, 0, () => mullioned(k, 0.9, 0.05, 2.15, 1, { transom: 0.7, frame: white }))
      },
    }
  )
  wall(k, [b, near], [b, rear], 2.9, look, { lights: [sash(2.8, 1)] })
  wall(
    k,
    [b, rear],
    [a, rear],
    [
      [0, 2.9],
      [b - a, 4.9],
    ],
    look
  )
  k.at(0, 0, 0, 0, () => {
    const pitch = 2 / (b - a)
    roof(k, {
      u: [a - (b - a), b],
      v: [near, rear],
      along: 'v',
      eaves: [2.9, 2.9],
      ridge: 2.9 + pitch * (b - a),
      at: a,
      ends: ['gable', 'gable'],
      over: [-(b - a) * 0.98, 0.2],
      verge: 0.12,
      cover: slate,
      board: '#3a3d40',
    })
  })
  roof(k, {
    u: [0, wide],
    v: [0, rear],
    along: 'v',
    eaves,
    ridge,
    ends: ['gable', 'gable'],
    verge: 0.1,
    over: 0.16,
    cover: slate,
    board: '#e2dfd6',
  })
  k.rod(wide / 2, ridge + 0.03, 0.1, wide / 2, ridge + 0.03, -rear - 0.1, 0.07, '#55585b', 6)
}

/** Two slatted cabinets for bins. */
function binStore(k: Kit) {
  const tint = '#8b7c6c'
  for (const u of [-0.1, 1.5]) {
    k.box(u, 0.62, 1.85, 1.5, 1.2, 0.84, dim(tint, 0.55))
    for (let i = 0; i < 10; i++) {
      k.box(u, 0.1 + i * 0.12, 2.29, 1.54, 0.085, 0.03, dim(tint, i % 2 ? 1 : 0.92))
      for (const s of [-1, 1]) k.box(u + s * 0.77, 0.1 + i * 0.12, 1.85, 0.03, 0.085, 0.88, dim(tint, 0.95))
    }
    k.box(u, 1.26, 1.86, 1.6, 0.05, 0.96, dim(tint, 1.05))
  }
}

const model: BuildingDetail = {
  id: 'w179649172',
  name: 'White house beside 13 Hamilton Road',
  view: [772.9, -1149.4, 775.3, -1157, 3.8],
  wall: 'paintedStock:#e6e3da',
  roof: 'slate:#a09798',
  eaves,
  mass(k) {
    onSite(k, 'cottage', () => {
      house(k)
      if (k.scope === 'building') return
      binStore(k)
      pave(
        k,
        [
          [-1, -5.4],
          [4, -5.4],
          [4, 0],
          [-1, 0],
        ],
        'pavers:#b3a58f'
      )
    })
    grounds(k, 'cottage', {
      shrubs: [
        { at: [4.6, -0.7], wide: 1.2, high: 1.5, tint: '#5f7a40' },
        { at: [5.9, -0.4], wide: 1.4, high: 1.2, tint: '#6f8c4c' },
      ],
    })
    return true
  },
}
export default model
