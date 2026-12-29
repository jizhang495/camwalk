import { type Kit, terrain } from './kit'
import { arch } from './GreenNorth'
import { wilfredsGreen, wilfredsShop } from './Wilfreds'
import { wilfredsDisplay } from './WilfredsDisplay'
import { cafeDisplay, nomadsDisplay } from './ParadeDisplays'
import { ellipse } from './regional/millPanels'

// Offsets are measured from the left edge of each frontage in ParadePhoto.
// No. 3 includes the café door numbered 4. No. 4 carries two more windows. See the
// September 2023 and March 2024 views in /parade-photo/credits.html.
const cream = '#e3dacc',
  navy = '#17212c',
  brass = 'metal:#b69a68',
  iron = 'metal:#373535'
const metal = 'metal:#383535'

export function paradeBalcony(k: Kit, x: number, y: number, w: number, h = 0.72) {
  k.box(x, y - 0.042, 0.22, w + 0.06, 0.085, 0.48, '#d6cabc')
  for (const t of [0.06, h - 0.14, h]) k.box(x, y + t, 0.444, w, 0.027, 0.031, metal)
  for (let i = 0; i <= 12; i++) {
    const u = x + (i / 12 - 0.5) * w
    k.cyl(u, y + h / 2, 0.44, 0.014, 0.014, h, metal, 6)
    // A pierced balcony reads as a row of small diamonds on the approach.
    if (i % 2 === 0) k.box(u, y + h - 0.245, 0.44, 0.067, 0.067, 0.033, metal, 0, 0, Math.PI / 4)
  }
  for (const s of [-1, 1]) k.box(x + (s * w) / 2, y + h, 0.235, 0.025, 0.03, 0.43, metal)
}

export function paradeBlade(k: Kit, x: number, y: number, text: string, tint: string, letter: string) {
  k.rod(x, y, 0, x, y, 1.06, 0.019, metal)
  k.rod(x, y + 0.31, 0.03, x, y, 0.84, 0.017, metal)
  for (const z of [0.281, 0.928]) k.rod(x, y, z, x, y - 0.21, z, 0.016, metal)
  k.at(x, y - 0.65, 0.601, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.776, 0.944, 0.052, tint)
    for (const s of [-1, 1]) k.sign(0, 0, s * 0.029, 0.732, 0.88, text, tint, letter, s === 1 ? 0 : Math.PI)
  })
}

export function paradeDrain(k: Kit, u: number, top: number) {
  k.cyl(u, top / 2, 0.146, 0.048, 0.052, top, metal, 10)
  for (let y = 0.23; y < top; y += 2.46) k.cyl(u, y, 0.146, 0.074, 0.074, 0.102, metal, 10)
}

export function paradeStack(k: Kit, x: number, top: number) {
  k.box(x, top + 1.24, -2.72, 1.02, 3, 0.92, 'brick:#a0866b')
  k.box(x, top + 2.72, -2.72, 1.13, 0.182, 1.02, 'brick:#ad9373')
  for (const dx of [-0.246, 0.228]) {
    k.cyl(x + dx, top + 3.024, -2.72, 0.126, 0.198, 0.53, '#a55c45', 9)
    k.cyl(x + dx, top + 3.217, -2.72, 0.175, 0.18, 0.096, '#a8664d', 9)
  }
}

// Separate the shop glass from the display with a dark reveal under the lintel and
// a lip on the projecting sill. Thin panes use a single transparent batch.
function display(k: Kit, left: number, right: number, sill: number, head: number, paint: string) {
  const mid = (left + right) / 2,
    span = right - left
  k.box(mid, (sill + head) / 2, 0.192, span, head - sill, 0.009, 'plateGlass:#798a93')
  k.box(mid, sill, 0.157, span + 0.068, 0.065, 0.272, paint)
  k.box(mid, sill - 0.046, 0.156, span + 0.035, 0.028, 0.219, '#504b44')
  k.box(mid, head, 0.134, span + 0.056, 0.071, 0.238, paint)
  k.box(mid, head - 0.047, 0.131, span, 0.024, 0.171, '#3d3730')
  for (const x of [left, right]) k.box(x, (sill + head) / 2, 0.136, 0.052, head - sill, 0.216, paint)
}

// Shallow stone steps run back from the display fronts to the closed door.
// Depths and the small fittings obscured by reflections are estimates.
function entrance(k: Kit, left: number, right: number, head: number, paint: string, handle: 1 | -1, steps = 1) {
  const mid = (left + right) / 2,
    w = right - left
  for (let i = 0; i < steps; i++) {
    const front = 0.32 - i * 0.115
    k.box(mid, 0.073 + i * 0.099, front / 2, w, 0.099, front, i ? '#918273' : '#a69a8b')
    k.box(mid, 0.114 + i * 0.099, front - 0.024, w, 0.023, 0.061, '#c4b9ab')
  }
  for (const x of [left, right]) {
    k.box(x, head / 2, 0.133, 0.086, head, 0.23, paint)
    k.box(x, 0.196, 0.151, 0.123, 0.385, 0.269, paint)
  }
  k.box(mid, head, 0.152, w + 0.092, 0.086, 0.283, paint)
  const x = mid + handle * (w / 2 - 0.148)
  k.rod(x, 0.946, 0.151, x, 1.19, 0.151, 0.016, brass)
  for (const y of [0.962, 1.173]) k.box(x, y, 0.104, 0.026, 0.026, 0.094, brass)
}

// The sloping canvas, apron and raised stripes use the existing box batch.
// Only the curved hem needs individual, two-sided triangles.
function awning(k: Kit, left: number, right: number, y: number, winders = false) {
  const span = right - left
  const count = Math.round(span / 0.293)
  const period = span / count
  const blue = winders ? '#849dba' : '#667f9f',
    stripe = winders ? '#f3eee3' : '#c6cdd4'
  const mid = (left + right) / 2
  // A dark roller box sits behind the folded fabric.
  k.box(mid, y - 0.171, 0.145, span, 0.442, 0.212, '#19212c')
  k.box(mid, y + 0.079, 0.128, span + 0.052, 0.052, 0.232, navy)
  k.box(mid, y + 0.042, 0.275, span, 0.009, 0.375, blue, 0.224)
  k.box(mid, y - 0.091, 0.454, span, 0.196, 0.012, blue)
  for (let i = 0; i < count; i++) {
    const x = left + (i + 0.5) * period
    if (i) {
      const seam = x - 0.5 * period
      k.box(seam, y + 0.042, 0.275, period * 0.167, 0.017, 0.376, stripe, 0.224)
      k.box(seam, y - 0.095, 0.454, period * 0.167, 0.194, 0.02, stripe)
      k.box(seam, y - 0.098, 0.465, period * 0.077, 0.191, 0.007, blue)
    }
    const a = x - period * 0.434,
      b = x + period * 0.434
    const l = x - period * 0.216,
      r = x + period * 0.216
    k.tri([a, y - 0.187, 0.454], [l, y - 0.235, 0.454], [r, y - 0.235, 0.454], blue)
    k.tri([a, y - 0.187, 0.454], [r, y - 0.235, 0.454], [b, y - 0.187, 0.454], blue)
    k.tri([l, y - 0.235, 0.454], [x, y - 0.254, 0.454], [r, y - 0.235, 0.454], blue)
  }
  for (const x of [left + 0.063, right - 0.063]) {
    k.rod(x, y - 0.23, 0.148, x, y - 0.026, 0.421, 0.013, iron)
    const foot = winders ? 1.617 : y - 0.647
    k.rod(x, y - 0.149, 0.257, x, foot, 0.272, 0.008, iron)
    if (winders) {
      k.rod(x, foot, 0.272, x, foot + 0.289, 0.269, 0.015, navy)
      k.box(x, foot, 0.25, 0.045, 0.053, 0.072, brass)
    }
  }
}

// Sit the bars just above the crossfall of the flags.
// Keep the slot spacing in metres irrespective of the frontage width.
function grate(k: Kit, x: number, width: number) {
  terrain(k, () => {
    const count = Math.round(width / 0.055)
    k.box(x, 0.036, 0.365, width + 0.031, 0.018, 0.15, '#151718')
    for (const z of [0.292, 0.438]) k.box(x, 0.042, z, width + 0.036, 0.017, 0.019, iron)
    for (let i = 0; i <= count; i++)
      k.box(x + width * (i / count - 0.5), 0.046, 0.365, 0.025, 0.009, 0.127, iron)
  })
}

function cup(k: Kit, x: number, y: number) {
  k.cyl(x, y + 0.007, 0.118, 0.065, 0.065, 0.014, cream, 8)
  k.cyl(x, y + 0.052, 0.118, 0.046, 0.046, 0.08, '#f3ecdc', 8)
  k.cyl(x, y + 0.093, 0.118, 0.038, 0.038, 0.004, '#542d16', 8)
  k.box(x + 0.071, y + 0.051, 0.118, 0.009, 0.044, 0.012, cream)
  for (const dy of [0.034, 0.069]) k.box(x + 0.056, y + dy, 0.118, 0.028, 0.009, 0.012, cream)
}

function sugar(k: Kit, x: number, y: number) {
  k.box(x, y + 0.038, 0.12, 0.111, 0.076, 0.092, '#6d4d39')
  for (const s of [-1, 1])
    k.box(x + 0.024 * s, y + 0.089, 0.12, 0.042, 0.052, 0.023, s < 0 ? cream : '#ca8955', 0, 0, -s * 0.15)
}

function kettleDoor(k: Kit, w: number) {
  entrance(k, 0.072 * w, 0.219 * w, 2.139, navy, 1)
  // Narrow fanlight and brass kick plate at the entrance under the 4.
  k.box(0.145 * w, 0.286, 0.086, w * 0.122, 0.17, 0.042, '#be8c55')
  k.box(0.145 * w, 0.371, 0.111, w * 0.123, 0.012, 0.011, '#e1bc81')
  k.box(0.145 * w, 2.547, 0.116, 0.136 * w, 0.664, 0.012, 'plateGlass:#7a7e7b')
  for (const u of [0.035, 0.225, 0.798, 0.976]) {
    k.box(w * u, 1.867, 0.129, 0.146, 3.734, 0.205, navy)
    k.box(w * u, 1.606, 0.243, 0.088, 2.486, 0.031, cream)
    k.box(w * u, 2.997, 0.161, 0.193, 0.243, 0.248, cream)
    k.box(w * u, 3.131, 0.17, 0.225, 0.064, 0.275, navy)
    // Dark inset capitals on cream brackets. The two by the green door
    // carry a small gilt ornament above a second, stepped corbel.
    const inset = u > 0.5 ? '#183534' : navy
    k.box(w * u, 3.018, 0.288, 0.127, 0.149, 0.024, inset)
    k.box(w * u, 2.883, 0.173, 0.216, 0.043, 0.255, cream)
    k.box(w * u, 2.823, 0.184, 0.131, 0.086, 0.188, u > 0.5 ? inset : cream)
    const gilt = u > 0.5 ? '#f4ba56' : '#535b59'
    k.box(w * u, 3.003, 0.302, 0.065, 0.07, 0.019, gilt, 0, 0, Math.PI / 4)
    k.box(w * u, 3.057, 0.306, 0.082, 0.019, 0.016, gilt)
    k.box(w * u, 2.793, 0.253, 0.067, 0.074, 0.054, inset, 0, 0, Math.PI / 4)
    for (const s of [-1, 1]) {
      k.box(w * u + s * 0.076, 2.961, 0.271, 0.034, 0.157, 0.069, '#f6efe4', 0.177, 0, -s * 0.139)
      k.box(w * u + s * 0.051, 1.564, 0.245, 0.012, 2.392, 0.032, '#b5a99a')
    }
  }
  // The private green front door sits beside the projecting shop.
  k.box(0.89 * w, 0.103, 0.156, w * 0.168, 0.189, 0.318, '#aa9f8e')
  k.box(0.89 * w, 2.12, 0.119, w * 0.167, 0.08, 0.199, cream)
  k.box(0.89 * w, 0.926, 0.081, 0.296, 0.071, 0.045, brass)
  k.box(0.89 * w, 0.926, 0.106, 0.253, 0.027, 0.012, '#29241e')
  for (const s of [-1, 1]) k.box(0.89 * w, 0.926 + s * 0.033, 0.108, 0.298, 0.009, 0.011, '#d9ae6d')
  k.box(0.516 * w, 0.227, 0.118, w * 0.552, 0.456, 0.199, navy)
  // Front and rear chair backs straddle the tables in the shallow display.
  k.at(0, 0, 0.1, 0, () => display(k, 0.247 * w, 0.784 * w, 0.465, 2.658, cream))
  k.at(0, 0, 0.04, 0, () => {
    for (const [u, level] of [
      [0.372, 0.771],
      [0.664, 0.824],
    ]) {
      const table = w * u
      k.box(table, (level + 0.47) / 2, 0.108, 0.112, level - 0.47, 0.078, '#533b2b')
      k.box(table, level, 0.114, 0.74, 0.037, 0.105, '#c7a27f')
      k.box(table, level - 0.035, 0.116, 0.714, 0.032, 0.092, '#65412a')
      cup(k, table + 0.084, level + 0.018)
      sugar(k, table - 0.089, level + 0.018)
    }
  })
  awning(k, 0.051, w * 0.818, 3.656)
}

function kettleWindows(k: Kit, w: number) {
  // The narrow north bay has its own lower blind and painted stall riser.
  cafeDisplay(k, w)
  k.box(w * 0.203, 3.344, 0.108, w * 0.35, 0.661, 0.165, '#233746')
  k.box(w * 0.206, 3.626, 0.145, w * 0.403, 0.077, 0.304, 'metal:#7c818d')
  k.box(w * 0.206, 3.554, 0.212, w * 0.402, 0.102, 0.131, 'metal:#91969b')
  for (const u of [0.061, 0.187, 0.311]) k.box(w * u, 3.58, 0.284, 0.028, 0.151, 0.045, 'metal:#a6adb4')
  k.box(w * 0.203, 3.465, 0.206, w * 0.362, 0.058, 0.114, navy)
  k.box(w * 0.203, 3.186, 0.225, w * 0.347, 0.286, 0.046, '#314c60', -0.292)
  k.box(w * 0.203, 3.033, 0.211, w * 0.35, 0.073, 0.178, '#304058')
  k.box(w * 0.203, 2.266, 0.154, w * 0.326, 0.109, 0.234, cream)
  k.box(0.195 * w, 0.288, 0.127, 0.38 * w, 0.584, 0.211, cream)
  k.box(0.195 * w, 0.089, 0.136, 0.38 * w, 0.165, 0.223, navy)
  k.box(0.688 * w, 0.285, 0.126, 0.613 * w, 0.579, 0.218, navy)
  // Two oval iron vents in the low painted panel. The cill above them
  // and the dark timber step run out to a small lip over the footing.
  for (const u of [0.081, 0.314]) {
    const x = w * u
    ellipse(k, x, 0.302, 0.254, 0.139, 0.175, '#fbf5e8', 14)
    ellipse(k, x, 0.302, 0.257, 0.103, 0.136, '#5e594c', 14)
    k.box(x, 0.267, 0.264, 0.231, 0.035, 0.026, cream)
  }
  k.box(w * 0.193, 0.157, 0.245, w * 0.376, 0.029, 0.044, '#303b4d')
  k.box(w * 0.688, 0.077, 0.256, w * 0.613, 0.082, 0.057, '#243144')
  for (const [u, span] of [
    [0.025, 0.05],
    [0.391, 0.071],
    [0.985, 0.029],
  ]) {
    k.box(w * u, 1.806, 0.119, w * span, 3.612, 0.219, cream)
    k.box(w * u, 0.269, 0.152, 0.202, 0.502, 0.256, navy)
  }
  display(k, 0.049 * w, 0.356 * w, 0.611, 2.205, cream)
  for (const u of [0.128, 0.29]) {
    k.box(w * u, 1.407, 0.152, 0.106, 1.571, 0.172, cream)
    k.box(w * u, 2.114, 0.162, 0.162, 0.072, 0.19, cream)
  }
  awning(k, 0.028 * w, 0.365 * w, 2.978, true)
  // Four unequal transom lights above the wide pane. Only the first
  // mullion continues below the transom into the main display.
  display(k, 0.427 * w, 0.971 * w, 0.604, 2.322, cream)
  for (const u of [0.426, 0.553, 0.698, 0.839, 0.969]) k.box(w * u, 2.666, 0.136, 0.056, 0.65, 0.175, cream)
  k.box(w * 0.553, 1.481, 0.158, 0.099, 1.719, 0.151, cream)
  k.box(w * 0.689, 3.258, 0.167, w * 0.582, 0.465, 0.216, navy)
  k.box(w * 0.689, 3.059, 0.274, w * 0.577, 0.035, 0.051, '#374553')
  k.sign(w * 0.689, 3.242, 0.283, w * 0.533, 0.32, 'THE COPPER KETTLE', 'transparent', '#eab88a', 0, {
    border: false,
    raised: true,
    weight: 500,
    tracking: 0.058,
    height: 0.792,
  })
  awning(k, 0.396 * w, 0.993 * w, 3.724, true)
  cup(k, 0.192 * w, 0.819)
  cup(k, 0.629 * w, 0.786)
  cup(k, 0.836 * w, 0.813)
  sugar(k, 0.656 * w, 0.786)
  grate(k, 0.71 * w, 1.88)
}

// Individual returns of the shopfronts around the bend.
export function paradeJoinery(k: Kit, no: number, w: number) {
  // Close the space below the projecting shop steps on the downhill side.
  k.box(w / 2, -0.069, 0.11, w, 0.188, 0.35, 'stone:#a2998b')
  if (no === 3) return kettleDoor(k, w)
  if (no === 4) return kettleWindows(k, w)
  if (no === 5) {
    // Nomads sits in the narrow wedge beyond the change of street axis.
    const blue = '#1a3055'
    for (const x of [0.019, 0.981]) k.box(w * x, 1.775, 0.12, 0.149, 3.55, 0.215, blue)
    for (const [u, span] of [
      [0.053, 0.033],
      [0.396, 0.027],
      [0.954, 0.021],
    ])
      k.box(w * u, 1.526, 0.081, w * span, 3.052, 0.141, cream)
    k.box(w / 2, 3.56, 0.141, w, 0.108, 0.34, '#273457')
    k.box(w / 2, 3.459, 0.159, w, 0.062, 0.208, '#31486f')
    k.box(w / 2, 3.277, 0.106, w * 0.928, 0.451, 0.16, blue)
    k.box(w / 2, 3.035, 0.126, w, 0.041, 0.228, cream)
    k.box(0.227 * w, 2.983, 0.086, w * 0.314, 0.07, 0.164, cream)
    for (const side of [-1, 1]) k.box(w * (0.5 + side * 0.177), 3.256, 0.207, 0.026, 0.387, 0.051, '#ead2a8')
    k.sign(w / 2, 3.237, 0.201, w * 0.343, 0.26, 'NOMADS', 'transparent', '#e5c293', 0, {
      border: false,
      tracking: 0.065,
    })
    // A crescent and three peaks flank the name.
    for (const t of [-1, 0, 1]) {
      const x = 0.833 * w + t * 0.135
      const z = t === 0 ? 0.2 : 0.196
      k.tri([x - 0.135, 3.058, z], [x + 0.135, 3.058, z], [x, t === 0 ? 3.288 : 3.227, z], cream)
    }
    for (let i = 0; i < 10; i++) {
      const a = 0.567 * Math.PI + i * 0.169 * Math.PI
      k.box(
        0.16 * w + Math.cos(a) * 0.092,
        3.237 + Math.sin(a) * 0.092,
        0.194,
        0.058,
        0.024,
        0.009,
        cream,
        0,
        0,
        a + Math.PI / 2
      )
    }
    k.box(w * 0.228, 0.337, 0.066, w * 0.295, 0.256, 0.071, '#573c31')
    entrance(k, 0.078 * w, 0.376 * w, 2.913, cream, -1, 2)
    k.box(0.678 * w, 0.231, 0.123, w * 0.574, 0.467, 0.203, blue)
    k.box(0.678 * w, 0.079, 0.234, w * 0.575, 0.089, 0.084, '#203c5c')
    display(k, 0.418 * w, 0.939 * w, 0.478, 2.99, cream)
    nomadsDisplay(k, w)
  }
  if (no === 6) {
    const ochre = '#d9b972'
    for (const u of [0.031, 0.246, 0.762, 0.966]) {
      k.box(w * u, 1.684, 0.129, 0.19, 3.368, 0.228, ochre)
      k.box(w * u, 2.711, 0.166, 0.234, 0.096, 0.211, '#d4af66')
    }
    entrance(k, w * 0.822, w * 0.938, 2.259, ochre, -1, 2)
    display(k, 0.068 * w, 0.198 * w, 0.602, 2.639, ochre)
    display(k, 0.28 * w, 0.716 * w, 0.652, 2.618, ochre)
    k.box(0.413 * w, 0.535, 0.173, 0.756 * w, 0.059, 0.213, ochre)
    k.box(w / 2, 2.737, 0.138, 0.982 * w, 0.069, 0.254, '#c3a264')
    k.box(w / 2, 3.418, 0.151, w, 0.09, 0.301, iron)
    // Projecting leaflet shelf at The Meditation Centre.
    k.box(w * 0.438, 1.144, 0.121, 1.687, 0.041, 0.117, '#ad986e')
    for (const i of [-1, 1]) k.box(w * 0.438 + i * 0.743, 0.893, 0.112, 0.046, 0.472, 0.068, '#a18d6e')
    for (const [i, tint] of ['#779d9a', '#9c5143', '#bdad82'].entries()) {
      const x = w * 0.404 + i * 0.174
      const h = i === 1 ? 0.208 : 0.162
      k.box(x, 1.164 + h / 2, 0.131, 0.137, h, 0.024, tint, -0.132)
      k.box(x, 1.134 + h, 0.147, 0.106, 0.012, 0.009, cream, -0.132)
    }
    grate(k, w * 0.476, 2.089)
  }
  if (no === 7) {
    const black = '#302e32'
    entrance(k, 0.444 * w, 0.574 * w, 2.57, black, -1, 2)
    // Leave depth for the shelves, bicycle and clothing behind the plate.
    for (const [a, b] of [
      [0.028, 0.405],
      [0.597, 0.952],
    ]) {
      const x = ((a + b) * w) / 2,
        span = w * (b - a)
      k.at(0, 0, 0.094, 0, () => display(k, w * a, w * b, 0.43, 3.001, black))
      k.box(x, 0.21, 0.14, span, 0.422, 0.292, black)
      k.box(x, 0.315, 0.29, span, 0.027, 0.085, '#524c49')
      k.box(x, 0.419, 0.39, span, 0.012, 0.012, '#989284')
      k.box(x, 1.296, 0.149, span, 0.035, 0.218, '#a77e55')
      k.box(x, 1.308, 0.259, span, 0.01, 0.011, '#d6c09f')
      k.box(x, 2.929, 0.181, span - 0.124, 0.019, 0.051, '!#bfa985')
    }
    for (const u of [0.153, 0.28, 0.704, 0.84]) {
      k.box(u * w, 1.724, 0.3, 0.031, 2.531, 0.051, black)
      k.box(u * w - 0.013, 1.724, 0.327, 0.008, 2.531, 0.011, '#968b81')
    }
    k.box(w * 0.604, 1.717, 0.152, 0.084, 2.534, 0.233, '#e5dfd7')
    grate(k, w * 0.692, 0.894)
  }
  if (no === 9) {
    const green = wilfredsGreen
    wilfredsShop(k, w)
    entrance(k, 0.384 * w, 0.509 * w, 2.185, green, 1, 2)
    entrance(k, 0.857 * w, 0.985 * w, 1.794, cream, 1)
    // The two sweet shop windows have shallow curved heads and dark
    // cellar grilles, flanking the steps. The white door serves 9A.
    for (const [a, b, side] of [
      [0.052, 0.337, 'left'],
      [0.552, 0.799, 'right'],
    ] as const) {
      const x = (a + b) * w * 0.5
      const span = (b - a) * w
      // Project the plate glass to 274 mm. The shelves occupy the reveal
      // between this pane and the back of the bay.
      k.at(0, 0, 0.082, 0, () => display(k, a * w, b * w, 0.637, 2.886, green))
      k.at(x, 0, 0, 0, () => wilfredsDisplay(k, span - 0.052, side))
      k.box(x, 1.557, 0.296, span, 0.039, 0.044, green)
      arch(k, x, span, 2.566, 0.285, green, 0.331)
      k.box(x, 0.464, 0.139, span, 0.243, 0.25, '#4e615e')
      k.box(x, 0.344, 0.15, span, 0.027, 0.277, green)
      // Old pale undercoat breaks through at the front edge of the rail.
      const lengths = side === 'right' ? [0.076, 0.336, 0.069, 0.14, 0.154] : [0.17, 0.064, 0.095, 0.322, 0.045]
      for (const [i, len] of lengths.entries())
        k.box(x + (i - 2) * span * 0.181, 0.349, 0.292, len, 0.012 + (i % 3) * 0.003, 0.008, '#a6aaa0')
      if (side === 'right')
        k.sign(x, 0.48, 0.27, span - 0.17, 0.113, 'TRADITIONAL SWEET SHOP', 'transparent', '#ac9766', 0, {
          border: false,
          weight: 400,
        })
      k.box(x, 0.171, 0.134, span, 0.352, 0.197, green)
      k.box(x, 0.183, 0.237, 0.886, 0.287, 0.016, '#161b1b')
      const grille = 'metal:#808682'
      for (const y of [0.046, 0.317]) k.box(x, y, 0.265, 0.89, 0.025, 0.042, grille)
      for (const s of [-1, 1]) {
        k.box(x + s * (span / 2 - 0.03), 0.458, 0.16, 0.06, 0.245, 0.262, green)
        k.box(x + s * 0.348, 0.183, 0.263, 0.017, 0.279, 0.033, grille)
        k.box(x + s * 0.253, 0.183, 0.263, 0.024, 0.279, 0.041, grille)
        for (const t of [-1, 1])
          k.box(x + s * 0.126, 0.183 + t * 0.058, 0.264, 0.281, 0.023, 0.037, grille, 0, 0, -s * t * 0.431)
      }
    }
  }
}
