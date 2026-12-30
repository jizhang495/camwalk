import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import {
  along,
  apron,
  bayBand,
  cantedBay,
  corbels,
  doorway,
  downpipe,
  elevation,
  fascia,
  glazing,
  gridLight,
  gutter,
  mainRange,
  masonry,
  opening,
  panel,
  pendant,
  pointedConsole,
  room,
  run,
  sashPaint,
  slate,
  sooty,
  stack,
  strip,
  westRow,
  white,
  wing,
  type Bay,
  type Quad,
} from '../regional/millTenisonShops'
import { hairCare, stylingChair } from '../regional/millTenisonDisplays'
import { counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// 72 Mill Road shares its brickwork and slates with 70. Its oriel has a
// boarded white apron instead of an iron bracket. The shop, striped pole and
// signboard are as Keith Edkins photographed them on 25 December 2020.
// https://www.geograph.org.uk/photo/6713681
const { datum: rowDatum, eaves: rowEaves, ridge: rowRidge } = westRow
const pale = '#d9dcda',
  shade = '#9aa09f',
  black = '#17181a',
  olive = '#9a9a45'
const bay: Bay = { width: 2.0, splay: 0.36, depth: 0.5, sill: 4.4, head: 6.02, cols: [1, 3], rows: 5 }

/** Striped cylinder with brass ends, either standing or hung from the wall. */
function pole(k: Kit, x: number, y: number, z: number, h: number, r: number) {
  k.cyl(x, y, z, r, r, h, '#eeebe4', 12)
  const turns = Math.round(h / 0.16)
  for (let i = 0; i < turns * 8; i++) {
    const a = (i * Math.PI) / 4,
      b = a + Math.PI / 4
    const v = y - h / 2 + ((i + 0.5) / (turns * 8)) * h
    const s = r + 0.003
    k.rod(
      x + Math.sin(a) * s,
      v - 0.01,
      z + Math.cos(a) * s,
      x + Math.sin(b) * s,
      v + 0.01,
      z + Math.cos(b) * s,
      0.018,
      i % 16 < 8 ? '#b22e33' : '#31406f',
      5
    )
  }
  for (const s of [-1, 1]) {
    k.cyl(x, y + s * (h / 2 + 0.03), z, r + 0.02, r + 0.02, 0.07, 'metal:#b49a5c', 12)
    k.ball(x, y + s * (h / 2 + 0.09), z, r * 0.8, r * 0.8, r * 0.8, 'metal:#c4aa69')
  }
}

function shop(k: Kit, w: number) {
  const l = -w / 2 + 0.2,
    r = w / 2 - 0.2
  room(k, { l, r, depth: 3.54, head: 2.92, tint: '#b6a78f', floor: '#8b8071' })
  // Pale joinery and brass pick up the pole outside. Leave the line of
  // the offset entrance open between the reception desk and two chairs.
  for (const [i, x] of [-1.77, 0.45, 1.82].entries())
    k.at(x, 0, -3.54, 0, () => stylingChair(k, false, [0.38, -0.13, -0.39][i]))
  k.at(-0.66, 0, -3.39, 0, () => hairCare(k, false))
  k.at(-1.73, 0.025, -0.73, 0, () => counter(k, 1.29, '#bba281', '#f4ead3'))
  k.box(-1.99, 0.977, -0.67, 0.27, 0.024, 0.2, '#f0e6d0', 0, 0.14)
  k.box(-1.99, 0.994, -0.69, 0.16, 0.01, 0.013, black)
  // A neat pair of low waiting seats behind the broad right window.
  k.box(1.27, 0.22, -0.51, 1.84, 0.39, 0.49, '#493626')
  for (const x of [0.82, 1.72]) {
    k.box(x, 0.46, -0.51, 0.88, 0.09, 0.49, '#41423b')
    k.box(x, 0.729, -0.303, 0.88, 0.45, 0.081, '#41423b', 0.094)
  }
  // Keep the pale retail cabinet in the right window, as in the
  // shared photo with Carlos. The product labels are estimates.
  k.at(2.031, 0, -1.071, 0, () => hairCare(k, false))
  for (const x of [1.601, 2.461]) k.box(x, 1.376, -1.071, 0.026, 0.569, 0.267, pale)
  for (const x of [-1.7, 0.2, 1.6]) pendant(k, x, -0.9, 2.92, 0.589, '#d6d3ca')
  // The paper notice behind the door glass has no legible small print.
  panel(k, -0.53, 1.588, -0.053, 0.34, 0.46, '#efe9dc')
  panel(k, -0.53, 1.738, -0.049, 0.268, 0.046, olive)
  for (let j = 0; j < 6; j++) panel(k, -0.53, 1.652 - j * 0.042, -0.049, j % 2 ? 0.216 : 0.263, 0.012, shade)
  const light = (span: number, bars: number[]) => {
    k.box(0, 0.26, -0.01, span, 0.52, 0.12, pale)
    panel(k, 0, 0.27, 0.052, span - 0.24, 0.3, '#eceeec')
    glazing(k, span, 0.54, 2.4, pale, { stile: 0.06, rail: 0.06 })
    // Cooler top lights, divided by fine upright leads.
    panel(k, 0, 2.66, 0, span, 0.52, 'plateGlass:#8c989c')
    for (const y of [2.42, 2.9]) k.box(0, y, 0.01, span, 0.06, 0.1, pale)
    for (const x of bars) k.box(x, 2.66, 0.012, 0.045, 0.46, 0.08, pale)
    const n = Math.round(span / 0.11)
    for (let i = 1; i < n; i++) panel(k, (i / n - 0.5) * span, 2.66, 0.019, 0.012, 0.44, '#5d676a')
  }
  run(k, [l, 0.02], [-0.97, 0.02], (s) => light(s, [0]))
  run(k, [-0.09, 0.02], [r, 0.02], (s) => light(s, [-s / 6, s / 6]))
  doorway(k, -0.53, 0.88, 2.92, pale, { transom: 2.4, kick: 0.4, hand: -1 })
  for (const x of [-0.7, -0.53, -0.36]) panel(k, x, 1.42, 0.0, 0.014, 1.5, pale)
  pointedConsole(k, -w / 2 + 0.11, 0.22, '#e9ebe9', shade)
  pointedConsole(k, w / 2 - 0.12, 0.22, '#e9ebe9', shade)
  fascia(k, l + 0.02, r - 0.02, 2.92, 3.46, black, { cornice: '#cfd3d2', out: 0.16 })
  k.sign(1.0, 3.26, 0.222, 2.55, 0.32, 'Piero’s Hairdressing', 'transparent', olive, 0, {
    font: '"Century Gothic","Avant Garde",Futura,Arial,sans-serif',
    weight: 400,
    height: 0.8,
    border: false,
    pixelsPerMetre: 340,
  })
  k.sign(1.55, 3.05, 0.222, 1.35, 0.15, 'by Vitruvian Man', 'transparent', olive, 0, {
    font: '"Century Gothic","Avant Garde",Futura,Arial,sans-serif',
    weight: 400,
    height: 0.8,
    border: false,
    pixelsPerMetre: 420,
  })
  // Reaching figure at the left of the board, simplified to a few strokes.
  k.ball(-2.12, 3.33, 0.222, 0.05, 0.06, 0.006, '#a8a63f')
  for (const [a, b, c, d, t] of [
    [-2.12, 3.27, -2.08, 3.05, 0.15],
    [-2.07, 3.2, -1.45, 3.36, 0.055],
    [-2.05, 3.12, -1.35, 3.12, 0.055],
  ])
    strip(k, a, b, c, d, 0.223, t, '#a8a63f')
  pole(k, r + 0.12, 3.16, 0.4, 0.62, 0.05)
}

const model: BuildingDetail = {
  id: 'w135032826',
  name: 'Piero’s Hairdressing',
  aliases: ['72 Mill Road', 'Vitruvian Man'],
  view: [1283.7, 395.1, 1279.65, 401.4, 3.5],
  wall: sooty,
  roof: slate,
  eaves: rowEaves,
  roofRise: rowRidge - rowEaves,
  mass(k, site) {
    const p = site.points
    const main: Quad = [p[1], p[2], p[3], along(p[1], p[0], 7.69)]
    const up = rowDatum - foundationLevel(site)
    const { left } = mainRange(k, site, main, {
      eaves: rowEaves + up,
      ridge: rowRidge + up,
      wall: sooty,
      rear: [opening(1.3, 0.85, 4.2, 5.7, 0.1)],
    })
    stack(k, left, yawOf(p[1], p[2]), {
      w: 0.52,
      d: 1.75,
      foot: rowRidge - 1.1,
      top: rowRidge + 2.05,
      brick: sooty,
      pots: 5,
      pot: '#a9694c',
    })
    wing(k, site, [main[3], p[4], p[5], p[0]], {
      eaves: 3.6,
      ridge: 4.7,
      brick: sooty,
      form: 'left',
      lights: [[[-1.2, 0.95, 0.9, 1.2]], [[0.8, 0.95, 0.8, 1.2]]],
      doors: [-0.7],
    })
    elevation(k, site, p[1], p[2], (w) => {
      const flat = opening(-0.68, 0.82, 4.66, 6.0, 0.09)
      const over = opening(1.22, 1.7, bay.sill - 0.05, bay.head + 0.1, 0.3)
      k.at(0, up, 0, 0, () => {
        masonry(k, w, 2.9, rowEaves, sooty, [flat, over], '#565049')
        k.at(flat.x, 0, -0.06, 0, () => gridLight(k, 0.82, 4.66, 6.0, 2, 4, sashPaint, false))
        k.box(flat.x, 4.6, 0.02, 1.0, 0.11, 0.2, white)
        for (const y of [4.78, 4.88]) k.box(flat.x, y, 0.06, 0.86, 0.014, 0.014, '#2a2c2e')
        cantedBay(k, over.x, bay)
        bayBand(k, over.x, bay, bay.sill - 0.08, 0.08, 0.05, white)
        bayBand(k, over.x, bay, 3.56, bay.sill - 3.64, 0.03, '#e9e7e0')
        bayBand(k, over.x, bay, bay.head, 0.11, 0.04, sashPaint)
        bayBand(k, over.x, bay, bay.head + 0.11, 0.07, 0.13, '#26282b')
        bayBand(k, over.x, bay, bay.head + 0.18, 0.04, 0.17, '#26282b')
        corbels(k, [-1.45], 6.42, sooty, 0.34)
        k.box(0, 6.47, 0.03, w, 0.1, 0.08, sooty)
        k.box(0, 6.5, 0.08, w, 0.05, 0.05, '#dfdfda')
        gutter(k, w, rowEaves - 0.03)
        downpipe(k, -w / 2 + 0.09, rowEaves - 0.02, 3.6)
      })
      // White lamp and pole on the brickwork.
      k.box(-2.12, 5.02, 0.09, 0.05, 0.05, 0.18, black)
      k.cyl(-2.12, 4.95, 0.2, 0.09, 0.09, 0.55, '#dcdedf', 12)
      for (const y of [4.64, 5.25]) k.cyl(-2.12, y, 0.2, 0.105, 0.105, 0.09, black, 12)
      k.ball(-2.12, 5.42, 0.2, 0.12, 0.12, 0.12, '#f3f1ea')
      k.box(-2.37, 4.02, 0.03, 0.14, 0.13, 0.06, '#7d8280')
      shop(k, w)
    })
    apron(k, site, p[1], p[2], 'w1530338643')
    return true
  },
}
export default model
