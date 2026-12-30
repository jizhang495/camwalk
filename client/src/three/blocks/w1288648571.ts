import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { shopReveal } from '../trinityReveal'
import { boardsY, checkout, coatStand, knitTable, pendant, salesFloor } from './trinityOutfitters'
import { clothingRail } from '../trinityCases'
import { marketSash } from './marketJoinery'
import { dressForm } from './displayForms'

// The gabled Trinity Street elevation is modelled in trinity14. The
// shop wraps behind Space NK and becomes a long display at the bend.
// https://www.freepeople.com/stores/Cambridge/
// https://greatercambridgeplanning.org/media/iqkh5sid/green-street.pdf#page=1
// https://www.cambridgebid.co.uk/news/2025/4/30/brand-new-sky-garden-has-arrived-on-green-street-for-the-summer
const frame = '#50301e',
  wood = '#482719',
  dark = '#251b17',
  iron = 'metal:#292628',
  trim = '#e4d4b6'
const pane = 'plateGlass:#adbec2'
const gold = 'metal:#b38749'
const denim = ['#425670', '#c89879', '#efd8b5', '#638098', '#98463b']
const warm = ['#c78b4d', '#7f4744', '#f4e1bf', '#472f33', '#bd7b63']

// The wub, 7 September 2013. Retain the distinct basement door at the
// south end and the narrower window beside No. 15. The stock is estimated.
// https://commons.wikimedia.org/wiki/File:14_Trinity_Street,_Cambridge.JPG
function display(k: Kit, left: number, right: number, north: boolean) {
  const w = right - left,
    half = w / 2,
    unit = w / 3
  k.at((left + right) / 2, 0, 0, 0, () => {
    k.box(0, 0.238, 0.349, w, 0.594, 0.586, dark)
    k.box(0, 0.57, 0.444, w, 0.107, 0.676, frame)
    k.box(0, 0.218, -0.252, w, 0.772, 0.65, wood)
    k.box(0, 0.614, 0.067, w, 0.034, 1.302, '#d6a976')
    for (const s of [-1, 1]) {
      k.box(s * half, 1.514, 0.431, 0.09, 3.071, 0.696, frame)
      k.box(s * half, 1.61, 0.772, 0.039, 2.817, 0.041, '#6b4130')
    }
    for (let i = -1; i <= 1; i++) {
      const x = i * unit
      k.box(x, 0.349, 0.648, unit - 0.127, 0.301, 0.079, frame)
      k.box(x, 0.349, 0.686, unit - 0.232, 0.188, 0.069, wood)
      k.box(x, 2.962, 0.608, 0.493, 0.038, 0.04, '!#ffdb9c')
    }
    // In the shop's own photograph the two large lights have gold
    // hanging ornaments, amber spots, layered tops and light denim.
    // https://www.freepeople.com/stores/Cambridge/
    for (const [i, u] of (north ? [-0.25, 0.509, 1.195] : [-0.744, 0.034, 0.771]).entries()) {
      k.at(u, 0.631, 0.017, -0.12 * i, () =>
        dressForm(
          k,
          0,
          0,
          (north ? ['#4a6579', '#b15b52', '#d4ba84'] : ['#69423d', '#f8dda8', '#e8d2ab'])[i],
          i === 1 ? 'breton' : 'jacket'
        )
      )
    }
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 0.342 + (north ? 0.407 : 0)
      const y = 2.766 - 0.126 * (i % 3)
      k.box(x, (3 + y) / 2, 0.581, 0.006, 3 - y, 0.006, gold)
      k.cyl(x, y, 0.581, 0.062, 0.062, 0.014, gold, 10, Math.PI / 2)
    }
    if (north) {
      clothingRail(k, -half + 0.51, 0.26, warm)
      k.box(-half + 0.51, 0.748, 0.26, 0.861, 0.238, 0.621, '#af7554')
    }
    k.box(0, 3.022, 0.427, w, 0.087, 0.671, wood)
    k.box(0, 1.801, 0.746, w, 2.401, 0.008, pane)
    for (const s of [-1, 1]) {
      const u = s * (half - 0.05)
      for (let i = 0; i < 5; i++) {
        const a = ((i + 0.5) * Math.PI) / 10
        k.box(
          u - s * 0.239 * (1 - Math.cos(a)),
          2.737 + 0.238 * Math.sin(a),
          0.762,
          0.06,
          0.096,
          0.056,
          frame,
          0,
          0,
          s * a
        )
      }
    }
    if (north) {
      k.box(-half + 1.05, 1.579, 0.752, 0.085, 2.996, 0.086, frame)
      k.box(-half + 0.525, 2.456, 0.751, 1.048, 0.062, 0.074, wood)
    }
  })
}

function entrance(k: Kit) {
  // Centre the closed, recessed leaf on the existing join. The door at
  // 3.823 m serves 14A independently and retains its own gridded lights.
  const x = -0.545
  shopReveal(k, x, [0.494, 0.146], [0.579, 0.736], 3.052, wood, 0.39)
  k.box(x, 1.527, 0.16, 0.996, 3.038, 0.008, pane)
  k.box(x, boardsY / 2, -0.228, 1.143, boardsY, 0.522, '#a88261')
  for (const s of [-1, 1]) k.box(x + s * 0.534, 1.52, 0.115, 0.093, 3.04, 0.263, wood)
  k.box(x, 0.147, 0.173, 0.909, 0.21, 0.058, frame)
  for (const s of [-1, 1]) k.box(x + s * 0.455, 1.525, 0.173, 0.072, 2.967, 0.066, frame)
  for (const y of [0.215, 2.239, 2.971]) k.box(x, y, 0.181, 0.923, 0.103, 0.074, frame)
  for (const dx of [-0.151, 0.151]) k.box(x + dx, 2.607, 0.185, 0.03, 0.658, 0.044, frame)
  k.box(x, 2.607, 0.188, 0.87, 0.033, 0.046, frame)
  for (const depth of [0.081, 0.239]) k.cyl(x + 0.33, 1.14, depth, 0.017, 0.017, 0.517, gold, 8)
  for (const y of [0.938, 1.342]) k.box(x + 0.33, y, 0.16, 0.028, 0.036, 0.174, gold)
}

function boutique(k: Kit) {
  // Casework follows the straight shopfront, while the surveyed wall
  // behind it changes bearing beside the recessed leaf.
  k.box(0.01, 3.087, -0.217, 9.307, 0.118, 0.533, wood)
  k.box(3.008, 1.602, -4.51, 0.102, 3.204, 9.02, '#f5e6cb')
  k.box(-4.486, 1.602, -4.51, 0.092, 3.204, 8.997, '#e9cda9')
  k.box(-2.14, 1.602, -8.976, 4.795, 3.204, 0.121, '#ca916c')
  k.box(2.4, 1.602, -8.976, 1.257, 3.204, 0.121, '#ca916c')
  k.box(1.012, 2.757, -8.976, 1.551, 0.893, 0.121, '#ca916c')
  for (const [i, z] of [-2.33, -5.53, -7.5].entries()) {
    coatStand(k, -4.095, z, Math.PI / 2, i % 2 ? warm : denim)
    coatStand(k, 2.617, z, -Math.PI / 2, i % 2 ? denim : warm)
    for (const x of [-2.11, 0.655]) pendant(k, x, z, 3.19, i === 1 ? '#b07451' : '#ddaa65')
  }
  k.box(-1.917, boardsY + 0.009, -3.571, 2.764, 0.018, 3.472, '#953f39')
  for (const s of [-1, 1]) {
    k.box(-1.917 + s * 1.218, boardsY + 0.021, -3.571, 0.075, 0.009, 3.232, '#e0ad73')
    k.box(-1.917, boardsY + 0.02, -3.571 + s * 1.529, 2.437, 0.009, 0.081, '#e0ad73')
  }
  knitTable(k, -1.917, -3.571, 0, warm)
  checkout(k, -1.446, -7.31, 0, '#955739')
  k.sign(-1.446, 2.09, -8.884, 2.43, 0.346, 'FREE PEOPLE', 'transparent', '#f9e0b9', 0, {
    font: 'Arial',
    weight: 400,
    tracking: 0.18,
  })
  // Through the rear opening the sales floor widens into Green Street.
  knitTable(k, 0.01, -12.176, 0, denim)
  coatStand(k, -1.21, -14.158, 0, denim)
  coatStand(k, 0.84, -14.158, 0, warm)
}

export default {
  id: 'w1288648571',
  name: 'Free People',
  shopOpenings: [
    { from: [54.79, -295.51], to: [54.86, -291.12], span: [0.075, 1], head: 3.052 },
    { from: [54.86, -291.12], to: [53.99, -286], span: [0, 0.67], head: 3.052 },
    { from: [67.24, -279.32], to: [74.29, -280.13], head: 3.02 },
    { from: [74.29, -280.13], to: [85.98, -285.57], head: 3.02 },
  ],
  aliases: ['14 Trinity Street', 'Free People Cambridge'],
  view: [49.15, -287.69, 54.36, -290.64, 3.28],
  wall: 'stock:#bd9c83',
  extra(k, site) {
    salesFloor(k, site, 3.19, '#cb9b6e')
    // Use one continuous window line across the two short OSM segments.
    k.at(54.39, 0, -290.755, -1.6547, () => {
      k.box(0, 3.443, 0.319, 9.52, 0.796, 0.578, wood)
      boutique(k)
      k.box(-4.593, 1.485, 0.344, 0.33, 3.139, 0.659, wood)
      k.box(3.907, 1.481, 0.323, 1.7, 3.142, 0.57, wood)
      k.box(0, 3.512, 0.648, 9.41, 0.77, 0.167, frame)
      k.sign(0, 3.51, 0.74, 4.284, 0.512, 'FREE PEOPLE', frame, trim, 0, {
        weight: 400,
        font: 'Arial',
        tracking: 0.21,
      })
      for (const y of [3.071, 3.137, 3.894]) k.box(0, y, 0.674, 9.542, 0.081, 0.265, dark)
      k.box(-2.946, 0.126, 0.674, 3.65, 0.081, 0.265, dark)
      k.box(2.404, 0.126, 0.674, 4.734, 0.081, 0.265, dark)
      display(k, -4.44, -1.144, true)
      display(k, 0.054, 3.077, false)
      entrance(k)
      k.box(3.823, 1.586, 0.622, 1.248, 2.921, 0.068, 'glass:#382f2e')
      for (const s of [-1, 0, 1]) k.box(3.823 + s * 0.33, 1.531, 0.678, 0.048, 2.762, 0.065, wood)
      for (let i = 0; i < 6; i++) k.box(3.823, 0.46 + 0.463 * i, 0.696, 1.256, 0.056, 0.069, wood)
      k.sign(3.823, 2.68, 0.751, 0.651, 0.281, '14A', '#e8e2d3', '#242421')
      k.sign(1.566, 0.35, 0.727, 0.293, 0.294, 'H', '#2d261c', '#d5a747', 0, {
        font: 'Georgia',
        weight: 700,
        border: true,
      })
    })
  },
  facade(k, { x, z, w, h, yaw }) {
    if (Math.sin(yaw) < -0.87 && x < 56) {
      return true
    }
    if (x < 67 || z < -286 || Math.cos(yaw) < 0.83) return false
    const bays = w > 10 ? 4 : 2
    const unit = w / bays
    k.box(0, 3.233, 0.014, w, 0.466, 0.134, frame)
    k.box(0, 0.231, -0.352, w, 0.804, 0.803, frame)
    k.box(0, 0.609, -0.351, w, 0.067, 0.997, '#d6a976')
    for (let i = 0; i < bays; i++) {
      const u = unit * (i + 0.5) - w / 2
      for (const y of [4.314, 7.377]) marketSash(k, u, y, 1.81, 3, 1.305)
      k.box(u, 1.79, 0.15, unit - 0.171, 2.432, 0.008, pane)
      const shades = i % 2 ? warm : denim
      if (i % 2) coatStand(k, u, -3.07, 0, shades)
      else {
        knitTable(k, u, -3.07, 0, shades)
        pendant(k, u, -3.07, 3.19, '#d09b56')
      }
      k.box(u, 0.424, 0.123, unit, 0.39, 0.249, frame)
      k.box(u, 0.215, 0.141, unit, 0.36, 0.29, 'stock:#8f7a64')
      for (const s of [-1, 1]) {
        k.box(u + s * (unit / 2 - 0.048), 1.795, 0.168, 0.119, 3.097, 0.247, frame)
        k.box(u + s * (unit / 2 - 0.053), 1.735, 0.237, 0.058, 2.4, 0.127, trim)
      }
      for (const y of [0.596, 2.596, 3.021]) k.box(u, y, 0.205, unit, 0.067, 0.155, frame)
      for (const s of [-1, 0, 1]) k.box(u + s * unit * 0.226, 2.816, 0.213, 0.029, 0.453, 0.091, frame)
      const fabric = ['#a15a44', '#cfb597', '#ac8666', '#53585a'][(i + bays) % 4]
      k.at(u - 0.754, 0.643, -0.562, 0, () => dressForm(k, 0, 0, fabric, 'skirt'))
      if (i % 2 === 0) {
        k.at(u + 0.625, 0.643, -0.564, 0, () => dressForm(k, 0, 0, shades[1], 'jacket'))
      } else
        k.sign(u + 0.412, 1.593, 0.172, 1.377, 0.27, 'FREE PEOPLE', 'transparent', '#fdf7ec', 0, {
          font: 'Arial',
          tracking: 0.11,
          weight: 500,
        })
    }
    for (const y of [0.19, 3.25, 3.468, h - 0.08]) k.box(0, y, 0.131, w, 0.108, 0.298, y > 4 ? dark : frame)
    if (w > 10) {
      const u = w * 0.27
      k.box(u, 3.946, 0.637, 0.04, 0.066, 1.313, iron)
      k.box(u, 3.515, 0.748, 0.094, 0.689, 0.956, dark)
      for (const s of [-1, 1])
        k.sign(u + s * 0.05, 3.515, 0.748, 0.817, 0.378, 'FREE PEOPLE', dark, '#e6c19a', (s * Math.PI) / 2, {
          weight: 500,
          height: 0.44,
          font: 'Georgia',
        })
    }
    return true
  },
} satisfies BuildingDetail
