import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { type Hole, archBand, band, lining, panel, pierced } from '../regional/libraryParts'
import { flatCap, grid } from '../regional/parkSideLights'
import { pitched, sheet, threshold, walls } from '../regional/placeParts'

// East Road and Petersfield share a single six-corner outline, but two
// quite different sections. The step at the rear marks the party line.
// NHLE 1227719 (1877–79 church) and 1126211 (1838 chapel, altered 1879).
const stock = 'stock:#c0ac87',
  stone = 'stone:#e1d2b1',
  red = 'brick:#a45239',
  slate = 'slate:#565863'
const oak = '#583d34',
  pane = 'glass:#39454b'

function roundHead(
  k: Kit,
  holes: Hole[],
  x: number,
  y: number,
  w: number,
  spring: number,
  lights: number,
  door = false
) {
  const rise = door ? w / 2 : w * 0.39,
    top = spring + rise,
    r = w / 2
  const hole: Hole = [x - r, x + r, y, top]
  holes.push(hole)
  const back = door ? -0.4 : -0.21
  lining(k, hole, 0, back, stock)
  panel(k, ...hole, door ? oak : pane, back)
  archBand(k, { x, w, spring, rise }, 0.19, 0.085, back, red, { fill: stock, n: 10 })
  archBand(k, { x, w: w + 0.4, spring, rise: rise + 0.2 }, 0.087, 0.135, 0, stone, { n: 10 })
  for (const side of [-1, 1]) {
    const u = x + (r + 0.07) * side
    // Just inside the brick reveal
    k.box(u - 0.006 * side, (spring + y) / 2, 0.013, 0.152, spring - y, 0.21, stone)
    k.box(u, spring - 0.08, 0.056, 0.293, 0.161, 0.33, stone)
  }
  if (door) {
    k.box(x, y, -0.065, w + 0.21, 0.08, 0.83, stone)
    k.box(x, (y + spring) / 2, -0.33, 0.067, spring - y, 0.09, '#382922')
    for (const side of [-1, 1]) {
      const u = x + (side * w) / 4
      for (const h of [0.54, 1.71]) k.box(u, y + h, -0.357, w * 0.36, 0.83, 0.059, '#6b4837')
      k.box(x + side * 0.126, y + 1.17, -0.245, 0.054, 0.31, 0.12, 'metal:#b79b61')
    }
  } else {
    band(k, x - r - 0.22, x + r + 0.22, y - 0.11, y + 0.01, 0.16, stone)
    for (let j = 1; j < lights; j++) {
      const u = x - r + (j * w) / lights
      k.box(u, (spring + y) / 2, -0.091, 0.101, spring - y + 0.12, 0.22, stone)
    }
    if (lights > 1)
      for (let j = 0; j < lights; j++) {
        const u = x - r + ((j + 0.5) * w) / lights
        archBand(
          k,
          { x: u, w: w / lights - 0.07, spring: spring - 0.1, rise: (0.3 * w) / lights },
          0.084,
          -0.012,
          back,
          stone,
          { plane: -0.012 }
        )
      }
    panel(k, x - r, x + r, (spring + y) / 2 - 0.026, (spring + y) / 2 + 0.026, stone, back + 0.024)
  }
}

// On the earlier hall the two sash windows share one shallow arched
// recess. Brick spandrels return behind the string at the floor line.
function school(k: Kit, w: number, base: number, side: boolean, doorLevel: number) {
  const holes: Hole[] = []
  const n = side ? 4 : 3
  for (let j = 0; j < n; j++) {
    const x = w * ((j + 0.5) / n - 0.5),
      door = side ? j === 0 : j === 1
    const r = side ? 1.69 : 1.82
    const bay: Hole = [x - r, x + r, door ? doorLevel : 0.44, 7.81]
    holes.push(bay)
    lining(k, bay, 0, -0.121, stock)
    archBand(k, { x, w: 2 * r, spring: 6.8, rise: 1.01 }, 0.17, 0.067, -0.121, stock, { fill: stock, n: 10 })
    k.at(0, 0, -0.121, 0, () => {
      const openings: Hole[] = []
      grid(k, openings, [x - 0.834, x + 0.834, 4.5, 6.87], 3, 4, '#ece8dd', stock)
      if (door) {
        const opening: Hole = [x - 0.827, x + 0.827, doorLevel, 3.42]
        openings.push(opening)
        lining(k, opening, 0, -0.21, stone)
        panel(k, ...opening, oak, -0.21)
        panel(k, x - 0.79, x + 0.79, 2.5, 3.37, pane, -0.19)
        for (const s of [-1, 1])
          for (const h of [0.67, 1.8]) k.box(x + s * 0.383, h, -0.167, 0.64, 0.88, 0.051, '#6b4b3a')
        k.box(x, doorLevel, 0.033, 1.81, 0.095, 0.64, stone)
      } else grid(k, openings, [x - 0.834, x + 0.834, 0.92, 3.34], 3, 4, '#ece8dd', stock)
      pierced(k, [x - r, x + r], [bay[2], bay[3]], openings, 'stock:#b09a78')
    })
  }
  pierced(k, [-w / 2, w / 2], [base, 8.81], holes, stock)
  band(k, -w / 2, w / 2, 3.88, 4.068, 0.133, stone)
  band(k, -w / 2, w / 2, 8.39, 8.611, 0.17, stone)
  band(k, -w / 2, w / 2, 8.71, 8.883, 0.21, stone)
  if (!side) {
    sheet(
      k,
      [
        [-w / 2, 8.81, 0.02],
        [w / 2, 8.81, 0.02],
        [0, 10.55, 0.02],
      ],
      stock
    )
    for (const s of [-1, 1])
      k.box(
        (s * w) / 4,
        9.68,
        0.081,
        Math.hypot(w / 2, 1.74),
        0.16,
        0.26,
        stone,
        0,
        0,
        -s * Math.atan2(1.74, w / 2)
      )
  }
}

function church(k: Kit, w: number, base: number, ground: (x: number) => number) {
  const holes: Hole[] = []
  for (const side of [-1, 1]) {
    const x = side * (w / 2 - 1.83)
    roundHead(k, holes, x, ground(x), 1.98, 2.46, 1, true)
    roundHead(k, holes, x, 4.83, 1.41, 6.98, 1)
    for (const u of [1.42, 4.34]) {
      roundHead(k, holes, u * side, 0.91, u < 2 ? 2.02 : 1.32, 2.82, u < 2 ? 3 : 1)
      roundHead(k, holes, u * side, 4.81, 2.14, u < 2 ? 8.34 : 7.68, u < 2 ? 3 : 2)
    }
    k.box(side * (w / 2 - 0.26), 4.51, 0.057, 0.414, 9.16, 0.29, stock)
    k.box(side * 6.065, 5.17, 0.067, 0.36, 10.45, 0.31, stock)
  }
  // The centre pair of basket arches rises above the tower cornices.
  const half = 6.14
  pierced(k, [-half, half], [base, 10.23], holes, stock)
  pierced(k, [-w / 2, -half], [base, 9.08], holes, stock)
  pierced(k, [half, w / 2], [base, 9.08], holes, stock)
  band(k, -half, half, 0.52, 0.73, 0.089, red)
  band(k, -w / 2, w / 2, 3.86, 4.02, 0.091, red)
  band(k, -w / 2, w / 2, 4.044, 4.57, 0.19, stone)
  k.sign(0, 4.31, 0.206, 8.1, 0.395, 'ZION BAPTIST CHAPEL 1878', 'transparent', '#764834')
  band(k, -w / 2, w / 2, 4.59, 4.72, 0.101, red)
  for (const side of [-1, 1]) k.box(side * (w / 2 - 1.83), 8.86, 0.03, 3.64, 0.23, 0.34, red)
  // The front gable rises above the side roofs. The pitched cap
  // supplies its triangular wall. The window sits in a projecting ring.
  k.at(0, 0, -11.18, Math.PI / 2, () =>
    pitched(k, {
      w: 11.18,
      d: half,
      eaves: 10.23,
      ridge: 15.9,
      finish: slate,
      wall: stock,
      verge: 0.17,
      over: 0.18,
      trim: stone,
    })
  )
  for (const side of [-1, 1]) {
    // Lower lean-to roofs run behind the hipped entrance towers.
    const low = side * (w / 2 + 0.06),
      high = side * half
    sheet(
      k,
      [
        [high, 10.11, -13.4 + side * 9.04],
        [low, 9.08, -13.4 + side * 9.04],
        [low, 9.08, -13.4 - side * 9.04],
        [high, 10.11, -13.4 - side * 9.04],
      ],
      slate
    )
    k.box((low + high) / 2, 9.57, -22.36, Math.abs(low - high), 0.04, 0.19, stone, 0, 0, -side * 0.268)
    sheet(
      k,
      [
        [Math.max(low, high), 9.08, -22.36],
        [Math.min(low, high), 9.08, -22.36],
        [high, 10.11, -22.36],
      ],
      stock
    )
    k.box(side * half, 9.652, -11.163, 0.091, 1.157, 22.32, stock)
    k.box(
      (side * half) / 2,
      13.076,
      0.19,
      Math.hypot(half, 5.67),
      0.149,
      0.31,
      stone,
      0,
      0,
      -side * Math.atan2(5.67, half)
    )
    k.at((side * (half + w / 2)) / 2, 0, -2.575, 0, () =>
      pitched(k, {
        w: (w / 2 - half) / 2,
        d: 2.575,
        eaves: 9.08,
        ridge: 10.68,
        finish: slate,
        wall: stock,
        hips: [1.61, 1.61],
        over: 0.138,
      })
    )
  }
  k.cyl(0, 11.07, 0.052, 1.15, 1.15, 0.14, red, 24, Math.PI / 2)
  k.cyl(0, 11.07, 0.128, 0.93, 0.93, 0.062, stone, 24, Math.PI / 2)
  k.cyl(0, 11.07, 0.171, 0.823, 0.823, 0.045, pane, 24, Math.PI / 2)
  for (let i = 0; i < 6; i++) k.box(0, 11.07, 0.21, 1.68, 0.059, 0.055, stone, 0, 0, (i * Math.PI) / 6)
  k.cyl(0, 11.07, 0.26, 0.22, 0.22, 0.055, stone, 12, Math.PI / 2)
  band(k, -0.34, 0.34, 12.81, 14.09, 0.067, stone)
  panel(k, -0.23, 0.23, 12.945, 14.07, pane, 0.081)
  archBand(k, { x: 0, w: 0.46, spring: 14.04, rise: 0.23 }, 0.117, 0.114, 0.035, red)
}

const zion: BuildingDetail = {
  id: 'w134555063',
  name: 'Zion Baptist Church',
  view: [1006.93, 49.73, 1021.28, 41.85, 5.92],
  eaves: 10,
  roofRise: 5.9,
  wall: stock,
  roof: slate,
  mass(k, site) {
    flatCap(k, site, 8.71, 'metal:#696b6b')
    walls(k, site, 10, (face, base, i) => {
      const { w } = face
      const at = (x: number) => threshold(k, site, face, x)
      if (i === 4) {
        const left = -w / 2,
          width = 19.63,
          hall = w - width,
          centre = left + width / 2
        k.at(centre, 0, 0, 0, () => church(k, width, base, (x) => at(centre + x)))
        k.at(width / 2, 0, 0, 0, () => school(k, hall, base, false, at(width / 2)))
        k.at(width / 2, 0, -9.36, Math.PI / 2, () =>
          pitched(k, {
            w: 9.36,
            d: hall / 2,
            eaves: 8.72,
            ridge: 10.49,
            wall: stock,
            finish: slate,
            hips: [6.88, 6.88],
            over: 0.144,
          })
        )
        return
      }
      if (i === 5) return school(k, w, base, true, at((-3 * w) / 8))
      const holes: Hole[] = []
      if (i === 3) {
        for (let j = 0; j < 5; j++) {
          const x = w * ((j + 0.5) / 5 - 0.5)
          roundHead(k, holes, x, 1.14, 1.74, 3.1, 2)
          roundHead(k, holes, x, 4.98, 1.74, 7.03, 2)
          if (j !== 0) k.box(x - w / 10, 4.33, 0.151, 0.51, 8.78, 0.46, stock)
        }
        band(k, -w / 2, w / 2, 4.21, 4.45, 0.108, red)
        band(k, -w / 2, w / 2, 8.72, 8.91, 0.121, red)
      } else if (i !== 1) {
        for (let j = 0; j < 4; j++) {
          const x = w * ((j + 0.5) / 4 - 0.5)
          for (const y of [1.14, 4.92]) grid(k, holes, [x - 0.76, x + 0.76, y, y + 2.17], 2, 3, stone, stock)
        }
      }
      pierced(k, [-w / 2, w / 2], [base, i === 3 || i === 2 ? 9.08 : 8.8], holes, stock)
      if (i === 2) panel(k, -6.14, 6.14, 9.08, 10.23, stock)
    })
    return true
  },
}
export default zion
