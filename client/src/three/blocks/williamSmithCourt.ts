import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { planBlock, type BlockPlan, type Opening } from '../regional/homeBlockPlan'
import type { BlockOptions } from '../regional/homeBlocks'
import { coat, panel } from '../regional/homeFinish'
import { alongEdge } from '../regional/homeRoof'

// Continue the colours of w4196770, but take the brick panels and the
// two different rail heights from the close's 2021 and 2024 particulars.
const frame = '#4a332e'
const brick = 'brick:#aa664e'
const buff = 'gault:#d0b585'
const tiles = 'concrete:#695549'

function joinery(k: Kit, { x, w, low, top, deep, letter }: Opening) {
  if (letter === 'g') return
  if (letter === 'D') {
    // Small unlettered entry panel beside the glazed leaf and side light.
    const at = x + w / 2 + 0.16
    k.box(at, 1.27, 0.03, 0.16, 0.31, 0.06, 'metal:#a9a396')
    k.box(at, 1.34, 0.063, 0.113, 0.08, 0.012, '#403c39')
    for (const s of [-1, 1]) k.box(at + s * 0.031, 1.2, 0.066, 0.032, 0.063, 0.018, 'metal:#605850')
    return
  }
  // Deep living room panes sit above a low safety rail. Smaller kitchen
  // and bathroom casements have a fanlight at the head instead.
  const rail = letter === 'W' || letter === 'n' ? low + 0.34 : top - 0.36
  k.box(x, rail, 0.031 - deep, w - 0.11, 0.06, 0.061, frame)
  // Soldier course in front of both the buff wall and the red panels.
  panel(k, x - w / 2 - 0.045, x + w / 2 + 0.045, top, top + 0.21, 0.032, {
    ...coat('brick:#a65f47'),
    turn: Math.PI / 2,
  })
}

type Wing = Required<Pick<BlockOptions, 'front' | 'eaves' | 'ridge' | 'ground' | 'walls' | 'widths' | 'clad'>> &
  Pick<BlockOptions, 'bars'>

export function williamSmithCourt(wing: Wing) {
  const options: BlockOptions = {
    ...wing,
    floors: 3,
    wall: buff,
    base: brick,
    cover: tiles,
    bands: [],
    lintel: undefined,
    finishes: { r: brick },
    frame,
    door: '#553c33',
    trim: '#4c3b32',
    gutter: '#3d3734',
    sill: '#5a443c',
    head: 2.18,
    canopy: 'hood',
    slab: '#65594e',
    sizes: {
      W: [1.82, 1.54, 2],
      n: [0.95, 1.54, 1],
      w: [1.06, 1.13, 1],
      s: [0.65, 1.04, 1],
      D: [1.38, 2.15, 1],
      g: [1.38, 2.2, 2],
    },
    // The mapped footways already run up to all three thresholds.
    paths: false,
  }
  let plan: BlockPlan | undefined
  return {
    wall: buff,
    roof: tiles,
    eaves: wing.eaves,
    roofRise: wing.ridge - wing.eaves,
    mass(k, site) {
      const court = (plan ??= planBlock([site.id, 'courtFlats', options], []))
      paintBlockPlan(k, court)
      const { x, z, dx, dz } = court.frame
      k.at(x, 0, z, Math.atan2(-dz, dx), () => {
        for (const wall of court.volumes[0].walls) {
          if (!wall.openings.length) continue
          alongEdge(k, wall.p, wall.q, () => {
            for (const opening of wall.openings) joinery(k, opening)
          })
        }
      })
      return true
    },
  } satisfies Pick<BuildingDetail, 'wall' | 'roof' | 'eaves' | 'roofRise' | 'mass'>
}
