import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { masonry, roof } from './ansteyOutbuildings'
import { coat } from './homeFinish'
import { bottle } from './millSpiceWindows'
import { planter } from './millTenisonDisplays'
import { pitched, sheet, type P3 } from './placeParts'
import { gable, wings } from './places/plans/cosmexClinic'

export const wall = coat('gault:#d1bc92:#cabb9b:0.531').tint
export const tile = coat('agedClay:#665240').tint
const red = 'plainClay:#bb745e'
const white = 'enamel:#e6e7e2'
const lead = 'metal:#807e76'
const turquoise = 'enamel:#64babc'
const clear = 'plateGlass:#b5c6c5'
const [left, right, back, front] = gable
const eaves = 3.021

// Fit the diamond leads within paired lights. Two shallow diagonals
// meet at each change in direction. Keep the lower two units clear
// enough to see the patient seating and the display beyond them.
function leaded(k: Kit, x: number, y: number, w: number, h: number, n: number, open = false) {
  const step = (w - 0.05) / n
  const l = x - w / 2 + 0.025
  const bottom = y - h / 2 + 0.031
  if (open) panel(k, x, y, -0.046, w - 0.023, h - 0.022, clear)
  else windowGlass(k, x, y, 0.031, w - 0.021, h - 0.053, n)
  for (let i = 0; i <= n; i++) k.box(l + i * step, y, 0.052, 0.053, h, 0.09, white)
  for (const s of [-1, 1]) k.box(x, y + s * (h / 2 - 0.028), 0.052, w, 0.051, 0.09, white)
  for (const s of [-1, 1]) k.box(x, y + s * h * 0.226, 0.054, w, 0.027, 0.065, white)
  const dx = step / 4,
    dy = (h - 0.062) / 8
  for (let col = 0; col < n; col++) {
    const u = l + col * step
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 2; i++) {
        const a = u + 2 * i * dx,
          b = bottom + 2 * j * dy
        for (const s of [-1, 1])
          for (const t of [-1, 1]) {
            const v = a + dx * (1 + s),
              m = b + dy,
              high = m + t * dy
            const line: P3[] = [
              [v - 0.008, m, 0.068],
              [v + 0.008, m, 0.068],
              [a + dx + 0.008, high, 0.068],
              [a + dx - 0.008, high, 0.068],
            ]
            sheet(k, t > 0 ? line : line.reverse(), lead)
          }
      }
    }
  }
  k.box(x, y - h / 2 - 0.047, 0.084, w + 0.147, 0.093, 0.163, 'stone:#b4aa97')
}

function entrance(k: Kit) {
  const w = right - left
  const x = (left + right) / 2
  const d = front - back
  // The main gable springs from the lower eaves of the side wings.
  // Small plain tiles hang above the ochre ground storey.
  k.at(x, 0, (front + back) / 2, Math.PI / 2, () =>
    pitched(k, {
      w: d / 2,
      d: w / 2,
      eaves,
      ridge: 6.538,
      finish: tile,
      wall: red,
      hips: [0, 2.421],
      over: 0.181,
      verge: 0.111,
      trim: '#73736d',
    })
  )
  masonry(k, [left, right, back, -11.712], eaves, wall)
  masonry(k, [left, right, -7.316, front], eaves, red, 2.478)
  masonry(k, [left, right, -7.316, front], 2.478, wall, 2.054)
  for (const [l, r] of [
    [left, 10.349],
    [11.362, 12.426],
    [13.511, 14.557],
    [15.571, right],
  ])
    masonry(k, [l, r, -7.316, front], 2.054, wall)
  for (const u of [10.855, 15.064]) masonry(k, [u - 0.511, u + 0.511, -7.316, front], 1.011, wall)
  k.at(0, 0, front, 0, () => {
    for (const u of [10.855, 15.064]) leaded(k, u, 1.532, 1.019, 1.065, 2, true)
    leaded(k, x, 3.249, 2.191, 1.267, 4)
    k.box(x, 3.932, 0.067, 2.286, 0.074, 0.119, white)
    // The folded white leaf sits outside the inner glazed door.
    k.box(14.035, 1.063, 0.062, 1.038, 1.964, 0.079, white)
    for (const stile of [13.624, 14.444]) k.box(stile, 1.061, 0.103, 0.072, 1.919, 0.022, '#dadad8')
    k.box(14.46, 1.109, 0.145, 0.039, 0.117, 0.056, 'metal:#565856')
    for (const u of [12.458, 13.483]) k.box(u, 1.041, -0.092, 0.074, 2.092, 0.183, white)
    k.box(12.968, 2.043, -0.092, 1.095, 0.076, 0.185, white)
    k.box(12.968, 0.047, -0.088, 1.086, 0.097, 0.233, 'stone:#938779')
    panel(k, 12.968, 1.039, -0.137, 1.033, 1.932, clear)
    k.box(13.409, 1.183, -0.032, 0.029, 0.453, 0.037, lead)
    const lime = '#bcd543',
      ink = '#35767e',
      style = { font: 'Georgia,serif', height: 0.843, border: false, tracking: 0.267 }
    k.box(x, 2.314, 0.491, 5.311, 0.414, 1.093, lime)
    k.box(x, 2.537, 0.491, 5.368, 0.041, 1.127, lead)
    k.box(x, 2.101, 0.491, 5.342, 0.034, 1.129, '#827335')
    k.sign(x, 2.382, 1.044, 1.933, 0.256, 'COSMEX', lime, ink, 0, style)
    k.sign(x + 0.438, 2.184, 1.044, 0.977, 0.093, 'CLINIC', lime, ink, 0, {
      ...style,
      font: 'Arial,sans-serif',
    })
  })
}

function returns(k: Kit) {
  // Four longitudinal ridges with a cross roof against Maris Lane.
  for (const [i, part] of wings.entries()) {
    const [a, b, d, f] = part
    const x = (a + b) / 2
    const top = i === 0 ? 2.897 : 2.941
    masonry(k, part, top, wall)
    roof(k, part, top, [4.862, 5.199, 5.464][i], wall, 1, tile)
    k.at(x, 0, f, 0, () => {
      for (const u of [-1.114, 1.111]) {
        k.box(u, 1.551, 0.024, 0.967, 1.211, 0.097, white)
        windowGlass(k, u, 1.551, 0.078, 0.844, 1.104, 2)
        panel(k, u, 1.551, 0.089, 0.055, 1.154, '#dcdedb')
        panel(k, u, 1.754, 0.09, 0.863, 0.061, '#dcdedb')
      }
    })
    if (i !== 0) {
      k.at(i === 1 ? b : a, 0, f, i === 1 ? Math.PI / 2 : -Math.PI / 2, () => {
        k.box(i === 1 ? 2.9 : -2.794, 1.321, 0.078, 0.075, 2.725, 0.082, lead)
      })
    }
  }
  roof(k, [4.485, 22.191, -15.224, -10.374], 3.219, 5.589, wall, 1, tile, false)
  masonry(k, [4.485, 22.191, -15.224, -14.963], 3.219, wall)
  k.at(0, 0, back, Math.PI, () => {
    for (const x of [-20.737, -18.462, -15.111, -12.931, -10.771, -7.583, -5.88, -3.478, -1.366]) {
      k.box(x, 1.681, 0.028, 1.025, 1.313, 0.081, white)
      windowGlass(k, x, 1.681, 0.081, 0.906, 1.171, Math.round(x))
      panel(k, x, 1.681, 0.087, 0.069, 1.209, '#dedbd2')
      panel(k, x, 1.864, 0.09, 0.961, 0.054, '#d6d7d2')
      k.box(x, 1.003, 0.088, 1.184, 0.069, 0.163, 'stone:#aba287')
    }
    for (const x of [-21.979, -16.21, -9.414, -4.736, -0.136])
      k.box(x, 1.423, 0.074, 0.083, 3.018, 0.086, 'metal:#6f6d61')
  })
}

// Three illuminated display cases against the inner partition. The
// small cartons, jars and bottles carry no treatment information.
function display(k: Kit) {
  const centre = 12.741
  const z = -11.385
  k.box(centre, 1.088, z, 3.081, 2.069, 0.383, turquoise)
  for (let i = 0; i < 3; i++) {
    const x = centre + 1.024 * (i - 1)
    k.box(x, 1.412, z + 0.197, 0.948, 1.305, 0.031, 'light:#ebece3')
    for (let j = 0; j < 4; j++) {
      const y = 0.781 + j * 0.311
      k.box(x, y, z + 0.294, 0.926, 0.023, 0.224, 'plateGlass:#c8e4de')
      const count = ((2 + i * 3 + j) % 4) + 1
      for (let t = 0; t < count; t++) {
        const dx = t * 0.131 + (j % 2 ? 0.072 : -0.316)
        bottle(
          k,
          x + dx,
          y + 0.012,
          z + 0.342,
          0.093,
          0.129 + 0.091 * ((t + j) % 2),
          t % 2 ? '#f3ebe3' : '#bce6de',
          '#409795'
        )
      }
    }
  }
  for (let i = 0; i <= 3; i++)
    k.box(centre + 1.025 * (i - 1.5), 1.365, z + 0.291, 0.038, 1.462, 0.208, turquoise)
  for (let i = 0; i < 3; i++) k.box(centre + 1.023 * (i - 1), 0.442, z + 0.278, 0.995, 0.632, 0.178, turquoise)
}

function sofa(k: Kit, width: number, n: number) {
  const fabric = '#d4d7d3'
  k.box(0, 0.239, 0, width, 0.278, 0.716, 'matte:#9b9e9c')
  k.box(0, 0.69, -0.284, width, 0.543, 0.131, 'matte:#a9acae', -0.137)
  const w = width / n
  for (let i = 0; i < n; i++) {
    const x = w * (i + 0.5 - n / 2)
    for (const j of [-1, 1]) {
      k.box(x, 0.411, 0.011 + j * 0.166, w - 0.013, 0.127, 0.316, fabric)
      k.box(x, 0.706 + j * 0.137, -0.186 - j * 0.02, w - 0.013, 0.254, 0.136, fabric, -0.137)
    }
  }
}

// The small white table is a continuous bent shell. Both ends curve
// down to the floor and leave an opening under the plant and leaflets.
function table(k: Kit) {
  const porcelain = '#f6f3ed'
  k.at(11.577, 0, -9.071, 0.042, () => {
    for (const s of [-1, 1]) {
      k.box(0, 0.309 + s * 0.201, 0, 0.857, 0.051, 0.59, porcelain)
      const edge = (i: number, d: number, r: number): P3 => {
        const a = (i * Math.PI) / 9
        return [s * (0.4285 + r * Math.sin(a)), 0.309 + r * Math.cos(a), d]
      }
      for (let i = 0; i < 9; i++) {
        const corners = [
          edge(i, 0.295, 0.226),
          edge(i, -0.295, 0.226),
          edge(i + 1, -0.295, 0.226),
          edge(i + 1, 0.295, 0.226),
        ]
        sheet(k, s > 0 ? corners.reverse() : corners, porcelain)
        const inside = [
          edge(i, 0.295, 0.176),
          edge(i, -0.295, 0.176),
          edge(i + 1, -0.295, 0.176),
          edge(i + 1, 0.295, 0.176),
        ]
        sheet(k, s > 0 ? inside : inside.reverse(), '#cecfc8')
        for (const d of [-0.295, 0.295]) {
          const lip = [edge(i, d, 0.226), edge(i + 1, d, 0.226), edge(i + 1, d, 0.176), edge(i, d, 0.176)]
          sheet(k, s * d > 0 ? lip.reverse() : lip, porcelain)
        }
      }
    }
    planter(k, -0.073, 0.537, -0.064, 0.099, 1, 0.267)
    planter(k, 0.166, 0.537, -0.066, 0.061, 1, 0.086)
    k.box(0.092, 0.546, 0.149, 0.264, 0.016, 0.139, '#344253')
  })
}

function reception(k: Kit) {
  const mid = (left + right) / 2
  const roomDepth = 4.391
  const z = -9.514
  k.box(mid, 0.025, z, right - left, 0.103, roomDepth, 'weatheredOak:#97644a')
  k.box(mid, 1.471, -11.651, right - left, 2.947, 0.122, '#eceae8')
  sheet(
    k,
    [
      [left, 2.892, -11.594],
      [right, 2.892, -11.594],
      [mid, 6.399, -11.594],
    ],
    '#ebeae5'
  )
  sheet(
    k,
    [
      [right, 2.892, -7.289],
      [left, 2.892, -7.289],
      [mid, 6.399, -7.289],
    ],
    '#ebeae5'
  )
  for (const u of [left + 0.042, right - 0.042]) k.box(u, 1.587, z, 0.085, 3.341, roomDepth, '#ebeae5')
  k.box(10.344, 1.114, -11.546, 0.91, 2.161, 0.093, '#eeedea')
  panel(k, 10.344, 1.118, -11.495, 0.795, 2.046, '#d8d7d4')
  k.box(10.681, 1.063, -11.442, 0.135, 0.024, 0.044, lead)
  k.at(right - 0.094, 0, z, -Math.PI / 2, () => {
    k.box(-0.302, 1.364, 0, 2.983, 2.741, 0.065, '#f0eee9')
    panel(k, -0.314, 1.564, 0.039, 1.126, 0.811, '#ada395')
    panel(k, -0.314, 1.564, 0.042, 1.031, 0.742, '#728589')
  })
  // The exposed wood rises with the gable. A tie beam, two uprights and
  // the pendant lights are visible above the white wall and reception.
  const oak = 'weatheredOak:#784a32'
  for (const s of [-1, 1]) {
    const x = mid + (s * (right - left)) / 2
    const timber = [
      [x, 2.892, -11.719],
      [x, 2.892, front],
      [mid, 6.399, front],
      [mid, 6.399, -11.719],
    ] as P3[]
    sheet(k, s === 1 ? timber : timber.reverse(), oak)
  }
  for (const v of [-8.092, -10.793]) {
    k.box(mid, 3.044, v, right - left, 0.211, 0.154, oak)
    k.box(mid, 4.735, v, 0.132, 3.231, 0.154, oak)
    for (const sign of [-1, 1]) k.rod(mid, 4.116, v, mid + sign * 1.692, 3.118, v, 0.058, oak, 4)
  }
  for (const x of [11.634, 11.916, 12.198]) {
    k.rod(x, 3.115, -10.791, x, 2.77, -10.791, 0.009, '#544233', 5)
    k.cyl(x, 2.759, -10.791, 0.054, 0.084, 0.133, 'light:#ffedcc', 7)
  }
  display(k)
  // The teal front of the desk faces the white seats.
  k.at(13.694, 0, -8.634, -Math.PI / 2, () => {
    k.box(0, 0.632, -0.327, 1.907, 1.112, 0.657, '#ecebe7')
    k.box(0, 1.219, -0.311, 1.972, 0.072, 0.731, '#faf9f5')
    k.box(0, 0.629, 0.026, 1.411, 1.115, 0.053, turquoise)
    const style = { height: 0.737, font: 'Arial,sans-serif', tracking: 0.147, border: false }
    for (const [i, word] of ['COSMEX', 'CLINIC'].entries())
      k.sign(0, 0.824 - 0.128 * i, 0.057, 0.739, 0.136, word, '#64babc', '#e5f0ed', 0, style)
    k.box(-0.446, 1.306, -0.398, 0.242, 0.087, 0.063, '#61726c')
  })
  k.at(10.527, 0, -9.863, Math.PI / 2, () => sofa(k, 1.594, 6))
  k.at(11.382, 0, -7.684, Math.PI, () => sofa(k, 1.827, 7))
  table(k)
}

export function gateHouse(k: Kit) {
  returns(k)
  entrance(k)
  reception(k)
}
