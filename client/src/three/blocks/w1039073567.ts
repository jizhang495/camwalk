import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bistro, counter, lining } from './displayJoinery'
import { foldedPane } from './collegeGlazing'
import { hsbcHall, postalHall, santanderHall, wendys } from './andrewHouseRooms'
import type { BuildingDetail } from './types'

// St Andrew’s House, 56–64 St Andrew’s Street. 18 windows above nine
// shop bays, then the splayed corner on Emmanuel Street. The slab and
// the window rhythm belong to the whole building, independent of tenants.
// https://m.search-prop.com/part-second-floor-st-andrews-house-59-st-andrews-street-cambridge
// https://www.geograph.org.uk/photo/7414775
// https://www.geograph.org.uk/photo/3854591
// https://www.geograph.org.uk/photo/6499372
// https://www.geograph.org.uk/photo/6815499
// https://www.geograph.org.uk/photo/4243229
// https://www.postoffice.co.uk/branch-finder/0081132/Cambridge
// https://uklocations.wendys.com/cambridge/56-saint-andrews-st
// Street photographs guide doors and glazing. Interior displays, canopy
// depth and vertical dimensions are estimates based on the bay width.
const white = '#f3f1e9'
const frame = 'metal:#e1e0d5'
const dark = '#29272b'
const rail = 'metal:#474548'
const steel = 'metal:#b1b2ad'
const cream = 'portland:#d5c8af'
const brick = 'stock:#ffdfbd:#c6ae91:0.56'
const footing = 'stone:#665a51'
const red = '#d41721'
const light = '!#fff5db'
const sans = { font: 'Arial', weight: 600, height: 0.875 }
const tau = Math.PI * 2

function opening(
  k: Kit,
  x: number,
  bottom: number,
  width: number,
  height: number,
  rise: number,
  index: number
) {
  const middle = bottom + height / 2
  const high = bottom + height
  const grey = index % 3 === 1 ? 'glass:#6c7072' : index % 3 === 2 ? 'glass:#5a6364' : 'glass:#424d54'
  const bars = rise ? 'metal:#b6b09f' : frame
  const spring = high - 0.021
  const glassZ = 0.201
  k.box(x, middle, 0.097, width + 0.187, height + 0.09, 0.116, 'stock:#77594d')
  k.box(x, middle, 0.144, width + 0.057, height, 0.057, rise ? 'metal:#72695c' : frame)
  if (rise) {
    // Three pale, vertically screened openings over No. 59 and the Post Office
    // in April 2021. Keep the darker transom and the clear lights to the right.
    const sill = bottom + 0.036
    const span = width - 0.084
    if (index >= 10 && index <= 12) {
      const top = high - 0.21
      const tint = index === 11 ? 'glass:#e1eee6' : 'glass:#fff5d4'
      foldedPane(k, x - span / 2, (sill + top) / 2, glassZ, span, top - sill, tint)
      panel(k, x, (top + spring) / 2, glassZ, span, spring - top, grey)
    } else panel(k, x, (sill + spring) / 2, glassZ, span, spring - sill, grey)
  } else k.box(x, middle, 0.18, width - 0.084, height - 0.073, 0.041, grey)
  const jamb = width / 2 + 0.046
  const archAt = (u: number) => high + rise * (1 - u * u)
  const extension = archAt(width / 6 / jamb) - high
  for (const s of [-1, 1]) {
    k.box(x + (s * width) / 6, middle + extension / 2, 0.217, 0.025, height + extension, 0.039, bars)
    k.box(x + s * jamb, middle, 0.173, 0.053, height, 0.189, rise ? cream : brick)
  }
  k.box(x, middle - 0.037, 0.232, width, 0.052, 0.064, bars)
  k.box(x, bottom - 0.033, 0.213, width + 0.204, 0.064, 0.261, rise ? cream : 'metal:#7a7370')
  if (!rise) return
  // The narrow stone head springs from the jambs, just outside the glass.
  for (let i = 0; i < 8; i++) {
    const a = (i - 4) / 4,
      b = a + 0.25
    const x1 = x + a * jamb,
      x2 = x + b * jamb,
      y1 = archAt(a),
      y2 = archAt(b)
    k.tri([x1, spring, glassZ], [x2, spring, glassZ], [x2, y2, glassZ], grey)
    k.tri([x1, spring, glassZ], [x2, y2, glassZ], [x1, y1, glassZ], grey)
    k.box(
      (x1 + x2) / 2,
      (y1 + y2) / 2 + 0.022,
      0.208,
      Math.hypot(x2 - x1, y2 - y1) + 0.005,
      0.056,
      0.142,
      cream,
      0,
      0,
      Math.atan2(y2 - y1, x2 - x1)
    )
  }
  // The white guards have a pair of crossed bars between each upright.
  const guard = 'enamel:#ecebe2'
  const top = bottom + (width > 2 ? 0.863 : 0.667)
  const step = (width + 0.11) / 6
  for (const y of [bottom + 0.042, top]) k.box(x, y, 0.338, width + 0.147, 0.029, 0.046, guard)
  for (let j = -3; j <= 3; j++) {
    const u = x + j * step
    k.rod(u, bottom, 0.342, u, top, 0.342, 0.012, guard, 5)
    if (j === 3) break
    for (const s of [-1, 1]) {
      const mid = u + step / 2
      k.rod(mid - s * step * 0.39, bottom + 0.046, 0.338, mid + s * step * 0.39, top, 0.338, 0.012, guard, 5)
    }
  }
}

function house(k: Kit, w: number, h: number, corner: boolean) {
  const n = corner ? 1 : 18
  const pitch = w / n
  const lip = corner ? 0.53 : 0.36
  k.box(0, (h + 4.571) / 2, 0.026, w, h - 4.571, 0.097, brick)
  k.box(0, h - 0.33, 0.091, w, 0.61, 0.211, cream)
  // Canopy over the pavement. Narrow nosing over a continuous soffit,
  // separately framed from the shopfronts below.
  k.box(0, 4.409, 0.746, w + lip, 0.173, 1.584, 'stone:#bbafa0')
  k.box(0, 4.523, 0.767, w + lip, 0.085, 1.668, rail)
  k.box(0, 4.447, 1.546, w + lip, 0.096, 0.078, 'metal:#64594f')
  for (let j = 0; j < (corner ? 3 : 9); j++) {
    const x = w * ((j + 0.5) / (corner ? 3 : 9) - 0.5)
    k.cyl(x, 4.309, 1.196, 0.153, 0.153, 0.032, rail, 10)
    k.cyl(x, 4.286, 1.196, 0.125, 0.125, 0.019, light, 10)
  }
  k.box(0, h + 0.012, 0.516, w + lip, 0.102, 1.177, cream)
  k.box(0, h + 0.083, 1.069, w + lip, 0.104, 0.159, 'metal:#737069')
  const teeth = corner ? 10 : 54
  for (let i = 0; i < teeth; i++)
    k.box(w * ((i + 0.5) / teeth - 0.5), h - 0.116, 0.522, 0.228, 0.223, 0.982, cream)
  k.box(0, h + 1.179, -0.128, w, 2.682, 0.131, 'slate:#8d8d78', -0.413)
  for (let i = 0; i < n; i++) {
    const x = pitch * (i - (n - 1) / 2)
    opening(k, x, 4.734, corner ? 2.97 : 1.274, 3.338, corner ? 0.137 : 0.082, i)
    opening(k, x, 9.089, corner ? 2.75 : 1.057, 2.221, 0, i + 2)
    const dormer = corner ? 2.844 : 1.379
    k.box(x, h + 0.857, 0.129, dormer + 0.15, 1.616, 0.64, 'slate:#77766c')
    k.box(x, h + 0.873, 0.464, dormer, 1.454, 0.069, frame)
    k.box(x, h + 0.868, 0.507, dormer - 0.184, 1.289, 0.035, 'glass:#626c72')
    for (let j = -1; j <= 1; j++) k.box(x + j * dormer * 0.222, h + 0.868, 0.538, 0.029, 1.304, 0.047, frame)
    k.box(x, h + 1.188, 0.544, dormer, 0.035, 0.059, frame)
    if (i % 2 === 0) k.cyl(x, h + 2.742, -0.608, 0.019, 0.019, 0.744, rail, 6)
  }
  k.box(0, h + 3.092, -0.608, w, 0.035, 0.035, rail)
  if (!corner) {
    // Wall-mounted street lights between windows 4/5 and 14/15.
    for (const x of [-5 * pitch, 5 * pitch]) {
      k.box(x, 9.825, 0.115, 0.163, 0.622, 0.124, rail)
      k.rod(x, 9.915, 0.153, x, 10.021, 1.527, 0.047, rail, 8)
      k.rod(x, 9.579, 0.153, x, 9.981, 1.109, 0.021, rail, 8)
      k.ball(x, 10.032, 1.705, 0.221, 0.073, 0.393, rail)
      k.ball(x, 9.992, 1.737, 0.173, 0.038, 0.329, light)
    }
    // Both oblique bank photographs put the alarm between lights 6 and 7.
    const alarm = -3 * pitch
    k.cyl(alarm, 6.843, 0.119, 0.146, 0.146, 0.103, rail, 12, Math.PI / 2)
    k.ball(alarm, 6.843, 0.166, 0.139, 0.139, 0.083, red)
    panel(k, alarm, 6.83, 0.25, 0.075, 0.079, '#42384b')
  }
}

function plinth(k: Kit, x: number, w: number) {
  k.box(x, 2.16, 0.113, w, 4.32, 0.289, cream)
  k.box(x, 0.291, 0.137, w, 0.548, 0.305, footing)
}

function bay(k: Kit, w: number, colour: string) {
  k.box(0, 3.551, 0.155, w - 0.401, 0.981, 0.183, colour)
  k.box(0, 3.016, 0.208, w - 0.366, 0.107, 0.201, dark)
  k.box(0, 4.103, 0.126, w, 0.156, 0.203, cream)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.244), 1.552, 0.187, 0.088, 3.037, 0.217, steel)
  k.box(0, 0.095, 0.153, w - 0.431, 0.159, 0.286, footing)
}

function doors(k: Kit, x: number, w: number, colour: string) {
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, 1.49, 0.218, 0.069, 2.974, 0.169, colour)
    k.box(x + s * w * 0.249, 0.171, 0.163, w * 0.495, 0.094, 0.096, colour)
    for (const y of [1.01, 1.094]) k.box(x + s * w * 0.251, y, 0.207, w * 0.487, 0.037, 0.014, white)
    k.rod(x + s * 0.138, 0.876, 0.257, x + s * 0.138, 1.524, 0.257, 0.019, steel)
    for (const y of [0.893, 1.502]) k.rod(x + s * 0.138, y, 0.146, x + s * 0.138, y, 0.257, 0.018, steel)
  }
  k.box(x, 1.186, 0.167, 0.043, 2.284, 0.101, colour)
  k.box(x, 2.298, 0.191, w, 0.111, 0.194, colour)
  k.box(x, 0.053, 0.223, w, 0.093, 0.409, steel)
}

function atm(k: Kit, x: number, trim: string) {
  k.box(x, 1.326, 0.179, 1.134, 2.608, 0.127, steel)
  k.box(x, 1.324, 0.239, 0.982, 1.077, 0.126, dark)
  k.box(x - 0.086, 1.451, 0.308, 0.533, 0.344, 0.024, '!#9db9c6')
  k.box(x + 0.313, 1.457, 0.315, 0.133, 0.061, 0.023, '!#81af79')
  k.box(x - 0.028, 1.004, 0.299, 0.453, 0.079, 0.086, steel)
  k.box(x - 0.083, 1.174, 0.342, 0.239, 0.107, 0.112, 'metal:#787875', -0.332)
  k.box(x, 2.357, 0.261, 0.63, 0.109, 0.021, trim)
  k.box(x, 2.176, 0.261, 0.484, 0.059, 0.021, white)
}

// The lower pavement is up to 46 cm below the foundation line along
// these bays. Continue the stall riser down behind the existing sill.
function stallRiser(k: Kit, w: number) {
  k.box(0, -0.277, 0.097, w, 0.612, 0.281, footing)
}

function hsbc(k: Kit, w: number, entrance: boolean) {
  stallRiser(k, w - 0.427)
  bay(k, w, white)
  // Full-width reflective doors beside the recessed pair of cash machines.
  k.box(0, 1.536, 0.139, w - 0.51, 2.893, 0.008, 'plateGlass:#838b84')
  if (entrance) {
    doors(k, 0, 2.222, steel)
    k.box(0, 2.305, 0.185, w - 0.51, 0.228, 0.074, 'metal:#a09176')
    k.box(0, 2.355, 0.224, 0.489, 0.069, 0.051, rail)
    k.box(0, 2.355, 0.252, 0.063, 0.029, 0.011, dark)
    for (const s of [-1, 1]) {
      const x = s * (w / 2 - 0.561)
      k.box(x, 1.048, 0.158, 0.571, 1.794, 0.052, red)
      k.box(x, 1.453, 0.188, 0.427, 0.533, 0.014, white)
      for (const y of [1.571, 1.472, 1.428, 1.384]) k.box(x, y, 0.198, 0.321, 0.016, 0.013, rail)
      k.box(s * 0.531, 1.236, 0.154, 0.231, 0.151, 0.012, white)
    }
  } else {
    // The pair of cash machines sit in a single pale surround. A fine
    // joint separates their individual brushed metal panels.
    k.box(-1.219, 1.353, 0.069, 2.47, 2.546, 0.095, '#bdcaca')
    for (const x of [-1.793, -0.642]) atm(k, x, red)
    k.box(0, 2.753, 0.213, w - 0.412, 0.369, 0.116, red)
    k.box(1.217, 2.753, 0.277, 2.47, 0.347, 0.014, '#24243c')
    k.sign(1.217, 2.753, 0.292, 1.88, 0.208, 'HSBC PREMIER', 'transparent', white, 0, sans)
    k.box(0.022, 1.348, 0.185, 0.106, 2.582, 0.179, steel)
    k.box(w / 2 - 0.368, 1.348, 0.191, 0.225, 2.582, 0.185, steel)
    for (const y of [0.942, 1.034]) k.box(1.219, y, 0.154, 2.255, 0.026, 0.019, white)
  }
  k.sign(-0.537, 3.568, 0.257, 1.881, 0.603, 'HSBC', 'transparent', dark, 0, { height: 0.952, weight: 500 })
  const c = 1.034,
    r = 0.368
  for (const s of [-1, 1]) {
    k.tri([c - r, 3.568 + s * r, 0.269], [c + r, 3.568 + s * r, 0.269], [c, 3.568, 0.269], red)
    k.tri([c + s * r, 3.568 - r, 0.269], [c + s * r, 3.568 + r, 0.269], [c + 2 * s * r, 3.568, 0.269], red)
  }
}
function projecting(k: Kit, x: number, colour: string, text: string) {
  k.box(x, 3.772, 0.719, 0.081, 0.099, 1.01, rail)
  k.box(x, 3.424, 1.048, 0.12, 0.63, 0.926, colour)
  for (const s of [-1, 1])
    k.sign(x + s * 0.065, 3.424, 1.048, 0.898, 0.357, text, 'transparent', white, (s * Math.PI) / 2, {
      ...sans,
      height: 0.678,
    })
}
// N Chadwick's 2014 view shows the paired oval badges, tricolour
// board, shallow awning and red seats between HSBC and the next bank.
// Keep the historical tenant. The dining room and oven are estimates.
function milano(k: Kit, w: number) {
  const green = '#376451',
    tomato = '#a53032',
    seat = '#b73836'
  stallRiser(k, w - 0.427)
  bay(k, w, white)
  k.box(0, 1.536, 0.139, w - 0.498, 2.893, 0.008, 'plateGlass:#acb7b1')
  doors(k, -1.244, 1.734, dark)
  const field = (w - 0.42) / 4
  for (const [s, colour] of [
    [-1, green],
    [1, tomato],
  ] as const) {
    const x = s * field * 1.5
    k.box(x, 3.551, 0.251, field, 0.957, 0.031, colour)
    k.ball(x, 3.551, 0.268, 0.413, 0.224, 0.025, white)
    k.cyl(x, 3.548, 0.302, 0.136, 0.136, 0.018, cream, 10, Math.PI / 2)
    for (let j = -1; j <= 1; j++)
      k.box(
        x + j * 0.065,
        3.548,
        0.317,
        0.036,
        0.163,
        0.014,
        j === 0 ? white : j > 0 ? tomato : green,
        0,
        0,
        -0.26
      )
  }
  k.sign(0, 3.704, 0.254, 2.209, 0.572, 'Milano', 'transparent', dark, 0, {
    font: 'Georgia,serif',
    height: 1,
    weight: 600,
  })
  k.sign(0, 3.257, 0.255, 2.172, 0.273, 'Café • Pizzeria', 'transparent', dark, 0, { height: 0.945 })
  const span = (w - 0.406) / 3
  for (const [i, colour] of [green, white, tomato].entries()) {
    const x = (i - 1) * span
    k.box(x, 2.844, 0.734, span, 0.07, 1.302, colour, 0.226)
    k.box(x, 2.631, 1.359, span, 0.179, 0.073, white)
  }
  k.sign(0, 2.629, 1.401, 2.347, 0.137, 'ITALIAN CAFÉ & PIZZERIA', 'transparent', tomato, 0, sans)
  projecting(k, -w / 2 + 0.065, green, 'Milano')

  k.at(0, 0.144, 0.124, 0, () => {
    lining(k, w - 0.45, 2.848, 7.818, 'plaster:#cda87e', 'honedStone:#79594b')
    for (const z of [-0.85, -2.76, -4.424]) {
      k.at(1.226, 0, z, 0, () => bistro(k, white, seat))
      k.rod(1.226, 2.848, z, 1.226, 2.063, z, 0.013, rail)
      k.cyl(1.226, 2.004, z, 0.089, 0.224, 0.168, tomato, 10)
      k.cyl(1.226, 1.922, z, 0.184, 0.184, 0.032, light, 10)
    }
    k.at(-1.346, 0, -3.421, Math.PI / 2, () => bistro(k, white, seat))
    for (const z of [-2.517, -4.139]) {
      k.box(-2.418, 1.597, z, 0.089, 1.021, 0.786, dark)
      k.box(-2.363, 1.597, z, 0.021, 0.885, 0.652, white)
      k.cyl(-2.346, 1.688, z, 0.229, 0.229, 0.02, z < -3 ? green : tomato, 10, 0, 0, Math.PI / 2)
    }
    // A stone oven behind the service hatch. The arch returns into the hearth.
    k.box(-0.934, 1.066, -7.214, 2.611, 2.132, 0.962, 'brick:#a66850')
    k.box(-0.934, 1.232, -6.717, 1.247, 0.472, 0.104, dark)
    k.cyl(-0.934, 1.382, -6.707, 0.636, 0.636, 0.087, dark, 16, Math.PI / 2)
    k.box(-0.934, 1.053, -6.657, 1.821, 0.092, 0.478, cream)
    for (const x of [-1.247, -0.981, -0.714]) k.box(x, 1.151, -6.675, 0.243, 0.083, 0.147, '!#e49741')
    k.at(0.36, 0, -5.833, 0, () => counter(k, 3.746, '#764931', cream))
    for (let i = 0; i < 3; i++) k.cyl(-0.536, 0.956 + i * 0.034, -5.813, 0.182, 0.16, 0.036, white, 10)
  })
}
// The 2023 shop has two suspended portrait panels. Leave their changing
// content dark and fit one in each side light of the existing entrance.
function bankDisplay(k: Kit, x: number, span: number) {
  k.box(x, 0.251, 0.188, span, 0.384, 0.198, white)
  panel(k, x, 0.251, 0.289, span - 0.151, 0.232, '#cacbc5')
  k.box(x, 0.443, 0.21, span, 0.055, 0.214, steel)
  for (const s of [-1, 1]) k.box(x + s * 0.229, 1.718, 0.168, 0.021, 2.527, 0.024, frame)
  k.box(x, 1.596, 0.172, 0.815, 1.322, 0.049, frame)
  panel(k, x, 1.596, 0.199, 0.732, 1.236, '#181929')
  panel(k, x, 1.718, 0.227, span, 2.496, 'plateGlass:#929ca2')
}

function santander(k: Kit, w: number, entrance: boolean) {
  bay(k, w, '#d20b15')
  k.sign(0.296, 3.534, 0.254, 3.508, 0.583, 'Santander', 'transparent', white, 0, {
    height: 0.931,
    weight: 400,
  })
  k.ball(-1.576, 3.444, 0.261, 0.296, 0.108, 0.038, white)
  for (let j = -1; j <= 1; j++)
    k.box(-1.581 + j * 0.091, 3.597, 0.285, 0.074, j === 0 ? 0.394 : 0.26, 0.025, white, 0, 0, 0.43)
  if (entrance) {
    const door = 0.104
    panel(k, door, 1.516, 0.146, 2.27, 2.908, 'plateGlass:#929ca2')
    doors(k, door, 2.25, steel)
    for (const s of [-1, 1]) {
      const span = w / 2 - 0.286 - 1.154 - s * door
      bankDisplay(k, door + s * (1.154 + span / 2), span)
    }
  } else {
    panel(k, 0, 1.718, 0.147, w - 0.519, 2.496, 'plateGlass:#929ca2')
    const machine = -1.548
    const grey = 'enamel:#586162'
    atm(k, machine, red)
    // A low grey enclosure wraps the cash machine beside the clear glass.
    // Keep the card slot, screen and keypad forward of the surround.
    const edge = w / 2 - 0.279
    k.box(0, 0.251, 0.229, 2 * edge, 0.384, 0.177, white)
    k.box(0, 0.443, 0.24, 2 * edge, 0.067, 0.209, steel)
    k.box(machine, 0.632, 0.239, 0.999, 0.31, 0.083, grey)
    k.box(machine, 1.927, 0.239, 0.999, 0.134, 0.083, grey)
    for (const [a, b] of [
      [-edge, machine - 0.499],
      [machine + 0.499, 0.806],
    ])
      k.box((a + b) / 2, 1.235, 0.209, b - a, 1.518, 0.143, grey)
    k.box(0.806, 1.235, 0.209, 0.053, 1.518, 0.147, rail)
    for (const x of [machine - 0.655, machine + 0.655, 0.806])
      k.box(x, 2.478, 0.184, 0.035, 0.968, 0.087, steel)
    projecting(k, -w / 2 + 0.051, red, 'Santander')
  }
}

// Chadwick's 2013 front elevation and both later obliques show matching
// No. 59 plaques on the piers. Neither plaque is the doorway centre.
function office(k: Kit, w: number) {
  const stone = 'honedStone:#505862'
  const bronze = 'metal:#655042'
  const black = 'enamel:#14141c'
  const gold = '#f5e7c1'
  const lettering = { ...sans, border: false, pixelsPerMetre: 550 }
  const half = 0.889
  const edge = w / 2 - 0.214
  // Recess the bronze pair between stone cheeks. The threshold and
  // centre of the entrance stay on the registered approach to bay six.
  k.box(0, 1.334, 0.037, 2 * half, 2.656, 0.064, 'glass:#322f31')
  k.box(0, 0.035, 0.196, 2 * half, 0.077, 0.386, 'honedStone:#847871')
  k.box(0, 2.718, 0.156, 2 * half, 0.145, 0.275, bronze)
  k.box(0, 3.553, 0.081, 2 * half, 1.529, 0.101, 'glass:#303339')
  k.box(0, 3.341, 0.155, 1.505, 0.727, 0.039, black)
  k.sign(0, 3.455, 0.181, 1.316, 0.236, 'ST ANDREW’S', 'transparent', gold, 0, lettering)
  k.sign(0, 3.222, 0.181, 0.787, 0.236, 'HOUSE', 'transparent', gold, 0, lettering)
  for (const s of [-1, 1]) {
    for (const u of [0.037, half - 0.041]) k.box(s * u, 1.361, 0.111, 0.074, 2.568, 0.091, bronze)
    for (const y of [0.222, 1.164, 2.568]) k.box((s * half) / 2, y, 0.109, half - 0.137, 0.098, 0.081, bronze)
    k.rod(s * 0.154, 0.979, 0.203, s * 0.154, 1.469, 0.203, 0.019, bronze)
    for (const y of [1.007, 1.442]) k.box(s * 0.154, y, 0.131, 0.055, 0.033, 0.147, bronze)
    const x = s * 1.453
    k.box((s * (edge + half)) / 2, 2.154, 0.134, edge - half, 4.337, 0.281, stone)
    k.box(s * (half + 0.046), 1.362, 0.232, 0.096, 2.731, 0.154, bronze)
    k.cyl(x, 2.198, 0.309, 0.292, 0.292, 0.071, black, 24, Math.PI / 2)
    k.sign(x, 2.274, 0.35, 0.268, 0.168, '59', 'transparent', white, 0, lettering)
    k.sign(x, 2.153, 0.35, 0.486, 0.075, 'ST ANDREW’S', 'transparent', white, 0, lettering)
    k.sign(x, 2.079, 0.35, 0.297, 0.075, 'STREET', 'transparent', white, 0, lettering)
    // Bronze intercom under each disc, with an offset call button.
    k.box(x, 1.312, 0.301, 0.565, 0.539, 0.059, '#352c2a')
    k.box(x, 1.315, 0.345, 0.319, 0.411, 0.046, 'metal:#a28361')
    for (let j = -2; j <= 2; j++) panel(k, x, 1.33 + 0.043 * j, 0.371, 0.193, 0.011, dark)
    k.cyl(x - s * 0.222, 1.453, 0.341, 0.032, 0.032, 0.037, steel, 8, Math.PI / 2)
    const side = s * (edge - 0.219)
    k.box(side, 1.876, 0.296, 0.293, 1.864, 0.056, black)
    k.sign(side, 1.876, 0.33, 1.686, 0.16, 'ST ANDREW’S HOUSE', 'transparent', white, 0, {
      ...lettering,
      vertical: true,
      tracking: 0.095,
    })
  }
}
function postOffice(k: Kit, w: number, entrance: boolean) {
  stallRiser(k, w - 0.427)
  // Arched displays and a separately framed doorway to the postal hall.
  const span = (w - 0.466) / 4
  bay(k, w, white)
  k.box(0, 3.209, 0.265, w - 0.823, 0.104, 0.063, red)
  if (entrance) {
    panel(k, -span, 1.508, 0.139, 2 * span - 0.032, 2.911, 'plateGlass:#778387')
    doors(k, -0.951, 1.727, frame)
    k.ball(0, 3.691, 0.258, 0.452, 0.291, 0.022, red)
    k.sign(0, 3.688, 0.287, 0.766, 0.216, 'POST OFFICE', 'transparent', white, 0, sans)
    projecting(k, -w / 2 + 0.067, red, 'POST OFFICE')
  } else
    k.sign(0, 3.649, 0.258, 2.288, 0.392, 'post office', 'transparent', '#716e64', 0, { ...sans, weight: 400 })
  // Counter, parcel stacks and service panels behind the white arched
  // lights. The clips and front pane sit forward of the displays.
  const x0 = entrance ? span : 0
  const run = (entrance ? 2 : 4) * span - 0.032
  k.box(x0, 0.514, -0.128, run, 0.846, 0.464, '#b9afa2')
  k.box(x0, 1.004, -0.138, run, 0.135, 0.598, '#b9afa2')
  k.box(x0, 1.052, 0.161, run, 0.057, 0.104, red)
  k.box(x0, 2.568, 0.122, run, 0.176, 0.044, red)
  k.box(x0, 1.844, 0.213, run, 2.255, 0.008, 'plateGlass:#778387')
  for (let j = entrance ? 2 : 0; j < 4; j++) {
    const x = (j - 1.5) * span
    const service = entrance ? 'Post & Parcels' : j === 0 ? 'Travel Money' : 'Banking'
    if (j === 0 || j === 2) {
      for (const side of [-1, 1])
        k.rod(x + side * 0.235, 2.112, 0.164, x + side * 0.235, 2.531, 0.164, 0.005, steel, 4)
      k.box(x, 1.731, 0.166, 0.596, 0.814, 0.022, white)
      k.box(x, 1.953, 0.181, 0.546, 0.316, 0.011, red)
      k.sign(x, 1.965, 0.192, 0.537, 0.125, service, 'transparent', white, 0, { ...sans, pixelsPerMetre: 450 })
      k.box(x, 1.651, 0.186, 0.539, 0.24, 0.016, '#2f5965')
      for (const y of [1.417, 1.459]) k.box(x - 0.061, y, 0.186, 0.383, 0.011, 0.012, rail)
    } else {
      // A bundle of mailing tubes and two different sizes of postal boxes.
      const tubes = !entrance && j === 1
      const count = entrance ? 3 : 2
      let base = 1.082
      for (let i = 0; i < count; i++) {
        const height = i ? 0.173 : 0.236
        const u = x + (tubes ? 0.156 : i === 1 ? 0.09 : -0.071)
        const y = base + height / 2
        const width = i === 0 ? 0.711 : 0.551 - i * 0.07
        k.box(u, y, 0.011, width, height, 0.362, i === 1 ? '#9e754f' : '#c49868')
        k.box(u + 0.078, y, 0.198, 0.073, height, 0.006, '#906436')
        k.box(u - 0.103, y, 0.198, 0.142, 0.084, 0.007, white)
        base += height
      }
      if (tubes) {
        for (const [i, h] of [0.493, 0.631, 0.554].entries()) {
          const u = x - 0.462 + 0.093 * i
          k.cyl(u, 1.082 + h / 2, 0.079, 0.044, 0.044, h, '#b98d62', 8)
          k.cyl(u, 1.082 + h, 0.079, 0.046, 0.046, 0.022, white, 8)
        }
      }
    }
    k.box(x - span / 2, 1.429, 0.238, 0.061, 2.904, 0.133, frame)
    k.box(x, 0.43, 0.214, span, 0.68, 0.135, '#bbb9ae')
    for (let i = 0; i < 8; i++) {
      const a = (i * tau) / 16,
        b = ((i + 1) * tau) / 16
      k.rod(
        x + (Math.cos(a) * span) / 2,
        2.34 + Math.sin(a) * 0.579,
        0.243,
        x + (Math.cos(b) * span) / 2,
        2.34 + Math.sin(b) * 0.579,
        0.243,
        0.045,
        frame,
        6
      )
    }
  }
}

function cornerShop(k: Kit, w: number, corner: boolean) {
  const span = corner ? 4.729 : w - 0.707
  for (const s of [-1, 1]) plinth(k, (s * (w + span)) / 4, (w - span) / 2)
  k.box(0, 4.016, 0.113, span, 0.608, 0.289, cream)
  stallRiser(k, span)
  k.box(0, 0.068, 0.193, span, 0.136, 0.524, footing)
  // Deep reveals connect the projected panes to the shared dining room.
  for (const s of [-1, 1]) k.box(s * (span / 2 - 0.018), 1.944, 0.231, 0.044, 3.579, 0.444, frame)
  k.box(0, 3.729, 0.233, span, 0.042, 0.459, frame)
  k.box(0, 1.943, 0.468, span, 3.562, 0.008, 'plateGlass:#767b7b')
  for (let i = -2; i <= 2; i++) k.box((i * span) / 4, 1.93, 0.396, 0.077, 3.664, 0.225, frame)
  k.box(0, 3.187, 0.417, span, 0.082, 0.149, white)
  if (corner) {
    wendys(k)
    for (const s of [-1, 1]) k.box(s * span * 0.375, 0.286, 0.426, span / 4, 0.48, 0.163, dark)
    k.at(0, 0, 0.292, 0, () => doors(k, 0, span * 0.5, frame))
    k.sign(0, 3.992, 0.322, 2.923, 0.52, 'Wendy’s', 'transparent', red, 0, { height: 1, weight: 800 })
  } else {
    k.box(0, 0.286, 0.426, span, 0.48, 0.163, dark)
    k.box(0, 1.096, 0.109, span, 0.098, 0.649, '#985534')
    for (let j = 0; j < 4; j++) {
      const x = ((j - 1.5) * span) / 4
      k.cyl(x, 0.157, -0.594, 0.172, 0.205, 0.042, rail, 8)
      k.cyl(x, 0.472, -0.594, 0.029, 0.029, 0.589, rail, 8)
      k.box(x, 0.797, -0.594, 0.457, 0.078, 0.41, '#982625')
      k.box(x, 0.978, -0.776, 0.455, 0.327, 0.072, '#982625')
      if (j === 1 || j === 3) {
        k.cyl(x, 1.248, 0.066, 0.071, 0.048, 0.206, white, 8)
        k.cyl(x, 1.246, 0.066, 0.066, 0.058, 0.081, red, 8)
        k.cyl(x, 1.357, 0.066, 0.075, 0.075, 0.016, white, 8)
        k.rod(x, 1.363, 0.066, x + 0.029, 1.491, 0.073, 0.008, red, 5)
      }
      k.cyl(x, 2.434, 0.119, 0.089, 0.042, 0.281, '!#ffdaad', 8)
      k.rod(x, 2.568, 0.119, x, 3.728, 0.119, 0.009, dark, 5)
    }
    k.sign(0, 3.988, 0.318, 3.504, 0.29, 'QUALITY IS OUR RECIPE', 'transparent', dark, 0, {
      ...sans,
      tracking: 0.051,
    })
    projecting(k, w / 2 - 0.137, dark, 'Wendy’s')
  }
}

export default {
  id: 'w1039073567',
  name: 'HSBC UK',
  aliases: ['63–64 St Andrew’s Street', '63 St Andrew’s Street', '64 St Andrew’s Street', 'HSBC Cambridge'],
  view: [348.04, -58.9, 355.21, -62.88, 3.5],
  // Eaves are at the soffit beneath the leaded dormers, below the
  // survey reading which includes the slopes of the mansard.
  eaves: 11.934,
  // The nine-bay elevation is straightened for the façade, but the
  // original wall follows five shorter edges. Keep every intermediate
  // pier and the office entrance backed by their own masonry.
  shopOpenings: [
    { from: [352.23, -68.26], to: [361.4, -51.89], head: 3.005, span: [0.013, 0.2812] },
    { from: [352.23, -68.26], to: [361.4, -51.89], head: 3.005, span: [0.3072, 0.5754] },
    { from: [352.23, -68.26], to: [361.4, -51.89], head: 3.005, span: [0.602, 0.868] },
    { from: [352.23, -68.26], to: [361.4, -51.89], head: 3.005, span: [0.8956, 1] },
    { from: [361.4, -51.89], to: [365.06, -45.35], head: 3.005, span: [0, 0.41] },
    { from: [361.4, -51.89], to: [365.06, -45.35], head: 3.005, span: [0.4753, 1] },
    { from: [365.06, -45.35], to: [370.08, -36.39], head: 3.005, span: [0, 0.107] },
    { from: [365.06, -45.35], to: [370.08, -36.39], head: 3.005, span: [0.6921, 1] },
    { from: [370.08, -36.39], to: [370.83, -35.02], head: 3.005 },
    { from: [370.83, -35.02], to: [376.34, -24.82], head: 3.005, span: [0, 0.0265] },
    { from: [370.83, -35.02], to: [376.34, -24.82], head: 3.005, span: [0.0687, 0.5027] },
    { from: [370.83, -35.02], to: [376.34, -24.82], head: 3.729, span: [0.5532, 0.9706] },
    { from: [376.34, -24.82], to: [380.66, -24.15], head: 3.729, span: [0.4743, 1] },
    { from: [380.66, -24.15], to: [385.14, -23.44], head: 3.729, span: [0, 0.5428] },
  ],
  facade(k, { x, z, w, h, yaw }) {
    if (x > 376 && x < 384 && z > -26 && z < -22 && Math.cos(yaw) > 0.96) {
      house(k, w, h, true)
      cornerShop(k, w, true)
      return true
    }
    if (w < 48 || Math.sin(yaw) > -0.85) return false
    house(k, w, h, false)
    const pitch = w / 9
    const width = 2 * pitch - 0.442
    k.at(-3.5 * pitch, 0.144, 0.124, 0, () => hsbcHall(k, width))
    k.at(-0.5 * pitch, 0.144, 0.124, 0, () => santanderHall(k, width))
    k.at(2.5 * pitch, 0.144, 0.124, 0, () => postalHall(k, width))
    for (let i = 0; i < 9; i++) {
      k.at((i - 4) * pitch, 0, 0, 0, () => {
        if (i < 2) hsbc(k, pitch, i === 1)
        else if (i === 2) milano(k, pitch)
        else if (i < 5) santander(k, pitch, i === 4)
        else if (i === 5) office(k, pitch)
        else if (i < 8) postOffice(k, pitch, i === 6)
        else cornerShop(k, pitch, false)
      })
    }
    for (let i = 0; i <= 9; i++) plinth(k, (i - 4.5) * pitch, 0.427)
    return true
  },
} satisfies BuildingDetail
