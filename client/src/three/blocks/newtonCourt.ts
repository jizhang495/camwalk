import type { Kit } from '../kit'
import { quad } from '../regional/mathsCentreParts'
import { glazed } from '../regional/placeParts'
import { newtonTiles } from './newtonAtrium'

// North elevation of w12861842. AccessAble, 5 September 2024. Both
// entrance doors are manual. Keep them closed on the existing footprint.
// In this frame +X is west, towards the long run of blue blinds.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/isaac-newton-institute-for-mathematical-science
const iron = 'enamel:#303135',
  pane = 'glass:#3b4143',
  paint = 'enamel:#ece6df',
  ash = '#d3b992',
  steel = 'metal:#a19f96',
  portal = -4.85,
  white = '#e6e2d6'

// The jambs of each projecting light carry narrow opening casements.
// Counterflashings step out over the foot of the frame.
export function newtonCourtLights(k: Kit) {
  glazed(k, -9.318, 11.074, 2.093, 1.16, { frame: iron, glass: pane, transom: 0, sill: steel })
  for (let i = 0; i < 6; i++) {
    const x = -6.774 + 2.99 * i
    k.box(x, 11.729, 0.08, 1.653, 1.352, 0.176, iron)
    k.box(x, 11.739, 0.192, 1.099, 1.094, 0.173, iron)
    k.box(x, 11.807, 0.284, 0.963, 0.9, 0.027, i === 3 ? pane : 'glass:#839097')
    if (i === 3) quad(k, x - 0.468, x + 0.468, 11.732, 12.241, 0.302, 'glass:#a7a99f')
    for (const m of [-1, 1]) {
      for (const h of [11.562, 12.061]) k.box(x + m * 0.677, h, 0.175, 0.144, 0.389, 0.039, 'glass:#68737a')
      k.box(x + m * 0.552, 11.773, 0.212, 0.074, 1.162, 0.193, iron)
    }
    k.box(x, 11.091, 0.224, 1.284, 0.197, 0.314, steel)
    k.box(x, 10.752, 0.22, 1.322, 0.065, 0.706, steel, 1.181)
  }
  for (const x of [-7.913, -2.351, 3.714]) {
    k.rod(x, 10.753, 0.063, x, 13.109, 0.063, 0.043, iron, 6)
    k.rod(x, 13.109, 0.063, x, 13.421, 0.534, 0.043, iron, 6)
  }
}

function leaf(k: Kit, x: number, width: number, finish: string) {
  for (const s of [-1, 1]) k.box(x + (s * (width - 0.108)) / 2, 1.055, 0.027, 0.108, 2.11, 0.079, finish)
  for (const y of [0.084, 0.749, 2.054]) k.box(x, y, 0.036, width, 0.157, 0.078, finish)
  const handle = x + width / 2 - 0.061
  k.box(handle, 1.214, 0.131, 0.021, 0.281, 0.021, steel)
  for (const y of [1.08, 1.344]) k.box(handle, y, 0.103, 0.022, 0.025, 0.08, steel)
  k.box(x, 0.734, 0.084, 0.152, 0.041, 0.019, steel)
}

function rearLobby(k: Kit, brick: string) {
  const head = 2.402
  newtonTiles(k, 2.38, 1.35, 0.079)
  k.box(0, head + 0.169, -0.646, 2.576, 0.342, 1.374, 'honedStone:#e2d4bd')
  k.box(0, head + 0.388, 0.041, 2.616, 0.093, 0.136, brick)
  k.sign(
    0,
    head + 0.151,
    0.051,
    2.036,
    0.118,
    'Isaac Newton Institute for Mathematical Sciences',
    'transparent',
    '#45413e',
    0,
    { border: false, weight: 500 }
  )
  for (const m of [-1, 1]) {
    k.box(1.213 * m, 1.116, -0.683, 0.093, 2.712, 1.373, brick)
    k.cyl(0.521 * m, head - 0.024, -0.692, 0.108, 0.107, 0.05, '#b8b5a8', 10)
    k.box(1.18 * m, 1.195, -2.391, 0.107, 2.462, 2.105, white)
  }
  k.at(0, 0, -1.35, 0, () => {
    quad(k, -1.16, 1.16, 0.053, 2.382, 0, 'plateGlass:#9baead')
    for (const x of [-1.131, -0.876, 0.342, 0.566, 1.135]) k.box(x, 1.203, 0, 0.054, 2.405, 0.078, paint)
    for (const y of [0.075, 0.737, 2.143, 2.377]) k.box(0, y, 0, 2.327, y < 1 ? 0.141 : 0.052, 0.065, paint)
    leaf(k, -0.267, 1.159, paint)
    k.box(-0.267, 2.266, 0.059, 0.225, 0.109, 0.119, 'light:#eee2b7')
    k.box(0.432, 0.766, 0.076, 0.124, 0.116, 0.089, iron)
    for (const x of [-1, 0.673]) {
      k.box(x, 0.946, 0, 0.153, 0.213, 0.023, white)
      quad(k, x - 0.044, x + 0.044, 0.954, 1.026, 0.015, '#9c4741')
    }
  })
  k.at(0, 0, -1.35, 0, () => newtonTiles(k, 2.359, 2.043))
  k.box(0, 2.437, -2.41, 2.447, 0.095, 2.154, white)
  k.at(0, 0, -3.393, 0, () => {
    for (const m of [-1, 1]) k.box(0.913 * m, 1.18, 0, 0.564, 2.451, 0.112, white)
    k.box(0, 2.261, 0, 1.346, 0.292, 0.115, white)
    k.box(0.585, 1.061, 0, 0.074, 2.116, 0.083, ash)
    leaf(k, -0.167, 0.918, ash)
    k.box(0.447, 0.744, 0, 0.327, 0.144, 0.092, ash)
    k.box(0.447, 0.057, 0, 0.327, 0.121, 0.092, ash)
    k.box(0.447, 1.072, 0, 0.286, 2.127, 0.023, 'glass:#988a71')
  })
}

// The short corridor has red carpet, cream walls and a third glazed door
// at the common room. AccessAble, ground floor corridor photograph.
function corridor(k: Kit) {
  k.box(0, -0.046, -5.927, 1.396, 0.092, 5.024, '#762f32')
  k.box(0, 2.372, -5.927, 1.451, 0.119, 5.063, white)
  k.box(0, 2.304, -5.88, 0.112, 0.048, 1.393, 'light:#f2eddb')
  for (const m of [-1, 1]) {
    k.box(m * 0.684, 1.151, -5.891, 0.093, 2.464, 4.959, white)
    k.box(m * 0.606, 0.063, -5.891, 0.076, 0.13, 4.968, ash)
    k.box(m * 0.599, 1.067, -8.373, 0.09, 2.137, 0.11, ash)
  }
  k.box(-0.631, 1.375, -6.19, 0.063, 1.156, 1.618, ash)
  for (let i = 0; i < 5; i++)
    k.box(-0.589, 1.367, -6.779 + i * 0.29, 0.019, i % 2 ? 0.572 : 0.816, 0.242, i % 2 ? '#657996' : white)
  k.box(0.603, 1.049, -6.183, 0.081, 2.099, 1.033, ash)
  k.at(0, 0, -8.368, Math.PI, () => {
    leaf(k, 0.112, 0.927, ash)
    k.box(-0.47, 1.058, 0, 0.163, 2.116, 0.041, 'glass:#9d9688')
    k.box(0, 2.216, 0, 1.359, 0.178, 0.137, white)
  })
}

export function newtonCourt(k: Kit, base: number, brick: string) {
  const floor = k.ground(portal, 0) + 0.079
  quad(k, -13.5, portal - 1.174, base, 9.5, 0, brick)
  let left = portal + 1.174
  quad(k, portal - 1.174, portal + 1.174, floor + 2.727, 9.5, 0, brick)
  k.at(portal, floor, 0, 0, () => {
    rearLobby(k, brick)
    corridor(k)
  })
  // The single lights alternate with tall French windows. The two large
  // blue roller blinds stop at the transoms, the western one reaches the sill.
  for (const [i, x] of [-1.745, 1.425, 4.595, 7.765, 10.935].entries()) {
    const pair = i % 2 === 1,
      width = pair ? 2.009 : 1.144,
      y = pair ? floor - 0.084 : 6.143,
      top = pair ? 8.674 : 8.394,
      transom = pair ? 7.626 : i === 2 ? 7.878 : 7.632
    const a = x - width / 2,
      b = x + width / 2
    quad(k, left, a, base, 9.5, 0, brick)
    quad(k, a, b, base, y, 0, brick)
    quad(k, a, b, top, 9.5, 0, brick)
    left = b
    for (const side of [a, b]) k.box(side, (y + top) / 2, -0.081, 0.019, top - y, 0.157, brick)
    k.box(x, top, -0.076, width, 0.029, 0.148, '#897155')
    k.at(0, 0, -0.154, 0, () => {
      glazed(k, x, y, width, top - y, {
        frame: iron,
        glass: pane,
        lights: 1,
        transom: (transom - y) / (top - y),
        sill: pair ? '' : steel,
      })
      if (i !== 2) quad(k, a + 0.058, b - 0.058, transom + 0.032, top - 0.057, 0.032, 'glass:#6499af')
      if (i === 4) quad(k, a + 0.058, b - 0.058, y + 0.051, transom - 0.034, 0.032, 'glass:#759bae')
      if (pair) {
        k.box(x, (transom + y) / 2, 0.043, 0.078, transom - y, 0.066, iron)
        k.box(x, transom, 0.057, width, 0.078, 0.047, iron)
        k.box(x, y + 0.189, 0.049, width, 0.373, 0.056, iron)
        for (const m of [-1, 1]) k.box(x + m * 0.069, y + 1.062, 0.106, 0.023, 0.276, 0.068, steel)
      }
    })
  }
  quad(k, left, 13.5, base, 9.5, 0, brick)
  for (const x of [-12.773, -0.088, 9.111]) {
    const y = k.ground(x, 0)
    k.rod(x, y, 0.064, x, 9.134, 0.064, 0.048, iron, 6)
    k.rod(x, 9.134, 0.064, x, 9.419, 0.618, 0.048, iron, 6)
    for (const h of [6.176, 8.947]) k.box(x, h, 0.053, 0.103, 0.059, 0.135, iron)
  }
  // Broad pale lintel behind the service enclosure to the east.
  glazed(k, -11.277, 6.953, 2.813, 1.727, {
    frame: iron,
    glass: pane,
    lights: 3,
    sill: '',
    lintel: 'honedStone:#e0cfad',
  })
  k.box(-9.722, 6.833, 0.196, 6.303, 0.223, 0.392, 'aggregate:#cfc5b0')
}
