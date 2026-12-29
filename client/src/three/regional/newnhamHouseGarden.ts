import type { Feature, Vec2 } from '../../geo'
import { rng } from '../../art/pixel'
import { elevation } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import { later, rigid, type Kit } from '../kit'
import { foliage, leafSprays, leafyShrub } from '../plants'
import { walkHeight } from '../walkHeight'
import { broadTree, type Tree } from './castleEndTrees'
import { coat } from './homeFinish'
import { boards, ivy } from './maltingLaneParts'
import { pier, wallAlong } from './newnhamHouseParts'
import {
  border,
  cornerPanel,
  eastWall,
  fence,
  fenceHigh,
  garden,
  gatePiers,
  house,
  laneHigh,
  laneWall,
  lowWall,
  pergola,
  pergolaBend,
  pergolaHigh,
  pergolaWall,
  pierHigh,
  pierSize,
  plan,
  postDepth,
  roadHigh,
  roadWall,
  shrubs,
  trunks,
  wallThick,
  yardGate,
  yews,
} from './newnhamHousePlan'
import { bush, evergreen, hedge as clipped, laurel, yewClump, type Random } from './newnhamPlanting'
import { along, boardFence, hedge, pave } from './placeParts'

// Garden of Newnham House: the wall with its hedge and the gate on Newnham Road, the walls and
// the brick pergola on Malting Lane, and the trees behind them.
// Views, all CC BY-SA 2.0 on Geograph: gate 787441, wall 787443 and trees 783153 (14 April 2008),
// corner with the timber gates 5525588 (20 May 2017), lane 787379 and 783063 (14 April 2008),
// 2203444 and 2203452 (20 December 2010), 6721782 (3 January 2021), 8337677 (9 June 2026).
// Trees stand where the 1 m survey has crowns. Their species are named only where a view
// shows them. The doorway from the garden path to the lane is an estimate.
const grey = coat('gault:#a59b86'),
  bright = coat('gault:#c0ae8b'),
  old = coat('gault:#9b8a6c'),
  brown = coat('gault:#8d7560'),
  worn = coat('gault:#7f6a55'),
  red = { tint: 'mixedStock:#ffdecb:#ac9785:0.63', scale: 1, gain: 1.15 },
  silver = '#aaa69b',
  setts = 'setts:#dccfc3'

/** Offset of a line by `d` metres out from its outer face. */
export function beside(line: Vec2[], d: number): Vec2[] {
  return line.map((p, i) => {
    const [a, b] = [line[i && i - 1], line[Math.min(line.length - 1, i + 1)]],
      l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [p[0] - ((b[1] - a[1]) * d) / l, p[1] + ((b[0] - a[0]) * d) / l]
  })
}
/** A shrub with branches down to the ground, so that it is broad at its foot. */
export function rooted(k: Kit, r: Random, x: number, z: number, w: number, h: number, tints: string[]) {
  const sunk = 0.2 * h
  k.at(0, -sunk, 0, 0, () => bush(k, r, x, z, w, h + sunk, tints))
}
export const privet = ['#b9c878', '#a5b768', '#c9d58c', '#94a85c']
/** Strip of paving along the foot of a wall. */
export function footway(k: Kit, line: Vec2[], from: number[], to: number, finish: string) {
  const outer = line.map((p, i) => {
      const [a, b] = [line[i && i - 1], line[Math.min(line.length - 1, i + 1)]],
        l = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [p[0] - ((b[1] - a[1]) * from[i]) / l, p[1] + ((b[0] - a[0]) * from[i]) / l] as Vec2
    }),
    inner = beside(line, -to)
  for (let i = 1; i < line.length; i++) pave(k, [outer[i - 1], outer[i], inner[i], inner[i - 1]], 0.022, finish)
}

function roadSide(k: Kit, site: Feature) {
  wallAlong(k, site, roadWall, roadHigh, wallThick, grey, { cap: 'round' })
  // Buff bricks and a pair of weathered gates beside the lane.
  wallAlong(k, site, cornerPanel, 1.9, wallThick, bright, { cap: 'none' })
  elevation(k, site, ...yardGate, (w, _, grade) => {
    const g = grade(0)
    for (const s of [-1, 1]) {
      const x = (s * w) / 4
      boards(k, x, g + 0.05, w / 2 - 0.02, 1.86, -0.1, silver, '#7c786f', 7)
      for (const y of [0.32, 1.62]) {
        k.box(x + s * 0.12, g + y, -0.065, w / 2 - 0.3, 0.05, 0.014, 'metal:#a3a8aa')
        k.box((s * w) / 2 - s * 0.06, g + y, -0.065, 0.06, 0.2, 0.02, 'metal:#a3a8aa')
      }
      k.box((s * w) / 2 - s * 0.03, g + 0.96, -0.12, 0.1, 1.95, 0.12, 'matte:#6f6a60')
    }
    k.box(0.07, g + 0.98, -0.06, 0.05, 0.2, 0.03, 'metal:#8d9294')
  })
  // Two brick piers with stone caps on either side of the drive, the plate on the north one.
  const level = foundationLevel(site)
  gatePiers.forEach((p, i) => {
    const g = walkHeight(...p) - level
    k.at(p[0], g, p[1], 0.37 + Math.PI / 2, () => {
      pier(k, 0, 0, pierSize, pierSize, -0.15, pierHigh, grey)
      k.box(0, pierHigh + 0.05, 0, pierSize + 0.14, 0.1, pierSize + 0.14, 'portland:#c4bfae')
      k.box(0, pierHigh + 0.13, 0, pierSize + 0.02, 0.07, pierSize + 0.02, 'portland:#b9b5a3')
      if (!i) return
      k.box(0, 1.72, pierSize / 2 + 0.012, 0.5, 0.36, 0.024, 'enamel:#1b1c1d')
      ;['NEWNHAM', 'HOUSE'].forEach((text, j) =>
        k.sign(0, 1.795 - j * 0.15, pierSize / 2 + 0.026, 0.47, 0.135, text, 'transparent', '#eceae2', 0, {
          border: false,
          font: 'Georgia, serif',
          weight: 700,
          height: 0.8,
          pixelsPerMetre: 600,
        })
      )
    })
  })
  // Setts across the pavement, between the piers and the carriageway.
  const [s, n] = gatePiers,
    out: Vec2 = [0.932, -0.362]
  const front = ([x, z]: Vec2, d: number): Vec2 => [x + out[0] * d, z + out[1] * d]
  const [from, to]: Vec2[] = [
    [s[0] + 0.24, s[1] + 0.62],
    [n[0] - 0.2, n[1] - 0.52],
  ]
  pave(k, [front(from, 0.1), front(to, 0.1), front(to, 2.75), front(from, 2.75)], 0.035, setts)
  // Pebbles between the flags beside the kerb and the wall.
  footway(k, roadWall, [0.5, 0.5, 0.9, 1.35, 1.35], 0.1, 'cobble:#b5ab9c')
}

function hedges(k: Kit) {
  // Clipped hedge behind the whole length of the wall, highest near the lane.
  const line = beside(roadWall, -0.95)
  clipped(k, line[0], line[1], 2.35, 0.95, privet, 'grass:#8fa355')
  hedge(k, line.slice(1, 4), 2, 0.9, '#cfe690')
  hedge(k, [line[3], [-287.62, 452.74]], 1.95, 0.9, '#cfe690')
  const r = rng(4127)
  for (const [x, z, w, h, dark] of shrubs) rooted(k, r, x, z, w, h, dark ? evergreen : laurel)
}

function laneSide(k: Kit, site: Feature) {
  wallAlong(k, site, pergolaWall, lowWall, wallThick, red)
  wallAlong(k, site, laneWall.slice(0, 3), laneHigh, wallThick, old)
  wallAlong(k, site, laneWall.slice(2), laneHigh, wallThick, brown)
  wallAlong(k, site, eastWall.slice(0, 2), laneHigh, wallThick, brown)
  wallAlong(k, site, eastWall.slice(1), laneHigh - 0.1, wallThick, worn)
  // The gate of the garden path stands open.
  elevation(k, site, ...garden, (w, _, grade) => {
    const g = grade(0)
    for (const s of [-1, 1]) k.box((s * w) / 2 - s * 0.05, g + 0.95, -0.2, 0.1, 1.9, 0.1, 'matte:#5a5146')
    k.at(-w / 2 + 0.1, 0, -0.24, Math.PI / 2, () =>
      boards(k, 0.6, g + 0.06, 1.15, 1.75, 0, '#4f5b50', '#3b463d', 7)
    )
  })

  // Brick piers on the wall carry a long white beam. Dark timbers run back to the house.
  const level = foundationLevel(site)
  const spot = (d: number): Vec2 => {
    const i = d < pergolaBend ? 1 : 2,
      [a, b] = [pergolaWall[i - 1], pergolaWall[i]],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]),
      t = (d - (i === 1 ? 0 : pergolaBend)) / l
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  }
  const ground = (p: Vec2) => walkHeight(...p) - level
  for (const d of pergola) {
    const p = spot(d),
      foot = ground(p) + lowWall,
      [q, r] = [spot(d - 0.1), spot(d + 0.1)]
    elevation(k, site, q, r, () => {
      pier(k, 0, -0.19, 0.36, 0.36, foot, pergolaHigh - 0.2, red)
      // The western bays stand free of the house on timber posts.
      const back = d < pergolaBend ? postDepth + 0.1 : southGap(p) + 0.06
      k.box(0, pergolaHigh + 0.04, -back / 2, 0.12, 0.16, back, 'matte:#4c4238')
      if (d < pergolaBend) {
        const base = ground(p) - 0.08
        k.box(0, (pergolaHigh + base) / 2, -postDepth, 0.14, pergolaHigh - base, 0.14, 'matte:#4c4238')
      }
    })
  }
  for (const [from, to] of [
    [0.02, pergolaBend],
    [pergolaBend, pergola[pergola.length - 1] + 0.35],
  ])
    elevation(k, site, spot(from), spot(to), (w) => {
      // Only the front board catches the light. The timber below sits back
      // over the piers, mostly in the shadow of the overhanging chestnut.
      k.box(0, pergolaHigh - 0.1, -0.2, w, 0.2, 0.15, 'weatheredOak:#746357')
      k.box(0, pergolaHigh - 0.06, -0.115, w, 0.12, 0.03, '#bab7a8')
    })
  // Leaves spill over the eastern end of the wall in the June view.
  elevation(k, site, spot(9.5), spot(12.2), (w, _, grade) => {
    ivy(k, [-w / 2, w / 2], [grade(0), 3.2], { seed: 17, per: 42, size: 0.5 })
    leafyShrub(k, [0.4, 1.34, -0.13], 1.2, 1.58, foliage('#839648'), { seed: 24, cards: 93 })
  })
  boardFence(k, fence, fenceHigh, '#6f6658')
  // Joints of the upright boards on the side of the lane.
  along(k, fence, 0.24, () => k.box(0, 1, 0.017, 0.014, 1.6, 0.012, 'matte:#5b5244'))
}
/** From the lane wall back to the south wall of the west wing. */
function southGap([x, z]: Vec2) {
  const [a, b] = plan(house.court, house.wing),
    [c, d] = plan(house.rooms, house.wing)
  return z - (b + ((d - b) * (x - a)) / (c - a))
}

const tall: Omit<Tree, 'at' | 'girth'> = {
  h: 17,
  clear: 6,
  r: 4.4,
  tints: ['#9db06c', '#8a9f5c', '#aebd7c', '#7a9152'],
  bark: '#8d8674',
  limbs: 13,
  sprays: 72,
  size: 0.95,
  stems: 2,
}
const trees: Tree[] = [
  { ...tall, ...trunks.gate, h: 17.5, r: 4.8 },
  { ...tall, ...trunks.middle, h: 16, clear: 5.4 },
  { ...tall, ...trunks.south, h: 14.5, clear: 4.8, r: 4 },
  { ...tall, ...trunks.corner, h: 14, clear: 5, r: 3.6, stems: 1 },
  // Several thin stems lean over the lane wall.
  { ...tall, ...trunks.lane, h: 9.5, clear: 2, r: 3.7, stems: 3, bark: '#8c8a66', limbs: 11, size: 0.8 },
  // Dark crown behind the north-west corner of the house in the view of 2000.
  {
    ...tall,
    ...trunks.beech,
    h: 16.5,
    clear: 2.8,
    r: 5.6,
    tints: ['#7a4058', '#693650', '#85495f', '#5d3047'],
    bark: '#6a6259',
    limbs: 15,
    sprays: 88,
  },
  // Horse chestnut over the west end of the pergola.
  { ...tall, ...trunks.chestnut, h: 8.6, clear: 2.3, r: 3.6, tints: ['#8fae5c', '#7d9d4e', '#a2bd6c', '#6c8b45'], limbs: 11, stems: 1 }, // prettier-ignore
]

// High first returns and clear last returns continue over the lane. Keep the
// stem in the garden and carry one low bough out above the white cross beam.
function overLane(k: Kit) {
  const [x, z] = trunks.chestnut.at,
    leaves = foliage('#668742'),
    r = rng(8337677)
  rigid(k, k.ground(x, z), () => {
    k.rod(x, 2.36, z, x + 0.95, 3.46, z + 2.18, 0.115, tall.bark, 7)
    k.rod(x + 0.95, 3.46, z + 2.18, x + 2.2, 4.48, z + 4.08, 0.074, tall.bark, 6)
    for (const [dx, y, dz, radius] of [
      [1.45, 3.63, 3.22, 1.28],
      [2.64, 3.96, 3.55, 1.08],
      [2.2, 4.48, 4.08, 1.34],
      [3.05, 4.72, 5.28, 1.28],
    ]) {
      k.rod(x + 2.2, 4.48, z + 4.08, x + dx, y - 0.18, z + dz, 0.035, tall.bark, 5)
      leafSprays(k, [x + dx, y, z + dz], radius, leaves, r, 190)
    }
    // The lower spray hangs over the beam, without a new stem in the lane.
    k.rod(x + 2.2, 4.48, z + 4.08, x + 3.54, 2.9, z + 3.64, 0.025, tall.bark, 5)
    for (const [dx, y, dz] of [
      [3.23, 3.45, 3.83],
      [3.55, 2.96, 3.69],
      [3.72, 2.55, 3.73],
    ])
      leafSprays(k, [x + dx, y, z + dz], 0.62, leaves, r, 98)
  })
}

/** Loose sprays above the planted strip between the wings. The trunk is
 * hidden in the June photograph, so take the shoots from the existing bed. */
function courtShoots(k: Kit) {
  const x = -326.6,
    z = 507.6,
    r = rng(6721782)
  const leaves = foliage('#8ba458'),
    bark = 'bark:#685b49'
  rigid(k, k.ground(x, z), () => {
    k.rod(x, 1.3, z, x + 0.1, 3.54, z + 0.15, 0.065, bark, 6)
    for (const [dx, y, dz, radius] of [
      [-1.4, 3.25, 0.45, 1.1],
      [-0.75, 4.65, -0.3, 1.32],
      [0.34, 5.8, 0.1, 1.36],
      [1.35, 4.85, 1.15, 1.17],
      [1.85, 3.91, 1.52, 0.95],
      [0.8, 3.03, 0.98, 1.06],
    ]) {
      k.rod(x + 0.1, 3.54, z + 0.15, x + dx, y, z + dz, 0.028, bark, 5)
      for (const side of [-1, 1])
        k.rod(x + dx, y, z + dz, x + dx + side * 0.48, y + 0.51, z + dz + 0.28, 0.012, bark, 4)
      leafSprays(k, [x + dx, y, z + dz], radius, leaves, r, 116)
    }
  })
}

function eastBorder(k: Kit) {
  const r = rng(911)
  // A stone edge divides the bed from the lawn.
  const { from, to, out } = house.bay
  const edge = (a: Vec2, b: Vec2, c: Vec2, d: Vec2, finish: string, y: number) =>
    pave(k, [plan(...a), plan(...b), plan(...c), plan(...d)], y, finish)
  edge([-2.55, 0.1], [-2.55, from - 0.8], [0, from - 0.8], [0, 0.1], 'soil:#5b4a3a', 0.018)
  edge(
    [-2.9, from - 0.8],
    [-2.9, to + 0.6],
    [-out + 0.2, to + 0.6],
    [-out + 0.2, from - 0.8],
    'soil:#5b4a3a',
    0.018
  )
  edge(
    [-1.9, to + 0.6],
    [-1.9, house.south - 0.4],
    [0, house.south - 0.4],
    [0, to + 0.6],
    'soil:#5b4a3a',
    0.018
  )
  const line: [number, number, number][] = [
    [0.1, from - 0.8, -2.55],
    [from - 0.8, to + 0.6, -2.9],
    [to + 0.6, house.south - 0.4, -1.9],
  ]
  for (const [a, b, u] of line) edge([u - 0.32, a], [u - 0.32, b], [u, b], [u, a], 'flags:#c3bba9', 0.028)
  const silverLeaf = ['#b6c4b4', '#a3b3a4', '#c6d0c0']
  border.forEach(([u, v, w, h], i) => {
    const [x, z] = plan(u, v)
    bush(
      k,
      r,
      x,
      z,
      1.32 * w,
      1.06 * h,
      h < 0.62 ? silverLeaf : i % 3 ? laurel : evergreen,
      h < 0.62 ? 'grass:#8b9a88' : undefined
    )
  })
}

export function grounds(k: Kit, site: Feature) {
  roadSide(k, site)
  hedges(k)
  laneSide(k, site)
  eastBorder(k)
  later(k, () => overLane(k))
  later(k, () => courtShoots(k))
  for (const t of trees) {
    broadTree(k, t)
    // The stem narrows gradually above the fork.
    const [x, z] = t.at
    rigid(k, k.ground(x, z), () => k.cyl(x, t.clear + 0.8, z, 0.6 * t.girth, 1.08 * t.girth, 1.6, t.bark, 9))
  }
  yewClump(k, yews.slice(3))
}
