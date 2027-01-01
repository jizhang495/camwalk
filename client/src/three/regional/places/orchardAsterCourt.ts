import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { flatRoof } from '../bakerWindows'
import { coat, panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { casement, frame } from '../orchardAsterParts'
import { pipe } from '../orchardFacades'
import type { Place } from '../placePainters'
import { lampColumn, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, lamp, supports, yaw } from './plans/orchardAsterCourt'

const stock = coat('gault:#ddc397')
const chalk = coat('render:#e8e2d5')
const steel = 'metal:#888983'
const cap = 'castConcrete:#c9b284'

function slot(k: Kit, x: number) {
  casement(k, x, 7.044, 0.807, 1.997, 1, 'none')
  k.box(x, 6.929, 0.137, 0.731, 0.045, 0.055, frame)
  for (const y of [1.267, 4.105]) casement(k, x, y, 1.454, 2.072, 2, 'none')
}

// A continuous low platform turns around each end. A separate smaller
// balcony above it sits well out from the brickwork on steel brackets.
function platform(k: Kit, x: number, w: number, upper = false) {
  const y = upper ? 5.913 : 3.048
  k.box(x, y - 0.098, 0.563, w + 0.053, 0.178, 1.278, steel)
  balustrade(k, x - w / 2, x + w / 2, y, 1.144, 'bars', 1.056)
  for (const s of [-1, 1]) {
    if (upper) k.box(x + s * w * 0.351, y - 0.248, 0.525, 0.118, 0.134, 1.187, frame)
    k.at(x + (s * w) / 2, 0, 0, Math.PI / 2, () => balustrade(k, -1.129, -0.021, y, 0, 'bars', 1.056))
  }
}

function doors(k: Kit, x: number) {
  k.box(x, 1.145, 0.038, 1.757, 2.376, 0.189, frame)
  for (const s of [-1, 1]) {
    windowGlass(k, x + s * 0.416, 1.212, 0.139, 0.714, 1.947, 3)
    k.box(x + s * 0.112, 1.057, 0.201, 0.039, 0.429, 0.065, steel)
    k.box(x + s * 1.094, 1.895, 0.133, 0.157, 0.301, 0.202, frame)
    k.box(x + s * 1.094, 1.873, 0.247, 0.096, 0.145, 0.071, '#e5d8ac')
  }
  // Three panes form the shallow canopy above the double doors.
  for (let j = -1; j <= 1; j++) {
    const u = 0.973 * j,
      y = 2.719 - Math.abs(j) * 0.127,
      a = -0.264 * j
    k.box(x + u, y, 0.557, 1.024, 0.058, 1.137, 'glass:#97b3b3', 0, 0, a)
    k.box(x + u, y, 1.116, 1.033, 0.076, 0.079, steel, 0, 0, a)
  }
  k.box(x, 0.044, 0.143, 1.935, 0.149, 0.392, '#bfa88a')
}

// The cream panel between the brick shoulders stands a little proud
// in the middle, with two distinct rows of small two-light casements.
function render(k: Kit, l: number, r: number) {
  const c = (l + r) / 2
  for (const sign of [-1, 1]) {
    const a = -sign * 0.071,
      u = c + (sign * (r - l)) / 4
    k.at(u, 0, 0.148, a, () => {
      const d = (r - l) / 4 + 0.012
      panel(k, -d, d, -0.161, 8.541, 0, chalk)
      for (const y of [1.429, 4.212, 7.11]) casement(k, 0, y, 1.071, 1.207)
      k.box(0, 8.565, 0.019, 2 * d, 0.08, 0.101, 'metal:#65605a')
    })
  }
  for (const u of [l, r]) pipe(k, u, 8.604)
}

function upper(k: Kit, x: number, w: number) {
  casement(k, x, 1.362, 1.138, 1.221)
  casement(k, x, 4.114, 1.229, 1.269)
  casement(k, x, 6.996, 1.526, 2.084, 2, 'none')
  platform(k, x, w, true)
}

function flats(k: Kit, site: Feature) {
  const h = 8.728
  flatRoof(k, site.points, h, 0.047, '#c0b295')
  walls(k, site, h, ({ w }, b, i) => {
    panel(k, -w / 2, w / 2, b, h, 0, stock)
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 8) {
        slot(k, 1.223)
        upper(k, 5.164, 4.157)
        platform(k, 0.953, 4.155)
        k.box(1.533, 8.887, -0.119, 3.039, 0.532, 0.233, stock.tint)
      } else if (i === 0) {
        for (const y of [4.25, 7.121]) casement(k, 1.581, y, 2.441, 1.295, 3)
        doors(k, 1.604)
        render(k, 3.634, 8.407)
        slot(k, w - 1.361)
        platform(k, w - 0.947, 4.147)
        k.box(w - 1.831, 8.887, -0.119, 3.652, 0.532, 0.233, stock.tint)
      } else if (i === 7 || i === 1) {
        const reverse = i === 7
        const x = (u: number) => (reverse ? w - u : u)
        slot(k, x(1.432))
        platform(k, x(1.524), 3.042)
        // On the green the upper balcony is left of the cream panel.
        // Only the lower corner platforms follow the turn of the block.
        upper(k, 5.174, 3.87)
        render(k, 7.187, w - 4.896)
        slot(k, x(w - 1.815))
        platform(k, x(w - 1.73), 3.201)
        k.box(x(1.748), 8.906, -0.144, 3.497, 0.548, 0.277, stock.tint)
      } else {
        const count = Math.max(1, Math.round(w / 3.37))
        for (let j = 0; j < count; j++)
          for (const y of [1.383, 4.204, 7.054])
            casement(k, ((j + 0.5) * w) / count, y, i === 4 ? 0.903 : 1.322, 1.254)
        if (i === 6 || i === 2) pipe(k, w - 0.156, h)
      }
      if (i === 8 || i === 0 || i === 7 || i === 1) {
        const s = i === 0 || i === 7 ? -1 : 1
        const centre = s === 1 ? 1.707 : w - 1.707
        k.box(centre, 9.176, -0.067, 3.413, 0.092, 0.329, cap)
      }
    })
  })
  for (const [x, z] of supports) k.box(x, 1.398, z, 0.087, 3.008, 0.087, steel)
}

export default {
  homes: { w262427084: flats },
  *paint(k) {
    yield* paintYard(k, garden)
    lampColumn(k, ...lamp, yaw, 5.972, 'metal:#354769')
  },
} satisfies Place
