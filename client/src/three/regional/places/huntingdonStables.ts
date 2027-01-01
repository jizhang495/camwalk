import type { Kit } from '../../kit'
import { flat, rect, wall, type Opening } from '../hillsVillas'
import { cladding } from '../homeModern'
import type { Place } from '../placePainters'
import { along, pave, sheet, shrub } from '../placeParts'
import {
  far,
  hall,
  near,
  origin,
  pens,
  pensOrigin,
  pensYaw,
  returns,
  screen,
  store,
  yard,
  yaw,
  type Span,
} from './plans/huntingdonStables'

// Eddington 2025, environmental statement volume 3 part 3, p.112.
// The stepped gables, high lights, timber screen and fan housings are
// visible from the side court. Keep the outbuildings quiet and private.
const brick = 'stock:#f4d79b:#c2a479:0.43'
const zinc = 'metal:#9c9f9c'
const sheetMetal = 'metal:#666967'
const charcoal = 'metal:#343636'
const plank = '#4d5153'

function windowBand(x: number, width: number, count: number): Opening {
  return {
    ring: rect(x, 1.74, width, 0.602),
    frame: '#d1d2c9',
    deep: 0.137,
    bar: 0.046,
    rim: 0.057,
    glass: 'glass:#324349',
    cols: Array.from({ length: count - 1 }, (_, i) => (i + 1) / count),
  }
}

function utilityDoor(x: number, width = 1.08): Opening {
  return {
    ring: rect(x, 0.042, width, width > 2 ? 2.86 : 2.19),
    frame: charcoal,
    glass: 'metal:#868a86',
    deep: 0.127,
  }
}

function endLight(k: Kit, x: number) {
  k.box(x, 6.29, 0.064, 0.242, 0.361, 0.158, charcoal)
  k.box(x, 6.344, 0.298, 0.691, 0.115, 0.391, charcoal)
  k.box(x, 6.278, 0.298, 0.603, 0.071, 0.337, '#dbd9cd')
}

// Galvanised air outlets just clear of the stepped roof.
function outlet(k: Kit, x: number, v: number, h: number) {
  k.cyl(x, h - 0.83, -v, 0.753, 0.753, 1.49, 'metal:#7b8283', 12)
  for (const y of [h - 0.71, h]) k.cyl(x, y, -v, 0.851, 0.851, 0.101, zinc, 12)
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * i) / 4
    k.box(x + 0.813 * Math.cos(a), h - 0.373, -v + 0.813 * Math.sin(a), 0.08, 0.751, 0.08, zinc)
  }
}

function barn(k: Kit, span: Span) {
  const [l, r, f, b, h, top, at = (f + b) / 2] = span
  const isNear = span === near,
    high = isNear || span === far
  const mid = Math.min(span === far ? 4.79 : 4.07, h - 0.44)
  const shed = pens.includes(span)
  const board = shed ? '#85857f' : plank
  // Front and rear walls. Plain metal doors on concealed elevations are estimates.
  const face = (a: number, c: number, openings: Opening[], detail = false, gable = false) => {
    wall(k, [a, c, -0.94, mid], shed ? 'paintedStock:#a29e90' : brick, openings)
    cladding(k, [a, c], [mid, h], 0, 'plank:' + board, [], 0, detail)
    if (!gable) k.box((a + c) / 2, h - 0.039, 0.053, c - a, 0.138, 0.159, charcoal)
  }
  const width = r - l
  const fronts =
    span === pens[0]
      ? [3.1, 11.26, 19.7, 29.3].map((x) => utilityDoor(x, 3.28))
      : span === returns[3]
        ? [utilityDoor(3.51), utilityDoor(16.07, 2.71), utilityDoor(34.13)]
        : span === hall[2] || span === store[0]
          ? [utilityDoor(l + 1.58), windowBand(r - 3.12, 3.21, 5)]
          : []
  k.at(0, 0, -f, 0, () => face(l, r, fronts))
  k.at(0, 0, -b, Math.PI, () => {
    face(-r, -l, [], high)
    if (!isNear) return
    // Louvre, light and corner flashing at the head of the timber screen.
    k.box(23.96, 4.86, 0.039, 1.76, 1.451, 0.071, zinc)
    flat(k, 23.15, 24.77, 4.18, 5.53, 0.086, '#262a2b')
    for (let i = 0; i < 14; i++) flat(k, 23.15, 24.77, 4.19 + i * 0.094, 4.224 + i * 0.094, 0.102, zinc)
    k.box(25.22, 3.43, 0.052, 0.263, 0.412, 0.144, charcoal)
    k.box(25.22, 3.43, 0.12, 0.187, 0.314, 0.054, '#d7d8cc')
    k.box(-l, 3.89, 0, 0.146, 7.86, 0.131, zinc)
  })
  for (const s of [-1, 1]) {
    const a = s < 0 ? -b : f,
      c = s < 0 ? -f : b
    const end = s < 0 ? l : r,
      peak = at * s
    k.at(end, 0, 0, (s * Math.PI) / 2, () => {
      const detail = isNear && s < 0
      face(a, c, detail ? [windowBand(-32.75, 2.32, 4), windowBand(-27.56, 5.91, 7)] : [], detail, true)
      k.tri([a, h, 0], [c, h, 0], [peak, top, 0], board)
      if (detail) {
        const step = (c - a) / Math.round((c - a) / 0.2)
        for (let x = a + step; x < c - 0.1; x += step) {
          const y = (x < peak ? (x - a) / (peak - a) : (c - x) / (c - peak)) * (top - h)
          flat(k, x - 0.01, x + 0.01, h, h + y, 0.012, '#373838')
        }
        endLight(k, -31.2)
      }
      k.rod(a, h, 0.025, peak, top, 0.025, 0.079, zinc, 6)
      k.rod(peak, top, 0.025, c, h, 0.025, 0.079, zinc, 6)
    })
  }
  const slope = (a: number, y: number, c: number, v: number) =>
    sheet(
      k,
      [
        [l, y, -a],
        [r, y, -a],
        [r, v, -c],
        [l, v, -c],
      ],
      sheetMetal
    )
  slope(f, h, at, top)
  slope(at, top, b, h)
  k.box((l + r) / 2, top, -at, width + 0.101, 0.076, 0.171, zinc)
  if (isNear) outlet(k, -24.22, 29.56, 10.77)
  if (span === far) outlet(k, -3.62, 29.96, 11.03)
}

function sheds(k: Kit, parts: Span[], y = 0) {
  const west = parts === pens
  const [x, z] = west ? pensOrigin : origin
  k.at(x, y, z, west ? pensYaw : yaw, () => parts.forEach((span) => barn(k, span)))
}

export default {
  homes: {
    w155194945(k) {
      sheds(k, hall)
    },
    w155194978(k) {
      sheds(k, returns)
    },
    w155194979(k) {
      sheds(k, store)
    },
    w155194951(k) {
      sheds(k, pens)
    },
  },
  *paint(k) {
    pave(
      k,
      [yard(-31.02, 20.24), yard(-25.5, 20.24), yard(-25.5, 45.12), yard(-31.02, 45.12)],
      0.016,
      'concrete:#978f82'
    )
    const gate = [yard(-25.81, 39.68), yard(-25.81, 43.1)]
    along(k, [screen[0], yard(-25.81, 37.62), ...gate, screen[1]], 2.2, (w, _, last) => {
      const post = (x: number) => k.box(x, 1.17, 0, 0.139, 2.55, 0.167, '#60584f')
      post(-w / 2)
      if (last) post(w / 2)
      for (let i = 0; i < 12; i++)
        k.box(0, 0.124 + i * 0.202, 0, w - 0.102, 0.194, 0.066, i % 3 === 1 ? '#373235' : '#473f3d')
    })
    // Paired leaves have galvanised strap hinges and a raised lintel.
    along(k, gate, 4, (w) => {
      k.box(0, 2.94, 0, w, 0.087, 0.157, zinc)
      for (const sign of [-1, 1]) {
        k.box((sign * w) / 2, 1.47, -0.085, 0.097, 2.94, 0.055, zinc)
        for (const y of [0.87, 1.75]) {
          k.box(sign * (w / 2 - 0.51), y, -0.061, 1.02, 0.088, 0.054, zinc)
          k.box((sign * w) / 2, y, -0.125, 0.166, 0.156, 0.073, zinc)
        }
      }
    })
    yield
    for (const v of [29.42, 30.66, 31.93, 33.16, 34.49, 35.67]) {
      const corner = v > 34
      shrub(k, ...yard(-26.79, v), corner ? 1.96 : 1.73, corner ? '#8e8d40' : '#697e3a')
    }
  },
} satisfies Place
