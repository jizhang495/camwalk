import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { coat, face, panel, sheet, type Coat } from '../regional/homeFinish'
import { board, door, lights, onEdge, onFront, opening, room, wall, type Site } from '../regional/gwydirParts'
import { studio, studioHoops, studioPoint, studioScreen, terraceLevel } from '../regional/sturtonHallsPlan'
import { boxAlong, curtain, hoop, lid } from '../regional/sturtonParts'
import { bin } from '../regional/tenisonTerraces'
import type { BuildingDetail } from './types'

// Dance studio of the Cambridge School of Visual and Performing Arts on St
// Matthew's Piece, rebuilt from the Howard Mallett youth centre. One storey of
// dark glass between black posts over a black plinth, with a deep black fascia.
// The west front has a raised terrace with a galvanised rail and round lamps.
// Seen on: https://www.geograph.org.uk/photo/5884918 (21 April 2018),
// https://www.geograph.org.uk/photo/5871157 (20 April 2018),
// https://www.geograph.org.uk/photo/7826900 and
// https://www.geograph.org.uk/photo/7826902 (both 16 July 2023). The south side
// is only on https://www.geograph.org.uk/photo/4270397 (29 November 2014),
// before the rebuilding, so its paint is an estimate. The map outline reaches
// 8 m too far west. The walls here follow the 2019 survey.
const [west, east] = studio.u,
  [near, far] = studio.v
const { terrace, steps } = studio
const sillY = 0.92,
  head = 4.06,
  top = 4.6,
  /** The fascia of the west front stands higher along the terrace. */
  raised = 5.1,
  raisedHead = 4.55,
  tall = 5.42
const plinth = coat('painted:#24272c'),
  slate = coat('painted:#3f4b59'),
  black = coat('board:#35343a'),
  brick = coat('gault:#a27f59'),
  steel = 'metal:#c3c7c8',
  frame = '#17181b'
const all = (paint: Coat): [number, Coat][] => [[99, paint]]
const at = (u: number, v: number): Vec2 => [u, -v]

/** Lettering in white on the glass, as photographed. */
function name(k: Kit, x: number, y: number, z: number, tallName: boolean) {
  const serif = 'Georgia, "Times New Roman", serif',
    sans = 'Futura, "Gill Sans", "Century Gothic", sans-serif'
  const w = 0.62,
    h = tallName ? 0.62 : 0.86
  board(
    k,
    x,
    y,
    z,
    w,
    h,
    (c, W, H) => {
      c.fillStyle = '#eef0ee'
      const line = (text: string, at: number, size: number, font = serif) => {
        c.font = `600 ${size * H}px ${font}`
        c.fillText(text, W / 2, at * H, W * 0.98)
      }
      const s = tallName ? 1 : 0.7
      line('CAMBRIDGE', 0.09 * s, 0.17 * s)
      line('SCHOOL OF', 0.25 * s, 0.17 * s)
      line('VISUAL &', 0.42 * s, 0.2 * s)
      line('PERFORMING', 0.59 * s, 0.155 * s)
      line('ARTS', 0.82 * s, 0.33 * s)
      if (!tallName) {
        line('DANCE', 0.78, 0.18, sans)
        line('STUDIO', 0.93, 0.17, sans)
      }
    },
    { clear: true, scale: 620 }
  )
  if (!tallName) return
  board(
    k,
    x + 0.03,
    y - 1.38,
    z,
    0.2,
    1.94,
    (c, W, H) => {
      c.fillStyle = '#eef0ee'
      c.font = `600 ${W * 0.86}px ${sans}`
      ;[...'DANCE STUDIO'].forEach((letter, i) => c.fillText(letter, W / 2, ((i + 0.5) / 12) * H))
    },
    { clear: true, scale: 480 }
  )
}

const quad = (k: Kit, a: number[], b: number[], c: number[], d: number[], paint: Coat) =>
  face(k, [a, b, c, d] as [number, number, number][], paint, [
    [a[0], a[2]],
    [b[0], b[2]],
    [c[0], c[2]],
    [d[0], d[2]],
  ])

function westFront(k: Kit, deck: number) {
  const [nw, corner, join, sw]: Vec2[] = [
    at(west, far),
    at(west, far - 0.46),
    at(west, terrace.north),
    at(west, near),
  ]
  const low = { foot: -0.25, sill: sillY, head, top, plinth }
  curtain(k, nw, corner, { ...low, pitch: 0.46 })
  curtain(k, corner, join, low)
  onEdge(k, corner, join, () => {
    name(k, 0.41, 3.62, -0.045, true)
    sheet(k, -0.31, -0.2, 1.5, 1.66, -0.05, '#e6c12a')
  })
  // Two halves of the raised part. The transom drops by the south doors.
  const mid = at(west, 11)
  const high = { foot: deck - 0.1, sill: deck + 0.07, head: raisedHead, top: raised, plinth }
  const doors = 4.5
  curtain(k, join, mid, { ...high, transom: 3.7, skip: [[doors - 0.75, doors + 0.75]] })
  curtain(k, mid, sw, { ...high, transom: 3.3 })
  onEdge(k, join, sw, (w) => {
    // Glazed pair under a deeper head.
    k.box(doors, deck + 2.56, 0, 1.68, 0.12, 0.14, frame)
    for (const t of [-1, 1]) {
      k.box(doors + t * 0.8, deck + 1.28, 0, 0.09, 2.56, 0.14, frame)
      k.box(doors + t * 0.045, deck + 1.28, 0.005, 0.07, 2.5, 0.09, frame)
      k.box(doors + t * 0.4, deck + 0.14, 0.005, 0.72, 0.2, 0.09, frame)
      k.cyl(doors + t * 0.13, deck + 1.15, 0.1, 0.016, 0.016, 0.5, steel, 7)
    }
    for (const x of [w - 4.72, w - 3.78]) name(k, x, deck + 1.6, -0.045, false)
    // Round lamps on the fascia, a red and white notice and a warning plate.
    for (let i = 0; i < 5; i++) {
      const x = 1.1 + (i * (w - 2.05)) / 4
      k.cyl(x, 4.84, 0.08, 0.235, 0.235, 0.08, '#2a2c2f', 18, Math.PI / 2)
      k.cyl(x, 4.84, 0.13, 0.2, 0.17, 0.08, '#eceae2', 18, Math.PI / 2)
    }
    k.box(w - 5.1, 4.84, 0.05, 0.25, 0.26, 0.02, '#ecebe8')
    k.box(w - 5.1, 4.87, 0.062, 0.12, 0.12, 0.01, '#b43530')
    k.box(w - 0.2, 4.76, 0.05, 0.2, 0.26, 0.02, '#e6c12a')
    // End of the raised fascia over the lower one.
    k.box(0.01, 4.84, -0.09, 0.05, 0.56, 0.27, '#1c1f23')
  })
  // The glass runs round the south-west corner.
  curtain(k, sw, at(west + 2.5, near), { ...high, transom: 3.3 })
  boxAlong(
    k,
    at(west + 2.5, near),
    at(west + 2.5, near + 0.4),
    raisedHead,
    raised - raisedHead,
    0.05,
    0,
    '#1c1f23'
  )
}

function terraceWalls(k: Kit, s: Site, deck: number) {
  const { edge, north, foot, south, end } = terrace
  const out = edge - 0.1
  const ground = (u: number, v: number) => s.grade(u, -v)
  const base = ground(out - 0.4, foot)
  const slabs = coat('board:#706f6b')
  const bricks = all(brick)
  const line: Vec2[] = [
    [0, base + 0.02],
    [foot - north, deck],
  ]
  wall(k, s, at(out, foot), at(out, north), { tops: line, bands: bricks, base: base - 0.25 })
  wall(k, s, at(out, north), at(out, near), { tops: deck, bands: bricks, phase: foot - north })
  wall(k, s, at(steps.top, south), at(end, south), { tops: deck, bands: bricks })
  wall(k, s, at(end, south), at(end, near), { tops: deck, bands: bricks })
  // Dark coping along the edge of the deck and the ramp.
  boxAlong(k, at(edge, north), at(edge, near), deck - 0.06, 0.1, 0.34, 0, '#3b3c3f')
  onEdge(k, at(edge, foot), at(edge, north), (w) => {
    const tilt = Math.atan2(deck - base, w)
    k.box(w / 2, (deck + base) / 2 - 0.02, 0, Math.hypot(w, deck - base), 0.1, 0.34, '#3b3c3f', 0, 0, tilt)
  })
  boxAlong(k, at(steps.top, south), at(end, south), deck - 0.06, 0.1, 0.2, 0, '#3b3c3f')
  boxAlong(k, at(end, south), at(end, near), deck - 0.06, 0.1, 0.2, 0, '#3b3c3f')
  // Deck, landing and ramp.
  lid(k, [at(edge, near), at(west, near), at(west, north), at(edge, north)], deck, slabs)
  lid(k, [at(steps.top, south), at(end, south), at(end, near), at(steps.top, near)], deck, slabs)
  quad(
    k,
    [edge, base + 0.03, -foot],
    [edge, deck, -north],
    [west, deck, -north],
    [west, ground(west - 0.5, foot) + 0.03, -foot],
    slabs
  )
  // Four steps climb to the landing from the lawn.
  const g = ground(steps.foot - 0.3, 1.4),
    n = 4,
    run = (steps.top - steps.foot) / n
  for (let i = 0; i < n; i++) {
    const y = g + ((i + 1) * (deck - g)) / n
    const l = steps.foot + i * run
    k.box(
      (l + steps.top + 0.02) / 2,
      (y + g - 0.2) / 2 - 0.01,
      -(south + near) / 2,
      steps.top + 0.02 - l,
      y - g + 0.18,
      near - south,
      '#7c5f49'
    )
    k.box(l + run / 2, y - 0.02, -(south + near) / 2, run + 0.04, 0.05, near - south + 0.02, '#96948e')
    k.box(l + 0.02, y - 0.015, -(south + near) / 2, 0.05, 0.056, near - south, '#d8d4c4')
  }
  // Galvanised rails with a middle bar.
  const rail = (points: [number, number, number][]) => {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]]
      for (const h of [0.56, 1.1]) k.rod(a[0], a[1] + h, -a[2], b[0], b[1] + h, -b[2], 0.024, steel, 7)
      const size = Math.hypot(b[0] - a[0], b[2] - a[2]),
        bays = Math.max(1, Math.round(size / 1.87))
      for (let j = i > 1 ? 1 : 0; j <= bays; j++) {
        const t = j / bays
        const [x, y, v] = a.map((c, m) => c + t * (b[m] - c))
        k.cyl(x, y + 0.55, -v, 0.024, 0.024, 1.1, steel, 7)
      }
    }
  }
  rail([
    [edge, base + 0.03, foot - 0.1],
    [edge, deck, north],
    [edge, deck, near],
    [steps.top, deck, near - 0.05],
    [steps.foot, g + 0.02, near - 0.05],
  ])
  rail([
    [steps.foot, g + 0.02, south + 0.05],
    [steps.top, deck, south + 0.05],
    [end - 0.06, deck, south + 0.05],
    [end - 0.06, deck, near - 0.04],
  ])
}

function eastSide(k: Kit, s: Site) {
  const [a, b] = [9.3, 32.2]
  const grade = (v: number) => s.grade(east + 0.4, -v)
  wall(k, s, at(east, near), at(east, a), { tops: top - 0.05, bands: all(slate) }, (w) =>
    k.box(w / 2, top - 0.02, -0.06, w + 0.06, 0.08, 0.3, '#8d9397')
  )
  // Seven tall windows, high in a black wall.
  const bay = (b - a) / 7
  const ops = Array.from({ length: 7 }, (_, i) => opening((i + 0.5) * bay, 2.2, 2.3, 4.26, 0.16))
  wall(k, s, at(east, a), at(east, b), { tops: tall, bands: all(black), ops }, (w) => {
    for (const o of ops) {
      lights(k, o, { frame, parts: 3, transom: 3.02, glass: 'glass:#262e33' })
      sheet(k, o.x - 0.8, o.x + 0.5, 3.86, 3.91, -0.145, '#a9b2ae')
      k.box(o.x, o.low - 0.02, 0, 2.3, 0.05, 0.12, '#26272b')
      // Black panel below each window.
      k.box(o.x, 1.3, 0.004, 2.2, 1.7, 0.02, '#3b3a41')
    }
    k.box(w / 2, tall + 0.02, -0.08, w + 0.06, 0.06, 0.32, '#3a3c40')
  })
  const g = grade(33.2) + 0.03
  const way = opening(1.05, 0.98, g, g + 2.08, 0.1)
  wall(k, s, at(east, b), at(east, far - 1), { tops: top - 0.05, bands: all(slate), ops: [way] }, (w) => {
    door(k, way, { paint: '#1a1b1e', frame: '#1a1b1e', kind: 'plain', step: '#7f8080' })
    k.ball(way.x, way.top + 0.24, 0.12, 0.13, 0.13, 0.13, '#f1efe6')
    k.box(way.x, way.top + 0.11, 0.08, 0.1, 0.06, 0.14, '#1a1b1e')
    k.box(w / 2, top - 0.02, -0.06, w + 0.06, 0.08, 0.3, '#8d9397')
  })
  curtain(k, at(east, far - 1), at(east, far), { foot: -0.25, sill: sillY, head, top, plinth, pitch: 0.5 })
  // Sides of the high part over the low roof.
  const inner = 23
  for (const [p, q] of [
    [at(inner, a), at(east, a)],
    [at(east, b), at(inner, b)],
    [at(inner, b), at(inner, a)],
  ] as [Vec2, Vec2][])
    wall(k, s, p, q, { tops: tall, bands: all(black), base: top - 0.2 }, (w) =>
      k.box(w / 2, tall + 0.02, -0.08, w + 0.06, 0.06, 0.32, '#3a3c40')
    )
  lid(k, [at(inner, a), at(east, a), at(east, b), at(inner, b)], tall - 0.05, coat('felt:#55575a'))
  // Screen of grey bricks beside the bins.
  const grey = coat('painted:#626a73')
  for (let i = 1; i < studioScreen.length; i++) {
    const [p, q] = [studioScreen[i - 1], studioScreen[i]].map(([u, v]) => at(u, v))
    const foot = Math.min(s.grade(...p), s.grade(...q))
    onEdge(k, p, q, (w) => {
      panel(k, -0.11, w + 0.11, foot - 0.2, foot + 2.08, 0.11, grey)
      k.at(w, 0, 0, Math.PI, () => panel(k, -0.11, w + 0.11, foot - 0.2, foot + 2.08, 0.11, grey))
      for (const t of [0, 1])
        k.at(t * w, 0, 0, t ? Math.PI / 2 : -Math.PI / 2, () =>
          panel(k, -0.11, 0.11, foot - 0.2, foot + 2.08, 0.11, grey)
        )
      k.box(w / 2, foot + 2.1, 0, w + 0.26, 0.05, 0.26, '#7b8187')
    })
  }
  if (k.scope === 'district') {
    bin(k, east + 0.5, -33.95, '#5b3d74', Math.PI / 2)
    bin(k, east + 1.2, -33.95, '#2f6fb0', Math.PI / 2)
  }
}

function southSide(k: Kit, s: Site) {
  const long = east - west
  const ops = [0.455, 0.568, 0.669, 0.767, 0.87, 0.938].map((t) => opening(t * long - 2.5, 1.3, 1.9, 3.2, 0.1))
  const louvre = opening(0.265 * long - 2.5, 1, 2.2, 3.2, 0.08)
  wall(
    k,
    s,
    at(west + 2.5, near),
    at(east, near),
    { tops: top - 0.05, bands: all(slate), ops: [...ops, louvre] },
    (w) => {
      for (const o of ops) {
        lights(k, o, { frame, parts: 2, transom: 2.8, glass: room(o.x) })
        k.box(o.x, o.low - 0.03, 0.01, o.w + 0.12, 0.07, 0.14, '#2b2e33')
      }
      sheet(k, louvre.x - 0.5, louvre.x + 0.5, louvre.low, louvre.top, -0.07, '#1c1d20')
      for (let y = louvre.low + 0.07; y < louvre.top; y += 0.12)
        k.box(louvre.x, y, -0.04, 1, 0.014, 0.09, '#4d5359', 0.6)
      k.box(w / 2, top - 0.02, -0.06, w + 0.06, 0.08, 0.3, '#8d9397')
    }
  )
}

/** Asphalt yard round the north end, and the path from the pavement to the steps. */
function ground(k: Kit) {
  terrain(k, () => {
    const lay = (u: Vec2, v: Vec2, tint: string) =>
      k.convexGround([at(u[0], v[0]), at(u[1], v[0]), at(u[1], v[1]), at(u[0], v[1])], 0.024, tint)
    const tar = 'asphalt:#aaa69e'
    lay([1.2, 38.4], [far, far + 6.4], tar)
    lay([1.2, west], [terrace.foot, far], tar)
    lay([-1.8, steps.foot], [0.5, 2.4], tar)
  })
}

function roof(k: Kit) {
  lid(k, [at(west, near), at(east, near), at(east, far), at(west, far)], top - 0.08, coat('felt:#5b5d60'))
  // Bent air ducts behind the north and west fronts.
  const duct = (u: number, v: number, yaw: number) =>
    k.at(u, top - 0.08, -v, yaw, () => {
      const r = 0.42,
        n = 7
      const p = (i: number): [number, number] => [
        r * Math.cos((Math.PI * i) / n),
        0.12 + r * Math.sin((Math.PI * i) / n),
      ]
      for (let i = 0; i < n; i++) {
        const [a, b] = [p(i), p(i + 1)]
        k.rod(a[0], a[1], 0, b[0], b[1], 0, 0.17, i === 3 ? '#85898b' : '#25272a', 9)
      }
      for (const t of [-1, 1]) k.cyl(t * r, 0.06, 0, 0.17, 0.17, 0.14, '#25272a', 9)
    })
  for (const u of [17.4, 19.2, 26.6, 31.8]) duct(u, far - 1.1, 0)
  for (const v of [19.9, 22.6, 23.7]) duct(west + 1.1, v, Math.PI / 2)
  // Row of louvred plant screens that shows over both fronts.
  for (let i = 0; i < 4; i++) {
    const v = 25.4 + i * 1.75
    k.box(18, top + 0.62, -v, 0.42, 1.38, 1.6, '#a7abab')
    for (let y = 0.1; y < 1.3; y += 0.15)
      for (const t of [-1, 1]) k.box(18 + t * 0.215, top + y, -v, 0.02, 0.07, 1.5, '#8c9192')
    k.box(18, top + 0.62, -v - 0.81, 0.34, 1.26, 0.02, '#2a2c2f')
  }
  for (const [u, v] of [
    [13, 8],
    [18, 10],
    [18, 17],
    [28, 14],
    [30, 21],
    [28, 27],
  ]) {
    const y = u > 23 ? tall : top
    k.box(u, y + 0.12, -v, 1.1, 0.34, 1.1, '#b9bcba')
    k.box(u, y + 0.31, -v, 0.96, 0.05, 0.96, 'glass:#7e8c90')
  }
}

const model: BuildingDetail = {
  id: 'w32543572',
  name: 'Cambridge School of Visual and Performing Arts Dance Studio',
  aliases: ['Howard Mallett Centre'],
  view: [...studioPoint(-3, 43), ...studioPoint(west, far - 1), 2.4],
  mass(k, building) {
    const deck = k.scope === 'district' ? terraceLevel - foundationLevel(building) : 0.55
    onFront(k, building, 0, (s) => {
      westFront(k, deck)
      terraceWalls(k, s, deck)
      curtain(k, at(east, far), at(west, far), { foot: -0.25, sill: sillY, head, top, plinth })
      onEdge(k, at(east, far), at(west, far), () => {
        k.box(0.22, 1.52, 0.03, 0.1, 0.22, 0.02, '#e6c12a')
        k.box(0.75, 4.42, 0.12, 0.16, 0.2, 0.18, '#ecebe6')
      })
      eastSide(k, s)
      southSide(k, s)
      roof(k)
      if (k.scope === 'district') ground(k)
      if (k.scope === 'district')
        for (const { u, v, along } of studioHoops) hoop(k, u, -v, along === 'v' ? 0 : Math.PI / 2)
    })
    return true
  },
}
export default model
