import { streetThreshold } from '../coreFrontage'
import { buildingLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { flatArch } from '../regional/jesusLaneHouses'
import { block, punched, rect, ring, sweep } from '../regional/judgeParts'
import { sash } from '../regional/trumpingtonRowParts'
import { opening } from './botolphMasonry'
import { sashWindow } from './sashWindow'
import type { BuildingDetail, Elevation } from './types'

// Smb1001, 9 October 2022. The north arch is next to iMobile. The small
// private door and its two steps are at the opposite end, beside M&S.
// https://commons.wikimedia.org/wiki/File:12_Market_Hill,_Cambridge.jpg
const id = 'w1211951054'
const paint = 'paintedStock:#c88368',
  trim = 'enamel:#696f77',
  frame = 'enamel:#303036',
  dark = '#18181a',
  brass = 'metal:#d7b87e',
  stone = 'honedStone:#b7aa99',
  sides = [-1, 1]

function upper(k: Kit, w: number, h: number) {
  const front = 0.178,
    depth = 0.147,
    bay = w / 3
  const lights = [
    { y: 4.335, w: 1.35, h: 2.244 },
    { y: 7.74, w: 1.297, h: 1.864 },
    { y: 10.845, w: 1.145, h: 0.917 },
  ]
  for (const i of [-1, 0, 1]) {
    const x = i * bay
    punched(k, [x - bay / 2, x + bay / 2], [4.18, h], front, x, lights, paint, depth)
    k.at(0, 0, front, 0, () => {
      for (const [row, light] of lights.entries()) {
        const o = opening(x, light.w, light.y, light.y + light.h, depth)
        flatArch(k, o, 0.201, 0.065, 'paintedStock:#c17d63')
        // The lower left pair has dark slatted blinds. Instanced panes
        // use the shared glass shader's distance-filtered Venetian detail.
        if (row === 0 && i < 1) {
          sashWindow(k, x, o.sill + light.h / 2, -depth, o.w, light.h, 3, '#edeae6')
        } else {
          sash(k, o, {
            glass: row === 2 ? 'glass:#38475c' : 'glass:#84909e',
            frame: '#edeae6',
            up: row === 2 ? 1 : 2,
            sill: '',
          })
        }
        if (row === 0) {
          block(k, [x - o.w / 2, x + o.w / 2], [o.head - 0.119, o.head], [-0.103, -0.042], '#c4bfba', 'fu')
          rect(k, x - o.w / 2, x + o.w / 2, o.head - 0.136, o.head - 0.119, -0.049, frame)
        }
        block(k, [x - o.w / 2, x + o.w / 2], [o.sill - 0.01, o.sill], [-depth, 0], paint, 't')
      }
    })
  }

  const l = -w / 2,
    r = w / 2
  block(k, [l, r], [4.18, h], [0, front], paint, 'lr')
  for (const y of [7.648, 10.762]) {
    block(k, [l, r], [y - 0.744, y - 0.04], [front, front + 0.053], paint, 'flr')
    for (const line of [y - 0.744, y]) {
      block(k, [l, r], [line - 0.04, line], [front, front + 0.092], 'paintedStock:#945345', 'flrtu')
    }
  }
  // Moulded cornice under seven alternating lengths of parapet.
  sweep(
    k,
    l,
    r,
    [
      [front, 12.119],
      [0.205, 12.157],
      [0.205, 12.193],
      [0.293, 12.273],
      [0.293, 12.35],
      [0.329, 12.35],
      [0.329, 12.392],
      [front, 12.392],
    ],
    paint
  )
  block(k, [l, r], [12.392, 12.443], [0.17, 0.346], 'metal:#9b9586', 'flrtu')
  const cuts = [-0.5, -0.417, -0.263, -0.087, 0.074, 0.25, 0.411, 0.5]
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1] * w,
      b = cuts[i] * w,
      top = h + (i % 2 ? 0.137 : 0)
    if (i % 2) block(k, [a, b], [12.443, top], [-0.21, 0.196], paint, 'flrb')
    block(k, [a - 0.012, b + 0.012], [top, top + 0.069], [-0.231, 0.216], stone, 'flrtub')
  }
}

// The left window looks into the dining room. The shorter right display
// sits on a painted counter. Keep the small fittings behind one glass pane.
function display(k: Kit, x: number, counter: boolean, floor: number) {
  const low = counter ? 1.453 : floor + 0.162
  k.at(x, 0, 0, 0, () => {
    rect(k, -0.737, 0.737, floor, low, 0.16, 'enamel:#545f69')
    if (counter) {
      k.box(0, low, 0.142, 1.491, 0.055, 0.246, frame)
      for (const [u, h, colour] of [
        [-0.41, 0.181, '#d1cfbd'],
        [0.228, 0.224, '#817062'],
        [0.396, 0.275, '#9a977d'],
        [0.528, 0.174, '#d7d2c7'],
      ] as const) {
        k.cyl(u, low + h / 2 + 0.026, 0.109, 0.047, 0.038, h, colour, 8)
        k.cyl(u, low + h + 0.045, 0.109, 0.019, 0.029, 0.045, frame, 6)
      }
      for (const u of [-0.617, -0.158, 0.12]) k.box(u, 1.696, 0.064, 0.025, 0.404, 0.029, brass)
    } else {
      for (const u of [-0.453, 0.272]) k.box(u, 1.013, 0.069, 0.061, 1.867, 0.098, '#786049')
      k.box(0, 0.739, 0.12, 1.337, 0.068, 0.135, '#997d60')
      k.box(-0.07, 1.476, 0.138, 0.32, 0.424, 0.025, '#ddd1b1')
      for (const y of [1.37, 1.413, 1.456, 1.496, 1.578])
        rect(k, -0.18, y > 1.5 ? 0 : 0.044, y, y + 0.017, 0.154, '#6f6050')
    }
    rect(k, -0.716, 0.716, low + 0.022, 2.033, 0.191, 'plateGlass:#83949f')
    k.box(0, 2.019, 0.197, 1.459, 0.062, 0.05, frame)
  })
}

function privateDoor(k: Kit, x: number, floor: number) {
  k.at(x, floor, 0, 0, () => {
    for (const s of sides) {
      const u = 0.335 * s
      k.box(u, 1.333, 0.058, 0.662, 1.962, 0.072, '#3e3833')
      for (const [y, height] of [
        [0.824, 0.653],
        [1.542, 0.554],
        [2.036, 0.187],
      ]) {
        for (const t of sides) {
          const a = u + 0.142 * t
          rect(k, a - 0.111, a + 0.111, y - height / 2, y + height / 2, 0.102, '#1f1e1e')
          rect(k, a - 0.092, a + 0.092, y - height / 2 + 0.022, y + height / 2 - 0.018, 0.107, '#403b36')
        }
      }
      k.box(u, 0.424, 0.099, 0.654, 0.133, 0.024, brass)
    }
    k.box(-0.289, 1.2, 0.132, 0.316, 0.096, 0.029, brass)
    k.box(-0.289, 1.2, 0.151, 0.258, 0.024, 0.008, dark)
    k.box(-0.073, 1.619, 0.149, 0.131, 0.031, 0.079, brass)
    for (const i of [0, 1])
      k.box(0, i * 0.166 + 0.078, 0.181 - i * 0.056, 1.456, 0.177, 0.29 - i * 0.112, stone)
  })
}

function shop(k: Kit, face: Elevation) {
  const w = face.w,
    l = -w / 2,
    r = w / 2,
    base = k.scope === 'district' ? wallFooting(face.a, face.b, buildingLevel(id), -0.04) : 0,
    front = 0.276,
    spring = 2.017,
    radius = 0.735
  // Four distinct, round-headed bays. The second, dark vestibule is the
  // public entrance. Its neighbour on the right is the serving window.
  const axes = [-2.557, -0.707, 1.148, 2.996]
  for (const [i, x] of axes.entries()) {
    const floor = streetThreshold(k, id, face, x, 0.28)
    const a = i === 0 ? l : (axes[i - 1] + x) / 2,
      b = i === axes.length - 1 ? r : (axes[i + 1] + x) / 2
    punched(
      k,
      [a, b],
      [base, 3.311],
      front,
      x,
      [{ y: floor, w: 2 * radius, h: spring + radius - floor, rise: radius, steps: 16 }],
      trim,
      front - 0.017,
      frame
    )
    rect(k, x - radius, x + radius, floor, spring + radius, 0.018, i === 1 ? '#151418' : '#2e2723')
    ring(k, x, spring, 0.296, radius, radius + 0.15, '#747981', 16, Math.PI)
    ring(k, x, spring, 0.3, radius + 0.132, radius + 0.151, frame, 16, Math.PI)
    for (const s of sides) {
      const u = x + (radius + 0.076) * s
      block(k, [u - 0.076, u + 0.076], [base, spring], [0.266, 0.304], trim)
      block(k, [u - 0.089, u + 0.089], [base, floor + 0.267], [0.269, 0.323], '#515660')
      block(k, [u - 0.087, u + 0.087], [spring - 0.17, spring], [0.269, 0.319], '#717781')
      rect(k, u + 0.061 * s - 0.008, u + 0.061 * s + 0.008, floor + 0.267, spring - 0.17, 0.308, '#b6b4af')
    }
    if (i === 0 || i === 2) {
      display(k, x, i === 2, floor)
      ring(k, x, spring, 0.176, 0, radius, 'glass:#3a4042', 16, Math.PI)
      ring(k, x, spring, 0.188, radius - 0.049, radius, frame, 16, Math.PI)
    } else if (i === 1) {
      // A shallow lobby behind the arch, stopping at the solid shell.
      for (const s of sides) {
        const u = x + s * 0.61
        k.box(u, 1.068, 0.077, 0.077, 2.136, 0.068, '#453933')
        k.box(u, 1.068, 0.146, 0.019, 0.414, 0.078, brass)
      }
      k.box(x, floor + 0.04, 0.153, 1.462, 0.084, 0.307, '#897771')
      k.box(x, floor + 0.09, 0.142, 1.417, 0.017, 0.185, dark)
    } else {
      privateDoor(k, x, floor)
      k.sign(x + 0.817, 1.87, 0.329, 0.17, 0.105, '12a', 'transparent', '#e5dfce', 0, {
        border: false,
        weight: 400,
        height: 0.9,
      })
    }
  }

  block(k, [l, r], [base, 4.161], [0, front], trim, 'lr')
  block(k, [l, r], [3.284, 4.18], [0, 0.316], '#696e74', 'flrtu')
  for (const y of [3.286, 4.151]) k.box(0, y, 0.321, w, 0.042, 0.072, frame)
  k.box(0, 4.013, 0.363, 4.384, 0.067, 0.094, 'metal:#efe1af')
  k.sign(0, 3.727, 0.339, 4.61, 0.466, 'MARKET HOUSE', 'transparent', '#ffdfa0', 0, {
    weight: 400,
    font: 'Arial, sans-serif',
    tracking: 0.27,
    border: false,
    height: 0.91,
    raised: true,
    pixelsPerMetre: 332,
  })
  // Two small ventilators under the fascia and the pair of dark fittings
  // either side. Keep the mesh behind the painted edges of the openings.
  for (const x of [-1.57, 0.298]) {
    rect(k, x - 0.102, x + 0.102, 2.927, 3.057, 0.282, '#35282a')
    for (const y of [2.954, 2.99, 3.026]) rect(k, x - 0.101, x + 0.101, y, y + 0.013, 0.29, '#966d57')
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 0.039
      rect(k, u - 0.006, u + 0.006, 2.927, 3.057, 0.296, '#82614e')
    }
  }
  for (const s of sides) {
    k.cyl(s * 3.46, 3.095, 0.319, 0.073, 0.088, 0.097, frame, 10, Math.PI / 2)
    const x = s * (w / 2 - 0.182)
    for (const [y, width, height, projection] of [
      [3.52, 0.203, 0.386, 0.355],
      [3.804, 0.262, 0.252, 0.411],
      [4.025, 0.365, 0.307, 0.473],
      [4.213, 0.429, 0.084, 0.534],
    ])
      block(
        k,
        [x - width / 2, x + width / 2],
        [y - height / 2, y + height / 2],
        [0.135, projection],
        trim,
        'flrtu'
      )
    k.box(x, 4.028, 0.485, 0.279, 0.207, 0.034, '#515059')
  }
}

export default {
  id,
  name: 'Market House',
  aliases: ['12 market hill'],
  view: [120, -191.5, 129.31, -193.2, 4.72],
  facade(k, face) {
    if (face.x > 130 || Math.sin(face.yaw) > -0.99) return false
    upper(k, face.w, face.h)
    shop(k, face)
    return true
  },
} satisfies BuildingDetail
