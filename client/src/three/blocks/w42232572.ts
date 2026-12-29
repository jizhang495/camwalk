import type { Kit } from '../kit'
import { threshold, walls } from '../regional/placeParts'
import { panel, windowGlass } from '../wallPanel'
import { display } from './henleyPark'
import { eaves as parkEaves, retailRoof, sheetMetal, sliders, trim, yard } from './newmarketRetailPark'
import type { BuildingDetail } from './types'

const eaves = 8,
  rise = 1.9,
  offset = eaves - parkEaves
const clay = 'matte:#d79e76',
  joint = '#905e42',
  silver = 'enamel:#e5e9eb',
  frame = 'metal:#25292d'

// Narrow horizontal clay tiles. Keep the courses level through the piers
// and across the heads of the two metal-framed display openings.
function tiles(k: Kit, start: number, end: number, bottom: number) {
  const x = (start + end) / 2,
    w = Math.abs(end - start),
    h = 6.46 - bottom
  k.box(x, bottom + h / 2, -0.09, w, h, 0.18, clay)
  const n = Math.round(w / 0.43)
  for (let i = 1; i < n; i++) panel(k, start + ((end - start) * i) / n, bottom + h / 2, 0.009, 0.022, h, joint)
  for (let y = 6.24; y > bottom + 0.02; y -= 0.22) panel(k, x, y, 0.012, w, 0.021, joint)
}

// Shallow rack behind the nearest pane. Pick up the colour breaks beside
// the entrance without copying a particular poster or promotion.
function rack(k: Kit, x: number) {
  for (const s of [-1, 1]) k.box(x + s * 0.49, 1.19, -0.3, 0.045, 2.11, 0.055, trim)
  for (let row = 0; row < 3; row++) {
    const y = 0.73 + row * 0.53
    k.box(x, y, -0.17, 1.04, 0.044, 0.28, trim)
    for (let i = 0; i < 3; i++) {
      const u = x + (i - 1) * 0.305
      const colour = ['#df7831', '#358680', '#4981a3', '#c9a44e'][(row + i) % 4]
      k.box(u, y + 0.209, -0.203, 0.27, 0.37, 0.15, colour)
      panel(k, u, y + 0.192, -0.12, 0.22, 0.21, '#2e3337')
      panel(k, u, y + 0.31, -0.118, 0.152, 0.025, '#e2e2d6')
    }
  }
}

// The parked van conceals most of the right display. Keep the products
// low and anonymous, with a clear view of the transom above the shelves.
function cases(k: Kit, x: number, w: number) {
  const paints = ['#bd5829', '#839392', '#56595a', '#b78f38']
  for (const side of [-1, 1]) k.box(x + side * (w / 2 - 0.03), 0.477, -0.283, 0.05, 0.65, 0.068, trim)
  for (let row = 0; row < 2; row++) {
    const y = 0.28 + row * 0.48
    k.box(x, y, -0.177, w, 0.051, 0.32, trim)
    for (let i = 0; i < 4; i++) {
      const u = x + ((i - 1.5) * w) / 4
      k.box(u, y + 0.18, -0.165, w / 4 - 0.045, 0.307, 0.22, paints[(i + 2 * row) % 4])
      k.box(u, y + 0.34, -0.165, 0.159, 0.055, 0.048, frame)
      panel(k, u, y + 0.19, -0.047, w * 0.12, 0.062, '#d1cfc9')
    }
  }
}

// Five silver cassettes over the right window, the last one turning
// down to the pavement. The left edge is cropped in the 2021 view.
function showcase(k: Kit, side: number, half: number, base: number) {
  const inner = side === 1 ? 4 : 4.78,
    outer = 9.82,
    count = side === 1 ? 5 : 4,
    pitch = (outer - inner) / count,
    span = (count - 1) * pitch,
    x = side * (inner + span / 2),
    post = side * (outer - pitch / 2)
  for (const [from, to] of [
    [3, inner],
    [outer, half],
  ]) {
    tiles(k, side * from, side * to, 0.19)
    k.box((side * (from + to)) / 2, (base + 0.19) / 2, -0.078, to - from, 0.19 - base, 0.17, '#51473d')
  }
  tiles(k, side * inner, side * outer, 5.02)
  k.box((side * (inner + outer)) / 2, 4.41, -0.084, outer - inner, 1.22, 0.19, frame)
  for (let i = 0; i < count; i++)
    k.box(side * (inner + (i + 0.5) * pitch), 4.41, 0.046, pitch - 0.022, 1.185, 0.092, silver)
  k.box(post, (3.8 + base) / 2, -0.09, pitch, 3.8 - base, 0.2, frame)
  for (let i = 0; i < 3; i++) k.box(post, 0.75 + i * 1.22, 0.046, pitch - 0.022, 1.195, 0.092, silver)
  if (side === 1) {
    k.box(post, 4.774, 0.132, 0.242, 0.256, 0.12, trim)
    k.box(post, 4.75, 0.207, 0.175, 0.13, 0.056, '#e6e3d6', -0.42)
  }

  display(
    k,
    x,
    span,
    () => {
      cases(k, side * 0.12 * span, 1.89)
      if (side === 1) rack(k, 0.76 - span / 2)
    },
    '#292a2c'
  )
  k.box(x, (base + 0.02) / 2, -0.154, span, 0.02 - base, 0.35, frame)
  windowGlass(k, x, 3.19, 0.037, span, 1.22, 0, false, 'glass:#40515a')
  for (let i = 0; i <= 3; i++) k.box(x + (i / 3 - 0.5) * span, 1.96, 0.05, 0.069, 3.72, 0.176, frame)
}

// Separate clear sidelights from the sliding track. Keep the left notice
// holders and right counter behind the glazing, away from the threshold.
function sidelights(k: Kit) {
  for (const side of [-1, 1]) {
    const x = side * 2.28
    k.box(x, 1.19, -0.48, 1.44, 2.38, 0.07, '#22282a')
    for (const edge of [-1, 1]) k.box(x + edge * 0.695, 1.19, -0.205, 0.05, 2.38, 0.49, trim)
    k.box(x, 1.19, 0.035, 1.4, 2.38, 0.012, 'plateGlass:#b8c9cb')
  }
  for (const [x, w] of [
    [-2.53, 0.56],
    [-1.96, 0.332],
  ]) {
    k.box(x, 1.97, -0.177, 0.025, 0.77, 0.027, trim)
    k.box(x, 1.57, -0.132, w, 0.86, 0.081, '#dd7c33')
    panel(k, x, 1.58, -0.085, w - 0.077, 0.575, '#252c30')
    for (const y of [1.405, 1.718]) panel(k, x, y, -0.077, w * 0.57, 0.037, '#d3d0bb')
  }
  k.box(2.28, 0.557, -0.241, 1.24, 1.085, 0.332, '#74847f')
  k.box(2.28, 1.114, -0.225, 1.29, 0.065, 0.384, trim)
  k.box(2.14, 1.264, -0.245, 0.08, 0.244, 0.091, trim)
  k.box(2.14, 1.462, -0.217, 0.453, 0.307, 0.066, '#252729', -0.23)
  k.box(2.627, 1.213, -0.187, 0.172, 0.134, 0.21, '#babdb7', 0.22)
}

function entrance(k: Kit, base: number, sill: number) {
  k.box(0, (base + sill + 0.014) / 2, -0.126, 6, sill + 0.014 - base, 0.25, trim)
  k.at(0, sill, -0.143, 0, () => {
    sliders(k, 3.12, '#babdb4')
    sidelights(k)
    for (const side of [-1, 1]) {
      k.box(side * 2.28, 1.14, 0.069, 1.44, 0.068, 0.045, '#b8bcb7')
      k.box(side * 2.28, 0.093, 0.06, 1.44, 0.178, 0.066, trim)
      k.box(side * 2.28, 2.42, 0.064, 1.44, 0.19, 0.14, trim)
      for (const x of [1.59, 2.94]) k.box(side * x, 1.61, 0.107, 0.115, 3.22, 0.205, frame)
    }
    k.box(0, 2.855 - sill / 2, -0.003, 6, 0.73 - sill, 0.137, 'glass:#21262b')
  })
  k.box(0, 4.92, 0.022, 6, 3.4, 0.32, frame)
  k.box(0, 4.92, 0.218, 5.88, 3.31, 0.117, 'enamel:#ff842a')
  k.sign(0, 5.48, 0.303, 5.57, 1.54, 'halfords', 'transparent', '#262128', 0, {
    font: 'Arial,sans-serif',
    weight: 700,
    height: 0.95,
    tracking: -0.022,
    border: false,
  })
}

function canopy(k: Kit, width: number) {
  k.box(0, 7.06, -0.073, width, 1.2, 0.133, 'glass:#31424c')
  k.box(0, 6.475, 0.008, width, 0.078, 0.122, trim)
  const pitch = (width - 0.086) / 8
  for (let i = -4; i <= 4; i++) k.box(i * pitch, 7.072, 0.024, 0.081, 1.207, 0.149, trim)
  for (const bay of [-3, -1, 1, 2])
    for (let j = -1; j <= 1; j++)
      panel(k, (bay + 0.5) * pitch + j * 0.43, 7.054, 0.014, 0.375, 0.037, 'light:#dbc9a1')
  // The thin lip appears to extend beyond the boundary in the oblique.
  // Keep the high canopy clear of Unit 7's own lower awning.
  k.box(0, 7.818, 0.747, width, 0.364, 1.855, frame)
  k.box(0, 7.63, 0.81, width - 0.046, 0.036, 1.63, '#8a5038')
  k.box(0, 7.892, 1.68, width, 0.232, 0.087, silver)
}

export default {
  id: 'w42232572',
  name: 'Halfords Cambridge',
  aliases: ['Halfords'],
  view: [1983.4, -664.5, 2004.9, -644.55, 3.86],
  eaves,
  roofRise: rise,
  wall: clay,
  roof: sheetMetal,
  mass(k, site) {
    // The EA profile climbs to one transverse ridge halfway down the unit.
    k.at(0, offset, 0, 0, () => retailRoof(k, site.points, 1, rise))
    walls(k, site, eaves, (face, base, i) => {
      if (i === 2) {
        for (const side of [-1, 1]) showcase(k, side, face.w / 2, base)
        entrance(k, base, threshold(k, site, face, 0))
        canopy(k, face.w)
      } else if (i === 0) k.at(0, offset, 0, 0, () => yard(k, site, face, base - offset, [], []))
      else panel(k, 0, (base + eaves) / 2, -0.022, face.w, eaves - base, sheetMetal)
    })
    return true
  },
} satisfies BuildingDetail
