import type { BuildingDetail } from './types'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  along,
  buttress,
  eaves,
  hallRoof,
  hallWindow,
  ketton,
  pale,
  parapet,
  slates,
  worn,
} from './trinityGreatHall'

// The stepped entrance from Great Court and the plainer one on the
// opposite side belong to the same bay of the Hall.
// https://www.geograph.org.uk/photo/765818
// https://www.cambridge2000.com/cambridge2000/html/0006/P6151299.html
type Point = [number, number, number]
const iron = 'enamel:#332e29'

function crest(k: Kit) {
  k.box(0, 5.458, 0.236, 3.637, 0.214, 0.584, pale)
  k.box(0, 5.297, 0.154, 3.391, 0.127, 0.419, worn)
  // The pierced stonework at the front of the canopy stands clear
  // of the bottom tier of the window. Pick out just the shield in colour.
  for (const s of [-1, 1]) {
    for (const i of [0, 1]) {
      const x = s * (0.549 + i * 0.734),
        y = 6.467 - i * 0.395
      k.rod(x - 0.371, 5.54, 0.399, x, y, 0.399, 0.073, pale, 5)
      k.rod(x + 0.371, 5.54, 0.399, x, y, 0.399, 0.073, pale, 5)
      k.cyl(x, y, 0.402, 0.128, 0.145, 0.188, pale, 6)
      k.cyl(x, y + 0.221, 0.402, 0.017, 0.118, 0.271, pale, 6)
    }
    k.box(0.216 * s, 6.516, 0.42, 0.644, 0.126, 0.142, pale, 0, 0, -s * 0.664)
    k.box(0.701 * s, 5.694, 0.415, 0.608, 0.075, 0.087, worn)
    k.cyl(0.932 * s, 5.876, 0.425, 0.018, 0.119, 0.487, pale, 5)
  }
  k.box(0, 6.054, 0.403, 0.712, 0.681, 0.155, pale)
  k.tri([-0.334, 5.791, 0.474], [0, 5.536, 0.474], [0.334, 5.791, 0.474], pale)
  panel(k, 0, 6.239, 0.49, 0.55, 0.139, '#b26447')
  for (const s of [-1, 1]) k.box(0.114 * s, 5.948, 0.49, 0.348, 0.051, 0.032, '#aa5841', 0, 0, -s * 0.613)
  k.cyl(0, 6.768, 0.427, 0.098, 0.184, 0.2, pale, 6)
  k.cyl(0, 7.011, 0.427, 0.014, 0.101, 0.322, pale, 6)

  k.rod(0.591, 5.314, 0.381, 0.591, 4.778, 0.381, 0.026, iron, 5)
  k.cyl(0.591, 4.729, 0.381, 0.042, 0.193, 0.155, iron, 4)
  k.cyl(0.591, 4.486, 0.381, 0.164, 0.092, 0.337, 'glass:#dfd6ad', 4)
  k.cyl(0.591, 4.291, 0.381, 0.121, 0.086, 0.074, iron, 4)
}

// The engine treats this entire way as solid. Close the oak leaves
// and compress the fan of steps against the survey line.
function steps(k: Kit, foot: number) {
  for (let j = 0; j < 3; ++j) {
    const y = foot + (j + 1) * 0.131
    const arc = (i: number, h: number): Point => {
      const a = (i * Math.PI) / 12
      return [(2.218 - j * 0.183) * Math.cos(a), h, (0.291 - j * 0.068) * Math.sin(a)]
    }
    for (let i = 0; i < 12; ++i) {
      const a = arc(i, y),
        b = arc(i + 1, y)
      const c = arc(i, y - 0.192),
        d = arc(i + 1, y - 0.192)
      k.tri([0, y, 0], b, a, pale)
      k.tri(a, b, c, worn)
      k.tri(b, d, c, worn)
    }
  }
}

function entry(k: Kit, east: boolean) {
  const foot = k.scope === 'district' ? k.ground(0, 0.19) - buildingLevel('w166155941') : 0
  const sill = foot + (east ? 0.393 : 0.113)
  if (east) steps(k, foot)
  else k.box(0, sill - 0.161, 0.066, 2.824, 0.322, 0.356, worn)
  const radius = east ? 1.048 : 0.967
  const spring = east ? 3.487 : 3.112
  const oak = 'matte:#412e21'
  panel(k, 0, (sill + spring) / 2, 0.034, 2 * radius, spring - sill, oak)
  const archY = (angle: number, r: number) =>
    spring + (r + 0.254) * (0.578 * Math.sin(angle) + (0.422 * angle * 2) / Math.PI)
  for (let i = -5; i <= 5; ++i) {
    const top = archY(Math.acos(Math.abs(i) / 6), radius) - 0.023
    panel(k, (i * radius) / 6, (sill + top) / 2, 0.044, i ? 0.018 : 0.042, top - sill, '#241c17')
  }
  for (const s of [-1, 1]) {
    const x = s * (radius + 0.213)
    k.box(x, (5.317 + sill) / 2, 0.079, 0.417, 5.317 - sill, 0.239, ketton)
    k.box(x, sill + 0.518, 0.085, 0.558, 1.038, 0.296, pale)
    k.box(x, sill + 1.04, 0.123, 0.581, 0.126, 0.25, worn, 0.193)
    k.box(s * (radius + 0.042), (spring + sill) / 2, 0.097, 0.143, spring - sill, 0.234, pale)
    for (const y of [sill + 0.442, spring - 0.277]) {
      k.box(s * radius * 0.672, y, 0.069, 0.704, 0.074, 0.044, iron)
      k.box(s * radius * 0.34, y, 0.068, 0.127, 0.129, 0.049, iron, 0, 0, Math.PI / 4)
    }
    k.box(s * 0.139, sill + 1.167, 0.065, 0.102, 0.256, 0.045, iron)
    k.cyl(s * 0.139, sill + 1.209, 0.118, 0.052, 0.036, 0.092, 'metal:#b39054', 6, Math.PI / 2)
    const arc = (i: number, r: number, z: number): Point => {
      const a = (i * Math.PI) / 12
      return [s * r * Math.cos(a), archY(a, r), z]
    }
    for (let i = 0; i < 6; ++i) {
      const j = s > 0 ? i : i + 1,
        n = j + s
      const a = arc(j, radius, 0.034),
        b = arc(n, radius, 0.034)
      const c = arc(j, radius + 0.211, 0.226),
        d = arc(n, radius + 0.211, 0.226)
      k.tri([0, spring, 0.034], a, b, oak)
      k.tri(a, c, b, worn)
      k.tri(c, d, b, worn)
      k.rod(...c, ...d, 0.078, pale, 6)
    }
  }
  if (east) crest(k)
  else k.box(0, 4.788, 0.139, 2.919, 0.179, 0.365, pale)
}

export default {
  id: 'w681114797',
  name: 'West doorway of the Trinity Screens',
  // Face the terrace doorway. The Great Court end is the Half-Moon Steps pin.
  view: [-111.62, -314.338, -103.506, -312.794, 4.5],
  wall: ketton,
  roof: slates,
  // The southern survey ring is founded 0.388 m higher than the Hall.
  eaves: 12.112,
  roofRise: 0,
  facade: () => true,
  extra(k, { points: p }, h) {
    k.at(0, h - eaves, 0, 0, () => {
      hallRoof(k, p[0], p[5], p[1], p[4], true)
      for (const east of [true, false])
        along(k, east ? p[4] : p[0], east ? p[5] : p[1], (w) => {
          const x = east ? 0.466 : -0.183
          k.at(x, 0, 0, 0, () => entry(k, east))
          hallWindow(k, x, 2.719, 4)
          buttress(k, (east ? -1 : 1) * (w / 2 - 0.114), east)
          parapet(k, w)
        })
    })
  },
} satisfies BuildingDetail
