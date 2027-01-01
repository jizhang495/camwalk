import type { Feature, Vec2 } from '../../../geo'
import { opening, panel, type Opening } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import { china, stock } from '../oliveClassrooms'
import type { Place } from '../placePainters'
import { pave, pitched } from '../placeParts'
import { band, deck, face, fronted, wall } from '../trumpingtonRowParts'
import { even, light, like } from '../unionRoadParts'
import { bench } from '../wychfieldParts'
import { paintYard, stripe, yellow } from '../yardParts'
import { at, court, garden, pergola, posts, rack, seat, west, yaw } from './plans/aschamRegister'

// The former Roger Ascham double classroom. Its six south bays survive
// in front of the flat-roofed depot and register office additions.
const uprights = 'matte:#34312e'
const tile = like('agedClay:#5e4a41')
const lintel = 'render:#e2dfd3'

function joinery(k: Kit, h: Opening, leaves: number) {
  const { x, w, head, sill, depth } = h
  const door = sill < 0.4
  const transom = door ? 2.18 : 2.13
  light(
    k,
    { ...h, head: transom },
    {
      across: leaves * 2,
      bars: door ? [0.33, 0.55, 0.77] : [0.33, 0.67],
      frame: china,
      glass: door ? 'glass:#3c4649' : 'glass:#797975',
      sill: door ? undefined : 'stone:#c8bfae',
    }
  )
  light(k, { ...h, sill: transom }, { across: leaves * 2, frame: china, glass: 'glass:#777e7c' })
  for (let i = 1; i < leaves; i++)
    panel(k, x + (i / leaves - 0.5) * w, (sill + head) / 2, 0.042 - depth, 0.084, head - sill, china)
  if (!door) return
  panel(k, x, sill + 0.29, 0.046 - depth, w, 0.58, china)
  panel(k, x, sill + 0.29, 0.05 - depth, 0.015, 0.58, '#a9a697')
  k.box(x + 0.088, 1.02, 0.09 - depth, 0.036, 0.204, 0.072, 'metal:#8c8378')
  k.box(x, sill - 0.061, 0, w + 0.04, 0.12, 0.41, 'stone:#b0a796')
}

function classroom(k: Kit, ring: Vec2[]) {
  const w = ring[4][0],
    d = -ring[5][1]
  const bay = (w - 1.08) / 6
  const holes = even(0.05, w - 1.03, 6).map((x, i) =>
    opening(x, bay - 0.105, i % 3 === 1 ? 0.104 : 0.625, 2.626, 0.106)
  )
  wall(k, [0, w], [-0.55, 3.412], stock, holes, '#dad9d2')
  for (const h of holes) joinery(k, h, h.sill < 0.4 ? 2 : 4)
  panel(k, w / 2 - 0.49, 2.996, 0.016, w - 1.08, 0.716, lintel)
  for (let i = 1; i <= 5; i++) k.box(0.05 + i * bay, 1.61, 0.038, 0.11, 3.355, 0.113, uprights)
  // A single white downpipe drops from the middle of the long eave.
  const centre = 0.05 + 3 * bay
  k.rod(centre, 3.14, 0.7, centre, 2.84, 0.14, 0.048, china, 6)
  k.cyl(centre, 1.56, 0.14, 0.052, 0.052, 2.58, china, 7)
  k.rod(centre, 0.274, 0.14, centre, 0.09, 0.304, 0.052, china, 6)
  k.box(centre - bay / 2, 2.88, 0.11, 0.21, 0.21, 0.19, '#42454a')
  for (const [a, b] of [
    [ring[2], ring[3]],
    [ring[4], ring[5]],
  ])
    face(k, a, b, (span) => {
      const h = opening(span / 2 - 0.27, span - 1.72, 0.66, 2.659, 0.128)
      wall(k, [0, span], [-0.55, 3.416], stock, [h], '#cfcbbc')
      joinery(k, h, 6)
      panel(k, h.x, 3.023, 0.011, h.w, 0.691, lintel)
      if (a !== ring[2]) return
      k.cyl(span - 0.39, 1.36, 0.099, 0.046, 0.047, 3.03, china, 7)
      k.rod(span - 0.39, 2.875, 0.099, span - 0.39, 3.154, 0.619, 0.048, china, 6)
    })
  k.box(w / 2, 3.15, -d + 0.065, w, 0.57, 0.14, stock)
  k.at(w / 2, 0, -d / 2, 0, () => {
    pitched(k, {
      w: w / 2,
      d: d / 2,
      eaves: 3.46,
      ridge: 5.32,
      wall: stock,
      finish: tile,
      hips: [3.52, 3.52],
      over: 0.584,
      trim: china,
    })
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 + 0.3), 3.103, 0, 0.649, 0.097, d + 0.97, china)
      for (const v of [-1, 1])
        k.rod(s * (w / 2 + 0.57), 3.167, v * (d / 2 + 0.57), s * (w / 2 - 3.52), 5.342, 0, 0.081, tile, 6)
    }
  })
}

// The northern and eastern rooms have different roof lines. The two-part
// east roof steps down above the short return as on the 2022 surface model.
function additions(k: Kit, r: Vec2[]) {
  const link = 2.962,
    north = 3.47,
    store = 4.19,
    end = 3.108
  const cut: Vec2 = [r[9][0], r[5][1] + 0.04]
  const front = (a: Vec2, b: Vec2, y: number, count = 0, entry = -1) => {
    face(k, a, b, (w) => {
      const span = w / Math.max(1, count)
      const holes = even(0, w, count).map((x, i) =>
        opening(x, Math.min(1.89, span - 0.47), i === entry ? 0.093 : 0.831, 2.377)
      )
      wall(k, [0, w], [-0.51, y], stock, holes)
      for (const h of holes) {
        const door = h.sill < 0.4
        light(k, h, {
          across: door ? 2 : 3,
          bars: door ? [0.17, 0.825] : [0.69],
          frame: china,
          glass: door ? 'glass:#374649' : 'glass:#788084',
          sill: door ? undefined : 'stone:#cec9ba',
        })
        if (door) {
          k.box(h.x + 0.067, 1.06, 0.081 - h.depth, 0.036, 0.395, 0.055, 'metal:#a19891')
          k.box(h.x, h.sill - 0.055, 0.04, h.w + 0.038, 0.116, 0.467, 'stone:#b9aea3')
        }
      }
      band(k, [-0.053, w + 0.053], [y - 0.225, y - 0.025], 0.125, y === store ? 'matte:#574940' : china)
      band(k, [-0.061, w + 0.061], [y - 0.025, y + 0.046], 0.142, 'metal:#57565a')
    })
  }
  front(r[5], cut, store, 5)
  front(cut, r[6], end, 2)
  front(r[6], r[7], end, 2)
  front(r[7], r[8], end)
  front(r[8], r[9], end)
  front(r[9], r[10], store, 4)
  front(r[10], r[11], north)
  front(r[11], r[12], north, 2)
  front(r[12], r[13], north, 3)
  front(r[13], r[14], north, 3)
  front(r[14], r[15], north, 7, 5)
  front(r[15], r[16], north, 3, 1)
  front(r[16], r[0], link)
  front(r[0], r[1], link, 2)
  front(r[1], r[2], link, 1)
  face(k, cut, r[9], (w) => wall(k, [0, w], [end - 0.041, store], stock))
  face(k, r[10], r[5], (w) => wall(k, [0, w], [link - 0.044, store], stock))
  face(k, r[16], r[10], (w) => wall(k, [0, w], [link - 0.032, north], stock))
  deck(k, [r[5], cut, r[9], r[10]], store, 'matte:#666265')
  deck(k, [cut, ...r.slice(6, 10)], end)
  deck(k, r.slice(10), north, 'metal:#9f9c94')
  deck(k, [r[16], r[0], r[1], r[2], r[5], r[10]], link)
  // Slim central lantern and shelter in the conversion plans.
  k.at(8.8, north, -16.55, Math.PI / 4, () => {
    k.box(0, 0.074, 0, 3.23, 0.167, 1.93, '#494b4a')
    pitched(k, {
      w: 1.6,
      d: 0.938,
      eaves: 0.165,
      ridge: 0.627,
      over: 0.015,
      wall: china,
      hips: [0.938, 0.938],
      finish: 'glass:#556b71',
      trim: 'metal:#757776',
    })
  })
  face(k, r[15], r[16], (w) => {
    k.box(w / 2, 2.68, 0.937, 3.76, 0.176, 2.038, 'metal:#756f69')
    for (const s of [-1, 1])
      k.rod(w / 2 + s * 1.47, 2.05, 0.047, w / 2 + s * 1.47, 2.609, 1.359, 0.048, 'metal:#d1d3d0', 6)
  })
}

function office(k: Kit, site: Feature) {
  fronted(k, site, 3, (ring) => {
    classroom(k, ring)
    additions(k, ring)
  })
}

// The Brooke Room leads into the small photo garden beside the school.
// Keep the seats and supports separate so the walk under the rafters is open.
function* grounds(k: Kit) {
  const lay = (p: Vec2[], y = -0.022, finish = 'asphalt:#867f79') =>
    pave(
      k,
      p.map(([x, z]) => at(x, z)),
      y,
      finish
    )
  lay([
    [-18.2, -8.91],
    [-9.48, -16.85],
    [-2.43, -18.91],
    [-1.47, -11.3],
    [-1.51, -6.6],
    [0.36, -6.52],
    [0.36, -0.28],
    [16.72, -0.28],
    [19.13, 2.01],
    [18.63, 6.4],
    [-3.95, 6.51],
    [-7.14, 5.33],
    [-10.89, 8.66],
    [-13.73, 6.02],
    [-18.87, 1.22],
  ])
  lay(
    [
      [-2.48, -0.23],
      [16.18, -0.23],
      [16.14, 0.958],
      [-2.64, 1.11],
    ],
    -0.017,
    'concrete:#b1a79a'
  )
  // Keep the hatched strip near the first entrance off the drive.
  const line = (a: Vec2, b: Vec2) =>
    stripe(k, [at(...a), at(...b)], [0, Math.hypot(a[0] - b[0], a[1] - b[1])], 0, {
      finish: yellow,
      wide: 0.075,
      y: -0.009,
    })
  line([3.31, 1.12], [3.31, 2.24])
  line([5.37, 1.12], [5.37, 2.24])
  line([3.31, 2.24], [5.37, 2.24])
  for (const x of [3.38, 3.94, 4.5]) line([x, 1.13], [x + 0.72, 2.22])
  yield
  pave(
    k,
    [
      garden(11.82, -0.16),
      garden(21.53, -0.16),
      garden(26.99, -5.89),
      garden(30.91, -4.91),
      garden(24.31, 2.54),
      garden(24.33, 7.27),
      garden(11.85, 7.27),
    ],
    -0.018,
    'flags:#afa69a'
  )
  yield* paintYard(k, court)
  const place = ([x, z]: Vec2, angle: number, paint: () => void) =>
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle, paint))
  // Bulbs follow the outside of the sweep past the visitor bays.
  const drifts = [
    [-14.5, 5.61],
    [-13.99, 5.52],
    [-13.61, 6.2],
    [-12.99, 6.7],
    [-12.81, 7.34],
    [-12.24, 7.24],
  ]
  for (const [j, [x, z]] of drifts.entries())
    place(at(x, z), j * 1.86, () => {
      for (let i = 0; i < 11; i++) {
        const a = 2.4 * i,
          u = Math.cos(a),
          v = Math.sin(a),
          r = 0.067 * Math.sqrt(i)
        const h = 0.27 + 0.068 * Math.cos(a + j)
        const cx = u * r,
          cz = v * r
        k.tri(
          [cx - 0.037 * v, -0.051, cz + 0.037 * u],
          [cx + 0.037 * v, -0.051, cz - 0.037 * u],
          [cx + 0.084 * u, h, cz + 0.084 * v],
          i % 2 ? '#6b813c' : '#556e36'
        )
        if (i % 3 === 1)
          k.box(
            cx + 0.066 * u,
            h - 0.029,
            cz + 0.066 * v,
            0.045,
            0.049,
            0.057,
            j % 2 ? '#e5d46c' : '#dbb537',
            a,
            0,
            j
          )
      }
    })
  place(rack, yaw, () => {
    const metal = 'metal:#949795'
    k.box(0, 0.05, 0, 0.083, 0.078, 2.328, metal)
    for (const z of even(-1.257, 1.257, 5)) {
      k.rod(-0.36, 0.019, z, 0.12, 0.41, z, 0.016, metal, 5)
      k.rod(0.12, 0.41, z, 0.281, 0.04, z, 0.016, metal, 5)
    }
  })
  yield
  const timber = 'weatheredOak:#ad784a'
  for (const p of posts) place(p, west, () => k.box(0, 1.063, 0, 0.128, 2.436, 0.126, timber))
  place(seat, west + Math.PI, () => bench(k, 1.64, 'weatheredOak:#7e5c3b'))
  place(pergola, west, () => {
    for (const side of [-1, 1]) {
      k.box(0, 2.246, side * 0.74, 4.411, 0.176, 0.109, timber)
      for (const s of [-1, 1])
        k.rod(s * 1.72, 1.761, side * 0.74, s * 1.24, 2.24, side * 0.74, 0.064, timber, 4)
    }
    for (const x of even(-2.24, 2.24, 7)) k.box(x, 2.385, 0, 0.098, 0.142, 2.312, 'weatheredOak:#b28250')
    // The high open diamond trellis above the boarded screen.
    for (const h of [1.61, 2.169]) k.box(-0.1, h, 1.18, 10.9, 0.072, 0.065, timber)
    for (const x of even(-5.28, 5.08, 35))
      for (const d of [-1, 1])
        k.box(x, 1.89, 1.18 + 0.016 * d, 0.77, 0.037, 0.029, 'matte:#96734c', 0, 0, (d * Math.PI) / 4)
  })
}

export default { paint: grounds, homes: { w179453983: office } } satisfies Place
