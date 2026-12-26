import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import {
  boards,
  buff,
  cedar,
  copper,
  deck,
  entrance,
  frame,
  garage,
  guard,
  oak,
  opening,
  oriel,
  sliders,
  trim,
  weathered,
  windowBay,
} from './accordiaParts'
import { downpipe, fronted, pierced, roof, type Opening } from './ironworksParts'
import { threshold, walls } from './placeParts'

// ACRA, Accordia Design Guide (16 March 2020), sheets FCB14 and MLA04–07.
// https://www.greatercambridgeplanning.org/media/30wjtk0q/accordia-design-guide.pdf
// https://www.cambridge2000.com/modern/html/building/128.html
// https://www.cambridge2000.com/modern/html/building/129.html
// Map corners and side streets at b4224293, heights from the EA 2022 composite.
// The schedule gives ranges of addresses. Their allocation within the longer
// outlines, eaves where no fit survives, bays, roof breaks and returns are
// estimates. These buildings have no public entrance.

type Painter = (k: Kit, site: Feature) => void

// Two short runs of the same FCB14 house. The garage and entrance swap
// sides around the bend from the odd numbers on Gilpin Place to Gilpin Road.
function mews(front: number, hand: number, ridge: number, bay: boolean): Painter {
  return (k, site) => {
    const h = ridge - 0.91
    walls(k, site, h, (face, base, i) => {
      const { w } = face
      const cuts: Opening[] = []
      if (i === front) {
        const door = hand * w * 0.303,
          car = -hand * w * 0.173
        const step = (x: number) => threshold(k, site, face, x) + 0.02
        cuts.push(
          entrance(door, step(door), 1.27, frame, hand),
          garage(car, step(car), w * 0.55, bay ? weathered : oak)
        )
        if (bay) oriel(k, car, 2.85, w * 0.53, 2.36, copper, 0.52, 3)
        else cuts.push(windowBay(car, 3.14, w * 0.47, 1.91, 2, hand === 1 ? 0.39 : 0))
        cuts.push(windowBay(door, 3.37, 0.89, 1.68, 1))
        downpipe(k, hand * (w / 2 - 0.09), base, h - 0.15, copper)
      } else if (i === (front + 2) % 4) {
        cuts.push(
          windowBay(0, 0.07, 0.76 * w, 2.31, 3),
          windowBay(0.2 * w, 3.22, 0.4 * w, 1.92),
          windowBay(-0.25 * w, 3.33, w * 0.24, 1.81, 1)
        )
      } else {
        cuts.push(windowBay(0.22 * w, 1.43, 1.26, 0.78, 1), windowBay(-0.17 * w, 3.65, 0.82, 1.29, 1))
        trim(k, w, h)
      }
      pierced(k, [-w / 2, w / 2], [base, h], buff, cuts)
    })
    // Low copper pitch follows the two short end walls, including the
    // slight taper of the endmost house.
    fronted(k, site, front, (_, d, at) => {
      roof(
        k,
        at,
        [
          [0, 0, h],
          [1, 0, h],
          [0.55, 0, ridge],
        ],
        buff
      )
      roof(
        k,
        at,
        [
          [1, d, h],
          [0, d, h],
          [0.55, d, ridge],
        ],
        buff
      )
      roof(
        k,
        at,
        [
          [0, 0, h],
          [0.55, 0, ridge],
          [0.55, d, ridge],
          [0, d, h],
        ],
        copper
      )
      roof(
        k,
        at,
        [
          [0.55, 0, ridge],
          [1, 0, h],
          [1, d, h],
          [0.55, d, ridge],
        ],
        copper
      )
    })
  }
}

// MLA04. Full height window bays face the public walks. Set the top floor
// back from both sides, with a cedar lining behind each terrace. The long
// row fronts Aberdeen Avenue, with a continuous party wall on Gilpin Road.
function townhouses(front: number, count: number, h: number, high: number, party?: number): Painter {
  return (k, site) => {
    const rise = h / 3
    walls(k, site, h, (face, base, i) => {
      const { w } = face,
        cuts: Opening[] = []
      if (i === front || i === (front + 2) % 4) {
        const side = i === front ? 1 : -1
        const span = w / count
        for (let j = 0; j < count; j++) {
          const x = span * (j + 0.5 - count / 2)
          const u = x - side * span * 0.265,
            v = x + side * span * 0.17
          if (i === front) {
            cuts.push(
              entrance(u, threshold(k, site, face, u) + 0.035, 1.57, frame, -1),
              windowBay(v, 0.26, span * 0.47, rise - 0.65, 2)
            )
            oriel(k, v, rise + 0.08, span * 0.54, rise - 0.27, frame, 0.62, 3)
            cuts.push(windowBay(u, rise + 0.36, 1.18, rise - 0.75, 1))
            k.box(u, 2.56, 0.24, 1.82, 0.115, 0.62, copper)
          } else {
            cuts.push(
              windowBay(x, 0.055, span - 0.95, 2.31, 4),
              windowBay(v, rise + 0.19, 0.49 * span, rise - 0.59, 2),
              windowBay(u, rise + 0.86, 1.31, rise - 1.27, 1)
            )
          }
          cuts.push(
            windowBay(v, 2 * rise + 0.28, 0.48 * span, rise - 0.67, 2, j % 3 === 1 ? 0.47 : 0),
            windowBay(u, 2 * rise + 0.72, 1.14, rise - 1.11, 1)
          )
          guard(k, x, h, -0.08, span - 0.19)
          downpipe(k, x - span / 2 + 0.13, base, h - 0.2, copper)
        }
      } else if (i !== party) {
        cuts.push(
          windowBay(0.16 * w, 1.21, 1.1, 0.99, 1),
          windowBay(-0.23 * w, rise + 0.42, 1.38, 1.86),
          windowBay(0.16 * w, 2 * rise + 0.4, 1.21, 1.92, 1)
        )
        guard(k, 0, h, -0.1, w - 0.13)
      }
      pierced(k, [-w / 2, w / 2], [base, h], buff, cuts)
      trim(k, w, h)
    })
    deck(k, site.points, h - 0.016)
    fronted(k, site, front, (width, d) => {
      const span = width / count,
        cap = high - h,
        deep = d * 0.61
      k.box(0, h + cap / 2 - 0.04, -d / 2, width - 0.13, cap + 0.08, deep, cedar)
      k.box(0, high, -d / 2, width, 0.13, deep + 0.25, copper)
      for (let j = 0; j < count; j++) {
        const x = (j + 0.5 - count / 2) * span
        for (const side of [-1, 1]) {
          k.at(x, h + 0.08, -d / 2 + (side * deep) / 2, side === 1 ? 0 : Math.PI, () => {
            sliders(3)(k, span * 0.64, cap - 0.35, 0.08)
            boards(k, span * 0.403, cap / 2 - 0.11, 0.014, span * 0.138, cap - 0.24, j % 2 ? weathered : oak)
          })
        }
        if (j) k.box(x - span / 2, h + 0.77, -d / 2, 0.11, 1.61, d - 0.38, weathered)
      }
    })
  }
}

// MLA06. A narrower two-storey run parallel to the triangular green.
// Cedar-clad porches sit below their own low copper canopies.
function green(k: Kit, site: Feature) {
  const h = 5.72
  walls(k, site, h, (face, base, i) => {
    const { w } = face,
      cuts: Opening[] = []
    if (i === 0 || i === 2) {
      const n = 13,
        span = w / n
      for (let j = 0; j < n; j++) {
        const x = (j + 0.5 - n / 2) * span
        if (i === 2) {
          const u = x - span * 0.219
          cuts.push(
            entrance(u, threshold(k, site, face, u) + 0.026, 1.27, frame),
            windowBay(x + 0.24 * span, 0.63, span * 0.35, 1.68)
          )
          boards(k, x - span * 0.411, 1.18, 0.034, span * 0.093, 2.48, j % 3 === 0 ? weathered : cedar)
          k.box(u, 2.51, 0.36, span * 0.49, 0.12, 0.95, copper)
          downpipe(k, x + span * 0.46, base, h - 0.16, copper)
        } else cuts.push(windowBay(x, 0.11, span - 0.97, 2.28, 3))
        cuts.push(
          windowBay(x - 0.15 * span, 3.27, span * 0.48, 1.91, 2, j % 4 === 2 ? 0.29 : 0),
          windowBay(x + 0.26 * span, 3.45, 0.92, 1.73, 1)
        )
      }
    } else cuts.push(windowBay(0, 3.61, 1.25, 1.29))
    pierced(k, [-w / 2, w / 2], [base, h], buff, cuts)
    trim(k, w, h)
  })
  fronted(k, site, 2, (_, d, at) => {
    roof(
      k,
      at,
      [
        [0, 0, h],
        [1, 0, h],
        [1, d * 0.58, 7],
        [0, d * 0.58, 7],
      ],
      copper
    )
    roof(
      k,
      at,
      [
        [0, d * 0.58, 7],
        [1, d * 0.58, 7],
        [1, d, h],
        [0, d, h],
      ],
      copper
    )
    roof(
      k,
      at,
      [
        [0, d, h],
        [0, 0, h],
        [0, d * 0.58, 7],
      ],
      buff
    )
    roof(
      k,
      at,
      [
        [1, 0, h],
        [1, d, h],
        [1, d * 0.58, 7],
      ],
      buff
    )
  })
}

export const gilpinHouses = {
  // FCB14, north to south, then west to east. Where no EA range survives
  // use that of the row beside it. The small corner at the junction has
  // no fit, so its form follows the shorter end houses on Wilkinson Place.
  w161795079: mews(1, 1, 6.58, true),
  w161795078: mews(1, -1, 6.61, false),
  w161795077: mews(1, 1, 6.62, false),
  w161795076: mews(1, -1, 6.54, true),
  w161793082: mews(1, 1, 6.59, false),
  w161793061: mews(1, -1, 6.57, true),
  w161793071: mews(0, -1, 6.44, true),
  w161793065: mews(0, 1, 6.51, false),
  w161793077: mews(0, -1, 6.3, false),
  w161793066: mews(0, 1, 6.47, true),
  w161793073: mews(3, -1, 6.37, false),
  w161793063: townhouses(2, 5, 8.53, 11.29),
  w161793088: townhouses(2, 3, 8.81, 11.98),
  w161795073: townhouses(3, 4, 8.46, 11.16),
  w161793081: townhouses(3, 4, 8.46, 11.16),
  w161793084: townhouses(1, 13, 8.4, 11.2, 0),
  w161793086: green,
}
