import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { roofPanels } from './goughRoofPanels'
import { paintDoor, paintWall, paintWindow } from './homeFronts'
import { homePlans } from './homePlan'
import { sheet, type P3 } from './placeParts'
import { diningSet } from './spensParts'
import { paintHome, type HomeWallPainter } from './suburbanHome'
import { climber, glass, hole, level } from './wychfieldParts'

// No. 1 Stukeley Close. In the drawing north points right, along +X.
// Cheffins, October 2026 listing. Page 6 shows the breakfast bay with
// the dining room beside it and p. 7 both sides of the cart lodge.
// https://alto-live.s3.amazonaws.com/y8NNX3Sxxyr-jDfHgAdfX2ng9KQ/IPFz5lqyQdSHuClSFK3aOEcTHio/Brochure/%5B0%5D/rKE3Z_e5rEq6rL3ZeA6aNw.pdf#page=6
const frame = '#edeadf',
  wood = '#916b49',
  pane = 'plateGlass:#91a2a2',
  brick = 'stock:#cba781'

const rooms: HomeWallPainter = (k, p, edge, w) => {
  if (edge.face !== 'front' && edge.face !== 'rear') return false
  // The dining and kitchen areas run through into the rear extension.
  const rear = edge.face === 'rear'
  paintWall(k, rear ? { ...w, base: 2.52 } : w)
  for (const o of w.holes) {
    if (o.kind === 'door') paintDoor(k, p, o, w.paint)
    else if (o.low > 2) paintWindow(k, p, o, w.w)
    else if (!rear) {
      glass(k, hole(o.x, o.w, o.low, o.top - o.low), -o.deep, {
        tint: pane,
        frame,
        lights: o.lights,
        bar: 0.064,
      })
      k.box(o.x, o.low - 0.041, 0.047, o.w + 0.096, 0.068, 0.174, frame)
    }
  }
  return true
}

function lodge(k: Kit) {
  // The driveway faces the long open side, with a pedestrian door
  // through the white boards to the lawn. Keep the mapped solid.
  const a: P3 = [-4.697, 2.441, 11.114],
    b: P3 = [0.212, 2.441, 11.114],
    c: P3 = [0.212, 2.441, 6.215],
    d: P3 = [-4.697, 2.441, 6.215],
    p: P3 = [-2.237, 3.998, 8.717],
    q: P3 = [-2.237, 3.998, 6.215]
  for (const face of [
    [a, b, p],
    [b, c, q, p],
    [a, p, q, d],
  ])
    sheet(k, face, 'pantile:#9e6952')
  k.box(-2.245, 2.388, 8.667, 4.868, 0.127, 4.936, '#684f35')
  k.box(-2.244, 1.184, 10.912, 4.635, 2.502, 0.132, '#876443')
  k.box(0.005, 1.173, 8.642, 0.136, 2.494, 4.567, '#8d6f4c')
  for (const z of [6.364, 10.816]) {
    k.box(-4.502, 1.18, z, 0.195, 2.523, 0.195, wood)
    k.box(-2.271, 2.233, z, 4.681, 0.184, 0.178, wood)
    k.rod(-4.504, 1.672, z, -4.504, 2.224, z + (z < 8 ? 0.633 : -0.633), 0.072, wood, 5)
  }
  for (let i = 0; i < 6; i++) k.box(-0.104, 1.178, 6.521 + i * 0.832, 0.106, 2.322, 0.103, wood)
  k.box(-4.506, 2.237, 8.569, 0.177, 0.184, 4.626, wood)
  for (let i = 0; i < 14; i++) k.box(0.105, 0.033 + i * 0.169, 9.18, 0.112, 0.162, 3.517, frame)
  k.box(0.114, 1.124, 6.947, 0.112, 2.232, 0.929, wood)
  for (const y of [0.27, 1.976]) k.box(0.184, y, 6.949, 0.036, 0.054, 0.885, 'metal:#3a342d')
  k.box(0.175, 1.121, 7.294, 0.057, 0.07, 0.169, 'metal:#34342f')
}

// One run of white transoms over the kitchen bay, the dining room doors
// and the low wall either side of the doors.
function breakfast(k: Kit) {
  const window = (a: Vec2, b: Vec2, n: number, doors = false) => {
    const [u, d] = a,
      w = Math.hypot(b[0] - u, b[1] - d),
      low = doors ? 0.103 : 0.749
    k.at(u, 0, -d, Math.atan2(b[1] - d, b[0] - u), () => {
      if (!doors) k.box(w / 2, 0.282, -0.081, w, 0.917, 0.169, brick)
      glass(k, hole(w / 2, w - 0.179, low, 2.429 - low), -0.033, {
        tint: pane,
        frame,
        lights: n,
        bar: 0.061,
        bars: [(2.006 - low) / (2.429 - low)],
      })
      for (const x of [0.046, w - 0.046]) k.box(x, 1.239, -0.065, 0.099, 2.687, 0.174, frame)
      k.box(w / 2, low - 0.027, 0.026, w, 0.055, 0.211, frame)
      k.box(w / 2, 2.501, -0.02, w, 0.161, 0.226, frame)
      if (doors) k.box(w / 2, 1.001, 0.044, 0.076, 0.289, 0.053, 'metal:#8b8984')
    })
  }
  const a: Vec2 = [0.111, 10.647],
    b: Vec2 = [-0.864, 11.718],
    c: Vec2 = [-3.019, 11.718],
    d: Vec2 = [-4.728, 10.647]
  window([7.692, 10.647], [4.719, 10.647], 3)
  window([4.719, 10.647], [3.089, 10.647], 2, true)
  window([3.089, 10.647], a, 3)
  window(a, b, 2, true)
  window(b, c, 2)
  window(c, d, 2)
  for (const u of [-4.692, 7.646]) k.box(u, 1.287, -9.132, 0.143, 2.791, 3.076, brick)
  const rim = [a, b, c, d].map(([u, z]): P3 => [u, 2.596, -z - 0.059])
  for (let i = 1; i < rim.length; i++) sheet(k, [rim[i - 1], rim[i], [-2.124, 3.348, -9.478]], 'slate:#766b5c')
  level(
    k,
    [a, b, c, d].map(([u, d]): Vec2 => [u, -d]),
    0.103,
    'flags:#8b8780'
  )
  for (const u of [-4.751, 7.719])
    sheet(
      k,
      [
        [u, 2.565, -10.656],
        [u, 2.565, -7.581],
        [u, 3.427, -7.581],
      ],
      brick
    )
  const strip = (l: number, r: number, near: number, far: number, h: number, finish: string) => {
    const pt = (x: number, d: number): P3 => [x, 5.377 - 0.259 * d + h, -d]
    sheet(k, [pt(l, near), pt(r, near), pt(r, far), pt(l, far)], finish)
  }
  strip(-4.882, 7.829, 7.498, 10.781, 0, 'slate:#756b60')
  for (const u of [0.863, 2.562, 4.809, 6.581]) {
    strip(u - 0.484, u + 0.484, 8.177, 9.693, 0.061, 'metal:#525355')
    strip(u - 0.42, u + 0.42, 8.243, 9.627, 0.083, 'glass:#667584')
  }
}

function groundFloor(k: Kit) {
  // The kitchen looks through the bay. Living and dining run from
  // one side of the house to the other, with an office beside the stairs.
  for (const y of [0.032, 2.553]) {
    k.box(5.134, y, -5.29, 4.985, 0.144, 10.459, y > 2 ? '#dfdbcd' : '#c7ba9f')
    k.box(-2.272, y, -7.448, 4.649, 0.144, 6.126, y > 2 ? '#dfdbcd' : 'flags:#8b8780')
    k.box(1.311, y, -8.602, 2.739, 0.144, 3.846, y > 2 ? '#dfdbcd' : '#c7ba9f')
  }
  k.box(2.673, 1.278, -3.317, 0.129, 2.411, 6.585, '#d3cec1')
  k.box(1.313, 1.278, -6.574, 2.775, 2.411, 0.128, '#d7d3c3')
  k.box(-0.094, 1.278, -5.456, 0.147, 2.411, 2.231, '#d7d3c3')
  k.box(-2.301, 1.278, -4.474, 4.587, 2.411, 0.154, '#d7d3c3')
  for (const u of [-4.177, -0.55]) {
    k.box(u, 0.51, -6.703, 0.726, 0.819, 4.247, '#697374')
    k.box(u, 0.956, -6.738, 0.762, 0.079, 4.296, '#494840')
    k.box(u, 1.875, -6.001, 0.394, 0.777, 2.895, '#dedbd0')
  }
  for (const u of [-3.426, -2.393, -1.36]) k.box(u, 0.492, -4.883, 1.008, 0.817, 0.691, '#777e78')
  k.box(-2.398, 0.934, -4.88, 3.114, 0.086, 0.715, '#403f38')
  k.box(-3.463, 1.056, -8.461, 1.979, 0.093, 0.68, '#be9164')
  for (const u of [-3.132, -2.291]) k.box(u, 0.517, -8.487, 0.089, 1.031, 0.078, '#876541')
  k.at(4.445, 0.108, -8.384, 0, () => diningSet(k, false))
  k.box(5.297, 0.123, -2.694, 3.56, 0.031, 2.216, '#83857e')
  k.box(5.192, 0.393, -3.638, 2.202, 0.501, 0.893, '#bfbab0')
  k.box(5.192, 0.755, -4.021, 2.196, 0.506, 0.181, '#d6d0c6')
  k.box(5.18, 0.498, -2.338, 1.353, 0.078, 0.869, '#986b41')
  for (const x of [4.636, 5.737]) k.box(x, 0.281, -2.338, 0.08, 0.376, 0.687, '#815834')
  k.box(7.338, 1.259, -3.06, 0.478, 2.309, 1.469, '#beb7a6')
  k.box(7.061, 0.687, -3.058, 0.24, 1.055, 1.236, '#3e3e3a')
  k.box(6.935, 0.637, -3.059, 0.084, 0.719, 0.861, '#242424')
}

function creepers(k: Kit) {
  const spread = (l: number, r: number, b: number, t: number, seed: number) =>
    climber(k, [l, r], [b, t], {
      seed,
      size: 0.35,
      thick: 0.227,
      leaves: 4,
      rooted: b < 0.6,
      tints: ['#749041', '#9baf50', '#789433', '#526c30'],
    })
  spread(3.21, 4.464, 0.132, 4.674, 91)
  spread(4.331, 7.772, 2.184, 4.026, 48)
  spread(6.642, 7.74, 1.776, 4.894, 248)
  k.at(0.166, 0, 6.276, Math.PI / 2, () => {
    spread(0.153, 1.349, 0.075, 4.972, 12)
    spread(1.113, 4.914, 2.166, 3.693, 38)
    spread(4.274, 5.732, 1.833, 4.603, 108)
    // The small dark gable faces out across the lawn.
    const a: P3 = [1.916, 4.83, 0.126],
      b: P3 = [4.298, 4.83, 0.126],
      c: P3 = [3.132, 5.753, 0.126],
      peak: P3 = [3.132, 5.753, -1.277]
    sheet(k, [a, b, c], '#474039')
    sheet(k, [a, c, peak], 'slate:#746158')
    sheet(k, [c, b, peak], 'slate:#746158')
    for (const pt of [a, b]) k.rod(...pt, ...c, 0.073, frame, 5)
  })
}

export function stukeleyHouse(k: Kit, site: Feature) {
  const [p] = homePlans.get(site.id)!
  // Keep the surveyed envelope and the normal house painter for the
  // gabled return. The lodge and glazed rear bay replace the plain wings.
  paintHome(k, { ...p, wings: p.wings.filter((w) => w.wing?.roof === 'gable') }, false, rooms)
  const { x, z, dx, dz } = p.frame
  k.at(x, p.datum - foundationLevel(site), z, Math.atan2(-dz, dx), () => {
    roofPanels(k, p, [-0.54, 0.489, 1.518, 2.547, 3.576, 4.605], [4.207, 5.763], 0.995, 1.501)
    lodge(k)
    breakfast(k)
    groundFloor(k)
    creepers(k)
  })
}
