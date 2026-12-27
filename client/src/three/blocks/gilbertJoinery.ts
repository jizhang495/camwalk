import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { along } from './gilbertRoofs'

// The photos in each record are neighbourhood comparisons. The 2018
// Savills account of the opposite corner at Gurney Way also describes
// panelled doors and large rear glazing below a converted loft.
// https://assets.savills.com/properties/GBCARSCAS180155/CAS180155_CAS18001615.PDF
const frame = '#e9e6dc',
  gutter = 'metal:#403e3c',
  sill = 'stone:#cbc3b3'
type Opening = [
  x: number,
  width: number,
  kind?: number | 'bay' | 'glazed' | 'garage' | 'entry' | 'porch',
  step?: number,
  paint?: string,
]
type Fabric = { wall: string; upper: string; roof: string; eaves: number }

// The masonry ends at each jamb. Glazing sits behind the outside arris,
// except on the shallow bay fronts. The ground-level projection is limited
// to the existing collision line plus 24 cm.
function casement(k: Kit, w: number, h: number, lights: number, glass: string, silled = true) {
  const paint = frame
  k.box(0, h / 2, -0.138, w + 0.016, h + 0.012, 0.093, paint)
  k.box(0, h / 2, -0.088, w - 0.114, h - 0.13, 0.026, glass)
  for (let i = 1; i < lights; i++)
    k.box((w - 0.07) * (i / lights - 0.5), h / 2, -0.055, 0.06, h - 0.117, 0.056, paint)
  if (h > 1.09) k.box(0, h - 0.38, -0.05, w - 0.08, 0.055, 0.061, paint)
  if (silled) k.box(0, -0.043, -0.012, w + 0.144, 0.091, 0.235, sill)
}

function bay(k: Kit, w: number, h: number, facings: string, glass: string) {
  // Narrow glazed returns, with solid spandrels and a projecting head.
  k.box(0, h / 2, 0.004, w + 0.034, h + 0.026, 0.26, frame)
  k.at(0, 0, 0.255, 0, () => casement(k, w - 0.48, h, 3, glass, false))
  for (const s of [-1, 1]) {
    k.at(s * (w / 2 - 0.115), 0, 0.229, s * 0.27, () => {
      k.box(0, h / 2, -0.073, 0.166, h - 0.136, 0.024, glass)
      k.box(0, h - 0.38, -0.046, 0.178, 0.054, 0.048, frame)
    })
  }
  k.box(0, -0.37, 0.077, w + 0.086, 0.72, 0.196, facings)
  k.box(0, -0.059, 0.073, w + 0.177, 0.112, 0.312, sill)
  k.box(0, h + 0.066, 0.115, w + 0.184, 0.136, 0.274, frame)
}

function entry(k: Kit, w: number, h: number, paint: string, porch: boolean) {
  const leaf = 0.95
  k.box(0, h / 2, -0.192, w + 0.026, h + 0.011, 0.056, frame)
  k.box(0, 1.047, -0.123, leaf, 2.1, 0.082, paint)
  k.box(0, 1.558, -0.071, leaf - 0.26, 0.71, 0.034, 'glass:#52646a')
  k.box(0, 1.558, -0.042, 0.037, 0.74, 0.038, paint)
  k.box(0, 1.72, -0.036, leaf - 0.232, 0.04, 0.035, paint)
  for (const s of [-1, 1]) {
    k.box(0.212 * s, 0.56, -0.068, 0.335, 0.755, 0.049, paint)
    k.box((s * (w + leaf)) / 4, 1.175, -0.151, (w - leaf) / 2 - 0.09, 1.735, 0.041, 'glass:#52636a')
    k.box((s * (w + leaf)) / 4, 1.72, -0.106, (w - leaf) / 2 - 0.074, 0.048, 0.056, frame)
  }
  k.box(0, 1.064, -0.046, 0.291, 0.071, 0.058, 'metal:#bc9b66')
  k.box(0.354, 1.019, -0.02, 0.056, 0.155, 0.091, 'metal:#ceae77')
  k.box(0, h - 0.157, -0.132, w - 0.116, 0.198, 0.087, 'glass:#495967')
  if (porch) {
    k.box(0, h + 0.095, 0.211, w + 0.46, 0.182, 0.708, frame)
    k.box(0, h + 0.227, 0.234, w + 0.57, 0.109, 0.784, 'slate:#825e4a', 0.085)
    for (const s of [-1, 1]) k.box(s * (w / 2 + 0.121), h - 0.135, 0.157, 0.098, 0.533, 0.093, frame, 0.69)
  } else k.box(0, h + 0.086, 0.01, w + 0.293, 0.177, 0.224, sill)
}

export function gilbertWalls(k: Kit, { wall, upper, roof, eaves }: Fabric) {
  // Centres are measured from the wall midpoint, positive right as seen
  // from outdoors. Each storey can have a different pattern of openings.
  return function face(
    a: Vec2,
    b: Vec2,
    lower: Opening[] = [],
    first: Opening[] = [],
    h = eaves,
    pipe?: number
  ) {
    along(k, a, b, (w) => {
      const box = (x0: number, x1: number, y0: number, y1: number, tint: string) => {
        if (x1 - x0 > 0.001 && y1 - y0 > 0.001)
          k.box((x0 + x1) / 2, (y0 + y1) / 2, -0.127, x1 - x0, y1 - y0, 0.254, tint)
      }
      function floor(openings: Opening[], low: number, top: number, finish: string) {
        let from = -w / 2
        const upstairs = low > 0
        for (const [x, width, kind, step = 0.07, paint = '#314859'] of openings) {
          const door = kind === 'porch' || kind === 'entry',
            garage = kind === 'garage'
          const tall = door || garage || kind === 'glazed'
          const base = tall ? step : upstairs ? top - 2.062 : width < 1 ? 1.286 : kind === 'bay' ? 0.69 : 0.818
          const head = upstairs
            ? top - 0.597
            : door
              ? step + 2.407
              : garage
                ? step + 2.114
                : kind === 'bay'
                  ? 2.531
                  : 2.347
          const l = x - width / 2,
            r = x + width / 2
          box(from, l, low, top, finish)
          box(l, r, low, base, finish)
          box(l, r, head, top, finish)
          from = r
          const shade = upstairs ? 'glass:#536475' : x < 0 ? 'glass:#3e4951' : 'glass:#354450'
          k.at(x, base, 0, 0, () => {
            const height = head - base
            if (door) entry(k, width, height, paint, kind === 'porch')
            else if (garage) {
              k.box(0, height / 2, -0.097, width + 0.036, height + 0.024, 0.146, paint)
              for (const v of [0.25, 0.5, 0.75]) k.box(0, v * height, -0.013, width, 0.031, 0.03, '#41433f')
              k.box(0, 0.91, 0.016, 0.28, 0.065, 0.071, gutter)
            } else if (kind === 'bay') bay(k, width, height, upstairs ? roof : wall, shade)
            else casement(k, width, height, typeof kind === 'number' ? kind : Math.ceil(width / 0.82), shade)
            if (tall) k.box(0, -0.16, 0.031, width + 0.114, 0.316, 0.313, sill)
          })
        }
        box(from, w / 2, low, top, finish)
      }
      if (h > 4) {
        floor(lower, -0.34, 2.975, wall)
        floor(first, 2.975, h, upper)
      } else floor(lower, -0.34, h, wall)
      k.box(0, h - 0.106, 0.033, w + 0.028, 0.173, 0.236, frame)
      k.box(0, h - 0.062, 0.148, w + 0.062, 0.115, 0.117, gutter)
      if (pipe !== undefined) k.cyl(pipe, (h - 0.23) / 2, 0.089, 0.052, 0.052, h + 0.066, gutter, 7)
    })
  }
}

export function rearDormer(k: Kit, a: Vec2, b: Vec2, x: number, w: number, inset: number, top: number) {
  along(k, a, b, () =>
    k.at(x, top, -inset, 0, () => {
      k.box(0, -1.17, -1.31, w, 2.34, 2.62, 'slate:#75645a')
      k.box(0, -0.027, -1.289, w + 0.222, 0.114, 2.851, gutter)
      k.at(0, -1.402, 0.158, 0, () => casement(k, w - 0.64, 1.132, Math.ceil(w / 1.05), 'glass:#64727d'))
    })
  )
}
