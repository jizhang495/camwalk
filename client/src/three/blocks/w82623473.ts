import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { rigid, type Kit } from '../kit'
import { climber, creeper } from '../regional/newnhamPlanting'
import { glazed, pave, sheet, threshold, walls } from '../regional/placeParts'
import { dining, roomAt } from '../regional/places/plans/orchardTeaGarden'
import { bead, cup, disc } from '../regional/shopProps'
import { shedDoor, shedRoof } from './sheepsGreen'
import type { BuildingDetail } from './types'

// The Orchard, 47 Mill Way. The dark boards and the room fittings follow
// Inclume's refurbishment photographs. The two lawn views in the catalogue
// are earlier and locate the hatch, low red roofs and return in the plan.
const trim = '#322f29',
  paint = '#354d48',
  timber = '#563e2d',
  liner = '#ede7d8',
  roofing = 'ribbedMetal:#89392c',
  eave = 2.46

// Thin overlapping boards break the highlights along the sunny return.
// V is horizontal, with the wood grain. Stop at the opening, even inside.
function boards(k: Kit, l: number, r: number, base: number, top: number) {
  k.box((l + r) / 2, (top + base) / 2, -0.073, r - l, top - base, 0.145, trim)
  for (let h = top, i = 0; h > base + 0.005; h -= 0.205, i++) {
    const a = Math.max(h - 0.205, base)
    sheet(
      k,
      [
        [l, a, 0.038],
        [l, h, 0.006],
        [r, h, 0.006],
        [r, a, 0.038],
      ],
      i % 4 ? 'weatheredOak:#484647' : 'weatheredOak:#54514d'
    )
    sheet(
      k,
      [
        [l, a, 0],
        [l, a, 0.038],
        [r, a, 0.038],
        [r, a, 0],
      ],
      trim
    )
  }
}

function windowPair(k: Kit, x: number, y: number, w = 1.62) {
  k.at(0, 0, 0.053, 0, () =>
    glazed(k, x, y, w, 1.01, { frame: paint, sill: trim, glass: 'glass:#384943', transom: 0.5 })
  )
}

function trellis(k: Kit, x: number, width: number, foot: number) {
  for (let i = 0; i <= 4; i++)
    k.box(x + width * (i / 4 - 0.5), foot + 1.12, 0.091, 0.026, 2.18, 0.036, '#776049')
  for (let j = 0; j < 9; j++) k.box(x, foot + 0.15 + j * 0.25, 0.109, width, 0.024, 0.03, '#816f55')
  climber(k, 47, [x - width / 2, x + width / 2], () => foot + 2.19, [], creeper, { z: 0.12, foot })
}

function planter(k: Kit, x: number, z: number) {
  rigid(k, k.ground(x, z), () => {
    cup(k, x, 0.252, z, 0.245, 0.162, 0.54, '#d4c5ad', 10)
    cup(k, x, 0.512, z, 0.258, 0.258, 0.052, '#e7d7b9', 10)
    cup(k, x, 0.537, z, 0.219, 0.219, 0.01, '#443728', 10)
    for (let i = 0; i < 14; i++) {
      const c = Math.cos(2.4 * i),
        s = Math.sin(2.4 * i),
        d = 0.16 + (i % 4) * 0.07,
        y = 1.41 - (i % 4) * 0.17
      for (const side of [-1, 1])
        k.tri(
          [x, 0.53, z],
          [x + d * c * 0.6 + side * 0.07 * s, y - 0.18, z + d * s * 0.6 - side * 0.07 * c],
          [x + d * c, y, z + d * s],
          i % 3 ? '#456438' : '#697f48'
        )
      if (i % 2) bead(k, x + d * c, y, z + d * s, 0.058, 0.059, 0.065, i % 3 ? '#b34f40' : '#eec39b')
    }
  })
}

function screen(k: Kit, width: number, base: number) {
  boards(k, -width / 2, -2.32, base, eave)
  boards(k, 3.32, width / 2, base, eave)
  k.box(0.5, 2.335, -0.036, 5.74, 0.25, 0.268, trim)
  for (const x of [-2.32, -1.38, -0.44, 1.44, 2.38, 3.32])
    k.box(x, (2.24 + base) / 2, -0.032, 0.111, 2.24 - base, 0.18, paint)
  for (const x of [-1.85, -0.91, 1.91, 2.85]) {
    k.box(x, (0.31 + base) / 2, -0.05, 0.88, 0.31 - base, 0.14, paint)
    k.box(x, 1.249, -0.028, 0.865, 1.91, 0.011, 'plateGlass:#a1b7be')
    for (let i = 0; i <= 5; i++) k.box(x, 0.31 + 0.375 * i, -0.03, 0.856, 0.032, 0.071, paint)
    for (const s of [-1, 1]) k.box(x + s * 0.141, 1.249, -0.03, 0.026, 1.88, 0.074, paint)
  }
  // A framed garden menu. The current menu and opening hours vary.
  k.box(4.08, 1.61, 0.077, 0.67, 1.05, 0.082, paint)
  k.sign(4.08, 1.964, 0.124, 0.56, 0.18, 'THE ORCHARD', '#f1eadb', '#274736', 0, { font: 'Georgia' })
  k.box(4.08, 1.467, 0.122, 0.56, 0.715, 0.012, '#f1eadb')
  for (let i = 0; i < 6; i++) k.box(4.08, 1.751 - i * 0.105, 0.132, i % 2 ? 0.29 : 0.38, 0.018, 0.01, '#776e59')
  trellis(k, -3.81, 1.41, -0.07)
}

// All the furniture has its own level. The ground rises across the room
// and a single floor at the building median would leave a step at the door.
function layTable(k: Kit) {
  k.box(0, 0.74, 0, 0.84, 0.063, 0.82, liner)
  k.box(0, 0.039, 0, 0.51, 0.065, 0.46, timber)
  k.cyl(0, 0.39, 0, 0.074, 0.092, 0.69, timber, 8)
  for (const s of [-1, 1]) {
    k.box(0, 0.591, s * 0.406, 0.84, 0.271, 0.021, '#e4dbca')
    k.box(s * 0.414, 0.591, 0, 0.02, 0.271, 0.802, '#e4dbca')
    k.box(0, 0.46, s * 0.622, 0.425, 0.05, 0.417, timber)
    k.box(0, 0.916, s * 0.853, 0.422, 0.084, 0.034, timber)
    for (const t of [-1, 1]) {
      k.box(t * 0.174, 0.218, s * 0.46, 0.035, 0.48, 0.035, timber)
      k.box(t * 0.174, 0.461, s * 0.822, 0.034, 0.972, 0.034, timber, s * 0.064)
    }
    for (let j = -2; j <= 2; j++) k.box(j * 0.057, 0.686, s * 0.83, 0.018, 0.415, 0.018, timber, s * 0.11)
    cup(k, -0.21 * s, 0.782, 0.231 * s, 0.08, 0.06, 0.023, '#fff4df', 9)
    cup(k, -0.21 * s, 0.832, 0.231 * s, 0.05, 0.034, 0.078, '#f4ead9', 9)
  }
  cup(k, 0, 0.861, 0, 0.036, 0.054, 0.18, paint, 8)
  for (const x of [-0.069, 0, 0.069]) {
    k.rod(0, 0.95, 0, x, 1.076, x / 2, 0.005, '#69824b', 4)
    bead(k, x, 1.088, x / 2, 0.043, 0.046, 0.045, x ? '#f9e8da' : '#e2a295')
  }
}

function settee(k: Kit) {
  k.box(0, 0.247, 0, 2.08, 0.171, 0.78, timber)
  for (const s of [-1, 1]) {
    k.box(s * 0.477, 0.403, 0.053, 0.938, 0.171, 0.698, '#cdbfa2')
    k.box(s * 0.477, 0.675, -0.271, 0.936, 0.481, 0.151, '#e0d5bc', -0.16)
    k.box(s * 0.99, 0.594, 0, 0.099, 0.06, 0.79, timber)
    for (const z of [-0.337, 0.337]) k.box(s * 0.99, 0.289, z, 0.082, 0.628, 0.073, timber)
  }
  for (let i = -6; i <= 6; i++) k.box(i * 0.157, 0.571, -0.386, 0.062, 0.723, 0.045, timber)
}

function dresser(k: Kit) {
  k.box(0, 0.422, 0, 1.602, 0.904, 0.438, timber)
  k.box(0, 1.295, -0.163, 1.6, 0.862, 0.052, '#402e23')
  for (const y of [0.886, 1.29, 1.713]) k.box(0, y, -0.019, 1.64, 0.051, 0.401, timber)
  for (const x of [-0.763, 0, 0.763]) k.box(x, 1.29, -0.014, 0.058, 0.831, 0.378, timber)
  const covers = ['#725143', '#6b806e', '#a17548', '#5a3630', '#a79d85', '#535744']
  for (const side of [-1, 1])
    for (let i = 0; i < 11; i++) {
      const h = 0.205 + (i % 4) * 0.032
      k.box(side * (0.074 + i * 0.056), 1.315 + h / 2, 0.016, 0.05, h, 0.243, covers[i % covers.length])
      if (i % 2) cup(k, side * (0.074 + i * 0.056), 0.951, 0.082, 0.051, 0.033, 0.086, liner, 7)
    }
}

// The venue describes pictures of past visitors in both dining rooms.
// Keep the portraits small and anonymous, mounted in dark wood.
function picture(k: Kit, x: number, y: number, facing: number) {
  k.box(x, y, 0.022, 0.452, 0.54, 0.049, timber)
  k.box(x, y, 0.051, 0.405, 0.493, 0.012, '#d8cdb5')
  k.box(x, y + 0.016, 0.059, 0.303, 0.368, 0.008, '#a29c8e')
  const ink = facing > 0 ? '#564d40' : '#353334'
  disc(k, x, y + 0.083, 0.066, 0.077, ink, 9)
  disc(k, x + facing * 0.021, y + 0.065, 0.069, 0.061, '#cbbc9d', 9)
  sheet(
    k,
    [
      [x - 0.139, y - 0.164, 0.067],
      [x + 0.137, y - 0.164, 0.067],
      [x + 0.086, y - 0.026, 0.067],
      [x + 0.036, y + 0.008, 0.067],
      [x - 0.091, y - 0.014, 0.067],
    ],
    ink
  )
  k.box(x, y - 0.207, 0.061, 0.139, 0.013, 0.008, '#75664d')
}

function ceiling(k: Kit) {
  const l = -2.57,
    r = 4.55,
    mid = (l + r) / 2
  k.box(mid, 1.17, -4.81, r - l, 2.86, 0.14, liner)
  for (const x of [l, r]) {
    k.box(x + (x === l ? -0.065 : 0.065), 1.03, -2.46, 0.13, 2.58, 4.66, liner)
    sheet(
      k,
      [
        [x, 2.31, -0.16],
        [x, 3.09, -2.94],
        [x, 2.57, -4.75],
        [x, 2.31, -4.75],
      ],
      liner
    )
    for (const [z, top] of [
      [-0.28, 2.33],
      [-1.59, 2.71],
      [-2.94, 3.03],
      [-4.65, 2.57],
    ])
      k.box(x, (top - 0.26) / 2, z, 0.084, top + 0.26, 0.098, trim)
    k.at(x, 0, -2.94, x === l ? Math.PI / 2 : -Math.PI / 2, () => {
      picture(k, -0.684, 1.787, 1)
      picture(k, 0.728, 1.797, -1)
    })
  }
  k.at(0, 0, -4.74, 0, () => {
    for (const x of [-1.927, 1.89, 2.835, 3.897]) picture(k, x, 1.981, x > 2.5 && x < 3.5 ? 1 : -1)
  })
  for (const x of [-2.51, -1.36, -0.424, 1.41, 2.37, 3.31, 4.488]) {
    k.box(x, 1.166, -4.724, 0.102, 2.91, 0.074, trim)
    k.box(x, 2.657, -1.55, 0.102, 0.124, 2.93, trim, 0.274)
    k.box(x, 2.794, -3.84, 0.102, 0.124, 1.91, trim, -0.28)
  }
  sheet(
    k,
    [
      [l, 2.31, -0.16],
      [r, 2.31, -0.16],
      [r, 3.09, -2.94],
      [l, 3.09, -2.94],
    ],
    liner
  )
  sheet(
    k,
    [
      [l, 3.09, -2.94],
      [r, 3.09, -2.94],
      [r, 2.57, -4.75],
      [l, 2.57, -4.75],
    ],
    liner
  )
  k.box(mid, 3, -2.94, r - l, 0.151, 0.145, trim)
  k.box(mid, 2.491, -4.71, r - l, 0.139, 0.097, trim)
  for (const x of [-1.84, 2.84]) {
    k.box(x, 2.715, -1.6, 0.73, 0.071, 1.36, trim, 0.274)
    k.box(x, 2.667, -1.61, 0.629, 0.04, 1.252, 'light:#d5e6e4', 0.274)
    k.cyl(x, 2.728, -2.94, 0.009, 0.009, 0.521, trim, 5)
    k.cyl(x, 2.446, -2.94, 0.052, 0.234, 0.196, '#b58f55', 10)
    k.cyl(x, 2.278, -2.94, 0.234, 0.15, 0.148, 'light:#f8dcb0', 10)
  }
}

function room(k: Kit) {
  pave(
    k,
    [
      [-2.57, -0.11],
      [4.55, -0.11],
      [4.55, -4.74],
      [-2.57, -4.74],
    ],
    0.018,
    'matte:#46513d'
  )
  pave(
    k,
    [
      [-0.42, -0.11],
      [1.42, -0.11],
      [1.42, 0.11],
      [-0.42, 0.11],
    ],
    0.022,
    trim
  )
  const stand = (x: number, z: number, fit: (k: Kit) => void) =>
    rigid(k, k.ground(x, z), () => k.at(x, 0.015, z, 0, () => fit(k)))
  for (const [x, z] of dining) stand(x, z, layTable)
  stand(3.07, -4.24, settee)
  stand(0.02, -4.45, dresser)
  stand(3.07, -3.26, () => {
    k.box(0, 0.416, 0, 1.027, 0.06, 0.574, timber)
    for (const x of [-0.447, 0.447])
      for (const z of [-0.208, 0.208]) k.box(x, 0.191, z, 0.058, 0.424, 0.058, timber)
    k.box(0.19, 0.465, -0.034, 0.223, 0.038, 0.258, '#713939', 0, -0.238)
  })
  planter(k, 4.177, -0.659)
  planter(k, -2.817, 0.365)
  planter(k, 3.719, 0.39)
}

// The 1 m TL4055 last returns separate two ridges on the higher wing.
// Estimate the valley lines through the two short kinks in the survey.
function roofs(k: Kit, p: Vec2[], high: number) {
  const between = (a: Vec2, b: Vec2, f: number): Vec2 => [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])]
  const south = between(p[2], p[3], 0.347),
    foot = between(p[1], p[2], 0.5),
    head = between(p[10], p[9], 0.5)
  for (const plan of [
    [p[10], p[1], foot, head],
    [head, foot, p[2], p[9]],
  ])
    shedRoof(k, plan, high, 0.956, 'ribbedMetal:#884337', trim, trim)
  for (const indices of [
    [10, 0, 1],
    [9, 8, 2],
  ])
    sheet(
      k,
      indices.map((i) => [p[i][0], high, p[i][1]]),
      trim
    )
  const [x, z] = p[2],
    [u, v] = p[8]
  sheet(
    k,
    [
      [x, eave, z],
      [u, eave, v],
      [u, high, v],
      [x, high, z],
    ],
    trim
  )
  shedRoof(k, [p[6], p[7], p[8], south], eave, 1.14, roofing, trim, trim)
  sheet(
    k,
    [
      [x, eave, z],
      [u, eave, v],
      [south[0], eave, south[1]],
    ],
    trim
  )

  // Three cross roofs over the servery range, down to the car park.
  const west = (i: number) => between(south, p[3], i / 3),
    east = (i: number) => between(p[5], p[4], i / 3)
  for (let i = 0; i < 3; i++)
    shedRoof(k, [east(i), west(i), west(i + 1), east(i + 1)], eave, 0.92, roofing, trim, trim)
}

function pavilion(k: Kit, site: Feature) {
  if (site.points.length !== 11) return false
  const floor = k.scope === 'building' ? 0 : k.ground(...roomAt(0.5, 0)) - foundationLevel(site)
  const high = eave + (k.scope === 'building' ? 0.16 : 0.96)
  walls(k, site, eave, (face, base, i) => {
    const { w } = face,
      h = i < 2 || i > 7 ? high : eave,
      foot = (x: number) => threshold(k, site, face, x) - floor
    if (i === 6) room(k)
    k.at(0, floor, 0, 0, () => {
      if (i === 6) {
        screen(k, w, base - floor)
        ceiling(k)
      } else boards(k, -w / 2, w / 2, base - floor, h)
      k.box(0, h - 0.022, 0.091, w + 0.19, 0.108, 0.254, trim)
      k.box(-w / 2 + 0.019, (h + base - floor) / 2, 0.027, 0.095, h - base + floor, 0.101, '#43372f')
      if ([0, 2, 5, 7, 9].includes(i))
        k.cyl(-w / 2 + 0.12, (h + base - floor) / 2, 0.134, 0.043, 0.043, h - base + floor, 'metal:#353535', 7)
      if (i === 5) {
        // Garden hatch with a narrow glazed door, both closed.
        const door = foot(1.28)
        windowPair(k, -0.95, foot(-0.95) + 1.266, 1.739)
        k.box(-0.95, foot(-0.95) + 1.19, 0.176, 1.936, 0.058, 0.368, '#866648')
        k.at(0, 0, 0.049, 0, () => shedDoor(k, 1.28, door, paint, trim))
        k.at(0, 0, 0.158, 0, () =>
          glazed(k, 1.28, door + 0.934, 0.714, 0.945, { frame: paint, transom: 0.5, sill: '' })
        )
      }
      if (i === 4) {
        const y = foot(2.03)
        k.at(0, 0, 0.045, 0, () => shedDoor(k, 2.03, y, paint, trim))
        k.at(0, 0, 0.158, 0, () =>
          glazed(k, 2.03, y + 0.869, 0.717, 1.018, { frame: paint, transom: 0.5, sill: '' })
        )
        k.sign(2.03, y + 1.382, 0.229, 0.626, 0.177, 'EXIT ONLY', '#edeadf', '#253f36')
        k.box(2.03, y + 2.108, 0.211, 1.469, 0.092, 0.482, trim)
        windowPair(k, -1.73, foot(-1.73) + 1.115)
        trellis(k, -4.29, 1.41, foot(-4.29))
      }
      if (i === 7) {
        windowPair(k, -1.485, 0.973)
        trellis(k, 1.746, 1.569, foot(1.746))
      }
      if (i === 2 || i === 3 || i === 8 || i === 10)
        for (const s of [-1, 1]) {
          const x = s * w * 0.246
          windowPair(k, x, Math.min(h - 1.231, foot(x) + 0.921), i === 2 ? 1.344 : 1.754)
        }
      if (i === 0 || i === 9) windowPair(k, 0, Math.min(h - 1.22, foot(0) + 0.92))
    })
  })
  k.at(0, floor, 0, 0, () => roofs(k, site.points, high))
  return true
}

export default {
  id: 'w82623473',
  name: 'The Orchard Tea Garden',
  aliases: ['The Orchard', 'Orchard Tea Rooms', 'Rupert Brooke Room'],
  view: [-1427, 2942.4, -1434.5, 2942.45, 1.4],
  wall: trim,
  roof: roofing,
  eaves: eave,
  roofRise: 1.14,
  mass: pavilion,
} satisfies BuildingDetail
