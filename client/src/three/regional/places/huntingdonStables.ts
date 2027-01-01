import type { Vec2 } from '../../../geo'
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

// A field-side view on sheet 27 resolves the second range as open steel
// framing. The six bays, light downpipe and bales are visible in front
// of the partly enclosed shed shown from across the apron on sheet 22.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=115
const steel = 'metal:#2f3736'
function openBarn(k: Kit, [l, r, f, b, h, top]: Span) {
  const peak = (f + b) / 2
  const centre = (l + r) / 2
  const width = r - l
  for (const v of [f, b]) {
    const a = Math.min(peak, v),
      c = Math.max(peak, v)
    const lo = v < peak ? h : top,
      hi = v < peak ? top : h
    // Turn the corrugated sheet over to show the underside between
    // the steel purlins. Keep the same rib direction along both faces.
    sheet(
      k,
      [
        [l - 0.11, lo, -a],
        [r + 0.11, lo, -a],
        [r + 0.11, hi, -c],
        [l - 0.11, hi, -c],
      ],
      'ribbedMetal:#878a81'
    )
    sheet(
      k,
      [
        [l - 0.11, hi - 0.073, -c],
        [r + 0.11, hi - 0.073, -c],
        [r + 0.11, lo - 0.073, -a],
        [l - 0.11, lo - 0.073, -a],
      ],
      'ribbedMetal:#53595a'
    )
    k.box(centre, h - 0.089, -v, width + 0.221, 0.184, 0.13, steel)
    for (const t of [1 / 3, 2 / 3])
      k.box(centre, h + (top - h) * t - 0.111, -v + t * (v - peak), width, 0.108, 0.073, steel)
    const d = peak - v
    for (let i = 0; i <= 6; i++) {
      const x = l + 0.073 + (i * (width - 0.146)) / 6
      k.box(x, (h - 0.59) / 2, -v, 0.133, h + 0.59, 0.125, steel)
      const slope = Math.atan((top - h) / d)
      k.box(x, (top + h) / 2 - 0.16, -(v + peak) / 2, 0.146, 0.196, Math.hypot(d, top - h), steel, slope)
      k.rod(x, h - 0.836, -v, x, h - 0.024, -v - 0.229 * d, 0.041, steel, 5)
    }
  }
  k.box(centre, top, -peak, width + 0.233, 0.091, 0.153, zinc)
  const white = 'metal:#ced4cb'
  k.cyl(r - 0.223, h / 2 - 0.14, -b - 0.139, 0.066, 0.066, h + 0.111, white, 8)
  k.rod(r - 0.223, h - 0.184, -b - 0.139, r - 0.223, h - 0.052, -b + 0.02, 0.068, white, 8)
  for (let j = 0; j < 5; j++) k.cyl(r - 0.223, 0.381 + j * 1.23, -b - 0.139, 0.073, 0.073, 0.061, white, 8)
  hay(k)
}

// Estimate four courses. Draw individual faces where the stack steps
// back, including the twine on the exposed ends. Omit buried courses.
function hay(k: Kit) {
  const straw = ['thatch:#957746', 'thatch:#9e8958', 'thatch:#816c47', 'thatch:#b09a6c']
  k.box(14, 0.431, -16.923, 14.93, 1.344, 4.31, '#685838')
  for (let j = 0; j < 4; j++) {
    const count = 8 - Math.max(0, j - 1)
    const y = 0.729 * j - (j ? 0.157 : 0.398)
    for (let i = 0; i < count; i++) {
      const l = 6.03 + i * 2.046 + j * 0.451,
        r = l + 2.032
      const v = 19.616 - 0.124 * j + 0.095 * Math.sin(i * 2.4 + j)
      const h = 0.729 * j + 0.603 + 0.043 * Math.sin(5 * i - j)
      const tint = straw[(3 * i + j) % 4]
      sheet(
        k,
        [
          [r, y, -v],
          [l, y, -v],
          [l, h, -v],
          [r, h, -v],
        ],
        tint
      )
      for (const x of [r - 0.33, l + 0.33])
        sheet(
          k,
          [
            [x, y, -v - 0.017],
            [x - 0.023, y, -v - 0.017],
            [x - 0.023, h, -v - 0.017],
            [x, h, -v - 0.017],
          ],
          '#716047'
        )
      sheet(
        k,
        [
          [l, h, -14.69],
          [r, h, -14.69],
          [r, h, -v],
          [l, h, -v],
        ],
        tint
      )
      sheet(
        k,
        [
          [l, y, -14.69],
          [r, y, -14.69],
          [r, h, -14.69],
          [l, h, -14.69],
        ],
        tint
      )
      for (const x of [l, r]) {
        const w = x === l ? 14.69 : v
        const pieces = (x === l && i === 0) || (x === r && i === count - 1) ? 4 : 1
        for (let n = 0; n < pieces; n++) {
          const a = w + ((14.69 + v - 2 * w) * n) / pieces,
            b = w + ((14.69 + v - 2 * w) * (n + 0.996)) / pieces
          sheet(
            k,
            [
              [x, y, -b],
              [x, y, -a],
              [x, h, -a],
              [x, h, -b],
            ],
            straw[(i + n + j) % 4]
          )
        }
      }
    }
  }
}

// The modern stables behind the open barn are only partly visible.
// Follow the step in the 1 m height survey, the pale panels and the
// low roof strip on the yard side. Door spacing is an estimate.
function stables(k: Kit, l: number, r: number, high = false) {
  const eave = high ? 4.69 : 3.91,
    top = high ? 5.66 : 4.92
  const sill = high ? 4.64 : 4.29
  const side = high ? 3.57 : 3.39
  const pale = 'ribbedMetal:#b6b7aa'
  const w = r - l
  k.at(0, 0, -1.64, 0, () => wall(k, [l, r, -0.54, eave], pale))
  k.at(0, 0, -14.33, Math.PI, () => {
    wall(k, [-r, -l, -0.54, side], pale)
    const n = Math.round(w / 4.28)
    for (let i = 0; i < n; i++) {
      const x = -r + ((i + 0.5) * w) / n
      flat(k, x - 1.46, x + 1.46, 0.077, 2.674, 0.041, 'metal:#696e69')
      k.box(x, 2.644, 0.069, 3.02, 0.096, 0.118, zinc)
      k.box(x, 1.362, 0.056, 0.054, 2.628, 0.046, steel)
    }
  })
  for (const s of [-1, 1])
    k.at(s < 0 ? l : r, 0, 0, (s * Math.PI) / 2, () => {
      if (!high && (s < 0 ? l > -61 : r < -3)) return
      const face: Vec2[] = [
        [1.64, -0.54],
        [14.33, -0.54],
        [14.33, side],
        [11.39, 3.73],
        [11.39, sill],
        [8.07, top],
        [1.64, eave],
      ]
      wall(k, s < 0 ? face.reverse().map(([x, y]): Vec2 => [-x, y]) : face, pale)
    })
  for (const [a, y, b, t] of [
    [1.64, eave, 8.07, top],
    [8.07, top, 11.39, sill],
    [11.39, 3.73, 14.33, side],
  ])
    sheet(
      k,
      [
        [l, y, -a],
        [r, y, -a],
        [r, t, -b],
        [l, t, -b],
      ],
      'ribbedMetal:#9a9d92'
    )
  k.box((l + r) / 2, (sill + 3.73) / 2, -11.39, w, sill - 3.73, 0.076, 'glass:#35444b')
  k.box((l + r) / 2, side, -14.33, w, 0.113, 0.237, steel)
}

function barn(k: Kit, span: Span) {
  if (span === pens[1]) return openBarn(k, span)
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
    w155194950(k) {
      k.at(pensOrigin[0], 0, pensOrigin[1], pensYaw, () => {
        stables(k, -61.07, -34.58)
        stables(k, -34.58, -26.76, true)
        stables(k, -26.76, -2.86)
      })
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
