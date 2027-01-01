import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel as face, windowGlass } from '../wallPanel'
import { coat, panel, shaded, soldiers, type Coat } from './homeFinish'
import { balustrade } from './homeModern'
import { dish } from './matthewsVillaParts'
import { along, pitched, sheet, walls, type P3 } from './placeParts'
import { frameAt } from './solidSpans'

// The houses and flats at the eastern end of Orchard Park share the same
// white casements and paired openings with contrasting spandrels.
export const stock = coat('gault:#d4b78b')
export const sky = coat('render:#9dbcd0')
const cobalt = 'render:#436f9b'
const white = 'enamel:#edece4'
const iron = 'metal:#353837'
const sill = 'castConcrete:#d6bc91'
export const slate = 'slate:#5e6066'
const eave = 8.317

// Slender iron panels at the three garden boundaries along Graham
// and Topper. The gaps in the plan are kept for the approaches.
export function* gardenRails(k: Kit, runs: Vec2[][]) {
  for (const line of runs) {
    along(k, line, 1.82, (w, _, last) => {
      k.box(-w / 2, 0.473, 0, 0.057, 1.257, 0.058, iron)
      if (last) k.box(w / 2, 0.473, 0, 0.057, 1.257, 0.058, iron)
      for (const y of [0.095, 1.052]) k.box(0, y, 0, w + 0.017, 0.033, 0.042, iron)
      const n = Math.round(w / 0.156)
      for (let i = 1; i < n; i++) k.box(w * (i / n - 0.5), 0.571, 0, 0.016, 0.951, 0.023, iron)
    })
    yield
  }
}

export function light(k: Kit, x: number, y: number, w = 1.198, h = 1.167, lights = 2, transom = false) {
  k.box(x, y, 0.029, w + 0.067, h + 0.076, 0.089, '#786b58')
  k.box(x, y, 0.081, w, h, 0.07, white)
  const span = (w - 0.061) / lights
  for (let i = 0; i < lights; i++)
    windowGlass(
      k,
      x + span * (i - (lights - 1) / 2),
      y,
      0.123,
      span - 0.078,
      h - 0.149,
      Math.round(4 * x + 11 * y)
    )
  if (transom) k.box(x, y - h * 0.164, 0.139, w - 0.068, 0.055, 0.048, white)
  k.box(x, y - h / 2 - 0.03, 0.084, w + 0.104, 0.061, 0.197, white)
}

export function paired(k: Kit, x: number, apron: Coat, tall = true, border = false) {
  const head = tall ? 5.086 : 4.731
  if (border) {
    for (const sign of [-1, 1])
      k.box(x + sign * 0.717, (head + 0.747) / 2, 0.02, 0.159, head - 0.747, 0.116, sill)
    k.box(x, head + 0.081, 0.019, 1.642, 0.164, 0.123, sill)
    k.box(x, 0.694, 0.034, 1.639, 0.13, 0.143, sill)
  }
  panel(k, x - 0.645, x + 0.645, 2.051, 3.164, 0.029, apron)
  light(k, x, 1.447, 1.246, 1.368)
  light(k, x, (head + 3.113) / 2, 1.246, head - 3.113, 2, tall)
}

// The projecting hood is hung from two ties on the taller houses.
export function door(
  k: Kit,
  x: number,
  colour = white,
  kind: 'squares' | 'single' | 'long' = 'squares',
  hood = true
) {
  k.box(x, 1.136, 0.035, 1.089, 2.242, 0.147, '#796851')
  k.box(x, 1.129, 0.119, 1.033, 2.21, 0.084, white)
  k.box(x, 1.113, 0.166, 0.91, 2.096, 0.047, colour)
  if (kind === 'long') {
    for (const s of [-1, 1]) windowGlass(k, x + 0.181 * s, 1.489, 0.199, 0.209, 1.017, 6)
  } else {
    for (const y of kind === 'squares' ? [1.083, 1.424, 1.765] : [1.723]) {
      k.box(x, y, 0.197, 0.202, 0.237, 0.032, '#a8a298')
      windowGlass(k, x, y, 0.221, 0.157, 0.179, 4)
    }
  }
  k.box(x, 0.85, 0.219, 0.305, 0.069, 0.048, iron)
  k.box(x - 0.366, 1.062, 0.223, 0.124, 0.052, 0.068, 'metal:#756958')
  k.box(x, 0.022, 0.199, 1.146, 0.124, 0.474, 'castConcrete:#ab9d89')
  k.box(x + 0.731, 1.896, 0.077, 0.139, 0.253, 0.171, iron)
  k.box(x + 0.731, 1.9, 0.161, 0.118, 0.136, 0.106, '#f5e8c8')
  if (!hood) return
  const hung = kind !== 'single'
  k.box(x, 2.412, 0.45, hung ? 1.593 : 1.786, 0.161, 0.963, white)
  k.box(x, 2.518, 0.474, hung ? 1.676 : 1.837, 0.057, 1.045, 'metal:#736956')
  if (hung)
    for (const s of [-1, 1]) k.rod(x + 0.514 * s, 2.94, 0.017, x + 0.514 * s, 2.537, 0.865, 0.023, iron, 5)
}

export function pipe(k: Kit, x: number, h = eave) {
  k.box(x, h / 2, 0.104, 0.085, h + 0.092, 0.086, iron)
  k.box(x, h - 0.094, 0.175, 0.088, 0.12, 0.247, iron)
}

// Cross-braced steelwork outside the glazed French doors. It stands
// proud of the closed casements on both faces at the street corners.
export function juliet(k: Kit, x: number, w = 2.37, bars = false) {
  const half = w / 2 + 0.083
  for (const y of [0.269, 3.011, 5.895]) {
    light(k, x, y + 1.054, w, 2.038, 4)
    balustrade(k, x - half, x + half, y, 0.318, bars ? 'bars' : 'glass:#343735', 1.068)
    k.box(x, y + 0.024, 0.312, 2 * half, 0.054, 0.066, iron)
    for (const n of [-2, -1, 0, 1, 2]) k.box(x + (n * half) / 2, y + 0.544, 0.317, 0.038, 1.075, 0.044, iron)
    for (const s of [-1, 1]) {
      k.box(x + s * half, y + 1.068, 0.151, 0.051, 0.053, 0.343, iron)
      for (const t of [0, 1])
        k.rod(x, y + 0.064 + t * 0.962, 0.344, x + (s * half) / 2, y + 1.026 - t * 0.962, 0.344, 0.016, iron, 4)
    }
  }
}

// Ground projections and the canopy posts are solid in the place plans.
export function stair(k: Kit, x: number, out: number, broad = false) {
  const w = broad ? 5.332 : 3.211,
    high = 10.017
  k.box(x, high / 2 - 0.058, out / 2 - 0.602, w, high + 0.116, out + 1.204, cobalt)
  k.box(x, high + 0.023, out / 2 - 0.599, w + 0.137, 0.129, out + 1.353, 'metal:#6c6a63')
  k.at(x, 0, out, 0, () => {
    const span = broad ? 1.138 : 0.59
    light(k, 0, 4.194, span, 1.938, broad ? 2 : 1, true)
    light(k, 0, 7.102, span, 1.942, broad ? 2 : 1, true)
    panel(k, -span / 2, span / 2, 5.147, 6.106, 0.026, stock)
    if (broad)
      for (const sign of [-1, 1])
        for (const y of [1.722, 4.421, 7.319]) light(k, 1.876 * sign, y, 0.492, 0.571, 1)
    k.box(0, 1.317, 0.022, 1.607, 2.566, 0.134, white)
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 4; i++) windowGlass(k, 0.635 * sign, 0.398 + 0.513 * i, 0.098, 0.247, 0.46, 2)
      k.box(1.123 * sign, 1.034, 0.928, 0.423, 2.295, 0.429, cobalt)
      k.box(1.123 * sign, 2.32, 0.928, 0.125, 0.601, 0.119, iron)
    }
    windowGlass(k, 0, 2.401, 0.101, 1.464, 0.236, 3)
    windowGlass(k, 0, 1.86, 0.099, 0.128, 0.237, 2)
    k.box(-0.369, 1.049, 0.133, 0.099, 0.054, 0.077, iron)
    k.box(0, 0.036, 0.381, 1.752, 0.176, 0.859, sill)
    k.box(0, 2.619, 0.668, 2.635, 0.18, 1.411, white)
    k.box(0, 2.757, 0.681, 2.76, 0.101, 1.478, 'metal:#635e59')
    k.box(0, 2.498, 0.933, 0.211, 0.083, 0.179, '#f9efcd')
  })
}

// Each eave ends on its own point of the ridge. The short hips at the
// ends repeat one point, and the inner corners have a common valley.
export function roof(k: Kit, ring: Vec2[], crests: Vec2[], high = 9.892, low = eave) {
  const at = ([x, z]: Vec2, y: number): P3 => [x, y, z]
  ring.forEach((a, i) => {
    const j = (i + 1) % ring.length,
      b = ring[j]
    sheet(k, [at(a, low), at(b, low), at(crests[j], high), at(crests[i], high)], slate)
    k.rod(...at(a, low), ...at(b, low), 0.083, iron, 6)
    k.rod(...at(a, low - 0.122), ...at(b, low - 0.122), 0.097, white, 5)
  })
}

export function band(k: Kit, w: number, base: number, lower: Coat = sky) {
  panel(k, -w / 2, w / 2, base, 6.046, 0, lower)
  panel(k, -w / 2, w / 2, 6.046, eave, 0, stock)
  k.box(0, 6.061, 0.013, w + 0.027, 0.111, 0.092, sill)
}

export function rear(k: Kit, w: number, n: number) {
  for (let i = 0; i < n; i++)
    for (const y of [1.46, 4.18, 7.054]) light(k, w * ((i + 0.5) / n - 0.5), y, 1.069, 1.186)
}

// Near-mirrored L-shaped blocks at 55–65 Graham and 42–52 Topper.
// The service wall steps twice behind the Graham stair only.
export function turnFlats(k: Kit, site: Feature) {
  const east = site.id === 'w869928211'
  const ring = site.points.filter((_, i) => !east || i < 6 || i > 10)
  const side = east ? 6 : 4
  const [x, z] = ring[5],
    [a, b] = ring[east ? 6 : 0]
  const point = frameAt([x, z], Math.atan2(z - b, a - x))
  const valley = point(east ? 16.49 : 3.107, -3.298)
  const far = point(east ? 3.23 : 17.171, -3.298)
  const wing = point(east ? 16.49 : 3.107, -8.156)
  roof(
    k,
    ring,
    east ? [wing, valley, valley, valley, far, far, valley, wing] : [far, far, valley, wing, wing, valley],
    9.985
  )
  walls(
    k,
    site,
    eave,
    ({ w }, base, i) => {
      if (i !== 5 && i !== side) {
        panel(k, -w / 2, w / 2, base, eave, 0, stock)
        if (w > 3) rear(k, w, Math.round(w / 3.304))
        return
      }
      band(k, w, base)
      const u = (s: number) => ((i === 5) === east ? 1 : -1) * (s - w / 2)
      const end = (s: number) => u(w - s)
      if (i === 5) {
        for (const x of [u(6.629), u(8.775)]) {
          paired(k, x, stock)
          light(k, x, 7.069)
        }
        const outer = end(2.274),
          inner = u(2.184)
        panel(k, Math.min(end(0), end(3.62)), Math.max(end(0), end(3.62)), base, 6.047, 0.024, stock)
        panel(k, inner - 1.324, inner + 1.324, base, 6.047, 0.024, stock)
        juliet(k, outer)
        juliet(k, inner)
        if (east) for (const y of [2.692, 5.279, 7.484]) dish(k, end(0.598), y)
        for (const y of [1.584, 4.457, 7.323]) light(k, end(4.971), y, 0.56, 0.558, 1)
        stair(k, east ? u(12.299) : end(7.617), east ? 0.811 : 0.585)
        pipe(k, u(4.94))
        pipe(k, u(10.511))
      } else {
        const x = end(2.339)
        panel(k, Math.min(end(0), end(3.68)), Math.max(end(0), end(3.68)), base, 6.047, 0.024, stock)
        juliet(k, x)
        for (const d of [6.749, 9.072]) {
          paired(k, end(d), stock)
          light(k, end(d), 7.069)
        }
        pipe(k, u(0.182))
      }
    },
    ring
  )
}

// Glazed dormers sit on the slope with the cheek boards cut at its pitch.
// A shallow projecting cap stands above the white fascia.
export function dormer(k: Kit, x: number, eaves: number, ridge: number, depth: number) {
  const dist = 0.52
  const slope = (ridge - eaves) / (depth / 2)
  const b = eaves + dist * slope - 0.016,
    t = b + 1.558,
    d = (t - b) / slope
  k.at(x, 0, -dist, 0, () => {
    k.box(0, (t + b) / 2, 0, 1.442, t - b, 0.052, '#958f7f')
    for (const s of [-1, 1]) {
      const edge: P3[] = [
        [s * 0.721, b, 0],
        [s * 0.721, t, -d],
        [s * 0.721, t, 0],
      ]
      sheet(k, s === 1 ? edge : edge.reverse(), '#89867b')
    }
    light(k, 0, b + 0.758, 1.094, 1.128)
    k.box(0, t, -d / 2, 1.548, 0.154, d + 0.244, white)
    k.box(0, t + 0.103, -d / 2, 1.654, 0.085, d + 0.336, 'metal:#827c74')
  })
}

export function lintel(k: Kit, x: number, y: number, w: number) {
  const l = x - w / 2,
    r = x + w / 2
  soldiers(
    k,
    [
      [l, y, 0.024],
      [r, y, 0.024],
      [r, y + 0.198, 0.024],
      [l, y + 0.198, 0.024],
    ],
    coat('brick:#af8263'),
    0.198,
    l,
    r
  )
}

export function framed(k: Kit, x: number, y: number, w = 1.248, h = 1.332) {
  light(k, x, y, w, h)
  for (const s of [-1, 1]) {
    k.box(x + (w / 2 + 0.101) * s, y, 0.019, 0.142, h + 0.237, 0.089, sill)
    k.box(x, y + (h / 2 + 0.079) * s, 0.021, w + 0.087, 0.153, 0.095, sill)
  }
}

export function porch(k: Kit, x: number, colour: string) {
  k.at(x, 0, 0, 0, () => {
    panel(k, -1.298, 1.298, -0.077, 3.674, 1.162, stock)
    for (const s of [-1, 1]) {
      k.at(s * 1.298, 0, 0, (s * Math.PI) / 2, () =>
        panel(k, Math.min(0, -s * 1.162), Math.max(0, -s * 1.162), -0.077, 3.674, 0, stock)
      )
    }
    k.box(0, 2.512, 0.595, 2.688, 0.16, 1.269, sill)
    k.box(0, 3.699, 0.585, 2.719, 0.094, 1.25, 'metal:#8c8575')
    k.at(0, 0, 1.162, 0, () => {
      door(k, 0, colour, 'long', false)
      pipe(k, 1.054, 3.512)
    })
  })
}

// Pitched stock terraces on Topper, Graham and Chambers use the same
// square side lights. Only the road face and exposed ends are direct references.
export function terrace(
  k: Kit,
  site: Feature,
  front: number,
  eaves: number,
  ridge: number,
  facade: (w: number, base: number, depth: number) => void,
  {
    hips = [0, 0],
    finish = slate,
    end,
    colour = stock,
    rearBays,
    garage,
  }: {
    hips?: [number, number]
    finish?: string
    end?: number
    colour?: Coat
    rearBays?: number
    garage?: string
  } = {}
) {
  const points = site.points
  const side = (i: number) => {
    const [x, z] = points[i % 4],
      [a, b] = points[(i + 1) % 4]
    return Math.hypot(a - x, b - z)
  }
  const span = (side(front + 1) + side(front + 3)) / 2
  walls(k, site, eaves, ({ w }, base, i) => {
    if (i === front) {
      facade(w, base, span)
      k.at(0, 0, -span / 2, 0, () =>
        pitched(k, {
          w: w / 2,
          d: span / 2,
          eaves,
          ridge,
          hips,
          finish,
          wall: colour === sky ? stock.tint : colour.tint,
          verge: 0.022,
          over: 0.178,
          trim: end === undefined ? '#686866' : '#e9e6dc',
        })
      )
      if (end === undefined)
        k.box(0, eaves - ((ridge - eaves) * 0.356) / span - 0.043, 0.204, w, 0.159, 0.042, white)
      return
    }
    panel(k, -w / 2, w / 2, base, eaves, 0, colour)
    if (i % 2 === front % 2) {
      const count = rearBays ?? Math.round(w / 3.363)
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5)
        if (garage) {
          garageDoor(k, x, Math.min(2.496, w / count - 0.436), garage)
          light(k, x, 4.239, 0.665, 1.188, 1)
        } else for (let y = 1.453; y < eaves - 0.227; y += 2.806) light(k, x, y)
      }
    }
    if (i === end) {
      for (let y = 1.528; y < ridge - 1.137; y += 2.735) light(k, 0, y, 0.704, 0.912, 1)
    }
  })
}

export function garageDoor(k: Kit, x: number, w: number, finish = white, lock = 0.626) {
  k.box(x, 1.083, 0.03, w + 0.132, 2.278, 0.09, '#80735e')
  k.box(x, 1.068, 0.081, w, 2.144, 0.046, finish)
  const n = Math.round(w / 0.136)
  for (let j = 1; j < n; j++)
    face(k, x + w * (j / n - 0.5), 1.063, 0.119, 0.012, 2.136, finish === white ? '#a7aaa5' : '#64717e')
  k.box(x, 2.246, 0.077, w + 0.229, 0.099, 0.167, white)
  k.box(x, lock, 0.152, 0.077, 0.096, 0.089, iron)
}

// Double-fronted end houses with a pair of dormers, visible from both
// Graham Road's service court and opposite Topper Street.
export function doubleFront(k: Kit, site: Feature, edge: number, colour: string) {
  const eaves = 5.623,
    ridge = 9.532
  terrace(
    k,
    site,
    edge,
    eaves,
    ridge,
    (w, b, depth) => {
      panel(k, -w / 2, w / 2, b, eaves, 0, stock)
      k.box(0, 3.137, 0.029, w + 0.021, 0.119, 0.077, sill)
      door(k, 0, colour)
      framed(k, 0, 4.086, 1.136, 1.295)
      for (const s of [-1, 1]) {
        const x = w * 0.319 * s
        framed(k, x, 1.423, 1.236, 1.447)
        framed(k, x, 4.086, 1.233, 1.291)
        dormer(k, x, eaves, ridge, depth)
        pipe(k, (w / 2 - 0.163) * s, eaves)
      }
      const pitch = Math.atan2(ridge - eaves, depth / 2)
      k.box(0, eaves + (ridge - eaves) * 0.483, -depth * 0.227, 1.013, 0.106, 1.327, 'metal:#514c45', pitch)
      k.box(
        0,
        eaves + (ridge - eaves) * 0.483 + 0.068,
        -depth * 0.227 + 0.064,
        0.852,
        0.038,
        1.158,
        'glass:#6e787f',
        pitch
      )
    },
    { end: edge === 1 ? 0 : site.id === 'w869928214' ? 3 : 1 }
  )
}

export function blueFront(
  k: Kit,
  site: Feature,
  edge: number,
  hand: number,
  colour: Coat,
  paint: string,
  ridge = 11.158
) {
  terrace(k, site, edge, eave, ridge, (w, b) => {
    band(k, w, b, colour)
    const x = hand * (w / 2 - 1.443)
    door(k, x, paint, 'long')
    light(k, x, 4.272, 0.612, 0.558, 1)
    paired(k, -x, colour === stock ? sky : stock, false, true)
    for (const s of [-1, 1]) light(k, s * w * 0.244, 7.003, 1.219, 1.195)
    if (hand === 1) pipe(k, w / 2 - 0.156)
  })
}

// A terrace of closed garage doors. Depth and width follow the mapped
// footprint. In a gabled range the ridge runs towards the doors.
export function garage(
  k: Kit,
  site: Feature,
  front: number,
  bays: number,
  along = true,
  hipped = false,
  clay = false
) {
  const b = site.points[front],
    a = site.points[(front + 3) % 4]
  const depth = Math.hypot(a[0] - b[0], a[1] - b[1])
  walls(k, site, 2.457, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, 2.457, 0, stock)
    if (i !== front) return
    const span = (along ? w : depth) / 2,
      half = (along ? depth : w) / 2
    k.at(0, 0, -depth / 2, along ? 0 : Math.PI / 2, () =>
      pitched(k, {
        w: span,
        d: half,
        eaves: 2.457,
        ridge: clay ? 4.613 : 4.496,
        hips: hipped ? [Math.min(span - 0.089, half), Math.min(span - 0.089, half)] : [0, 0],
        finish: clay ? coat('plain:#935c49').tint : slate,
        wall: stock.tint,
        over: 0.141,
        verge: 0.125,
      })
    )
    for (let j = 0; j < bays; j++)
      garageDoor(k, w * ((j + 0.5) / bays - 0.5), Math.min(2.472, w / bays - 0.302))
    for (const s of [-1, 1]) pipe(k, s * (w / 2 - 0.09), 2.476)
  })
}

// The light falls off towards the back of each covered bay. Draw the
// rear wall at the same setback as the cut used by the walking map.
export function carport(k: Kit, l: number, r: number, base: number, h: number, d: number, wall: Coat) {
  const inner = shaded(wall, 0.61)
  for (const side of [-1, 1]) {
    k.at(side > 0 ? l : r, 0, 0, (side * Math.PI) / 2, () =>
      panel(k, Math.min(0, d * side), Math.max(0, d * side), base, h, 0, inner, 0, 0.75, 1)
    )
  }
  panel(k, l, r, base, h, -d, shaded(wall, 0.39))
  k.box((l + r) / 2, h + 0.045, -d / 2, r - l, 0.09, d, '#9d9c96')
}
