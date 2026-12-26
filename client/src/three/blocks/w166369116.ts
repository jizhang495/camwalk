import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, flat, on, panel, slope, type Look } from '../regional/defrevilleParts'
import { grounds, onSite, pave } from '../regional/hamiltonParts'
import { hamiltonsBlock, hamiltonsScreen, hamiltonsStores, storePosts } from '../regional/hamiltonPlan'
import { flatRoof, glassRail, graphite, metalWall, type Pane } from '../regional/modernParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The Hamiltons, 90 Chesterton Road, serviced flats of buff brick. A set-back
// floor in grey metal lies under a thin roof, a bay in pale metal stands at the
// west end, and a pale fascia with raised letters covers the entrance.
// https://www.geograph.org.uk/photo/4020871 (10 June 2014)
// https://www.rightmove.co.uk/properties/95738991 and /34004587 (agents' views)
// Letters on the fascia are readable in https://www.rightmove.co.uk/properties/91741634.
// The garden side shows behind Hamilton Court in https://www.rightmove.co.uk/properties/96621568.
// The outline on the map is about three metres too wide in the east and four too
// deep: the walls here follow the height survey of 2022. Both side walls are estimates.
const buff = coat('gault:#c8a881'),
  grey = flat('#b3b5b6'),
  metal = flat('#8a8b8e')
const look: Look = { brick: buff, red: buff, stone: '#b7ab98', frame: graphite }
const { left, right, bay, front, step, rear } = hamiltonsBlock
const parapet = 9.2,
  roof = 11.7

/** Window with a panel of dark louvres on one side or on both. */
function louvred(k: Kit, x: number, w: number, low: number, top: number, sides: [number, number]) {
  const [a, b] = sides
  const l = x - w / 2
  for (const [from, wide] of [
    [l, a],
    [l + w - b, b],
  ]) {
    if (!wide) continue
    k.box(from + wide / 2, (low + top) / 2, -0.05, wide, top - low, 0.05, dim(graphite, 0.8))
    const n = Math.round((top - low) / 0.11)
    for (let i = 0; i < n; i++)
      k.box(
        from + wide / 2,
        low + ((i + 0.5) * (top - low)) / n,
        -0.015,
        wide - 0.08,
        0.045,
        0.05,
        dim(graphite, 1.15),
        0.5
      )
  }
  k.box(l + a, (low + top) / 2, -0.02, 0.06, top - low, 0.08, graphite)
  if (b) k.box(l + w - b, (low + top) / 2, -0.02, 0.06, top - low, 0.08, graphite)
}
const large = (x: number, w: number): Pane[] => [
  { x, w, low: 3.72, top: 5.25 },
  { x, w, low: 5.95, top: 8.15 },
]
const small = (x: number, w = 1.08): Pane[] => [
  { x, w, low: 3.86, top: 5.24 },
  { x, w, low: 6.75, top: 8.12 },
]

function street(k: Kit) {
  const at = (u: number) => u - left
  const singles: [number, [number, number]][] = [
    [8.75, [0, 0.36]],
    [10.9, [0.36, 0]],
    [14.2, [0, 0.36]],
    [16.1, [0.36, 0]],
  ]
  metalWall(
    k,
    [left, front],
    [bay, front],
    parapet,
    look,
    [
      ...large(at(5.4), 1.95),
      ...singles.flatMap(([u]) => small(at(u))),
      // Glazed ground floor behind the fascia.
      { x: at(5.9), w: 3, low: 0.05, top: 2.5, lights: 3, transom: 0 },
      { x: at(12.1), w: 2.5, low: 0.05, top: 2.5, lights: 2 },
    ],
    {
      head: false,
      more: (w) => {
        for (const p of large(at(5.4), 1.95)) louvred(k, p.x, p.w, p.low, p.top, [0.34, 0.3])
        for (const [u, s] of singles) for (const p of small(at(u))) louvred(k, p.x, p.w, p.low, p.top, s)
        // Louvres and brick piers beside the entrance.
        for (const u of [8.4, 10.3]) k.box(at(u), 1.27, 0.01, 0.7, 2.5, 0.06, dim(graphite, 0.85))
        k.box(at(13.2), 1.1, 0.05, 0.04, 0.7, 0.05, '#c3c6c7')
        k.box(w / 2, parapet + 0.03, -0.06, w + 0.1, 0.09, 0.36, '#a9a69d')
        downpipe(k, 0.32, parapet - 0.75, 3.5, '#9fa5a8', 0.1)
        k.box(0.32, parapet - 0.55, 0.12, 0.26, 0.36, 0.22, '#9fa5a8')
      },
    }
  )
  // Pale metal bay, a little in front of the brick.
  const out = front - step
  on(k, [bay, front], [bay, out], (w) => panel(k, 0, w, -0.16, parapet + 0.08, 0, flat('#55595d')))
  metalWall(
    k,
    [bay, out],
    [right, out],
    parapet + 0.08,
    { ...look, brick: grey },
    [
      ...large(2, 2.05).map((p) => ({ ...p, top: p.top + (p.low > 5 ? 0.12 : 0) })),
      { x: 2, w: 2.05, low: 0.1, top: 2.4, lights: 2 },
    ],
    {
      head: false,
      more: (w) => {
        for (const p of large(2, 2.05))
          louvred(k, p.x, p.w, p.low, p.top + (p.low > 5 ? 0.12 : 0), [0.22, 0.42])
        // Joints between the panels.
        for (const y of [2.75, 3.6, 5.6, 8.4]) k.box(w / 2, y, 0.004, w, 0.022, 0.012, '#8b8e90')
        for (const x of [0.86, 3.16])
          for (const [a, b] of [[-0.1, 9.2]]) k.box(x, (a + b) / 2, 0.004, 0.022, b - a, 0.012, '#8b8e90')
        k.box(w / 2, parapet + 0.12, -0.06, w + 0.06, 0.08, 0.3, '#9b9ea0')
      },
    }
  )
  // Fascia over the ground floor, bent out towards the street.
  const [a, b] = [left - 1.05, 13.85]
  const v = -0.75
  on(k, [a, v], [b, v], (w) => {
    panel(k, 0, w, 2.5, 3.62, 0, grey)
    k.box(w / 2, 3.24, 0.008, w, 0.03, 0.03, '#90938f')
    for (let i = 1; i < 6; i++) k.box((i * w) / 6, 3.05, 0.004, 0.02, 1.1, 0.012, '#8f9294')
    k.sign(9.35, 2.86, 0.02, 2.5, 0.5, 'The Hamiltons', 'transparent', '#e3e3e1', 0, {
      font: 'Century Gothic, Futura, Avenir, sans-serif',
      weight: 500,
      height: 0.72,
      border: false,
      raised: true,
      tracking: 0.03,
      pixelsPerMetre: 420,
    })
  })
  // Its lid and underside end just behind the fascia.
  const near = v + 0.015
  k.box((a + b) / 2, 3.6, -(near + front) / 2, b - a - 0.03, 0.06, front - near, '#a4a7a8')
  k.box((a + b) / 2, 2.525, -(near + front) / 2, b - a - 0.03, 0.05, front - near, '#3f4347')
  for (const [u, s] of [
    [a, -1],
    [b, 1],
  ])
    on(k, s < 0 ? [u, front] : [u, v], s < 0 ? [u, v] : [u, front], (w) => panel(k, 0, w, 2.5, 3.62, 0, grey))
}

function sides(k: Kit) {
  const depth = rear - front
  const row = (v: number, w: number): Pane[] => [
    { x: v, w, low: 0.95, top: 2.25 },
    { x: v, w, low: 3.86, top: 5.2 },
    { x: v, w, low: 6.75, top: 8.1 },
  ]
  metalWall(k, [right, front - step], [right, rear], parapet, look, [...row(5.5, 0.9), ...row(11.4, 0.9)], {
    head: false,
  })
  metalWall(
    k,
    [left, rear],
    [left, front],
    parapet,
    look,
    [...row(depth - 11.4, 0.9), ...row(depth - 5.5, 0.9)],
    {
      head: false,
    }
  )
  const w = right - left
  metalWall(
    k,
    [right, rear],
    [left, rear],
    parapet,
    look,
    [
      ...[2.2, 6.6, 11, w - 2.2].flatMap((x) => [
        { x, w: 2.3, low: 3.7, top: 5.3, lights: 2 },
        { x, w: 2.3, low: 6.05, top: 8.2, lights: 2 },
        { x, w: 2.1, low: 0.1, top: 2.4, lights: 2 },
      ]),
    ],
    {
      head: false,
      more: () => {
        k.box(w / 2, parapet + 0.03, -0.06, w + 0.1, 0.09, 0.36, '#a9a69d')
        for (const x of [4.4, w - 0.4]) downpipe(k, x, parapet - 0.2, 0, '#9fa5a8', 0.1)
        // Lean-to with a grey roof along the garden.
        const x = right - hamiltonsScreen.u
        k.box(x, 2.72, 0.75, 5.6, 0.1, 1.6, '#8d979c', 0.12)
        k.box(x, 1.2, hamiltonsScreen.out, hamiltonsScreen.w, 2.4, 0.1, '#b79a76')
      },
    }
  )
}

/** Attic floor in grey metal, its glass doors, the terrace rail and the thin roof. */
function attic(k: Kit) {
  const [a, b, near, far] = [left + 0.7, right - 0.75, 3, 15.6]
  flatRoof(k, [left, right], [front - 0.02, rear], parapet - 0.02, '#a9a69d', '#8d8c88', 0.02)
  const door = (x: number): Pane => ({ x, w: 1.62, low: parapet + 0.08, top: 11.25, lights: 2 })
  const w = b - a
  const panels: Look = { ...look, brick: metal }
  const row = [3, 6.4, 11.7, 15.1].map((x) => door(x * (w / 17.3)))
  metalWall(k, [a, near], [b, near], roof, panels, row, {
    head: false,
    base: parapet - 0.05,
    more: () => {
      for (const x of [1.6, 4.75, 8.1, 10.1, 13.4, 16.3])
        k.cyl(x * (w / 17.3), 10.75, 0.05, 0.12, 0.12, 0.1, '#2c2f32', 10)
      for (let i = 1; i < 12; i++) k.box((i * w) / 12, 10.45, 0.003, 0.015, 2.4, 0.01, '#717377')
    },
  })
  metalWall(k, [b, near], [b, far], roof + 0.1, panels, [], { head: false, base: parapet - 0.05 })
  metalWall(k, [b, far], [a, far], roof + 0.45, panels, row, { head: false, base: parapet - 0.05 })
  metalWall(k, [a, far], [a, near], roof + 0.1, panels, [], { head: false, base: parapet - 0.05 })
  // The roof rises to the garden and stands far over both terraces.
  const [y0, y1] = [roof + 0.12, roof + 0.72]
  const [u0, u1, v0, v1] = [a - 0.35, b + 0.35, near - 0.95, far + 1.1]
  const cover = flat('#5c6266')
  slope(
    k,
    [
      [u0, y0, -v0],
      [u1, y0, -v0],
      [u1, y1, -v1],
      [u0, y1, -v1],
    ],
    cover
  )
  const turn = Math.atan2(y1 - y0, v1 - v0)
  const mid = (v0 + v1) / 2,
    long = Math.hypot(v1 - v0, y1 - y0)
  k.box((u0 + u1) / 2, (y0 + y1) / 2 - 0.12, -mid, u1 - u0, 0.2, long, '#6f7579', turn)
  k.box((u0 + u1) / 2, y0 - 0.06, -v0 + 0.05, u1 - u0 + 0.1, 0.26, 0.12, '#7c8286')
  k.box((u0 + u1) / 2, y1 - 0.06, -v1 - 0.05, u1 - u0 + 0.1, 0.26, 0.12, '#7c8286')
  for (const u of [u0, u1]) k.box(u, (y0 + y1) / 2 - 0.04, -mid, 0.1, 0.24, long + 0.1, '#7c8286', turn)
  for (const u of [u0 + 0.35, u1 - 0.35]) downpipe2(k, u, near - 0.1, roof, parapet)
  // Steel posts and glass round the terrace.
  const post = '#aeb3b5'
  for (const [p, q] of [
    [
      [left + 0.15, front + 0.2],
      [right - 0.1, front + 0.2],
    ],
    [
      [right - 0.1, rear - 0.2],
      [left + 0.15, rear - 0.2],
    ],
    [
      [right - 0.1, front + 0.2],
      [right - 0.1, near + 0.2],
    ],
    [
      [left + 0.15, near + 0.2],
      [left + 0.15, front + 0.2],
    ],
  ] as [Vec2, Vec2][])
    on(k, p, q, (l) => {
      glassRail(k, 0, l, parapet + 0.05, 0, post, 0.95)
      const n = Math.max(1, Math.round(l / 1.45))
      for (let i = 0; i <= n; i++) k.box((i * l) / n, parapet + 0.5, 0.02, 0.045, 0.98, 0.045, post)
    })
}
const downpipe2 = (k: Kit, u: number, v: number, top: number, foot: number) =>
  on(k, [u, v], [u + 1, v], () => downpipe(k, 0, top, foot, '#9fa5a8', 0.06))

/** Brick screens at the pavement with stores for bins and bicycles behind them. */
function stores(k: Kit) {
  const { near, far, gate } = hamiltonsStores
  for (const span of hamiltonsStores.spans) {
    const [a, b] = span
    const w = b - a,
      u = (a + b) / 2
    for (const [s, v] of storePosts(span)) k.box(s, 1.05, -v, 0.1, 2.2, 0.1, '#7d8285')
    for (const v of [near + 0.2, far]) k.box(u, 2.12, -v, w + 0.3, 0.16, 0.08, '#aeb3b5')
    k.box(u, 2.27, -(near + far) / 2, w + 0.7, 0.07, far - near + 0.7, '#8f7a5e', 0.05)
    k.box(u, 2.33, -(near + far) / 2, w + 0.74, 0.04, far - near + 0.74, '#5d625f', 0.05)
  }
  // Grey gates of the bin store.
  k.box(gate.u, 0.98, -gate.v, gate.w, 1.75, 0.06, '#878d90')
  for (const x of [6.15, 7, 7.85]) k.box(x, 0.98, 6.6, 0.05, 1.8, 0.05, '#6d7376')
  for (let i = 0; i < 12; i++) k.box(6.22 + i * 0.14, 0.98, 6.585, 0.02, 1.7, 0.02, '#747a7d')
}

const model: BuildingDetail = {
  id: 'w166369116',
  name: 'The Hamiltons',
  aliases: ['90 Chesterton Road'],
  view: [793.3, -1229.6, 795.6, -1220.6, 4.8],
  wall: 'stock:#cdb08a',
  roof: 'matte:#7e8489',
  eaves: parapet,
  mass(k) {
    onSite(k, 'hamiltons', () => {
      street(k)
      sides(k)
      attic(k)
      if (k.scope === 'building') return
      stores(k)
      pave(
        k,
        [
          [0.3, -7.4],
          [21.8, -7.4],
          [21.8, -6.6],
          [0.3, -6.6],
        ],
        'asphalt:#aeaaa2'
      )
      pave(
        k,
        [
          [0.3, -6.6],
          [15.6, -6.6],
          [15.6, front],
          [0.3, front],
        ],
        'flags:#b4aea1'
      )
      pave(
        k,
        [
          [0.3, front],
          [left, front],
          [left, 19.5],
          [0.3, 19.5],
        ],
        'asphalt:#a09b93'
      )
    })
    grounds(k, 'hamiltons', {
      brick: coat('gault:#c8a881'),
      coping: '#b89a72',
      leaves: ['#8aa65a', '#7a964c', '#98b268', '#6a8542'],
      core: ['#55702f', '#4d662b'],
    })
    return true
  },
}
export default model
