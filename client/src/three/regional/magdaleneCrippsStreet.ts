import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { soldiers } from './catharineParts'
import { archedWall } from './clareCourtParts'
import { board, door, onFront, pipe, sash, slope, stack, wall, type Leaf } from './gwydirParts'
import { sheet as painted } from './homeFinish'
import { kingsleyBay, kingsleySteps, villaSteps } from './magdaleneCrippsPlan'
import {
  band,
  blueSlate,
  boards,
  brick,
  joints,
  leads,
  levels,
  oak,
  oakLight,
  oldYellow,
  redBrick,
  side,
  stone,
  white,
  yellow,
  type Bands,
  type Item,
  type Point,
  type Site,
} from './magdaleneCrippsParts'

// The street range of Cripps Court: No. 1 and No. 3 Chesterton Road, two Victorian villas,
// and the entrance of 2003 to 2005 between them.
//
// Seen: Freeland Rees Roberts's photographs of 2005 in the RIBA directory,
// https://find-an-architect.architecture.com/freeland-rees-roberts-architects/cambridge/cripps-court-magdalene-college-cambridge ,
// for the whole front, the entrance on the college's page of June 2025,
// https://www.magd.cam.ac.uk/visitors-and-conferencing/conferences , and No. 3 on 31 March 2000,
// http://www.cambridge2000.com/cambridge2000/html/0003/P3310387.html .
// Measured: ridges, eaves and stacks in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the sides and backs of the villas, and the colour of the bricks out of the sun.
const lime = '#d8cdb4',
  iron = '#1f2224',
  black = '#23262a'

/** White sash with one pane in each half, under a flat arch of cut brick, over a stone sill. */
const pane = (
  at: number,
  w: number,
  low: number,
  top: number,
  { lights = 1, head = true, blind = 0 } = {}
): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.11,
  paint: (k, o, own) => {
    sash(k, o, { frame: white, lights, blind: blind || undefined })
    if (head) soldiers(k, at - w / 2 - 0.1, at + w / 2 + 0.1, top, { ...own, gain: own.gain * 1.06 }, { high: 0.24, joint: '#c3b48e' }) // prettier-ignore
    k.box(at, low - 0.06, 0.02, w + 0.2, 0.11, 0.2, lime)
  },
})
const leafDoor = (at: number, w: number, low: number, top: number, look: Leaf): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.14,
  paint: (k, o) => door(k, o, { step: false, ...look }),
})

/** A flight up to a door, with a brick wall and a rail on each side. */
function flight(
  k: Kit,
  s: Site,
  at: number,
  w: number,
  near: number,
  out: number,
  kerb: number,
  floor: number,
  rail: boolean
) {
  const foot = s.grade(at, near + out + 0.2),
    n = Math.max(3, Math.round((floor - foot) / 0.17)),
    land = 0.7,
    run = (out - land) / n
  k.box(at, (floor + foot) / 2 - 0.2, near + land / 2, w, floor - foot + 0.4 - 0.02, land, '#b9b0a0')
  for (let i = 0; i < n; i++) {
    const y = floor - (i * (floor - foot)) / n
    k.box(at, (y - 0.17 + foot - 0.4) / 2, near + land + (i + 0.5) * run, w, y - 0.17 - foot + 0.4, run + 0.002, '#b9b0a0') // prettier-ignore
    k.box(at, y - 0.19, near + land + (i + 0.5) * run + 0.015, w - 0.01, 0.045, run + 0.02, '#c7beac')
  }
  const slant = Math.atan2(floor - foot, out - land)
  for (const t of [-1, 1]) {
    const x = at + t * (w / 2 + kerb / 2)
    // The side walls follow the slope of the treads.
    const prof: Vec2[] = [
      [near, floor + 0.12],
      [near + land, floor + 0.12],
      [near + out, foot + 0.25],
    ]
    for (const u of [-kerb / 2, kerb / 2]) {
      const p = (z: number, y: number): Point => [x + u, y, z]
      for (let i = 1; i < 3; i++) {
        const [[z0, y0], [z1, y1]] = [prof[i - 1], prof[i]]
        const uv: Vec2[] = [[z0, foot - 0.4], [z1, foot - 0.4], [z1, y1], [z0, y0]] // prettier-ignore
        const c = [p(z0, foot - 0.4), p(z1, foot - 0.4), p(z1, y1), p(z0, y0)]
        for (const [a, b, d] of [[0, 1, 2], [0, 2, 3]]) // prettier-ignore
          k.tri(c[a], c[b], c[d], yellow.tint, [uv[a], uv[b], uv[d]], [yellow.gain * 0.95, yellow.gain * 0.95, yellow.gain * 0.95]) // prettier-ignore
      }
    }
    k.box(x, foot, near + out, kerb, 0.75, 0.02, yellow.tint)
    k.box(x, floor + 0.15, near + land / 2, kerb + 0.08, 0.08, land, lime)
    k.box(x, (floor + foot + 0.37) / 2 + 0.03, near + (land + out) / 2, kerb + 0.08, 0.08, Math.hypot(out - land, floor - foot - 0.13), lime, slant) // prettier-ignore
    if (!rail) continue
    const y = (z: number) => (z < near + land ? floor + 0.18 : floor + 0.18 - ((z - near - land) * (floor - foot - 0.13)) / (out - land)) // prettier-ignore
    k.rod(x, y(near) + 0.8, near + 0.05, x, y(near + land) + 0.8, near + land, 0.025, iron, 6)
    k.rod(x, y(near + land) + 0.8, near + land, x, y(near + out) + 0.8, near + out - 0.05, 0.025, iron, 6)
    for (let z = near + 0.12; z < near + out; z += 0.2) k.box(x, y(z) + 0.4, z, 0.022, 0.8, 0.022, iron)
    k.box(x, y(near + out) + 0.42, near + out - 0.05, 0.05, 0.95, 0.05, iron)
  }
}

// ---------------------------------------------------------------- No. 3

function bay(k: Kit, s: Site, x: number, at: (odn: number) => number, base: number) {
  const { w, front, d } = kingsleyBay
  const ring: Vec2[] = [
      [x - w / 2, 0],
      [x - front / 2, d],
      [x + front / 2, d],
      [x + w / 2, 0],
    ],
    top = at(19.0)
  const bands: Bands = [[99, yellow]]
  ring.slice(1).forEach((b, i) => {
    const a = ring[i],
      n = Math.hypot(b[0] - a[0], b[1] - a[1]),
      wide = i === 1 ? 1 : 0.56
    side(k, s, a, b, {
      tops: top,
      bands,
      items: [
        pane(n / 2, wide, Math.max(at(10.95), base + 0.3), at(12.3), { head: false }),
        pane(n / 2, wide, at(13.4), at(15.35), { head: false }),
        pane(n / 2, wide, at(16.75), at(18.55), { head: false }),
      ],
    }, () => {
      const over = i === 1 ? 0.1 : 0.05
      // Sill courses on small blocks, and a cornice under the lead.
      for (const [y, h, out] of [[12.75, 0.2, 0.1], [13.25, 0.13, 0.13], [16.1, 0.2, 0.13], [16.6, 0.14, 0.13]] as const) // prettier-ignore
        band(k, -over, n + over, at(y) - h / 2, at(y) + h / 2, out, lime)
      band(k, -over, n + over, top - 0.05, top + 0.12, 0.1, lime)
      band(k, -over - 0.05, n + over + 0.05, top + 0.12, top + 0.3, 0.19, lime)
      if (i === 1) for (const u of [0.15, n - 0.15]) for (const y of [13.12, 16.47]) k.box(u, at(y), 0.05, 0.16, 0.12, 0.14, lime) // prettier-ignore
    }) // prettier-ignore
  })
  // Lead roof, rising a little to the wall.
  const y = top + 0.31,
    o = 0.2,
    f: Point[] = [
      [x - w / 2 - o, y, 0.02],
      [x - front / 2 - o * 0.6, y, d + o],
      [x + front / 2 + o * 0.6, y, d + o],
      [x + w / 2 + o, y, 0.02],
    ],
    b: Point[] = [
      [x - w / 2 + 0.3, y + 0.24, 0.01],
      [x + w / 2 - 0.3, y + 0.24, 0.01],
    ]
  const tint = 'metal:#8f949b'
  k.tri(f[0], f[1], b[0], tint)
  k.tri(f[1], f[2], b[1], tint)
  k.tri(f[1], b[1], b[0], tint)
  k.tri(f[2], f[3], b[1], tint)
}

export function kingsley(k: Kit, b: Feature) {
  onFront(k, b, 13, (s) => {
    const at = levels(b),
      w = s.width,
      deep = 8.1,
      eaves = at(22.35),
      crest = at(25.05),
      mid = -4.35,
      bands: Bands = [[99, yellow]],
      shade: Bands = [[99, oldYellow]],
      [, right] = [s.ring[13], s.ring[15]]
    const base = s.foot([0, 0], [w, 0])
    // The end wall towards No. 5 follows the outline.
    const lean = (z: number) => w + ((right[0] - w) * z) / right[1]
    const centre = kingsleySteps.at,
      floor = at(12.85)
    side(k, s, [0, 0], [w, 0], {
      tops: eaves,
      bands,
      items: [
        ...[kingsleyBay.at[0], centre, kingsleyBay.at[1]].map((x) =>
          pane(x, 0.95, at(20.2), at(21.75), { lights: x === centre ? 2 : 1 })
        ),
        {
          from: centre - 1.02,
          to: centre + 1.02,
          low: floor,
          top: at(15.45),
          deep: 0.16,
          paint: (k, o) => {
            // Black door between side lights, under a fanlight in three parts.
            const z = -o.deep
            painted(k, o.x - 1, o.x + 1, o.low, o.top, z + 0.004, 'glass:#2c3440')
            door(k, { ...o, w: 1.06, top: at(15.02) }, { paint: black, frame: white, step: false })
            for (const t of [-1, 1]) {
              k.box(o.x + t * 0.79, o.low + 0.45, z + 0.04, 0.42, 0.9, 0.05, white)
              k.box(o.x + t * 0.99, (o.low + o.top) / 2, z + 0.05, 0.07, o.top - o.low, 0.11, white)
              k.box(o.x + t * 0.56, (o.low + o.top) / 2, z + 0.055, 0.09, o.top - o.low, 0.13, white)
            }
            k.box(o.x, at(15.0), z + 0.05, 2, 0.08, 0.12, white)
            k.box(o.x, o.top - 0.04, z + 0.05, 2, 0.08, 0.12, white)
            k.box(o.x, o.top + 0.13, 0.01, 2.36, 0.26, 0.05, lime)
          },
        },
        {
          from: centre - 0.5,
          to: centre + 0.5,
          low: at(16.4),
          top: at(18.7),
          deep: 0.12,
          paint: (k, o) => {
            painted(k, o.x - 0.5, o.x + 0.5, o.low, o.top, -0.115, 'glass:#354153')
            for (const t of [-1, 1]) k.box(o.x + t * 0.46, (o.low + o.top) / 2, -0.07, 0.08, o.top - o.low, 0.09, white) // prettier-ignore
            k.box(o.x, (o.low + o.top) / 2 - 0.3, -0.075, 0.07, o.top - o.low - 0.6, 0.07, white)
            for (const y of [o.low + 0.05, o.top - 0.62, o.top - 0.04]) k.box(o.x, y, -0.07, 0.9, 0.09, 0.08, white) // prettier-ignore
            k.box(o.x, o.low - 0.09, 0.06, 1.35, 0.14, 0.34, lime)
            // Little pediment on carved brackets.
            const y = at(19.0)
            for (const t of [-1, 1]) {
              k.box(o.x + t * 0.8, y - 0.2, 0.12, 0.2, 0.42, 0.24, '#c9ab86')
              k.box(o.x + t * 0.8, y - 0.44, 0.07, 0.15, 0.16, 0.14, '#c9ab86')
            }
            k.box(o.x, y + 0.08, 0.15, 2.1, 0.13, 0.34, lime)
            const g = (x: number, h: number, z: number): Point => [o.x + x, y + 0.14 + h, z]
            k.tri(g(-0.95, 0, 0.18), g(0.95, 0, 0.18), g(0, 0.3, 0.18), '#c9ab86')
            for (const t of [-1, 1]) k.box(o.x + t * 0.53, y + 0.33, 0.16, 1.14, 0.1, 0.36, lime, 0, 0, -t * 0.32)
          },
        },
      ],
    }) // prettier-ignore
    // Iron balcony of scrolls before the tall window.
    k.at(centre, at(16.4), 0, 0, () => {
      const x = 0.93,
        z = 0.36
      for (const y of [0.1, 0.92, 1.12]) {
        k.box(0, y, z, 2 * x, 0.03, 0.03, iron)
        for (const t of [-1, 1]) k.box(t * x, y, z / 2, 0.03, 0.03, z, iron)
      }
      for (const t of [-1, 1]) {
        k.box(t * x, 0.6, z, 0.045, 1.25, 0.045, iron)
        k.box(t * x, 0.6, 0.02, 0.035, 1.1, 0.035, iron)
      }
      for (let i = 1; i < 12; i++) k.box(-x + (i * 2 * x) / 12, 0.51, z, 0.016, 0.82, 0.016, iron)
      for (let i = 0; i < 6; i++) k.cyl(-x + ((i + 0.5) * 2 * x) / 6, 1.02, z, 0.085, 0.085, 0.02, iron, 10, Math.PI / 2) // prettier-ignore
    })
    band(k, 0, w, at(19.95), at(20.12), 0.06, lime)
    for (const [l, r] of [[0, kingsleyBay.at[0] - 1.6], [kingsleyBay.at[1] + 1.6, w]] as Vec2[]) band(k, l, r, at(16.3), at(16.46), 0.05, lime) // prettier-ignore
    for (const x of kingsleyBay.at) bay(k, s, x, at, base)
    // White brackets in groups of four under the gutter.
    for (let i = 0; i < 18; i++)
      k.box(0.45 + (i * (w - 0.9)) / 17, eaves - 0.2, 0.15, 0.09, 0.3, 0.3, white, 0.25)
    k.box(w / 2, eaves - 0.02, 0.18, w, 0.1, 0.36, white)
    k.box(w / 2, eaves + 0.02, 0.4, w + 0.2, 0.11, 0.12, black)
    for (const x of [0.36, w - 0.3]) pipe(k, x, base + 0.3, eaves, 0.08, black, 0.05)

    const rearItems = (y: number, h: number) =>
      [1.9, 5.1, 8.4, 11.6].map((x) => pane(x, 0.95, at(y), at(y + h)))
    side(k, s, [lean(-deep), -deep], [0, -deep], {
      tops: eaves + 0.2,
      bands: shade,
      items: [...rearItems(20.2, 1.5), ...rearItems(16.7, 1.8), ...rearItems(13.3, 1.9)],
    }) // prettier-ignore
    const gable = (run: number, flip: boolean): Vec2[] => {
      const peak = flip ? deep + mid : -mid
      return [
        [0, eaves],
        [run === 0 ? 0 : flip ? deep + mid : -mid, crest + 0.1],
        [deep, eaves],
      ].map(([x, y]): Vec2 => [x === peak ? peak : x, y])
    }
    wall(k, s, [0, -deep], [0, 0], { tops: gable(1, true), bands: shade })
    side(k, s, [w, 0], [lean(-deep), -deep], {
      tops: gable(1, false),
      bands: shade,
      items: [pane(6.2, 0.8, at(20.2), at(21.6)), pane(6.2, 0.8, at(17.2), at(18.8))],
    })
    // Slates between two raised copings of stone.
    const roof = (z: number, y: number, Z: number, Y: number) =>
      slope(k, s, [[0.02, y, z], [lean(z) - 0.02, y, z], [lean(Z) - 0.02, Y, Z], [0.02, Y, Z]], blueSlate, Math.min(y, Y)) // prettier-ignore
    const fall = (crest - eaves) / -mid
    roof(0.36, eaves - 0.36 * fall + 0.15, mid, crest)
    roof(-deep - 0.25, eaves - 0.05, mid, crest)
    k.box(w / 2, eaves - 0.02, -deep - 0.1, w, 0.12, 0.34, black)
    k.rod(0, crest + 0.03, mid, lean(mid), crest + 0.03, mid, 0.08, '#4d5159', 6)
    for (const x of [-0.02, w + 0.14]) {
      k.box(x, (eaves + crest) / 2 + 0.13, mid / 2 + 0.1, 0.34, 0.12, Math.hypot(crest - eaves, -mid + 0.4), lime, Math.atan2(crest - eaves, -mid)) // prettier-ignore
      k.box(x + (x > 1 ? 0.25 : 0), (eaves + crest) / 2 + 0.13, (mid - deep) / 2, 0.34, 0.12, Math.hypot(crest - eaves, deep + mid), lime, -Math.atan2(crest - eaves, deep + mid)) // prettier-ignore
      // Moulded kneeler that carries the coping past the wall.
      for (const [y, d, h] of [[0.05, 0.52, 0.2], [-0.15, 0.36, 0.2], [-0.34, 0.2, 0.2]]) k.box(x, eaves + y, d / 2, 0.4, h, d, lime) // prettier-ignore
    }
    for (const x of [0.3, w - 0.45]) {
      stack(k, {
        x,
        z: mid - 0.1,
        wide: 0.72,
        long: 2.3,
        low: at(23.4),
        top: at(27.3),
        pots: 0,
        brick: oldYellow,
      })
      k.box(x, at(27.05), mid - 0.1, 1.02, 0.12, 2.6, '#8f8062')
      for (let i = 0; i < 4; i++) k.cyl(x, at(27.62), mid - 1 + i * 0.6, 0.11, 0.14, 0.5, x > 5 ? '#a5553c' : '#c9b98f', 8) // prettier-ignore
    }
    flight(k, s, centre, kingsleySteps.w, 0, kingsleySteps.out, kingsleySteps.kerb, floor, true)
  })
}

// ---------------------------------------------------------------- The entrance

const letters =
  (text: string, font: number, tint: string, spread = 0) =>
  (c: CanvasRenderingContext2D, w: number, h: number) => {
    c.clearRect(0, 0, w, h)
    c.fillStyle = tint
    const chars = [...text]
    const measure = (size: number) => {
      c.font = `${Math.round(size)}px Cinzel, "Trajan Pro", "Times New Roman", serif`
      return chars.map((ch) => c.measureText(ch).width + spread * size)
    }
    const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
    // Computers have different fonts, so shrink a line that would run off its stone.
    const fit = Math.min(1, (0.95 * w) / sum(measure(h * font))),
      wide = measure(h * font * fit),
      total = sum(wide)
    let x = w / 2 - total / 2
    chars.forEach((ch, i) => {
      c.fillText(ch, x + wide[i] / 2, h * 0.54)
      x += wide[i]
    })
  }

export function entrance(k: Kit, b: Feature) {
  onFront(k, b, 9, (s) => {
    const at = levels(b),
      [l, r] = [0.12, 8.28],
      c = (l + r) / 2,
      y = s.grade(c, 0.6) + 0.04,
      eaves = y + 9.3,
      crest = at(21.75),
      far = -9.6,
      bands: Bands = [[99, brick]],
      m = (x: number) => x - l
    const inner = [c - 1.69, c + 1.69],
      windows = [1.62, 6.68]
    const upper = (x: number, w: number): Item => oakLight(m(x), w, y + 6.92, y + 8.88, { parts: 1, sill: false }) // prettier-ignore
    side(
      k,
      s,
      [l, 0],
      [r, 0],
      {
        tops: [
          [0, eaves],
          [m(r), eaves],
        ],
        bands,
        items: [
          ...windows.flatMap((x): Item[] => [
            {
              ...oakLight(m(x), 0.94, y + 0.36, y + 2.26, { parts: 1, sill: false, deep: 0.2 }),
              lining: stone,
            },
            oakLight(m(x), 0.88, y + 3.52, y + 5.46, { parts: 1 }),
          ]),
          { ...oakLight(m(c), 1.38, y + 3.47, y + 5.41, { sill: false, deep: 0.22 }), lining: stone },
          {
            from: m(c) - 1,
            to: m(c) + 1,
            low: y,
            top: y + 2.28,
            deep: 0.75,
            lining: stone,
            paint: (k, o) => {
              // Dark glazed doors at the back of a stone porch.
              const z = -o.deep
              painted(k, o.x - 1, o.x + 1, o.low, o.top, z + 0.01, 'glass:#1f262c')
              for (const u of [-0.97, -0.5, 0, 0.5, 0.97])
                k.box(o.x + u, o.low + 1.14, z + 0.04, 0.06, 2.28, 0.07, '#2c3033')
              for (const v of [0.05, 1.02, 2.2]) k.box(o.x, o.low + v, z + 0.04, 1.94, 0.08, 0.06, '#2c3033')
              k.box(o.x + 0.12, o.low + 1.1, z + 0.1, 0.03, 0.4, 0.04, '#b9bdbd')
              k.box(o.x, o.low - 0.03, z / 2, 1.99, 0.05, o.deep, '#b8ad9b')
            },
          },
          upper(windows[0] - 0.32, 0.86),
          upper(c - 0.62, 0.64),
          upper(c + 0.62, 0.64),
          upper(windows[1] + 0.32, 0.86),
        ],
      },
      () => {
        const wide = m(r)
        // Ashlar round the porch and the windows beside it, and the long surround above.
        const slab = (x0: number, x1: number, y0: number, y1: number, out: number) => k.box((x0 + x1) / 2, (y0 + y1) / 2, out / 2 - 0.01, x1 - x0, y1 - y0, out + 0.02, stone) // prettier-ignore
        for (const [i, x] of windows.map(m).entries()) {
          const [a, b] = i ? [m(c) + 1.39, x + 0.76] : [x - 0.76, m(c) - 1.39]
          slab(a, x - 0.47, y - 0.2, y + 2.76, 0.03)
          slab(x + 0.47, b, y - 0.2, y + 2.76, 0.03)
          slab(x - 0.47, x + 0.47, y + 2.26, y + 2.76, 0.03)
          slab(x - 0.47, x + 0.47, y - 0.2, y + 0.36, 0.03)
        }
        for (const t of [-1, 1])
          slab(m(c) + (t > 0 ? 1 : -1.39), m(c) + (t > 0 ? 1.39 : -1), y - 0.2, y + 2.28, 0.12)
        slab(m(c) - 1.39, m(c) + 1.39, y + 2.28, y + 2.83, 0.12)
        k.box(m(c), y + 2.85, 0.07, 2.86, 0.04, 0.2, '#777c80')
        for (const t of [-1, 1])
          slab(m(c) + (t > 0 ? 0.69 : -0.97), m(c) + (t > 0 ? 0.97 : -0.69), y + 2.87, y + 5.89, 0.05)
        slab(m(c) - 0.69, m(c) + 0.69, y + 2.87, y + 3.47, 0.05)
        slab(m(c) - 0.69, m(c) + 0.69, y + 5.41, y + 5.89, 0.05)
        band(k, -0.02, wide + 0.02, y + 6.14, y + 6.4, 0.045)
        band(k, m(windows[0]) - 0.8, m(inner[0]), y + 6.73, y + 6.91, 0.06)
        band(k, m(c) - 1, m(c) + 1, y + 6.73, y + 6.91, 0.06)
        band(k, m(inner[1]), m(windows[1]) + 0.8, y + 6.73, y + 6.91, 0.06)
        // Oak boards beside the upper lights.
        const oakPanel = (x0: number, x1: number) => {
          painted(k, x0, x1, y + 6.92, y + 8.88, 0.012, boards.tint)
          k.at(x0, 0, 0.012, 0, () => joints(k, x1 - x0, y + 6.92, y + 8.86))
          for (const x of [x0, x1]) k.box(x, y + 7.9, 0.02, 0.06, 1.96, 0.06, oak)
        }
        oakPanel(m(windows[0]) + 0.15, m(inner[0]) - 0.02)
        oakPanel(m(c) - 0.27, m(c) + 0.27)
        oakPanel(m(inner[1]) + 0.02, m(windows[1]) - 0.15)
        for (const [a, b] of [[m(windows[0]) - 0.8, m(inner[0])], [m(inner[1]), m(windows[1]) + 0.8]]) k.box((a + b) / 2, y + 8.96, 0.02, b - a, 0.13, 0.09, oak) // prettier-ignore
        board(k, m(c), y + 2.55, 0.127, 2.6, 0.34, letters('CRIPPS COURT', 0.86, '#7d7263', 0.12), { clear: true, scale: 600 }) // prettier-ignore
        // A ribbon with the college motto over the middle window.
        k.box(m(c), y + 5.66, 0.05, 1.5, 0.24, 0.03, '#e6dcc6')
        for (const t of [-1, 1])
          k.cyl(m(c) + t * 0.79, y + 5.66, 0.055, 0.12, 0.12, 0.03, '#e6dcc6', 12, Math.PI / 2)
        board(k, m(c), y + 5.66, 0.068, 1.5, 0.2, letters('GARDE·TA·FOY', 0.84, '#a8412f', 0.08), { clear: true, scale: 900 }) // prettier-ignore
      }
    )
    // Brick gable that stands up through the eaves, with a stone coping.
    const [sill, shoulder, peak] = [eaves - 0.3, y + 10.05, y + 11.2],
      half = inner[1] - c
    side(k, s, [inner[0], 0.03], [inner[1], 0.03], {
      tops: [[0, shoulder], [half, peak], [2 * half, shoulder]],
      bands,
      base: sill,
      phase: 0.4,
    }, () => {
      const t = Math.atan2(peak - shoulder, half),
        n = Math.hypot(peak - shoulder, half) + 0.16
      for (const u of [-1, 1]) {
        k.box(half + u * (half / 2 + 0.03), (peak + shoulder) / 2 + 0.09, -0.1, n, 0.15, 0.46, stone, 0, 0, -u * t)
        k.box(half + u * (half / 2 - 0.05), (peak + shoulder) / 2 - 0.07, 0.03, n - 0.35, 0.08, 0.08, brick.tint, 0, 0, -u * t)
      }
      // The arms of the college on a square tile, as in 2025.
      k.box(half, y + 9.62, 0.02, 0.74, 0.7, 0.05, '#b7b2a6')
      k.cyl(half, y + 9.62, 0.05, 0.27, 0.27, 0.02, '#c5a24e', 18, Math.PI / 2)
      k.cyl(half, y + 9.62, 0.062, 0.19, 0.19, 0.02, '#8d9aa5', 18, Math.PI / 2)
      for (const a of [0.785, -0.785]) k.box(half, y + 9.62, 0.078, 0.5, 0.055, 0.02, '#c5a24e', 0, 0, a)
    }) // prettier-ignore
    for (const [a, b] of [[[inner[1], 0.03], [inner[1], -2.6]], [[inner[0], -2.6], [inner[0], 0.03]]] as [Vec2, Vec2][]) wall(k, s, a, b, { tops: shoulder, bands, base: sill }) // prettier-ignore

    // Sides over the links, the back, and a hipped roof of slate.
    side(k, s, [r, 0], [r, far], { tops: eaves, bands })
    side(k, s, [r, far], [l, far], {
      tops: eaves,
      bands,
      items: [1.7, 4.1, 6.5].flatMap((x) => [
        oakLight(x, 1.4, y + 6.9, y + 8.7),
        oakLight(x, 1.4, y + 3.6, y + 5.4),
      ]),
    })
    side(k, s, [l, far], [l, 0], { tops: eaves, bands })
    const o = 0.36,
      fall = (crest - eaves) / (c - l),
      foot = eaves - o * fall + 0.16,
      front = -(c - l) + 0.25,
      back = far + 3.6
    const P: Point[] = [
        [l - o, foot, o],
        [r + o, foot, o],
        [r + o, foot, far - o],
        [l - o, foot, far - o],
      ],
      Q: Point[] = [
        [c, crest, front],
        [c, crest, back],
      ]
    slope(k, s, [P[1], P[2], Q[1], Q[0]], blueSlate, foot)
    slope(k, s, [P[3], P[0], Q[0], Q[1]], blueSlate, foot)
    slope(k, s, [P[0], P[1], Q[0]], blueSlate, foot)
    slope(k, s, [P[2], P[3], Q[1]], blueSlate, foot)
    for (const [p, q] of [[P[0], Q[0]], [P[1], Q[0]], [P[2], Q[1]], [P[3], Q[1]], [Q[0], Q[1]]]) k.rod(p[0], p[1] + 0.03, p[2], q[0], q[1] + 0.03, q[2], 0.06, '#4a4f58', 6) // prettier-ignore
    // A smaller roof runs back from the brick gable.
    const [rl, rr] = inner,
      top = peak - 0.1,
      meetZ = front - 0.4
    for (const [x, t] of [[rl, 1], [rr, -1]]) slope(k, s, [[x, shoulder - 0.06, -0.3], [x, shoulder - 0.06, -2.9], [x + t * half, top, meetZ], [x + t * half, top, -0.3]], blueSlate, shoulder) // prettier-ignore
    const eave = (x0: number, z0: number, x1: number, z1: number) => {
      const long = Math.hypot(x1 - x0, z1 - z0),
        yaw = Math.atan2(z0 - z1, x1 - x0)
      k.at((x0 + x1) / 2, 0, (z0 + z1) / 2, yaw, () => {
        k.box(0, foot - 0.07, 0.02, long, 0.1, 2 * o + 0.02, oak)
        k.box(0, foot - 0.01, o + 0.05, long + 0.1, 0.11, 0.12, '#3a3f45')
        k.box(0, foot - 0.18, 0.03, long, 0.14, 0.1, oak)
      })
    }
    eave(l - o, 0, inner[0], 0)
    eave(inner[1], 0, r + o, 0)
    eave(r, 0, r, far)
    eave(r + o, far, l - o, far)
    eave(l, far, l, 0)

    // Links of oak boards on both sides, set back, under flat lead.
    const link = (x0: number, x1: number, z: number, u: number) => {
      const top = at(19.0)
      side(k, s, [x0, z], [x1, z], {
        tops: top,
        bands: [[99, boards]],
        items: [y + 0.75, y + 3.85, y + 7.05].map((v) => oakLight(u - x0, 0.42, v, v + 0.8, { parts: 1, sill: false })), // prettier-ignore
      }, (w) => joints(k, w, y, top)) // prettier-ignore
      leads(k, x0 - 0.1, x1 + 0.1, z, far, top + 0.12, 0.04)
    }
    link(-1.5, l, -0.85, -0.7)
    link(r, 9.4, -2.4, 8.86)
  })
}

// ---------------------------------------------------------------- No. 1

export function villa(k: Kit, b: Feature) {
  onFront(k, b, 5, (s) => {
    const at = levels(b),
      p = s.ring,
      eaves = at(18.45),
      crest = at(22.05),
      [l, r] = [-9.85, 5.15],
      near = -1.5,
      far = -13.35,
      floor = at(12.65),
      bands: Bands = [[99, oldYellow]],
      low = s.foot([-3, near], [5, near])
    const mid = near,
      sashAt = (x: number, w: number, y: number, Y: number, look = {}) => pane(x, w, at(y), at(Y), look)
    // Porch between the bays: a segmental arch before a panelled door.
    const px = villaSteps.at,
      [a0, a1] = [-3.15, 0]
    archedWall(k, s, [a0, mid], [a1, mid], {
      from: px - 0.86 - a0,
      to: px + 0.86 - a0,
      low: floor,
      spring: at(14.55),
      crown: at(15.15),
      deep: 0.85,
      tops: eaves,
      bands,
      ring: '#c9b48c',
    }, [
      {
        from: px - 0.62 - a0,
        to: px + 0.62 - a0,
        low: at(16.75),
        top: at(18.3),
        deep: 0.1,
        paint: (k, o) => {
          // Sash in the middle between two broad white boards.
          for (const t of [-1, 1]) k.box(o.x + t * 0.5, (o.low + o.top) / 2, -0.05, 0.24, o.top - o.low, 0.1, white)
          sash(k, { ...o, w: 0.8 }, { frame: white, lights: 2 })
          k.box(o.x, o.low - 0.09, 0.04, 1.9, 0.15, 0.24, lime)
        },
      },
    ]) // prettier-ignore
    k.box(px, floor - 0.06, mid - 0.43, 1.72, 0.12, 0.86, '#a9a08f')
    k.at(0, 0, mid - 0.86, 0, () => {
      const o = { x: px, w: 1.72, low: floor, top: at(15.15), deep: 0 }
      painted(k, px - 0.86, px + 0.86, floor, at(15.16), 0, '#2b1f1c')
      door(k, { ...o, w: 1.08, top: at(14.75) }, { paint: '#4a2320', frame: '#3a1f1c', over: 0.3, step: false })
      for (const t of [-1, 1]) painted(k, px + t * 0.7 - 0.12, px + t * 0.7 + 0.12, floor + 0.8, at(14.7), 0.02, 'glass:#39434a') // prettier-ignore
    })
    // Flat hood on a corbelled bracket, and quoins of red brick on both sides.
    k.box(px - 0.15, at(16.15), mid + 0.24, 2.7, 0.14, 0.5, lime)
    k.box(px - 0.15, at(16.02), mid + 0.18, 2.6, 0.12, 0.36, '#b5a27a')
    for (let i = 0; i < 5; i++) k.box(-0.13, at(15.9) - i * 0.19, mid + 0.2 - i * 0.035, 0.24, 0.17, 0.4 - i * 0.07, '#cbb487') // prettier-ignore
    for (const [i, x] of [a0 + 0.3, -0.12, r - 0.14].entries()) {
      const n = Math.round((eaves - floor) / 0.225)
      for (let j = 0; j < n; j++) {
        const y = floor + ((j + 0.5) * (eaves - floor)) / n
        if (i === 1 && y < at(16.6)) continue
        const w = j % 2 ? 0.34 : 0.24
        k.box(x, y, mid - 0.09, i === 2 ? w : w, (eaves - floor) / n, 0.2, redBrick.tint)
      }
    }
    // Right-hand block, with a square bay on the ground floor and an oriel on top of it.
    const bx = [0, 4.75]
    side(k, s, [0, mid], [r, mid], { tops: eaves, bands })
    side(k, s, [r, mid], [r, far], { tops: eaves, bands, items: [pane(8.6, 0.9, at(16.7), at(18.2)), pane(5, 0.9, at(16.7), at(18.2))] }) // prettier-ignore
    const head = at(15.9)
    side(k, s, [bx[0], 0], [bx[1], 0], {
      tops: head + 0.15,
      bands,
      items: [1.4, 3.35].map((x) => sashAt(x, 1.16, 12.95, 15.3, { head: false })),
    }, (w) => {
      band(k, 0, w, at(12.25), at(12.42), 0.05, lime)
      // Pale flat arches in one course over both windows, then dentils and a moulded brick cornice.
      band(k, 0.45, w - 0.5, at(15.3), at(15.66), 0.015, '#cdb78c')
      for (let i = 0; i < 26; i++) k.box(0.1 + (i * (w - 0.2)) / 25, head + 0.03, 0.05, 0.09, 0.11, 0.12, '#a5694c')
    }) // prettier-ignore
    side(k, s, [bx[1], 0], [bx[1], mid], { tops: head + 0.15, bands })
    side(k, s, [bx[0], mid], [bx[0], 0], { tops: head + 0.15, bands })
    for (const [y, out, tint] of [
      [0.14, 0.12, '#a88e66'],
      [0.26, 0.2, '#8f7a5c'],
      [0.37, 0.27, lime],
    ] as const)
      k.box((bx[0] + bx[1]) / 2, head + y, (mid + out) / 2, bx[1] - bx[0] + 2 * out, 0.12, out - mid, tint)
    k.box((bx[0] + bx[1]) / 2, head + 0.44, mid / 2, bx[1] - bx[0] + 0.3, 0.05, -mid + 0.3, '#8a8f94')
    const ox = 2.95,
      oriel: Vec2[] = [
        [ox - 1.45, mid],
        [ox - 0.62, mid + 0.8],
        [ox + 0.62, mid + 0.8],
        [ox + 1.45, mid],
      ]
    oriel.slice(1).forEach((q, i) => {
      const n = Math.hypot(q[0] - oriel[i][0], q[1] - oriel[i][1]),
        wide = i === 1 ? 0.84 : 0.66
      side(k, s, oriel[i], q, {
        tops: eaves,
        bands: [[99, { tint: 'stone:' + lime, gain: 1, scale: 1 }]],
        base: head + 0.4,
        items: [pane(n / 2, wide, at(16.72), at(18.25), { head: false })],
      })
    })
    // Left-hand bay of two storeys on the mapped corners.
    for (let i = 0; i < 3; i++) {
      const n = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]),
        wide = i === 1 ? 1.1 : 0.85
      side(k, s, p[i], p[i + 1], {
        tops: eaves,
        bands,
        items: [sashAt(n / 2, wide, 12.95, 15.3), sashAt(n / 2, wide, 16.7, 18.2, { head: false })],
      }, () => {
        band(k, -0.03, n + 0.03, at(12.25), at(12.42), 0.05, lime)
        band(k, -0.03, n + 0.03, at(16.35), at(16.55), 0.05, lime)
      }) // prettier-ignore
    }
    side(k, s, [l, near], p[0], { tops: eaves, bands })
    side(k, s, [l, far], [l, near], {
      tops: eaves,
      bands,
      items: [2.2, 5.2, 9].flatMap((x) => [sashAt(x, 1, 16.7, 18.2), sashAt(x, 1, 13.1, 15.2)]),
    })
    side(k, s, [r, far], [l, far], {
      tops: eaves,
      bands,
      items: [1.8, 4.8, 10.2, 13.2]
        .flatMap((x) => [sashAt(x, 1.05, 16.7, 18.2), sashAt(x, 1.05, 13.1, 15.2)])
        .concat([sashAt(7.5, 0.8, 16.2, 17.9), leafDoor(7.5, 1.05, at(12.35), at(14.7), { paint: '#4a2320', frame: white, over: 0.35 })]), // prettier-ignore
    }) // prettier-ignore

    // One hipped roof round a small well, with a pointed roof on each bay.
    const o = 0.45,
      rl = -6.6,
      rr = 1.75,
      rn = -5.7,
      rf = -9.8,
      foot = (run: number) => eaves - (o * (crest - eaves)) / run + 0.12
    const f = foot(4.2),
      A: Point[] = [
        [l - o, f, near + o],
        [r + o, f, near + o],
        [r + o, f, far - o],
        [l - o, f, far - o],
      ],
      B: Point[] = [
        [rl, crest, rn],
        [rr, crest, rn],
        [rr, crest, rf],
        [rl, crest, rf],
      ]
    const pit = at(20.3),
      C: Point[] = [
        [rl + 1.6, pit, rn - 1.6],
        [rr - 1.6, pit, rn - 1.6],
        [rr - 1.6, pit, rf + 1.6],
        [rl + 1.6, pit, rf + 1.6],
      ]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      slope(k, s, [A[i], A[j], B[j], B[i]], blueSlate, f)
      slope(k, s, [C[i], C[j], B[j], B[i]], blueSlate, pit)
      k.rod(A[i][0], f + 0.03, A[i][2], B[i][0], crest + 0.03, B[i][2], 0.075, '#3d4047', 6)
      k.rod(B[i][0], crest + 0.03, B[i][2], B[j][0], crest + 0.03, B[j][2], 0.075, '#3d4047', 6)
      const [x0, z0, x1, z1] = [A[i][0], A[i][2], A[j][0], A[j][2]]
      k.at((x0 + x1) / 2, 0, (z0 + z1) / 2, Math.atan2(z0 - z1, x1 - x0), () => {
        const n = Math.hypot(x1 - x0, z1 - z0)
        k.box(0, f - 0.05, -o / 2, n, 0.08, o, '#2c2a2a')
        k.box(0, f, 0.05, n + 0.1, 0.11, 0.12, black)
      })
    }
    k.box((rl + rr) / 2, pit - 0.03, (rn + rf) / 2, rr - rl - 3, 0.08, 1.1, '#7d8287')
    // Rows of paler fish-scale slates across the front.
    const tone = ['slate:#8c9094', 'slate:#7f8587', 'slate:#94938d']
    for (const [row, t] of [0.18, 0.24, 0.42, 0.48, 0.68, 0.74].entries()) {
      const y = f + t * (crest - f),
        z = near + o + t * (rn - near - o),
        [x0, x1] = [l - o + t * (rl - l + o) + 0.5, r + o + t * (rr - r - o) - 0.5],
        h = 0.2
      for (let i = 0; i * 0.31 < x1 - x0; i++) {
        if ((i * 7 + row * 5) % 9 > 5) continue
        const x = x0 + i * 0.31 + (row % 2) * 0.15,
          u = (h * (crest - f)) / 5.6,
          v = (h * (rn - near - o)) / 5.6
        k.tri([x, y + 0.015, z + 0.012], [x + 0.28, y + 0.015, z + 0.012], [x + 0.28, y + u + 0.015, z + v + 0.012], tone[(i + row) % 3]) // prettier-ignore
        k.tri([x, y + 0.015, z + 0.012], [x + 0.28, y + u + 0.015, z + v + 0.012], [x, y + u + 0.015, z + v + 0.012], tone[(i + row) % 3]) // prettier-ignore
      }
    }
    const spire = (ring: Vec2[], x: number, z: number, top: number) => {
      const c = [ring.reduce((a, q) => a + q[0], 0) / ring.length, mid]
      const e = ring.map((q): Point => {
        const d = Math.hypot(q[0] - c[0], q[1] - c[1]) || 1
        return [q[0] + ((q[0] - c[0]) / d) * 0.42, f + 0.06, q[1] + ((q[1] - c[1]) / d) * 0.42]
      })
      const back = near + o - ((top - f) / (crest - f)) * (near + o - rn)
      const t: Point = [x, top, z],
        u: Point = [x, top, back]
      for (let i = 1; i < e.length; i++) slope(k, s, [e[i - 1], e[i], t], blueSlate, f)
      slope(k, s, [[e[0][0], f + 0.06, near + o - 0.1], e[0], t], blueSlate, f)
      slope(k, s, [e[e.length - 1], [e[e.length - 1][0], f + 0.06, near + o - 0.1], t], blueSlate, f)
      for (const q of [[e[0][0], f + 0.06, near + o - 0.1], [e[e.length - 1][0], f + 0.06, near + o - 0.1]] as Point[]) k.tri(q, t, u, blueSlate.tint) // prettier-ignore
      k.rod(t[0], top + 0.03, t[2], u[0], top + 0.03, u[2], 0.07, '#3d4047', 6)
      e.forEach((q, i) => {
        k.rod(q[0], q[1] + 0.03, q[2], x, top + 0.03, z, 0.065, '#3d4047', 6)
        if (!i) return
        const a = e[i - 1]
        k.at((a[0] + q[0]) / 2, 0, (a[2] + q[2]) / 2, Math.atan2(a[2] - q[2], q[0] - a[0]), () => {
          const n = Math.hypot(q[0] - a[0], q[2] - a[2])
          k.box(0, f - 0.01, -0.2, n, 0.08, 0.42, '#2c2a2a')
          k.box(0, f + 0.05, 0.05, n + 0.05, 0.1, 0.11, black)
        })
      })
    }
    spire(p.slice(0, 4), -6.2, -1.6, at(21.35))
    spire(oriel, ox, -1.7, at(20.75))
    for (const [x, z, top] of [
      [r - 0.2, -5.4, 23.4],
      [r + 0.05, -9.6, 22.4],
      [l + 0.7, -10, 22.9],
    ] as const) {
      stack(k, { x, z, wide: 0.62, long: 1.05, low: at(18.6), top: at(top), pots: 1, tall: 0.75, brick: oldYellow, clay: '#c5b48c' }) // prettier-ignore
      k.box(x, at(top) - 0.42, z, 0.8, 0.07, 1.23, '#5f5644')
    }
    pipe(k, 4.98, low + 0.3, eaves, mid + 0.08, black)
    pipe(k, a0 + 0.02, low + 0.3, eaves, mid + 0.08, black)
    flight(k, s, px, villaSteps.w, mid, villaSteps.out, villaSteps.kerb, floor, false)
  })
}
