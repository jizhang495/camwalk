import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { flatRoof } from '../regional/bandedWall'
import { elevation, masonry, opening, panel, stroke } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The street wall stands in front of the tiled Kennedy walk. The two corners
// show in the margins of Geograph 4055402 and 5525355. Keep the metalwork
// on this parapet, clear of the gutter on the walk behind.
const brick = 'brick:#cda88f'
const roof = 'matte:#636462'
const deck = 2.4
const cap = 2.52

// Bikeboy, 11 August 2024, Geograph 7848835. Runoff reaches farther
// down the west return. The bright lime joints continue round the corner.
function screen(k: Kit, w: number, base: number, west: boolean) {
  const left = -w / 2,
    right = w / 2
  const red = west ? 'brick:#d7ad8b:#d4bc9a:0.94' : 'brick:#be896f:#ad9276:0.9'
  const face = 'brick:#e4baa4:#ebd7b9:0.94'
  const worn = 'brick:#c6bfa8:#c6b398:0.93'
  const washed = west ? 'brick:#b6e4e5:#d4c8b3:0.96' : 'brick:#9cbfb7:#bbad96:0.94'
  const shadow = 'brick:#95a6a3:#ae9e88:0.97'
  const mark = west ? left + 0.056 : right - 0.056
  panel(k, 0, (base + 0.375) / 2, 0, w, 0.375 - base, 'brick:#9c8e71', 0.36, 0.96)
  panel(k, mark, 0.402, 0.012, 0.112, 0.55, 'paintedStock:#d6d3c1', 0.37, 1)

  // The same 75 mm horizontal beds continue through each colour change.
  // Keep the runs in the face itself so no second wall flickers at a distance.
  const random = rng(west ? 160958911 : 160958912)
  const width = 3 / 13
  const corner = west ? left + width : right - width
  panel(k, (west ? corner + right : left + corner) / 2, 0.975, 0, w - width, 1.2, red, 0.75, 1)
  panel(k, (west ? left + corner : right + corner) / 2, 0.975, 0, width, 1.2, face, 0.76, 1)
  for (let row = 21; row < 32; row++) {
    const y = (row + 0.5) * 0.075
    const offset = (row % 2) / 2
    let cell = Math.floor(left / width - offset)
    for (let x = left; x < right; ) {
      cell += 1 + Math.floor(random(4))
      const end = Math.min(right, (cell + offset) * width)
      const u = (x + end) / 2
      const d = west ? u - left : right - u
      const band = (west ? 1.82 : 1.98) + 0.16 * Math.cos(d * 3.8) + random(0.26) - 0.13
      const tint =
        y < band - 0.13 ? (d < 0.24 ? face : red) : y < band ? worn : random() < 0.22 ? shadow : washed
      panel(k, u, y, 0, end - x, 0.075, tint)
      x = end
    }
  }
}

function coping(k: Kit, w: number) {
  const n = Math.round(w / 0.08)
  const colours = ['#725746', '#675747', '#7e6753', '#655241', '#75604a']
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    k.box(x, cap + 0.057, -0.099, w / n - 0.007, 0.114, 0.235, colours[i % colours.length])
  }
  // Crossed iron teeth against the sky, seen in the October 2018 view.
  const iron = 'metal:#464342'
  k.box(0, cap + 0.124, -0.088, w - 0.05, 0.02, 0.04, iron)
  for (let x = -w / 2 + 0.11; x < w / 2 - 0.08; x += 0.18) {
    for (const s of [-1, 1]) {
      stroke(k, x - s * 0.068, cap + 0.117, x + s * 0.079, cap + 0.241, -0.088 + s * 0.013, 0.016, iron)
    }
  }
}

// Estimated access in the short return towards Clough. Set the leaves
// back inside the reveals to keep the footway clear.
function serviceDoor(k: Kit, sill: number) {
  const paint = 'enamel:#48504e'
  const dark = '#252927'
  k.at(0, sill, -0.16, 0, () => {
    panel(k, 0, 1.035, 0, 1.48, 2.07, dark)
    for (const s of [-1, 1]) {
      const x = s * 0.36
      k.box(x, 1.035, 0.027, 0.698, 2.01, 0.05, paint)
      for (const y of [0.31, 1.73]) {
        k.box(x, y, 0.064, 0.565, 0.39, 0.036, dark)
        for (let j = -2; j <= 2; j++) k.box(x, y + j * 0.067, 0.09, 0.53, 0.032, 0.067, 'metal:#686d66', 0.47)
        k.box(s * 0.69, y, 0.078, 0.08, 0.115, 0.044, '#303434')
      }
    }
    k.box(0.064, 1.016, 0.071, 0.078, 0.21, 0.05, dark)
    k.box(0.114, 1.051, 0.12, 0.164, 0.032, 0.061, 'metal:#938d7f')
  })
}

export default {
  id: 'w160958911',
  name: 'Plant room beside the Kennedy covered walk',
  partOf: 'w628604790',
  view: [-766.5, 398.8, -771.95, 402.25, 1.5],
  eaves: deck,
  roofRise: 0,
  wall: brick,
  roof,
  mass(k, site) {
    const p = site.points
    flatRoof(k, p, deck, roof)
    p.forEach((a, i) => {
      elevation(k, site, a, p[(i + 1) % p.length], (w, base, grade) => {
        const sill = grade(0) + 0.05
        const holes = i === 0 ? [opening(0, 1.48, sill, sill + 2.07)] : []
        if (i === 1 || i === 2) screen(k, w, base, i === 2)
        else {
          masonry(k, w, base, deck, brick, holes, 'brick:#ad8268')
          // The tiles of the walk turn over the back of the roof.
          if (i === 3) return
          serviceDoor(k, sill)
        }
        const end = i === 1 ? 0 : 0.21
        const centre = i === 0 ? -end / 2 : end / 2
        k.box(centre, (deck + cap) / 2, -0.105, w - end, cap - deck, 0.21, 'brick:#998172')
        if (i === 0) k.box(centre, cap + 0.054, -0.099, w - end, 0.108, 0.235, 'brick:#90735c')
        else k.at(centre, 0, 0, 0, () => coping(k, w - end))
      })
    })
    return true
  },
} satisfies BuildingDetail
