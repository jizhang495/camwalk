import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { rect, wall, type Opening } from '../regional/hillsVillas'
import { headroom } from '../regional/estatePlan'
import { sheet, type P3 } from '../regional/placeParts'
import { arburyMiddleGround } from '../regional/places/plans/arburyCourts'

// The flats along Nicholson Way. Local X goes into the estate and the
// balconies overlook a shared lawn at +Z. The parking side has no gallery.
// https://www.geograph.org.uk/photo/774797  Walker Court across the lawn
// https://www.geograph.org.uk/photo/5695051  parking and four-storey end
// https://www.geograph.org.uk/photo/5713020  longer block by Mansel Way
// EA 1 m composite shows the short 11.5 m ridges interrupted by lower
// stairs, a fall to two storeys at the far end and 7.8 m gallery eaves.
// A 2026 listing still describes the brick courtyard construction.
// https://www.rightmove.co.uk/properties/170323496
// Estimate the unseen windows, recesses and individual finishes.
const stock = 'stock:#d5c29b:#91816e:0.54'
const tiles = 'plainClay:#51453b'
const edge = 'metal:#4e4640'
const cream = '#ece9dd'
const slate = 'castConcrete:#b7aea4'

function light(x: number, y: number, width = 1.38, high = 1.13): Opening {
  return {
    ring: rect(x, y, width, high),
    cols: width > 2 ? [0.34, 0.69] : width > 1 ? [0.49] : [],
    rows: high > 1.1 ? [0.7] : [],
    frame: cream,
    sill: 'stone:#e8e1cd',
    rim: 0.066,
    bar: 0.05,
    glass: y > 5 ? 'glass:#566572' : 'glass:#40484c',
    blind: y < 2 ? 0.17 : width > 1.7 ? 0.145 : 0,
  }
}

// Broad white panels below a fine rail. Leave the gallery doors set
// behind the same opening, accessible only within the private flats.
function rail(k: Kit, w: number, floor: number, split = false) {
  k.box(w / 2, floor, 0.417, w, 0.15, 0.93, slate)
  const d = split ? 2 : 1
  for (let i = 0; i < d; i++) {
    const x = ((i + 0.5) * w) / d
    k.box(x, floor + 0.43, 0.867, w / d - 0.066, 0.818, 0.088, cream)
    k.box(x, floor + 1.022, 0.865, w / d - 0.044, 0.047, 0.052, cream)
    for (const u of [-1, 1]) k.box(x + u * (w / d / 2 - 0.049), floor + 0.544, 0.866, 0.04, 1.018, 0.04, cream)
  }
  for (const x of [0.043, w - 0.043]) {
    k.box(x, floor + 0.43, 0.415, 0.078, 0.815, 0.853, cream)
    k.box(x, floor + 1.019, 0.413, 0.045, 0.047, 0.895, cream)
  }
}

function lobby(w: number): Opening {
  return {
    ring: rect(w / 2, 0.048, w - 0.46, 2.31),
    deep: 0.77,
    lining: 'stock:#ab8861:#715b46:0.68',
    rim: 0.094,
    frame: 'metal:#364b68',
    cols: [0.265, 0.52, 0.76],
    glass: 'glass:#192431',
    bar: 0.08,
  }
}

type Bay = 'gable' | 'wing' | 'stair' | 'balcony' | 'gallery' | 'tail' | 'low'
function front(k: Kit, w: number, h: number, kind: Bay, rise: number) {
  const lights: Opening[] = []
  if (kind === 'gallery') {
    for (const x of [1.15, w - 1.15]) {
      lights.push(light(x, 1.24, 1.32, 0.84), light(x, 6.08, 1.42, 0.9))
    }
    for (const x of [w / 2 - 0.69, w / 2 + 0.69]) lights.push(light(x, 5.27, 0.89, 1.96))
    rail(k, w - 0.04, 5.21, true)
    k.box(w / 2, 3.81, 0.048, 0.091, 7.64, 0.097, edge)
  } else if (kind === 'stair') {
    lights.push(lobby(w), light(w / 2, 3.34, 1.49, 1.21), light(w / 2, 5.97, 1.53, 1.28))
    k.box(0.112, 1.46, 0.041, 0.164, 0.213, 0.076, slate)
  } else if (kind === 'balcony') {
    lights.push(lobby(w))
    for (const floor of [2.6, 5.2]) {
      lights.push(light(w / 2, floor + 0.085, w - 0.75, 1.95))
      rail(k, w - 0.05, floor)
    }
  } else if (kind === 'wing' || kind === 'tail') {
    lights.push(light(w * 0.52, 1.03, 1.24, 0.85))
    for (const s of kind === 'tail' ? [3.48] : [3.48, 6.08]) lights.push(light(w / 2, s, 1.46))
    if (kind === 'wing') rail(k, w - 0.08, 5.2)
  } else if (kind === 'low') lights.push(light(w / 2, 1.26, 1.41, 0.83))
  wall(
    k,
    [
      [0, -0.36],
      [w, -0.36],
      [w, h + rise],
      [0, h],
    ],
    stock,
    lights
  )
}

function back(k: Kit, w: number, h: number, kind: Bay) {
  const lights: Opening[] = []
  const n = kind === 'gallery' ? 2 : 1
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) * w) / n
    for (let i = 0; i < 4; i++) {
      const y = 1.04 + 2.57 * i
      if (y + 1.17 < h)
        lights.push(light(x, y, kind === 'gable' || i === 1 ? 0.92 : 1.46, i === 0 ? 0.84 : 1.07))
    }
  }
  wall(k, [0, w, -0.36, h], stock, lights)
}

// Across a join only the taller wall shows. Each profile is a sequence
// of (depth, height) points, from the rear parking area towards the green.
function returns(k: Kit, x: number, left: Vec2[], right: Vec2[]) {
  const cuts = [...new Set([...left, ...right].map((p) => p[0]))].sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i]
    const top = (line: Vec2[]): Vec2 => {
      const j = line.findIndex((pt) => pt[0] > a)
      if (j <= 0) return [-0.36, -0.36]
      const [u, v] = line[j - 1],
        [s, t] = line[j]
      const y = (z: number) => v + ((z - u) * (t - v)) / (s - u)
      return [y(a), y(b)]
    }
    const [u, v] = top(left),
      [s, t] = top(right)
    if (Math.abs(s - u) < 0.001 && Math.abs(t - v) < 0.001) continue
    // Face each exposed return outwards so the horizontal brick courses
    // wrap it. The deep projections beside the parking bays have windows.
    const west = s + t > u + v
    const [bottomL, bottomR, topL, topR] = west ? [u, v, s, t] : [t, s, v, u]
    const w = b - a
    const lights: Opening[] = []
    if (a < -7 && w > 2.5 && Math.max(bottomL, bottomR) < 0)
      for (const y of [1.04, 3.61, 6.18]) lights.push(light(w / 2, y, y < 2 ? 1.46 : 1.23, y < 2 ? 0.84 : 1.07))
    k.at(x, 0, west ? a : b, west ? -Math.PI / 2 : Math.PI / 2, () =>
      wall(
        k,
        [
          [0, bottomL],
          [w, bottomR],
          [w, topR],
          [0, topL],
        ],
        stock,
        lights
      )
    )
  }
}

function range(k: Kit, points: Vec2[], long: boolean) {
  // On the lawn side each pair of survey corners gives one bay. The longer
  // building has an extra landing and its frontage steps progressively out.
  const [u, v] = points[2]
  const [a, b] = points[11]
  const axis = length(points[2], points[11])
  const depth = ([x, z]: Vec2) => ((z - v) * (a - u) - (x - u) * (b - v)) / axis
  const types: Bay[] = ['gable', 'wing', 'stair', 'balcony', 'gallery', 'balcony', 'stair']
  if (long) types.push('balcony', 'gallery', 'balcony', 'stair')
  types.push('tail', 'low')
  let previous: Vec2[] = []
  let x = 0
  for (const [i, kind] of types.entries()) {
    const w = length(points[2 * i + 2], points[2 * i + 3])
    const span = kind === 'wing' || kind === 'balcony' || kind === 'tail'
    // Parking-side corners run in reverse. The ring closes behind the
    // wing, with an extra survey point beside it on w881298460.
    const opposite = i === 0 ? 0 : i === 1 ? points.length - 1 : 4 * types.length - 2 * i
    const rear = depth(points[opposite])
    const end = kind === 'low' || kind === 'tail'
    const stair = kind === 'stair'
    const tip = kind === 'gable' || kind === 'gallery' ? 0 : depth(points[2 * i + 2])
    const profile = (right: boolean): Vec2[] => {
      if (stair) {
        const lowSide = i === 2 ? right : !right
        const y = lowSide ? 7.77 : 9.06
        return [
          [rear, 7.74],
          [0, y],
          [tip, y],
        ]
      }
      if (end)
        return [
          [rear, 5.1],
          [long ? -3.59 : -4.5, 6.57],
          [tip, 5.23],
        ]
      const line: Vec2[] = [
        [rear, 11.55 + 0.33 * (rear + 4.46)],
        [-4.46, 11.55],
        [0, 10.08],
      ]
      if (span) line.push([0, 9.06], [tip, 7.79])
      return line
    }
    const left = profile(false),
      right = profile(true)
    returns(k, x, previous, left)
    const h = left.at(-1)![1],
      rise = right.at(-1)![1] - h
    k.at(x, 0, tip, 0, () => front(k, w, h, kind, rise))
    k.at(x + w, 0, rear, Math.PI, () => back(k, w, left[0][1], kind))
    for (let j = 1; j < left.length; j++) {
      const [a, b] = left[j - 1],
        [u, v] = left[j]
      sheet(
        k,
        [
          [x, v, u],
          [x + w, right[j][1], u],
          [x + w, right[j - 1][1], a],
          [x, b, a],
        ],
        u === a ? stock : tiles
      )
    }
    k.rod(x, h - 0.01, tip + 0.05, x + w, h + rise - 0.01, tip + 0.05, 0.057, edge, 6)
    if (!stair && !end) k.box(x + w / 2, 11.55, -4.46, w, 0.107, 0.18, '#785d4f')
    if (kind === 'balcony' || kind === 'wing') {
      k.box(x + 0.09, 3.88, tip + 0.08, 0.083, 7.81, 0.083, edge)
    }
    x += w
    previous = right
  }
  returns(k, x, previous, [])
}

export function nicholsonFlats(k: Kit, site: Feature) {
  const points = site.points
  const [x, z] = points[2]
  k.at(x, 0, z, yawOf(points[2], points[11]), () => range(k, points, site.id === 'w881765398'))
}

// Low end of the terrace beside each green. Geograph 774797 shows the
// step below the last flat. Both houses share their gables with the
// shallower link over the cycleway. Estimate doors on the unseen side.
export function courtHouses(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const bridge = arburyMiddleGround.get(site.id)
  const eave = 5.12,
    peak = 6.55
  const lower = bridge ? headroom : -0.36
  // The two western bridges sit on the opposite slope. The EA profile
  // puts the ridge of the deeper pair closer to the lawn.
  const west = site.id === 'w881298461' || site.id === 'w881757785'
  const front = bridge && !west ? peak : eave
  const rear = bridge && west ? peak : eave
  const ridgeAt = site.id === 'w881757786' || site.id === 'w128796359' ? 0.41 : 0.5
  for (const [p, q] of [
    [a, b],
    [c, d],
  ]) {
    const w = length(p, q),
      high = p === a ? front : rear
    k.at(p[0], 0, p[1], yawOf(p, q), () => {
      const openings = [light(w / 2, 3.46, bridge ? 1.12 : 1.53, 1)]
      if (!bridge) {
        openings.push(light(w * 0.68, 1.07, 1.76, 0.95))
        if (p === c)
          openings.push({ ring: rect(1.37, 0.04, 1, 2.11), frame: cream, glass: 'matte:#374f5c', rows: [0.71] })
        k.box(0.18, 2.48, 0.064, 0.078, 5.27, 0.081, edge)
      }
      wall(k, [0, w, lower, high], stock, openings)
      k.box(w / 2, high, 0.025, w, 0.094, 0.11, edge)
    })
  }
  const y = (p: Vec2, h: number): P3 => [p[0], h, p[1]]
  if (bridge) {
    sheet(k, [y(a, front), y(b, front), y(c, rear), y(d, rear)], tiles)
    sheet(k, [y(d, headroom), y(c, headroom), y(b, headroom), y(a, headroom)], slate)
    for (const jamb of bridge.solid)
      for (let i = 1; i < jamb.length; i++) {
        const p = jamb[i - 1],
          q = jamb[i]
        sheet(k, [y(p, -0.36), y(q, -0.36), y(q, headroom), y(p, headroom)], stock)
      }
    return
  }
  for (const [p, q] of [
    [b, c],
    [d, a],
  ]) {
    const w = length(p, q)
    k.at(p[0], 0, p[1], yawOf(p, q), () =>
      wall(
        k,
        [
          [0, lower],
          [w, lower],
          [w, eave],
          [w * (p === b ? ridgeAt : 1 - ridgeAt), peak],
          [0, eave],
        ],
        stock
      )
    )
  }
  const ridge = (p: Vec2, q: Vec2): P3 => [p[0] + (q[0] - p[0]) * ridgeAt, peak, p[1] + (q[1] - p[1]) * ridgeAt]
  const l = ridge(a, d),
    r = ridge(b, c)
  sheet(k, [y(a, eave), y(b, eave), r, l], tiles)
  sheet(k, [l, r, y(c, eave), y(d, eave)], tiles)
}
