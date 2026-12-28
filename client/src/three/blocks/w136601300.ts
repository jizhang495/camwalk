import type { Kit } from '../kit'
import { bar, ellipse, strip } from '../regional/millPanels'
import type { BuildingDetail } from './types'
import { arch, hip, panel, rakes } from './pembrokeCourts'
import {
  ashlar,
  attic,
  balusters,
  foot,
  light,
  lower,
  middle,
  opening,
  pipe,
  staircase,
  streetBay,
  stacks,
} from './pembrokeNewCourt'

// Tennis Court Road has groups of two tall lights and a shorter stair pair.
// The three entrances face the court. The north end turns onto Pembroke St.
// https://www.greatercambridgeplanning.org/media/tgnpsg3y/tennis-court-road.pdf#page=2
// https://gilbertscott.org/buildings/pembroke-college-new-court
const tile = 'slate:#9a8e7b'
const shadow = 'portland:#867053',
  aged = 'portland:#b9a281',
  iron = 'metal:#35373b'

// Alan Murray-Rust, 26 December 2025, https://www.geograph.org.uk/photo/8226619
// On the two nearest elevations the lights have fine straight bars.
// Retain the transoms, casement divisions and projecting stone surrounds.
function casements(k: Kit, x: number, z: number, b: number, t: number, w: number, cross: number, seed: number) {
  const y = (b + t) / 2
  panel(k, x, y, z, w, t - b, seed % 3 === 0 ? 'glass:#736f62' : 'glass:#555b58')
  for (const sign of [-1, 1]) {
    const u = x + sign * w * 0.25
    if ((seed + sign) % 3 === 0) {
      const edge = x + sign * (w / 2 - 0.097)
      panel(k, edge, y, z + 0.008, 0.155, t - b - 0.037, '#b4ab92')
      panel(k, edge - sign * 0.057, y, z + 0.016, 0.032, t - b - 0.039, '#948974')
    }
    panel(k, u, y, z + 0.022, 0.021, t - b, '#4d4436')
    for (const v of [(b + cross) / 2, (cross + t) / 2]) panel(k, u, v, z + 0.023, w / 2, 0.019, '#554d40')
    panel(k, x + sign * (w / 2 - 0.045), y, z + 0.028, 0.087, t - b + 0.018, aged)
  }
  panel(k, x, t - 0.046, z + 0.031, w, 0.097, '#3b3027')
  panel(k, x, cross - 0.047, z + 0.032, w, 0.143, '#40392f')
  bar(k, x, cross, z + 0.061, w + 0.031, 0.096, 0.117, light)
}

function gable(k: Kit, x: number, h: number, seed: number) {
  casements(k, x, 0.153, 9.117, h - 0.59, 1.403, 10.207, seed)
  // Paired volutes and a raised border around the little circular vent.
  ellipse(k, x, h + 0.171, 0.184, 0.244, 0.244, aged, 12)
  ellipse(k, x, h + 0.171, 0.201, 0.196, 0.196, light, 12)
  ellipse(k, x, h + 0.171, 0.216, 0.133, 0.133, '#39352d', 10)
  for (const s of [-1, 1]) {
    const u = x + s * 0.89
    strip(k, u, h - 0.068, x + s * 0.733, h + 0.57, 0.139, 0.165, aged)
    strip(k, u, h + 0.045, x + s * 0.736, h + 0.511, 0.162, 0.085, light)
    ellipse(k, u, h - 0.058, 0.176, 0.178, 0.175, shadow, 10)
    ellipse(k, u, h - 0.048, 0.191, 0.141, 0.144, light, 10)
    ellipse(k, u, h - 0.044, 0.209, 0.074, 0.069, aged, 8)
    strip(k, x + s * 0.755, h + 0.695, x, h + 1.138, 0.208, 0.061, shadow)
  }
  panel(k, x, h + 0.589, 0.204, 1.59, 0.082, shadow)
}

function streetLower(k: Kit, x: number, single = false) {
  const edge = single ? 0.381 : 0.706
  for (const s of [-1, 1]) {
    for (let j = 0; j < 5; j++) panel(k, x + s * edge, 1.802 + j * 0.438, 0.151, 0.342, 0.199, light)
    bar(k, x + s * edge, 2.622, 0.122, 0.147, 1.849, 0.137, aged)
  }
  for (const s of single ? [0] : [-1, 1]) {
    const p = x + s * 0.325
    panel(k, p, 2.592, 0.065, 0.619, 1.756, shadow)
    panel(k, p, 2.528, 0.081, 0.494, 1.574, 'glass:#43443c')
    arch(k, p, 3.315, 0.081, 0.494, 0.164, 'glass:#43443c', 5)
    for (const v of [2.117, 2.75, 3.215]) panel(k, p, v, 0.096, 0.492, 0.026, '#36352e')
    panel(k, p, 2.611, 0.105, 0.024, 1.72, iron)
    panel(k, p, 3.538, 0.137, 0.249, 0.303, light)
  }
  if (!single) bar(k, x, 2.659, 0.171, 0.163, 1.88, 0.161, light)
  bar(k, x, 1.659, 0.193, edge * 2 + 0.314, 0.142, 0.217, light)
}

function streetRoom(k: Kit, x: number, h: number, seed: number) {
  streetLower(k, x)
  // One low grille below each tall pair, two only at the stair.
  if (seed !== 0) {
    panel(k, x, 0.495, 0.087, 0.445, 0.526, '#39362e')
    for (const dx of [-0.117, 0, 0.117]) panel(k, x + dx, 0.495, 0.102, 0.023, 0.5, iron)
  }
  for (const s of [-1, 1]) panel(k, x + s * 0.865, 7.379, 0.183, 0.179, 0.293, aged)
  bar(k, x, 6.244, 0.109, 1.535, 2.523, 0.135, light)
  panel(k, x, 6.224, 0.12, 1.315, 2.374, '#473d2d')
  casements(k, x, 0.134, 5.074, 7.36, 1.224, 6.358, seed + 1)
  bar(k, x, 6.227, 0.204, 0.136, 2.319, 0.141, light)
  bar(k, x, 5.014, 0.219, 1.585, 0.132, 0.217, ashlar)
  bar(k, x, 7.468, 0.219, 1.949, 0.093, 0.204, light)
  attic(k, x, h)
}

// The balusters stand forward of the dark slope. The measured eave
// remains behind them, so carry the coping across its upper edge.
function cornerRail(k: Kit, l: number, r: number, h: number) {
  const x = (l + r) / 2,
    w = r - l
  bar(k, x, h, 0.242, w, 0.144, 0.346, light)
  bar(k, x, h - 1.094, 0.154, w, 0.152, 0.191, ashlar)
  panel(k, x, h - 0.55, 0.063, w, 0.976, 'slate:#776f65')
  const n = Math.round(w / 0.397)
  for (let j = 0; j < n; j++) {
    const u = l + ((j + 0.5) * w) / n
    panel(k, u, h - 0.537, 0.112, 0.127, 0.967, aged)
    for (const side of [-1, 1]) {
      ellipse(k, u, h - 0.535 + side * 0.169, 0.16, 0.14, 0.173, light, 8)
      panel(k, u, h - 0.535 + side * 0.432, 0.191, 0.232, 0.102, ashlar)
    }
    panel(k, u, h - 0.536, 0.176, 0.203, 0.088, light)
  }
}

// Caps and recessed vertical stonework on the two visible roof stacks.
// Positions and flue sizes are estimated along the existing street slope.
function streetStack(k: Kit, x: number, h: number, top: number) {
  k.at(x, 0, -2.584, 0, () => {
    stacks(k, 0, 0, h, top - h)
    k.box(0, top - 2.71, 0, 1.307, 0.118, 1.352, aged)
    k.box(0, top - 2.786, 0, 1.256, 0.042, 1.312, shadow)
    for (const yaw of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
      k.at(0, 0, 0, yaw, () => {
        panel(k, 0, top - 1.556, 0.616, 0.067, 2.161, shadow)
        for (const s of [-1, 1]) panel(k, s * 0.257, top - 1.556, 0.624, 0.436, 2.161, light)
      })
      k.cyl(0.282 * Math.cos(yaw), top + 0.176, 0.282 * Math.sin(yaw), 0.103, 0.131, 0.158, shadow, 6)
    }
  })
}

// The shorter staircase pair has its own full upper gable. An iron pipe
// splits the lower two openings and runs between two round-headed lights.
function stairPair(k: Kit, x: number, h: number) {
  attic(k, x, h)
  k.at(x, 0, 0, 0, () => {
    bar(k, 0, 2.655, 0.065, 1.713, 1.245, 0.079, aged)
    for (const side of [-1, 1]) {
      const lowerX = side * 0.488
      panel(k, lowerX, 2.666, 0.072, 0.623, 1.031, shadow)
      panel(k, lowerX, 2.666, 0.081, 0.536, 0.941, 'glass:#454946')
      panel(k, lowerX, 2.69, 0.102, 0.53, 0.022, iron)
      for (const y of [2.241, 2.655, 3.069]) {
        bar(k, side * 0.86, y, 0.134, 0.306, 0.212, 0.124, light)
        bar(k, side * 0.163, y, 0.132, 0.163, 0.211, 0.12, light)
      }
      bar(k, lowerX, 3.214, 0.13, 0.212, 0.211, 0.121, light)
      // The drain divides two squat grilles in the basement course.
      bar(k, side * 0.53, 0.61, 0.095, 0.44, 0.526, 0.045, '#373128')
      for (const dx of [-0.119, 0, 0.119]) panel(k, side * 0.53 + dx, 0.61, 0.099, 0.019, 0.49, iron)
      const u = side * 0.52
      bar(k, u, 5.948, 0.078, 0.791, 1.562, 0.09, ashlar)
      arch(k, u, 6.213, 0.096, 0.669, 0.348, aged)
      arch(k, u, 6.213, 0.108, 0.469, 0.265, shadow)
      arch(k, u, 6.213, 0.121, 0.394, 0.219, 'glass:#3c4140')
      panel(k, u, 5.781, 0.121, 0.394, 0.864, 'glass:#3c4140')
      for (const s of [-1, 1]) {
        bar(k, u + s * 0.278, 5.757, 0.158, 0.123, 0.912, 0.115, light)
        bar(k, u + s * 0.28, 6.177, 0.192, 0.189, 0.095, 0.133, aged)
      }
      bar(k, u, 5.293, 0.191, 0.819, 0.096, 0.173, light)
      bar(k, u, 5.237, 0.137, 0.785, 0.046, 0.118, shadow)
    }
    bar(k, 0, 2.046, 0.195, 1.963, 0.131, 0.185, light)
    bar(k, 0, 6.732, 0.192, 1.919, 0.126, 0.191, light)
    k.tri([-0.939, 6.781, 0.113], [0.939, 6.781, 0.113], [0, 7.251, 0.113], aged)
    rakes(k, 0, 6.774, 1.904, 0.468, 0.173, 0.104, 0.092, light)
  })
}

// A projecting carved panel turns the angle. The silhouette of the
// standards, shields and scrolls is clearer than the individual emblems.
// Terminate each return at the shared arris above pavement height.
function trophy(k: Kit, x: number, side: -1 | 1) {
  k.at(x, 0, 0, 0, () => {
    const ledge = (y: number, width: number, height: number, depth: number, tint: string) => {
      const extra = depth * 0.975
      bar(k, (side * (width - extra)) / 2, y, depth, width + extra, height, depth + 0.016, tint)
    }
    ledge(6.19, 0.998, 3.539, 0.163, ashlar)
    ledge(4.37, 1.069, 0.175, 0.257, aged)
    ledge(4.525, 1.064, 0.146, 0.268, light)
    ledge(4.612, 1.037, 0.037, 0.212, shadow)
    ledge(7.493, 1.084, 0.053, 0.244, shadow)
    ledge(7.579, 1.109, 0.125, 0.298, light)
    ledge(7.902, 1.072, 0.067, 0.219, aged)
    const centre = side * 0.443
    for (const dir of [-1, 1]) {
      const jamb = centre + dir * 0.438
      bar(k, jamb, 6.029, 0.197, 0.039, 2.704, 0.052, aged)
      bar(k, jamb, 7.346, 0.249, 0.105, 0.152, 0.093, light)
      for (const dy of [0, 0.092]) bar(k, jamb, 7.401 + dy, 0.267, 0.163, 0.049, 0.131, aged)
    }
    k.at(centre, -0.16, 0.173, 0, () => {
      for (const s of [-1, 1]) {
        // Crossed staffs and raised folds above the shield.
        k.rod(s * 0.353, 5.54, 0.049, -s * 0.293, 6.997, 0.069, 0.026, shadow, 5)
        k.rod(s * 0.387, 5.657, 0.057, -s * 0.11, 6.758, 0.084, 0.021, light, 5)
        const a: [number, number, number] = [s * 0.377, 6.945, 0.071],
          b: [number, number, number] = [s * 0.249, 6.674, 0.158],
          c: [number, number, number] = [s * 0.275, 6.169, 0.061],
          d: [number, number, number] = [s * 0.105, 6.318, 0.083]
        k.tri(a, s > 0 ? b : c, s > 0 ? c : b, light)
        k.tri(b, s > 0 ? d : c, s > 0 ? c : d, aged)

        for (const y of [5.684, 6.194]) {
          const u = s * 0.365
          ellipse(k, u, y, 0.111, 0.143, 0.162, shadow, 9)
          ellipse(k, u, y, 0.134, 0.111, 0.124, light, 9)
          ellipse(k, u, y, 0.14, 0.062, 0.061, aged, 8)
          strip(k, u, y + 0.092, u - s * 0.16, y + 0.206, 0.137, 0.048, light)
        }
        strip(k, s * 0.409, 5.787, s * 0.123, 5.461, 0.123, 0.069, aged)
        strip(k, s * 0.342, 5.695, 0, 5.534, 0.133, 0.052, light)
        ellipse(k, s * 0.18, 6.356, 0.142, 0.106, 0.123, light, 8)
      }
      bar(k, 0, 6.041, 0.174, 0.43, 0.432, 0.15, aged)
      k.tri([-0.215, 5.836, 0.173], [0, 5.656, 0.173], [0.215, 5.836, 0.173], aged)
      for (const s of [-1, 1]) {
        strip(k, s * 0.178, 6.251, s * 0.178, 5.859, 0.184, 0.035, light)
        strip(k, s * 0.178, 5.854, 0, 5.715, 0.184, 0.035, light)
      }
      bar(k, 0, 6.254, 0.193, 0.45, 0.069, 0.092, light)
      ellipse(k, 0, 6.054, 0.182, 0.112, 0.146, shadow, 9)
      ellipse(k, 0, 6.062, 0.195, 0.078, 0.101, light, 9)
      k.cyl(0, 6.408, 0.129, 0.071, 0.134, 0.172, aged, 7)
    })
  })
}

export default {
  id: 'w136601300',
  name: 'New Court east staircases, Pembroke College',
  view: [191.316, 170.34, 213.564, 159.474, 6.273],
  wall: ashlar,
  roof: tile,
  roofRise: 0,
  facade(k, { w, h, x, z }) {
    if (x < 207 && w < 10) return true
    foot(k, w, h)
    const l = -w / 2
    if (w > 35) {
      let edge = l
      // On the northern end the last full lights are nearly 6 m from
      // the corner. Beyond the rainwater head the stone is blind.
      for (const [j, u] of [
        1.669, 4.927, 8.201, 11.364, 14.663, 17.967, 21.207, 24.517, 27.823, 31.126,
      ].entries()) {
        const a = l + u
        if (j === 0 || j === 3) {
          lower(k, a, true)
          for (const s of [-1, 1]) {
            panel(k, a + 0.349 * s, 6.408, 0.077, 0.438, 1.329, 'leaded:#606463')
            k.box(a + 0.349 * s, 5.707, 0.073, 0.568, 0.112, 0.172, light)
          }
          rakes(k, a, 7.201, 1.723, 0.463, 0.176, 0.083, 0.079, light)
        } else {
          if (j === 8) stairPair(k, a, h)
          else if (j >= 6) streetRoom(k, a, h, j)
          else opening(k, a, h)
          if (j >= 6) gable(k, a, h, j)
          if (j >= 7) cornerRail(k, edge, a - 0.961, h)
          else balusters(k, edge, a - 0.961, h)
          edge = a + 0.961
        }
        if (j === 1 || j === 4) pipe(k, a + 1.649)
      }
      // Some rainwater heads disappear behind the string course.
      for (const u of [22.573, 27.823, 33.902]) {
        const x = l + u
        k.at(x, 0, 0.064, 0, () => pipe(k, 0))
        for (const y of [1.919, 4.01, 6.853]) {
          bar(k, x, y, 0.314, 0.199, 0.088, 0.187, iron)
          bar(k, x, y, 0.182, 0.371, 0.069, 0.165, iron)
        }
      }
      for (const u of [22.573, 25.883, 29.226, 33.902]) {
        const x = l + u
        k.cyl(x, 8.91, 0.196, 0.066, 0.066, 1.067, iron, 7)
        bar(k, x, 9.224, 0.314, 0.199, 0.088, 0.187, iron)
        bar(k, x, 9.224, 0.182, 0.371, 0.069, 0.165, iron)

        bar(k, x, 9.493, 0.25, 0.239, 0.262, 0.198, iron)
        bar(k, x, 9.627, 0.293, 0.375, 0.072, 0.216, iron)
      }
      cornerRail(k, edge, w / 2 - 0.562, h)
      bar(k, w / 2 - 0.201, h - 0.547, 0.226, 0.737, 1.134, 0.267, light)
      bar(k, w / 2 - 0.211, h, 0.268, 0.786, 0.151, 0.342, ashlar)
      bar(k, w / 2 - 2.376, h - 1.632, 0.107, 4.741, 0.049, 0.116, aged)
      panel(k, l + 33.634, 0.467, 0.086, 0.454, 0.491, '#373128')
      const sign = w / 2 - 1.758
      bar(k, sign, 1.069, 0.144, 1.385, 0.201, 0.147, '#42392f')
      k.sign(sign, 1.069, 0.15, 1.339, 0.181, 'TENNIS COURT ROAD', '#42392f', '#f3e8d5')
      trophy(k, w / 2, -1)
    } else if (w > 25) {
      // Door positions follow the three measured collinear vertices.
      const doors = [1.489, 10.938, 22.085]
      for (const u of doors) staircase(k, l + u, h, true)
      const rooms = [4.673, 7.883, 14.788, 18.396, 25.784]
      for (const u of rooms) opening(k, l + u, h, true)
      let edge = l
      for (const u of [...doors, ...rooms].sort((a, b) => a - b)) {
        const r = doors.includes(u) ? 1.548 : 0.972
        balusters(k, edge, l + u - r, h)
        edge = l + u + r
      }
      balusters(k, edge, w / 2, h)
      for (const u of [6.194, 16.574, 27.492]) pipe(k, l + u)
    } else if (z > 160) {
      // Viewed from the service lane, the south end is blind below a
      // three-light projecting bay, with a stack rising beside it.
      k.box(0.526, 5.761, 0.071, 1.199, 11.579, 0.271, ashlar)
      for (const y of [4.375, 8.394, 10.763]) k.box(0.526, y, 0.137, 1.432, 0.165, 0.366, light)
      k.at(-2.051, 0, 0, 0, () => {
        k.box(0, 6.147, 0.273, 2.642, 3.791, 0.748, ashlar)
        k.at(0, 0, 0.649, 0, () => middle(k, 0, 3))
        for (const s of [-1, 1]) {
          k.at(s * 1.349, 0, 0.366, s * 0.821, () => {
            k.box(0, 6.333, 0.094, 0.719, 2.586, 0.174, light)
            panel(k, 0, 6.325, 0.195, 0.538, 2.387, 'leaded:#4e5559')
            k.box(0, 6.753, 0.208, 0.622, 0.109, 0.066, light)
          })
        }
        k.box(0, 4.377, 0.321, 2.897, 0.292, 0.963, light)
        k.box(0, 4.148, 0.197, 2.412, 0.212, 0.682, ashlar)
        k.box(0, 8.376, 0.324, 2.958, 0.253, 0.972, light)
      })
      balusters(k, l, -0.142, h)
      balusters(k, 1.201, w / 2, h)
      stacks(k, 0.529, -0.526, h, 3.983)
      for (const u of [-3.928, 3.346]) pipe(k, u)
    } else {
      trophy(k, l, 1)
      // The lower pair is nearer the corner than the canted oriel.
      // One further single light separates it from the drain.
      streetLower(k, l + 1.606)
      streetLower(k, l + 3.822, true)
      const bay = l + 2.603,
        room = l + 6.475
      streetBay(k, bay, h)
      casements(k, bay, 0.768, 4.952, 7.782, 1.365, 6.746, 2)
      for (const s of [-1, 1]) {
        k.at(bay + 1.021 * s, 0, 0.308, s * 0.826, () => {
          panel(k, 0, 6.361, 0.149, 0.567, 2.813, 'glass:#656862')
          for (const y of [5.89, 6.772]) panel(k, 0, y, 0.174, 0.57, 0.113, light)
          panel(k, 0, 6.361, 0.169, 0.023, 2.801, iron)
        })
      }
      streetRoom(k, room, h, 0)
      gable(k, bay, h, 3)
      gable(k, room, h, 4)
      bar(k, l + 0.235, h - 0.547, 0.223, 0.674, 1.129, 0.244, light)
      bar(k, l + 0.238, h, 0.262, 0.694, 0.156, 0.307, ashlar)
      cornerRail(k, l + 0.572, bay - 0.961, h)
      cornerRail(k, bay + 0.961, room - 0.961, h)
      cornerRail(k, room + 0.961, w / 2, h)
      pipe(k, l + 4.939)
    }
    return true
  },
  extra(k, _, h) {
    k.at(219.525, 0, 151.79, Math.atan2(0.898, -0.44), () => {
      k.at(-0.085, 0, -4.295, 0, () => hip(k, 36.948, 8.799, h, 3.698, tile))
      stacks(k, -7.016, -2.584, h, 4.612)
      streetStack(k, 2.998, h, h + 5.184)
      streetStack(k, 13.671, h, h + 5.543)
      for (const x of [-12.814, -1.436]) stacks(k, x, -6.721, h, 4.237)
    })
  },
} satisfies BuildingDetail
