import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { opening, windowBay, garage, sliders } from '../accordiaParts'
import { door, pierced, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { pave, sheet, shrub, threshold, walls, type P3 } from '../placeParts'
import { hip } from '../shaftesburyVillas'

// South Newnham Neighbourhood Plan, street appraisal B, 2025, pp.4–5.
// https://www.cambridge.gov.uk/media/cugnpuhr/south-newnham-neighbourhood-plan-street-appraisal-area-b.pdf
// The triangular windows, warm brick, curved translucent roofs with red frames
// and shrub borders are particular to this late-1980s cul-de-sac. Four runs
// of three town houses are legible on the southern spur. The map does not
// separate every house or carport. Door handing, glazing and garden edges
// are estimates. EA 2022 except w161894719, w161894721 and w161896074.

const brick = 'brick:#dd936e',
  tile = 'slate:#9e6350',
  red = 'metal:#a04538',
  white = 'matte:#ecebe1',
  reveal = 'matte:#644e44'

// Two glazed faces meeting in a point above a narrow metal sill.
function prow(k: Kit, x: number, y: number, w: number, h: number) {
  const half = w / 2,
    reach = 0.73,
    side = Math.hypot(half, reach)
  for (const sign of [-1, 1]) {
    k.at(x + (sign * half) / 2, y, reach / 2, sign * Math.atan2(reach, half), () => {
      panel(k, 0, h / 2, 0, side, h, 'glass:#4a5960')
      for (const j of [-1, 0, 1]) k.box((j * (side - 0.045)) / 2, h / 2, 0.017, 0.046, h, 0.077, white)
      k.box(0, h * 0.72, 0.026, side, 0.044, 0.055, white)
      for (const t of [0, h]) k.box(0, t, 0.035, side + 0.05, 0.11, 0.135, red)
    })
  }
  for (const t of [y, y + h]) k.tri([x - half, t, 0], [x + half, t, 0], [x, t, reach], red)
}

// On the tighter approach only a short hood fits against the garage. Rib
// ends are supported off its jambs so the drive and the cycle route stay clear.
function barrel(k: Kit, x: number, out: number) {
  const point = (step: number, z: number): P3 => {
    const a = (step * Math.PI) / 10
    return [x + 1.465 * Math.cos(a), 2.42 + 0.55 * Math.sin(a), z]
  }
  for (let i = 0; i < 10; i++) {
    sheet(k, [point(i, 0), point(i + 1, 0), point(i + 1, out), point(i, out)], 'plateGlass:#b7c1bf')
    for (const d of [out / 2, out]) k.rod(...point(i, d), ...point(i + 1, d), 0.036, red, 4)
  }
  for (const s of [-1, 1]) {
    const u = x + s * 1.46
    k.box(u, 2.409, out / 2, 0.085, 0.116, out + 0.08, red)
    k.rod(u, 1.7, 0.065, u, 2.385, out * 0.64, 0.043, red, 4)
  }
}

function dwelling(front: 0 | 2, eaves: number, ridge: number, hands: string, leaf: string, reach: number) {
  return (k: Kit, site: Feature) => {
    const count = hands.length,
      tall = count === 3
    const p = site.points
    hip(
      k,
      [p[front], p[front + 1], p[(front + 2) % 4], p[(front + 3) % 4]],
      eaves,
      ridge,
      tile,
      tall ? 0 : 0.29,
      tall ? 0 : 0.29,
      brick
    )
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face,
        bay = w / count,
        cuts: Opening[] = []
      if (i === front) {
        for (let j = 0; j < count; j++) {
          const x = bay * (j + (1 - count) / 2),
            s = hands[j] === 'L' ? 1 : -1
          const entry = x - s * (bay / 2 - 0.94),
            car = x + s * (bay / 2 - 1.89)
          const bottom = threshold(k, site, face, entry) + 0.038
          cuts.push(opening(entry, bottom, 1.21, 2.26 - bottom, door(leaf, white), 0.42, reveal))
          k.box(entry, 2.38, 0.334, 1.79, 0.132, 0.81, red)
          k.box(entry - 0.69 * s, 1.53, 0.067, 0.12, 0.24, 0.132, 'metal:#b0aaa0')
          cuts.push(garage(car, threshold(k, site, face, car) + 0.012, 2.655, white))
          barrel(k, car, reach)
          const rest = bay - 5.91
          cuts.push(windowBay(x - s * 0.72, 0.93, Math.min(2.27, rest), 1.32, tall ? 1 : 2))
          const y = tall ? 3.25 : Math.max(3.15, eaves - 2.41)
          prow(k, x - s * (bay / 2 - 1.92), y, 2.72, 1.72)
          cuts.push(windowBay(car, y + 0.17, 2.04, 1.53, 3, 0.3))
          if (!tall) cuts.push(windowBay(x, y + 0.63, 0.76, 1.07, 1))
          if (tall) {
            cuts.push(windowBay(car, 6.03, 1.9, 1.39, 2))
            cuts.push(windowBay(x - s * 1.69, 6.03, 2.36, 1.39, 3))
            k.box(x, 5.49, 0.038, bay, 0.155, 0.12, white)
          }
          k.box(x - bay / 2 + 0.1, eaves / 2, 0.075, 0.092, eaves, 0.091, red)
        }
      } else if (i % 2 === 0) {
        for (let j = 0; j < count; j++) {
          const x = bay * (j + (1 - count) / 2)
          cuts.push(opening(x - bay * 0.17, 0.11, 3.12, 2.12, sliders(3), 0.15, white))
          cuts.push(windowBay(x + bay * 0.273, 0.83, 1.77, 1.4, 2))
          for (const s of [-1, 1]) {
            cuts.push(windowBay(x + (s * bay) / 4, 3.37, 2.05, 1.43, 3))
            if (tall) cuts.push(windowBay(x + (s * bay) / 4, 6.03, 1.7, 1.39, 2))
          }
        }
      } else {
        const s = i === 1 ? 1 : -1
        cuts.push(windowBay(w * s * 0.22, 1.25, 1.18, 1.05, 1))
        cuts.push(windowBay(-w * s * 0.16, 3.45, 1.21, 1.45, 2))
        if (tall) cuts.push(windowBay(-w * s * 0.16, 6.09, 0.88, 1.29, 1))
      }
      pierced(k, [-w / 2, w / 2], [base, eaves], brick, cuts)
      if (i % 2 === 0) {
        k.box(0, eaves - 0.09, 0.095, w + 0.04, 0.18, 0.21, white)
        k.box(0, eaves, 0.193, w + 0.06, 0.1, 0.12, 'metal:#454245')
      }
    })
  }
}
const green = 'matte:#354f46',
  blue = 'matte:#374960',
  claret = 'matte:#773934'
export default {
  homes: {
    // West arm, east side facing west, then west side facing east.
    w161894717: dwelling(2, 7.3, 8.4, 'L', green, 1.38),
    w161894719: dwelling(2, 5.8, 8, 'R', blue, 1.35),
    w161894718: dwelling(2, 5.6, 7.9, 'L', claret, 1.1),
    w161894721: dwelling(0, 6.1, 8.2, 'R', blue, 0.86),
    w161894720: dwelling(0, 6.8, 8.5, 'L', green, 0.95),
    w161894722: dwelling(0, 6.3, 8.4, 'R', claret, 0.94),
    // North arm and turn past the green.
    w161896074: dwelling(0, 5.9, 8.1, 'L', claret, 0.88),
    w161896062: dwelling(2, 6.1, 8.1, 'R', blue, 2.2),
    w161896081: dwelling(2, 5.7, 8, 'L', green, 2.37),
    w161896080: dwelling(2, 6.7, 8.6, 'R', claret, 2.26),
    // West and east banks of the cycle-through spur.
    w161896065: dwelling(0, 8.3, 9.9, 'RLR', blue, 3.1),
    w161896061: dwelling(0, 8.2, 9.8, 'LRL', green, 3.08),
    w161896071: dwelling(0, 6.5, 8.5, 'L', claret, 2.87),
    w161896067: dwelling(2, 8.1, 9.7, 'LRL', green, 2.08),
    w161896058: dwelling(2, 8.3, 9.9, 'RLR', claret, 1.96),
    w161896057: dwelling(2, 5.9, 8.5, 'R', blue, 2.1),
  },
  *paint(k) {
    // Individual forecourts stop at the existing pavement. The narrower
    // west side of the north arm has no separate strip here.
    for (const [x, z, dx, dz, wide] of [
      [-767.3, 551.6, -0.6, 9.8, -3.7],
      [-765.8, 568, -0.4, 8.6, -2.5],
      [-766.4, 587.8, -0.3, 8.5, -1.54],
      [-773.7, 550.8, -0.5, 9.2, 2.15],
      [-775.6, 565.5, -0.3, 10.1, 1.27],
      [-776.6, 586.5, -0.3, 10.1, 0.82],
      [-723.8, 571.4, -0.6, 8.2, -3.27],
      [-725.1, 591.3, -0.6, 8.15, -4.22],
      [-727.6, 602.8, -0.8, 9.7, -3.23],
      [-748.7, 609.5, -1.2, 22, 7.73],
      [-749.8, 633.3, -1.1, 21.3, 7.74],
      [-749.3, 658, -0.6, 9.5, 5.45],
      [-728.8, 616.7, -1.9, 22.1, -2.75],
      [-730.2, 640.9, -1.7, 21.8, -2.51],
      [-728.9, 665.1, -0.8, 9.1, -4.51],
    ]) {
      pave(
        k,
        [
          [x, z],
          [x + dx, z + dz],
          [x + dx + wide, z + dz],
          [x + wide, z],
        ],
        -0.023,
        'flags:#bcaca0'
      )
      yield
    }
    for (const [x, z, h] of [
      [-768.6, 564.7, 0.88],
      [-767.8, 565.4, 1.12],
      [-777.1, 581.9, 0.95],
      [-777.4, 583.3, 1.31],
      [-724.8, 582.3, 1.08],
      [-725.2, 583.5, 1.26],
      [-729.6, 614.8, 0.87],
      [-732.5, 664.4, 1.05],
      [-747, 608.1, 1.06],
      [-745.5, 608.1, 0.93],
      [-743.9, 608.2, 1.05],
      [-746.6, 632.4, 0.92],
      [-744.9, 632.4, 1.25],
      [-746.9, 656.3, 0.82],
      [-745.6, 656.4, 0.91],
      [-748, 669.3, 1.18],
    ]) {
      shrub(k, x, z, h)
      yield
    }
  },
} satisfies Place
