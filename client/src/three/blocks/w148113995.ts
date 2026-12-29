import { rigid, type Kit } from '../kit'
import type { Feature } from '../../geo'
import { rng } from '../../art/pixel'
import { spray } from '../XuGarden'
import { homertonRails } from '../regional/homerton'
import { pitched, sheet, walls, type P3 } from '../regional/placeParts'
import { foliage, leafyShrub } from '../plants'
import { panel, windowGlass } from '../wallPanel'
import { forecourt, near } from './regionalDetails'
import type { BuildingDetail, Elevation } from './types'

// Mary Allan Building, Hills Road. Existing entrance and sign photographs
// in the site record, excluding the proposed competition replacement.
// The footprint fixes the curve and the footway fixes the lodge doorway.
// Three floors per AccessAble in the long range. The projection has two
// rows of lights below a lantern. John Sutton, 20 January 2025, looking
// along Blinco Grove, https://www.geograph.org.uk/photo/7961395
const masonry = 'brick:#ffe8d6:#c3a88d:0.82'
const stone = 'portland:#ebdfc9'
const frame = 'metal:#424746'
const iron = 'metal:#262c2b'
const tile = 'agedClay:#614e3b'
const reveal = '#f7f4e9'
const dress = 'castConcrete:#fff2d2'
const eaves = 11.04
const axis = Math.atan2(26.9, -8.5)

/** Tall, pale-framed lights at widely spaced intervals. The glazing
 * runs right up to the broad stone courses between the floors. */
function lights(k: Kit, x: number, n: number, seed: number) {
  for (let i = 0; i < n; i++) {
    const y = 1.83 + 3.02 * i
    k.box(x, y, 0.037, 0.93, 2.89, 0.12, reveal)
    windowGlass(k, x, y, 0.104, 0.7, 2.62, seed + i, !i)
    k.box(x, y + 0.58, 0.121, 0.78, 0.11, 0.066, reveal)
    k.box(x, y - 1.34, 0.112, 0.96, 0.085, 0.25, dress)
  }
}

function bands(k: Kit, w: number, h: number, floors: number) {
  for (let i = 0; i <= floors; i++) {
    const high = i === floors ? 0.53 : 0.28
    // Carry the stone course in front of the window frames.
    k.box(0, 0.32 + 3.02 * i, 0.069, w + 0.057, high, 0.21, dress)
  }
  k.box(0, h - 0.13, 0.01, w + 0.068, 0.12, 0.27, '#504637')
  k.box(0, h, 0, w + 0.08, 0.17, 0.31, frame)
}

// The EA 1 m surface drops from the main eaves to about 7.9 m on the
// bow. Follow every chord of the surveyed end up to the lantern seat.
function bow(k: Kit, site: Feature) {
  const outline = site.points.slice(10, 18)
  const h = 7.94
  const centre: P3 = [1384.6, 13.94, 2095.9]
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      if (i === outline.length - 1) return
      k.box(0, (base + h) / 2, -0.1, w + 0.05, h - base, 0.2, masonry)
      bands(k, w, h, 2)
      if (!i || i === 6) {
        for (const x of [-5.76, 0, 5.76]) for (const side of [-1, 1]) lights(k, x + side * 0.55, 2, 2 * i + x)
      } else {
        // One pair straddles the join between the two central chords.
        const u = [0, 0.31, 0, 0.82, 0.17, 0.74][i]
        if (u) lights(k, (u - 0.5) * w, 2, i + 16)
      }
    },
    outline
  )
  outline.forEach(([x, z], i) => {
    const [u, v] = outline[(i + 1) % outline.length]
    sheet(k, [[x, h, z], [u, h, v], centre], tile)
  })
  // The glass and its cap stand above the ~13 m return in the survey.
  // Estimate their heights and facets from the January photograph.
  k.at(centre[0], 0, centre[2], 0, () => {
    k.cyl(0, 12.83, 0, 1.27, 1.77, 0.83, frame, 12)
    k.cyl(0, 14.47, 0, 1.31, 1.31, 2.68, 'glass:#c7c9b7', 12)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      k.box(1.31 * Math.sin(a), 14.47, 1.31 * Math.cos(a), 0.052, 2.67, 0.052, '#989786')
    }
    for (let i = 0; i <= 6; i++) k.cyl(0, 13.21 + 0.42 * i, 0, 1.34, 1.34, 0.036, '#a09c84', 12)
    k.cyl(0, 15.93, 0, 1.62, 1.41, 0.41, frame, 12)
    k.cyl(0, 16.18, 0, 1.69, 1.69, 0.14, iron, 12)
  })
}

// Metres along the wall from the lodge, then towards Hills Road. EA
// sections put the high ridge 8 m back, behind the strip of high glass.
function highRoof(k: Kit) {
  const l = -22.79,
    r = 28.24
  const centre = (l + r) / 2
  const slope = (front: number, back: number, low: number, high: number) =>
    sheet(
      k,
      [
        [l, low, front],
        [r, low, front],
        [r, high, back],
        [l, high, back],
      ],
      tile
    )
  // Project the lower slope past the header, with a dark fascia.
  slope(1.28, -6.65, 10.54, 14.26)
  k.box(centre, 10.48, 0.72, r - l, 0.12, 1.23, frame)
  k.box(centre, 10.53, 1.29, r - l, 0.195, 0.11, iron)
  slope(-6.65, -8.41, 16.09, 16.44)
  slope(-8.41, -18.22, 16.44, eaves)
  k.box(centre, 15.12, -6.73, r - l, 1.94, 0.16, 'glass:#4e5a61')
  for (const h of [14.22, 16.05]) k.box(centre, h, -6.63, r - l, 0.16, 0.31, '#b7b6ae')
  k.box(centre, 16.24, -6.77, r - l, 0.18, 0.61, 'agedClay:#985b3f')
  for (let i = 0; i <= 25; i++) k.box(l + ((r - l) * i) / 25, 15.13, -6.61, 0.105, 1.75, 0.09, '#cdccbe')
  for (const side of [-1, 1])
    k.at(side < 0 ? l : r, 0, 0, (side * Math.PI) / 2, () => {
      const piece = (points: P3[]) => sheet(k, side > 0 ? points : points.reverse(), masonry)
      const at = (v: number, y: number): P3 => [-side * v, y, 0]
      piece([at(0.22, eaves), at(-6.65, eaves), at(-6.65, 14.26)])
      piece([at(1.28, 10.54), at(0.15, 10.54), at(0.22, eaves)])
      piece([at(-6.65, eaves), at(-18.22, eaves), at(-8.41, 16.44), at(-6.65, 16.09)])
    })
  // Lower spine running back from the street range, and the tall
  // brick stack in the narrow projection beyond its south gable.
  k.at(-10.88, 0, -40.2, Math.PI / 2, () =>
    pitched(k, { w: 22.1, d: 8.56, eaves, ridge: 15.24, finish: tile, wall: masonry, trim: frame })
  )
  k.box(-25.15, 15.18, -7.38, 1.43, 8.34, 1.29, masonry)
  k.box(-25.15, 19.43, -7.38, 1.58, 0.18, 1.42, stone)
}

function library(k: Kit, { a, b, w, h }: Elevation) {
  if (near(a, 1371.2, 2087.1)) {
    bands(k, w, h, 3)
    for (const u of [7.96, 14.8, 21.62])
      for (const side of [-1, 1]) lights(k, u + side * 0.55 - w / 2, 3, u + side)
    return true
  }
  if (near(a, 1377.4, 2106.1)) return true // Behind the bow.
  for (const y of [0.53, 3.78, 7.43, h - 0.32]) {
    k.box(0, y, 0.018, w + 0.042, 0.185, 0.093, stone)
    k.box(0, y - 0.125, 0.014, w + 0.035, 0.035, 0.062, 'portland:#978675')
  }
  k.box(0, h, 0, w + 0.066, 0.105, 0.31, frame)
  k.box(0, 0.168, 0.018, w, 0.45, 0.115, 'brick:#916758')
  // The entrance spans two adjoining wall segments at the inside corner.
  if (near(b, 1371.2, 2087.1) || w < 2.38) return true
  const count = Math.max(1, Math.round(w / 3.08))
  const step = w / count
  const width = Math.min(1.68, step * 0.52)
  for (let i = 0; i < count; i++) {
    const u = -w / 2 + (i + 0.5) * step
    for (let j = 0; j < 3; j++) {
      const y = 2.13 + 3.65 * j
      const tint = ['glass:#546065', 'glass:#4c555b', 'glass:#414950'][(i + j) % 3]
      k.box(u, y, 0.028, width + 0.12, 2.66, 0.088, frame)
      panel(k, u, y, 0.08, width, 2.52, tint)
      panel(k, u, y, 0.09, 0.052, 2.6, frame)
      panel(k, u, y + 0.67, 0.09, width, 0.058, frame)
      for (const side of [-1, 1])
        k.box(u + side * (width / 2 + 0.12), y, 0.069, 0.13, 2.7, 0.19, 'brick:#c99374')
      k.box(u, y - 1.36, 0.105, width + 0.47, 0.105, 0.26, stone)
    }
  }
  return true
}

function lodge(k: Kit) {
  // Local +Z faces along the approach w148114066 towards Hills Road.
  k.at(1371.2, 0, 2087.1, axis, () => {
    forecourt(k, -2.85, 4.1, 6.15)
    k.box(0, 5.48, 0.079, 5.69, 10.96, 0.23, frame)
    for (let i = -2; i <= 2; i++) {
      for (const y of [5.72, 9.37]) panel(k, i * 1.103, y, 0.2, 1.035, 3.38, 'glass:#53656a')
      panel(k, i * 1.103, 1.49, 0.205, 1.038, 2.896, 'glass:#3a4749')
      panel(k, i * 1.103, 1.007, 0.21, 1.038, 0.048, '#bcc3ba')
    }
    // Pale mullions and opening lights above the entrance canopy.
    for (let i = 0; i < 6; i++) k.box((i - 2.5) * 1.103, 7.32, 0.237, 0.081, 7.16, 0.098, reveal)
    for (const y of [4.01, 5.18, 6.48, 7.51, 8.83, 10.15]) k.box(0, y, 0.235, 5.56, 0.093, 0.085, reveal)
    for (const side of [-1, 1]) {
      k.box(side * 2.927, 5.44, 0.123, 0.293, 11, 0.415, stone)
      k.box(side * 0.13, 1.08, 0.266, 0.048, 0.64, 0.08, 'metal:#dac7a1')
      k.cyl(side * 1.65, 0.443, 2.98, 0.068, 0.068, 0.93, frame)
      k.cyl(side * 1.65, 0.835, 2.98, 0.07, 0.07, 0.062, '#ece3c6')
    }
    k.box(0, 1.47, 0.22, 0.049, 2.94, 0.047, frame)
    k.box(0, 3.62, 0.86, 5.7, 0.132, 1.55, frame)
    k.box(0, 3.235, 0.198, 5.49, 0.534, 0.16, stone)
    k.sign(0, 3.235, 0.293, 5.24, 0.46, 'MARY ALLAN BUILDING  MAIN ENTRANCE', 'transparent', '#302d28', 0, {
      height: 0.44,
      font: 'Arial, sans-serif',
    })
  })
}

function apron(k: Kit) {
  // Fill the gap between the two arms of the footway and the cycle lane.
  // The mapped path and the tarmac sit above this bed of setts.
  const y = -0.032
  const surface = 'setts:#c1b6a7'
  k.tri([-8.2, y, 0], [-8.2, y, 6.7], [8.2, y, 6.7], surface)
  k.tri([-8.2, y, 0], [8.2, y, 6.7], [8.2, y, 0], surface)
  for (const side of [-1, 1]) {
    k.box(side * 8.24, -0.048, 3.35, 0.095, 0.039, 6.7, stone)
    k.box(side * 3.28, -0.009, 0.498, 2.74, 0.057, 0.683, 'aggregate:#554638')
    k.box(side * 3.28, 0.018, 0.88, 2.75, 0.112, 0.087, 'portland:#b4aa91')
  }
  const random = rng(148113995)
  const palette = ['#c7d8a7', '#a2c492', '#6b975a', '#a5b568']
  for (const side of [-1, 1])
    for (let i = 0; i < 14; i++) {
      const x = side * (2.02 + 0.19 * i)
      spray(k, random, [x, 0.036, 0.34 + random(0.27)], 0.28 + random(0.21), palette, 12)
    }
}

function frontage(k: Kit) {
  for (const {
    centre: [x, z],
    yaw,
    width,
    sign,
  } of homertonRails) {
    k.at(x, 0, z, yaw, () => {
      k.box(0, 0.084, 0, width, 0.275, 0.278, masonry)
      k.box(0, 0.244, 0, width, 0.068, 0.316, stone)
      for (const y of [0.368, 1.242, 1.32]) k.box(0, y, 0, width, 0.047, 0.058, iron)
      const bays = Math.ceil(width / 2.5)
      for (let i = 0; i <= bays * 14; i++) {
        const u = width * (i / (14 * bays) - 0.5)
        const post = i % 14 === 0
        const side = post ? 0.074 : 0.022
        k.box(u, 0.844, 0, side, post ? 1.276 : 1.158, side, iron)
        if (post) k.box(u, 1.47, 0, 0.106, 0.055, 0.106, iron)
      }
      if (!sign) return
      apron(k)
      const leaf = foliage('#67733f')
      for (const side of [-1, 1])
        for (const x of [1.57, 2.76, 3.9]) {
          const u = x * side
          rigid(k, k.ground(u, -1.18), () =>
            leafyShrub(k, [u, -0.04, -1.18], 1.48, 0.85 - x * 0.07, leaf, { seed: u, cards: 45 })
          )
        }
      k.box(0, 0.25, 0.253, 3.58, 0.61, 0.41, masonry)
      k.box(0, 0.55, 0.253, 3.63, 0.082, 0.44, 'portland:#a59782')
      k.box(0, 0.86, 0.258, 3.54, 0.562, 0.375, 'portland:#d4c6a9')
      k.sign(0, 0.851, 0.45, 3.23, 0.359, 'HOMERTON COLLEGE', 'transparent', '#413c31', 0, {
        font: 'Georgia, serif',
        weight: 600,
        tracking: 0.067,
      })
    })
  }
  // The red feature on the south lawn is visible from Blinco Grove
  // in 2021 and 2025. Suggest its scale and colour with original folded
  // enamel planes. The position and the outline are estimates.
  rigid(k, k.ground(1407.27, 2082.53), () =>
    k.at(1407.27, 0, 2082.53, axis, () => {
      k.box(0, 0.08, 0, 1.02, 0.31, 0.9, 'castConcrete:#aaa798')
      k.cyl(0, 1.26, 0, 0.066, 0.09, 2.2, iron, 8)
      k.box(-0.43, 2.24, 0, 0.87, 2.1, 0.09, 'enamel:#bd221d', 0, -0.4, -0.45)
      k.box(0.34, 3.12, 0.03, 0.89, 2.26, 0.09, 'enamel:#e83126', 0, 0.36, -0.34)
      k.box(0.32, 2.17, 0.1, 0.72, 1.26, 0.08, 'enamel:#cc221c', 0, -0.21, 0.61)
    })
  )
}

const model: BuildingDetail = {
  id: 'w148113995',
  name: 'Homerton College',
  view: [1420.3, 2073.1, 1371.2, 2087.1, 4.7],
  wall: masonry,
  eaves,
  roofRise: 0,
  shell(site) {
    // The lower wing is drawn separately, to the same footprint.
    return { ...site, points: [...site.points.slice(0, 11), ...site.points.slice(17)] }
  },
  facade: library,
  extra(k, site) {
    bow(k, site)
    k.at(1371.2, 0, 2087.1, axis, () => highRoof(k))
    lodge(k)
    frontage(k)
  },
}
export default model
