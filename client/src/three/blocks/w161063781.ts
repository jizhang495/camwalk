import type { Feature, Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { foliage, leafyShrub } from '../plants'
import { rangeStack, rangeWall, sillString, squareDoor, squareHole, type Bay } from '../regional/jesusRange'
import {
  copingTop,
  courtEdge,
  courtLead,
  courtParapet,
  courtPipe,
  courtQuoins,
  courtRoof,
  courtSlate,
  courtStack,
  courtStone,
  courtString,
  level,
  lift,
  lodgeBrown,
  overhead,
  parapetString,
  plinthCourse,
  tudorRed,
  type CourtLight,
} from '../regional/jesusWork'
import { lodgePath } from '../regional/jesusRingsPlan'
import { creeper } from '../regional/selwynIvy'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// East wing of the Master’s Lodge, Jesus College: the west end of the priory
// church, which Bishop Alcock divided into three storeys about 1500. R. H.
// Carpenter remodelled it in 1886. Three red stacks stand over the garden
// front, and the parapet turns from brown to red brick near the chapel.
// https://cambridge2000.com/cambridge2000/html/0009/P9062396.html (2000, garden front)
// https://www.geograph.org.uk/photo/3836575 (4 February 2014, stacks and red parapet)
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
// The mapped outline has a projection 2 m deep on the garden side. The laser
// survey shows nothing higher than 0.8 m there, and the photograph of 2000 a
// flower border below climbers. It is planted as that border.
const pane: [number, number] = [3, 2],
  sash = { sash: true, panes: pane }
const row = (xs: number[], [sill, h]: Vec2, more: Partial<CourtLight> = {}): Bay[] =>
  xs.map((x) => ({ x, sill, h, ...more }))
const first: Vec2 = [4.2, 1.7],
  top: Vec2 = [7.52, 1.47],
  low: Vec2 = [1.05, 1.62]
/** Strings at the feet of the upper windows. */
const strings = [4.12, 7.42]

function garden(k: Kit, site: Feature, a: Vec2, b: Vec2) {
  courtEdge(k, site, a, b, (w, base, step) => {
    const bays = [2.45, 7.1, 9.8, 14.6, 19.25],
      door = bays[2],
      floor = step(door),
      upper = [...row(bays, first, sash), ...row(bays, top, { ...sash, arch: true })],
      lower = row([bays[0], bays[1], bays[3], bays[4]], low, sash)
    rangeWall(
      k,
      w,
      base,
      level(w, parapetString),
      lodgeBrown,
      [...lower, ...upper],
      [squareHole(door, base, floor, 1.15, 2.35)]
    )
    squareDoor(k, door, base, floor, { w: 1.15, h: 2.35, leaf: '#ddd8ca' })
    plinthCourse(k, w, base, [[door - 0.8, door + 0.8]])
    sillString(k, w, strings[0], upper.slice(0, 5))
    sillString(k, w, strings[1], upper.slice(5))
    // The raised parapet is red from the third stack to the chapel.
    const turn = 17.05
    k.at(0, 0, 0, 0, () => courtParapet(k, turn, { brick: lodgeBrown }))
    k.at(turn, 0, 0, 0, () =>
      courtParapet(k, w - turn, { brick: tudorRed, top: level(w - turn, copingTop + 0.12) })
    )
    courtQuoins(k, 0, 1, 0.8, copingTop - 0.15)
    for (const x of [4.05, 12.55, 20.3]) courtPipe(k, x, base)
    // Climbers over the lower wall, clear of the windows and the door.
    k.at(9.7, 0, 0, 0, () =>
      creeper(
        k,
        9.4,
        (x) => 3.95 - 0.5 * Math.max(0, Math.abs(x) - 3.4) + 0.12 * Math.sin(x * 2.1),
        [
          ...lower.map((o) => ({ x: o.x - 9.7, w: 1.75, sill: o.sill - 0.2, head: o.sill + o.h + 0.4 })),
          { x: door - 9.7, w: 1.9, sill: -1, head: floor + 2.8 },
        ],
        7,
        0.9
      )
    )
  })
}

/** Border over the mapped projection, with its stone edging. */
function border(k: Kit, site: Feature, [a, b, c, d]: Vec2[]) {
  // The path to the garden door cuts through it.
  const gate = lodgePath,
    parts: [number, number][] = [
      [b[0] + 0.05, gate[0]],
      [gate[1], c[0] - 0.05],
    ],
    south = b[1] - 0.05,
    north = (x: number) => a[1] + ((d[1] - a[1]) * (x - a[0])) / (d[0] - a[0]) + 0.05
  terrain(k, () => {
    k.convexGround(
      [
        [gate[0], north(gate[0])],
        [gate[0], south],
        [gate[1], south],
        [gate[1], north(gate[1])],
      ],
      0.05,
      'flags:#c8c0af'
    )
    for (const [l, r] of parts) {
      k.convexGround(
        [
          [l, north(l)],
          [l, south],
          [r, south],
          [r, north(r)],
        ],
        0.12,
        '#4d4033'
      )
      k.box((l + r) / 2, 0.09, south, r - l, 0.2, 0.12, courtStone)
      for (const x of [l, r]) k.box(x, 0.09, (north(x) + south) / 2, 0.12, 0.2, south - north(x), courtStone)
    }
  })
  const greens = ['#6c7c4a', '#7c8a55', '#8b8a4f', '#5c7043', '#95885a']
  let i = 0
  for (const [l, r] of parts)
    for (let x = l + 0.5; x < r - 0.3; x += 0.78, i++) {
      const z = south - 0.55 - 0.5 * (i % 2),
        floor = k.scope === 'building' ? 0 : walkHeight(x, z) - foundationLevel(site)
      leafyShrub(
        k,
        [x, floor + 0.1, z],
        1.15 + 0.14 * (i % 3),
        0.52 + 0.09 * ((i * 3) % 4),
        foliage(greens[i % 5]),
        { seed: i + 2, size: 0.24 }
      )
    }
  // Two round evergreens before the border. The first is in the photograph of
  // 2000. The survey gives the size of both.
  for (const [n, [x, z, w, h]] of [
    [423.5, -547.6, 3.5, 3.1],
    [435, -547.3, 2.8, 2.5],
  ].entries())
    leafyShrub(
      k,
      [x, (k.scope === 'building' ? 0 : walkHeight(x, z) - foundationLevel(site)) - 0.05, z],
      w,
      h,
      foliage('#5f7c40'),
      { seed: 9 + n, size: 0.3 }
    )
}

export default {
  id: 'w161063781',
  name: 'Master’s Lodge, Jesus College',
  partOf: 'w161063724',
  view: [411.4, -546, 419.5, -552.1, 7],
  wall: lodgeBrown,
  mass: (k, site) => {
    const p = site.points,
      [sw, se] = [p[9], p[4]]
    garden(k, site, sw, se)
    border(k, site, [p[0], p[1], p[2], p[3]])
    // Over the cloister: three windows a floor. The wall below the walk is plastered.
    courtEdge(k, site, p[5], p[6], (w, base) => {
      const bays = [2.6, 6.9, 11.2],
        upper = [...row(bays, first, { panes: [3, 5] }), ...row(bays, top, { panes: [3, 5], arch: true })]
      rangeWall(k, w, base, level(w, parapetString), lodgeBrown, upper)
      k.box(w / 2, (base + 3.6) / 2, 0.012, w, 3.6 - base, 0.04, 'plaster:#ddd5c3')
      sillString(k, w, strings[1], upper.slice(3))
      courtParapet(k, w)
      courtPipe(k, 4.8, 3.7)
      courtPipe(k, 9.1, 3.7)
    })
    // The short west side beside the porch.
    courtEdge(k, site, p[8], p[9], (w, base) => {
      const lights = [...row([3.9], first, sash), ...row([3.9], top, { ...sash, arch: true })]
      rangeWall(k, w, base, level(w, parapetString), lodgeBrown, lights)
      plinthCourse(k, w, base)
      sillString(k, w, strings[0], lights.slice(0, 1))
      sillString(k, w, strings[1], lights.slice(1))
      courtParapet(k, w)
      courtQuoins(k, w, -1, 0.8, copingTop - 0.15)
    })
    courtEdge(k, site, p[7], p[8], (w, base) => {
      rangeWall(k, w, base, level(w, parapetString), lodgeBrown, [])
      courtString(k, w, parapetString)
      courtParapet(k, w, { ends: [0, 0] })
    })
    overhead(k, site, () => {
      const ridge = 11.3,
        eave = 10.15,
        nw: Vec2 = [417.95, -561.4]
      courtRoof(k, [sw, se, p[5], nw], ridge, { eave })
      // The roof of the library range runs into the slope behind.
      const crest = 11.12,
        x = 421.35,
        z = -561.4,
        far = z + ((crest - eave) / (ridge - eave)) * 4.7 + 0.5
      k.tri(lift([418.3, z], eave), lift([x, far], crest), lift([x, z], crest), courtSlate)
      k.tri(lift([x, z], crest), lift([x, far], crest), lift([424.4, z], eave), courtSlate)
      k.rod(x, crest + 0.02, z, x, crest + 0.02, far, 0.07, courtLead, 6)
      // Three stacks rise directly behind the garden parapet.
      for (const at of [4.95, 11.5, 16.6]) {
        const f = at / 20.5
        courtStack(k, sw[0] + (se[0] - sw[0]) * f, sw[1] + (se[1] - sw[1]) * f - 1.05, 9.8, 14.15, {
          size: 1.18,
          pots: 4,
          tint: rangeStack,
        })
      }
    })
    return true
  },
} satisfies BuildingDetail
