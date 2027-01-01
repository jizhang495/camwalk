import type { Feature } from '../../geo'
import { edge } from '../blocks/kestrelRiseFlats'
import type { Kit } from '../kit'
import { coat, type Coat } from './homeFinish'
import { paintWall, type Hole } from './homeFronts'
import { hoodedEntry } from './ospreyHouses'
import { pitched } from './placeParts'
import { light, metal } from './railwayLights'
import { opening, pipe } from './renardLights'

const red = coat('brick:#a66c52:#b29883:0.396')
const brown = coat('brick:#a8755b:#b8a68c:0.386')
const head = 'castConcrete:#ddd0b6'

function masonry(k: Kit, w: number, h: number, finish: Coat, holes: Hole[], seed: number) {
  paintWall(k, {
    w,
    base: -0.426,
    tops: [
      [0, h],
      [w, h],
    ],
    holes,
    paint: () => finish,
    sills: 'plain',
  })
  holes.forEach((o, i) => {
    if (o.kind !== 'window') return
    light(k, o, seed + i)
    if (o.w > 1.2 && o.top - o.low > 1.76) {
      k.box(o.x, o.low - 0.024, -0.059, o.w + 0.044, 0.113, 0.219, head)
      k.box(o.x, o.top + 0.087, -0.055, o.w + 0.032, 0.185, 0.147, head)
    }
  })
}

// Houses 1 and 2 turn the three-storey elevation towards the street.
// Full-height pairs flank the narrower lights on the stair landing.
function longFront(k: Kit, w: number, h: number, finish: Coat, n: number) {
  const first = n === 1
  const holes: Hole[] = []
  const d = opening((first ? 0.542 : 0.507) * w, 1.452, 0.068, 2.226, 'door')
  for (const f of [0, 1]) {
    const t = h - 2.341 - f * 2.612
    for (const x of [0.211, 0.812]) holes.push(opening(w * x, 1.369, t, t + 2.066))
    holes.push(opening(w * 0.538, 0.655, t + 0.964, t + 2.063))
  }
  holes.push(d)
  for (const x of [0.211, 0.812]) holes.push(opening(x * w, 1.357, 1.071, 2.21))
  masonry(k, w, h, finish, holes, n)
  hoodedEntry(k, d, n, first ? 1 : -1, 4.373, d.x + (first ? 1 : -1) * 1.345)
}

// The other front doors look down Porter Road below the gables.
function gable(k: Kit, w: number, h: number, finish: Coat, n: number) {
  const holes: Hole[] = []
  const gate = opening(w * 0.746, 1.366, 0.078, 2.259, 'door')
  holes.push(gate, opening(w * 0.263, 1.297, 0.919, 2.211))
  for (const x of [0.263, 0.748]) {
    holes.push(opening(x * w, 1.288, 2.847, 4.868))
    const top = h - 0.213
    holes.push(opening(x * w, 1.194, 5.451, top))
  }
  masonry(k, w, h, finish, holes, n)
  hoodedEntry(k, gate, n, -1, w - 0.887, w / 2)
}

function side(k: Kit, w: number, h: number, finish: Coat, n: number, end: boolean, rear: boolean) {
  const holes: Hole[] = []
  if (rear) {
    const x = [0.257, 0.732]
    holes.push(opening(w * x[0], 1.239, 1.033, 2.298), opening(w * x[1], 1.478, 0.183, 2.293))
    for (const u of x)
      for (const f of [1, 2])
        holes.push(opening(w * u, 1.192, f * 2.554 + 0.847, Math.min(f * 2.554 + 2.154, h - 0.199)))
  } else if (end) {
    if (n === 1) holes.push(opening(w * 0.241, 0.531, h - 1.674, h - 0.422))
    if (n === 2) for (const low of [2.861, 5.486]) holes.push(opening(w * 0.793, 0.783, low, low + 2.048))
  } else {
    holes.push(opening(w * 0.591, 0.697, 3.838, 4.972))
    if (n % 2) holes.push(opening(w * 0.352, 0.731, h - 1.55, h - 0.471))
  }
  masonry(k, w, h, finish, holes, n + 16)
}

// The narrow dark panel field on the south pitches is visible in
// both corner views. The panel seams and the rear vents are estimates.
function solar(k: Kit, w: number, d: number, eaves: number, ridge: number) {
  const rise = ridge - eaves
  const slope = Math.atan2(rise, d)
  const spacing = 0.923
  const pieces = Math.floor((w - 2.19) / spacing)
  for (let j = 0; j < pieces; j++) {
    const x = spacing * (j - (pieces - 1) / 2)
    k.box(x, eaves + 0.545 * rise + 0.048, d * 0.455, spacing - 0.011, 0.046, 1.674, metal, slope)
    k.box(
      x,
      eaves + 0.545 * rise + 0.077,
      d * 0.455 + 0.028,
      spacing - 0.061,
      0.023,
      1.624,
      'glass:#52606e',
      slope
    )
  }
}

export function porterGable(k: Kit, { points: p }: Feature, n: number, eaves: number, ridge: number) {
  const returnHouse = n <= 2
  const short = n === 4 || n === 6
  const face = returnHouse ? 3 : short ? 1 : 2
  const end = short ? 1 : 2
  const slopeEdge = (end + 1) % 4
  const a = p[end],
    b = p[slopeEdge]
  const d = Math.hypot(a[0] - b[0], a[1] - b[1]) / 2
  const finish = n === 2 || n === 6 || n === 7 ? brown : red
  for (const [i, start] of p.entries())
    edge(k, start, p[(i + 1) % 4], (w) => {
      const gabled = i % 2 === end % 2
      if (i === slopeEdge) {
        k.at(w / 2, 0, -d, 0, () => {
          pitched(k, {
            w: w / 2,
            d,
            eaves,
            ridge,
            finish: 'slate:#756f70',
            wall: finish.tint,
            over: 0.107,
            verge: 0.076,
            trim: metal,
          })
          if (returnHouse) solar(k, w, d, eaves, ridge)
          for (const x of [-0.243 * w, 0.133 * w])
            k.box(x, eaves + 0.798 * (ridge - eaves) + 0.057, -d * 0.202, 0.468, 0.144, 0.423, metal)
        })
      }
      if (!gabled) pipe(k, 0.171, eaves - 0.035)
      if (i === face) {
        if (returnHouse) longFront(k, w, eaves, finish, n)
        else gable(k, w, eaves, finish, n)
      } else side(k, w, eaves, finish, n, gabled, i === (face + 2) % 4)
    })
}
