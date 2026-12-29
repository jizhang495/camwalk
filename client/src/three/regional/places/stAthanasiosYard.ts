import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { broadTree } from '../castleEndTrees'
import { signal } from '../coleridgeRoadParts'
import { bar, iron, railings } from '../hillsVillas'
import { beside } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { along, gardenWall, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { stand } from '../yardParts'
import {
  board,
  boardYaw,
  bronzeStem,
  crossing,
  direction,
  gate,
  greenStem,
  grove,
  hedge,
  leaves,
  piers,
  rail,
  turn,
  wall,
} from './plans/stAthanasiosYard'

// Greek Orthodox Church of St Athanasios w143733426, looking across Hartington
// Grove. N Chadwick, 26 June 2021, https://www.geograph.org.uk/photo/7163664
// The boundary turns twice before the gate. Estimate the apron and the paving
// behind it from the photograph and the porch. The north entrance stays separate.
function ground(k: Kit) {
  // The asphalt tucks under the backs of both existing pavements. The yard
  // behind the railings meets the five measured corners along the east wall.
  pave(
    k,
    [
      grove(34.5, 4.33),
      grove(4.72, 4.33),
      [1859.02, 1783.3],
      [1858.98, 1785.45],
      turn[1],
      turn[0],
      wall[2],
      wall[1],
      wall[0],
      rail[0],
    ],
    -0.022,
    'asphalt:#b0a9a0'
  )
  pave(
    k,
    [
      rail[0],
      wall[0],
      [1863.9, 1793.67],
      [1863.06, 1792.63],
      [1854.97, 1795.93],
      [1854.86, 1796.18],
      [1852.76, 1804.63],
      [1853.86, 1804.93],
      [1852.16, 1812.27],
    ],
    -0.026,
    'aggregate:#aba298'
  )
  const path: Vec2[] = [[1852.36, 1794.18], [1853.9, 1794.56], gate(0, -1.5), gate(0, 0)]
  const edge = beside(path)
  const side = (r: number) => path.map((_, i) => edge(i, r))
  pave(k, [...side(-0.75), ...side(0.75).reverse()], -0.014, 'flags:#bcb8ac')
}

function ironwork(k: Kit) {
  // Plain uprights on the long run, with a diagonal brace at every other post.
  along(k, rail, 2.33, (w, i, last) => {
    const n = Math.round(w / 0.115)
    for (let j = 1; j < n; j++) bar(k, w * (j / n - 0.5), -0.055, 1.03, 0, iron, 0.011)
    for (const h of [0.12, 0.88]) k.box(0, h, 0, w, 0.024, 0.023, iron)
    k.box(-w / 2, 0.47, 0, 0.044, 1.14, 0.044, iron)
    if (last) k.box(w / 2, 0.47, 0, 0.044, 1.14, 0.044, iron)
    if (i % 2) k.rod(-w / 2, 0.91, 0, -w / 2 + 0.19, -0.04, -0.27, 0.014, iron, 5)
  })
  const [x, z] = grove(14.36, 5.12)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(rail[0], rail[1]), () => {
      k.box(0, 0.82, 0.045, 1.28, 0.165, 0.034, iron)
      k.sign(0, 0.82, 0.064, 1.25, 0.144, 'HARTINGTON GROVE', '#ebe7db', '#28262a', 0, {
        border: false,
        weight: 600,
        height: 0.83,
      })
    })
  )
  // Both leaves stand back against the planting to keep the porch accessible.
  for (const [a, b] of leaves) {
    railings(k, a, b, 0.85, { from: 0.055, pitch: 0.09 })
    along(k, [a, b], 1, (w) => {
      for (const h of [0.39, 0.48]) k.box(0, h, 0, w, 0.026, 0.025, iron)
    })
  }
}

// Four courses of broad red blocks step down to two north of the gate.
function gatePiers(k: Kit) {
  const block = 'castConcrete:#ae715f',
    cap = 'castConcrete:#80584d',
    bed = 'castConcrete:#724e40'
  for (const [line, height, depth, rows] of [
    [wall, 0.65, 0.2, 4],
    [turn, 0.28, 0.19, 2],
  ] as const) {
    gardenWall(k, line, height, bed, cap, depth - 0.024)
    along(k, line, 2, (w) => {
      const pitch = 0.36,
        rise = (height + 0.03) / rows,
        start = -w / 2 + 0.09,
        end = w / 2 - (line === turn ? 0 : 0.09)
      for (let i = 0; i < rows; i++) {
        for (let x = start - (i % 2) * pitch * 0.5; x < end; x += pitch) {
          const l = Math.max(start, x),
            r = Math.min(x + pitch, end)
          if (r - l > 0.012)
            k.box((l + r) / 2, (i + 0.5) * rise - 0.03, 0, r - l - 0.01, rise - 0.012, depth, block)
        }
      }
    })
  }
  for (const {
    name,
    at: [x, z],
    yaw,
    w,
    h,
  } of piers) {
    terrain(k, () =>
      k.at(x, 0, z, yaw, () => {
        const rows = Math.round(h / 0.165),
          rise = (h - 0.02) / rows
        k.box(0, h / 2 - 0.1, 0, w - 0.016, h + 0.1, w - 0.016, bed)
        for (let i = 0; i < rows; i++) k.box(0, (i + 0.5) * rise - 0.03, 0, w, rise - 0.009, w, block)
        k.box(0, h - 0.023, 0, w + 0.052, 0.064, w + 0.052, cap)
        if (name === 'south') {
          k.box(0, 0.91, 0.15, 0.15, 0.16, 0.034, iron)
          k.cyl(0, 0.925, 0.17, 0.035, 0.035, 0.008, 'metal:#b8b4a7', 8, Math.PI / 2)
        }
      })
    )
  }
}

function boardAndSigns(k: Kit) {
  const blue = 'enamel:#2860ad',
    trim = 'enamel:#193e82',
    edge = 'enamel:#d6b767',
    base = k.ground(...board)
  // The panel sits behind the hedge. Indicate the round gold crest without
  // reproducing the icon or guessing the small service notices.
  rigid(k, base, () =>
    k.at(board[0], 0, board[1], boardYaw, () => {
      for (const x of [-0.645, 0.645]) {
        const foot = k.ground(x, 0) - base
        k.box(x, foot, 0, 0.124, 0.23, 0.128, 'castConcrete:#787263')
        k.box(x, 0.95 + foot / 2, 0, 0.074, 2.1 - foot, 0.086, blue)
        k.box(x, foot + 0.15, 0, 0.096, 0.12, 0.104, trim)
        k.cyl(x, 1.995, 0, 0.041, 0.057, 0.044, edge, 8)
        k.ball(x, 2.048, 0, 0.04, 0.042, 0.04, edge)
      }
      k.box(0, 1.47, 0, 1.24, 0.85, 0.063, blue)
      for (const h of [1.051, 1.89]) k.box(0, h, 0, 1.25, 0.035, 0.078, trim)
      for (const h of [1.09, 1.27, 1.85]) k.box(0, h, 0.035, 1.16, 0.012, 0.01, edge)
      for (const x of [-0.58, 0.58]) k.box(x, 1.47, 0.035, 0.012, 0.76, 0.01, edge)
      k.cyl(0, 1.85, 0, 0.194, 0.194, 0.088, trim, 20, Math.PI / 2)
      k.cyl(0, 1.85, 0.046, 0.166, 0.166, 0.014, blue, 20, Math.PI / 2)
      k.cyl(0, 1.85, 0.058, 0.117, 0.117, 0.014, edge, 16, Math.PI / 2)
      k.cyl(0, 1.85, 0.069, 0.089, 0.089, 0.012, trim, 16, Math.PI / 2)
      k.box(0, 1.85, 0.078, 0.022, 0.132, 0.011, edge)
      k.box(0, 1.867, 0.077, 0.109, 0.021, 0.011, edge)
      k.sign(0, 1.59, 0.043, 1.09, 0.11, 'GREEK ORTHODOX CHURCH', 'transparent', '#e6ce8e', 0, {
        border: false,
      })
      k.sign(0, 1.41, 0.043, 1.09, 0.15, 'ST ATHANASIOS', 'transparent', '#f0d995', 0, { border: false })
    })
  )
  const alongGrove = Math.atan2(-12.8, 52.1)
  signal(k, crossing, [alongGrove, alongGrove + Math.PI], true)
  stand(k, crossing, alongGrove, () => {
    k.cyl(0, 0.09, 0, 0.068, 0.083, 0.26, iron, 10)
    for (const h of [2.62, 3.48]) {
      k.cyl(0, h, 0, 0.071, 0.071, 0.09, iron, 10)
      k.box(0, h, 0, 0.066, 0.064, 0.207, iron)
    }
  })
  rigid(k, k.ground(...direction), () =>
    k.at(direction[0], 0, direction[1], 1.36, () => {
      k.cyl(0, 0.013, 0, 0.056, 0.089, 0.14, iron, 8)
      k.cyl(0, 1.25, 0, 0.039, 0.044, 2.71, iron, 8)
      k.box(0, 2.49, 0.033, 0.064, 0.214, 0.056, iron)
      k.box(0, 2.49, 0.066, 0.88, 0.274, 0.045, '#efece0')
      k.tri([-0.44, 2.353, 0.088], [-0.56, 2.49, 0.088], [-0.44, 2.627, 0.088], '#efece0')
      for (const s of [-1, 1]) k.box(-0.42, 2.49 + s * 0.049, 0.093, 0.04, 0.158, 0.01, iron, 0, 0, -s * 0.6)
      const style = { font: 'Arial,sans-serif', weight: 700, border: false, height: 0.89 }
      k.sign(0.025, 2.551, 0.095, 0.66, 0.112, 'Quaker', 'transparent', '#20232a', 0, style)
      k.sign(0.025, 2.433, 0.095, 0.78, 0.112, 'Meeting House', 'transparent', '#20232a', 0, style)
    })
  )
}

function planting(k: Kit) {
  thicket(k, hedge, 1.03, 1.1, {
    core: ['#647732', '#76903b'],
    tints: ['#a7bb68', '#d7dd89', '#a9c85b'],
    rough: 0.08,
    sprays: 42,
    size: 0.39,
  })
  absolute(k, () => {
    const leaves = foliage('#658337')
    // Lower, lighter tips behind the return and the south coping.
    const tips = foliage('#9cad4f')
    for (const [x, z, w, h] of [
      [1862.24, 1788.34, 0.97, 1.07],
      [1862.91, 1787.94, 0.91, 0.93],
      [1864.07, 1791.99, 0.71, 0.9],
    ]) {
      leafyShrub(k, [x, k.ground(x, z), z], w, h, tips, { seed: x, cards: 42 })
    }
    for (const [x, z, colour] of [
      [1864.51, 1793.36, '#95719f'],
      [1864.6, 1792.84, '#fff9dc'],
    ] as const) {
      const y = k.ground(x, z),
        bloom = foliage(colour),
        light = bloom.light ?? 1
      leafyShrub(k, [x, y, z], 0.77, 0.94, leaves, { seed: z, cards: 40 })
      for (let i = 0; i < 28; i++) {
        const a = i * 2.4,
          c = Math.cos(a),
          s = Math.sin(a),
          r = 0.33 * Math.sqrt(i / 28)
        leafCard(
          k,
          (p, t) => [
            x + c * (r + t * 0.048) - s * p * 0.08,
            y + 0.91 - r * 0.6 + 0.19 * t,
            z + s * (r + t * 0.048) + c * p * 0.08,
          ],
          bloom.tints[i % 4],
          [0.83 * light, light]
        )
      }
    }
    for (const s of [14.95, 16.1, 18.2, 19.5, 22.4]) {
      const [x, z] = grove(s, 5.24)
      leafyShrub(k, [x, k.ground(x, z), z], 0.54, s === 19.5 ? 0.93 : 0.28, leaves, { seed: s, cards: 18 })
    }
  })
}

function crowns(k: Kit) {
  // The large tree returns 14.41 m in the EA survey. Allow for the leaf
  // sprays above the limbs. A mauve tint offsets the green in the shared leaf.
  broadTree(k, {
    at: bronzeStem,
    h: 13.6,
    clear: 4.3,
    r: 5.6,
    girth: 0.24,
    tints: ['#754069', '#6e395b', '#814568', '#603650'],
    bark: '#514b47',
    limbs: 17,
    sprays: 86,
    size: 1.13,
    stems: 2,
  })
  // EA returns just 3.68 m here. Estimate the summer crown from its June
  // silhouette against the taller tree. Keep the same stem off the north walk.
  broadTree(k, {
    at: greenStem,
    h: 6.4,
    clear: 2.65,
    r: 2.72,
    girth: 0.14,
    tints: ['#93b454', '#7c9f47', '#a3bc67', '#71a052'],
    bark: '#544d40',
    limbs: 14,
    sprays: 61,
    size: 0.69,
    stems: 2,
  })
}

export default {
  *paint(k) {
    ground(k)
    yield
    ironwork(k)
    yield
    gatePiers(k)
    yield
    boardAndSigns(k)
    yield
    planting(k)
    yield
    crowns(k)
  },
} satisfies Place
