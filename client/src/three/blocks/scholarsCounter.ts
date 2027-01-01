import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { cup } from '../regional/shopProps'
import { panel } from '../regional/westCambridgeLabs'

// Scholars Brew in the Hauser Forum. Giulio Orlandi's undated photograph
// shows the strips of salvaged board, the two hatches and the planted divider.
// https://grub.cam/west-cambridge/scholars-brew
// https://www.em.admin.cam.ac.uk/news/scholars-brew-cafe-opening-tuesday-20-january
const dark = 'enamel:#242528',
  metal = 'metal:#bcbcb3',
  lamp = '!#fff2ce',
  ivory = '#eee7d8',
  slate = 'glass:#3f5361',
  ledge = 0.903

function joinery(k: Kit) {
  const oak = ['#82614c', '#ab805d', '#c39d74', '#9b7d6a', '#bc9471']
  // V along the boards. The pale section of floor ends before the
  // existing hall tables, which stand just inside the perimeter glass.
  for (let i = 0; i < 40; i++) {
    const l = -4.977 + i * 0.242,
      r = l + 0.241
    sheet(
      k,
      [
        [l, 0.012, 5.86],
        [r, 0.012, 5.86],
        [r, 0.012, 1.706],
        [l, 0.012, 1.706],
      ],
      'weatheredOak:' + oak[(i * 7) % 5]
    )
  }
  k.box(-0.485, 0.422, 2.061, 8.865, 0.844, 0.709, '#695040')
  k.box(-0.485, 0.058, 2.424, 8.877, 0.092, 0.029, metal)
  k.box(-0.485, ledge - 0.029, 2.048, 8.993, 0.058, 0.861, 'honedStone:#e0daca')
  const courses = [
    [-4.912, -3.414, -2.726, -1.354, -0.561, 1.694, 2.7, 3.937],
    [-4.912, -3.081, -1.525, -0.892, 0.315, 1.327, 2.778, 3.937],
    [-4.912, -3.621, -2.128, -0.584, 1.696, 2.894, 3.937],
    [-4.912, -2.968, -1.691, 0.027, 1.62, 2.352, 3.937],
  ]
  for (const [i, cuts] of courses.entries()) {
    const y = 0.103 + i * 0.184
    for (let j = 1; j < cuts.length; j++) {
      const l = cuts[j - 1] + 0.003,
        r = cuts[j] - 0.002
      const blue = (i === 0 && j === 5) || (i === 1 && j === 1) || (i === 2 && j === 3)
      const red = (i === 1 && j === 3) || (i === 3 && j === 4)
      const finish = blue ? '#36586f' : red ? '#853e33' : 'weatheredOak:' + oak[(j * 2 + i * 3) % 5]
      sheet(
        k,
        [
          [r, y, 2.426],
          [r, y + 0.181, 2.426],
          [l, y + 0.181, 2.426],
          [l, y, 2.426],
        ],
        finish
      )
    }
  }
}

function back(k: Kit) {
  for (const s of [-1, 1]) k.box(s * 5.21, 1.308, 0.831, 0.102, 2.655, 1.332, 'aggregate:#666963')
  k.box(0, 1.394, 0.163, 10.46, 2.82, 0.157, 'aggregate:#595b55')
  for (const x of [-2.136, 4.427]) {
    k.box(x, 1.099, 0.276, 1.105, 2.214, 0.102, '#ffe9c7')
    k.box(x + 0.261, 1.123, 0.342, 0.046, 1.692, 0.021, metal)
    for (const s of [-1, 1]) k.box(x + s * 0.551, 1.111, 0.312, 0.049, 2.219, 0.154, metal)
    k.box(x, 2.207, 0.31, 1.139, 0.058, 0.153, metal)
  }
  for (const x of [-3.817, 1.074]) {
    k.box(x, 0.437, 0.57, x < 0 ? 2.189 : 4.873, 0.867, 0.611, dark)
    k.box(x, 0.888, 0.606, x < 0 ? 2.227 : 4.913, 0.052, 0.681, metal)
  }
  // The price strips change. Keep the slats, lettering and menu categories.
  for (const [j, labels] of [
    ['CAPPUCCINO', 'FLAT WHITE', 'LATTE', '', 'CORTADO', 'AMERICANO', 'ESPRESSO', 'DOUBLE ESPRESSO'],
    ['HOT CHOCOLATE', '', 'ICED LATTE', '', 'ICED MOCHA', 'FRAPPES', '', 'CHAI'],
  ].entries()) {
    const u = -4.458 + j * 1.129
    for (const [i, label] of labels.entries()) {
      const y = 2.422 - i * 0.111,
        w = Math.min(0.963, 0.057 * label.length)
      k.box(u, y, 0.306, 1.093, 0.078, 0.051, '#5d4939')
      if (label)
        k.sign(u - 0.501 + w / 2, y, 0.346, w, 0.086, label, 'transparent', ivory, 0, {
          font: 'Arial,sans-serif',
          height: 0.862,
          border: false,
          tracking: 0.046,
        })
    }
  }
  k.box(0, 2.793, 1.387, 10.574, 0.319, 2.464, '#ede6d8')
  k.box(0, 2.913, 2.477, 10.581, 0.574, 0.309, '#9caeab')
  k.box(0, 3.084, 2.621, 10.601, 0.277, 0.203, '#c1ccc4')
  for (let i = 0; i < 9; i++) {
    const u = (i - 4) * 1.169
    k.cyl(u, 2.617, 2.474, 0.043, 0.043, 0.027, lamp, 7)
    k.cyl(u, 2.618, 0.904, 0.08, 0.081, 0.036, lamp, 8)
  }
  for (const x of [-3.496, 0.14, 3.651]) k.box(x, 2.782, 2.669, 0.146, 0.162, 0.112, ivory, 0.123)
}

function drinks(k: Kit) {
  // Steel espresso machine, two hoppers and a pair of inclined till screens.
  k.box(-4.326, 1.26, 1.978, 1.14, 0.635, 0.647, 'metal:#808887')
  k.box(-4.326, 0.954, 1.973, 1.18, 0.107, 0.705, dark)
  k.box(-4.326, 1.523, 2.296, 1.094, 0.049, 0.107, metal)
  for (let i = 0; i < 5; i++) cup(k, -4.736 + i * 0.196, 1.622, 2.062, 0.069, 0.059, 0.096, ivory)
  for (const u of [-3.647, -3.334]) {
    k.box(u, 1.075, 1.909, 0.264, 0.351, 0.296, dark)
    k.cyl(u, 1.352, 1.922, 0.148, 0.081, 0.231, 'glass:#5d524a', 8)
    k.cyl(u, 1.476, 1.922, 0.156, 0.154, 0.029, dark, 8)
    panel(k, u, 1.125, 2.062, 0.173, 0.074, ivory)
  }
  for (const u of [-2.892, -1.949]) {
    k.box(u, 0.928, 2.213, 0.208, 0.048, 0.178, dark)
    k.box(u, 1.069, 2.204, 0.048, 0.251, 0.054, dark)
    k.box(u, 1.194, 2.224, 0.367, 0.209, 0.052, dark, -0.132)
    k.box(u, 1.193, 2.263, 0.318, 0.17, 0.022, slate, -0.132)
  }
  cup(k, -2.206, 0.978, 2.292, 0.142, 0.068, 0.15, '#ba8e6a', 8)
  for (let j = 0; j < 3; j++)
    cup(k, -2.584, 0.961 + j * 0.089, 2.235, 0.109, 0.108, 0.089, j === 1 ? '#ac4543' : metal, 8)
}

function casework(k: Kit, u: number, w: number, cakes: boolean) {
  const h = 0.704
  k.box(u, ledge + 0.039, 2.019, w, 0.073, 0.581, cakes ? metal : dark)
  panel(k, u, ledge + h / 2, 2.304, w, h, 'plateGlass:#b3c9c7')
  for (const s of [-1, 1]) {
    k.box(u + s * (w / 2 - 0.018), ledge + h / 2, 2.306, 0.022, h, 0.028, metal)
    if (!cakes) k.box(u + s * (w / 2 - 0.018), ledge + h / 2, 1.753, 0.041, h, 0.041, dark)
  }
  for (let i = 0; i < 3; i++) {
    const y = ledge + h - i * 0.224
    k.box(u, y, 2.014, w, 0.021, 0.591, metal)
    if (!i) continue
    for (let j = -1; j < 2; j++) {
      const x = u + j * w * 0.314
      k.box(x, y + 0.027, 2.03, w * 0.288, 0.026, 0.438, ivory)
      if (cakes) {
        cup(k, x, y + 0.097, 2.038, 0.145, 0.152, 0.107, i === 1 ? '#ab754d' : '#845036', 7)
        cup(k, x, y + 0.15, 2.038, 0.151, 0.151, 0.036, ivory, 7)
      } else {
        for (const s of [-1, 1])
          k.box(x + s * 0.114, y + 0.106, 2.037, 0.172, 0.125, 0.251, (i + j + s) % 2 ? '#9f4d49' : '#85936c')
      }
      k.box(x, y + 0.049, 2.251, 0.143, 0.088, 0.026, slate, -0.213)
    }
  }
}

export function scholarsCounter(k: Kit) {
  joinery(k)
  back(k)
  drinks(k)
  casework(k, -0.54, 1.301, true)
  casework(k, 1.015, 1.713, false)
  for (let j = 0; j < 4; j++)
    cup(
      k,
      0.584 + j * 0.192,
      1.727,
      2.011,
      0.087,
      0.061,
      0.239,
      ['#8d413c', '#85936c', '#ba8e6a', '#9c6f41'][j],
      6
    )
  // Wheeled hedge between the queue and the loose chairs.
  k.at(0.084, 0, 3.921, 0.074, () => {
    for (const s of [-1, 1])
      for (const d of [-1, 1]) k.cyl(s * 0.696, 0.048, d * 0.154, 0.041, 0.041, 0.036, metal, 6, Math.PI / 2)
    k.box(0, 0.357, 0, 1.46, 0.544, 0.398, '#634735')
    for (let j = -6; j <= 6; j++)
      k.box(j * 0.111, 0.351, 0.202, 0.106, 0.534, 0.038, j % 3 ? '#916948' : '#855f46')
    k.box(0, 0.623, 0, 1.52, 0.055, 0.457, '#845b42')
    k.box(0, 0.903, 0, 1.406, 0.522, 0.378, 'foliage:#47603a')
  })
}
