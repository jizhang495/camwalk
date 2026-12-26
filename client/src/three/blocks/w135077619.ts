import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, onWall } from '../regional/matthewSchoolParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'
import { doubleDoor, lettering, panel } from './aruCourt'
import { attic, buff, casement, edge, pair, pipe, skin } from './aruPeterTaylor'

// https://commons.wikimedia.org/wiki/File:Peter_Taylor_House,_Anglia_Ruskin,_21_June,_2013.jpg
// The signed elevation is between the projecting west return and Ruskin.
// The lower north range and the lift wing on the east step the roof.
const top = 14.08,
  low = 10.9,
  lift = 16.1,
  felt = 'matte:#79777a'

function court(k: Kit, w: number, ground: (x: number) => number) {
  for (const x of [2.34, 7.84, 13.34]) {
    pair(k, x, 3.95, Math.floor(x), true)
    pair(k, x, 9.31, Math.floor(x) + 3)
    // Separate openings in the attics and the broad brick reveals
    // between each of the three pairs.
    for (const s of [-1, 1]) casement(k, x + s * 0.86, 11.99, Math.floor(x) + s)
    for (const y of [8.32, 10.88]) k.box(x, y, 0.032, 3.12, 0.23, 0.18, buff)
  }
  for (const [x, b] of [
    [0.38, 0.76],
    [5.09, 2.35],
    [10.59, 2.35],
    [15.47, 1.14],
  ]) {
    k.box(x, 7.09, 0.046, b, 8.34, 0.1, buff)
  }
  doubleDoor(k, 2.54, ground(2.54), 1.95, edge)
  for (const [i, x] of [0.68, 4.18, 6.82, 10.32, 11.94, 14.18].entries())
    casement(k, x, 0.91, i + 3, i === 0 ? 0.92 : 1.18)
  k.box(7.84, 3.355, 0.068, 5.59, 0.657, 0.077, buff)
  k.sign(7.84, 3.35, 0.123, 4.23, 0.562, 'Peter Taylor House', 'transparent', lettering, 0, {
    border: false,
    weight: 500,
    height: 0.87,
  })
  // Shallow glazed run below the lettering. Keep the path clear.
  k.box(w / 2, 2.74, 0.635, w - 0.12, 0.049, 1.38, 'plateGlass:#b3c7c7', 0.138)
  for (let i = 0; i <= 16; i++) k.box(0.06 + ((w - 0.12) * i) / 16, 2.74, 0.635, 0.047, 0.08, 1.42, edge, 0.138)
  k.box(w / 2, 2.64, 1.325, w, 0.119, 0.089, edge)
  k.box(w / 2, 2.84, 0.042, w, 0.101, 0.132, edge)
  pipe(k, w - 0.175, -0.1, 11.42)
}

// Single casements turn the corner from the signed front. A grey panel
// connects two floors without a broad central mullion.
function returnBay(k: Kit, x: number, n: number) {
  panel(k, x, 3.95, 0.018, 1.29, 3.94, 'metal:#9094a2')
  for (let j = 0; j < 4; j++) casement(k, x, 3.95 + j * 2.68, n + j)
}

// Visible beyond the west return in the 2013 view. Short chords form
// the curved metal roof over the stair.
function stairTop(k: Kit) {
  k.box(5.5, 14.63, -4.5, 5.4, 1.35, 5.82, 'metal:#80838c')
  for (let j = 0; j < 8; j++) {
    const a = 2.8 + j * 0.675,
      b = a + 0.675
    const height = (x: number) => 16.02 - 0.095 * (x - 5.5) ** 2
    const y = height(a),
      h = height(b)
    k.box(
      (a + b) / 2,
      (y + h) / 2,
      -4.5,
      Math.hypot(b - a, h - y) + 0.023,
      0.104,
      6.04,
      'metal:#9c9fac',
      0,
      0,
      Math.atan2(h - y, b - a)
    )
    for (const z of [-1.59, -7.41]) {
      const l = z < -4 ? b : a,
        r = z < -4 ? a : b
      k.tri([l, 15.305, z], [r, 15.305, z], [r, height(r), z], 'metal:#757c89')
      k.tri([l, 15.305, z], [r, height(r), z], [l, height(l), z], 'metal:#757c89')
    }
  }
}

export default {
  id: 'w135077619',
  name: 'Peter Taylor House',
  aliases: ['Peter Taylor House, Anglia Ruskin University'],
  view: [1218.6, 112.6, 1236.75, 119.65, 5.1],
  eaves: top,
  roofRise: 0,
  roof: felt,
  wall: buff,
  mass(k, site) {
    const p = site.points
    // Split the long eastern edge directly opposite the inside corner.
    const join: Vec2 = [p[8][0] + (p[7][0] - p[8][0]) * 0.53, p[8][1] + (p[7][1] - p[8][1]) * 0.53]
    deck(k, [...p.slice(0, 5), p[7], join, ...p.slice(11)], top - 0.045, felt)
    deck(k, p.slice(4, 8), lift - 0.045, felt)
    deck(k, [join, ...p.slice(8, 12)], low - 0.045, felt)
    function step(a: Vec2, b: Vec2, y: number, h: number) {
      along(k, a, b, (w) => {
        k.box(w / 2, (h + y) / 2 - 0.05, -0.08, w + 0.012, h - y + 0.1, 0.16, attic)
        k.box(w / 2, h, -0.07, w, 0.105, 0.26, edge)
      })
    }
    step(p[7], p[4], top, lift)
    step(join, p[11], low, top)
    along(k, p[13], p[14], () => stairTop(k))

    function side(i: number, a: Vec2, b: Vec2, h: number, columns: number[]) {
      onWall(k, site, a, b, (w, base, ground) => {
        skin(k, w, base, h, h === low ? 8.74 : h === top ? 11.49 : 13.82)
        if (i === 0) return court(k, w, ground)
        if (i === 1 || i === 2) return // End against the existing Ruskin Gallery.
        if (i === 13 || i === 14 || i === 12) {
          for (const [j, x] of columns.entries()) {
            returnBay(k, x, i + j)
            if (i === 13 && j === 1) doubleDoor(k, x, ground(x), 1.84, edge)
            else casement(k, x, 0.86, i + j)
          }
          if (i === 13) k.box(w / 2, 2.6, 0.48, 2.98, 0.11, 1.03, edge)
          return
        }
        for (const [j, x] of columns.entries()) {
          const n = 2 * i + 3 * j
          // Webb fills the first ten metres to a height of 6.1 m.
          const aboveWebb = i === 3 && x < 10
          if (!aboveWebb) {
            if ((i === 11 && j === 1) || (i === 8 && j === 3)) doubleDoor(k, x, ground(x), 1.65, edge)
            else casement(k, x, 0.88, n, 1.48)
          }
          if (h === lift) {
            for (let floor = 0; floor < 5; floor++) pair(k, x, 3.54 + floor * 2.58, n + floor)
          } else {
            if (!aboveWebb) pair(k, x, 3.95, n, true)
            else pair(k, x, 6.63, n + 1)
            pair(k, x, 9.31, n + 2)
            if (h === top) for (const s of [-1, 1]) casement(k, x + 0.86 * s, 11.99, n + 3 + s)
          }
        }
        if ([3, 6, 8, 10, 11].includes(i)) pipe(k, w - 0.27, base, h - 0.07)
      })
    }
    const bays = [
      [],
      [],
      [],
      [2.45, 7.49, 12.68, 18.05, 23.42, 28.79],
      [3.69, 9.43],
      [3.16, 8.74],
      [3.03, 8.86],
      [2.21, 7.04],
      [2.87, 8.08, 13.3, 18.51, 23.73, 28.94],
      [2.68, 7.81],
      [2.63, 7.49, 12.36, 17.22],
      [2.57, 7.83, 13.18, 18.55, 23.92],
      [2.82],
      [1.93, 5.33, 8.74],
      [2.49, 6.59],
    ]
    p.forEach((a, i) => {
      if (i === 7) {
        side(i, a, join, top, bays[i])
        side(i, join, p[8], low, [2.61, 8.0])
      } else side(i, a, p[(i + 1) % p.length], i >= 4 && i <= 6 ? lift : i >= 8 && i <= 10 ? low : top, bays[i])
    })
    return true
  },
} satisfies BuildingDetail
