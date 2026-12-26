import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { door, downpipe, pierced, sectional, type Opening } from '../regional/ironworksParts'
import { threshold, walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { glass, hall, lowRoof, produce, sheets, sliders, white } from './beehiveFoodStores'
import type { BuildingDetail } from './types'

// Unit 8 between Asda and the Cotswold Company, on the east side of the car park.
// 30 September 2012 from the north, 12 October 2014 from the south, and
// the south end with the fruit panel beside Cotswold on 1 June 2024.
// https://www.geograph.org.uk/photo/3158692
// https://www.geograph.org.uk/photo/4227132
// https://www.geograph.org.uk/photo/7793675
// Automatic pairs at the outside and inside, respectively 1.81 m and 1.35 m clear.
// https://www.accessable.co.uk/marks-and-spencer/access-guides/marks-and-spencer-beehive-cambridge-simply-food
// Roof and rear step, and tenancies in the planning inquiry.
// https://greatercambridgeplanning.org/media/f0un2koy/cd211a-benefit-delivery-plan-part-1.pdf#page=6
// https://greatercambridgeplanning.org/media/515icfot/cd603-agreed-statement-of-common-ground.pdf#page=6
const brick = 'stock:#b08c6a',
  baseBrick = 'stock:#454747',
  steel = 'metal:#a4abad',
  charcoal = 'enamel:#303638'
const eaves = 6

// The roofed name board projects above the doors. Keep its two tapered
// mast feet tight to the opening so they stay within the wall collision.
function board(k: Kit, foot: number) {
  const high = 8.59,
    depth = 1.56
  for (const s of [-1, 1]) {
    const x = s * 2.45
    k.cyl(x, (high + foot) / 2, 0.108, 0.1, 0.1, high - foot, white, 9)
    k.cyl(x, foot + 0.85, 0.108, 0.114, 0.162, 1.74, white, 9)
    k.cyl(x, high, 0.108, 0.128, 0.128, 0.045, white, 9)
    k.rod(x, 2.73, 0.12, x, 4.36, depth, 0.064, white, 7)
    k.rod(x, 4.04, 0.1, x, 4.04, depth, 0.062, white, 7)
    k.box(x, 6.91, 0.98, 0.105, 0.115, 2.37, white, -0.14)
    k.box(x, 5.52, depth, 0.102, 3.06, 0.106, white)
  }
  k.box(0, 6.99, 1.04, 5.11, 0.162, 2.42, steel, -0.14)
  k.box(0, 7.148, 2.25, 5.16, 0.12, 0.09, white)
  for (const y of [4.04, 6.77]) k.box(0, y, depth, 4.89, 0.077, 0.175, white)
  k.box(0, 5.405, depth, 4.74, 2.65, 0.134, '#173b32')
  const font = { font: 'Arial', weight: 400, height: 1.09, border: false }
  k.sign(0, 5.99, depth + 0.089, 2.31, 1.03, 'M&S', 'transparent', '#abc73b', 0, font)
  k.sign(0, 5.31, depth + 0.089, 2.13, 0.576, 'SIMPLY', 'transparent', '#f6f7ef', 0, font)
  k.sign(0, 4.76, depth + 0.089, 2.13, 0.695, 'FOOD', 'transparent', '#f6f7ef', 0, font)
  // Small double-faced blade for shoppers approaching along the row.
  k.box(-2.45, 4.08, 0.86, 0.104, 1.03, 1.32, charcoal)
  for (const s of [-1, 1])
    k.sign(-2.45 + s * 0.065, 4.08, 0.86, 1.22, 0.64, 'M&S', 'transparent', '#f8f7ec', (s * Math.PI) / 2, {
      font: 'Arial',
      weight: 500,
      height: 0.94,
      border: false,
    })
}

function entry(k: Kit, w: number, h: number, d: number) {
  panel(k, 0, h / 2, 0.005, w, h, 'glass:#244139')
  sliders(k, 0, 1.81, 1.35, d, white)
  for (const s of [-1, 1]) {
    k.box(s * 1.88, h / 2, d - 0.09, 0.084, h, 0.12, steel)
    k.box(s * 0.89, (h + 2.54) / 2, d - 0.083, 0.063, h - 2.54, 0.094, steel)
  }
  k.box(0, 2.56, d - 0.087, w, 0.09, 0.114, steel)
  panel(k, 0, h / 2, d - 0.172, w, h, glass)
}

function windowBay(k: Kit, w: number, h: number, d: number, side: number) {
  const z = d - 0.137
  if (side === -2) {
    panel(k, 0, h / 2, 0.008, w, h, 'enamel:#add0b9')
    for (let i = 1; i < 5; i++) panel(k, 0, (h * i) / 5, 0.022, w, 0.026, charcoal)
  } else if (side === 2) produce(k, w, h, true)
  else {
    panel(k, 0, h / 2, 0.005, w, h, 'glass:#3d4b46')
    const shelf = 'matte:#84735b'
    // Shelves behind the glass, split round the inner mullion.
    for (const s of [-1, 1]) {
      const x = s * w * 0.225
      k.box(x, 0.23, 0.395, w * 0.36, 0.45, 0.628, '#49463e')
      for (let i = 0; i < 3; i++) {
        const y = 0.48 + i * 0.395
        k.box(x, y, 0.412, w * 0.37, 0.048, 0.59, shelf)
        const tints =
          side < 0 ? ['#e7ded1', '#b7c4b0', '#a67548', '#805746'] : ['#d3bc79', '#893c3a', '#748c63', '#e5d2b3']
        for (let j = 0; j < 4; j++) {
          const height = 0.205 + ((i + j) % 3) * 0.051
          k.box(
            x + (j - 1.5) * w * 0.084,
            y + height / 2 + 0.025,
            0.49,
            w * 0.074,
            height,
            0.227,
            tints[(i + j) % 4]
          )
        }
      }
    }
    for (const t of [-0.25, 0, 0.25]) k.box(t * w, h / 2, z, 0.062, h, 0.093, steel)
    k.box(0, 2.26, z, w, 0.082, 0.097, steel)
    panel(k, 0, 1.69, z - 0.034, w, 0.046, white)
  }
  panel(k, 0, h / 2, z - 0.065, w, h, glass)
  for (const s of [-1, 1]) k.box((s * (w - 0.07)) / 2, h / 2, z, 0.07, h, 0.105, steel)
  k.box(0, 0.007, d / 2 + 0.025, w + 0.052, 0.085, d + 0.14, steel)
}

function front(k: Kit, w: number, base: number, foot: number) {
  const pitch = w / 5
  const openings: Opening[] = [
    { x: 0, w: 4.32, y: foot, h: 4.88 - foot, deep: 0.87, lining: steel, plain: true, fill: entry },
  ]
  for (const i of [-2, -1, 1, 2]) {
    const x = i * pitch,
      end = Math.abs(i) === 2
    const sill = end ? 0.75 : 0.41
    openings.push({
      x,
      w: pitch - 0.61,
      y: sill,
      h: 4.88 - sill,
      deep: end ? 0.24 : 0.99,
      lining: charcoal,
      plain: true,
      fill: (k, w, h, d) => windowBay(k, w, h, d, i),
    })
    panel(k, x, (base + sill) / 2, 0.014, pitch - 0.61, sill - base, baseBrick)
  }
  pierced(k, [-w / 2, w / 2], [base, eaves], brick, openings)
  for (const i of [-2, -1, 1, 2]) {
    const x = (i - 0.5 * Math.sign(i)) * pitch
    panel(k, x, (base + 0.75) / 2, 0.014, 0.61, 0.75 - base, baseBrick)
  }
  k.box(0, 5.94, 0.06, w, 0.136, 0.245, steel)
  k.box(0, 5.72, 0.111, w, 0.068, 0.141, white)
  board(k, foot)
}

export default {
  id: 'w42867738',
  name: 'M&S Foodhall at the Beehive Centre',
  aliases: ['Cambridge Beehive Simply Food', 'Marks & Spencer Beehive Centre', '8 Beehive Centre'],
  view: [1849, -160.16, 1857.955, -156.076, 3.44],
  wall: brick,
  roof: sheets,
  eaves,
  roofRise: 3.2,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    // The rear loading wing projects another 12 m south, against the
    // neighbour. Continue the gable across its flat roof at the step.
    const dx = p[0][0] - p[5][0],
      dz = p[0][1] - p[5][1]
    const ux = p[3][0] - p[2][0],
      uz = p[3][1] - p[2][1]
    const at = ((p[0][0] - p[2][0]) * dz - (p[0][1] - p[2][1]) * dx) / (ux * dz - uz * dx)
    const corner: Vec2 = [p[2][0] + at * ux, p[2][1] + at * uz]
    hall(k, [p[4], p[5]], [p[3], corner], eaves, 3.2, steel, true)
    lowRoof(k, [p[0], p[1], p[2], corner], eaves)
    walls(k, site, eaves, (f, base, i) => {
      const half = f.w / 2
      if (i === 4) return front(k, f.w, base, threshold(k, site, f, 0) + 0.023)
      if (i === 3) return // Asda’s taller gable closes this entire shared side.
      if (i === 0 || i === 5) {
        // The last 1.75 m beside the Cotswold Company returns to the shopfront.
        const end = i === 5 ? 1.75 : 0
        if (end) panel(k, -half + end / 2, (base + eaves) / 2, 0, end, eaves - base, brick)
        panel(k, end / 2, (base + eaves) / 2, -0.026, f.w - end, eaves - base, brick)
        return
      }
      const holes: Opening[] = []
      if (i === 2) {
        const foot = threshold(k, site, f, -9.84)
        holes.push(
          {
            x: -9.84,
            w: 3.72,
            y: foot + 0.055,
            h: 4.07,
            lining: steel,
            plain: true,
            fill: sectional('metal:#848d91'),
          },
          {
            x: 6.21,
            w: 1.19,
            y: threshold(k, site, f, 6.21) + 0.03,
            h: 2.24,
            lining: steel,
            plain: true,
            fill: door(charcoal),
          }
        )
        k.box(-9.84, foot + 4.37, 0.45, 4.14, 0.143, 1.1, steel)
        for (const x of [-16.34, -4.17, 16.53]) downpipe(k, x, base, eaves - 0.24, steel)
      }
      pierced(k, [-half, half], [base, eaves], brick, holes)
      panel(k, 0, 5.1, 0.021, f.w, 1.65, 'metal:#a6abac')
      k.box(0, 5.96, 0.023, f.w, 0.103, 0.135, charcoal)
    })
    return true
  },
} satisfies BuildingDetail
