import type { Feature } from '../../geo'
import type { Elevation } from '../blocks/types'
import type { Kit } from '../kit'
import { graphite, silver } from './babbageParts'
import { lining, panel, pierced, type Hole } from './libraryParts'
import { threshold } from './placeParts'

// Smb1001, 19 March 2022. Metres east from the centre of the pond frontage.
// https://commons.wikimedia.org/wiki/File:Institute_for_Manufacturing,_Alan_Reece_Building,_Charles_Babbage_Road,_Cambridge.jpg
const skin = 'ribbedMetal:#3d342f',
  frame = 'metal:#24272a',
  timber = 'weatheredOak:#291f1b',
  render = 'render:#f6f6f1',
  amber = 'glass:#fca545',
  blue = 'glass:#385269',
  dark = 'glass:#111b1c',
  blind = 'glass:#80a3a3',
  screen = 'glass:#8eb7c8'

// One lined opening around each group. The amber infills share the transom
// and mullions with the clear and partially screened panes.
function lights(k: Kit, cuts: number[], sill: number, head: number, rail: number, panes: string[]): Hole {
  const l = cuts[0],
    r = cuts[cuts.length - 1]
  const hole: Hole = [l, r, sill, head]
  lining(k, hole, 0, -0.14, graphite)
  panel(k, l, r, sill, head, frame, -0.14)
  panes.forEach((finish, i) => {
    const x = cuts[i],
      end = cuts[i + 1]
    // The short top lights under the brows are bronze above the amber
    // panels and clear above the pale blue privacy screens.
    const upper = finish === amber ? 'glass:#906134' : finish === screen ? blue : finish === blind ? dark : ''
    panel(k, x + 0.031, end - 0.031, sill + 0.065, upper ? rail : head - 0.061, finish, -0.12)
    if (upper) panel(k, x + 0.031, end - 0.031, rail, head - 0.061, upper, -0.12)
    if (i) k.box(x, (head + sill) / 2, -0.09, 0.058, head - sill, 0.085, frame)
  })
  k.box((l + r) / 2, rail, -0.078, r - l, 0.065, 0.092, frame)
  k.box((l + r) / 2, sill + 0.021, -0.018, r - l, 0.042, 0.245, graphite)
  return hole
}

function ribbon(k: Kit, cuts: number[], top: number, panes: string[]) {
  const opening = lights(k, cuts, top - 2.78, top - 1.15, top - 1.78, panes)
  const [l, r] = opening
  k.box((l + r) / 2, top - 1, 0.29, r - l + 0.25, 0.098, 0.67, graphite)
  k.box((l + r) / 2, top - 0.98, 0.62, r - l + 0.27, 0.059, 0.044, silver)
  for (let x = l + 0.26; x < r; x += 1.35) k.box(x, top - 1.086, 0.25, 0.055, 0.08, 0.59, frame)
  return opening
}

function terrace(k: Kit, [l, r, floor, ceiling]: Hole) {
  const middle = (l + r) / 2,
    width = r - l,
    back = -2.65
  lining(k, [l, r, floor, ceiling], 0, back, timber)
  k.at(0, floor, back, 0, () => {
    // The fully glazed wall returns into a narrow solid panel at the east.
    const cuts = [l, -1.08, 0.85, 2.35, 4.75, 6.57, 7.42, 8.45, 10.3, 12.18, 13.85]
    const sky = 'glass:#5279a1',
      west = 'glass:#4d7296',
      head = 3.79,
      rail = 2.38
    lights(k, cuts, 0, head, rail, [west, sky, west, sky, sky, sky, west, sky, sky, 'glass:#1d3444'])
    panel(k, l, r, head, ceiling - floor, timber)
    panel(k, 13.85, r, 0, head, timber)
    for (const x of [-0.12, 11.24]) {
      for (const dx of [-0.9, 0, 0.9]) k.box(x + dx, rail / 2, -0.026, 0.077, rail, 0.1, silver)
      k.box(x, rail - 0.01, -0.015, 1.88, 0.07, 0.1, silver)
      for (const s of [-1, 1]) k.box(x + s * 0.12, 1.05, 0.01, 0.033, 0.51, 0.09, silver)
    }
  })
  for (const x of [3.1, 8.9]) k.cyl(x, (floor + ceiling) / 2, -0.29, 0.069, 0.069, ceiling - floor, silver, 8)
  for (let i = 0; i <= 6; i++)
    k.box(l + 0.05 + ((width - 0.1) * i) / 6, ceiling - 0.056, back / 2, 0.083, 0.112, -back, frame)
  // Only the eastern end of the guard reads as opaque in the pond view.
  panel(k, l, 12.04, floor, floor + 1.07, 'plateGlass:#70949f', -0.071)
  panel(k, 12.04, r, floor, floor + 1.07, 'glass:#364e60', -0.071)
  k.box(middle, floor + 1.07, -0.071, width, 0.055, 0.064, silver)
  k.box(middle, floor + 0.04, -0.071, width, 0.08, 0.105, silver)
  k.box(middle, floor - 0.055, 0.025, width + 0.12, 0.11, 0.11, frame)
  for (let i = 1; i < 12; i++) k.box(l + (i * width) / 12, floor + 0.55, -0.071, 0.016, 1, 0.02, silver)
  // Small groups of pale tables and chairs behind the glass.
  for (const x of [1.17, 3.73, 6.56, 8.38, 10.96]) {
    k.box(x, floor + 0.72, -1.35, 1.04, 0.064, 0.74, '#b2a38b')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.38, floor + 0.35, -1.35, 0.05, 0.7, 0.5, graphite)
      k.box(x + s * 0.68, floor + 0.45, -1.35, 0.42, 0.06, 0.46, '#a59379')
      k.box(x + s * 0.87, floor + 0.55, -1.35, 0.036, 1.1, 0.38, 'metal:#aaa485')
    }
  }
}

export function pondElevation(k: Kit, site: Feature, face: Elevation, base: number) {
  const { h, w } = face
  // The lawn is about 0.8 m below the median corner level. Keep one datum
  // across the window heads, with the three thresholds following the grass.
  const grade = threshold(k, site, face, 6),
    split = grade + 2.76,
    step = grade + 1.68,
    deck = split + 0.49
  const openings: Hole[] = []
  for (const x of [-23.6, -19.4, -15.2, -11.2, -6.1, 2.15, 4.2, 8.16, 10.12, 14.05]) {
    const glass = [-23.6, -11.2, 8.16, 14.05].includes(x) ? blind : dark
    openings.push(lights(k, [x - 0.61, x + 0.61], grade + 0.86, split - 0.2, grade + 1.91, [glass]))
  }
  for (const x of [-0.12, 12.21, 15.82]) {
    const y = threshold(k, site, face, x),
      double = x > 15
    const cuts = double ? [x - 0.69, x, x + 0.69] : [x - 0.44, x + 0.44]
    openings.push(lights(k, cuts, y, split - (double ? 0.54 : 0.2), y + 0.9, double ? [dark, dark] : [dark]))
    if (!double) k.box(x, split - 0.66, -0.071, 0.88, 0.067, 0.1, frame)
    if (x > 0 && !double) panel(k, x - 0.31, x + 0.31, y + 1.48, split - 0.72, blind, -0.1)
    for (const u of double ? [x - 0.12, x + 0.12] : [x + 0.31]) {
      k.box(u, y + 1.13, -0.042, 0.038, 0.38, 0.16, silver)
      const centre = double ? x + Math.sign(u - x) * 0.35 : x
      panel(k, centre - 0.14, centre + 0.14, y + 1.38, y + 1.47, '#d3e1de', -0.089)
    }
  }
  pierced(k, [-w / 2, 23.94], [base, split], openings, render)
  panel(k, 23.94, w / 2, base, step, render)
  for (const x of [1.18, 11.2, 17.04, 25.94]) {
    k.box(x, grade + 1.79, 0.064, 0.29, 0.24, 0.135, frame)
    k.box(x, grade + 1.79, 0.14, 0.23, 0.139, 0.03, '#e7eae4')
  }
  k.box(18.93, split + 0.08, 0.18, 0.12, 0.12, 0.39, frame)
  k.box(18.93, split + 0.13, 0.38, 0.3, 0.19, 0.13, silver, 0, 0, 0.53)
  const recess: Hole = [-2.74, 14.63, deck, h - 0.56]
  const upper = [
    recess,
    ribbon(k, [-25.68, -24.35, -23.05, -22.41, -21.06], h, [blue, blue, amber, dark]),
    ribbon(k, [-20.2, -18.7, -17.3, -16.1, -15.2], h, [amber, blue, blue, blue]),
    ribbon(k, [-14.92, -13.46, -12.93, -11.66, -10.18], h, [blue, amber, blue, blue]),
    ribbon(k, [-8.66, -6.92, -5.63, -5.02, -3.34], h, [blue, blue, amber, dark]),
    ribbon(k, [15.19, 16.34, 17.07, 17.8, 18.92, 19.52, 20.26], h, [blue, amber, amber, blue, amber, amber]),
    ribbon(k, [21.06, 22.01, 23.12, 23.54, 24.6, 25.69], h, [screen, screen, amber, blue, screen]),
  ]
  // Small cards on the east lights. The lettering is indistinct.
  for (const x of [18.35, 21.57, 22.56]) {
    panel(k, x - 0.12, x + 0.12, h - 2.45, h - 2.12, '#d6e6eb', -0.098)
    panel(k, x - 0.067, x + 0.041, h - 2.39, h - 2.2, graphite, -0.084)
  }
  pierced(k, [-w / 2, w / 2], [split, h], upper, skin)
  panel(k, 23.94, w / 2, step, split, skin)
  terrace(k, recess)
  k.box(6.91, split - 0.01, 0.41, 15.45, 0.19, 0.94, frame)
  k.box(6.91, split + 0.061, 0.88, 15.48, 0.073, 0.046, silver)
  for (const x of [-3.05, 14.9]) {
    k.box(x, (h + base) / 2, 0.1, 0.17, h - base, 0.2, 'metal:#8c8e8f')
    k.cyl(x, h - 0.36, 0.16, 0.31, 0.14, 0.35, graphite, 4, 0, Math.PI / 4)
    k.box(x, h - 0.15, 0.18, 0.48, 0.15, 0.37, silver)
  }
  // The broad surveyed high strip sits behind the parapet in this view.
  k.box(0, h + 0.054, 0.099, w, 0.04, 0.055, 'metal:#a0a39e')
  k.box(0, 8.79, -17.6, 39.8, 2.23, 9.4, 'metal:#8e9392')
  for (let j = -5; j <= 5; j++) k.box(j * 3.35, 9.94, -17.6, 2.79, 0.12, 8.4, 'glass:#687d80')
  k.box(17.1, h + 0.69, -5, 0.84, 1.38, 1.1, 'metal:#d8d5c6')
  k.box(17.1, h + 1.38, -5, 0.91, 0.082, 1.16, silver)
  k.rod(-6.77, h, -2, -6.77, h + 1.49, -2, 0.035, silver)
  k.box(-6.77, h + 1.46, -2, 0.114, 0.094, 0.082, graphite)
}
