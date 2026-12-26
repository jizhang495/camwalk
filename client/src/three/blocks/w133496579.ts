import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { ground, plane, side } from '../regional/catharineParts'
import { frontOf } from '../regional/catharinePlan'
import { broadTree } from '../regional/castleEndTrees'
import { forecourt, soil } from '../regional/cavendishPlace'
import {
  endWall,
  flank,
  rearBrick,
  row,
  scroll,
  sideWing,
  slates,
  white,
  type Home,
} from '../regional/cavendishRow'
import { onFront, type Site } from '../regional/gwydirParts'
import { westRow as plan } from '../regional/leahPlan'
import { parkedCar } from '../regional/parking'
import { boardFence, gardenWall, lampColumn } from '../regional/placeParts'
import { glazing } from '../regional/stMartinParts'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// 2 to 16 Cavendish Place, eight homes in the west row, with no. 16 at the south end.
// cavendishRow.ts has the design which the three rows share.
// Seen in the pictures of no. 16 of March 2026, front and back: the wing with the curved
// brick, the doors of nos 8 to 16, the pipes, the hedge, the lamp at the kerb and the tree
// before no. 10. https://www.rightmove.co.uk/properties/173747705
// The end wall, the slates of the wing and the room behind it with its two roof lights show
// in the aerial pictures of 3 Wetenhall Road of June 2025:
// https://www.rightmove.co.uk/properties/161345507
// Measured in the 2019 survey: all heights and depths, and the step before nos 4 and 2.
// Estimates: the doors of nos 2 to 6, the end wall at no. 2, the fences, the sheds and
// the shrubs on the green strip.
const { step, count, back, deep, yard, wing, room } = plan
const doors = ['#1f3a6b', '#dbd8c0', '#1f3a6b', '#b8a69c', '#3f9aa3', '#43564c', '#2b3d63', '#a3bfc6']
const homes: Home[] = doors.map((door, i) => ({ door, set: back[i] }))
const boards = '#7b4234',
  end = count * step,
  turn = 6 * step

/** One-storey room behind the wing under a slate gable. */
function gardenRoom(k: Kit, s: Site) {
  const { from, to, near, far } = room,
    [eaves, peak] = [2.65, 3.75],
    m = (from + to) / 2,
    mid = (near + far) / 2
  const bands: [number, typeof rearBrick][] = [[99, rearBrick]]
  side(k, s, [far, -to], [near, -from], {
    tops: [
      [0, eaves],
      [Math.hypot(far - near, to - from) / 2, peak],
      [Math.hypot(far - near, to - from), eaves],
    ],
    bands,
  })
  side(k, s, [near, -from], [-wing.wide, -from], { tops: eaves, bands })
  side(k, s, [0, -to], [far, -to], {
    tops: eaves,
    bands,
    items: [
      {
        from: 0.6,
        to: 2.9,
        top: 2.16,
        deep: 0.07,
        paint: (k, o) => {
          const leaf = { wide: 1, bars: [0.3, 0.62], hinged: white }
          glazing(k, o, [leaf, leaf, leaf], { frame: white, f: 0.06 })
          k.box(o.x, o.low - 0.03, 0.06, o.w + 0.1, 0.07, 0.3, '#cfc6b3')
        },
      },
    ],
  })
  const low = eaves - 0.08
  plane(
    k,
    s,
    slates,
    low,
    [near - 0.08, low, -from + 0.12],
    [0, low, -from + 0.12],
    [0, peak, -m],
    [mid - 0.08, peak, -m]
  )
  plane(
    k,
    s,
    slates,
    low,
    [0, low, -to - 0.12],
    [far - 0.08, low, -to - 0.12],
    [mid - 0.08, peak, -m],
    [0, peak, -m]
  )
  k.rod(mid - 0.08, peak + 0.02, -m, 0, peak + 0.02, -m, 0.07, '#8b9094', 6)
  k.box((far + 0) / 2, low + 0.02, -to - 0.16, -far, 0.09, 0.1, '#25272a')
  // Roof lights on both slopes.
  const pitch = Math.atan((peak - low) / (m - from + 0.12))
  for (const t of [-1, 1])
    k.at(-1.6, (low + peak) / 2 + 0.03, -m + t * (m - from) * 0.5, t > 0 ? 0 : Math.PI, () => {
      k.box(0, 0.03, 0, 0.98, 0.09, 1.18, '#4b5053', pitch)
      k.box(0, 0.07, 0.003, 0.78, 0.03, 0.98, 'glass:#6d7f8b', pitch)
    })
}

function yards(k: Kit, s: Site) {
  const paved = 3.4
  for (let i = 0; i < count; i++) {
    const v = deep + (i > 5 ? back[count - 1] : 0)
    boardFence(
      k,
      [
        [(i + 1) * step, -deep - (i > 4 ? back[count - 1] : 0)],
        [(i + 1) * step, -yard],
      ],
      1.7,
      boards
    )
    const [a, b] = [(i ? i * step : -3.5) + 0.05, (i + 1) * step - 0.05]
    ground(k, 0.012, 'flags:#b9ac90', [a, -v], [b, -v], [b, -v - paved], [a, -v - paved])
    if (i % 3 === 1)
      ground(
        k,
        0.012,
        'aggregate:#cdbf9f',
        [a, -v - paved],
        [b, -v - paved],
        [b, -yard + 0.1],
        [a, -yard + 0.1]
      )
    // Timber stores at the foot of three yards.
    if (i % 3 === 0) {
      const x = (i ? i * step : 0) + 1.15,
        z = -yard + 0.85
      k.at(x, s.grade(x, z), z, 0, () => {
        k.box(0, 0.93, 0, 1.7, 1.86, 1.2, 'matte:#8a6a4d')
        for (let j = 1; j < 9; j++) k.box(-0.85 + j * 0.189, 0.93, 0.605, 0.014, 1.8, 0.012, '#5d4634')
        k.box(0, 1.92, 0.04, 1.86, 0.07, 1.42, '#5a5751', 0.07)
      })
    }
  }
  boardFence(
    k,
    [
      [end, -yard],
      [-4.4, -yard],
    ],
    1.7,
    boards
  )
}

/** Brick wall and gate beside no. 16, and the green strip between it and the road's end. */
function southSide(k: Kit, s: Site) {
  const flip = (line: Vec2[]) => line.map(([u, v]): Vec2 => [u, -v])
  gardenWall(k, flip(plan.wall), 1.9, 'stock:#d8c494', 'stone:#b3ab9c', 0.22)
  boardFence(k, flip(plan.gate), 1.75, '#5a5046')
  ground(k, 0.03, soil, [-4.34, 0], [-2.72, 0], [-2.72, 7], [-4.34, 7])
  ground(k, 0.03, 'grass:#8f9b6a', [-4.5, 7.3], [-2.4, 7.3], [-2.4, 14.6], [-4.5, 14.6])
  const leaf = ['#5f7a3f', '#6f8a45', '#7d8a45', '#57733c'].map(foliage)
  for (let i = 0; i < 9; i++) {
    const z = 0.7 + i * 1.55,
      x = -3.65 + (i % 2) * 0.35,
      size = 1.05 + (i % 3) * 0.2
    leafyShrub(k, [x, s.grade(x, z), z], size, 0.72 + ((i * 2) % 3) * 0.08, leaf[i % 4], {
      seed: 20 + i,
      cards: 46,
    })
  }
}

export default {
  id: 'w133496579',
  name: '2 to 16 Cavendish Place',
  view: [1892.6, 360.8, 1881.2, 361.6, 3.8],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      const set = back[count - 1]
      row(k, s, { from: 0, step, homes, doorLeft: true, pipes: [1, 3, 5, 7] })
      // South end, the step between nos 6 and 4, and the north end.
      endWall(k, s, 0, 0, scroll(), 'left')
      flank(k, s, 0, 0, false)
      endWall(k, s, turn - 0.3, 0, scroll(set), 'right')
      flank(k, s, turn, -set, false, 8.2)
      endWall(k, s, end - 0.3, -set, scroll(), 'right')
      flank(k, s, end, -set, true)
      sideWing(k, s, 0, 0, wing.wide, wing.deep, -1)
      gardenRoom(k, s)
      if (k.scope === 'building') return
      yards(k, s)
      southSide(k, s)
      forecourt(k, s, {
        from: 0,
        step,
        homes: homes.map(({ set = 0 }) => ({ front: -set })),
        window: step - 1.5,
        kerb: plan.kerb,
        left: -wing.wide,
        strips: ['hedge', 'shrubs', 'shrubs', 'shrubs', 'shrubs', 'hedge', 'shrubs'],
      })
    })
    const at = frontOf(plan.id, plan.edge)
    if (!at || k.scope === 'building') return true
    const yaw = yawOf(at(0, 0), at(1, 0))
    lampColumn(k, ...at(...plan.lamp), yaw, 5, 'metal:#8d9292')
    terrain(k, () => {
      const { u, v } = plan.car
      parkedCar(k, { centre: at(u, v), yaw: yaw + Math.PI, paint: 1, scale: 1, height: 1 })
    })
    broadTree(k, {
      at: at(...plan.tree.at),
      h: 6.2,
      r: 1.75,
      girth: plan.tree.girth,
      clear: 1.7,
      limbs: 12,
      sprays: 46,
      size: 0.5,
      tints: ['#7f9c5c', '#6f8c4f', '#90ab68'],
      bark: '#7d7063',
      stems: 3,
    })
    return true
  },
} satisfies BuildingDetail
