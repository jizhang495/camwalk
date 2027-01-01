import type { Feature } from '../../geo'
import { panel, sheet } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { hoodedEntry } from './ospreyHouses'
import { pitched } from './placeParts'
import { metal, store, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const red = coat('brick:#ad6145:#b19a81:0.437')
const dark = coat('brick:#9b563b:#ad917a:0.46')
const pale = coat('gault:#d5b37d:#e0c497:0.59')

// Six individual panels sit above the two garage openings and the
// entrance. The metal edges follow the same pitch as the slate.
function solar(k: Kit, w: number, top: number, slope: number) {
  function square(x: number, left: number, low: number, y: number, finish: string) {
    const a = x - left,
      b = x + left,
      l = top + slope * low + y,
      h = top + slope * (2.984 - low) + y
    sheet(k, [a, l, -low], [b, l, -low], [b, h, low - 2.984], [a, h, low - 2.984], finish)
  }
  for (let j = 0; j < 6; j++) {
    const x = w / 2 + (j - 2.5) * 1.042
    square(x, 0.511, 0.816, 0.062, 'metal:#8d9091')
    square(x, 0.482, 0.843, 0.074, 'glass:#222e3e')
  }
}

function upper(k: Kit, x: number) {
  const window = opening(x, 1.121, 2.714, 4.611)
  const left = x + 0.561,
    w = 0.606
  panel(k, left + w / 2, 3.663, 0.009, w, 1.897, '#b97b56', 0.985, 0.863)
  for (let j = 1; j < 25; j++) panel(k, left + w / 2, 2.714 + j * 0.076, 0.012, w, 0.008, '#976548')
  for (const a of [1, 2]) panel(k, left + (w * a) / 3, 3.663, 0.014, 0.012, 1.897, '#a16948')
  return window
}

function mainFront(k: Kit, w: number, top: number, n: number) {
  const short = n === 2
  const tint = short ? dark : red
  const apertures: Hole[] = []
  const entrance = opening(1.839, 1.393, 0.076, 2.239, 'door')
  apertures.push(entrance, upper(k, 2.383))
  const doors: Hole[] = []
  for (let i = 0; i < (short ? 1 : 2); i++) {
    const x = w - 1.694 - i * 3.08
    doors.push(opening(x, 2.419, 0.111, 2.273, 'door'))
    apertures.push(upper(k, x - 0.719))
  }
  apertures.push(opening(w - 0.634, 0.507, 2.717, 4.586))
  if (short) apertures.push(opening(5.128, 0.761, 3.127, 4.586))
  wall(k, w, top, tint, [...apertures, ...doors], n * 2)
  hoodedEntry(k, entrance, n, 1, 2.791, 2.253)
  for (const door of doors) store(k, door, true)
  for (const x of [0.273, w - 0.196]) pipe(k, x, top)
  k.cyl(w - 2.668, 2.461, 0.101, 0.092, 0.107, 0.183, 'light:#fff1d9', 10, Math.PI / 2)
}

export function oxbowCoachHouse(k: Kit, { points: p }: Feature, n: number) {
  const face = n === 2 ? 1 : 3,
    finish = n === 2 ? dark : red
  const depth = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1])
  const eaves = 5.112,
    ridge = n === 2 ? 7.089 : 7.239
  for (const [j, a] of p.entries())
    edge(k, a, p[(j + 1) % 4], (w) => {
      if (j === face) {
        mainFront(k, w, eaves, n)
        const d = depth / 2
        k.at(w / 2, 0, -d, 0, () =>
          pitched(k, {
            w: w / 2,
            d,
            eaves,
            ridge,
            hips: [d, d],
            over: 0.146,
            wall: finish.tint,
            finish: 'slate:#756f6f',
            trim: metal,
          })
        )
        if (n !== 2) solar(k, w, eaves, (ridge - eaves) / d)
      } else if (j === (face + 2) % 4) {
        const door = opening(1.221, 1.094, 0.108, 2.29, 'door')
        const upper = [0.192, 0.513, 0.784].map((r) => opening(w * r, 1.217, 3.252, 4.617))
        wall(k, w, eaves, finish, [door, opening(w * 0.717, 1.765, 0.86, 2.29), ...upper], n + 6)
        store(k, door)
        pipe(k, w - 0.189, eaves)
      } else {
        const openingOnLane = n === 2 && j === 0
        const side = openingOnLane ? [opening(1.637, 1.069, 2.748, 4.587)] : []
        wall(k, w, eaves, finish, side, 7)
      }
    })
}

// The two pale garages facing the approach have a second floor. The
// longer red garage beside the service lane has three low doors.
export function oxbowGarage(k: Kit, { points: p }: Feature, i: number) {
  const tall = i !== 0
  const top = tall ? 5.391 : 2.733
  const brick = tall ? pale : dark
  const depth = Math.hypot(p[1][0] - p[2][0], p[1][1] - p[2][1])
  if (!tall) flatRoof(k, p, top - 0.037, 'metal:#7c7771')
  for (const [j, a] of p.entries())
    edge(k, a, p[(j + 1) % 4], (w) => {
      const holes: Hole[] = []
      if (j === 2) {
        const count = tall ? 2 : 3
        for (let b = 0; b < count; b++)
          holes.push(opening(((b + 0.5) * w) / count, 2.432, 0.059, 2.256, 'door'))
        if (tall) {
          holes.push(opening(w * 0.238, 1.172, 3.142, 4.928), opening(w * 0.734, 0.677, 3.132, 4.921))
          const hip = depth / 2 - 0.127
          k.at(w / 2, 0, -depth / 2, 0, () =>
            pitched(k, {
              w: w / 2,
              d: depth / 2,
              eaves: top,
              ridge: 6.743,
              hips: [hip, hip],
              over: 0.126,
              wall: pale.tint,
              finish: 'slate:#7c7471',
              trim: metal,
            })
          )
        }
        pipe(k, 0.137, top)
      } else if (j === 0) {
        holes.push(opening(w * 0.212, 0.926, 0.04, 2.221, 'door'))
        if (tall) holes.push(opening(w * 0.343, 1.141, 3.764, 4.938), opening(w * 0.673, 1.168, 3.746, 4.938))
      } else if (j === 3 && i === 2) {
        const x = w * 0.297
        holes.push(opening(x, 1.279, 2.973, 4.952))
        const z = -holes[0].deep + 0.027
        panel(k, x - 0.394, 3.958, z, 0.256, 1.857, 'glass:#52958c', 0.967, 0.681)
      }
      wall(k, w, top, brick, holes, i * 4 + j)
      for (const o of holes) if (o.kind === 'door') store(k, o, o.w > 2)
    })
}
