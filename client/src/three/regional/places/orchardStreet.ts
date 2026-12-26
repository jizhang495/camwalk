import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { frame, cottages, beds, kerbs, orchard, pavements, road } from '../orchardPlan'
import { bush } from '../orchardPlants'
import { dashes, giveWay, layPavement, layRoad, noWaiting } from '../laidPavement'
import { edge } from '../laidStreet'
import { bikes as drawBikes, bins as drawBins, bollard as drawBollard, column, stand } from '../parkerFurniture'
import { railings } from '../parkerParts'
import type { Place } from '../placePainters'
import { gardenWall as brickWall, pave } from '../placeParts'
import { yawOf } from '../../streetPlan'
import {
  bikes,
  bins,
  bollard,
  clarendonNorth,
  cornerBed,
  gardenWall,
  lamps,
  plate,
  post,
} from './plans/orchardStreet'

// The photographs stand in plans/orchardStreet.ts. Which plants grow where is an estimate,
// apart from the four clipped laurels and the railings at the Clarendon Street end.
const blue = 'metal:#51646f',
  greens: string[][] = [
    ['#6a8b45', '#5a7a3c', '#7d9c50'],
    ['#8a9a5a', '#75884c', '#9aa968'],
    ['#5b7a48', '#6d8c56', '#4d6b3c'],
    ['#7f9468', '#93a57b', '#6d8257'],
  ],
  blooms = ['#8f84ad', undefined, '#d2b65a', undefined, '#c48a96', undefined, undefined]

/** Low railing of one bed, its soil and what grows in it. */
function bed(k: Kit, i: number) {
  const { edge: side, l, r, out, high } = beds[i],
    at = frame(cottages, side),
    tall = high > 0.8
  pave(k, [at(l, 0.02), at(r, 0.02), at(r, out), at(l, out)], 0.035, 'grass:#6d5d49')
  const line = (a: Vec2, b: Vec2) => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      parts = Math.max(1, Math.round(w / 2.4))
    for (let j = 0; j < parts; j++) {
      const [p, q] = [j / parts, (j + 1) / parts].map(
        (t): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      )
      terrain(k, () =>
        k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () => {
          const d = w / parts
          k.box(0, 0.05, 0, d, 0.16, 0.16, 'stone:#a69e8e')
          if (tall) return railings(k, [-d / 2, 0], [d / 2, 0], 0.1, high - 0.1, 0.13)
          k.box(0, high - 0.03, 0, d, 0.03, 0.035, blue)
          k.box(0, 0.24, 0, d, 0.022, 0.03, blue)
          const n = Math.round(d / 0.16)
          for (let m = 0; m <= n; m++)
            k.box(
              (m / n - 0.5) * d,
              high / 2 + 0.06,
              0,
              m % n ? 0.016 : 0.032,
              high - 0.06,
              m % n ? 0.016 : 0.032,
              blue
            )
        })
      )
    }
  }
  line(at(l, out), at(r, out))
  for (const u of [l, r]) if (u > 0.3) line(at(u, 0.05), at(u, out - 0.05))
  const long = r - l
  if (tall) {
    // Four laurels clipped to domes stand before 12 and 13, about as high as the gutter.
    const n = Math.max(1, Math.round(long / 1.9))
    for (let j = 0; j < n; j++) {
      const [x, z] = at(l + ((j + 0.5) * long) / n, out * 0.52)
      bush(
        k,
        x,
        z,
        i > 23 ? 2.15 : 1.75,
        Math.min(1.35, long / n),
        ['#4e6f3a', '#5d8045', '#43602f', '#6f9152'],
        1.25
      )
    }
    return
  }
  const n = Math.round(long / 0.62)
  for (let j = 0; j < n; j++) {
    const s = (i * 7 + j * 5) % 11,
      [x, z] = at(l + 0.25 + ((j + 0.5) * (long - 0.5)) / n, out * (0.42 + 0.12 * (s % 3)))
    bush(k, x, z, 0.45 + 0.09 * (s % 7), 0.62 + 0.05 * (s % 4), greens[s % 4], 1, blooms[(s + i) % 7])
  }
}

const place: Place = {
  *paint(k) {
    layRoad(k, road)
    yield
    for (const pavement of pavements) yield* layPavement(k, pavement)
    noWaiting(k, edge(orchard, kerbs.north, 10, 133))
    noWaiting(k, edge(orchard, kerbs.south, 132, 10))
    giveWay(k, [orchard.at(136.8, 1.5), orchard.at(136.2, -2)])
    dashes(k, [orchard.at(135.4, 0.05), orchard.at(127, -0.15)], 1.6, 1.4)
    yield
    for (let i = 0; i < beds.length; i++) {
      bed(k, i)
      yield
    }
    // The corner bed of No. 13 and the low wall of its garden.
    const [c, d] = cornerBed
    terrain(k, () =>
      k.at((c[0] + d[0]) / 2, 0, (c[1] + d[1]) / 2, yawOf(d, c), () => {
        const w = Math.hypot(c[0] - d[0], c[1] - d[1])
        k.box(0, 0.05, 0, w, 0.16, 0.16, 'stone:#a69e8e')
        railings(k, [-w / 2, 0], [w / 2, 0], 0.1, 0.98, 0.13)
      })
    )
    brickWall(k, gardenWall.line, gardenWall.high, 'stock:#c2bfae', 'stock:#a29f90', gardenWall.deep)
    const [a, b] = gardenWall.line,
      along = (t: number, back: number): Vec2 => {
        const w = Math.hypot(b[0] - a[0], b[1] - a[1])
        return [
          a[0] + (b[0] - a[0]) * t + ((b[1] - a[1]) / w) * back,
          a[1] + (b[1] - a[1]) * t - ((b[0] - a[0]) / w) * back,
        ]
      }
    // Laurel and a red-leaved climber behind it, as in February 2022.
    for (const [t, back, high, wide, tints] of [
      [0.58, 1.1, 2.9, 2.6, ['#4e6f3a', '#5d8045', '#43602f', '#6f9152']],
      [0.84, 0.7, 2, 1.7, ['#8a4a3a', '#9c5a44', '#74483a', '#6d7a44']],
      [0.28, 0.8, 0.8, 1, greens[0]],
      [0.4, 0.75, 1, 1.1, greens[2]],
    ] as const) {
      const [x, z] = along(t, back)
      bush(k, x, z, high, wide, [...tints], 1.1)
    }
    yield
    for (const { at, yaw } of lamps) column(k, at, yaw, 5.6)
    drawBins(k, bins)
    drawBikes(k, bikes)
    drawBollard(k, bollard, clarendonNorth.yaw(4))
    stand(k, post.at, post.yaw, () => {
      k.cyl(0, 1.1, 0, 0.032, 0.032, 2.3, 'metal:#7d858a', 8)
      k.box(0, 2.06, 0.036, 0.24, 0.3, 0.014, '#e3b02c')
    })
    stand(k, plate.at, plate.yaw, () => {
      for (const s of [-1, 1]) k.box(s * 0.44, 0.5, -0.02, 0.05, 1.05, 0.04, 'enamel:#1f2224')
      k.sign(0, 0.92, 0.012, 1.12, 0.18, 'ORCHARD STREET', '#eceae2', '#1c1d1f', 0, {
        border: false,
        height: 0.66,
        weight: 700,
        font: 'Georgia,serif',
        pixelsPerMetre: 260,
      })
    })
  },
}
export default place
