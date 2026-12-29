import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { soldiers } from '../regional/magdaleneBrick'
import { gardenWall, groundOver } from '../regional/magdaleneGrounds'
import { chimneys, flues } from '../regional/magdalenePlan'
import { gardenTree } from '../regional/magdaleneRiverside'
import { masonry, opening, panel, sheet, type Opening } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The New Library, Magdalene College, by Níall McLaughlin Architects (2021).
// Twelve square bays carry a zinc lantern each. Tall brick chimneys stand
// between them. The plan follows the published drawings, drawn in at about
// 0.91 along the garden front and 0.88 across it to fit the mapped outline.
// Heights are true. The game terrain rises faster than the surveyed ground
// towards the north corner, so the doors there are shorter than they should be.
// https://www.archdaily.com/986471/new-library-magdalene-college-niall-mclaughlin-architects
// https://commons.wikimedia.org/wiki/File:New_Library,_Magdalene_College_2024-03-14_(1).jpg
// https://commons.wikimedia.org/wiki/File:New_Library,_Magdalene_College_2024-03-14_(2).jpg
// https://commons.wikimedia.org/wiki/File:Magdalene_College_New_Library_-_geograph.org.uk_-_8239004.jpg
// Pale pointing between pink and plum stretchers. The soldier bands use the
// same joints with a slightly darker firing, turned across the openings.
const brick = 'brick:#bc8e97:#d9c8ba',
  soldier = 'brick:#aa838b:#d7c9bd'
const zinc = 'metal:#576e8b',
  seam = 'metal:#40546b',
  flashing = 'metal:#48535f'
const oak = '#95683f',
  fin = '#ae8455',
  shade = '#513824'
const boards = ['#a6794c', '#996d42', '#b58f63', '#91603a']
const glass = 'glass:#23303b',
  deepGlass = 'glass:#10151a'
const both = [-1, 1]

// Ground floor, wall head, ridge and chimney top over the foundation.
const floor = -0.75,
  head = 8.7,
  ridge = 11.55,
  crown = 14.15
/** Half the gable width and half the gable-to-gable length of a lantern. */
const half = 2.5,
  arm = 2.84

// Distances run along the garden front from the east corner, then back into
// the plan. Piers, recessed joints and corner notches follow the ground plan.
const bays: Vec2[] = [
  [0.28, 5.23],
  [7.08, 12],
  [13.85, 18.77],
  [20.62, 25.54],
  [27.39, 32.34],
]
const front = 0.28,
  back = 18.8,
  joint = 0.33
export const lanterns: Vec2[] = [
  [2.73, 2.97],
  [9.54, 2.97],
  [16.31, 2.97],
  [23.08, 2.97],
  [29.86, 2.97],
  [2.73, 9.54],
  [9.54, 9.54],
  [16.31, 9.54],
  [23.08, 9.54],
  [2.73, 16.11],
  [9.54, 16.11],
  // The mapped west range is a metre longer than its drawn bay.
  [17.05, 16.11],
]

type Wall = { to: Vec2; paint?: 'oak' | 'slot' | 'porch' | 'link' | 'door' | 'tall' | 'window' | 'study' }
/** The wall line from the south corner, each entry naming the end it runs to. */
export const outline: Wall[] = (() => {
  const w: Wall[] = []
  const add = (x: number, d: number, paint?: Wall['paint']) => w.push({ to: [x, d], paint })
  // South-east end, with the porch between two brick bays.
  add(0, 13.7, 'window')
  add(0.3, 13.7)
  add(0.3, 11.92)
  add(0, 11.92)
  add(0, 7.14, 'porch')
  add(0.3, 7.14)
  add(0.3, 5.34)
  add(0, 5.34)
  add(0, 0.55, 'study')
  add(0.28, 0.55)
  add(0.28, front)
  // North-east garden front.
  bays.forEach(([a, b], i) => {
    if (i) {
      add(a, front + joint, 'slot')
      add(a, front)
    }
    add(b, front, i === 0 || i === 4 ? 'door' : 'oak')
    if (i < 4) add(b, front + joint)
  })
  // North-west end, stepping back with the three rows.
  add(32.34, 0.55)
  add(32.62, 0.55)
  add(32.62, 5.42, 'door')
  add(32.34, 5.42)
  add(32.34, 5.7)
  add(27.39, 5.7, 'tall')
  add(25.9, 5.7, 'link')
  add(25.9, 11.92)
  add(25.62, 11.92)
  add(25.62, 12.2)
  add(20.2, 12.2)
  add(20.2, 18.52)
  add(19.92, 18.52)
  add(19.92, back)
  // South-west front to the Master's Garden.
  add(13.85, back)
  add(13.85, back - joint)
  add(12, back - joint, 'slot')
  add(12, back)
  add(7.08, back, 'oak')
  add(7.08, back - joint)
  add(5.23, back - joint, 'slot')
  add(5.23, back)
  add(0.28, back)
  add(0.28, 18.5)
  add(0, 18.5)
  return w
})()

// The blue-green roller blind ends in a narrow weighted bar. Stop the
// reflective pane there so the two surfaces cannot fight at garden distance.
function pane(k: Kit, x: number, w: number, lo: number, hi: number, z: number, tint: string, drawn = 0) {
  const rail = hi - drawn
  panel(k, x, (lo + rail) / 2, z, w, rail - lo, tint, 1, 0.57)
  if (!drawn) return
  panel(k, x, (rail + hi) / 2, z, w, drawn, 'matte:#456570', 0.96, 0.64)
  k.box(x, rail, z + 0.015, w, 0.034, 0.028, 'enamel:#85a5a6')
}

/** Glazed oak doors standing on a stone sill, under a plain oak head. */
function doors(k: Kit, x: number, w: number, foot: number, top: number, leaves = 2, drawn = 0) {
  const z = -0.15,
    transom = Math.min(top - 0.12, Math.max(foot + 2.05, top - 0.36))
  pane(k, x, w, foot, transom, z - 0.025, deepGlass, drawn ? drawn + 0.14 : 0)
  k.box(x, (transom + top) / 2, z, w, top - transom, 0.1, oak)
  k.box(x, foot - 0.112, 0.04, w + 0.06, 0.24, 0.46, 'stone:#c9c2b4')
  for (const s of both)
    k.box(x + s * (w / 2 - 0.05), (foot + transom) / 2, z + 0.01, 0.1, transom - foot, 0.12, fin)
  const leaf = (w - 0.2) / leaves
  for (let i = 0; i < leaves; i++) {
    const c = x + (i - (leaves - 1) / 2) * leaf
    for (const s of both)
      k.box(c + s * (leaf / 2 - 0.075), (foot + transom) / 2, z, 0.14, transom - foot, 0.07, i % 2 ? oak : fin)
    k.box(c, foot + 0.105, z, leaf - 0.28, 0.21, 0.07, boards[i])
    k.box(c, transom - 0.07, z, leaf - 0.28, 0.14, 0.07, oak)
    const s = leaves === 1 || i ? -1 : 1
    k.box(c + s * (leaf / 2 - 0.075), foot + 1.02, z + 0.08, 0.13, 0.026, 0.03, 'metal:#5b4a38')
    if (i) k.box(c - leaf / 2, (foot + transom) / 2, z + 0.034, 0.014, transom - foot, 0.008, shade)
  }
}

/** A fixed light in an oak frame, with horizontal boards under its sill. */
function light(k: Kit, x: number, w: number, lo: number, sill: number, top: number, z: number, drawn = 0) {
  k.box(x, (lo + top) / 2, z - 0.03, w, top - lo, 0.05, shade)
  pane(k, x, w - 0.12, sill + 0.02, top - 0.06, z + 0.019, drawn ? deepGlass : glass, drawn)
  for (const s of both) k.box(x + s * (w / 2 - 0.04), (sill + top) / 2, z + 0.02, 0.08, top - sill, 0.07, oak)
  k.box(x, top - 0.035, z + 0.02, w, 0.07, 0.07, oak)
  k.box(x, sill, z + 0.035, w, 0.06, 0.11, fin)
  const n = Math.max(1, Math.round((sill - lo) / 0.3)),
    h = (sill - 0.03 - lo) / n
  const l = x - w / 2 + 0.015,
    r = x + w / 2 - 0.015,
    face = z + 0.034
  // V follows the horizontal grain. Leave the shade of the backing visible
  // between the boards and beneath each sill.
  for (let i = 0; i < n; i++) {
    const a = lo + i * h + 0.008,
      b = lo + (i + 1) * h - 0.008
    const tint = 'weatheredOak:' + boards[(i + Math.round(Math.abs(x) * 3)) % 4]
    k.tri(
      [l, a, face],
      [r, a, face],
      [r, b, face],
      tint,
      [
        [a, l],
        [a, r],
        [b, r],
      ],
      [1, 1, 0.73]
    )
    k.tri(
      [l, a, face],
      [r, b, face],
      [l, b, face],
      tint,
      [
        [a, l],
        [b, r],
        [b, l],
      ],
      [1, 0.73, 0.73]
    )
  }
}

/** Two storeys of projecting oak. Four lights ride over one broad window. */
function oriel(k: Kit, w: number, glazed: boolean) {
  const mid = 5.47,
    top = 8.55,
    out = 0.33
  // The projecting fins read mostly in profile from the garden. Their
  // weathered cheeks darken towards the frame, leaving a pale leading edge.
  const blade = (x: number, width: number, lo: number, hi: number) => {
    panel(k, x, (lo + hi) / 2, out, width, hi - lo, 'weatheredOak:' + fin)
    for (const s of both) {
      const back = s * 0.04,
        nose = -s * out,
        a = s > 0 ? lo : hi,
        b = s > 0 ? hi : lo
      k.at(x + (s * width) / 2, 0, 0, (s * Math.PI) / 2, () =>
        sheet(k, [back, a, 0], [back, b, 0], [nose, b, 0], [nose, a, 0], 'weatheredOak:' + oak, 0.3, 0.96)
      )
    }
  }
  const rail = (y: number, width: number) => k.box(0, y, out / 2 - 0.02, width, 0.07, out + 0.04, oak)
  // Second floor. Keep the projection, but bring the glazing forward within
  // the fins so all four lights are visible from the corner.
  for (const y of [mid + 0.035, top - 0.035]) rail(y, w)
  k.box(0, mid - 0.012, out / 2, w + 0.05, 0.03, out + 0.06, flashing)
  k.box(0, top + 0.035, out / 2 + 0.01, w + 0.07, 0.075, out + 0.1, zinc)
  const pitch = (w - 0.075) / 4
  for (let i = 0; i <= 4; i++) blade((i - 2) * pitch, 0.075, mid + 0.07, top - 0.07)
  for (let i = 0; i < 4; i++) light(k, (i - 1.5) * pitch, pitch - 0.075, mid + 0.07, 6.55, top - 0.07, 0.09)
  // First floor.
  const low = 2.5,
    c = 2.28
  for (const s of both) blade(s * (c / 2 - 0.04), 0.08, low + 0.07, mid)
  rail(low + 0.035, c)
  k.box(0, low - 0.014, out / 2, c + 0.05, 0.03, out + 0.06, flashing)
  light(k, 0, c - 0.16, low + 0.07, 3.62, mid - 0.03, 0.03)
  const span = 2.1 - c / 2
  for (const s of both) {
    const x = s * (c / 2 + span / 2)
    if (glazed) {
      light(k, x, span, low, 3.62, mid - 0.03, -0.03)
      k.box(x, 3.02, 0.004, span - 0.2, 0.62, 0.03, glass)
      continue
    }
    k.box(x, (low + mid) / 2, -0.09, span, mid - low, 0.05, shade)
    for (let i = 0; i < 4; i++)
      k.box(
        x + ((i - 1.5) * (span - 0.08)) / 4,
        4.5,
        -0.05,
        (span - 0.08) / 4 - 0.008,
        1.7,
        0.03,
        boards[(i + 2) % 4]
      )
    for (let i = 0; i < 3; i++) k.box(x, 2.72 + i * 0.305, -0.05, span - 0.08, 0.295, 0.03, boards[i])
    k.box(x, 3.61, -0.03, span, 0.07, 0.07, oak)
    for (const t of both) k.box(x + t * (span / 2 - 0.02), (low + mid) / 2, -0.03, 0.045, mid - low, 0.07, oak)
    k.box(x, low - 0.01, 0.02, span, 0.05, 0.2, flashing)
  }
}

/** Two crossed gables, glazed at all four ends under deep oak-lined verges. */
function lantern(k: Kit) {
  const eave = head + 0.02,
    rise = ridge - eave,
    angle = Math.atan2(rise, half),
    slope = Math.hypot(half, rise)
  const sin = Math.sin(angle),
    cos = Math.cos(angle)
  for (let j = 0; j < 4; j++)
    k.at(0, 0, 0, (j * Math.PI) / 2, () => {
      const pane = arm - 0.5
      k.tri(
        [-half + 0.3, eave, pane],
        [half - 0.3, eave, pane],
        [0, ridge - 0.35, pane],
        'glass:#45586a',
        undefined,
        [1, 1, 0.46]
      )
      k.box(0, (eave + ridge - 0.4) / 2, pane + 0.02, 0.06, ridge - 0.4 - eave, 0.07, flashing)
      k.box(0, eave + 0.03, pane + 0.22, 2 * half - 0.1, 0.07, 0.5, zinc)
      k.rod(0, ridge, 0, 0, ridge, arm, 0.055, zinc, 6)
      k.rod(0, ridge, 0, half, eave, half, 0.05, seam, 6)
      for (const s of both) {
        const a: [number, number, number] = [0, ridge, 0],
          b: [number, number, number] = [0, ridge, arm],
          c: [number, number, number] = [s * half, eave, arm],
          d: [number, number, number] = [s * half, eave, half]
        if (s > 0) {
          k.tri(a, b, c, zinc)
          k.tri(a, c, d, zinc)
        } else {
          k.tri(a, c, b, zinc)
          k.tri(a, d, c, zinc)
        }
        // Boards line the underside from the glass out to the zinc edge.
        const along = (y: number, drop: number, lift: number): [number, number] => [
          s * ((half - lift * cos) / 2 - drop * sin),
          y + (lift * sin) / 2 - drop * cos,
        ]
        const [x, y] = along((eave + ridge) / 2, 0.058, -0.04)
        k.box(x, y, arm - 0.035, slope - 0.04, 0.1, 0.09, flashing, 0, 0, -s * angle)
        const [u, v] = along((eave + ridge) / 2, 0.21, 0.2)
        k.box(u, v, arm - 0.28, slope - 0.46, 0.2, 0.44, s > 0 ? '#7d512e' : '#8d5e36', 0, 0, -s * angle)
        k.box(s * (half + 0.02), eave + 0.03, (half + arm) / 2, 0.12, 0.1, arm - half + 0.08, flashing)
        for (let t = 0.27; t < arm - 0.1; t += 0.5) {
          const run = Math.min(t, half)
          k.box(
            (s * run) / 2,
            ridge - (run * rise) / half / 2 + 0.02,
            t,
            run / cos,
            0.045,
            0.022,
            seam,
            0,
            0,
            -s * angle
          )
        }
      }
    })
}

/** One flue. Its head is open from the garden side right through. */
function flue(k: Kit, x: number, z: number, w: number, d: number, foot: number) {
  const slot = opening(0, 0.29, crown - 1.2, crown - 0.22, d / 2)
  for (let j = 0; j < 4; j++) {
    const [across, deep] = j % 2 ? [d, w] : [w, d]
    k.at(x, 0, z, (j * Math.PI) / 2, () =>
      k.at(0, 0, deep / 2, 0, () => {
        masonry(k, across, foot, crown, brick, j % 2 ? [] : [slot], 'brick:#a7bac6')
        soldiers(k, across, crown - 0.22, 0.215, soldier)
      })
    )
  }
  k.box(x, crown + 0.012, z, w - 0.03, 0.05, d - 0.03, 'stone:#75695f')
}

function chimney(k: Kit, group: boolean, foot: number) {
  const { w, off } = flues,
    core = crown - 1.42
  const rows = group ? both : [0]
  const deep = group ? 2 * off + w : flues.d
  for (const s of both) for (const t of rows) flue(k, s * off, t * off, w, group ? w : flues.d, foot)
  // The brick core shows at the bottom of the groove, up to the open heads.
  for (let j = 0; j < 4; j++) {
    if (!group && j % 2) continue
    k.at(0, 0, 0, (j * Math.PI) / 2, () =>
      panel(k, 0, (foot + core) / 2, deep / 2 - 0.09, 0.13, core - foot, 'brick:#8d9da8')
    )
  }
  k.box(0, core, 0, 0.13, 0.04, deep - 0.18, flashing)
  if (group) k.box(0, core, 0, deep - 0.18, 0.04, 0.13, flashing)
}

const model: BuildingDetail = {
  id: 'w1204142218',
  name: 'The New Library, Magdalene College',
  partOf: 'w137975134',
  // From the college garden path, square to the entrance corner.
  view: [-47.5, -772.4, -62, -788.8, 5.6],
  wall: brick,
  roof: zinc,
  eaves: head,
  mass(k, site) {
    const [, a, b] = site.points
    const yaw = yawOf(a, b),
      c = Math.cos(yaw),
      s = Math.sin(yaw)
    const street = k.scope !== 'building'
    const level = foundationLevel(site)
    const base = street ? -1.3 : floor - 0.12
    if (street) {
      gardenWall(k, groundOver(level))
      gardenTree(k, level)
    }
    // Ground outside a point of the plan, relative to the foundation.
    const ground = (x: number, d: number) =>
      street ? walkHeight(a[0] + x * c - d * s, a[1] - x * s - d * c) - level : floor
    k.at(a[0], 0, a[1], yaw, () => {
      let from = outline[outline.length - 1].to
      for (const { to, paint } of outline) {
        const p: Vec2 = [from[0], -from[1]],
          q: Vec2 = [to[0], -to[1]]
        from = to
        const w = length(p, q),
          turn = yawOf(p, q)
        const x = (p[0] + q[0]) / 2,
          z = (p[1] + q[1]) / 2
        const grade = (u: number) =>
          ground(
            x + u * Math.cos(turn) + 0.4 * Math.sin(turn),
            -(z - u * Math.sin(turn) + 0.4 * Math.cos(turn))
          )
        const foot = (u: number, clear = 2.1, top = 2.3) =>
          Math.min(top - clear, Math.max(floor, grade(u) + 0.05))
        k.at(x, 0, z, turn, () => {
          k.box(0, head + 0.01, -0.06, w + 0.1, 0.09, 0.2, zinc)
          if (paint === 'slot') {
            // A tall glazed joint, almost hidden by the chimney in front.
            panel(k, 0, (base + head) / 2, 0, w, head - base, 'glass:#262d33')
            for (const y of [2.42, 5.42]) k.box(0, y, 0.03, w, 0.2, 0.06, shade)
            return
          }
          if (paint === 'link') {
            masonry(k, w, base, head, brick, [opening(0, w - 0.2, 0, head - 0.2, 0.12)], oak)
            k.box(0, head / 2 - 0.1, -0.12, w - 0.2, head - 0.2, 0.05, glass)
            for (const y of [0.05, 2.42, 3.4, 5.45, 6.45, head - 0.24])
              k.box(0, y, -0.07, w - 0.2, 0.12, 0.1, oak)
            for (const u of [-1, 0, 1])
              k.box(u * (w / 2 - 0.14), head / 2 - 0.1, -0.07, 0.07, head - 0.2, 0.09, fin)
            return
          }
          const holes: Opening[] = []
          // Leave the porch wall open to the ground.
          if (paint === 'porch')
            holes.push(opening(0, 4.05, base, 2.46, 0.03), opening(0, 4.2, 2.46, 8.55, 0.14))
          else if (paint === 'oak') {
            holes.push(opening(0, 4.2, 2.46, 8.55, 0.14))
            if (z > -9) holes.push(opening(0, 2.12, foot(0), 2.3, 0.2))
          } else if (paint === 'door') {
            const top = z > -1 && x < 9 ? 2.3 : 2.75
            holes.push(opening(0, 2.12, foot(0, 2.1, top), top, 0.2))
          } else if (paint === 'study')
            holes.push(opening(0, 2.12, foot(0), 2.3, 0.2), opening(0, 2.12, 2.62, 5.36, 0.2))
          else if (paint === 'window') holes.push(opening(0, 2.2, 0.15, 2.3, 0.2))
          else if (paint === 'tall')
            for (const u of [-1.03, 1.03]) holes.push(opening(u, 1.45, foot(u), 2.3, 0.2))
          masonry(k, w, base, head, brick, holes, oak)
          // Soldier courses mark the floors and the wall head, stopping at
          // the narrow piers beside the notches.
          if (w > 0.5 && paint !== 'oak' && paint !== 'porch') {
            const inset = w > 2 ? 0.3 : 0
            for (const y of [holes.some((o) => o.head > 2.4 && o.head < 3) ? 2.77 : 2.34, 5.4, head - 0.25])
              soldiers(k, w - inset, y, 0.215, soldier, holes)
          }
          for (const o of holes) {
            if (o.head > 5.3) {
              if (paint === 'study') light(k, 0, 2.12, 2.62, 3.3, 5.36, -0.15, 0.94)
              else oriel(k, 4.55, paint === 'porch')
            } else if (paint === 'window') light(k, 0, 2.2, 0.15, 0.55, 2.3, -0.16)
            else if (paint !== 'porch') {
              // A short blind behind the first garden doors, beside the study.
              const drawn = paint === 'door' && x < 9 && z > -1 ? 0.46 : 0
              doors(k, o.x, o.w, o.sill, o.head, 2, drawn)
            }
          }
          if (paint !== 'porch') return
          // The porch runs back under the oriel to the glazed screen.
          const deep = 2.3,
            step = foot(0)
          for (const t of both)
            k.at(t * 2.033, 0, -deep / 2, (-t * Math.PI) / 2, () => masonry(k, deep, base, 2.47, brick))
          k.box(0, 2.48, -deep / 2, 4.05, 0.05, deep, oak)
          k.box(0, step - 0.1, -deep / 2 + 0.1, 4.05, 0.2, deep + 0.2, 'flags:#cfc8ba')
          k.at(0, 0, -deep, 0, () => {
            doors(k, 0, 2.0, step, 2.46)
            for (const t of both) doors(k, t * 1.51, 1.0, step, 2.46, 1)
          })
        })
      }
      // Pale flags run along the foot of the garden and entrance fronts.
      if (street)
        terrain(k, () => {
          k.convexGround(
            [
              [-1.5, 1],
              [32.62, 1],
              [32.62, -front],
              [-1.5, -front],
            ],
            -0.036,
            'flags:#d3ccbd'
          )
          k.convexGround(
            [
              [-1.5, -front],
              [0.3, -front],
              [0.3, -13.7],
              [-1.5, -13.7],
            ],
            -0.036,
            'flags:#d3ccbd'
          )
        })
      const ring = outline.map(({ to: [x, d] }) => new Vector2(x, -d))
      for (const [i, j, l] of ShapeUtils.triangulateShape(ring, [])) {
        const at = (n: number): [number, number, number] => [ring[n].x, head, ring[n].y]
        k.tri(at(i), at(l), at(j), 'metal:#7f888d')
      }
      for (const [x, d] of lanterns) k.at(x, 0, -d, 0, () => lantern(k))
      for (const { at, group } of chimneys)
        k.at(at[0], 0, -at[1], 0, () => chimney(k, group, group ? head - 0.02 : base))
    })
    return true
  },
}
export default model
