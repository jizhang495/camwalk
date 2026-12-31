import type { Feature, Vec2 } from '../../../geo'
import { length, yawOf } from '../../roadPlan'
import { panel } from '../../wallPanel'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { gardenWall, glazed, houseDoor, pave, pitched, sheet } from '../placeParts'
import { thicket } from '../ruralParts'
import plan, { clinic, court, farm, gate, house, houseYaw, office } from './plans/marisLane'

function forecourt(k: Kit) {
  pave(
    k,
    [
      office(-0.27, 0),
      office(42.64, 0),
      office(42.64, 7.21),
      office(26.88, 9.34),
      office(16.17, 11.66),
      office(5.48, 16.62),
      office(-3.3, 4),
    ],
    -0.026,
    'flags:#aea6a1'
  )
  for (let i = 0; i < 5; i++) {
    const x = 2.78 + 2.42 * i
    pave(
      k,
      [office(x, 0.48), office(x + 0.128, 0.48), office(x + 0.128, 5.47), office(x, 5.47)],
      -0.014,
      'marking:#d8d4c4'
    )
  }
  pave(
    k,
    [office(13.51, 5.37), office(16.07, 7.91), office(10.92, 13.97), office(8.13, 11.38)],
    -0.012,
    'flags:#d2ccc4'
  )
}

// Street edge visible in the 2010 appraisal. Stop inside the Maris Lane
// footway and keep the cross-braced gate shut, as in the photograph.
function garden(k: Kit) {
  const brick = 'brick:#935849:#886d5b:0.7',
    gault = 'stock:#e2c8ac',
    wood = 'weatheredOak:#38312c'
  gardenWall(k, [house(-2.8, 3.29), house(11.17, 3.29)], 0.88, brick, brick, 0.31)
  thicket(k, plan.walls[0][1], 1.29, 2.96, { rough: 0.07, sprays: 13, size: 0.42 })
  gardenWall(k, plan.walls[2][1], 1.96, gault, gault, 0.36)
  pave(k, [house(11.24, 0), house(17.46, 0), house(17.46, 4.08), house(11.24, 4.08)], -0.028, 'asphalt:#c9bdb0')
  rigid(k, k.ground(...gate), () =>
    k.at(gate[0], 0, gate[1], houseYaw, () => {
      for (const x of [-2.48, 0, 2.48]) {
        k.box(x, 0.62, 0, 0.154, 1.56, 0.17, wood)
        k.box(x, 1.424, 0, 0.17, 0.06, 0.18, 'weatheredOak:#534438')
      }
      for (const x of [-1.24, 1.24]) {
        for (const h of [0.17, 0.55, 0.89, 1.28]) k.box(x, h, 0, 2.46, 0.082, 0.062, wood)
        for (const s of [-1, 1]) k.box(x, 0.73, s * 0.057, 2.53, 0.088, 0.05, wood, 0, 0, s * 0.398)
        for (const y of [0.18, 1.264]) k.box(x * 1.82, y, 0.089, 0.392, 0.069, 0.03, 'metal:#3d3937')
      }
    })
  )
}

// Church Farm Offices. A tall red-brick infill with a tiled mansard is
// recorded at the street edge in the 2010 appraisal. Its name there differs
// from the 2016 site plan. The lettings view is a guide to the court side.
function farmOffices(k: Kit, { points: p }: Feature) {
  const brick = 'brick:#bd8871:#ae907d:0.53',
    tile = 'plainClay:#594d4a',
    trim = 'metal:#625e59',
    paint = '#e0dfd8',
    w = length(p[1], p[2]),
    d = 3.02,
    eave = 4.14,
    knee = 6.13,
    ridge = 7.88
  k.at(p[1][0], 0, p[1][1], yawOf(p[1], p[2]), () => {
    // The side porch opens into a shallow recess in the end wall.
    k.box((w + 2.07) / 2, 1.945, -d, w - 2.07, 4.39, 2 * d, brick)
    k.box(1.035, 1.945, -d - 1.418, 2.07, 4.39, 2 * d - 2.836, brick)
    k.box(1.035, 3.619, -1.418, 2.07, 1.042, 2.836, brick)
    k.box(1.035, 3.074, -1.418, 1.991, 0.05, 2.789, 'render:#ede9df')
    k.box(0.27, 1.461, -0.453, 0.54, 3.274, 0.906, brick)
    k.box(0.25, 0.467, -1.871, 0.5, 1.242, 1.93, brick)
    k.box(0.219, 1.133, -1.871, 0.59, 0.092, 1.93, 'plainClay:#bc876c')
    k.box(1.225, 0.246, -1.997, 1.562, 0.946, 1.682, 'plainClay:#995c42')
    k.box(1.22, 1.875, -2.77, 1.23, 2.31, 0.137, paint)
    panel(k, 1.22, 1.85, -2.68, 1.06, 2.16, 'enamel:#3f3d39')
    panel(k, 1.22, 2.072, -2.65, 0.86, 1.485, 'glass:#4e595b')
    k.rod(1.98, 1.004, -0.119, 1.98, 1.58, -1.31, 0.032, 'metal:#c5c3bb', 8)
    for (const z of [0.32, 1.16]) k.box(2.024, 0.902 + z * 0.483, -z, 0.123, 0.042, 0.04, trim)
    for (let j = 0; j < 4; j++)
      k.box(1.326, 0.093 * j - 0.035, -0.157 - 0.301 * j, 1.49, 0.382 + j * 0.182, 0.303, 'plainClay:#995c42')
    for (const s of [-1, 1]) {
      const end = s > 0 ? w : 0,
        lip = s > 0 ? 0 : -2 * d
      k.at(end, 0, -d, (s * Math.PI) / 2, () => {
        sheet(
          k,
          [
            [-d, eave, 0],
            [d, eave, 0],
            [2.63, knee, 0],
            [0, ridge, 0],
            [-2.63, knee, 0],
          ],
          brick
        )
        if (s < 0) {
          glazed(k, 0, 4.348, 1.85, 1.596, { frame: paint, sill: paint, transom: 0.5 })
          k.cyl(0, 6.812, 0.046, 0.259, 0.259, 0.089, brick, 12, Math.PI / 2)
          k.cyl(0, 6.812, 0.099, 0.184, 0.184, 0.064, 'glass:#7f8586', 12, Math.PI / 2)
          k.box(0, 7.241, 0.029, 0.51, 0.176, 0.071, 'honedStone:#b39d86')
        }
      })
      const a = s > 0 ? -0.063 : w + 0.063,
        b = w - a,
        z = s > 0 ? -0.38 : -2 * d + 0.38
      sheet(
        k,
        [
          [a, eave - 0.047, lip + s * 0.056],
          [b, eave - 0.047, lip + s * 0.056],
          [b, knee, z],
          [a, knee, z],
        ],
        tile
      )
      sheet(
        k,
        [
          [a, knee, z],
          [b, knee, z],
          [b, ridge, -d],
          [a, ridge, -d],
        ],
        tile
      )
      k.box(w / 2, eave - 0.032, lip + s * 0.089, w + 0.29, 0.113, 0.098, trim)
      k.at(s > 0 ? 0 : w, 0, lip, s > 0 ? 0 : Math.PI, () => {
        for (const x of [3.13, 7.53, 11.52, 15.51, 19.5, 23.51, 27.2]) {
          glazed(k, x, 1.715, 0.847, 1.309, { lights: 1, frame: paint, sill: paint, transom: 0.51 })
          k.box(x, 3.114, 0.028, 1.107, 0.175, 0.084, brick)
          k.box(x, 5.084, -0.158, 1.04, 1.891, 0.491, trim)
          k.at(x, 0, 0.103, 0, () =>
            glazed(k, 0, 4.249, 0.897, 1.686, { lights: 1, frame: paint, transom: 0.51, sill: paint })
          )
          k.box(x, 6.039, -0.157, 1.131, 0.129, 0.61, 'metal:#88847d')
        }
        for (const x of [0.14, w - 2.11]) {
          k.cyl(x, 2.012, 0.105, 0.059, 0.059, 4.21, trim, 8)
          for (const y of [0.35, 1.79, 3.67]) k.box(x, y, 0.085, 0.138, 0.052, 0.177, trim)
        }
      })
    }
    k.rod(-0.1, ridge, -d, w + 0.1, ridge, -d, 0.089, tile, 7)
  })
}

// The single-storey ranges follow the bend of Maris Lane. Separating the
// short runs preserves their two ridge directions and the farm's low profile.
function stockRange(k: Kit, a: Vec2, b: Vec2, depth: number, annex = false) {
  const w = length(a, b),
    brick = 'stock:#e1cba3:#ac967d:0.71',
    eaves = annex ? 2.71 : 2.82,
    ridge = annex ? 4.67 : 4.89,
    frame = '#e9e6db'
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    k.box(w / 2, (eaves - 0.32) / 2, -depth / 2, w, eaves + 0.32, depth, brick)
    k.at(w / 2, 0, -depth / 2, 0, () =>
      pitched(k, {
        w: w / 2,
        d: depth / 2,
        eaves,
        ridge,
        wall: brick,
        finish: annex ? 'agedClay:#93624b' : 'slate:#686c73',
        trim: 'metal:#56544f',
        over: 0.202,
        verge: 0.13,
      })
    )
    const n = Math.round(w / 3.48)
    for (const s of [-1, 1])
      k.at(w / 2, 0, s > 0 ? 0 : -depth, s > 0 ? 0 : Math.PI, () => {
        if (annex && s < 0) return
        for (let i = 0; i < n; i++) {
          const x = w * ((i + 0.5) / n - 0.5)
          if (i === 1 && s < 0) houseDoor(k, x, 0.147, '#465552', frame)
          else
            glazed(k, x, 1.026, annex ? 0.92 : 1.46, 1.187, {
              frame,
              lights: annex ? 2 : 3,
              transom: 0.69,
              sill: 'stone:#ad9e86',
            })
        }
        k.cyl(-w / 2 + 0.37, 1.297, 0.105, 0.054, 0.054, 2.75, 'metal:#444441', 8)
      })
    if (!annex)
      k.at(w, 0, -depth / 2, Math.PI / 2, () => {
        for (const x of [-1.55, 1.55]) glazed(k, x, 0.973, 1.395, 1.266, { frame, lights: 3, transom: 0.705 })
      })
  })
}

// The 2016 trench plan and the property's 2026 letting gallery put Hudson
// House here, despite a conflicting map name. Leave the pediment unlettered.
const buff = 'stock:#e2cbaa:#a79581:0.42',
  pale = '#eeeae0',
  shade = 'metal:#546267',
  chalk = 'honedStone:#dbd6c9',
  cover = 'slate:#727780'

function portico(k: Kit) {
  // The low link turns diagonally between the two ranges. Its columns
  // are set on high square brick bases, below a clock in the gable.
  k.at(26.37, 0, -3.64, 0.824, () => {
    k.box(0, 1.689, -1.735, 4.95, 3.782, 0.786, buff)
    k.box(0, 3.237, -0.671, 4.95, 0.686, 1.342, buff)
    k.box(0, 0.109, -0.671, 4.95, 0.361, 1.342, 'flags:#c6bba9')
    k.box(0, 1.569, -1.325, 2.252, 2.679, 0.048, 'render:#a99f89')
    // The corner of the long range returns inside the diagonal entrance.
    // Keep its projecting stone band behind the plastered lobby reveal.
    k.box(-0.473, 1.569, -0.907, 1.262, 2.679, 0.073, 'render:#d9d4c7', 0, 0.747)
    k.box(0.426, 1.557, -1.285, 0.81, 2.508, 0.059, '#575653')
    k.box(0, 0.151, 0.918, 3.82, 0.286, 2.128, 'flags:#c6bba9')
    for (const y of [0.329, 2.474, 2.884]) k.box(0, y, 0.043, 1.997, 0.087, 0.107, pale)
    k.box(0, 1.597, 0.043, 0.105, 2.66, 0.107, pale)
    for (const s of [-1, 1]) {
      k.box(s * 1.693, 1.381, -0.671, 1.561, 3.066, 1.342, buff)
      k.box(s * 0.953, 1.597, 0.043, 0.092, 2.66, 0.107, pale)
      panel(k, s * 0.478, 1.595, 0.024, 0.873, 2.58, 'plateGlass:#8da4a0')
      k.box(s * 0.112, 1.421, 0.122, 0.044, 0.372, 0.042, 'metal:#cbccc8')
      for (const y of [1.24, 1.602]) k.box(s * 0.088, y, 0.1, 0.084, 0.035, 0.102, shade)
      k.box(s * 1.858, 1.071, 0.021, 1.234, 0.128, 0.143, chalk)
      const x = s * 1.329
      k.box(x, 0.661, 1.653, 0.621, 0.878, 0.621, buff)
      k.box(x, 1.112, 1.653, 0.653, 0.105, 0.653, chalk)
      k.cyl(x, 2.29, 1.653, 0.159, 0.17, 2.318, pale, 8)
      for (const y of [1.235, 3.344]) k.box(x, y, 1.653, 0.382, 0.151, 0.382, pale)
    }
    k.box(0, 3.534, 0.506, 3.683, 0.195, 3.015, pale)
    k.cyl(0, 3.406, 1.187, 0.173, 0.158, 0.064, 'enamel:#ebe6cd', 10)
    k.at(0, 0, 0.487, Math.PI / 2, () =>
      pitched(k, {
        w: 1.47,
        d: 1.753,
        eaves: 3.635,
        ridge: 4.776,
        over: 0.14,
        verge: 0.107,
        trim: pale,
        wall: 'render:#e9e6de',
        finish: cover,
      })
    )
    k.cyl(0, 3.992, 1.989, 0.287, 0.287, 0.089, 'metal:#41484a', 20, Math.PI / 2)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      k.box(0.239 * Math.sin(a), 3.992 + 0.239 * Math.cos(a), 2.041, 0.013, 0.044, 0.021, pale, 0, 0, -a)
    }
    k.rod(-0.151, 4.057, 2.051, 0, 3.992, 2.051, 0.014, pale, 5)
    k.rod(0, 3.992, 2.051, 0.126, 4.136, 2.051, 0.01, pale, 5)
    panel(k, 1.237, 1.884, 0.025, 0.301, 0.224, 'enamel:#a9acae')
    k.box(1.166, 1.522, 0.048, 0.158, 0.25, 0.059, shade)
  })
}

function hudson(k: Kit, { points: p }: Feature) {
  const w = length(p[0], p[1]),
    d = length(p[0], p[3]),
    eaves = 6.34
  k.at(p[0][0], 0, p[0][1], yawOf(p[0], p[1]), () => {
    k.box(w / 2, 3.05, -(d + 3.27) / 2, w, eaves + 0.24, d - 3.27, buff)
    k.box(w / 2, 4.563, -1.635, w, 3.554, 3.27, buff)
    k.box(w / 2, 0.412, -1.635, w, 1.304, 3.27, buff)
    for (const x of [0.12, w - 0.12]) k.box(x, 1.937, -1.634, 0.24, 1.76, 3.27, buff)
    k.at(w / 2, 0, -d / 2, 0, () =>
      pitched(k, {
        w: w / 2,
        d: d / 2,
        eaves,
        ridge: 8.68,
        hips: [5.89, 5.89],
        wall: buff,
        finish: cover,
        trim: pale,
        over: 0.275,
      })
    )
    // Open the bottoms of the seven east bays onto the desks, screens and
    // blue chairs seen in the letting gallery. There is no public interior.
    k.box(w / 2, 0.596, -1.64, w - 0.381, 0.079, 3.16, '#838682')
    k.box(w / 2, 1.698, -3.22, w - 0.332, 2.155, 0.075, 'render:#e7e3dc')
    let l = 0.22
    for (const x of [2.97, 6.34, 9.7, 13.06, 16.42, 19.78, 22.9]) {
      const r = x - 0.606
      k.box((l + r) / 2, 1.93, -0.112, r - l, 1.736, 0.224, buff)
      l = x + 0.606
      k.box(x, 1.338, -1.204, 2.08, 0.064, 0.782, '#ded8c7')
      k.box(x, 1.587, -1.121, 1.518, 0.448, 0.09, '#2b3032')
      k.box(x + 0.465, 1.32, -1.983, 0.56, 0.559, 0.182, '#2f7182')
      panel(k, x, 1.931, -0.149, 1.211, 1.755, 'plateGlass:#bccfd3')
      for (const s of [-1, 1]) k.box(x + s * 0.572, 1.931, -0.076, 0.074, 1.726, 0.127, shade)
      for (const y of [1.133, 1.931, 2.742]) k.box(x, y, -0.076, 1.171, 0.065, 0.127, shade)
      glazed(k, x, 4.797, 1.166, 1.113, { frame: shade, glass: 'glass:#687f8b', lights: 1, sill: chalk })
    }
    k.box((l + w - 0.22) / 2, 1.93, -0.113, w - 0.22 - l, 1.736, 0.226, buff)
    k.box(w / 2, 1.069, 0.021, w + 0.073, 0.129, 0.151, chalk)
    k.box(w / 2, 6.167, 0.01, w + 0.112, 0.122, 0.229, pale)
    k.at(w, 0, -d / 2, Math.PI / 2, () => k.box(0, 1.069, 0.021, d, 0.128, 0.14, chalk))
    k.at(w / 2, 0, -d, Math.PI, () => {
      for (let i = -3; i <= 3; i++)
        for (const y of [1.12, 4.55])
          glazed(k, i * 3.32, y, 1.21, 1.414, { lights: 1, frame: shade, sill: chalk, transom: 0.53 })
    })
    k.at(0, 0, -d / 2, -Math.PI / 2, () => {
      for (const x of [-3.28, 0, 3.28])
        for (const y of [1.12, 4.55])
          glazed(k, x, y, 1.19, 1.414, { lights: 1, frame: shade, sill: chalk, transom: 0.53 })
      k.box(0, 1.069, 0.021, d, 0.128, 0.14, chalk)
    })
    for (const x of [0.518, 8.351, 17.628]) {
      k.cyl(x, 3.796, 0.089, 0.067, 0.067, 4.926, pale, 8)
      k.rod(x, 1.334, 0.089, x, 1.183, 0.197, 0.067, pale, 8)
      k.cyl(x, 0.476, 0.197, 0.067, 0.067, 1.435, pale, 8)
    }
    k.box(22.79, 3.256, 0.086, 0.358, 0.096, 0.182, shade)
    k.box(24.83, 3.736, 0.088, 0.215, 0.267, 0.172, 'metal:#6f757c')
    portico(k)
  })
}

// Keep the single-storey link separate from the longer seven-metre roof.
// Both slopes are visible in the EA survey behind the entrance pediment.
function wingate(k: Kit, { points: p }: Feature) {
  k.at(p[3][0], 0, p[3][1], yawOf(p[3], p[4]), () => {
    k.box(21.54, 2.683, -4.33, 25.74, 5.806, 8.66, buff)
    k.at(21.54, 0, -4.33, 0, () =>
      pitched(k, {
        w: 12.87,
        d: 4.33,
        eaves: 5.586,
        ridge: 7.86,
        finish: cover,
        wall: buff,
        trim: pale,
        over: 0.21,
      })
    )
    for (let i = 0; i < 7; i++)
      for (const y of [0.811, 3.69])
        glazed(k, 10.73 + i * 3.508, y, 1.418, 1.473, { frame: shade, sill: chalk, transom: 0.54 })
    // Stop the short hip at the angled return, clear of both glazed doors.
    k.box(5.28, 1.677, -2.731, 8.02, 3.88, 5.462, buff)
    k.at(5.28, 0, -2.731, 0, () =>
      pitched(k, {
        w: 4.01,
        d: 2.731,
        eaves: 3.617,
        ridge: 4.976,
        hips: [2.71, 0],
        finish: cover,
        wall: buff,
        trim: pale,
        over: 0.14,
      })
    )
    k.box(5.28, 1.216, 0.02, 8.026, 0.128, 0.134, chalk)
    k.at(1.262, 0, -2.731, -Math.PI / 2, () => k.box(0, 1.216, 0, 5.462, 0.128, 0.134, chalk))
    k.at(34.41, 0, -4.33, Math.PI / 2, () => {
      for (const x of [-1.951, 1.951])
        for (const y of [0.873, 3.666])
          glazed(k, x, y, 1.668, 1.473, { frame: shade, sill: chalk, transom: 0.53 })
    })
  })
}

export default {
  homes: {
    w150901465: farmOffices,
    w150901466: hudson,
    w150901471: wingate,
    w150901468(k, { points: p }) {
      stockRange(k, p[5], p[0], 6.62)
      stockRange(k, p[0], p[1], 6.62)
    },
    w150901469(k, { points: p }) {
      stockRange(k, p[1], p[2], 4.98, true)
    },
  },
  *paint(k) {
    garden(k)
    yield
    forecourt(k)
    yield
    // The clinic has a paved forecourt up to the edge of w698505973.
    pave(
      k,
      [clinic(-9.08, -6.92), clinic(11.6, -0.82), clinic(11.6, 2.78), clinic(-9.08, 1.17)],
      -0.026,
      'flags:#d1c6b4'
    )
    yield
    pave(
      k,
      [farm(-5.07, -3.79), farm(0.45, -4.83), farm(28.55, -1.42), farm(28.6, 6.28), farm(-7.01, 6.11)],
      -0.026,
      'asphalt:#b9afa4'
    )
    yield
    // Continue the tarmac behind the roadside farm range. The service
    // ribbons and kerbs stay in their mapped positions above these joints.
    pave(
      k,
      [
        court(-8.81, -2.67),
        court(-0.64, -12.72),
        court(29.98, -4.97),
        court(34.28, 6.01),
        court(20.63, 7.57),
        court(9.96, 7.41),
        court(-3.88, 6.31),
      ],
      -0.033,
      'asphalt:#aeaaa8'
    )
    pave(
      k,
      [court(0, -0.14), court(29.17, -5.81), court(30.64, -1.95), court(25.16, 0.439), court(0.02, 0.661)],
      -0.016,
      'flags:#adaba8'
    )
    yield
  },
} satisfies Place
