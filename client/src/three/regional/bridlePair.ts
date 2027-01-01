import type { Feature, Vec2 } from '../../geo'
import { stack } from '../blocks/grantchesterCottages'
import type { Kit } from '../kit'
import {
  door,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  sill,
  slope,
  verge,
  wall,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat, face, type Coat, type Point } from './homeFinish'

// D04 B789. The sales photographs of No. 10 (18 November 2021)
// distinguish three pitches under the shared ridge and full-width
// front and rear additions. The second house has two brick gables.
// https://www.rightmove.co.uk/house-prices/details/67ea93ec-2603-49f1-92c8-bbaa0d09dd04
const iron = 'metal:#302d2b'
const trim = '#4c3026'
const tile = coat('plain:#635447')
const upper = coat('render:#e6d4ad')
const yellow = coat('gault:#dfbe93:#ad856a:0.36')
const red = coat('brick:#bc8667:#b9aa9d:0.78')
const width = 7.816
const front = 1.278
const rear = -10.708
const high = 7.598
const centre = -3.401
const cornice = 5.692

// A strip of the clay roof from projecting gutter to common ridge.
// The flush dormers meet the neighbouring pitches along the cheeks.
export function strip(
  k: Kit,
  l: number,
  r: number,
  y: number,
  z: number,
  h: number,
  back: number,
  tile: Coat,
  trim: string | null = iron
) {
  const run = Math.hypot(h - y, back - z)
  face(
    k,
    [
      [l, y, z],
      [r, y, z],
      [r, h, back],
      [l, h, back],
    ],
    tile,
    [
      [l, 0],
      [r, 0],
      [r, run],
      [l, run],
    ]
  )
  if (trim === null) return
  k.box((l + r) / 2, y - 0.058, z - 0.126, r - l, 0.114, 0.252, trim)
  k.rod(l, y - 0.018, z + 0.034, r, y - 0.018, z + 0.034, 0.058, iron, 7)
}

// Narrow opening lights flank a clear central pane.
function casements(k: Kit, o: Opening, frame = trim) {
  const n = o.w > 1.71 ? 3 : o.w > 1.03 ? 2 : 1
  const clear = o.w - 0.12
  const light = clear * (n === 3 ? 0.235 : n === 2 ? 0.414 : 1)
  lights(k, o, { parts: 1, frame, glass: 'glass:#586567' })
  const z = -o.deep + 0.039
  for (const side of n === 1 ? [0] : n === 2 ? [-1] : [-1, 1]) {
    if (side) {
      const mullion = o.x + side * (clear / 2 - light)
      k.box(mullion, (o.low + o.top) / 2, z, 0.062, o.top - o.low - 0.12, 0.072, frame)
    }
    const u = o.x + (side * (clear - light)) / 2
    k.box(u, o.top - 0.314, z, light, 0.054, 0.069, frame)
  }
  sill(k, o, frame, 0.043, 0.054, 0.065)
}

function frontDoor(k: Kit, o: Opening) {
  const wood = 'weatheredOak:#633323'
  k.at(o.x, 0.088, -0.056, 0, () => {
    k.box(0, 1.156, -0.062, o.w, 2.246, 0.077, wood)
    for (const sign of [-1, 1]) {
      const x = sign * 0.198
      k.box(sign * (o.w / 2 - 0.038), 1.185, 0.023, 0.076, 2.17, 0.139, wood)
      k.box(x, 0.526, -0.005, 0.319, 0.541, 0.063, 'weatheredOak:#754032')
      k.box(x, 1.587, -0.012, 0.326, 1.096, 0.028, 'glass:#777870')
      // Two leaded diamonds in each strip of textured glass.
      for (const y of [1.298, 1.853])
        for (const side of [-1, 1]) {
          k.rod(x, y - 0.104, 0.006, x + side * 0.062, y, 0.006, 0.006, '#c3bfac', 4)
          k.rod(x + side * 0.062, y, 0.006, x, y + 0.104, 0.006, 0.006, '#c3bfac', 4)
        }
      for (const [bottom, top] of [
        [1.051, 1.194],
        [1.402, 1.749],
        [1.957, 2.128],
      ])
        k.rod(x, bottom, 0.006, x, top, 0.006, 0.006, '#c3bfac', 4)
    }
    const brass = 'metal:#c39555'
    k.box(0, 0.958, 0.008, 0.321, 0.064, 0.058, brass)
    k.box(-0.368, 1.162, 0.034, 0.027, 0.167, 0.053, brass)
    k.box(-0.324, 1.216, 0.073, 0.115, 0.021, 0.042, brass)
  })
  k.box(o.x, 0.057, 0.172, 1.143, 0.193, 0.454, 'stone:#b8a08e')
  k.box(3.851, 2.103, 0.042, 0.123, 0.237, 0.09, 'metal:#51483c')
  k.box(3.851, 2.103, 0.098, 0.095, 0.194, 0.062, '#e0d8b4')
  k.box(3.42, 2.113, 0.074, 0.12, 0.119, 0.154, '#e8d9bd')
  k.cyl(3.487, 1.509, 0.022, 0.083, 0.083, 0.038, 'metal:#453630', 12, Math.PI / 2)
  k.sign(3.487, 1.509, 0.044, 0.119, 0.087, '10', '#453630', '#ece6c6')
}

function street(k: Kit, s: Site) {
  const pane = opening(1.407, 1.493, 0.949, 2.366, 0.106)
  const leaf = opening(2.699, 0.994, 0.145, 2.366, 0.126)
  const dining = opening(5.93, 2.482, 0.951, 2.366, 0.102)
  wall(
    k,
    s,
    [0, front],
    [width, front],
    { tops: 2.594, base: -0.328, bands: [[3, yellow]], ops: [pane, leaf, dining] },
    () => {
      casements(k, pane)
      frontDoor(k, leaf)
      casements(k, dining)
      pipe(k, width - 0.148, -0.126, 2.506, 0.075, trim)
      pipe(k, 0.139, -0.136, 2.506, 0.074, trim)
    }
  )
  const lightsAbove = [opening(1.99, 2.256, 3.602, 4.986), opening(5.781, 2.393, 3.617, 4.966)]
  wall(k, s, [0, 0], [width, 0], { tops: 5.172, base: 3.303, bands: [[6, upper]], ops: lightsAbove }, () => {
    for (const o of lightsAbove) casements(k, o)
    pipe(k, width - 0.135, 3.335, 5.037, 0.072, trim)
  })
  const nose = front + 0.195
  strip(k, -0.078, width + 0.092, 2.497, nose, 3.418, -0.026, coat('mossyClay:#716350'), trim)
  const angle = Math.atan2(3.418 - 2.497, nose + 0.026)
  k.at(1.911, 2.997, 0.741, 0, () => {
    k.box(0, 0, 0, 0.976, 0.092, 0.814, 'metal:#55514b', angle)
    k.box(0, 0.058, 0.039, 0.842, 0.034, 0.673, 'glass:#627273', angle)
  })
  strip(k, 0, width + 0.065, 5.036, 0.182, 5.878, -1.851, coat('plain:#4f443b'), trim)
  strip(k, 0, width + 0.065, 5.878, -1.851, high, centre, coat('plain:#71675a'), null)
  ridge(k, [0, high, centre], [width + 0.076, high, centre], '#674938')
  stack(k, width - 0.27, centre, 8.978, 2, 'brick:#98634b')
}

// The ridge remains common to the pair. A lower pitch beyond the
// short original slope shelters the full upper floor on the garden side.
function gardenElevation(k: Kit, s: Site) {
  const hall = 1.318,
    start = 3.759,
    end = 6.879
  const panel = opening(width - 1.956, 2.39, 0.076, 2.407, 0.121)
  const below = [opening(width - 6.348, 1.294, 3.581, 4.984), opening(width - 1.96, 2.364, 3.578, 4.988)]
  wall(
    k,
    s,
    [width, rear],
    [0, rear],
    {
      tops: cornice,
      base: -0.586,
      bands: [
        [0.067, coat('painted:#343434')],
        [7, upper],
      ],
      ops: [panel, ...below],
    },
    () => {
      lights(k, panel, { parts: 2, frame: '#e8e6dd', glass: 'glass:#656651' })
      sill(k, panel, '#d3d3bf')
      for (const o of below) casements(k, o)
      pipe(k, width - 0.175, -0.327, 5.592, 0.076, trim)
    }
  )
  k.at(width, 0, rear, Math.PI, () => {
    strip(k, -0.084, width, 5.628, 0.165, 6.032, -5.711, coat('felt:#554f46'))
    strip(k, -0.064, width, 6.032, -5.711, high, -centre + rear, tile, null)
  })
  const out = rear - hall
  const centreDoor = (end - start) / 2
  const leaf = opening(centreDoor, 0.939, 0.067, 2.394, 0.11)
  const panes = [opening(0.488, 0.853, 0.964, 2.343), opening(end - start - 0.488, 0.851, 0.962, 2.343)]
  wall(
    k,
    s,
    [end, out],
    [start, out],
    { tops: 2.471, base: -0.616, bands: [[3, yellow]], ops: [leaf, ...panes] },
    () => {
      door(k, leaf, { kind: 'glazed', paint: trim, frame: trim })
      for (const o of panes) casements(k, o)
      for (let j = 0; j < 3; j++) {
        k.box(centreDoor, -0.082 - j * 0.134, 0.182 + j * 0.251, 1.308, 0.221, 0.316, 'brick:#846342')
        k.box(centreDoor, 0.017 - j * 0.134, 0.193 + j * 0.251, 1.367, 0.069, 0.335, 'stone:#b5a58a')
      }
    }
  )
  for (const [x, sign] of [
    [start, -1],
    [end, 1],
  ]) {
    const a = sign < 0 ? out : rear,
      b = sign < 0 ? rear : out
    const glass = opening(hall / 2, 0.937, 0.952, 2.341)
    const tops: Vec2[] =
      sign < 0
        ? [
            [0, 2.495],
            [hall, 3.371],
          ]
        : [
            [0, 3.371],
            [hall, 2.495],
          ]
    wall(k, s, [x, a], [x, b], { tops, base: -0.667, bands: [[4, yellow]], ops: [glass] }, () =>
      casements(k, glass)
    )
  }
  k.at(end, 0, rear, Math.PI, () =>
    strip(k, -0.079, end - start + 0.079, 2.397, hall + 0.131, 3.397, -0.014, tile, trim)
  )
}

function returnWall(k: Kit, s: Site) {
  const ops = [
    opening(3.871, 1.463, 0.966, 2.197),
    opening(5.248, 0.533, 1.51, 2.152),
    opening(8.986, 0.612, 1.422, 2.135),
    opening(4.393, 0.599, 4.164, 4.945),
    opening(8.423, 1.212, 3.642, 4.95),
  ]
  wall(k, s, [width, 0], [width, rear], { tops: 5.131, base: -0.561, bands: [[6, upper]], ops }, () => {
    for (const o of ops) lights(k, o, { parts: o.w > 0.9 ? 2 : 1, frame: trim })
  })
  const top: Vec2[] = [
    [0, 5.172],
    [1.851, 5.878],
    [-centre, high],
    [4.997, 6.032],
    [-rear, cornice],
  ]
  for (let i = 1; i < top.length; i++) {
    const [u, y] = top[i - 1],
      [v, h] = top[i]
    wall(k, s, [width, -u], [width, -v], {
      tops: [
        [0, y],
        [v - u, h],
      ],
      base: 5.131,
      bands: [[8, upper]],
    })
  }
  // A narrow strip of the first-floor return is exposed above
  // the valley of the two brick gables next door.
  wall(k, s, [0, rear], [0, centre], {
    tops: [
      [0, cornice],
      [5.711, 6.032],
      [centre - rear, high],
    ],
    base: -0.534,
    bands: [[8, upper]],
  })
  for (const x of [0, width]) {
    const left = x === 0
    const tops: Vec2[] = left
      ? [
          [0, 3.41],
          [front, 2.592],
        ]
      : [
          [0, 2.592],
          [front, 3.41],
        ]
    wall(k, s, [x, left ? 0 : front], [x, left ? front : 0], { tops, base: -0.338, bands: [[4, yellow]] })
  }
}

export function ten(k: Kit, site: Feature) {
  onFront(k, site, 1, (s) => {
    // The two mapped façades turn through a small angle. Keep the
    // shared chimney and flashing on the axis established by No. 12.
    const [x, z] = s.local([-2055.553, 2501.4])
    k.at(x, 0, z, -Math.atan2(0.1, 7.9) - Math.atan2(0.1, 7.6), () => {
      street(k, s)
      returnWall(k, s)
      gardenElevation(k, s)
    })
  })
}

// The 2016 plan shows French doors turning the sitting-room
// corner. Both sets close over the same four white-framed lights.
function french(k: Kit, o: Opening) {
  lights(k, o, { parts: 4, frame: '#f1eae0', glass: 'glass:#5b625f' })
  for (const sign of [-1, 1]) {
    k.box(o.x + sign * 0.056, 1.084, -0.026, 0.025, 0.169, 0.053, 'metal:#92784e')
    k.box(o.x + sign * 0.103, 1.136, 0.015, 0.108, 0.024, 0.044, 'metal:#ad9059')
  }
  sill(k, o, '#aea295', 0.196, 0.094)
}

// 12 Bridle Way, Savills pages 2–4. The little utility room ends
// at the garden side of the eastern gable. The roof is an estimate
// from the lower returns in the 1 m height survey.
// https://media.onthemarket.com/properties/2785336/doc_1_0.pdf
function utility(k: Kit, s: Site, base: number) {
  const start = 3.246,
    end = 6.781,
    depth = 2.354
  const back = base - depth
  const pane = opening(end - 4.096, 0.551, 1.281, 2.113)
  const leaf = opening(end - 5.235, 0.914, 0.069, 2.176, 0.096)
  wall(
    k,
    s,
    [end, back],
    [start, back],
    {
      tops: 2.489,
      base: -0.536,
      bands: [[3, red]],
      ops: [pane, leaf],
    },
    () => {
      lights(k, pane, { parts: 1, frame: '#f3eee4', glass: 'glass:#818781' })
      sill(k, pane, '#d9c9ac')
      door(k, leaf, { kind: 'glazed', frame: '#eae3d8', paint: '#e5e1d9' })
    }
  )
  for (const x of [start, end]) {
    const first = x === start
    const tops: Vec2[] = first
      ? [
          [0, 2.489],
          [depth, 3.479],
        ]
      : [
          [0, 3.479],
          [depth, 2.489],
        ]
    wall(k, s, [x, first ? back : base], [x, first ? base : back], {
      tops,
      base: -0.536,
      bands: [[4, red]],
    })
  }
  k.at(end, 0, base, Math.PI, () =>
    strip(k, -0.088, end - start + 0.088, 2.428, depth + 0.169, 3.496, 0, coat('plain:#635143'))
  )
}

// Two narrow gables are visible beyond the lattice at No. 12.
// Carry the valleys into the existing rear slope, leaving its ridge
// and the low green dormer towards the drive where they stood.
export function twinGables(k: Kit, s: Site) {
  const d = -9.676,
    w = 7.548 / 2
  const y = 4.862,
    h = 6.594
  const inset = (height: number) => centre - (high - height) * (3.402 / (high - 3.824))
  const shade = coat('plain:#674c40')
  const join = inset(y)
  const line: Vec2[] = [
    [0, y],
    [centre - join, high],
    [-join, 3.824],
  ]
  const side = [
    opening(1.269, 1.016, 1.011, 2.187),
    opening(4.411, 1.074, 1.011, 2.187),
    opening(1.284, 0.739, 3.889, 4.789),
    opening(4.359, 1.061, 3.416, 4.614),
  ]
  wall(
    k,
    s,
    [0, join],
    [0, 0],
    {
      tops: line,
      bands: [[8, coat('painted:#eeeade')]],
      ops: side,
      base: -0.41,
    },
    () => {
      verge(k, line, 0.027, '#a19687', 0.117, 0.082)
      for (const o of side) {
        lights(k, o, { parts: o.w > 0.9 ? 2 : 1 })
        sill(k, o, '#dbd4c6')
      }
    }
  )
  ridge(k, [0, high, centre], [2 * w, high, centre], '#705c4b')
  for (const x of [0, w]) {
    const top: Vec2[] = [
      [0, y],
      [w / 2, h],
      [w, y],
    ]
    const a = opening(w / 2, 1.124, 3.689, 4.911, 0.104)
    const b = opening(w - 1.782, 2.123, 0.084, 2.203, 0.123)
    wall(
      k,
      s,
      [x + w, d],
      [x, d],
      { tops: top, base: -0.586, bands: [[7, red]], ops: x ? [a] : [a, b] },
      () => {
        lights(k, a, { parts: 2, frame: '#ebe6df' })
        sill(k, a, '#d9c5b1')
        if (!x) french(k, b)
        verge(k, top, 0.038, '#c4b1a2', 0.122, 0.083)
      }
    )
    // Cut each half of the old pitch at its valley, so its eaves
    // do not run through the new brickwork at either end.
    for (let i = 1; i < top.length; i++) {
      const [a, l] = top[i - 1],
        [b, r] = top[i]
      const pitch: Point[] = [
        [x + a, l, inset(l)],
        [x + a, high, centre],
        [x + b, high, centre],
        [x + b, r, inset(r)],
      ]
      face(
        k,
        pitch,
        coat('plain:#71675a'),
        pitch.map(([u, v, z]) => [2 * w - u, -Math.hypot(high - v, centre - z)])
      )
    }
    const nose: Point = [x + w / 2, h, d - 0.146],
      tail: Point = [x + w / 2, h, inset(h)]
    slope(k, s, [[x, y, d - 0.146], [x, y, inset(y)], tail, nose], shade, y)
    slope(k, s, [nose, tail, [x + w, y, inset(y)], [x + w, y, d - 0.146]], shade, y)
    ridge(k, [x + w / 2, h, d - 0.145], [x + w / 2, h, inset(h)], '#80593d')
  }
  const doubleDoor = opening(1.898, 2.106, 0.084, 2.203, 0.123)
  const bedroom = opening(1.879, 1.137, 3.612, 4.697)
  wall(
    k,
    s,
    [0, d],
    [0, join],
    { tops: y, base: -0.492, bands: [[7, red]], ops: [bedroom, doubleDoor] },
    () => {
      french(k, doubleDoor)
      lights(k, bedroom, { parts: 2, frame: '#ebe6df' })
      sill(k, bedroom, '#d9c5b1')
    }
  )
  utility(k, s, d)
  k.at(2 * w, 0, d, Math.PI, () => pipe(k, 0.158, -0.302, 4.822, 0.074, iron))
}
