import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { on } from '../regional/groveParts'
import { deck, flat, onSite, rect, sides, wall, type Opening } from '../regional/hillsVillas'
import { pitched } from '../regional/placeParts'
import { posts, projection } from '../regional/places/plans/carlton'
import { length } from '../streetPlan'
import { shopDoor, shopGlass } from './andrewArcadeRow'
import { chiller, crates, grocery } from './brookfieldsGroceries'
import { counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Rodney Burton's 2005 view shows tall split lower lights, shallower top lights,
// a continuous projecting canopy and a high strip of glazing at either end.
// https://www.geograph.org.uk/photo/52415
// Check present tenants separately. Nothing in the displays is a period advert.
// https://www.coopertrophies.co.uk/contact_us.aspx
// https://ratings.food.gov.uk/business/1473264
const stock = 'stock:#f6d8a9:#aa957d:0.44'
const eaves = 9.38,
  ridge = 11.62,
  canopy = 3.17
const frame = '#efefea',
  stone = 'stone:#cfc9b6',
  slate = 'slate:#84776d'
const navy = '#204372',
  red = '#a83136',
  ash = '#805f41'

function trophies(k: Kit) {
  lining(k, 4.49, 2.65, 3.66, '#dcdbd3', '#75573e')
  k.at(0.16, 0, -2.51, 0, () => counter(k, 2.89, '#5c4032', ash))
  // Cups and shields on stepped shelves just behind the glazing.
  for (const s of [-1, 1]) k.box(-0.591 + 1.41 * s, 0.945, -0.68, 0.067, 1.885, 0.451, ash)
  for (let j = 0; j < 3; j++) {
    const y = 0.58 + j * 0.527
    k.box(-0.591, y, -0.68, 2.82, 0.045, 0.449, ash)
    for (let i = 0; i < 6; i++) {
      const x = -1.72 + i * 0.454
      const metal = (i + j) % 3 ? 'metal:#c89a47' : 'metal:#c7caca'
      k.box(x, y + 0.063, -0.67, 0.234, 0.081, 0.194, '#2c2827')
      k.box(x, y + 0.063, -0.568, 0.158, 0.044, 0.009, metal)
      if ((i + j) % 4 === 0) {
        k.box(x, y + 0.228, -0.668, 0.231, 0.26, 0.052, '#683832', -0.16)
        k.cyl(x, y + 0.233, -0.617, 0.082, 0.082, 0.023, metal, 10, Math.PI / 2)
      } else {
        const h = 0.123 + 0.023 * ((i + j) % 3)
        k.cyl(x, y + 0.164, -0.668, 0.026, 0.045, 0.128, metal, 6)
        k.cyl(x, y + 0.228 + h / 2, -0.668, 0.103, 0.039, h, metal, 8)
        for (const s of [-1, 1]) {
          const outer = x + s * 0.146
          k.rod(x + s * 0.046, y + 0.241, -0.668, outer, y + 0.211 + h, -0.668, 0.012, metal, 4)
          k.rod(outer, y + 0.211 + h, -0.668, x + s * 0.094, y + 0.215 + h, -0.668, 0.012, metal, 4)
        }
      }
    }
  }
  for (const x of [-1.49, -0.29, 0.91]) {
    k.box(x, 1.705, -3.585, 0.739, 0.73, 0.098, ash)
    k.box(x, 1.705, -3.519, 0.637, 0.63, 0.039, '#283644')
    for (let i = -1; i < 2; i++) {
      const u = x + i * 0.191
      k.box(u, 1.781, -3.488, 0.056, 0.284, 0.043, i ? '#91252e' : '#6e8ac9')
      k.cyl(u, 1.611, -3.466, 0.071, 0.071, 0.018, 'metal:#dbc077', 8, Math.PI / 2)
    }
  }
}

function convenience(k: Kit) {
  lining(k, 14.44, 2.74, 5.51, '#e6e0d4', '#8d8982')
  for (const x of [-5.79, -3.44, -0.36, 2.35, 5.68]) {
    k.at(x, 0, -4.54, 0, () => grocery(k, 1.86, navy))
    if (x > 0) k.at(x, 0, -1.98, 0, () => grocery(k, 1.23, red))
  }
  k.at(-5.94, 0, -1.62, 0, () => chiller(k, navy))
  k.at(-3.29, 0, -1.47, 0, () => counter(k, 2.64, navy, '#c2bfae'))
  k.at(1.268, 0, -1.218, 0.11, () => crates(k, 1.189, 0.592))
  k.box(-1.954, 1.594, -5.433, 0.944, 1.631, 0.058, navy)
  k.box(-1.954, 1.58, -5.389, 0.856, 1.528, 0.043, '#536575')
  k.box(-1.634, 1.223, -5.34, 0.067, 0.33, 0.046, 'metal:#b9bcb9')
  for (const x of [-5.94, -2.85, 2.37, 5.58]) {
    k.box(x, 2.236, -0.759, 0.96, 0.263, 0.068, navy)
    for (const s of [-1, 1]) k.box(x + s * 0.292, 2.549, -0.759, 0.011, 0.364, 0.016, 'metal:#898985')
    k.box(x, 2.226, -0.718, 0.57, 0.044, 0.018, frame)
  }
}

function shops(k: Kit, w: number, base: number) {
  const head = 2.391
  for (const [l, r] of [
    [0, 1.62],
    [21.94, w],
  ]) {
    wall(k, [l, r, base, canopy], stock, [
      { ring: rect((l + r) / 2, 2.309, r - l - 0.07, 0.473), cols: [0.47], rim: 0.045 },
    ])
  }
  // Separate residential door to the right. No through route to the maisonettes.
  flat(k, 20.55, 21.94, base, canopy, 0, '#544c43')
  k.box(21.25, 1.106, 0.03, 1.193, 2.23, 0.08, '#785c4e')
  for (const s of [-1, 1]) k.box(21.25 + s * 0.275, 1.494, 0.083, 0.478, 1.054, 0.037, 'glass:#39424d')
  k.box(21.37, 1.005, 0.134, 0.129, 0.03, 0.052, 'metal:#aea287')
  // One strip of glass per opening. Both shops remain closed in the walk.
  for (const [l, r, tint] of [
    [1.62, 6.11, frame],
    [6.11, 20.55, red],
  ] as const) {
    const x = (l + r) / 2
    k.at(x, 0.102, -0.018, 0, () => (l === 1.62 ? trophies(k) : convenience(k)))
    shopGlass(k, x, r - l, head, tint, 0.256)
    k.box(x, 2.69, 0.023, r - l, 0.614, 0.197, l === 1.62 ? frame : navy)
    k.box(x, (base - 0.132) / 2, 0, r - l, -base + 0.132, 0.128, stone)
  }
  shopDoor(k, 5.509, 1.109, head, frame)
  k.sign(3.847, 2.68, 0.133, 4.221, 0.436, 'COOPER TROPHIES', frame, '#273947', 0, {
    border: false,
    weight: 600,
  })
  for (const x of [7.83, 9.597, 11.88, 14.4, 16.41, 18.469]) {
    k.box(x, 1.204, 0.069, 0.068, 2.386, 0.133, red)
  }
  for (const s of [-1, 1]) {
    const x = 13.135 + s * 0.617
    k.box(x, 0.307, 0.09, 1.234, 0.092, 0.119, red)
    k.box(x, 2.307, 0.09, 1.234, 0.178, 0.119, red)
    k.box(13.135 + s * 0.034, 1.205, 0.088, 0.068, 2.369, 0.121, red)
    const u = 13.135 + s * 0.157
    k.rod(u, 0.869, 0.217, u, 1.48, 0.217, 0.021, 'metal:#adb8bb', 7)
    for (const y of [0.89, 1.457]) k.rod(u, y, 0.027, u, y, 0.217, 0.021, 'metal:#adb8bb', 7)
  }
  k.box(13.29, 2.421, 0.137, 14.299, 0.063, 0.04, red)
  k.sign(13.178, 2.711, 0.136, 3.33, 0.481, 'One Stop', navy, frame, 0, {
    border: false,
    font: 'Arial,sans-serif',
    height: 0.87,
  })
  for (const x of [7.85, 18.424]) {
    k.box(x, 0.851, 0.035, 2.996, 1.153, 0.028, navy)
    k.box(x, 0.308, 0.055, 2.996, 0.082, 0.028, red)
  }
  k.box(w / 2, 3.068, projection / 2 + 0.11, w + 0.28, 0.208, projection + 0.28, stone)
  k.box(w / 2, 3.113, projection + 0.267, w + 0.32, 0.093, 0.082, frame)
  for (const u of posts) {
    k.box(u, (base + 2.976) / 2, projection, 0.207, 2.976 - base, 0.215, stone)
    k.box(u, 2.848, projection, 0.324, 0.233, 0.381, stone)
    k.box(u, 0.148, projection, 0.257, 0.341, 0.268, 'stone:#999284')
  }
}

function windows(k: Kit, w: number) {
  const lights: Opening[] = []
  for (let i = 0; i < 5; i++) {
    const x = (w * (i + 0.5)) / 5
    const shade = i === 1 ? 'glass:#465865' : 'glass:#708189'
    lights.push(
      {
        ring: rect(x, 3.62, 2.49, 2.265),
        cols: [0.267, 0.776],
        rows: [0.443],
        glass: shade,
        frame,
        sill: stone,
        bar: 0.059,
        deep: 0.115,
        rim: 0.075,
      },
      {
        ring: rect(x, 7.224, 2.5, 1.578),
        cols: [0.2, 0.794],
        glass: shade,
        frame,
        sill: stone,
        bar: 0.059,
        deep: 0.115,
        rim: 0.075,
      }
    )
  }
  wall(k, [0, w, canopy, eaves], stock, lights)
  for (const [i, o] of lights.entries()) {
    if (i === 2 || i === 3) continue
    const [[l, y], [r], [, top]] = o.ring
    const gaps = [0.288, 0.779, 0, 0, 0.178, 0.431, 0.679, 0.762, 0.23, 0.418][i]
    for (const s of [-1, 1]) {
      const width = (r - l) / 2 - gaps
      const n = Math.round(width / 0.094)
      for (let j = 0; j < n; j++) {
        const u = s === -1 ? l + 0.081 + (j * width) / n : r - 0.081 - ((j + 1) * width) / n
        flat(
          k,
          u,
          u + width / n,
          y + 0.11,
          top - 0.129 - 0.017 * ((i + j) % 6),
          -0.102,
          j % 2 ? '#c9c7bd' : '#bdbbb4'
        )
      }
    }
  }
  for (const x of [0.067, w - 0.067]) {
    k.cyl(x, 6.18, 0.088, 0.054, 0.054, 6.059, 'metal:#77736a', 7)
    k.rod(x, 9.201, 0.088, x, 9.31, 0.347, 0.055, 'metal:#77736a', 7)
  }
}

const model: BuildingDetail = {
  id: 'w126246147',
  name: 'Carlton Terrace',
  aliases: ['Cooper Trophies', 'One Stop'],
  view: [133.63, -2040.5, 122.86, -2041.33, 3.91],
  wall: stock,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points }) {
    if (points.length !== 8) return false
    const a = points[0],
      b = points[1],
      w = length(a, b),
      dx = (b[0] - a[0]) / w,
      dz = (b[1] - a[1]) / w
    const p = points.map(
      ([x, z]): Vec2 => [(x - a[0]) * dx + (z - a[1]) * dz, (z - a[1]) * dx - (x - a[0]) * dz]
    )
    const base = k.scope === 'building' ? -0.12 : -0.47
    onSite(k, a, b, () => {
      shops(k, w, base)
      windows(k, w)
      for (let i = 1; i < p.length; i++)
        on(k, p[i], p[(i + 1) % p.length], (span) => {
          const lights: Opening[] = []
          if (i === 6)
            for (const u of [2.61, 8.71, 15.98]) lights.push({ ring: rect(u, 1.81, 1.71, 0.627), cols: [0.5] })
          wall(k, [0, span, base, canopy], stock, lights)
          k.box(span / 2, canopy - 0.076, 0.023, span, 0.146, 0.097, stone)
        })
      deck(k, [[0, -8.77], [w, -8.77], ...p.slice(2)], canopy, 'matte:#74706a')
      sides(k, [0, w], [-8.79, 0], (span, side) => {
        if (side === 'front') return
        const lights: Opening[] = []
        if (side === 'back')
          for (const y of [4.247, 7.314])
            for (let j = -2; j <= 2; j++)
              lights.push({ ring: rect(j * 4.84, y, 1.847, 1.406), cols: [0.381], sill: stone, frame })
        wall(k, [-span / 2, span / 2, canopy, eaves], stock, lights)
      })
      k.at(w / 2, 0, -4.395, 0, () =>
        pitched(k, {
          w: w / 2,
          d: 4.395,
          eaves,
          ridge,
          finish: slate,
          hips: [3.529, 3.529],
          wall: stock,
          over: 0.242,
          trim: frame,
        })
      )
    })
    return true
  },
}
export default model
