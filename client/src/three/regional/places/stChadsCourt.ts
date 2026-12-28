import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { broadTree } from '../castleEndTrees'
import { band, iron, spears } from '../groveJudgeParts'
import { blockPlans } from '../homeBlockPlan'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { footWidth, roadSection } from '../roadSection'
import { stChadsFront } from '../stChadsFront'
import { along } from '../wallFrame'
import { at, bushes, column, crown, high, north, south, span, tree, yaw } from './plans/stChadsCourt'

// The gold shield and three lines face Grange Road. Omit the very small
// inscription below the name and the unreadable text on the column.
function nameplate(k: Kit) {
  const gold = '#d9b975'
  const type = { border: false, weight: 700, height: 0.88, pixelsPerMetre: 500 }
  k.box(0, 1.36, 0.054, 0.6, 0.39, 0.029, 'enamel:#18161b')
  k.box(-0.228, 1.468, 0.071, 0.069, 0.076, 0.005, gold)
  k.tri([-0.263, 1.43, 0.074], [-0.228, 1.39, 0.074], [-0.193, 1.43, 0.074], gold)
  k.sign(0.042, 1.49, 0.074, 0.45, 0.077, "ST CATHARINE'S", 'transparent', gold, 0, type)
  k.sign(0.042, 1.409, 0.074, 0.27, 0.067, 'COLLEGE', 'transparent', gold, 0, type)
  k.sign(0, 1.299, 0.074, 0.54, 0.121, "ST CHAD'S", 'transparent', gold, 0, type)
}

function entrance(k: Kit) {
  for (const line of [north, south]) spears(k, line, 0, high)
  // Slender black hinge posts. The photograph shows an open drive,
  // with the ironwork folded back on either side.
  const [x, z] = at(0)
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      for (const u of [0, span]) {
        k.box(u, 0.89, 0, 0.084, 1.91, 0.088, iron)
        for (const h of [0.18, 1.61]) k.box(u, h, 0, 0.111, 0.046, 0.112, iron)
      }
      k.rod(-2.32, 1.68, -0.022, -1.78, 0.09, -0.022, 0.014, iron, 5)
      k.at(-0.334, 0, 0, 0, () => nameplate(k))
    })
  )
  // The head is out of frame. Keep the column against the fence,
  // behind the back of the public pavement and cycleway w143413261.
  lampColumn(k, ...column, yaw, 6, 'metal:#a1a9ad')
  terrain(k, () =>
    k.at(column[0], 0, column[1], yaw, () => {
      k.cyl(0, 0.118, 0, 0.077, 0.088, 0.273, iron, 8)
      k.box(0, 2.32, 0.058, 0.136, 0.197, 0.023, '#e2bc32')
      for (const side of [-1, 1]) k.box(side * 0.032, 2.302, 0.072, 0.015, 0.119, 0.006, iron)
      k.box(0, 2.302, 0.072, 0.058, 0.014, 0.006, iron)
    })
  )
}

// Low white flowers in the narrow island left of the doors. The brick
// edging is only a slight lip above the blocks, well below step height.
function flowers(k: Kit) {
  const bed: Vec2[] = [
    [-791.59, 61.99],
    [-792.38, 62.03],
    [-794.24, 63.87],
    [-794.08, 64.35],
    [-793.18, 64.25],
    [-791.32, 62.67],
  ]
  pave(k, bed, -0.004, 'aggregate:#564630')
  band(k, [...bed, bed[0]], 0.102, 0.005, 'brick:#9c644c')
  for (let i = 0; i < 9; i++) {
    const x = -792.1 - i * 0.214 + (i % 2) * 0.39,
      z = 62.36 + i * 0.209
    const h = 0.26 + ((i * 7) % 4) * 0.061
    rigid(k, k.ground(x, z), () => {
      leafyShrub(k, [x, 0, z], 0.63, h, foliage(i % 3 ? '#a0a95a' : '#849550'), {
        size: 0.145,
        cards: 38,
        seed: i,
      })
      for (let j = 0; j <= i % 3; j++) {
        const a = i * 1.2 + j * 2.1
        k.cyl(
          x + 0.134 * Math.cos(a),
          h * 0.94,
          z + 0.134 * Math.sin(a),
          0.05,
          0.028,
          0.073,
          '#f5efdc',
          6,
          0.5 * Math.cos(a),
          a
        )
      }
    })
  }
}

// The fascia crosses the outer chamfers, beyond the much narrower
// inner recess. Set the ends about a fifth of the way back on each
// cheek. The soffit follows the surveyed returns round the glazing.
function canopy(k: Kit, p: Vec2[]) {
  const inset = (i: number, j: number, t: number): Vec2 => [
    p[i][0] + t * (p[j][0] - p[i][0]),
    p[i][1] + t * (p[j][1] - p[i][1]),
  ]
  const left = inset(0, 1, 0.22),
    right = inset(6, 5, 0.17)
  const ring = [...p.slice(1, 6), right, left]
  for (const h of [2.42, 2.61]) {
    const points = ring.map(([x, z]): [number, number, number] => [x, h, z])
    for (let i = 2; i < points.length; i++) {
      if (h < 2.5) k.tri(points[0], points[i - 1], points[i], '#ad8873')
      else k.tri(points[0], points[i], points[i - 1], '#736960')
    }
  }
  along(k, left, right, (w) => {
    // Warm brown panels under a raised metal cap with a dark drip lip.
    const panel = w / 5
    for (let i = 0; i < 5; i++) {
      k.box((i + 0.5) * panel, 2.74, 0.185, panel, 0.72, 0.37, i % 2 ? '#bc907c' : '#c3957f')
    }
    k.box(w / 2, 3.135, 0.2, w + 0.127, 0.116, 0.47, '#a77e69')
    k.box(w / 2, 3.198, 0.22, w + 0.152, 0.03, 0.49, '#bc957f')
    k.box(w / 2, 2.365, 0.332, w + 0.04, 0.047, 0.106, '#664236')
  })
}

// N Chadwick, 26 October 2018, Geograph 6437831. Grey-brown blocks
// fan out behind the gates to the two angled bays. The entrance flares
// to 6.2 m at the pavement. The bond is indistinct.
export default {
  *paint(k) {
    const road = region.roads.find((f) => f.id === 'w87286677')!
    const { d, half, point } = roadSection(road, 2)
    const back = (s: number): [number, number] => {
      const [x, , z] = point(s / d, -half - footWidth(road), 0)
      return [x, z]
    }
    const { site, datum } = blockPlans.get('w157592037')!
    const p = site.points
    rigid(k, datum, () => {
      stChadsFront(k)
      canopy(k, p)
    })
    pave(
      k,
      [back(4.7), [-805.8, 52.9], p[102], ...p.slice(0, 8), [-805.6, 69.5], back(11)],
      -0.016,
      'herringbone:#beb8ac'
    )
    yield
    entrance(k)
    yield
    flowers(k)
    yield
    // High, spreading heads above the base growth. The pale foliage
    // at the south end conceals much of the darker tree behind it.
    for (const [i, [[x, z], width, h, tint]] of bushes.entries()) {
      rigid(k, k.ground(x, z), () => {
        const look = foliage(tint)
        leafyShrub(k, [x, -0.04, z], width, h * 0.77, look, {
          seed: i,
          cards: 129,
          size: 0.246,
        })
        leafyShrub(k, [x + 0.048, h * 0.5, z + (i % 2 ? -0.07 : 0.09)], width * 0.92, h * 0.51, look, {
          seed: i + 1.63,
          cards: 152,
          size: 0.214,
        })
      })
      yield
    }
    // Open, thinning crown behind the sign, denser green beyond the
    // south railings. Species and extent above the image are uncertain.
    broadTree(k, {
      at: tree,
      h: 8.6,
      clear: 2.53,
      r: 1.93,
      girth: 0.111,
      tints: ['#c8a467', '#afa469', '#bdac73'],
      bark: '#756955',
      limbs: 15,
      sprays: 46,
      size: 0.308,
      stems: 2,
    })
    yield
    broadTree(k, {
      at: crown,
      h: 8.3,
      clear: 3.2,
      r: 2.36,
      girth: 0.162,
      tints: ['#65783b', '#859250', '#988944'],
      bark: '#4e4235',
      limbs: 15,
      sprays: 62,
      size: 0.483,
    })
  },
} satisfies Place
