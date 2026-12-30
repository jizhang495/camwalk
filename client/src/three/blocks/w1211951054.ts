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
    k.box(0, (floor + low) / 2, 0.029, 1.474, low - floor, 0.265, 'enamel:#545f69')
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
    for (const side of sides) k.box(side * 0.712, (2.017 + low) / 2, 0.188, 0.054, 2.017 - low, 0.067, frame)
    k.box(0, (2.017 + low) / 2, 0.191, 1.419, 2.017 - low, 0.008, 'plateGlass:#83949f')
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

// Faber describes an open kitchen and takeaway on the ground floor.
// Keep the bar and extractor on the same side as the serving hatch.
// The passage at the back and the seating on the left are inferred.
function marketKitchen(k: Kit) {
  const plaster = 'render:#d7c8ad',
    walnut = 'weatheredOak:#6d4c39',
    ivory = '#f3ebd6',
    steel = 'metal:#a6a59e',
    bar = 'enamel:#445058'
  const left = -3.49,
    right = 2.043,
    depth = 4.885
  const width = right - left,
    centre = (left + right) / 2
  k.box(centre, -0.093, -depth / 2 + 0.07, width, 0.186, depth + 0.14, 'honedStone:#a29887')
  k.box(centre, 2.98, -depth / 2, width, 0.159, depth, plaster)
  k.box(centre, 1.45, -depth, width, 3, 0.127, plaster)
  for (const x of [left, right]) {
    k.box(x, 1.45, -depth / 2, 0.109, 3, depth, plaster)
    k.box(x, 0.49, -depth / 2, 0.149, 0.98, depth, walnut)
    k.box(x, 1, -depth / 2, 0.189, 0.042, depth, brass)
  }
  // Two small café tables set along a leather banquette.
  k.box(-3.153, 0.193, -1.771, 0.528, 0.386, 2.965, walnut)
  k.box(-3.153, 0.432, -1.771, 0.533, 0.096, 2.965, '#8c4639')
  k.box(-3.33, 0.773, -1.771, 0.128, 0.639, 2.97, '#833d34', 0, 0, 0.1)
  for (const z of [-0.954, -2.471]) {
    k.cyl(-2.585, 0.734, z, 0.365, 0.365, 0.042, walnut, 16)
    k.cyl(-2.585, 0.362, z, 0.034, 0.057, 0.724, frame, 8)
    k.cyl(-2.585, 0.021, z, 0.175, 0.243, 0.042, frame, 10)
    k.cyl(-1.947, 0.439, z, 0.195, 0.195, 0.044, walnut, 10)
    for (const s of sides) {
      k.rod(-1.793, 0, z + s * 0.147, -1.796, 0.779, z + s * 0.142, 0.021, frame, 5)
      k.rod(-2.109, 0, z + s * 0.153, -2.072, 0.426, z + s * 0.122, 0.021, frame, 5)
    }
    k.box(-1.795, 0.748, z, 0.037, 0.111, 0.342, walnut)
    k.cyl(-2.451, 0.766, z, 0.085, 0.079, 0.019, ivory, 10)
    k.cyl(-2.451, 0.823, z, 0.047, 0.034, 0.095, ivory, 8)
    k.cyl(-2.451, 0.87, z, 0.04, 0.04, 0.005, '#613f32', 8)
    k.box(-2.737, 0.759, z, 0.157, 0.008, 0.237, ivory, 0, 0.16)
  }

  // Counter and return on the window side, with timber inset panels.
  k.box(0.931, 0.478, -2.874, 2.071, 0.956, 0.688, bar)
  k.box(0.931, 0.982, -2.874, 2.142, 0.061, 0.778, stone)
  for (const x of [0.267, 0.928, 1.589]) {
    k.box(x, 0.469, -2.527, 0.603, 0.738, 0.029, walnut)
    k.box(x, 0.469, -2.511, 0.553, 0.676, 0.022, bar)
  }
  k.box(1.656, 0.478, -1.274, 0.612, 0.956, 2.526, bar)
  k.box(1.656, 0.982, -1.237, 0.673, 0.061, 2.492, stone)
  // Stainless prep bench, vent hood and task light behind the pass.
  k.box(0.797, 0.469, -4.523, 2.364, 0.938, 0.589, steel)
  k.box(0.797, 1.505, -4.784, 2.364, 1.144, 0.105, 'enamel:#c0b8a6')
  k.box(0.797, 2.547, -4.6, 1.51, 0.798, 0.433, steel)
  k.box(0.797, 2.115, -4.381, 2.363, 0.348, 0.884, steel)
  k.box(0.797, 1.934, -4.279, 2.218, 0.021, 0.582, frame)
  k.box(0.797, 1.918, -4.104, 2.074, 0.012, 0.033, '!#ffedc8')
  for (const x of [0.227, 0.757, 1.28]) {
    k.cyl(x, 1.016, -4.443, 0.161, 0.142, 0.158, steel, 10)
    k.cyl(x, 1.093, -4.443, 0.17, 0.17, 0.024, frame, 10)
    k.cyl(x, 1.123, -4.443, 0.035, 0.044, 0.04, frame, 6)
  }
  k.box(-1.153, 1.124, -4.746, 1.205, 2.248, 0.193, walnut)
  k.box(-1.153, 1.096, -4.631, 1.042, 2.192, 0.045, frame)
  k.box(-1.153, 1.472, -4.598, 0.763, 1.066, 0.029, 'glass:#49444a')
  k.box(-0.749, 1.031, -4.54, 0.023, 0.356, 0.123, brass)
  // A framed menu, cup stacks, paper cartons and a small till at the pass.
  k.box(-2.617, 1.611, -4.734, 1.127, 1.239, 0.177, walnut)
  k.box(-2.617, 1.611, -4.633, 1.003, 1.11, 0.043, '#293235')
  k.sign(-2.617, 1.969, -4.603, 0.885, 0.153, 'MARKET HOUSE', 'transparent', '#ead5a4', 0, {
    border: false,
    tracking: 0.1,
  })
  for (let i = 0; i < 7; i++) {
    const y = 1.833 - i * 0.096
    rect(k, -3.049, -2.687 + (i % 3) * 0.094, y, y + 0.015, -4.607, ivory)
    rect(k, -2.327, -2.203, y, y + 0.015, -4.607, ivory)
  }
  for (const x of [1.108, 1.219, 1.343]) {
    k.cyl(x, 1.129, -2.787, 0.048, 0.034, 0.239, ivory, 8)
    for (let i = 0; i < 4; i++) k.cyl(x, 1.243 - i * 0.022, -2.787, 0.051, 0.051, 0.009, '#b99668', 8)
  }
  for (let i = 0; i < 3; i++)
    k.box(1.729, 1.055 + i * 0.084, -2.847, 0.334, 0.086, 0.257, '#bc9269', 0, i * 0.083)
  k.box(0.271, 1.051, -2.788, 0.329, 0.079, 0.255, frame)
  k.box(0.271, 1.192, -2.715, 0.347, 0.237, 0.04, dark, -0.178)
  for (const [x, z] of [
    [-2.585, -0.954],
    [-2.585, -2.471],
    [0.429, -2.729],
    [1.413, -2.729],
  ]) {
    k.rod(x, 2.903, z, x, 2.263, z, 0.009, frame, 6)
    k.cyl(x, 2.186, z, 0.077, 0.167, 0.17, brass, 12)
    k.cyl(x, 2.094, z, 0.147, 0.133, 0.025, '!#ffdfa3', 12)
  }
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
  const level = streetThreshold(k, id, face, axes[1], 0.28) + 0.094
  k.at(0, level, 0, 0, () => marketKitchen(k))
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
    if (i === 3) rect(k, x - radius, x + radius, floor, spring + radius, 0.018, '#2e2723')
    else {
      // Carry the curved soffit through to the plaster face inside.
      k.at(0, 0, 0, Math.PI, () =>
        punched(
          k,
          [-b, -a],
          [base, 3.121],
          0.113,
          -x,
          [{ y: floor, w: 2 * radius, h: spring + radius - floor, rise: radius, steps: 16 }],
          'render:#d7c8ad',
          0.13,
          frame
        )
      )
      const z = i === 1 ? -0.061 : 0.176
      ring(k, x, spring, z, 0, radius, 'plateGlass:#83949f', 16, Math.PI)
      ring(k, x, spring, z + 0.012, radius - 0.049, radius, frame, 16, Math.PI)
    }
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
    } else if (i === 1) {
      // Slim paired glass leaves set back from the line of the windows.
      const high = spring - level
      k.box(x, level + high / 2, -0.061, 1.435, high, 0.008, 'plateGlass:#9ab3ba')
      for (const s of sides) {
        k.box(x + s * 0.698, level + high / 2, -0.056, 0.078, high, 0.077, frame)
        k.box(x + s * 0.019, level + high / 2, -0.058, 0.03, high, 0.048, frame)
        const pull = x + s * 0.117
        for (const z of [0.031, -0.15]) k.rod(pull, 1.014, z, pull, 1.452, z, 0.014, brass, 8)
        for (const y of [1.051, 1.418]) k.rod(pull, y, -0.15, pull, y, 0.031, 0.013, brass, 8)
      }
      k.box(x, spring, -0.061, 1.469, 0.06, 0.071, frame)
      k.box(x, level + 0.041, -0.061, 1.469, 0.082, 0.072, frame)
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
  shopOpenings: [{ from: [129.56, -197.33], to: [129.06, -189.07], span: [0.087, 0.74], head: 2.845 }],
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
