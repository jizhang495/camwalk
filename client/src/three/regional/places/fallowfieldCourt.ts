import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel, soldiers, type Coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, glazed, pitched, sheet, threshold, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { head, paving, rails, span } from './plans/fallowfieldCourt'

// D10 B262. Both doors are visible from the bend. The floor over the
// drive links the short red-brick wings between the buff end houses.
// https://www.rightmove.co.uk/house-prices/details/9190ea37-071f-4e4b-8cf3-fa80b5cae1fe
// https://www.rightmove.co.uk/house-prices/details/ccd9d47a-6e72-4f38-a5a0-353439e5bc8a
// https://democracy.cambridge.gov.uk/Data/Planning/20061108/Agenda/Item%203.4%20-%20060821FUL%2039%20%E2%80%93%2042%20Fallowfield.pdf
const gold = coat('gault:#bb926b:#cda57a:0.37')
const red = coat('brick:#9c5741:#bb7c57:0.48')
const brown = 'enamel:#482e28',
  sill = 'brick:#7d4d3d',
  tile = 'slate:#74685b'
const low = 5.731,
  high = 8.396,
  bridge = 8.117

function at([x, z]: Vec2, y: number): P3 {
  return [x, y, z]
}
function part(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}

// From the two front corners to the corresponding rear pair. At the
// drive the rear gable moves along the frontage with the road below.
function roof(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, e: number, h: number, wall: Coat) {
  const l = at(part(a, d, 0.5), h),
    r = at(part(b, c, 0.5), h)
  sheet(k, [at(a, e), at(b, e), r, l], tile)
  sheet(k, [at(c, e), at(d, e), l, r], tile)
  sheet(k, [at(d, e), at(a, e), l], wall.tint)
  sheet(k, [at(b, e), at(c, e), r], wall.tint)
  k.rod(...l, ...r, 0.086, 'matte:#675b50', 6)
  for (const [p, q] of [
    [a, b],
    [c, d],
  ])
    k.rod(...at(p, e - 0.026), ...at(q, e - 0.026), 0.091, brown, 6)
}
function step(k: Kit, a: Vec2, b: Vec2, e: number) {
  sheet(k, [at(a, e), at(b, e), at(b, high), at(a, high)], red.tint)
}
function leaf(k: Kit, l: number, r: number, y: number, h: number, brick: Coat) {
  k.box((l + r) / 2, (y + h) / 2, -0.082, r - l + 0.022, h - y, 0.157, brick.tint)
  panel(k, l, r, y, h, 0, brick)
  if (y < 0.14) k.box((l + r) / 2, 0.081, 0.009, r - l, 0.149, 0.019, sill)
}

function light(k: Kit, x: number, w: number, floor: number, h = 1.205) {
  const y = floor * 2.746 + 2.163
  glazed(k, x, y - h, w, h, {
    frame: brown,
    lights: w < 0.898 ? 1 : 2,
    sill,
    glass: floor ? 'glass:#776d64' : 'glass:#595558',
  })
  soldiers(
    k,
    [
      [x - w / 2, y, 0.023],
      [x + w / 2, y, 0.023],
      [x + w / 2, y + 0.182, 0.023],
      [x - w / 2, y + 0.182, 0.023],
    ],
    red,
    0.182,
    x - w / 2,
    x + w / 2
  )
}

// A double door with one narrower leaf. The pitched porch has a small
// pane of roof glazing, on the same slope as the surrounding tiles.
function entrance(k: Kit, x: number, y: number, paint: string) {
  k.at(x, y, 0, 0, () => {
    k.box(0, 1.127, 0.034, 1.745, 2.281, 0.095, paint)
    for (const u of [-0.552, 0.303]) {
      const w = u < 0 ? 0.431 : 0.735
      k.box(u, 1.565, 0.092, w, 0.956, 0.019, 'glass:#636b67')
      k.box(u, 0.587, 0.088, w, 0.828, 0.025, paint)
    }
    k.box(-0.208, 1.124, 0.097, 0.023, 2.242, 0.027, brown)
    k.box(-0.108, 1.092, 0.144, 0.035, 0.247, 0.064, 'metal:#b2aba2')
    k.box(-0.554, 0.889, 0.116, 0.317, 0.061, 0.023, 'metal:#9c978a')
    k.box(1.014, 1.264, 0.044, 0.189, 0.216, 0.107, 'enamel:#c9c0ad')
    const strip = (width: number, a: number, b: number, lift: number, finish: string) => {
      const edge = (z: number) => 3.939 - z * 0.881 + lift
      sheet(
        k,
        [
          [-width, edge(b), b],
          [width, edge(b), b],
          [width, edge(a), a],
          [-width, edge(a), a],
        ],
        finish
      )
    }
    strip(1.292, -0.035, 1.558, 0, tile)
    strip(0.562, 0.361, 0.927, 0.018, brown)
    strip(0.519, 0.412, 0.889, 0.034, 'glass:#7b8780')
    for (const s of [-1, 1]) {
      const u = s * 1.211
      k.rod(u, 2.146, 0.014, u, 2.588, 1.414, 0.041, brown, 5)
      k.rod(u, 2.596, -0.022, u, 2.596, 1.536, 0.056, brown, 5)
      k.rod(u, 3.934, 0.004, u, 2.581, 1.542, 0.048, brown, 5)
    }
    k.box(0, 2.548, 1.561, 2.651, 0.122, 0.088, brown)
  })
}

function balcony(k: Kit, x: number, y: number, w: number, fromGround = false) {
  const rail = 'metal:#9a9081',
    screen = 'matte:#b1a684'
  glazed(k, x, y + 0.078, w * 0.699, 2.027, { frame: brown, sill, glass: 'glass:#8b969a' })
  k.box(x, y, 0.641, w + 0.123, 0.147, 1.388, brown)
  k.box(x, y + 0.522, 1.261, w - 0.054, 0.724, 0.018, screen)
  for (const side of [-1, 1]) {
    const u = x + (side * w) / 2
    const foot = fromGround ? -0.172 : y
    k.box(u, (y + 2.621 + foot) / 2, 1.249, 0.113, y + 2.621 - foot, 0.113, brown)
    k.box(u, y + 0.522, 0.634, 0.019, 0.724, 1.131, screen)
    k.box(u, y + 1.053, 0.643, 0.046, 0.057, 1.283, rail)
  }
  k.box(x, y + 1.053, 1.278, w, 0.059, 0.056, rail)
  k.box(x, y + 0.547, 1.279, 0.037, 0.957, 0.039, rail)
  k.at(x, 0, 0.632, -Math.PI / 2, () =>
    pitched(k, {
      w: 0.776,
      d: w / 2 + 0.051,
      eaves: y + 2.617,
      ridge: y + 3.366,
      over: 0.156,
      verge: 0.095,
      finish: tile,
      wall: brown,
      trim: brown,
    })
  )
}

function blueEntrance(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const seam = 0.623
  const left = part(b, c, seam),
    rear = part(a, d, seam)
  roof(k, b, left, rear, a, low, 8.196, gold)
  roof(k, left, c, d, rear, high, 11.326, red)
  step(k, rear, left, low)
  walls(k, site, high, (face, base, i) => {
    const w = face.w
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 1) {
        leaf(k, 0, w * seam, base, low, gold)
        leaf(k, w * seam, w, base, high, red)
        light(k, 1.826, 1.328, 0)
        balcony(k, 1.84, 2.735, 2.243, true)
        for (const level of [0, 1]) light(k, 4.199, 0.615, level)
        const x = 6.137
        entrance(k, x, threshold(k, site, face, x - w / 2), 'enamel:#34527d')
        light(k, x, 1.024, 1, 0.506)
        for (const level of [0, 1, 2]) {
          light(k, 8.997, level === 0 ? 0.738 : 1.189, level)
          if (level < 2) light(k, 10.972, 0.503, level)
        }
        balcony(k, 11.432, 5.449, 1.894)
        for (const u of [4.89, 7.87]) k.rod(u, base, 0.077, u, low, 0.077, 0.052, brown, 7)
      } else if (i === 3) {
        const joint = w * (1 - seam)
        leaf(k, 0, joint, base, high, red)
        leaf(k, joint, w, base, low, gold)
        for (const x of [1.293, 3.644, 6.046, 8.697, 11.328]) {
          for (const level of x < joint ? [0, 1, 2] : [0, 1]) light(k, x, 1.279, level)
        }
      } else if (i === 0) {
        leaf(k, 0, w, base, low, gold)
        for (const level of [0, 1]) light(k, 1.706, 0.711, level)
      } else leaf(k, 0, w, base, high, red)
    })
  })
}

// The inset grille sits against each reveal. Keep the open carriageway,
// including the turn to the rear and every point on the mapped centre line.
function through(k: Kit, site: Feature) {
  sheet(
    k,
    span
      .slice()
      .reverse()
      .map((p) => at(p, head)),
    'matte:#bdb7ab'
  )
  walls(
    k,
    site,
    head,
    ({ w }, base, i) => {
      if (i !== 1 && i !== 3) return
      k.at(0, 0, 0, Math.PI, () => {
        leaf(k, -w / 2, w / 2, base, head, red)
        k.box(0, head - 0.129, 0.079, 1.161, 0.073, 0.139, 'light:#ebdebf')
        const side = i === 3 ? -1 : 1
        const x = side * (w / 2 - 1.12)
        for (const y of [0.231, 1.903]) k.box(x, y, 0.106, 1.529, 0.061, 0.054, brown)
        for (let j = 0; j <= 11; j++) k.box(x + (j - 5.5) * 0.134, 1.058, 0.111, 0.027, 1.895, 0.027, brown)
      })
    },
    span
  )
}

function redEntrance(k: Kit, site: Feature) {
  const [a, b, c, d, e, f, g, h, i, j] = site.points
  const roofBreak = part(b, c, 0.486),
    rear = part(b, c, 0.251),
    front = part(f, g, 0.472)
  roof(k, d, e, roofBreak, c, bridge, 10.142, red)
  roof(k, f, front, rear, roofBreak, high, 11.053, red)
  roof(k, front, g, b, rear, low, 8.539, gold)
  roof(k, h, i, j, a, low, 8.402, gold)
  step(k, front, rear, low)
  walls(k, site, high, (face, base, n) => {
    const w = face.w
    k.at(-w / 2, 0, 0, 0, () => {
      if (n === 1) {
        const a = w * 0.251,
          b = w * 0.486
        leaf(k, 0, a, base, low, gold)
        leaf(k, a, b, base, high, red)
        leaf(k, b, 7.524, base, bridge, red)
        leaf(k, 7.524, 10.784, head, bridge, red)
        leaf(k, 10.784, w, base, bridge, red)
        for (const x of [1.462, 4.141, 6.487, 9.292]) {
          for (const level of x < 2 ? [0, 1] : x > 8 ? [1, 2] : [0, 1, 2]) light(k, x, 1.147, level)
        }
      } else if (n === 3) {
        leaf(k, 0, 1.132, base, bridge, red)
        leaf(k, 1.132, 4.393, head, bridge, red)
        leaf(k, 4.393, w, base, bridge, red)
        light(k, 0.54, 0.463, 0)
        for (const level of [1, 2]) light(k, 1.381, 0.562, level)
        for (const level of [0, 1]) light(k, 5.898, 1.478, level)
        balcony(k, 5.924, 5.417, 2.237)
      } else if (n === 5) {
        const x = w * 0.472
        leaf(k, 0, x, base, high, red)
        leaf(k, x, w, base, low, gold)
        for (const level of [0, 1, 2]) light(k, 1.121, 0.709, level)
        const door = 4.494
        entrance(k, door, threshold(k, site, face, door - w / 2), 'enamel:#963a38')
        light(k, door, 0.958, 1, 0.544)
        k.rod(x, base, 0.062, x, low, 0.062, 0.053, brown)
      } else if (n === 7 || n === 9) {
        leaf(k, 0, w, base, low, gold)
        for (const x of [1.422, 4.248, 6.357])
          for (const level of [0, 1]) light(k, x, x > 4.4 ? 0.682 : 1.273, level)
        k.rod(0.238, base, 0.059, 0.238, low, 0.059, 0.051, brown)
      } else if (n === 4) leaf(k, 0, w, base, high, red)
      else if (n === 2) leaf(k, 0, w, base, bridge, red)
      else leaf(k, 0, w, base, low, gold)
    })
  })
  through(k, site)
}

export default {
  homes: { w135975530: blueEntrance, w135975531: redEntrance },
  *paint(k) {
    yield* paintYard(k, paving)
    for (const [index, line] of rails.entries()) {
      const wood = index === 0 ? 'matte:#d9cdbc' : 'matte:#6f6453'
      along(k, line, 1.811, (w, _, last) => {
        k.box(0, 0.522, 0, w, 0.077, 0.081, wood)
        k.box(-w / 2, 0.213, 0, 0.082, 0.674, 0.082, wood)
        if (last) k.box(w / 2, 0.213, 0, 0.082, 0.674, 0.082, wood)
      })
    }
  },
} satisfies Place
