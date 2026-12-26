import type { Feature, Vec2 } from '../../geo'
import { sashWindow } from '../blocks/sashWindow'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { yawOf } from '../streetPlan'
import {
  backDoor,
  bands,
  brickwork,
  bargeboards,
  clay,
  cornerGable,
  crest,
  finial,
  front,
  gault,
  iron,
  lead,
  light,
  paradeSection,
  partyStack,
  red,
  redPot,
  roof,
  slates,
  white,
  type Section,
  type Shell,
} from './parkParade'
import {
  corners,
  cornerSide,
  fenceHigh,
  parade,
  paradeGarden,
  wallHigh,
  yardFences,
  yardParts,
  yardWall,
  yardWallHigh,
  type Garden,
  type House,
} from './parkParadePlan'
import { boardFence, gardenWall, pave, shrub } from './placeParts'
import { closeBoards } from './closeBoards'
import { onFace, rowOf, skin } from './richmondParts'
import { stack } from './tenisonMasonry'

// Houses 16 to 27 Park Parade from the ground up, their backs, gardens and yards.
const both = [-1, 1] as const
type P3 = [number, number, number]
/** Pavement of each half of the terrace in metres above the Cam. The street falls to the river. */
const levelOf = (no: number) => (no < 22 ? 2.1 : 2.03)

export function paradeHouse(k: Kit, site: Feature, no: number) {
  const h = parade.find((e) => e.no === no)!
  if (site.points.length !== 6) return false
  const c = corners(site.points, h.hand),
    level = levelOf(no)
  const row = rowOf(c.left, c.right, level),
    s = paradeSection
  const main = row.local(c.main),
    deep = main[1],
    w = row.length
  const partyAt = (d: number): Vec2 => {
    const from = h.hand < 0 ? c.left : c.right,
      l = Math.hypot(c.party[0] - from[0], c.party[1] - from[1])
    return [from[0] + ((c.party[0] - from[0]) * d) / l, from[1] + ((c.party[1] - from[1]) * d) / l]
  }
  const party = row.local(partyAt(deep))
  const lean: [number, number] =
    h.hand < 0 ? [party[0] / deep, (main[0] - w) / deep] : [main[0] / deep, (party[0] - w) / deep]
  const shell: Shell = { ...h, w, deep, lean }
  const side = h.top === 'corner'
  onFace(k, site, level, c.left, c.right, (_, base, grade) => {
    front(k, shell, s, base, grade)
    roof(k, shell, s, side)
    if (h.hand < 0) partyStack(k, w, s, h.kind)
  })
  back(k, site, h, s, deep, partyAt)
  if (side) cornerElevation(k, site, c.main, c.left, s, deep, level)
  if (k.scope === 'district') {
    garden(k, paradeGarden(h, site.points), h)
    if (no === 16) yards(k)
    if (no > 20 && no < 23) verge(k, c, row, no)
  }
  return true
}

/** Rear wall, wing and end walls. The wings pair up under one gable with the ridge on the party wall. */
function back(k: Kit, site: Feature, h: House, s: Section, deep: number, partyAt: (d: number) => Vec2) {
  const c = corners(site.points, h.hand),
    level = levelOf(h.no),
    left = h.hand < 0
  const row = rowOf(c.left, c.right, level)
  const [eave, top] = { half: [5.2, 7], own: [4.9, 5.95], loft: [7.9, 8.55] }[h.wing]
  const rim = s.eaves + 0.1
  const pitch = (s.ridge - s.eaves) / (deep - s.crest + 0.2)
  const inside = (y: number) => (y > s.eaves ? deep + 0.2 - (y - s.eaves) / pitch - 0.05 : deep - 0.3)
  const span = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  const doorTint = h.no % 2 ? '#3f5a4c' : '#4b5a66'
  // Wall of the main block. The part over the wing stays bare.
  const near = partyAt(deep)
  const [from, to] = left ? [c.main, near] : [near, c.main]
  onFace(k, site, level, from, to, (w, base) => {
    brickwork(k, [
      [0, base],
      [w, base],
      [w, rim],
      [0, rim],
    ])
    k.box(w / 2, s.eaves - 0.03, 0.15, w, 0.11, 0.13, iron)
    const wide = span(c.main, c.jog),
      x = left ? wide / 2 : w - wide / 2
    if (wide > 1.3) {
      light(k, x, 0.8, 1, 2.45, true)
      light(k, x, 0.8, 3.75, 5.2, true)
    }
  })
  // Side of the wing towards its own yard.
  const [p, q] = left ? [c.jog, c.wing] : [c.wing, c.jog]
  onFace(k, site, level, p, q, (w, base, grade) => {
    brickwork(k, [
      [0, base],
      [w, base],
      [w, eave],
      [0, eave],
    ])
    k.box(w / 2, eave - 0.04, 0.12, w, 0.1, 0.12, iron)
    const x = (f: number) => (left ? f * w : w - f * w)
    backDoor(k, x(0.24), grade(x(0.24)) + 0.05, doorTint)
    light(k, x(0.62), 1.02, 0.95, 2.3, true)
    light(k, x(0.3), 0.72, 3.45, 4.6)
    light(k, x(0.72), 0.82, 3.45, 4.6)
    if (h.wing === 'loft') light(k, x(0.5), 1.1, 6.1, 7.3)
  })
  // Gable end towards the path, half of it for each house of a pair.
  const [a, b] = left ? [c.wing, c.party] : [c.party, c.wing]
  onFace(k, site, level, a, b, (w, base) => {
    const line: Vec2[] = [
      [0, base],
      [w, base],
    ]
    if (h.wing === 'own') line.push([w, eave], [w / 2, top - 0.04], [0, eave])
    else
      line.push(
        ...((left
          ? [
              [w, top - 0.04],
              [0, eave],
            ]
          : [
              [w, eave],
              [0, top - 0.04],
            ]) as Vec2[])
      )
    brickwork(k, line)
    const x = left ? w * 0.42 : w * 0.58
    light(k, x, 1, 0.95, 2.3, true)
    if (h.no % 4 === 1) {
      // Small boxed-out window of the upper room.
      k.box(x, 4.02, 0.22, 1.5, 1.55, 0.44, h.no === 17 ? 'matte:#a08e78' : '#d9d5ca')
      k.box(x, 4.82, 0.24, 1.6, 0.06, 0.54, lead)
      k.at(x, 0, 0.445, 0, () => light(k, 0, 0.8, 3.65, 4.6))
    } else light(k, x, 0.92, 3.4, 4.65, true)
    if (h.wing === 'loft') light(k, x, 1.1, 6.05, 7.3)
  })
  // Blind walls against the plain neighbours and at the open end of No. 21.
  if (h.no === 16)
    onFace(k, site, level, c.party, c.left, (w, base) =>
      brickwork(k, [
        [0, base],
        [w, base],
        [w, rim],
        [w - s.crest, s.ridge - 0.05],
        [w - inside(top), top - 0.03],
        [0, top - 0.03],
      ])
    )
  if (h.no === 27)
    onFace(k, site, level, c.right, c.main, (w, base) =>
      brickwork(k, [
        [0, base],
        [w, base],
        [w, rim],
        [s.crest, s.ridge - 0.05],
        [0, rim],
      ])
    )
  if (h.no === 21)
    onFace(k, site, level, c.right, c.party, (w, base) => {
      brickwork(k, [
        [0, base],
        [w, base],
        [w, eave],
        [deep, eave],
        [deep, rim],
        [s.crest, s.ridge - 0.05],
        [0, rim],
      ])
      k.box((deep + w) / 2, eave - 0.04, 0.12, w - deep, 0.1, 0.12, iron)
      // Lead along the edge of the slates.
      for (const [d, y, e, z] of [
        [-0.1, s.eaves, s.crest, s.ridge],
        [s.crest, s.ridge, deep + 0.1, s.eaves],
      ])
        k.box(
          (d + e) / 2,
          (y + z) / 2,
          0.03,
          Math.hypot(e - d, z - y),
          0.09,
          0.1,
          lead,
          0,
          0,
          Math.atan2(z - y, e - d)
        )
      light(k, deep + 2.4, 0.7, 3.4, 4.5)
      light(k, deep + 5.4, 0.7, 1.1, 2.2)
    })
  // Roof of the wing, let into the slates behind the ridge.
  const [xj] = row.local(c.jog),
    [xw, dw] = row.local(c.wing),
    [xp, dp] = row.local(c.party)
  const out = Math.sign(xj - xp),
    end = Math.max(dw, dp) + 0.12
  onFace(k, site, level, c.left, c.right, () => {
    const line = (d: number) => xj + ((xw - xj) * (d - deep)) / (dw - deep)
    const rib = (d: number) => row.local(partyAt(d))[0]
    if (h.wing === 'own') {
      const mid = (d: number) => (line(d) + rib(d)) / 2,
        wide = Math.abs(line(deep) - rib(deep)) / 2,
        fall = (top - eave) / wide
      for (const e of both) {
        const edge = (d: number) => (e === out ? line(d) : rib(d)) + e * 0.14
        const y = eave - 0.14 * fall
        const i = deep - 0.05
        skin(
          k,
          [
            [edge(i), y, -i],
            [edge(end), y, -end],
            [mid(end), top, -end],
            [mid(i), top, -i],
          ],
          [e, 2, 0],
          slates
        )
      }
      k.box(mid(deep + 4), top + 0.03, -(deep + end) / 2, 0.18, 0.1, end - deep, 'slate:#8f9198')
      return
    }
    const wide = Math.abs(line(deep) - rib(deep)),
      fall = (top - eave) / wide,
      y = eave - 0.14 * fall
    const [i, j] = [inside(y), inside(top)]
    skin(
      k,
      [
        [line(Math.max(i, deep)) + out * 0.14, y, -i],
        [line(end) + out * 0.14, y, -end],
        [rib(end), top, -end],
        [rib(j), top, -j],
      ],
      [out, 2, 0],
      slates
    )
    if (h.wing === 'loft') {
      // Cheek of the raised attic above the main slates.
      const u = line(deep)
      skin(
        k,
        [
          [u, s.eaves, -deep - 0.02],
          [u, eave, -deep - 0.02],
          [u, eave, -inside(eave)],
          [u, s.eaves, -deep + 0.4],
        ],
        [out, 0, 0],
        slates
      )
    } else {
      k.box(rib(deep + 3), top + 0.03, -(j + end) / 2, 0.2, 0.1, end - j, 'slate:#8f9198')
      // One stack stands on the end of each shared ridge.
      if (h.hand > 0 || h.no === 16)
        stack(k, rib(end - 0.8), -(end - 0.8), top - 0.7, top + 1.15, 0.5, 0.95, gault, 2, '#8a7a5e', gault)
    }
  })
}

/** Side of No. 22 on St John's Road: stack, second gable, square bay and the name of the street. */
function cornerElevation(k: Kit, site: Feature, a: Vec2, b: Vec2, s: Section, deep: number, level: number) {
  onFace(k, site, level, a, b, (w, base) => {
    const at = (d: number) => w - d,
      rim = s.eaves + 0.1
    const c = at(cornerGable.ridge),
      half = deep + 0.2 - cornerGable.ridge,
      slope = (s.ridge - s.eaves) / half,
      run = (s.ridge - 0.05 - rim) / slope
    brickwork(k, [
      [0, base],
      [w, base],
      [w, rim],
      [c + run, rim],
      [c, s.ridge - 0.05],
      [Math.max(0, c - run), rim],
      [0, rim],
    ])
    const [d0, d1, reach] = cornerSide.stack,
      m = at((d0 + d1) / 2),
      wide = d1 - d0
    const [e0, e1, out] = cornerSide.bay,
      bay = at((e0 + e1) / 2)
    bands(k, 'timber', 0, m - wide / 2, [
      [bay - 1.35, bay + 1.35, 0, 3.6],
      [bay - 0.62, bay + 0.62, 3.6, 5.5],
    ])
    bands(k, 'timber', m + wide / 2, w - 0.02)
    k.box((m + wide / 2 + w) / 2, s.eaves - 0.03, 0.14, w - m - wide / 2, 0.12, 0.16, iron)
    // The stack leaves the wall at the ground and narrows above the eaves.
    k.box(m, (base + 6.1) / 2, reach / 2 - 0.02, wide, 6.1 - base, reach + 0.04, gault)
    k.box(m, 6.14, reach / 2 - 0.02, wide + 0.04, 0.1, reach + 0.06, lead)
    stack(k, m, reach / 2 - 0.33, 6, s.ridge + 2.55, 1.28, reach + 0.55, gault, 3, redPot, red)
    k.box(m, s.ridge + 1.95, reach / 2 - 0.33, 1.34, 0.09, reach + 0.61, red)
    bands(k, 'timber', m - wide / 2, m - wide / 2)
    // Sashes with red heads over the bay and in the gable.
    for (const [x, wideSash, low, high] of [
      [bay, 0.9, 3.72, 5.2],
      [bay, 0.8, 6.55, 7.65],
    ]) {
      k.box(x, (low + high) / 2, 0.012, wideSash + 0.12, high - low + 0.1, 0.05, white)
      sashWindow(k, x, (low + high) / 2, 0.025, wideSash, high - low, 1, white)
      k.box(x, low - 0.08, 0.06, wideSash + 0.3, 0.11, 0.2, white)
      k.box(x, high + 0.17, 0.012, wideSash + 0.4, 0.22, 0.05, red)
      for (const e of both) k.box(x + e * (wideSash / 2 + 0.16), high - 0.08, 0.01, 0.17, 0.3, 0.045, red)
    }
    // Square bay of four lights with leaded panes above the transom.
    const bw = e1 - e0,
      z = out - 0.06
    k.box(bay, (base + 0.45) / 2, out / 2, bw, 0.45 - base, out, gault)
    k.box(bay, 0.5, out / 2 + 0.03, bw + 0.08, 0.12, out + 0.06, white)
    k.box(bay, 1.5, out / 2 - 0.06, bw - 0.1, 1.95, out - 0.06, 'glass:#354153')
    for (let i = 0; i <= 4; i++) k.box(bay + (i / 4 - 0.5) * (bw - 0.1), 1.5, z, 0.1, 1.95, 0.12, white)
    for (const y of [0.6, 1.82, 2.45]) k.box(bay, y, z, bw - 0.02, 0.1, 0.13, white)
    for (const e of both) {
      k.box(bay + e * (bw / 2 - 0.05), 1.5, 0.04, 0.1, 1.95, 0.12, white)
      for (const y of [0.6, 1.82, 2.45]) k.box(bay + e * (bw / 2 - 0.05), y, out / 2, 0.11, 0.1, out, white)
    }
    for (let i = 0; i < 4; i++)
      k.box(bay + ((i + 0.5) / 4 - 0.5) * (bw - 0.1), 2.13, out - 0.09, 0.016, 0.55, 0.03, iron)
    k.box(bay, 2.6, out / 2 + 0.03, bw + 0.1, 0.22, out + 0.08, white)
    k.box(bay, 2.75, out / 2 + 0.07, bw + 0.28, 0.09, out + 0.2, iron)
    const [l, r, f, y] = [bay - bw / 2 - 0.16, bay + bw / 2 + 0.16, out + 0.18, 2.8]
    skin(
      k,
      [
        [l, y, f],
        [r, y, f],
        [r - 0.75, 3.5, 0.01],
        [l + 0.75, 3.5, 0.01],
      ],
      [0, 1, 1],
      slates
    )
    skin(
      k,
      [
        [l, y, f],
        [l + 0.75, 3.5, 0.01],
        [l, y, 0],
      ],
      [-1, 1, 0],
      slates
    )
    skin(
      k,
      [
        [r, y, f],
        [r - 0.75, 3.5, 0.01],
        [r, y, 0],
      ],
      [1, 1, 0],
      slates
    )
    // White name plate, seen in 2008 (Geograph 767940).
    k.sign((m + wide / 2 + w) / 2 + 0.1, 3.02, 0.03, 1.2, 0.17, 'ST JOHN’S ROAD', '#e8e6dc', '#23252a', 0, {
      border: true,
    })
    bargeboards(k, c, [half, half], s.eaves, s.ridge + 0.02, 0.36, 0.36)
    finial(k, c, s.ridge + 0.05, 0.3)
  })
}

/** Paving between the pavement of St John's Road and the side walls of Nos 21 and 22. */
function verge(k: Kit, c: ReturnType<typeof corners>, row: ReturnType<typeof rowOf>, no: number) {
  const { length: w } = row
  const ring: Vec2[] =
    no === 21
      ? [c.b, c.party, row.map(w + 2.05, row.local(c.party)[1]), row.map(w + 1.9, -1.3)]
      : [c.main, c.left, c.a, row.map(-0.5, -1.2), row.map(-1.35, row.local(c.main)[1] + 0.8)]
  pave(k, ring, -0.03, 'pavement:#cbc5b9')
}

const beds = ['#5d7f45', '#6f8a45', '#4f7038', '#8c9a55', '#7f9061']
/** Low wall with a rounded top, tiled path, gravel and a few shrubs. */
export function garden(k: Kit, g: Garden, h: Pick<House, 'no' | 'hand' | 'kind'>, coping = 'stock:#d6cbb4') {
  const place = ([x, z]: Vec2): Vec2 => {
    const d: Vec2 = [(g.b[0] - g.a[0]) / g.w, (g.b[1] - g.a[1]) / g.w]
    return [g.a[0] + x * d[0] - z * d[1], g.a[1] + x * d[1] + z * d[0]]
  }
  g.walls.forEach(([u, v], i) => {
    const brick = h.kind === 'red' && i < 2 && h.no % 3 ? 'stock:#ffc9ac' : 'stock:#fbfff0'
    gardenWall(k, [place(u), place(v)], wallHigh - 0.08, brick, coping, 0.23)
  })
  k.at(g.a[0], 0, g.a[1], yawOf(g.a, g.b), () =>
    terrain(k, () => {
      const out = (x: number) => g.near + ((g.far - g.near) * x) / g.w
      const patch = (l: number, r: number, tint: string, y: number, from?: number) => {
        const [back, front] = from === undefined ? [() => 0.01, -0.02] : [(x: number) => out(x) + from, 0.6]
        const p: P3[] = [
          [l, y, back(l)],
          [l, y, out(l) + front],
          [r, y, out(r) + front],
          [r, y, back(r)],
        ]
        k.tri(p[0], p[1], p[2], tint)
        k.tri(p[0], p[2], p[3], tint)
      }
      const [l, r] = [Math.max(0, g.gate - 0.52), Math.min(g.w, g.gate + 0.52)]
      const soil = ['aggregate:#b9ab92', 'aggregate:#a89f8f', 'aggregate:#9a8a72'][h.no % 3]
      if (l > 0.02) patch(0, l, soil, -0.012)
      if (g.w - r > 0.02) patch(r, g.w, soil, -0.012)
      patch(l, r, '#7c4434', -0.008)
      // The pavement runs up to the wall and the gate, a little under the slabs of the footway.
      patch(0, g.w, 'pavement:#cbc5b9', -0.03, -0.1)
      // Black and buff quarries over the red ones, set corner to corner.
      const n = Math.floor((g.near - 0.1) / 0.26)
      for (let i = 0; i < n; i++)
        for (let j = 0; j < 4; j++) {
          const [x, z] = [l + 0.13 + j * 0.26, 0.16 + i * 0.26]
          const tint = (i + j) % 2 ? '#3a302c' : '#a98a66'
          k.box(x, 0, z, 0.13, 0.006, 0.13, tint, 0, Math.PI / 4)
        }
    })
  )
  const bay = h.hand > 0 ? [0.5, g.gate - 0.9] : [g.gate + 0.9, g.w - 0.5]
  // The beds are full and grow over the wall, with pink hydrangeas on St John's Road
  // (Geograph 5560264 and 4620849). Which plant stands where is invented.
  const full = h.kind === 'stone',
    n = full ? 5 : 4
  for (let i = 0; i < n; i++) {
    if ((h.no * 5 + i * 3) % 7 < 1) continue
    const x = bay[0] + ((bay[1] - bay[0]) * (i + 0.5)) / n,
      middle = i > 0 && i < n - 1
    // The middle of the bay leaves only a narrow bed behind the wall.
    const [px, pz] = place([
      x,
      g.near > 1.7 ? out2(g, x) - 0.62 : middle ? g.near - (full ? 0.42 : 0.34) : g.near - (full ? 0.6 : 0.5),
    ])
    const size = (middle ? 0.5 : full ? 0.78 : 0.82) + ((h.no + i * 2) % 4) * 0.05,
      tint = beds[(h.no + i * 2) % beds.length]
    if (full) {
      shrub(k, px, pz, size, tint)
      continue
    }
    const tall = Math.min(1.08, 1.4 * size)
    rigid(k, k.ground(px, pz), () => {
      leafyShrub(k, [px, -0.03, pz], 1.2 * size, tall, foliage(tint), { seed: (px * 7 + pz * 3) % 6 })
      if ((h.no + i) % 3) return
      for (let j = 0; j < 9; j++) {
        const turn = j * 2.4,
          v = 0.35 + (j % 4) * 0.16,
          out = 0.58 * size * Math.sqrt(1 - v * v)
        k.ball(
          px + out * Math.cos(turn),
          tall * v,
          pz + out * Math.sin(turn),
          0.062,
          0.05,
          0.062,
          j % 3 ? '#cf9fae' : '#c3a0bd'
        )
      }
    })
  }
  if (h.no !== 22 || h.kind !== 'timber') return
  // Short black railings on the wall of the corner house.
  g.walls.slice(0, 1).forEach(([u, v]) => {
    const [a, b] = [place(u), place(v)]
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
      terrain(k, () => {
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
          n = Math.round(l / 0.14)
        for (const y of [wallHigh + 0.12, wallHigh + 0.42]) k.box(0, y, 0, l, 0.03, 0.03, 'metal:#26282a')
        for (let i = 0; i <= n; i++)
          k.box((i / n - 0.5) * l, wallHigh + 0.24, 0, 0.018, 0.52, 0.018, 'metal:#26282a')
      })
    )
  })
}
const out2 = (g: Garden, x: number) => g.near + ((g.far - g.near) * x) / g.w

const boards = ['matte:#7c7164', 'matte:#756a5d', 'matte:#81766a', 'matte:#786d60']
/** Fences behind both halves of the terrace and the yard wall of No. 22 with its boarded gate. */
function yards(k: Kit) {
  for (const line of yardFences) closeBoards(k, line, fenceHigh - 0.02, boards)
  for (const line of yardParts) boardFence(k, line, fenceHigh - 0.05, '#7a7063')
  gardenWall(k, yardWall.slice(1), yardWallHigh - 0.1, 'stock:#f3ead4', 'stock:#b9ad98', 0.24)
  closeBoards(k, yardWall.slice(0, 2), yardWallHigh - 0.1, ['#4a3b2e', '#443629', '#4f4032'])
}
export { crest, clay }
