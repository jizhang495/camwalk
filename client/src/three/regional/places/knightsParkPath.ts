import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { axis, type Section } from '../eddingtonGround'
import { beside } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { strip } from '../ruralParts'
import { offset } from '../yardPlan'
import { farLamp, nearLamp } from './plans/knightsParkPath'

// Ridgeway beside Knights Park Lot 4, looking south-east.
// John Sutton, 29 May 2024, https://www.geograph.org.uk/photo/7784875
// Estimate the width from the foreground edges and centre stripe.
// Omit the contractor's fences, crane and other temporary works.
const half = 2.22
const asphalt = 'asphalt:#c6b9ad'
const grass = 'grass:#8db359'
const level = -0.017

// Use one mitre for both Ridgeway arms at the three-way junction.
// Include an extra point at each end for the standard adjoining ribbons.
const path = [...axis('w501347161').slice(-5), ...axis('w527047168').slice(1, 3)]
const station = beside(path)
function pathPoint(i: number, t: number, r: number): Vec2 {
  const a = station(i, r),
    b = station(i + 1, r)
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
const cut = (i: number) => 1.53 / Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1])

// The short flagged link from Appleton Way ends at the left asphalt
// edge. Follow the bend in that edge, leaving the whole turn flush.
function appleton(k: Kit, s: Section) {
  const street = axis('w693642722')
  const end = beside(street)
  pave(
    k,
    [
      end(street.length - 1, -s.half),
      end(street.length - 1, s.half),
      pathPoint(3, 1 - cut(3), -half),
      station(4, -half),
      pathPoint(4, cut(4), -half),
    ],
    level,
    'flags:#c5bfb3'
  )
}

function ridgeway(k: Kit, f: Feature, original: Section, i: number) {
  const s: Section = {
    ...original,
    point(t, r, y) {
      const [x, z] = pathPoint(i, t, r)
      return [x, y, z]
    },
  }
  const span = (a: number, b: number, w: number, next: number, verge: number, end: number, mouth = false) => {
    strip(k, s, [-w, -next], [w, next], asphalt, level, a, b)
    for (const side of [-1, 1]) {
      if (mouth && side < 0) continue
      const edge: Vec2 = [side * w, side * next]
      const rim: Vec2 = [side * (w + 0.045), side * (next + 0.045)]
      strip(k, s, edge, rim, 'pavement:#b4ac96', [level, -0.038], a, b)
      strip(k, s, rim, [side * verge, side * end], grass, -0.038, a, b)
    }
  }
  const divider = (a: number, b: number, from: number, to: number) =>
    strip(k, s, [from - 0.049, to - 0.049], [from + 0.049, to + 0.049], 'marking:#d6ccaf', -0.006, a, b)

  if (i === 1) {
    span(0, 1, s.half, half, 1.55, 5.9)
    divider(0, 1, 0, 0.08)
  } else if (i === 2) {
    span(0, 1, half, half, 5.9, 6.65)
    divider(0, 1, 0.08, -0.29)
  } else if (i === 3) {
    const stop = 1 - cut(i)
    span(0, stop, half, half, 6.65, 5.4)
    span(stop, 1, half, half, 5.4, 5.4, true)
    divider(0, stop, -0.29, -0.32)
  } else {
    // Return to the normal profile before the private access through
    // the low link between the two ranges of Lot 4.
    const start = cut(i),
      taper = 17 / s.d,
      stop = 27.5 / s.d
    span(0, start, half, half, 5.4, 5.4, true)
    span(start, taper, half, half, 5.4, 4.9)
    span(taper, stop, half, s.half, 4.9, 1.55)
    divider(start, taper, -0.32, -0.32)
    divider(taper, stop, -0.32, 0)
    strip(k, s, -s.half, s.half, roadFinish(f), level, stop)
  }
}

// A short luminaire over the path and a separate dark panel tilted
// towards the meadow. Heights and bracket dimensions are estimates.
function lamp(k: Kit, [x, z]: Vec2, yaw: number) {
  const pole = 'metal:#bdbeb9',
    dark = 'metal:#2a3036'
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, 0.43, 0, 0.067, 0.075, 1.04, pole, 8)
      k.cyl(0, 3.05, 0, 0.045, 0.059, 4.28, pole, 8)
      k.cyl(0, 5.11, 0, 0.06, 0.06, 0.27, dark, 8)
      k.box(-0.31, 5.2, 0, 0.61, 0.074, 0.16, dark)
      k.box(-0.41, 5.153, 0, 0.37, 0.02, 0.12, '#e2dece')
      k.rod(0, 5.09, 0, 0.37, 4.86, 0, 0.024, dark, 6)
      k.box(0.41, 4.86, 0, 0.56, 0.048, 0.38, 'metal:#232936', 0, 0, -0.83)
    })
  )
}

export default {
  ribbon(k, f, i, s) {
    if (f.id === 'w1463200877') return appleton(k, s)
    if (f.id === 'w501347161' && i >= 22) return ridgeway(k, f, s, i - 21)
    if (f.id === 'w527047168' && i === 0) return ridgeway(k, f, s, 4)
    strip(k, s, -s.half, s.half, roadFinish(f, false, i), level)
  },
  *paint(k) {
    lamp(k, nearLamp, -2.61)
    lamp(k, farLamp, -2.71)
    yield

    // The one conspicuous dark tuft at the near lip, then rougher
    // grass farther up the right bank. Keep each root off the asphalt.
    const r = rng(7784875)
    const rush = (i: number, along: number, across: number, h: number, w: number, tint: string) => {
      const [x, z] = offset([path[i], path[i + 1]], along, across)
      const seed = r(10)
      rigid(k, k.ground(x, z), () => {
        if (i !== 2) return clump(k, [x, -0.046, z], h, w, tint, { cards: 6, seed })
        // A broad stool of fine stems, shorter at the edges. A few pale
        // seed heads stand above the leaves in the May photograph.
        for (let n = 0; n < 8; n++) {
          const a = seed + n * 2.39996,
            radius = w * 0.32 * Math.sqrt((n + 0.5) / 8),
            spikes = n === 1 || n === 4,
            height = h * (1 - 0.052 * n + 0.09 * Math.sin(a) + (spikes ? 0.21 : 0))
          clump(
            k,
            [x + radius * Math.cos(a), -0.07, z + radius * Math.sin(a)],
            height,
            w * 0.46,
            spikes ? '#c6b381' : tint,
            { cards: 2, spikes, seed: a, light: 1.18 }
          )
        }
      })
    }
    rush(2, 11.35, 2.84, 0.83, 0.83, '#74804b')
    rush(2, 11.14, 2.69, 0.68, 0.56, '#929058')
    rush(2, 11.58, 2.92, 0.75, 0.58, '#858952')
    yield
    for (const i of [3, 4]) {
      for (let j = 0; j < 22; j++)
        rush(
          i,
          1 + j * 0.72 + r(0.45),
          2.52 + r(1.94),
          0.16 + r(0.23),
          0.28 + r(0.34),
          j % 3 ? '#799346' : '#899646'
        )
      yield
    }
  },
} satisfies Place
