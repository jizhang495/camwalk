import { rigid, type Kit } from '../../kit'
import { pavementEdge } from '../../pavementEdge'
import { clump, foliage, leafyShrub } from '../../plants'
import { broadTree } from '../castleEndTrees'
import type { Place } from '../placePainters'
import { along, lampColumn, pave, shrub } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { localFootway, type roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { plot } from '../yardPlan'
import plan, { eastTree, pathLight, westTree } from './plans/cebWalk'

// Looking northeast across Philippa Fawcett Drive, Curt1us, 10 May 2017.
// https://commons.wikimedia.org/wiki/File:Department_of_Chemical_Engineering_and_Biotechnology,_Philippa_Fawcett_Drive,_West_Cambridge.jpg
// The guard turns away from the footway at the crossing. Eight stanchions
// carry the long section, with a thicker cap above fine horizontal bars.
const steel = 'metal:#e1e4e3'
const plinth = 'castConcrete:#888074'
function guards(k: Kit) {
  const [[, east], [, west]] = plan.walls
  along(k, east, 1.04, (w, _, last) => {
    k.box(0, 0.039, 0, w, 0.21, 0.15, plinth)
    k.box(0, 1.105, 0, w, 0.057, 0.078, 'metal:#ece3cd')
    for (let j = 0; j < 10; j++) k.box(0, 0.206 + j * 0.091, 0, w, 0.018, 0.023, 'metal:#cfd2d1')
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) {
      k.box(x, 0.6, 0, 0.047, 1.02, 0.103, steel)
      k.box(x, 0.17, 0, 0.092, 0.05, 0.124, 'metal:#878a89')
    }
  })
  // The low edging continues beyond the last post to the asphalt joint.
  along(k, [east[2], [-2194.84, -534.59]], 2, (w) => k.box(0, 0.039, 0, w, 0.21, 0.15, plinth))
  k.at(pathLight[0], 0, pathLight[1], 0, () => {
    k.cyl(0, 0.4, 0, 0.058, 0.058, 1, steel, 10)
    k.cyl(0, 0.97, 0, 0.069, 0.069, 0.15, '#e5e5cc', 10)
    k.cyl(0, 1.06, 0, 0.062, 0.073, 0.042, steel, 10)
  })
  // Keep the opposite two-bar rail and rounded stone base on their old axis.
  along(k, west, 1.43, (w, _, last) => {
    const metal = 'metal:#414440'
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.cyl(x, 0.542, 0, 0.037, 0.049, 1.082, metal, 7)
    const rise = k.ground(w / 2, 0) - k.ground(-w / 2, 0)
    rigid(k, k.ground(-w / 2, 0), () => {
      for (const h of [0.114, 0.568, 1.03])
        k.rod(-w / 2, h, 0, w / 2, h + rise, 0, h < 0.2 ? 0.123 : 0.037, h < 0.2 ? 'stone:#beb39c' : metal)
    })
  })
}

// The culvert follows the terrain. Keep its asphalt level and full width.
// Outside the kerb the paving narrows to meet the southern footway.
function walk(k: Kit, section: ReturnType<typeof roadSection>) {
  const { point, d, half } = section
  const kerb = 'castConcrete:#bbb6a8'
  const lip = -half - 0.17
  const p = point(0, -half, 0.078),
    q = point(1, -half, 0.078)
  strip(k, section, -half, lip, kerb, [0.078, 0.018])
  k.groundWall(p, point(0, -half, 0.031), point(1, -half, 0.031), q, 'castConcrete:#999184')
  const slot = (u: number, h: number) => point(u / d, -half + 0.003, h)
  for (let s = 0.26; s < d - 0.066; s += 0.35) {
    k.groundWall(slot(s, 0.066), slot(s, 0.032), slot(s + 0.066, 0.032), slot(s + 0.066, 0.066), '#292521')
  }
  // The 225 mm courses stop at the end of the planter. Dark asphalt
  // carries the footway on to the narrower southern approach.
  const flags = 'flags:#fffbef',
    joint = 9.33 / d,
    back = -half - localFootway
  const a = point(0, -4.75, 0.018),
    b = point(0, lip, 0.018),
    c = point(joint, lip, 0.018),
    e = point(joint, -4.75, 0.018)
  const u = (4.75 + lip) * 2,
    v = joint * d * 2
  k.tri(a, b, c, flags, [
    [u, 0],
    [0, 0],
    [0, v],
  ])
  k.tri(a, c, e, flags, [
    [u, 0],
    [0, v],
    [u, v],
  ])
  strip(k, section, [-4.75, back], lip, 'asphalt:#9c958b', 0.018, joint)
  const end = point(1, lip, 0.018),
    outer = point(1, back, 0.018)
  pavementEdge(k, outer, e)
  pavementEdge(k, e, a)
  pavementEdge(k, a, b)
  pavementEdge(k, b, p, kerb)
  pavementEdge(k, end, outer)
  pavementEdge(k, q, end, kerb)
}

export default {
  ribbon(k, f, i, section) {
    const { half, point } = section
    const road = roadFinish(f, false, i)
    strip(k, section, -half, half, road, 0.031)
    pavementEdge(k, point(0, -half, 0.031), point(0, half, 0.031), road)
    pavementEdge(k, point(0, half, 0.031), point(1, half, 0.031), road)
    pavementEdge(k, point(1, half, 0.031), point(1, -half, 0.031), road)
    walk(k, section)
    guards(k)
  },
  *paint(k) {
    // Estimated apron between the drum and the mapped pedestrian spine.
    // Run below the crossing flags and stop at the back of the pavement.
    pave(
      k,
      [
        [-2191.42, -567.75],
        [-2184.1, -567.6],
        [-2179.3, -564],
        [-2174, -563],
        [-2168.3, -562.7],
        [-2168.7, -559.8],
        [-2166.9, -559.6],
        [-2167.8, -551.1],
        [-2192.96, -554.33],
      ],
      -0.034,
      'flags:#faf6e9'
    )
    lampColumn(k, -2182, -554.9, -1.7, 7.1, steel)
    // Broad spring crown and narrower bronze sapling in low planted beds.
    broadTree(k, {
      at: westTree,
      h: 5.35,
      clear: 1.92,
      r: 1.87,
      girth: 0.063,
      bark: '#766351',
      tints: ['#ccd379', '#aab069', '#c2cf77', '#acbd63'],
      limbs: 12,
      sprays: 39,
      size: 0.53,
    })
    broadTree(k, {
      at: eastTree,
      h: 4.15,
      clear: 1.65,
      r: 0.91,
      girth: 0.044,
      bark: '#89755d',
      tints: ['#edb958', '#c79841', '#dfab56', '#efd57c'],
      limbs: 10,
      sprays: 24,
      size: 0.37,
    })
    for (const tree of [westTree, eastTree]) {
      const [x, z] = tree
      pave(k, plot(tree, -0.114, 1.74, 2.48), -0.013, 'aggregate:#867558')
      for (let i = 0; i < 8; i++) {
        const u = x + 0.57 * Math.cos(0.785 * i),
          v = z + 0.93 * Math.sin(0.785 * i)
        rigid(k, k.ground(u, v), () =>
          leafyShrub(k, [u, -0.035, v], 0.78, 0.33 + (i % 3) * 0.075, foliage(i % 2 ? '#899f48' : '#a7b15b'), {
            seed: i,
            size: 0.21,
            cards: 22,
          })
        )
      }
      yield
    }
    // Lower planting at the return, taller seed heads in the swale.
    pave(
      k,
      [
        [-2193.86, -542.9],
        [-2190.7, -542.5],
        [-2191.9, -532.9],
        [-2194.94, -533.4],
      ],
      -0.035,
      'grass:#93a05b'
    )
    for (let i = 0; i < 30; i++) {
      const x = -2193.5 - i * 0.034,
        z = -542.07 + i * 0.294
      for (const j of [0, 1, 2, 3]) {
        const u = x + j * 0.57 + 0.09 * Math.cos(4 * i + j),
          v = z + 0.13 * Math.sin(i + 2 * j)
        const tall = j > 0 && (i + j) % 4 !== 0
        const h = (0.41 + (tall ? 0.64 : 0) + 0.2 * Math.sin(3 * i + j)) * Math.min(1, 0.32 + i * 0.063)
        rigid(k, k.ground(u, v), () =>
          clump(k, [u, -0.044, v], h, 0.42, tall ? '#c6b777' : '#a4b550', {
            seed: 4 * i + j,
            cards: 6,
            spikes: tall && i % 3 === 1,
          })
        )
      }
      if (i % 2 && i > 4)
        shrub(k, x + 0.74 + 0.37 * Math.sin(i), z, 0.8 + 0.24 * Math.cos(i), i % 3 ? '#899347' : '#a99762')
      if (i % 6 === 5) yield
    }
  },
} satisfies Place
