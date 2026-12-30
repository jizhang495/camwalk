import type { ShopOpening } from './shopBacking'
import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { marketSash } from './marketJoinery'
import { glazedEntrance } from './shopDisplays'
import { boardsY, checkout, coatStand, knitTable, pendant, salesFloor } from './trinityOutfitters'
import { dressForm } from './displayForms'
import { dormer } from './andrewArcadeRow'
import { panel } from './botolphMasonry'
import { trinityTurretWindows } from '../trinity10'

// 10 Trinity St. The west oriel and dormers are built by trinity10.
// This block supplies the shop, corner turret and Green Street return.
// https://commons.wikimedia.org/wiki/File:10,_Trinity_Street.jpg (27 August 2016)
// https://www.whitestuff.com/shop-finder/cambridge (both store photographs)
// https://theedkins.co.uk/jo/walks/listed/martr10.jpg
// Heights above the paving and corbel profiles estimated from the photos.
const limestone = 'portland:#c7ab8b',
  warm = 'portland:#b48f71',
  light = 'portland:#dbc4a0'
const iron = 'metal:#292928'
// Pale gault brick on Green Street, darkened below the stone string.
const gault = 'stock:#ffefc8:#ad997a:0.75'

// Projecting stone lintels, cast-iron vents and inset display rails on the
// Green Street return. Clothing colours and seasonal arrangements vary.
function sideDisplay(k: Kit, x: number, bay: number) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 0.546, 0.087, 1.71, 0.294, 0.234, limestone)
    k.box(0, 1.846, 0.09, 1.34, 2.359, 0.008, pane)
    k.box(0, 0.319, -0.372, 1.43, 0.86, 0.805, '#b99671')
    k.box(0, 3.145, 0.073, 1.739, 0.278, 0.134, 'stone:#a1856a')
    for (let i = -4; i <= 4; i++) {
      k.box(i * 0.191, 3.147, 0.147, 0.181, 0.267, 0.097, i % 2 ? warm : limestone, 0, 0, -i * 0.032)
    }
    k.box(0, 3.307, 0.134, 1.83, 0.074, 0.242, limestone)
    k.box(0, 3.364, 0.135, 1.885, 0.041, 0.256, light)
    for (const s of [-1, 1]) {
      k.box(s * 0.751, 1.821, 0.115, 0.151, 2.455, 0.266, limestone)
      k.box(s * 0.653, 1.84, 0.106, 0.05, 2.34, 0.075, iron)
      k.box(s * 0.762, 2.93, 0.157, 0.214, 0.145, 0.275, warm)
    }
    for (const y of [1.03, 2.613]) k.box(0, y, 0.206, 1.398, 0.057, 0.077, iron)
    k.box(0, 0.708, 0.156, 1.349, 0.063, 0.241, light)
    k.box(0, 2.973, 0.133, 0.714, 0.033, 0.071, '!#f8d391')
    k.box(0, 0.258, 0.13, 0.66, 0.161, 0.051, '#39332d')
    for (const j of [-1, 0, 1]) k.box(0, 0.259 + j * 0.049, 0.162, 0.68, 0.013, 0.025, iron)
    k.at(0, 0, -0.589, 0, () => {
      if (bay === 1) {
        dressForm(k, -0.089, 0.749, '#365667', 'skirt')
        return
      }
      for (const side of [-1, 1]) k.box(side * 0.616, 2.745, 0.134, 0.02, 0.56, 0.02, iron)
      k.rod(-0.644, 2.472, 0.134, 0.644, 2.472, 0.134, 0.018, 'metal:#ab936b')
      for (const side of [-1, 1]) {
        const fabric = bay === 0 ? (side === 1 ? '#738079' : '#b77959') : side === 1 ? '#657c91' : '#d6be94'
        const u = side * 0.296
        k.rod(u, 2.472, 0.142, u, 2.349, 0.142, 0.009, iron)
        for (const d of [-1, 1]) {
          k.rod(u, 2.351, 0.142, u + d * 0.207, 2.243, 0.142, 0.018, '#ad8867')
          k.box(u + d * 0.194, 2.006, 0.136, 0.111, 0.546, 0.067, fabric, 0, 0, d * 0.179)
        }
        const length = side === 1 ? 0.896 : 1.056
        k.box(u, 2.243 - length / 2, 0.135, 0.346, length, 0.094, fabric)
        k.box(u, 2.238, 0.184, 0.103, 0.051, 0.016, '#e5ddcb')
        k.box(u, 2.243 - length / 2, 0.186, 0.018, length, 0.017, '#d9cebd')
        for (let j = 0; j < 5; j++) k.ball(u, 2.13 - j * 0.159, 0.201, 0.013, 0.013, 0.008, '#523a28')
      }
    })
  })
}
function lancet(k: Kit, x: number, base: number, w: number, h: number, material: string, pointed: boolean) {
  const r = w / 2,
    shoulder = base + h - r * (pointed ? Math.sqrt(1.81) : 1)
  const z = 0.115
  if (pointed) {
    if (base > 0.1) {
      k.box(x, (base + shoulder) / 2, z, w, shoulder - base, 0.008, material)
      k.box(x, (base - 0.16) / 2, -0.089, w, base + 0.16, 0.216, gault)
      k.box(x, base / 2, -0.382, w + 0.12, base + 0.14, 0.907, '#b99671')
      for (const side of [-1, 1])
        k.box(x + side * (r - 0.025), (base + shoulder) / 2, 0.032, 0.051, shoulder - base, 0.234, light)
    } else {
      k.box(x, boardsY / 2, 0, w, boardsY, 0.22, '#947451')
      k.at(x, 0, 0, 0, () => glazedEntrance(k, w, shoulder, '#442e21', true, true))
    }
  } else panel(k, x, (base + shoulder) / 2, z, w, shoulder - base, material, 1, 0.72)
  k.box(x, base - 0.05, z, w + 0.35, 0.123, 0.28, limestone)
  for (const s of [-1, 1]) {
    for (const [dx, depth, tint] of [
      [0.04, 0.143, warm],
      [0.138, 0.198, limestone],
    ] as const) {
      k.box(x + s * (r + dx), (base + shoulder) / 2, 0.09, 0.099, shoulder - base, depth, tint)
    }
    const pivot = pointed ? r * 0.405 : 0
    const arc = (i: number, extra = 0): [number, number, number] => {
      const a = (i / 9) * Math.acos(pivot / (r + pivot))
      return [
        x + s * ((r + pivot + extra) * Math.cos(a) - pivot),
        shoulder + (r + pivot + extra) * Math.sin(a),
        z,
      ]
    }
    for (let i = 0; i < 9; i++) {
      k.tri([x, shoulder, z], arc(i), arc(i + 1), material)
      // Fill only the spandrels of the rectangular wall cut.
      if (pointed) {
        const a = arc(i),
          b = arc(i + 1)
        a[2] = b[2] = 0
        k.tri([x + s * r, base + h, 0], a, b, gault)
      }
      for (const d of [0.043, 0.136]) {
        const a = arc(i, d),
          b = arc(i + 1, d)
        k.box(
          (a[0] + b[0]) / 2,
          (a[1] + b[1]) / 2,
          d + 0.054,
          Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.009,
          0.099,
          0.14,
          i === 8 ? light : d < 0.1 ? warm : limestone,
          0,
          0,
          Math.atan2(b[1] - a[1], b[0] - a[0])
        )
      }
    }
  }
  k.box(x, shoulder, z + 0.01, w, 0.059, 0.064, iron)
}

// The near gable and single visible chimney pot sit on the Green Street
// slope, to the left of the cone in the 2016 view. Setbacks estimated.
function greenStreetRoof(k: Kit, end: number, eaves: number) {
  dormer(k, end - 4.037, eaves, 1.255, 0.596, 'slate:#7b7980')
  const brick = 'stock:#a59783:#756857:0.76'
  k.at(end - 2.728, eaves, -1.178, 0, () => {
    k.box(0, 1.771, 0, 0.717, 3.542, 0.792, brick)
    for (const s of [-1, 1]) k.box(s * 0.278, 1.768, 0.381, 0.137, 3.536, 0.152, brick)
    k.box(0, 3.549, 0, 0.823, 0.124, 0.935, brick)
    k.box(0, 3.634, 0, 0.902, 0.07, 0.97, warm)
    k.cyl(-0.176, 3.811, -0.179, 0.098, 0.127, 0.299, 'enamel:#59504b', 10)
    k.cyl(-0.176, 3.949, -0.179, 0.105, 0.105, 0.052, 'enamel:#403830', 10)
  })
}

function oriel(k: Kit) {
  // The oriel hangs from the wall on a ribbed bowl, with no column below.
  const courses = [
    [2.7, 0.17, 0.128, 0.16],
    [2.96, 0.62, 0.19, 0.36],
    [3.32, 0.91, 0.62, 0.37],
    [3.55, 0.982, 0.91, 0.1],
    [3.691, 0.95, 0.932, 0.189],
    [3.856, 1.06, 0.951, 0.14],
    [3.937, 1.064, 1.078, 0.062],
    [5.08, 0.958, 0.958, 2.23],
    [6.226, 1.021, 0.991, 0.127],
    [7.026, 0.929, 0.944, 1.52],
    [7.796, 1.027, 0.931, 0.125],
    [7.926, 1.093, 1.039, 0.128],
  ]
  for (const [i, [y, top, bottom, h]] of courses.entries())
    k.cyl(0, y, 0, top, bottom, h, i === 7 || i === 9 ? gault : i % 2 ? warm : limestone, 24)
  // Change the flute slope at the stone bed so the ribs stay outside
  // the two different tapers instead of disappearing into the bowl.
  for (let i = 0; i <= 21; i++) {
    const a = i * 0.084 - 0.05
    const x = -Math.cos(a),
      z = Math.sin(a)
    k.rod(0.19 * x, 2.78, 0.19 * z, 0.626 * x, 3.14, 0.626 * z, 0.02, limestone, 5)
    k.rod(0.626 * x, 3.14, 0.626 * z, 0.901 * x, 3.48, 0.901 * z, 0.02, limestone, 5)
    k.ball(-0.949 * Math.cos(a), 3.689, 0.949 * Math.sin(a), 0.036, 0.062, 0.036, warm)
  }
  trinityTurretWindows(k)
  for (let i = 0; i < 11; i++)
    k.at(0, 0, 0, -Math.PI / 4 + (i - 5) * 0.151, () => {
      k.box(0, 7.736, 0.968, 0.087, 0.162, 0.132, limestone)
      k.box(0, 7.806, 1.023, 0.11, 0.073, 0.097, light)
    })
  k.cyl(0, 9.85, 0, 0.054, 1.081, 3.79, 'slate:#49434a', 24)
  for (let i = 0; i < 14; i++) {
    const r = 1.099 - i * 0.07
    k.cyl(0, 8 + i * 0.258, 0, r - 0.022, r, 0.073, 'slate:#494650', 24)
  }
  k.cyl(0, 11.98, 0, 0.016, 0.041, 0.622, iron, 8)
  k.ball(0, 11.86, 0, 0.079, 0.094, 0.079, iron)
  k.at(0, 0, 0, -0.79, () => {
    k.tri([0, 12.06, 0], [0, 12.19, 0], [0.225, 12.14, 0], iron)
    k.box(0, 1.69, 0.137, 0.385, 1.53, 0.18, iron)
    k.sign(0, 1.69, 0.241, 1.48, 0.352, 'WHITE STUFF', '#151c24', '#fdf7ea', 0, {
      font: 'Arial',
      tracking: 0.08,
      weight: 600,
      border: false,
      height: 0.59,
      vertical: true,
    })
  })
}

const pane = 'plateGlass:#adbdc0'
const width = Math.hypot(0.48, 6.47)
const flank = Math.hypot(17.4, 1.51)
const cases = [-1.559, 0.269]
const greenCases = [5.44, 10.44, 14.565]

// White Stuff's narrow room extends the length of the Green Street cases.
// Keep the entrance aisle and both sets of window plinths clear.
function whiteStuff(k: Kit) {
  const knit = ['#b35147', '#da9855', '#36576a', '#f1d8ae', '#697859']
  const denim = ['#8baba7', '#3c535c', '#556079', '#d6bc93', '#8c4a43']
  k.box(2.938, 1.81, -8.31, 0.11, 3.42, 16.62, '#e2d2b6')
  k.box(-0.195, 1.81, -16.56, 6.42, 3.42, 0.104, '#60716b')
  for (const [i, z] of [-2.55, -5.24, -10.59, -13.98].entries())
    coatStand(k, 2.53, z, -Math.PI / 2, i % 2 ? knit : denim)
  for (const [i, z] of [-3.46, -8.02, -12.19].entries()) {
    knitTable(k, -0.47, z, i % 2 ? Math.PI / 2 : 0, i % 2 ? denim : knit)
    for (const x of [-1.59, 1.12]) pendant(k, x, z, 3.52, i % 2 ? '#d6a45e' : '#4e7775')
  }
  checkout(k, 0.12, -14.92, 0, '#516c6a')
  k.sign(0.12, 2.227, -16.49, 2.87, 0.447, 'WHITE STUFF', 'transparent', '#fff6dc', 0, {
    font: 'Georgia',
    weight: 700,
    tracking: 0.08,
  })
  // Low rug below the first table and a darker coir mat behind the pair.
  k.box(-0.47, boardsY + 0.009, -3.46, 2.71, 0.018, 1.89, '#42606a')
  for (const s of [-1, 1]) k.box(-0.47 + s * 1.22, boardsY + 0.02, -3.46, 0.062, 0.007, 1.89, '#e8cd98')
  k.box(2.043, boardsY + 0.009, -0.71, 1.366, 0.018, 1.153, '#826249')
}

export default {
  id: 'w1288644220',
  name: 'White Stuff',
  shopOpenings: [
    ...[...cases, 2.078].map((x): ShopOpening => {
      const r = x === 2.078 ? 0.66 : 0.59
      return {
        from: [52.54, -272.04],
        to: [53.02, -265.57],
        span: [0.5 + (x - r) / width, 0.5 + (x + r) / width],
        head: x === 2.078 ? 3.139 : 2.999,
      }
    }),
    ...[2.058, ...greenCases].map((d): ShopOpening => {
      const r = d === 2.058 ? 0.5635 : 0.67
      return {
        from: [69.94, -273.55],
        to: [52.54, -272.04],
        span: [1 - (d + r) / flank, 1 - (d - r) / flank],
        head: d === 2.058 ? 3.471 : 3.01,
      }
    }),
  ],
  aliases: ['10 Trinity Street'],
  view: [48.14, -275.48, 52.86, -270.88, 3.625],
  wall: gault,
  facade(k, { x, z, w, yaw, h }) {
    if (x < 54 && Math.sin(yaw) < -0.9) {
      whiteStuff(k)
      k.box(-0.914, 0.215, 0.031, w - 1.828, 0.394, 0.129, 'stock:#c2ad90')
      k.box(2.99, 0.215, 0.031, 0.505, 0.394, 0.129, 'stock:#c2ad90')
      for (const u of cases) {
        lancet(k, u, 0.558, 1.18, 2.441, pane, true)
        k.at(u, 0.628, -0.634, 0, () => dressForm(k, 0, 0, u < 0 ? '#982e2f' : '#6a7457', 'breton'))
      }
      lancet(k, 2.078, 0.036, 1.32, 3.103, pane, true)
      return true
    }
    if (z > -271 || Math.cos(yaw) > -0.8 || w < 17) return false
    const end = w / 2
    k.box(0, 0.197, 0.056, w, 0.391, 0.119, 'stock:#cbbda5')
    k.box(0, 0.559, 0.069, w, 0.096, 0.163, limestone)
    greenStreetRoof(k, end, h)
    k.box(0, h - 0.11, 0.093, w, 0.236, 0.25, limestone)
    k.box(0, h - 0.017, 0.119, w, 0.066, 0.299, iron)
    for (let i = 0; i < 58; i++) k.box(0.296 * i - end + 0.201, h - 0.323, 0.14, 0.135, 0.193, 0.176, warm)
    lancet(k, end - 2.058, 0.861, 1.127, 2.61, pane, true)
    k.at(end - 2.058, 0.931, -0.634, 0, () => dressForm(k, 0, 0, '#536c62', 'breton'))
    k.box(end - 2.058, 1.012, 0.136, 1.04, 0.242, 0.039, '#3b3942')
    k.box(end - 2.058, 1.166, 0.151, 0.824, 0.022, 0.033, '#ddc385')
    // The street name is above the arch. Both cable eyes are on the
    // stone band beside it, leaving the head and its voussoirs clear.
    k.box(end - 2.058, 3.847, 0.059, 1.388, 0.201, 0.129, warm)
    k.sign(end - 2.058, 3.847, 0.13, 1.335, 0.161, 'GREEN STREET', '#ded3b8', '#36302b', 0, {
      font: 'Georgia',
      weight: 700,
      tracking: 0.06,
      height: 0.79,
      border: true,
    })
    k.box(end - 1.148, 5.472, 0.035, 0.265, 4.256, 0.138, limestone)
    for (const y of [4.961, 6.477]) {
      k.box(end - 1.194, y, 0.119, 0.178, 0.184, 0.037, 'metal:#555865')
      k.ball(end - 1.194, y, 0.149, 0.029, 0.029, 0.044, iron)
    }
    for (const [bay, u] of greenCases.entries()) {
      const x = end - u
      sideDisplay(k, x, bay)
      if (u === 5.44) {
        lancet(k, x, 4.992, 1.101, 2.071, 'glass:#6e7884', false)
        for (const s of [-1, 1]) k.box(x + s * 0.518, 5.752, 0.133, 0.049, 1.52, 0.043, '#e5dfd5')
        k.box(x, 5.789, 0.141, 1.038, 0.049, 0.062, '#e5dfd5')
        k.box(x, 5.402, 0.135, 0.03, 0.776, 0.037, '#e5dfd5')
      } else marketSash(k, x, 5.107, 1.887)
    }
    for (const x of [-4.781, 0.577, 4.647]) {
      k.cyl(x, h / 2, 0.142, 0.056, 0.063, h, iron)
      for (let i = 0.51; i < h; i += 2.182) k.cyl(x, i, 0.142, 0.074, 0.074, 0.107, iron)
    }
    // Plate and no-entry disc immediately below the pointed projecting bay.
    k.cyl(end - 0.945, 1.255, 0.246, 0.029, 0.033, 2.486, iron)
    k.cyl(end - 0.945, 2.464, 0.3, 0.312, 0.312, 0.055, 'metal:#f4eee4', 32, Math.PI / 2)
    k.cyl(end - 0.945, 2.464, 0.334, 0.285, 0.285, 0.031, '#ad2126', 32, Math.PI / 2)
    k.box(end - 0.945, 2.464, 0.36, 0.431, 0.103, 0.015, '#f5f4ee')
    return true
  },
  extra(k, site) {
    salesFloor(k, site, 3.52, '#bd9777')
    k.at(52.54, 0, -272.04, -Math.PI / 2, () => oriel(k))
  },
} satisfies BuildingDetail
