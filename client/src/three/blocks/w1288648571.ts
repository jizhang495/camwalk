import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { shopReveal } from '../trinityReveal'
import { panel } from './botolphMasonry'
import { foldedPane } from './collegeGlazing'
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
    panel(k, 0, 1.816, 0.135, w, 2.452, north ? '#a68261' : '#c9b896', 0.45, 1.04)
    for (const s of [-1, 1]) {
      foldedPane(k, s < 0 ? -half : half - 0.311, 1.816, 0.143, 0.311, 2.45, north ? '#82725b' : '#c4b099')
      k.box(s * half, 1.514, 0.431, 0.09, 3.071, 0.696, frame)
      k.box(s * half, 1.61, 0.772, 0.039, 2.817, 0.041, '#6b4130')
    }
    for (let i = -1; i <= 1; i++) {
      const x = i * unit
      k.box(x, 0.349, 0.648, unit - 0.127, 0.301, 0.079, frame)
      k.box(x, 0.349, 0.686, unit - 0.232, 0.188, 0.069, wood)
      k.box(x, 2.962, 0.608, 0.493, 0.038, 0.04, '!#ffdb9c')
      // The display helper adds 0.22 m in front of its own origin. Keep
      // the feet on the timber base and the skirts inside the plate glass.
      const u = north ? [-1.094, 0.07, 0.934][i + 1] : i * 0.887
      k.at(0, 0.629, 0.235, 0, () =>
        dressForm(k, u, 0, ['#e3d6b1', '#905c3c', '#a37444'][i + 1], i ? 'skirt' : 'jacket')
      )
    }
    k.box(0, 3.022, 0.427, w, 0.087, 0.671, wood)
    panel(k, 0, 1.801, 0.746, w, 2.401, 'plateGlass:#929da2')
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
  k.box(x, 1.527, 0.122, 0.996, 3.038, 0.068, 'glass:#52453d')
  for (const s of [-1, 1]) k.box(x + s * 0.455, 1.525, 0.173, 0.072, 2.967, 0.066, frame)
  for (const y of [0.215, 2.239, 2.971]) k.box(x, y, 0.181, 0.923, 0.103, 0.074, frame)
  for (const dx of [-0.151, 0.151]) k.box(x + dx, 2.607, 0.185, 0.03, 0.658, 0.044, frame)
  k.box(x, 2.607, 0.188, 0.87, 0.033, 0.046, frame)
  k.cyl(x + 0.33, 1.14, 0.239, 0.017, 0.017, 0.517, 'metal:#a47a46', 8)
  for (const y of [0.938, 1.342]) k.box(x + 0.33, y, 0.194, 0.028, 0.036, 0.111, 'metal:#a47a46')
}

export default {
  id: 'w1288648571',
  name: 'Free People',
  aliases: ['14 Trinity Street', 'Free People Cambridge'],
  view: [49.15, -287.69, 54.36, -290.64, 3.28],
  wall: 'stock:#bd9c83',
  extra(k) {
    // Use one continuous window line across the two short OSM segments.
    k.at(54.39, 0, -290.755, -1.6547, () => {
      k.box(0, 3.443, 0.319, 9.52, 0.796, 0.578, wood)
      k.box(0, 1.479, 0.048, 9.52, 3.142, 0.081, wood)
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
    })
  },
  facade(k, { x, z, w, h, yaw }) {
    if (Math.sin(yaw) < -0.87 && x < 56) {
      return true
    }
    if (z < -286 || Math.cos(yaw) < 0.83) return false
    const bays = w > 10 ? 4 : 2
    const unit = w / bays
    k.box(0, 1.73, 0.014, w, 3.441, 0.134, frame)
    for (let i = 0; i < bays; i++) {
      const u = unit * (i + 0.5) - w / 2
      for (const y of [4.314, 7.377]) marketSash(k, u, y, 1.81, 3, 1.305)
      k.box(u, 1.79, 0.093, unit - 0.211, 2.432, 0.043, 'retailWindow:#d1ab82')
      k.box(u, 0.424, 0.123, unit, 0.39, 0.249, frame)
      k.box(u, 0.215, 0.141, unit, 0.36, 0.29, 'stock:#8f7a64')
      for (const s of [-1, 1]) {
        k.box(u + s * (unit / 2 - 0.048), 1.795, 0.168, 0.119, 3.097, 0.247, frame)
        k.box(u + s * (unit / 2 - 0.053), 1.735, 0.237, 0.058, 2.4, 0.127, trim)
      }
      for (const y of [0.596, 2.596, 3.021]) k.box(u, y, 0.205, unit, 0.067, 0.155, frame)
      for (const s of [-1, 0, 1]) k.box(u + s * unit * 0.226, 2.816, 0.213, 0.029, 0.453, 0.091, frame)
      const fabric = ['#a15a44', '#cfb597', '#ac8666', '#53585a'][(i + bays) % 4]
      if (i % 2 === 0) k.at(u, 0.61, -0.036, 0, () => dressForm(k, 0, 0, fabric, 'skirt'))
      else
        k.sign(u, 1.593, 0.135, 1.377, 0.27, 'FREE PEOPLE', 'transparent', '#fdf7ec', 0, {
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
