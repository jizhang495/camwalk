import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  boards,
  buff,
  cedar,
  copper,
  deck,
  frame,
  guard,
  oak,
  opening,
  sliders,
  trim,
  windowBay,
} from './accordiaParts'
import { downpipe, pierced, type Opening } from './ironworksParts'
import { threshold, walls } from './placeParts'

// ACRA (16 March 2020), pp.19, 23–24, 40–42. Materials and balcony types.
// https://www.greatercambridgeplanning.org/media/30wjtk0q/accordia-design-guide.pdf
// Steel Building, west elevation, 7 March 2008. Staggered on both long walls.
// https://www.cambridge2000.com/cambridge2000/html/2008/P30724769e.html
// EA 2022 composite and local OSM rings at b4224293. Reconstructed bay
// counts, entrances, colours, balconies, rear glazing and plant positions.
// Leave the shop tenant unlabelled and the private flats out of search.

const steel = 'metal:#afb3af'

function foyer(k: Kit, w: number, h: number, d: number) {
  sliders(3)(k, w, h, d)
  for (const hand of [-1, 1]) k.box(hand * 0.115, 1.11, 0.075, 0.045, 0.61, 0.048, steel)
  k.box(0, h + 0.14, d + 0.36, w + 0.45, 0.16, 1.1, frame)
}

// Stone-filled wire baskets on the parking storey of both blocks.
function gabion(k: Kit, x: number, w: number, base: number) {
  const h = 2.64 - base
  panel(k, x, base + h / 2, 0.016, w, h, 'rubble:#c8bfae')
  const count = Math.ceil(w / 0.25)
  for (let j = 0; j < count; j++)
    panel(k, x + (j / count - 0.5) * w, base + h / 2, 0.024, 0.017, h, 'metal:#686961')
  for (let j = 1; j <= 11; j++) panel(k, x, base + (j * h) / 11, 0.029, w, 0.018, 'metal:#777768')
}

// ABA03 and FCB04. Kingfisher Way is east of both outlines. The taller
// oak posts and timber-lined boxes of FCB04 face west over the gardens.
function kingfisher(isSteel: boolean) {
  return (k: Kit, site: Feature) => {
    const h = 14.6
    const stagger = ['.BB..B.B', 'B..B..B.', '..B.B..B', 'BB...BB.']
    walls(k, site, h, (face, base, i) => {
      const { w } = face,
        cuts: Opening[] = []
      const long = i % 2 === 1,
        west = i === 3
      const n = long ? (isSteel ? 8 : 6) : 3,
        span = w / n
      for (let j = 0; j < n; j++) {
        const x = span * (j + 0.5 - n / 2)
        if (i === 1 && (j === 1 || j === n - 2)) {
          const y = threshold(k, site, face, x) + 0.02
          cuts.push(opening(x, y, 2.74, 2.43 - y, foyer, 0.43, oak))
          boards(k, x - 1.98, 1.21, 0.019, 0.94, 2.58)
        } else if (!long || j % 3 !== 1) gabion(k, x, span - 0.06, base)
        else cuts.push(windowBay(x, 0.47, span - 1.11, 1.83, 3))
        if (!isSteel && long) k.box(x - span / 2 + 0.1, 8.64, 0.125, 0.205, 11.92, 0.32, oak)
        for (let floor = 0; floor < 4; floor++) {
          const y = 2.87 + 2.91 * floor,
            shade = (j + 3 * floor + i) % 7 === 0 ? 0.46 : 0
          const balcony = long && (isSteel ? stagger[floor][west ? j : n - j - 1] === 'B' : west || j % 2 === 1)
          const wide = span * (balcony ? 0.77 : 0.65)
          const u = x + (isSteel ? (j % 2 ? 1 : -1) * 0.27 : 0)
          cuts.push(windowBay(u, y + (balcony ? 0.04 : 0.29), wide, balcony ? 2.52 : 2.22, 3, shade))
          if (balcony) {
            const d = isSteel ? 1.38 : 1.55
            k.box(u, y - 0.086, d / 2, wide + 0.21, 0.18, d, isSteel ? steel : copper)
            k.box(u, y - 0.188, d / 2, wide + 0.18, 0.034, d - 0.06, cedar)
            guard(k, u, y, d - 0.04, wide + 0.13, true)
            for (const side of [-1, 1]) {
              const end = u + side * (wide / 2 + 0.06)
              if (isSteel) k.at(end, y, d / 2, (side * Math.PI) / 2, () => guard(k, 0, 0, 0, d - 0.05, true))
              else k.box(end, y + 1.35, d / 2, 0.088, 2.72, d, cedar)
            }
          }
        }
      }
      pierced(k, [-w / 2, w / 2], [base, h], isSteel ? steel : buff, cuts)
      k.box(0, 2.715, 0.05, w, 0.14, 0.18, frame)
      if (isSteel) {
        for (let j = 1; j < n; j++) panel(k, (j / n - 0.5) * w, 8.64, 0.006, 0.023, 11.68, 'metal:#73797a')
      } else if (long) k.box(0, h - 0.085, 0.77, w, 0.17, 1.62, copper)
      trim(k, w, h, isSteel ? frame : copper)
    })
    deck(k, site.points, h - 0.032)
  }
}

// FCB05. Seven levels on the small square footprint. Deep sheltered bays
// look across Aberdeen Square and round the southern corner.
function lauro(k: Kit, site: Feature) {
  const h = 21
  walls(k, site, h, (face, base, i) => {
    const { w } = face,
      cuts: Opening[] = []
    const square = i === 3 || i === 0
    if (square) {
      const y = threshold(k, site, face, 0) + 0.03
      cuts.push(opening(0, y, 3.14, 2.73 - y, foyer, 0.49, oak))
      for (const side of [-1, 1]) cuts.push(windowBay(side * w * 0.297, 0.22, w * 0.32, 2.48, 3))
    } else {
      cuts.push(windowBay(0, 1.03, 3.7, 1.46, 3))
      for (const s of [-1, 1]) boards(k, s * w * 0.26, 1.26, 0.013, w * 0.18, 2.72)
    }
    for (let j = 0; j < 6; j++) {
      const y = 3.23 + j * 2.92
      for (const side of [-1, 1]) {
        const x = side * w * 0.235
        const balcony = square && (i === 3 || side === -1)
        cuts.push(
          opening(
            x,
            y,
            w * 0.36,
            2.42,
            sliders(3, j === 1 && side === 1 ? 0.39 : 0),
            balcony ? 1.35 : 0.17,
            balcony ? cedar : buff
          )
        )
        if (balcony) guard(k, x, y + 0.03, -0.042, w * 0.355, true)
      }
    }
    pierced(k, [-w / 2, w / 2], [base, h], buff, cuts)
    for (const x of [-0.46, 0, 0.46]) k.box(x * w, (base + h) / 2, 0.085, 0.42, h - base, 0.22, buff)
    trim(k, w, h)
  })
  deck(k, site.points, h - 0.02)
}

// MLA05 and MLA07. The smaller corner joins the taller Aberdeen row.
// On the polygon opposite turn the entrance to Gilpin Road. Leave the
// two short facets on the lane clear of projecting windows.
function corner(large: boolean) {
  return (k: Kit, site: Feature) => {
    const h = large ? 11.62 : 11.2,
      front = large ? 2 : 0
    walls(k, site, h, (face, base, i) => {
      const { w } = face,
        cuts: Opening[] = []
      if (!large && i === 2) {
        pierced(k, [-w / 2, w / 2], [base, h], buff)
        return
      }
      const n = Math.max(1, Math.floor(w / 3.4)),
        span = w / n
      for (let j = 0; j < n; j++) {
        const x = (j + 0.5 - n / 2) * span
        if (i === front && j === 1) {
          const y = threshold(k, site, face, x) + 0.02
          cuts.push(opening(x, y, 2.21, 2.38 - y, foyer, 0.5, cedar))
        } else cuts.push(windowBay(x, 0.58, span * 0.6, 1.74))
        for (let floor = 1; floor <= 3; floor++) {
          const tall = i === front || (i === 0 && j % 2 === 0)
          const y = (floor * h) / 4
          cuts.push(windowBay(x, y + (tall ? 0.1 : 0.55), span * 0.63, tall ? 2.22 : 1.74, 2))
          if (tall) guard(k, x, y + 0.11, 0.06, span * 0.66)
        }
      }
      pierced(k, [-w / 2, w / 2], [base, h], buff, cuts)
      trim(k, w, h)
      if (i === front) downpipe(k, w / 2 - 0.21, base, h - 0.22, copper)
    })
    deck(k, site.points, h - 0.03)
    if (large) k.box(790, 11.97, 1779, 4.6, 0.86, 3.38, 'metal:#85867c', 0, 0.14)
  }
}

export const gilpinFlats = {
  w161790632: kingfisher(true),
  w161790646: kingfisher(false),
  w161795072: lauro,
  w161793091: corner(false),
  w161793075: corner(true),
}
