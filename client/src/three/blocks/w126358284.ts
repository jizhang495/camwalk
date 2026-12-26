import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { door, downpipe, pierced, sectional, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { glass, hall, lowRoof, produce, sheets, sliders, white } from './beehiveFoodStores'
import type { BuildingDetail, Elevation } from './types'

// Unit 9 on the east side of the Beehive Centre, Coldham’s Lane.
// Entrance and return on 1 June 2024, sunshades from the north on 5 August 2024.
// https://www.geograph.org.uk/photo/8211461
// https://www.geograph.org.uk/photo/7841795
// https://www.geograph.org.uk/photo/4227132
// Rail side on 20 April 2014, 17 February 2015 and 4 June 2016. Dark base,
// upper brick, roof plant, ladder, sign and covered loading yard.
// https://www.geograph.org.uk/photo/4013360
// https://www.geograph.org.uk/photo/4366002
// https://www.geograph.org.uk/photo/5012319
// Door sizes and two front pairs plus one side pair.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/asda
// Roof plan and occupancy from the Beehive inquiry.
// https://greatercambridgeplanning.org/media/f0un2koy/cd211a-benefit-delivery-plan-part-1.pdf#page=6
// https://greatercambridgeplanning.org/media/515icfot/cd603-agreed-statement-of-common-ground.pdf#page=6
// Opening date and proposed relocation.
// https://www.greatercambridgeplanning.org/media/oghfuk5y/cambridge-sub-region-retail-study.pdf#page=59
// https://greatercambridgeplanning.org/media/ftajsuk3/cd206-economic-impact-assessment.pdf#page=21

const eaves = 7.9,
  canopy = 6.53
const buff = 'stock:#dab98f',
  brick = 'stock:#ba8866',
  dark = 'stock:#494746'
const frame = 'enamel:#296554',
  cap = 'metal:#aeb5b7',
  zinc = 'metal:#767f83'

function letters(k: Kit, x: number, y: number) {
  k.sign(x, y, 0.116, 5.32, 1.94, 'ASDA', 'transparent', '#34b64c', 0, {
    font: '"Arial Black",Arial,sans-serif',
    height: 1.04,
    weight: 900,
    tracking: -0.057,
    raised: true,
    border: false,
  })
}

function fascia(k: Kit, w: number) {
  const n = Math.round(w / 3.85)
  panel(k, 0, 7.19, 0.025, w, 1.22, 'enamel:#c0c8cf')
  for (let i = 1; i < n; i++) panel(k, w * (i / n - 0.5), 7.19, 0.04, 0.032, 1.22, zinc)
  k.box(0, 6.6, 0.054, w, 0.085, 0.13, cap)
  k.box(0, 7.82, 0.01, w, 0.195, 0.29, cap)
}

function flood(k: Kit, x: number, y: number) {
  k.box(x, y, 0.15, 0.065, 0.07, 0.31, zinc)
  k.box(x, y, 0.33, 0.33, 0.105, 0.23, zinc)
  k.box(x, y - 0.057, 0.33, 0.26, 0.025, 0.17, '#f0ecdd')
}

function lobby(k: Kit, w: number, h: number, d: number) {
  const z = d - 0.11
  panel(k, 0, h / 2, 0.005, w, h, 'glass:#143832')
  for (const s of [-1, 1]) {
    sliders(k, s * 1.79, 1.7, 2, d, white)
    k.box(s * 3.69, h / 2, d, 0.205, h, 0.22, white)
    for (const x of [1.04, 2.17, 3.16]) k.box(s * x, (h + 3.25) / 2, z, 0.056, h - 3.25, 0.082, frame)
    k.box(s * 1.79, 2.94, z + 0.025, 3.57, 0.68, 0.105, s < 0 ? '#80b936' : '#252d30')
    k.sign(
      s * 1.79,
      2.94,
      z + 0.09,
      3.06,
      0.5,
      s < 0 ? 'Welcome' : 'happy to help',
      'transparent',
      '#ffffff',
      0,
      { font: 'Arial', height: 0.74, border: false }
    )
    // Short banks of stock behind the glass side lights.
    const side = s * (w / 2 - 0.96)
    k.box(side, 0.38, 0.42, 1.7, 0.72, 0.67, '#373d38')
    for (const y of [0.76, 1.12]) {
      k.box(side, y, 0.43, 1.73, 0.06, 0.69, '#333934')
      for (let j = 0; j < 4; j++)
        k.box(
          side + (j - 1.5) * 0.4,
          y + 0.135,
          0.5,
          0.37,
          0.21,
          0.42,
          j === 1 ? '#e3b55b' : j === 2 ? '#c15b43' : '#65963b'
        )
    }
  }
  k.box(0, (h + 3.25) / 2, z, 0.063, h - 3.25, 0.085, frame)
  k.box(0, 2.56, z, 7.26, 0.087, 0.275, white)
  panel(k, 0, h / 2, z - 0.039, w, h, glass)
}

function entrance(k: Kit, w: number, base: number, foot: number) {
  pierced(k, [-w / 2, w / 2], [base, eaves], buff, [
    { x: 0, y: foot, w: 11.36, h: 5.92 - foot, deep: 1.14, plain: true, lining: frame, fill: lobby },
  ])
  k.box(0, 8.156, -0.133, w, 0.512, 0.266, buff)
  k.box(0, 8.432, -0.117, w + 0.066, 0.091, 0.35, cap)
  for (const s of [-1, 1]) flood(k, s * 3.69, 6.38)
  letters(k, 0, 7.07)
}

// Powder-coated blades in twelve banks. Each bank pivots as a unit.
// The walkable edge is at the brick fins. Recess the glass behind them.
function shades(k: Kit, w: number, h: number, d: number) {
  const pitch = w / 12
  panel(k, 0, h / 2, 0.015, w, h, 'glass:#183634')
  panel(k, 0, h / 2, d - 0.16, w, h, glass)
  for (let i = 0; i <= 12; i++) {
    const x = (i - 6) * pitch
    k.box(x, h / 2, d - 0.08, 0.205, h, 0.49, brick)
    k.box(x, h + 0.31, d + 0.23, 0.145, 0.62, 0.98, zinc)
    k.box(x, 4.18, d + 0.505, 0.092, 2.7, 0.095, white)
    if (i === 12) break
    const mid = x + pitch / 2
    k.box(mid, h / 2, d - 0.128, 0.068, h, 0.085, frame)
    const angle = [0.29, 1.2, 0.42, 0.36, 0.75, 1.21, 0.32, 0.85, 0.81, 0.34, 0.66, 1.1][i]
    for (let j = 0; j < 6; j++)
      k.box(mid, 3.055 + j * 0.329, d + 0.51, pitch - 0.104, 0.056, 0.322, 'enamel:#cbd0cf', angle)
    if (i > 7) {
      panel(k, mid, 1.92, 0.064, pitch - 0.08, 1.31, i === 9 ? '#197575' : i === 10 ? '#252b2b' : '#546d55')
      if (i === 10)
        k.sign(mid, 1.91, 0.085, 2.56, 0.8, 'George.', 'transparent', '#f1efe9', 0, {
          font: 'Georgia',
          height: 0.93,
          border: false,
          weight: 400,
        })
    } else {
      // Checkout ends, with the dark belt and a short raised screen.
      k.box(mid, 0.45, 0.24, 2.16, 0.86, 0.41, i % 2 ? '#364743' : '#466557')
      k.box(mid, 0.91, 0.255, 2.23, 0.068, 0.44, '#222e32')
      k.box(mid + 0.62, 1.1, 0.24, 0.36, 0.35, 0.097, '#3c4042')
    }
  }
  k.box(0, 1.89, d - 0.115, w, 0.057, 0.071, frame)
}

function atm(k: Kit, x: number) {
  k.box(x, 1.09, 0.11, 1.03, 1.48, 0.15, zinc)
  panel(k, x, 1.17, 0.197, 0.78, 0.97, '#292e30')
  panel(k, x - 0.065, 1.39, 0.213, 0.42, 0.31, '#82b6ad')
  k.box(x, 1.043, 0.212, 0.59, 0.064, 0.092, cap)
  k.box(x, 0.834, 0.218, 0.37, 0.045, 0.062, '#181f22')
}

// Shop windows along the return towards M&S. The upper green fruit
// panels continue over a pair of cash points in the grey lower band.
function posters(k: Kit, w: number, base: number) {
  const pitch = w / 5,
    holes: Opening[] = []
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * pitch
    holes.push({
      x,
      y: 0.55,
      w: pitch - 0.57,
      h: 4.22,
      plain: true,
      lining: zinc,
      deep: 0.22,
      fill(k, w, h, d) {
        if (!i) {
          panel(k, 0, h / 2, 0.012, w, h, '#d1c7b7')
          panel(k, w / 4, h / 2, 0.024, w / 2, h, '#3a4c61')
          k.sign(-w * 0.235, 1.13, 0.045, 1.82, 0.68, 'George.', 'transparent', '#283233', 0, {
            font: 'Georgia',
            height: 0.86,
            weight: 400,
            border: false,
          })
        } else if (i === 3) {
          panel(k, 0, 1.28, 0.012, w, 2.56, '#41464a')
          k.at(0, 2.56, 0, 0, () => produce(k, w, h - 2.56, false))
          for (const s of [-1, 1]) atm(k, s * 0.98)
        } else {
          k.at(0, 2.56, 0, 0, () => produce(k, w, h - 2.56, i === 4))
          panel(k, 0, 1.28, 0.012, w, 2.56, 'glass:#405553')
          panel(k, 0, 1.28, d - 0.037, w, 2.56, glass)
        }
        for (const y of [2.56, 3.39]) panel(k, 0, y, d - 0.022, w, 0.035, '#283033')
        k.box(0, h / 2, d - 0.044, 0.038, h, 0.063, zinc)
      },
    })
    if (i % 2 === 0) flood(k, x, 5.52)
  }
  pierced(k, [-w / 2, w / 2], [base, eaves], brick, holes)
  fascia(k, w)
}

function plant(k: Kit, x: number) {
  const y = eaves + 0.79
  k.box(x, y, -2.08, 6.8, 1.57, 2.7, 'metal:#b5b8b9')
  for (let i = 0; i < 4; i++)
    panel(k, x + (i - 1.5) * 1.62, y, -0.71, 1.53, 1.26, i === 1 ? '#aaaead' : '#737e83')
  k.cyl(x - 2.2, eaves + 1.86, -1.7, 0.18, 0.18, 0.65, cap, 8)
  k.cyl(x + 1.8, eaves + 1.78, -2.5, 0.12, 0.12, 0.51, cap, 8)
}

function service(k: Kit, site: Feature, f: Elevation, base: number, i: number) {
  const { w } = f,
    holes: Opening[] = []
  const opening = (x: number, loading = false) =>
    holes.push({
      x,
      y: threshold(k, site, f, x) + 0.035,
      w: loading ? 4.14 : 1.18,
      h: loading ? 4.43 : 2.21,
      plain: true,
      lining: zinc,
      fill: loading ? sectional('metal:#a0a7a8') : door('enamel:#5c6566'),
    })
  if (i === 2) {
    opening(-19.3)
    opening(9.4)
    letters(k, w / 2 - 15.12, 6.39)
    const x = w / 2 - 4.58
    for (const s of [-1, 1]) k.box(x + s * 0.29, 5.04, 0.154, 0.044, 8.12, 0.054, zinc)
    for (let j = 0; j < 20; j++) k.box(x, 2.91 + j * 0.306, 0.16, 0.59, 0.036, 0.048, zinc)
    k.box(x, 2.52, 0.191, 0.68, 2.47, 0.06, zinc)
    for (const y of [1.13, 4.27, 7.58]) k.box(x, y, 0.078, 0.66, 0.056, 0.162, zinc)
    for (const y of [7.41, 8.21, 9]) {
      for (const side of [-1, 1]) k.box(x + side * 0.29, y, 0.42, 0.033, 0.034, 0.55, zinc)
      k.box(x, y, 0.694, 0.61, 0.034, 0.032, zinc)
    }
    for (const dx of [9.44, 16.49]) plant(k, w / 2 - dx)
    flood(k, w / 2 - 1.04, 3.18)
  }
  if (i === 4) {
    for (const x of [-20, -14.7, -9.4]) opening(x, true)
    opening(-4.9)
    k.box(-12.76, 6.81, 1.41, 23.1, 0.23, 2.96, zinc)
    k.box(-12.76, 6.83, 2.93, 23.14, 0.34, 0.19, cap)
    for (const x of [-20, -14.7, -9.4]) k.box(x, 6.66, 1.56, 1.13, 0.085, 0.23, '#f8f5df')
  }
  if (i === 5) opening(18.7)
  pierced(k, [-w / 2, w / 2], [base, eaves], buff, holes)
  if (i === 2 || i === 4 || i === 5) {
    const top = 3.55
    // Recesses continue through the darker brick dado.
    const gaps = holes.map((o) => [o.x - o.w / 2, o.x + o.w / 2])
    let l = -w / 2
    for (const [a, b] of [...gaps, [w / 2, w / 2]]) {
      panel(k, (l + a) / 2, (top + base) / 2, 0.015, a - l, top - base, dark)
      l = b
    }
    for (const s of [-1, 1]) downpipe(k, s * (w / 2 - 0.49), base, eaves - 0.16, zinc)
  }
  k.box(0, eaves, 0, w - 0.04, 0.083, 0.135, cap)
}

export default {
  id: 'w126358284',
  name: 'Asda at the Beehive Centre',
  aliases: ['Asda Cambridge Superstore', '9 Beehive Centre'],
  view: [1853.319, -206.32, 1867.505, -200.026, 3.81],
  wall: brick,
  roof: sheets,
  eaves,
  roofRise: 2,
  mass(k, site) {
    const p = site.points
    if (p.length !== 16) return false
    hall(k, [p[6], p[7], p[14], p[15]], [p[5], p[4], p[1], p[0]], eaves, 2, buff)
    lowRoof(k, [p[1], p[2], p[3], p[4]], eaves)
    lowRoof(k, [p[7], p[8], p[9], p[12], p[13], p[14]], eaves)
    lowRoof(k, p.slice(9, 13), canopy)
    const [x, z] = p[9],
      [u, v] = p[12]
    sheet(
      k,
      [
        [x, canopy, z],
        [u, canopy, v],
        [u, eaves, v],
        [x, eaves, z],
      ],
      'enamel:#c2c9cd'
    )
    walls(k, site, eaves, (f, base, i) => {
      const { w } = f,
        half = w / 2
      if (i < 6) return service(k, site, f, base, i)
      if (i === 12) return entrance(k, w, base, threshold(k, site, f, 0) + 0.025)
      if (i === 14) return posters(k, w, base)
      if (i === 10) {
        pierced(k, [-half, half], [base, canopy], brick, [
          { x: 0, y: 0.47, w: w - 0.22, h: 5.43, deep: 0.71, plain: true, lining: frame, fill: shades },
        ])
        k.box(0, 6.465, 0.481, w, 0.13, 0.962, zinc)
        k.box(0, 6.515, 0.952, w, 0.084, 0.113, cap)
        return
      }
      if (i === 13) {
        const foot = threshold(k, site, f, -1.91) + 0.023
        pierced(k, [-half, half], [base, eaves], buff, [
          {
            x: -1.91,
            y: foot,
            w: 3.51,
            h: 5.92 - foot,
            deep: 0.84,
            plain: true,
            lining: frame,
            fill(k, w, h, d) {
              panel(k, 0, h / 2, 0.006, w, h, 'glass:#183b36')
              sliders(k, 0, 1.7, 2, d, white)
              panel(k, 0, h / 2, d - 0.11, w, h, glass)
              k.box(0, (h + 2.55) / 2, d - 0.094, 0.072, h - 2.55, 0.112, frame)
            },
          },
        ])
        return
      }
      if (i === 8) {
        pierced(k, [-half, half], [base, eaves], brick, [
          {
            x: -5.21,
            y: 0.39,
            w: 5.56,
            h: 5.22,
            deep: 0.19,
            plain: true,
            lining: frame,
            fill(k, w, h, d) {
              panel(k, 0, h / 2, 0.013, w, h, 'glass:#1a403a')
              for (const x of [-1.4, 0, 1.4]) k.box(x, h / 2, d - 0.076, 0.061, h, 0.086, frame)
              k.box(0, 3.34, d - 0.094, w, 0.076, 0.086, frame)
            },
          },
        ])
        letters(k, 3.05, 5.12)
        flood(k, 6.87, 6.23)
        fascia(k, w)
        return
      }
      const low = i === 9 || i === 11
      pierced(k, [-half, half], [base, low ? canopy : eaves], i === 15 ? buff : brick)
      if (i === 6 || i === 7) fascia(k, w)
    })
    return true
  },
} satisfies BuildingDetail
