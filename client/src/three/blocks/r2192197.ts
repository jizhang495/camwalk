import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, walls } from '../regional/placeParts'
import { panel, reveal } from '../regional/westCambridgeLabs'
import { louvres } from '../regional/babbageParts'
import { chalk, olive, pine, red, stairFront } from './schofieldEntrance'
import { schofieldRoof } from './schofieldRoof'
import type { BuildingDetail, Elevation } from './types'

// High Cross, west of the British Antarctic Survey. The photographed
// entrance faces south. Annand and Mustoe's extension wraps the earlier lab.
// https://www.eng.cam.ac.uk/news/new-centre-geotechnical-engineering
// https://www-geo.eng.cam.ac.uk/sites/default/files/media/Schofield.jpg
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-engineering-schofield-centrifuge-centre
const grey = 'metal:#aab0a4'
const timber = '#95795f'
const panes = ['glass:#52727a', 'glass:#435f65', 'glass:#57777e', 'glass:#749091']

// Long walls have independently framed lights beneath a continuous hood.
function lights(k: Kit, x: number, y: number, w: number, h: number, n: number, seed = 0) {
  reveal(k, x, y, 0.024, w, h, 0.107, pine, panes[seed % 4])
  const bay = (w - 0.126) / n
  for (let j = 0; j < n; j++) {
    const u = x + (j + 0.5 - n / 2) * bay
    if (j % 3 === 1) panel(k, u, y, 0.051, bay - 0.063, h - 0.138, panes[(seed + j) % 4])
    if (j) k.box(u - bay / 2, y, 0.073, 0.066, h - 0.047, 0.108, pine)
  }
  panel(k, x, y + h * 0.21, 0.077, w - 0.091, 0.054, pine)
}

function service(k: Kit, site: Feature, face: Elevation, x: number, w: number, roller = false) {
  const floor = threshold(k, site, face, x)
  const h = roller ? 2.78 : 2.15
  k.at(x, floor, 0, 0, () => {
    k.box(0, h / 2, 0.051, w + 0.18, h + 0.15, 0.103, pine)
    k.box(0, h / 2, 0.106, w, h, 0.019, roller ? 'metal:#919593' : red)
    k.box(0, 0.019, 0.098, w + 0.08, 0.07, 0.236, 'stone:#aea793')
    k.box(0, h + 0.116, 0.085, w + 0.29, 0.163, 0.245, red)
    if (roller) {
      for (let j = 1; j < 18; j++) panel(k, 0, (j * h) / 18, 0.13, w, 0.025, 'metal:#5a6260')
      k.box(0, 0.089, 0.14, w, 0.097, 0.057, pine)
    } else {
      panel(k, 0, 1.54, 0.129, w - 0.34, 0.8, 'glass:#35474c')
      k.box(w / 2 - 0.11, 1.036, 0.144, 0.057, 0.26, 0.097, grey)
      k.box(0, 0.162, 0.119, w - 0.1, 0.185, 0.037, grey)
    }
  })
}

function boards(k: Kit, x: number, y: number, w: number, h: number) {
  panel(k, x, y, 0.02, w, h, timber)
  const n = Math.ceil(w / 0.25)
  for (let i = 1; i < n; i++)
    panel(k, x + (i / n - 0.5) * w, y, 0.034, 0.025, h, i % 3 === 0 ? '#655345' : '#786250')
}

function lab(k: Kit, site: Feature, face: Elevation, i: number) {
  const w = face.w
  if (i === 0) {
    lights(k, -3.41, 1.44, 7.53, 1.04, 7)
    boards(k, 3.52, 1.265, 5.69, 1.82)
    k.box(0, 2.325, 0.1, w, 0.16, 0.34, olive)
  }
  if (i === 3) {
    // Over the shutter and the personnel door the glass follows the roof.
    const l = -w / 2 + 0.074,
      r = w / 2 - 0.115
    sheet(
      k,
      [
        [l, 2.84, 0.026],
        [r, 2.84, 0.026],
        [r, 3.431, 0.026],
        [l, 5.843, 0.026],
      ],
      'glass:#496466'
    )
    for (let j = 0; j <= 7; j++) {
      const top = 5.856 - j * 0.346
      k.box(l + ((r - l) * j) / 7, (top + 2.84) / 2, 0.055, 0.074, top - 2.84, 0.144, pine)
    }
    k.box(0, 2.807, 0.055, w, 0.11, 0.207, red)
    service(k, site, face, -2.685, 2.406, true)
    service(k, site, face, 1.76, 1.079)
    boards(k, 3.219, 1.307, 1.46, 2.71)
    k.box(0, 4.781, 0.126, Math.hypot(w, 2.49) + 0.14, 0.154, 0.35, olive, 0, 0, Math.atan2(-2.49, w))
  }
  if (i === 4) {
    k.box(0, 3.491, 0.103, w, 0.154, 0.3, olive)
    for (const [j, x] of [-23.33, -16.53, -9.73, -2.93, 3.87, 10.67, 17.47, 24.27].entries()) {
      if (j === 5) service(k, site, face, x, 2.86, true)
      else if (j === 6) louvres(k, x, 2.14, 3.74, 1.16, 7, grey)
      else lights(k, x, 1.883, j === 7 ? 4.11 : 5.601, j > 3 ? 1.224 : 1.674, j === 7 ? 3 : 5, j)
      if (j !== 7) k.box(x + 3.3, 1.666, 0.052, 0.11, 3.208, 0.145, red)
    }
  }
  if (i === 5) {
    // High central process hall above the two low flanking ranges.
    const ridge = -2.06
    lights(k, ridge, 5.595, 7.72, 1.51, 7, 1)
    for (const sign of [-1, 1]) {
      k.box(ridge + sign * 2.15, 7.22, 0.099, 4.74, 0.153, 0.245, olive, 0, 0, -sign * 0.317)
      k.box(ridge + sign * 4.235, 4.01, 0.068, 0.139, 4.86, 0.189, red)
    }
    lights(k, -10.56, 2.068, 6.31, 1.139, 5, 3)
    louvres(k, ridge, 2.58, 3.38, 0.632, 5, grey)
    lights(k, 6.05, 2.031, 5.42, 1.276, 4, 2)
    boards(k, 11.55, 1.93, 4.92, 2.16)
  }
  if (i === 6) {
    louvres(k, -2.01, 2.062, 3.07, 0.81, 6, grey)
    lights(k, 2.31, 1.96, 3.911, 1.155, 3, 1)
    for (const s of [-1, 1]) k.box((s * w) / 4, 3.714, 0.115, 5.67, 0.142, 0.331, olive, 0, 0, -s * 0.23)
  }
  if (i === 7) {
    service(k, site, face, -2.418, 1.075)
    lights(k, 1.142, 1.739, 3.903, 1.12, 3, 1)
    k.box(0, 3.11, 0.067, w, 0.124, 0.204, pine)
  }
  if (i === 9) louvres(k, 0, 3.226, 2.943, 0.83, 6, grey)
  if (i === 10) {
    k.box(0, 3.325, 0.082, w, 0.159, 0.294, olive)
    service(k, site, face, -9.77, 2.535, true)
    lights(k, -5.358, 1.932, 4.324, 1.224, 4, 2)
    boards(k, -0.57, 1.711, 3.71, 2.861)
    lights(k, 4.53, 1.963, 5.426, 1.644, 5, 3)
    service(k, site, face, 8.583, 0.984)
    louvres(k, 10.811, 2.16, 1.884, 0.854, 6)
  }
  const pipeTop = i === 0 ? 2.36 : i === 4 ? 3.55 : i === 6 ? 3.17 : i === 10 ? 3.35 : 0
  if (pipeTop)
    for (const s of [-1, 1]) {
      const x = s * (w / 2 - 0.196)
      const y = threshold(k, site, face, x)
      k.cyl(x, (y + pipeTop) / 2, 0.092, 0.057, 0.057, pipeTop - y, red, 7)
    }
}

export default {
  id: 'r2192197',
  name: 'Schofield Centrifuge Centre',
  aliases: ['Schofield Centre'],
  view: [-2612.4, -1025.3, -2603.59, -1041.859, 3.55],
  wall: chalk,
  roof: olive,
  eaves: 4.1,
  roofRise: 4.22,
  mass(k, site) {
    const court = site.holes?.[0]
    if (site.points.length !== 12 || court?.length !== 4) return false
    schofieldRoof(k, site)
    const tops = [2.35, 2.35, 5.6, 6.04, 3.55, 3.09, 3.12, 3.14, 3.14, 4.69, 3.35, 3.35]
    walls(k, site, 4.1, (face, base, i) => {
      const { w } = face
      if (i === 1) {
        const floor = threshold(k, site, face, 3.36 - w / 2)
        k.at(-w / 2, 0, 0, 0, () => stairFront(k, w, base, floor))
        return
      }
      const top = tops[i]
      const end = i === 3 ? 3.55 : i === 8 ? 4.69 : i === 9 ? 3.35 : i === 11 ? 4.82 : top
      sheet(
        k,
        [
          [-w / 2, base, 0],
          [w / 2, base, 0],
          [w / 2, end, 0],
          [-w / 2, top, 0],
        ],
        i === 9 ? grey : chalk
      )
      k.box(0, (base + 0.136) / 2, 0.016, w, 0.136 - base, 0.06, 'stone:#736f65')
      lab(k, site, face, i)
    })
    walls(
      k,
      site,
      3.66,
      ({ w }, base, i) => {
        const h = i === 1 ? 5.96 : i === 3 ? 3.8 : 3.66
        panel(k, 0, (base + h) / 2, 0, w, h - base, chalk)
        k.box(0, h - 0.048, 0.052, w, 0.111, 0.151, olive)
        if (i % 2) {
          lights(k, -2.419, 1.689, 4.081, 1.567, 4, i)
          lights(k, 2.415, 1.689, 4.12, 1.567, 4, i + 1)
          if (i === 1) lights(k, 0, 4.525, 9.352, 1.076, 8)
        } else louvres(k, 0, 2.103, 1.624, 0.748, 5)
      },
      court
    )
    return true
  },
} satisfies BuildingDetail
