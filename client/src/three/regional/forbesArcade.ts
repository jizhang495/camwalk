import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { arcade as plan, arcadePosts, forbesSteps, openFlight, stairPosts } from './ashbyPlan'
import {
  both,
  bow,
  brick,
  cast,
  dark,
  dressing,
  frame,
  glassCap,
  inForbes,
  lead,
  lunette,
  overArch,
  panel,
  pantiles,
  render,
  sheetTo,
  side,
  slab,
  weathered,
  worn,
} from './forbesParts'
import type { P3 } from './placeParts'

// The west half of the Forbes Mellon Library: the precast arcade, the rooms
// behind it and the tiled roof. Plan sizes come from the drawings on page 8 of the
// Arup Journal 3/1987 at 45.9 points to the metre, set to the mapped width of
// 27 m. Heights come from the 1 m survey of the Environment Agency and from the
// photographs on pages 9 and 12 and at
// https://cambridge2000.com/cambridge2000/html/0008/P8292269.html (29 August 2000)
// https://commons.wikimedia.org/wiki/File:Memorial_Court,_Clare_College,_Cambridge_-_geograph.org.uk_-_5915686.jpg
// (27 August 2018, for the present colours, curtains and glazed door).
const { pitch, half, post } = plan
const beam = 2.7,
  string = 4.4,
  parapet = 5.42,
  floor = 0.99,
  arch = { r: forbesSteps.half, spring: 2.68 }
// The slope of the roof on every side, from its eaves to the parapet above.
const eaves = { y: 6.6, x: 0.15, z: 11.4 },
  rise = 0.7,
  run = 2.85,
  crest = { x: eaves.x + run, z: eaves.z - run, y: eaves.y + rise * run, top: 9.05 }
/** Height of the main roof on its north and south slopes, z metres from the middle. */
const slope = (z: number) => eaves.y + rise * (eaves.z - Math.abs(z))

/** Pale cast stone, a little different from block to block. */
const blocks = [panel, '#d3cfc1', '#dfdbcf', panel, '#d6d1c2', '#dcd8cb', '#d0cbbc']

/** One long side of the arcade. The end posts stand just inside both ends. */
function arcade(k: Kit, w: number, open?: number) {
  const posts = arcadePosts(w),
    bays = posts.length - 1,
    wide = posts[1] - posts[0]
  const at = (i: number) => posts[i]
  for (let i = 0; i <= bays; i++) {
    slab(k, at(i), post, -0.3, string, 0, post, cast)
    slab(k, at(i), 0.38, -0.3, 0.46, 0.04, 0.38, cast)
  }
  for (let i = 0; i < bays; i++) {
    if (i === open) continue
    const x = at(i) + wide / 2,
      clear = wide - post
    slab(k, x, clear, beam, 2.96, -0.015, 0.27, cast)
    slab(k, x, clear, 2.96, 4.24, -0.1, 0.16, '#a39d92')
    // Four courses of cast stone blocks stand forward of the shadow round them.
    for (let r = 0; r < 4; r++) {
      const shift = r % 2 ? 0.62 : 0.31,
        cuts = [-clear / 2 + 0.055, -clear / 2 + shift, shift - 0.25, shift + 0.62, clear / 2 - 0.055]
      for (let j = 1; j < cuts.length; j++)
        slab(
          k,
          x + (cuts[j] + cuts[j - 1]) / 2,
          cuts[j] - cuts[j - 1] - 0.007,
          3.02 + r * 0.287,
          3.3 + r * 0.287,
          -0.03,
          0.1,
          blocks[(r * 3 + j * 5 + i) % blocks.length]
        )
    }
    slab(k, x, clear, 4.24, string, -0.01, 0.27, cast)
  }
  // The parapet of the terrace, in three weathered courses.
  for (const [a, b] of open === undefined
    ? [[0, bays]]
    : [
        [0, open],
        [open + 1, bays],
      ]) {
    const l = at(a) - (a ? post / 2 : 0.17),
      r = at(b) + (b < bays ? post / 2 : 0.17)
    slab(k, (l + r) / 2, r - l, string - 0.02, string + 0.05, 0.005, 0.25, '#8d877c')
    for (let c = 0; c < 3; c++) {
      const low = string + 0.05 + c * 0.32,
        n = Math.max(1, Math.round((r - l) / 1.25)),
        size = (r - l) / n
      for (let i = 0; i < n + (c % 2); i++) {
        const u = Math.max(l, l + (i - (c % 2 ? 0.5 : 0)) * size),
          v = Math.min(r, l + (i + (c % 2 ? 0.5 : 1)) * size)
        slab(
          k,
          (u + v) / 2,
          v - u - 0.006,
          low,
          low + 0.314,
          0.03,
          0.3,
          c === 2 ? weathered : blocks[(i * 3 + c + a) % blocks.length]
        )
      }
    }
    slab(k, (l + r) / 2, r - l, parapet - 0.02, parapet + 0.025, 0.035, 0.31, worn)
  }
}

/** The round arch, the vault and the steps up to the library. */
function entrance(k: Kit) {
  const { r, spring } = arch,
    edge = pitch / 2 - post / 2
  overArch(k, edge, spring, r, string, -0.01, cast)
  for (const s of both) {
    // The arch comes down on short blocks beside the posts.
    slab(k, s * (r + (edge - r) / 2), edge - r, spring - 0.02, 3.02, 0.012, 0.29, cast)
    slab(k, s * (edge + 0.02), post - 0.04, string, parapet, -0.02, 0.26, weathered)
  }
  bow(k, 0, spring, -2.3, r + 0.05, [-Math.PI / 2, Math.PI / 2], 14, 0.1, 4.55, '#e6dfd0')
  for (const s of both) slab(k, s * (r + 0.09), 0.18, -0.3, spring, -2.25, 3.2, render)
  slab(k, 0, 2 * edge, string - 0.02, string + 0.04, 0.01, 0.29, cast)
  // White lattice in front of a pale board, level with the parapets.
  const rail = '#eceae3',
    w = 2 * edge - 0.04
  slab(k, 0, w, string + 0.04, parapet - 0.06, -0.06, 0.03, '#cfcdc6')
  for (const y of [string + 0.09, parapet - 0.14, parapet]) k.box(0, y, -0.02, w, 0.04, 0.05, rail)
  for (let i = 0; i <= 3; i++) k.box((i / 3 - 0.5) * (w - 0.04), string + 0.5, -0.02, 0.04, 0.96, 0.05, rail)
  const [low, high] = [string + 0.11, parapet - 0.16],
    bay = (w - 0.04) / 3
  for (let i = 0; i < 3; i++)
    for (const s of both)
      k.box(
        (i - 1) * bay,
        (low + high) / 2,
        -0.02 + s * 0.006,
        Math.hypot(bay, high - low),
        0.026,
        0.024,
        rail,
        0,
        0,
        s * Math.atan2(high - low, bay)
      )

  const riser = floor / 6
  for (let i = 0; i < 6; i++) {
    const z = -forbesSteps.foot - i * 0.3
    slab(k, 0, 2 * r, i * riser - (i ? 0 : 0.3), (i + 1) * riser, z, 5.4 + z, 'portland:#cdc4b4')
    slab(k, 0, 2 * r, (i + 1) * riser - 0.03, (i + 1) * riser + 0.005, z + 0.012, 0.05, 'portland:#dcd4c5')
  }
  // Glazed screen with a pair of doors below the round head.
  const grey = 'enamel:#3d4845',
    glass = 'glass:#4c5b56',
    z = -4.35,
    transom = 2.95
  slab(k, 0, 2 * r, floor, transom, z, 0.03, glass)
  lunette(k, spring, r, z + 0.004, glass, Math.asin((transom - spring) / r))
  bow(k, 0, spring, z + 0.03, r - 0.035, [-Math.PI / 2, Math.PI / 2], 14, 0.07, 0.08, grey)
  for (const y of [floor + 0.05, transom]) k.box(0, y, z + 0.03, 2 * r, 0.1, 0.08, grey)
  for (const x of [-0.98, 0, 0.98]) k.box(x, (floor + transom) / 2, z + 0.03, x ? 0.08 : 0.1, 1.96, 0.08, grey)
  for (const s of both) {
    k.box(s * 0.49, floor + 0.16, z + 0.04, 0.86, 0.22, 0.05, grey)
    k.box(s * 0.12, floor + 1, z + 0.09, 0.03, 0.42, 0.04, 'metal:#c3c5c2')
    // The rails climb both walls and curl round at the foot.
    const x = s * (r - 0.09),
      out = s * (r + 0.41),
      steel = 'enamel:#34393a'
    const line = (y: number): P3[] => [
      [x, y + floor, -3.95],
      [x, y + floor, -3.6],
      [x, y + 0.12, -2.0],
      [x, y, -0.5],
      [out, y, 0.55],
    ]
    for (const y of [0.92, 0.62])
      line(y)
        .slice(1)
        .forEach((q, i) => k.rod(...line(y)[i], ...q, 0.022, steel, 6))
    for (const [px, pz, y] of [
      [x, -0.5, 0],
      [out, 0.55, 0],
      [x, -2, 0],
      [x, -3.6, floor],
    ])
      k.rod(px, y - 0.1, pz, px, y + 0.92, pz, 0.02, steel, 6)
  }
}

/** A strip of panes between boarded panels, from one jamb to the other. */
function strip(k: Kit, l: number, r: number, low: number, high: number, z: number, curtains = false) {
  const bays = Math.max(1, Math.round((r - l) / pitch)),
    wide = (r - l) / bays,
    mid = (low + high) / 2,
    h = high - low
  slab(k, (l + r) / 2, r - l, low, high, z, 0.05, dark)
  for (const y of [low + 0.035, high - 0.035]) k.box((l + r) / 2, y, z + 0.015, r - l, 0.07, 0.09, frame)
  for (let i = 0; i < bays; i++) {
    const x = l + i * wide,
      board = 0.4
    k.box(x + board / 2, mid, z + 0.01, board, h, 0.07, frame)
    for (let j = 1; j < 4; j++) k.box(x + (board * j) / 4, mid, z + 0.047, 0.012, h - 0.14, 0.006, '#6f5f58')
    const pane = (wide - board) / 3
    for (let j = 0; j < 3; j++) {
      const c = x + board + (j + 0.5) * pane
      k.box(c + pane / 2, mid, z + 0.02, 0.075, h, 0.1, frame)
      // An opening light has its own thicker frame.
      if (j === 1)
        for (const s of both) k.box(c + s * (pane / 2 - 0.075), mid, z + 0.02, 0.05, h - 0.1, 0.08, '#7d6b64')
      if (curtains && (i * 3 + j) % 4 === 1)
        k.box(c + pane * 0.26, mid, z + 0.004, pane * 0.3, h - 0.16, 0.012, '#c9c2b2')
    }
  }
}

/** Rooms on the ground floor behind the arcade, with canted corners. */
function ground(k: Kit) {
  const jamb = arch.r + 0.18
  const wall = (a: Vec2, b: Vec2, paint?: (w: number) => void) =>
    side(k, a, b, (w) => {
      slab(k, 0, w, -0.3, 2.86, 0, 0.3, render)
      slab(k, 0, w, -0.3, 0.13, 0.02, 0.1, '#cdbfab')
      paint?.(w)
    })
  for (const s of both) {
    const [near, far] = [s * jamb, s * 8.2]
    const ends: [Vec2, Vec2] =
      s < 0
        ? [
            [2.35, far],
            [2.35, near],
          ]
        : [
            [2.35, near],
            [2.35, far],
          ]
    wall(...ends, (w) => {
      strip(k, -w / 2 + (s < 0 ? 0.03 : 0.42), w / 2 - (s < 0 ? 0.42 : 0.03), 1.83, 2.72, 0.02)
      for (const x of [-0.55, 0.9]) k.box(s * x, 0.95, 0.006, 0.16, 0.07, 0.02, '#8b8173')
      k.cyl(s * (w / 2 - 0.12), 1.4, 0.07, 0.04, 0.04, 2.8, cast, 8)
    })
    const corner: [Vec2, Vec2] =
      s < 0
        ? [
            [3.27, -9.3],
            [2.35, -8.2],
          ]
        : [
            [2.35, 8.2],
            [3.27, 9.3],
          ]
    wall(...corner)
    const flank: [Vec2, Vec2] =
      s < 0
        ? [
            [10.1, -9.3],
            [3.27, -9.3],
          ]
        : [
            [3.27, 9.3],
            [10.1, 9.3],
          ]
    wall(...flank, (w) => {
      // A plain door leads from the common room and from the music rooms.
      const x = s < 0 ? -0.05 : -0.75
      k.box(x, 1.05, 0.02, 1.06, 2.2, 0.06, frame)
      k.box(x, 1.03, 0.055, 0.86, 2.04, 0.03, '#75635b')
      k.box(x, 1.45, 0.075, 0.5, 0.8, 0.01, dark)
      if (s > 0) strip(k, w / 2 - 3.2, w / 2 - 0.4, 1.83, 2.72, 0.02)
    })
    // The covered way ends at an arched door into the small octagon beyond.
    side(
      k,
      ...((s < 0
        ? [
            [10.1, -11.7],
            [10.1, -9.3],
          ]
        : [
            [10.1, 9.3],
            [10.1, 11.7],
          ]) as [Vec2, Vec2]),
      (w) => {
        slab(k, 0, w, -0.3, 2.86, 0, 0.3, render)
        const r = 0.55
        slab(k, 0, 2 * r + 0.24, -0.02, 1.85, 0.03, 0.05, frame)
        lunette(k, 1.85, r + 0.12, 0.031, frame)
        slab(k, 0, 2 * r, 0.02, 1.85, 0.045, 0.03, dark)
        lunette(k, 1.85, r, 0.048, dark)
        k.box(0, 1.2, 0.06, 0.06, 2.35, 0.02, frame)
      }
    )
  }
  // Paving and ceiling of the covered way on its three sides, and of the stair rooms.
  const flags = 'flags:#fff3de',
    ceiling = '#e2dccf'
  for (const [x, w, z, d] of [
    [1.17, 2.34, 0, 2 * half],
    [4.43, 4.15, -10.5, 2.4],
    [4.43, 4.15, 10.5, 2.4],
    [8.25, 3.5, -11.2, 3.8],
    [8.25, 3.5, 11.2, 3.8],
  ]) {
    k.box(x, -0.12, z, w, 0.16, d, flags)
    if (x > 2) k.box(x, plan.ceiling + 0.03, z, w - 0.02, 0.06, d, ceiling)
  }
  for (const s of both) k.box(1.2, plan.ceiling + 0.03, (s * (half + 1.5)) / 2, 2.4, 0.06, half - 1.5, ceiling)
}

/** The glazed upper rooms, set back behind the terrace. */
function upper(k: Kit) {
  const x = 1.05,
    z = 10.55,
    low = 4.3,
    high = 6.3
  // Terrace roof over the covered way.
  for (const s of both) {
    k.box(1.4, low - 0.08, (s * (half + 1.6)) / 2, 2.7, 0.14, half - 1.66, '#827f78')
    k.box(s < 0 ? 4.6 : 6.3, low - 0.08, s * 10.6, s < 0 ? 3.7 : 7.2, 0.14, 2.1, '#8e8a81')
  }
  k.box(1.4, low - 0.02, 0, 2.7, 0.14, 3.3, '#8e8a81')
  const glazed = (w: number, l = -w / 2, r = w / 2) => {
    slab(k, 0, w, low, 5.05, 0, 0.2, frame)
    strip(k, l, r, 5.0, high, 0, true)
  }
  side(k, [x, -z], [x, z], (w) => {
    glazed(w)
    for (let i = 0; i <= 7; i++) k.box((i / 7 - 0.5) * (w - 0.1), 5.3, 0.03, 0.09, 2, 0.14, '#83716a')
  })
  side(k, [6.5, -z], [x, -z], (w) => glazed(w))
  side(k, [x, z], [6.5, z], (w) => glazed(w))
}

/** Brick rooms above the covered ways and the walls round the open stair. */
function stairRooms(k: Kit) {
  const top = (z: number) => slope(z) - 0.06
  // Side of a room, up to the tiles. It faces east (1) or west (-1).
  const cheek = (x: number, low: number, s: number, near: number, far: number, way: number) =>
    sheetTo(
      k,
      [
        [x, low, s * near],
        [x, low, s * far],
        [x, top(far), s * far],
        [x, top(near), s * near],
      ],
      brick,
      [way, 0, 0]
    )
  for (const s of both) {
    const out = s < 0 ? 13.3 : 13.1,
      // The room on the north side leaves space for the stair beside it.
      end = s < 0 ? 8.05 : 10.1
    side(
      k,
      ...((s < 0
        ? [
            [end, -out],
            [6.5, -out],
          ]
        : [
            [6.5, out],
            [end, out],
          ]) as [Vec2, Vec2]),
      (w) => {
        // The stone lintel shows its underside alone.
        slab(k, 0, w, 2.82, top(out), 0, 0.25, brick)
        slab(k, 0, w, 2.8, 2.98, 0.03, 0.3, dressing)
      }
    )
    cheek(6.5, 2.8, s, 10.4, out, -1)
    if (s < 0) cheek(end, 2.8, s, 10.4, out, 1)
    cheek(10.09, -0.3, s, 10.4, 13.5, -1)
    for (const [px, pz] of stairPosts.filter(([, z]) => z * s > 0)) {
      k.box(px, 1.25, pz, post, 3.1, post, cast)
      k.box(px, 0.1, pz, 0.38, 0.72, 0.38, cast)
    }
  }
  side(k, [10.1, -10.6], [6.5, -10.6], (w) => {
    slab(k, 0, w, 2.86, top(10.6), 0, 0.2, brick)
    k.box(-1.1, 5.35, 0.02, 1, 2.1, 0.05, frame)
  })
}

/** Two flights up from the covered way, behind a wall, to the upper floor. */
function openStair(k: Kit) {
  const concrete = '#bdb7aa',
    steel = '#e4e2da',
    n = 12,
    riser = 4.3 / 24,
    turn = openFlight.to
  const flight = (x: number, z: number, step: number, y: number) => {
    const [reach, high] = [n * step, y + n * riser]
    for (let i = 0; i < n; i++)
      k.box(
        x,
        y + (i + 0.5) * riser,
        z + (i + 0.5) * step,
        openFlight.w,
        riser,
        Math.abs(step) + 0.03,
        concrete
      )
    k.box(
      x,
      (y + high) / 2 - 0.12,
      z + reach / 2,
      1.15,
      0.16,
      Math.hypot(reach, high - y),
      concrete,
      -Math.atan2(high - y, reach) + (reach < 0 ? Math.PI : 0)
    )
    for (const s of both) k.rod(x + s * 0.53, y + 1, z, x + s * 0.53, high + 1, z + reach, 0.022, steel, 6)
  }
  flight(openFlight.x, openFlight.from, -0.18, 0)
  flight(8.85, turn, 0.25, n * riser)
  k.box(8.05, n * riser - 0.08, turn - 0.4, 2.8, 0.16, 0.8, concrete)
  k.box(8.05, n * riser + 0.95, turn - 0.76, 2.8, 0.05, 0.05, steel)
  for (let i = 0; i <= 10; i++) k.box(6.65 + i * 0.28, n * riser + 0.45, turn - 0.76, 0.022, 1, 0.022, steel)
  k.box(8.95, 4.22, -11.6, 2.2, 0.16, 2, concrete)
}

/** The crest parapet with its cornice, then the flat roof and its lights. */
function parapets(k: Kit) {
  const end = 15.4,
    { x, z, y, top } = crest
  const line = (a: Vec2, b: Vec2) =>
    side(k, a, b, (w) => {
      slab(k, 0, w, y - 0.12, y + 0.05, 0.05, 0.4, lead)
      slab(k, 0, w + 0.02, y + 0.05, y + 0.14, 0.03, 0.4, cast)
      slab(k, 0, w - 0.06, y + 0.14, top - 0.2, -0.03, 0.34, '#d9d3c5')
      slab(k, 0, w + 0.16, top - 0.2, top - 0.06, 0.08, 0.45, weathered)
      slab(k, 0, w + 0.24, top - 0.06, top, 0.12, 0.49, worn)
    })
  line([x, -z], [x, z])
  line([end, -z], [x, -z])
  line([x, z], [end, z])
  for (const s of both)
    k.at(5.4, 0, s * 6.2, 0, () => {
      k.box(0, 9.05, 0, 2, 0.4, 2, 'metal:#b9c1c2')
      glassCap(k, 1.35, 9.24, 9.85, 4, Math.PI / 4)
    })
}

function roof(k: Kit) {
  const { x, z, y } = eaves
  // West slope, u from north to south.
  pantiles(
    k,
    (u, d, up) => [x + d, y + rise * d + up, u],
    [-z, z],
    () => 0,
    (u) => Math.min(run, z - Math.abs(u))
  )
  for (const s of both) {
    // Each side slope runs on over the stair room and the link behind it. The
    // link is cut off by its canted wall.
    const reach = s < 0 ? 13.62 : 13.42,
      edge = s < 0 ? { x: 10.5, z: -13.62 } : { x: 10.55, z: 13.42 }
    const cut = (u: number) => {
      const t = (u - edge.x) / (14.6 - edge.x)
      return z - (Math.abs(edge.z) + (9.4 - Math.abs(edge.z)) * t)
    }
    const lo = (u: number) => (u < 6.4 ? 0 : u < edge.x ? z - reach : u < 14.6 ? cut(u) : 2.0)
    const spot = (u: number, d: number, up: number): P3 => [u, y + rise * d + up, s * (z - d)]
    const hi = (u: number) => Math.min(run, u - x)
    for (const [a, b] of [
      [x, 3],
      [3, 6.4],
      [6.4, edge.x],
      [edge.x, 14.6],
      [14.6, 15.35],
    ])
      pantiles(k, spot, [a + 1e-4, b - 1e-4], lo, hi)
    // Hip tiles, then the edge of the lower roof.
    const at = (px: number, pz: number, lift = 0.05): P3 => [px, y + rise * (z - Math.abs(pz)) + lift, pz]
    k.rod(x, y + 0.05, s * z, crest.x, crest.y + 0.05, s * crest.z, 0.11, 'matte:#83594a', 7)
    const low = slope(reach)
    k.rod(6.42, y + 0.02, s * z, 6.42, low + 0.02, s * reach, 0.05, 'matte:#7d5a4b', 5)
    k.box((6.4 + edge.x) / 2, low - 0.07, s * (reach - 0.02), edge.x - 6.4, 0.16, 0.06, frame)
    k.rod(6.4, low - 0.02, s * (reach + 0.06), edge.x, low - 0.02, s * (reach + 0.06), 0.06, 'metal:#6d6a65', 6)
    k.rod(...at(edge.x, edge.z, -0.06), ...at(14.6, s * 9.4, -0.06), 0.055, 'metal:#6d6a65', 6)
    // Eaves boards along the side, up to the stair room.
    k.box(3.25, y - 0.09, s * (z - 0.03), 6.3, 0.15, 0.06, '#a89d92')
    k.rod(x, y - 0.02, s * (z + 0.05), 6.4, y - 0.02, s * (z + 0.05), 0.055, 'metal:#8d8982', 6)
    k.box(3.4, 6.36, s * (z - 0.45), 6.4, 0.05, 0.92, '#8b7d73')
  }
  k.box(x + 0.03, y - 0.09, 0, 0.06, 0.15, 2 * z, '#a89d92')
  k.rod(x - 0.05, y - 0.02, -z, x - 0.05, y - 0.02, z, 0.055, 'metal:#8d8982', 6)
  k.box(x + 0.46, 6.36, 0, 0.92, 0.05, 2 * z, '#8b7d73')
  // Slots in the soffit, one to each rafter.
  for (let i = 0; i < 70; i++) k.box(x + 0.5, 6.326, (i / 69 - 0.5) * (2 * z - 0.7), 0.8, 0.02, 0.12, '#5c5049')
  // Snow guard along the third course.
  k.rod(x + 0.62, y + 0.52, -z + 0.7, x + 0.62, y + 0.52, z - 0.7, 0.018, 'metal:#cfd2d0', 5)
  for (let i = 0; i < 34; i++)
    k.box(x + 0.62, y + 0.5, (i / 33 - 0.5) * (2 * z - 1.5), 0.05, 0.06, 0.05, 'metal:#cfd2d0')
}

export function forbesArcade(k: Kit) {
  inForbes(k, () => {
    side(k, [0, -half], [0, half], (w) => {
      arcade(k, w, 3)
      entrance(k)
    })
    side(k, [6.92, -half], [0, -half], (w) => arcade(k, w))
    side(k, [0, half], [6.92, half], (w) => arcade(k, w))
    ground(k)
    upper(k)
    stairRooms(k)
    openStair(k)
    roof(k)
    parapets(k)
  })
}
