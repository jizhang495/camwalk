import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { paintDoor, paintWall, paintWindow } from './homeFronts'
import { roofPanels } from './goughRoofPanels'
import { homePlans } from './homePlan'
import { paintHome, type HomeWallPainter } from './suburbanHome'
import { glass, hole } from './wychfieldParts'

// Keep the estate's street plans, eaves, roofs and upper windows. The
// kitchens and the room at the turn can be seen through the lower glass.
// The two sets of estate photographs show different ages of casement.
const clear = 'plateGlass:#8b9c9a',
  white = '#efece3'
const roomWall: HomeWallPainter = (k, p, edge, wall) => {
  const turn = p.id === 'w176193814',
    street = edge.face === 'front'
  if (edge.face !== 'rear' && !(turn && street)) return false
  paintWall(k, wall)
  for (const o of wall.holes) {
    if (o.kind === 'door') {
      paintDoor(k, p, { ...o, colour: white, style: 'half' }, wall.paint)
      continue
    }
    if (o.low > 2) {
      paintWindow(k, p, o, wall.w)
      continue
    }
    const opening = hole(o.x, o.w, o.low, o.top - o.low)
    glass(k, opening, -o.deep, {
      tint: clear,
      frame: white,
      lights: street ? 1 : o.lights,
      bar: 0.068,
      bars: turn ? [] : [0.34, 0.665],
    })
    if (street) {
      const mid = opening.l + 0.622
      k.box(mid, (o.low + o.top) / 2, -o.deep + 0.027, 0.072, o.top - o.low, 0.049, white)
      k.box((mid + opening.r) / 2, o.top - 0.319, -o.deep + 0.027, opening.r - mid, 0.063, 0.048, white)
    }
    k.box(o.x, o.low - 0.038, 0.041, o.w + 0.095, 0.069, 0.154, o.low < 0.34 ? 'stone:#ada699' : white)
  }
  return true
}

// Bidwells plan, entrance at the top of the drawing. The oak kitchen
// faces the garden immediately beside the utility door.
// https://assets.reapit.net/bid/live/pdf.php?p=CAL230005&t=L
function oakKitchen(k: Kit) {
  for (const h of [0.031, 2.458]) k.box(6.512, h, -5.151, 3.432, 0.12, 3.109, '#cdb592')
  for (const u of [4.874, 8.107]) k.box(u, 1.251, -5.141, 0.147, 2.392, 3.128, '#dfdad1')
  k.box(6.491, 1.253, -3.61, 3.349, 2.392, 0.161, '#e9e3d8')
  const oak = '#bc7e43',
    top = '#383835'
  for (const u of [5.324, 7.672]) {
    k.box(u, 0.463, -5.208, 0.663, 0.785, 2.872, oak)
    k.box(u, 0.908, -5.208, 0.714, 0.078, 2.869, top)
    k.box(u, 1.913, -5.456, 0.434, 0.763, 2.355, oak)
  }
  k.box(6.516, 0.476, -6.239, 1.799, 0.82, 0.702, oak)
  k.box(6.516, 0.91, -6.239, 1.799, 0.082, 0.702, top)
  k.box(6.267, 0.964, -6.209, 0.777, 0.034, 0.439, 'metal:#858581')
  k.rod(6.358, 0.965, -6.479, 6.358, 1.326, -6.479, 0.026, 'metal:#b1b2ae', 6)
  k.rod(6.358, 1.318, -6.479, 6.358, 1.347, -6.267, 0.027, 'metal:#b1b2ae', 6)
  k.box(6.434, 0.494, -3.986, 1.719, 0.802, 0.658, oak)
  k.box(6.436, 0.939, -3.995, 1.75, 0.068, 0.722, top)
  for (const x of [5.847, 6.442, 7.033]) k.box(x, 0.829, -4.346, 0.166, 0.033, 0.042, 'metal:#b8b2ac')
}

function chair(k: Kit, u: number, d: number, facing: number) {
  k.box(u, 0.402, -d, 0.727, 0.556, 0.722, '#9f4742')
  k.box(u + facing * 0.309, 0.735, -d, 0.165, 0.612, 0.737, '#a34742')
  for (const z of [-d - 0.318, -d + 0.318]) k.box(u, 0.674, z, 0.685, 0.202, 0.111, '#a8534d')
}

// Hockeys plan and four room views. A broad opening links the dining
// area to the sitting room. The entrance hall and upstairs stay private.
// https://www.onthemarket.com/details/18426324/
function turnRooms(k: Kit) {
  for (const h of [0.047, 2.551]) {
    k.box(0.713, h, -4.364, 5.342, 0.141, 8.403, h < 1 ? '#c9b995' : '#e8e2d9')
    k.box(-2.983, h, -6.51, 2.228, 0.141, 3.96, h < 1 ? '#b29374' : '#e8e2d9')
  }
  const lime = '#e3dbcc'
  k.box(3.379, 1.29, -4.354, 0.154, 2.484, 8.559, lime)
  k.box(-1.877, 1.29, -2.378, 0.139, 2.487, 4.546, lime)
  k.box(-4.019, 1.29, -6.53, 0.142, 2.434, 4.062, lime)
  k.box(-2.201, 1.29, -4.602, 3.728, 2.444, 0.135, lime)
  k.box(-0.257, 1.29, -7.119, 0.137, 2.447, 2.966, lime)
  k.box(0.783, 2.36, -4.686, 5.327, 0.361, 0.134, lime)
  // White kitchen units and dark worktops on the garden side.
  for (const x of [-3.146, -2.44, -1.744, -1.037]) {
    k.box(x, 0.515, -5.019, 0.685, 0.77, 0.633, '#e3d9bd')
    k.box(x, 0.77, -5.358, 0.225, 0.029, 0.033, 'metal:#625f5b')
  }
  k.box(-2.086, 0.939, -5.054, 2.794, 0.086, 0.734, '#353938')
  k.box(-3.611, 0.537, -6.593, 0.612, 0.79, 3.841, '#d9ccb1')
  k.box(-3.611, 0.944, -6.586, 0.676, 0.086, 3.823, '#333636')
  k.box(-2.646, 0.519, -8.231, 1.921, 0.769, 0.564, '#e1d9c1')
  k.box(-2.653, 0.936, -8.239, 1.931, 0.079, 0.614, '#343634')
  k.box(-2.698, 0.984, -8.223, 0.741, 0.032, 0.432, 'metal:#9f9b92')
  k.cyl(-2.372, 1.107, -8.459, 0.023, 0.023, 0.313, 'metal:#a4a195', 6)
  // The near chairs frame the view through the sliders.
  chair(k, 0.267, 7.796, -1)
  chair(k, 2.943, 7.849, 1)
  k.box(1.576, 0.843, -6.189, 1.883, 0.081, 0.962, '#ad7e52')
  for (const u of [0.755, 2.404])
    for (const z of [-6.553, -5.825]) k.box(u, 0.465, z, 0.081, 0.706, 0.081, '#865938')
  for (const u of [0.974, 1.562, 2.166]) {
    k.box(u, 0.546, -5.57, 0.446, 0.077, 0.467, '#90693d')
    k.box(u, 0.808, -5.363, 0.432, 0.625, 0.077, '#986d42')
    for (const off of [-0.179, 0.179]) k.box(u + off, 0.311, -5.571, 0.061, 0.407, 0.355, '#896038')
  }
  // A pale hearth and dark fire opposite the sofa.
  k.box(3.021, 1.292, -2.059, 0.571, 2.398, 1.967, '#e0d7c4')
  k.box(2.642, 0.182, -2.058, 0.697, 0.123, 1.956, 'stone:#646563')
  k.box(2.72, 0.779, -2.051, 0.103, 0.827, 1.241, '#373639')
  k.box(2.633, 0.803, -2.052, 0.076, 0.653, 0.967, '#1f2121')
  k.box(2.728, 1.295, -2.056, 0.233, 0.069, 1.434, 'stone:#d9d8d0')
  k.box(-1.228, 0.395, -2.498, 0.98, 0.568, 2.417, '#b98262')
  k.box(-1.593, 0.813, -2.498, 0.247, 0.439, 2.394, '#bd8d6b')
  k.box(0.535, 0.147, -2.418, 2.448, 0.039, 2.891, '#908777')
  k.box(0.535, 0.56, -2.418, 0.821, 0.094, 1.398, '#ae8e6f')
  for (const u of [0.192, 0.875]) k.box(u, 0.34, -2.418, 0.067, 0.386, 1.325, '#8e6d50')
}

export function house(k: Kit, site: Feature) {
  const [p] = homePlans.get(site.id)!
  const boards = p.id === 'w192964748'
  paintHome(k, p, false, boards ? undefined : roomWall)
  const { x, z, dx, dz } = p.frame
  k.at(x, p.datum - foundationLevel(site), z, Math.atan2(-dz, dx), () => {
    // Two pairs of rows on the east slope. Banks are visible in the
    // garden photograph. The exact count and layout are estimates.
    if (boards) roofPanels(k, p, [2.398, 3.432], [6.202, 7.753, 9.573, 11.124], 0.991, 1.498)
    else if (p.id === 'w176193814') turnRooms(k)
    else oakKitchen(k)
  })
}
