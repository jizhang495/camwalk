import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { glazed } from './placeParts'
import { pierced, type Hole } from './quaysideParts'
import { columns, office } from './places/plans/hundredHouses'

// Cambridge 2000, 2 April 2008, shows the gable's projecting corner
// glass, paired dormer lights and deep timber gallery along the drive.
// https://www.cambridge2000.com/cambridge2000/html/2008/P40225102e.html
export const brick = 'mixedStock:#f5e9ce:#bfb6a3:0.31'
export const frame = 'enamel:#242832'
const lead = 'metal:#81858a'
const wash = 'render:#b2ccd2'
const timber = 'weatheredOak:#b48558'
const glass = 'glass:#50636b'

// Each sash has a dark outer frame and a pale strip where the opening
// casement sits. The timber heads and sill cover the cut edges.
export function casements(k: Kit, ring: Vec2[], openings: Hole[], tint: string, lights = 3) {
  pierced(k, ring, openings, tint, 0.145)
  for (const { x, sill, w, h } of openings) {
    const n = w < 1.2 ? 1 : w < 2 ? 2 : lights
    k.at(x, sill, -0.15, 0, () => glazed(k, 0, 0, w + 0.055, h + 0.055, { lights: n, frame, glass, sill: '' }))
    k.box(x, sill - 0.012, -0.044, w + 0.068, 0.056, 0.282, frame)
    if (n > 1) k.box(x + w / 2 - 0.069, sill + h / 2, -0.086, 0.018, h - 0.076, 0.024, '#a8aaad')
  }
}

// The ground floor projects farther than the black-framed windows above.
// Blinds run behind the closed panes in the photo. The room behind them
// is not visible from Scotland Road.
export function bay(k: Kit) {
  k.at(5.078, 0, 0, 0, () => {
    k.box(0, 1.178, 0.308, 6.602, 2.562, 0.602, '#41484c')
    k.box(0, 2.559, 0.353, 6.984, 0.238, 0.787, lead)
    k.box(0, 2.682, 0.367, 7.065, 0.064, 0.804, frame)
    k.box(0, 0.023, 0.314, 6.801, 0.476, 0.713, brick)
    const screen = (w: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5)
        k.box(x, 1.348, -0.039, w / n, 2.132, 0.022, i % 2 ? '#778584' : '#7c888d')
        k.box(x, 1.348, 0, w / n, 2.165, 0.015, 'plateGlass:#617780')
      }
      for (let i = 0; i <= n; i++) k.box(w * (i / n - 0.5), 1.348, 0.013, 0.075, 2.174, 0.086, frame)
      for (const y of [0.252, 2.422]) k.box(0, y, 0.015, w + 0.09, 0.071, 0.09, frame)
    }
    k.at(0, 0, 0.678, 0, () => screen(6.727, 4))
    for (const s of [-1, 1]) k.at(s * 3.363, 0, 0.341, (s * Math.PI) / 2, () => screen(0.67, 1))
  })
}

export function veranda(k: Kit) {
  const { from, to, out } = office
  const top = 5.921 - 1.069 * out
  const ring: Vec2[] = [
    [-to, -0.39],
    [-from, -0.39],
    [-from, top],
    [-to, top],
  ]
  const door = { x: -12.306, sill: 0.027, w: 2.927, h: 2.291 }
  // Deep blue-grey returns below the extended roof. The office door
  // faces the drive and has two narrow glazed leaves.
  k.at(-out, 0, 0, -Math.PI / 2, () => {
    const openings = [8.592, 16.487].map((v) => ({ x: -v, sill: 1.192, w: 1.048, h: 0.878 }))
    pierced(k, ring, [door, ...openings], wash, 0.128)
    k.at(door.x, 0, -0.145, 0, () => {
      glazed(k, 0, 0, 2.985, 2.358, { frame, glass: 'glass:#394648', lights: 4, sill: '', transom: 0.896 })
      for (const s of [-1, 1]) {
        k.box(s * 0.083, 1.038, 0.083, 0.038, 0.423, 0.056, lead)
        k.box(s * 0.394, 1.414, 0.065, 0.32, 0.094, 0.019, '#cbd7d6')
      }
    })
    for (const { x, sill, w, h } of openings)
      k.at(x, sill, -0.123, 0, () => glazed(k, 0, 0, w + 0.028, h + 0.028, { frame, glass, lights: 1 }))
  })
  for (const end of [from, to])
    k.at(0, 0, -end, end === from ? 0 : Math.PI, () => {
      const x = end === from ? -out : out
      const cut: Vec2[] = [
        [0, -0.43],
        [x, -0.43],
        [x, top + 0.034],
        [0, 5.978],
      ]
      const openings = end === from ? [{ x: -0.82, sill: 1.192, w: 1.053, h: 0.878 }] : []
      casements(k, cut, openings, wash)
    })
  for (const v of columns) {
    k.box(-2.964, 1.319, -v, 0.143, 2.713, 0.143, timber)
    k.box(-2.964, 0.092, -v, 0.179, 0.278, 0.179, lead)
  }
  k.box(-2.964, 2.625, -11.994, 0.179, 0.191, to - from + 0.173, timber)
  k.box(-2.448, 3.096, -11.994, 1.757, 0.106, to - from + 0.035, timber, 0, 0, 0.819)
  for (let i = 0; i <= 27; i++)
    k.box(-3.071, 2.542, -from - (i * (to - from)) / 27, 0.248, 0.132, 0.06, timber, 0, 0, 0.819)
}
