import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import type { Vec2 } from '../../geo'
import { paintedSheet, type Kit } from '../kit'
import { panes, plot, rect, side, sides, type Plot } from '../regional/fitzroyParts'
import { cover, facing, Roof, type Hole } from '../regional/fitzroySouthParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { arc, at, front, main, masonry, otherWalls, returns, sash, shape, small, wall, welsh, wing } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// Co-operative Funeral Services, 28 to 34 James Street: a works of the
// Cambridge Co-operative Society in pale yellow brick, with wide arched windows
// in dark frames, a tile band lettered along nearly the whole front and a yard
// door for hearses in the south bay.
// https://capturingcambridge.org/projects/the-kite/james-street/ (photograph of April 2026, square to the front)
// https://www.geograph.org.uk/photo/4829535 (16 February 2016)
// https://www.geograph.org.uk/photo/1119497 (August 1972)
// Widths are measured in the photograph of 2026 and roof heights in the 2019
// survey. The south and rear walls are estimates.
const brick = 'gault:#dccd9e',
  stone = 'portland:#f1e4ca',
  frame = 'enamel:#717c79',
  board = 'enamel:#636b6a',
  glass = 'glass:#3c444b',
  black = 'metal:#24272a',
  plinth = 'matte:#3a3c3e'
const eave = 6.65,
  band = [0.16, 15.66] as const

/** Dark frame of three lights by two rows under a segmental stone head. */
function wide(x: number, b: number, w: number, spring: number, rise: number, o: { transom?: number; leads?: boolean; cols?: number; fill?: string; head?: number; sill?: boolean } = {}): Hole {
  const { transom = 0.56, leads, cols = 3, fill = glass, head = 0.22, sill = true } = o,
    [l, r] = [x - w / 2, x + w / 2],
    ring = shape(l, b, r, spring, { rise }),
    crown = spring + rise
  return {
    l, b, r, t: crown, ring,
    paint(k) {
      const deep = 0.16,
        z = -deep + 0.03
      returns(k, ring, deep, brick)
      plate(k, ring, [], fill, -deep)
      const height = (u: number) => spring + rise * Math.sqrt(Math.max(0, 1 - ((u - x) / (w / 2)) ** 2))
      for (let i = 0; i <= cols; i++) {
        const u = l + 0.04 + ((w - 0.08) * i) / cols,
          t = height(Math.min(r - 0.09, Math.max(l + 0.09, u)))
        k.box(u, (b + t) / 2, z, 0.075, t - b, 0.07, frame)
      }
      k.box(x, b + 0.05, z, w, 0.1, 0.09, frame)
      k.box(x, b + (crown - b) * transom, z, w - 0.06, 0.09, 0.09, frame)
      // Curved top rail.
      const n = 8
      for (let i = 0; i < n; i++) {
        const [p, q] = [l + (w * i) / n, l + (w * (i + 1)) / n].map((u): Vec2 => [u, height(u) - 0.045])
        k.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z, Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.02, 0.09, 0.07, frame, 0, 0, Math.atan2(q[1] - p[1], q[0] - p[0]))
      }
      if (leads) {
        for (let u = l + 0.16; u < r - 0.1; u += 0.14) k.box(u, (b + spring) / 2 + 0.05, -deep + 0.012, 0.012, spring - b - 0.05, 0.012, 'metal:#5d6263')
        for (let v = b + 0.2; v < spring + 0.12; v += 0.17) k.box(x, v, -deep + 0.012, w - 0.12, 0.012, 0.012, 'metal:#5d6263')
      }
      if (sill) k.box(x, b - 0.07, 0.04, w + 0.3, 0.13, 0.2, stone)
      // Level stone over the arch.
      const top = crown + head,
        out = 0.16
      const line = arc(x, spring, w / 2, rise, Math.PI, 0, 10)
      for (let i = 1; i < line.length; i++) masonry(k, [line[i - 1], line[i], [line[i][0], top], [line[i - 1][0], top]], [], stone, 0.012)
      for (const s of sides) masonry(k, s < 0 ? rect(l - out, spring, l, top) : rect(r, spring, r + out, top), [], stone, 0.012)
    },
  }
}

/** Letters on glazed tiles: orange above, dark brown below, between a green line and a moulded brown frame. */
function tiles(k: Kit) {
  const [l, r] = band,
    w = r - l,
    h = 0.62,
    y = 3.94,
    at2 = (u: number, v: number): Vec2 => [u, v]
  // The frame flares at both ends.
  const ring = (inset: number): Vec2[] => {
    const f = 0.34,
      t = h / 2 + 0.05 - inset
    return [
      at2(l + f + inset * 1.6, y - t), at2(r - f - inset * 1.6, y - t), at2(r - f * 0.75 - inset * 1.4, y - t * 0.3), at2(r - f * 0.3 - inset * 1.3, y + t * 0.5), at2(r - inset * 1.5, y + t),
      at2(l + inset * 1.5, y + t), at2(l + f * 0.3 + inset * 1.3, y + t * 0.5), at2(l + f * 0.75 + inset * 1.4, y - t * 0.3),
    ]
  }
  const outer = ring(0)
  plate(k, outer, [], 'enamel:#7a4322', 0.075)
  returns(k, outer, 0.075, 'enamel:#6b3a1e', 0.075)
  plate(k, ring(0.035), [], 'enamel:#b2682f', 0.088)
  plate(k, ring(0.07), [], 'enamel:#4f7a5a', 0.1)
  plate(k, ring(0.1), [], 'enamel:#ece7d6', 0.112)
  const [pw, ph] = [w - 1.55, 0.46],
    text = 'THE CAMBRIDGE CO-OPERATIVE SOCIETY  L',
    width = 4096,
    height = Math.round((width * ph) / pw)
  const { map, onBeforeRender } = paintedSheet(
    width,
    height,
    (ctx) => {
      ctx.fillStyle = '#ece7d6'
      ctx.fillRect(0, 0, width, height)
      const colour = ctx.createLinearGradient(0, 0, 0, height)
      for (const [t, c] of [[0, '#c9812c'], [0.44, '#b86b25'], [0.54, '#5d3420'], [1, '#33211b']] as const) colour.addColorStop(t, c)
      ctx.fillStyle = colour
      ctx.textBaseline = 'alphabetic'
      const base = height * 0.9,
        face = (size: number) => `700 ${height * size}px "Copperplate Gothic Bold","Rockwell","Bookman Old Style",Georgia,serif`
      ctx.font = face(1.12)
      const long = ctx.measureText(text).width
      ctx.font = face(0.62)
      const small = ctx.measureText('TD').width,
        gap = height * 0.12,
        fit = (width * 0.975) / (long + gap + small)
      ctx.scale(fit, 1)
      const from = (width * 0.0125) / fit
      ctx.fillText('TD', from + long + gap, height * 0.56)
      ctx.font = face(1.12)
      ctx.fillText(text, from, base)
      ctx.fillStyle = '#5d3420'
      ctx.fillRect(from + long + gap, height * 0.7, small, height * 0.07)
    },
    { anisotropy: 12, metresPerTexel: pw / width }
  )
  const material = new MeshStandardMaterial({ map, roughness: 0.4, emissiveMap: map, emissive: 0x3c362c })
  material.onBeforeRender = onBeforeRender
  const mesh = new Mesh(new PlaneGeometry(pw, ph), material)
  mesh.position.set((l + r) / 2, y, 0.122)
  k.mountSign(mesh)
}

/** Dark board with an arched top over the door at the north end. */
function office(x: number, y: number): Hole {
  const w = 1.8,
    [l, r] = [x - w / 2, x + w / 2],
    ring = shape(l, y - 0.3, r, 3.06, { rise: 0.32 })
  return {
    l, b: y - 0.3, r, t: 3.38, ring,
    paint(k) {
      returns(k, ring, 0.2, brick)
      plate(k, shape(l, 2.16, r, 3.06, { rise: 0.32 }), [], board, -0.03)
      k.box(x, 2.13, -0.09, w, 0.07, 0.14, frame)
      k.sign(x + 0.05, 3, -0.015, 0.5, 0.24, 'co', 'transparent', '#f2f3f1', 0, { border: false, weight: 900, height: 1.2, font: '"Arial Rounded MT Bold",Arial,sans-serif', pixelsPerMetre: 400 })
      k.sign(x + 0.05, 2.79, -0.015, 0.5, 0.24, 'op', 'transparent', '#f2f3f1', 0, { border: false, weight: 900, height: 1.2, font: '"Arial Rounded MT Bold",Arial,sans-serif', pixelsPerMetre: 400 })
      k.sign(x, 2.5, -0.015, 1.5, 0.17, 'Cambridge Funeralcare', 'transparent', '#f2f3f1', 0, { border: false, weight: 500, height: 0.92, font: 'Arial,Helvetica,sans-serif', pixelsPerMetre: 400 })
      // Door with two curved lights, and a small window of leaded panes beside it.
      const d = l + 0.6
      k.box(d, (y + 2.1) / 2, -0.17, 0.98, 2.1 - y, 0.05, frame)
      for (const s of sides) {
        plate(k, arc(d + s * 0.19, y + 1.42, 0.13, 0.42, 0, 2 * Math.PI, 14).slice(1), [], glass, -0.138)
        k.box(d + s * 0.19, y + 0.45, -0.14, 0.24, 0.5, 0.02, 'enamel:#4c5554')
      }
      k.box(d + 0.4, y + 1.05, -0.12, 0.05, 0.2, 0.07, 'metal:#b9bbb8')
      for (const u of [l + 0.06, l + 1.13, r - 0.05]) k.box(u, (y + 2.1) / 2, -0.12, 0.1, 2.1 - y, 0.12, frame)
      masonry(k, rect(l + 1.18, y - 0.3, r, y + 1.06), [], brick, -0.02)
      k.box((l + 1.18 + r) / 2, y + 1.1, -0.02, 0.68, 0.1, 0.16, stone)
      panes(k, (l + 1.18 + r) / 2, (y + 1.15 + 2.1) / 2, -0.16, 0.6, 0.95 - y, 4, 6, frame, { bar: 0.014, stile: 0.06, glass })
      k.box(d, y - 0.1, -0.04, 1.05, 0.22, 0.34, 'stone:#a9a296')
    },
  }
}

/** Tall arch with leaded lights and a door in its right half. */
function side4(x: number, y: number): Hole {
  const w = 1.68,
    [l, r] = [x - w / 2, x + w / 2],
    ring = shape(l, y - 0.3, r, 3.06, { rise: 0.32 }),
    m = x - 0.09
  return {
    l, b: y - 0.3, r, t: 3.38, ring,
    paint(k) {
      const z = -0.17
      returns(k, ring, 0.2, brick)
      plate(k, ring, [], glass, -0.2)
      for (const [i, u] of [l + 0.04, l + w / 3, r - w / 3, r - 0.04].entries()) k.box(u, (2.35 + (i % 3 ? 3.36 : 3.12)) / 2, z, 0.08, (i % 3 ? 3.36 : 3.12) - 2.35, 0.07, frame)
      k.box(x, 2.38, z, w, 0.11, 0.1, frame)
      for (let i = 0; i < 3; i++) panes(k, l + (w * (i + 0.5)) / 3, 2.76, z - 0.01, w / 3 - 0.06, 0.68, 3, 4, frame, { stile: 0.02, bar: 0.012, glass })
      panes(k, (l + m) / 2, (y + 1.42 + 2.33) / 2, z, m - l, 0.91 - y, 3, 4, frame, { stile: 0.07, bar: 0.014, glass })
      masonry(k, rect(l, y - 0.3, m, y + 1.34), [], brick, -0.03)
      k.box((l + m) / 2, y + 1.38, 0, m - l + 0.08, 0.09, 0.2, stone)
      // Five letter boxes.
      for (let i = 0; i < 5; i++) k.box((l + m) / 2, y + 0.55 + i * 0.13, 0.0, 0.42, 0.11, 0.1, black)
      const d = (m + r) / 2
      k.box(d, (y + 2.33) / 2, z, r - m, 2.33 - y, 0.05, frame)
      k.box(m + 0.04, (y + 2.33) / 2, z + 0.05, 0.08, 2.33 - y, 0.09, frame)
      panes(k, d + 0.03, y + 1.78, z + 0.03, 0.66, 0.68, 3, 3, frame, { stile: 0.04, bar: 0.02, glass })
      k.box(d, y - 0.12, -0.02, r - m + 0.1, 0.24, 0.42, 'stone:#a9a296')
    },
  }
}

/** Folding doors for the cars, set back between dark posts. */
function carriage(k: Kit, l: number, r: number, y: number, base: number) {
  const top = 3.46,
    z = -0.42,
    n = 6,
    u = (r - l) / n
  returns(k, rect(l, base, r, top), 0.46, brick)
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * u
    k.box(x, (y + top) / 2, z, u - 0.015, top - y, 0.06, frame)
    panes(k, x, y + 2.3, z + 0.03, u - 0.2, 1.7, 3, 6, frame, { stile: 0.03, bar: 0.022, glass: 'glass:#4b4f50' })
    for (let j = 1; j < 5; j++) k.box(l + i * u + (u * j) / 5, y + 0.7, z + 0.034, 0.012, 1.2, 0.012, 'enamel:#454d4c')
    for (const v of [0.12, 1.34]) k.box(x, y + v, z + 0.04, u - 0.04, 0.14, 0.03, frame)
  }
  k.box(l + u * 1.5, y + 1.55, z + 0.075, 0.36, 0.28, 0.01, 'enamel:#d9dad4')
  k.box(l + 0.14, (y + top) / 2 + 0.35, -0.12, 0.28, top - y - 0.7, 0.24, frame)
  k.box(l + 0.17, y + 0.33, 0.05, 0.36, 0.9, 0.36, 'enamel:#dedfda')
  // The sign over the doors.
  k.box((l + r) / 2 + 0.1, 3.98, 0.06, r - l - 0.6, 0.72, 0.1, board)
  k.sign((l + r) / 2 + 0.1, 4.05, 0.115, 3, 0.3, 'Cambridge Funeralcare', 'transparent', '#eff0ee', 0, { border: false, weight: 500, height: 0.86, font: 'Arial,Helvetica,sans-serif', pixelsPerMetre: 260 })
}

function street(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const { w, base, grade } = p,
    north = grade(1.5),
    door = grade(9.7),
    [l, r] = [15, 19.1]
  const upper = [1.83, 4.48, 7.13, 12.35, 14.93, 17.5].map((x) => wide(x, 4.62, 1.64, 5.72, 0.3)),
    little = [8.68, 9.96].map((x, i) => {
      const h = wide(x, 5.12, i ? 0.94 : 0.76, 5.78, 0.13, { cols: 2, head: 0.18 })
      return h
    }),
    ground = [
      wide(4.33, 1.06, 1.68, 3.06, 0.32, { transom: 0.7, leads: true }),
      wide(7.03, 1.06, 1.68, 3.06, 0.32, { transom: 0.66, cols: 2, fill: 'glass:#50565a' }),
      wide(12.35, 1.3, 1.68, 3.06, 0.32, { transom: 0.64, fill: 'glass:#b9bdba' }),
    ]
  const slim: Hole = at(14.16, 1.3, 0.72, 1.82, (k, h) => {
    returns(k, rect(h.l, h.b, h.r, h.t), 0.16, brick)
    panes(k, 14.16, 2.21, -0.14, 0.72, 1.82, 1, 1, frame, { glass: 'glass:#a5abaa', stile: 0.07 })
    k.box(14.16, 2.78, -0.09, 0.6, 0.06, 0.08, frame)
    k.box(14.16, 1.24, 0.03, 0.95, 0.12, 0.2, stone)
    masonry(k, rect(13.62, 3.12, 14.7, 3.5), [], stone, 0.012)
  })
  const cellar = [11.33, 12.37, 13.41].map((x) => at(x, grade(x) + 0.08, 0.66, 0.6, (k, h) => {
    returns(k, rect(h.l, h.b, h.r, h.t), 0.14, brick)
    masonry(k, rect(h.l, h.b, h.r, h.t), [], 'gault:#c9ab82', -0.13)
  }))
  front(k, p, 0, w, top, brick, [
    ...upper, ...little, ...ground, slim, ...cellar, office(1.51, north), side4(9.69, door),
    { l, r, b: base, t: 3.46, paint: (q) => carriage(q, l, r, grade(17), base) },
  ])
  k.box(12.4, grade(12.4) + 0.8, 0.02, 2.95, 0.24, 0.07, stone)
  tiles(k)
  // Stone cornice under the gutter.
  for (const [b, t, z] of [[6.1, 6.26, 0.07], [6.26, 6.44, 0.13], [6.44, 6.56, 0.2]]) k.box(w / 2, (b + t) / 2, z / 2 - 0.02, w, t - b, z + 0.04, stone)
  for (const [a, b] of [[0.05, 0.6], [2.42, 8.84], [10.54, 15]]) k.box((a + b) / 2, (base + grade((a + b) / 2) + 0.1) / 2, 0.004, b - a, grade((a + b) / 2) + 0.1 - base, 0.03, plinth)
  // Iron pipes that pass the gutter, the round badge, an alarm box and air bricks.
  k.cyl(9.32, 6.2, 0.12, 0.05, 0.05, 2.5, 'metal:#5a4f49', 8)
  k.rod(9.32, 4.98, 0.12, 9.29, 4.8, 0.02, 0.05, 'metal:#5a4f49', 8)
  k.cyl(10.86, 6.7, 0.24, 0.075, 0.075, 2.2, 'metal:#5a4f49', 8)
  k.cyl(10.86, 5.62, 0.24, 0.1, 0.1, 0.14, 'metal:#5a4f49', 8)
  k.cyl(10.86, 6.72, 0.24, 0.1, 0.1, 0.12, 'metal:#5a4f49', 8)
  k.cyl(10.82, 2.5, 0.03, 0.15, 0.15, 0.05, 'metal:#3d3a38', 16, Math.PI / 2)
  k.cyl(10.82, 2.5, 0.06, 0.1, 0.1, 0.03, 'metal:#5a5552', 16, Math.PI / 2)
  k.cyl(13.72, 5, 0.06, 0.17, 0.17, 0.1, 'enamel:#d9ac3a', 6, Math.PI / 2)
  for (const x of [8.7, 9.9, 10.9, 11.5]) k.box(x, 4.62, 0.01, 0.23, 0.15, 0.03, 'matte:#8a6b48')
  for (const x of [11.4, 12.4, 13.4]) k.box(x, grade(x) + 1.02, 0.01, 0.23, 0.13, 0.03, 'matte:#8a5a45')
  // Pipe at the north corner.
  k.cyl(0.05, (base + 6.2) / 2, 0.08, 0.045, 0.045, 6.2 - base, black, 7)
}

const model: BuildingDetail = {
  id: 'w171900531',
  name: 'Co-operative Funeral Services',
  aliases: ['Cambridge Funeralcare', '28–34 James Street'],
  view: [993.5, -379.6, 1003.4, -376.6, 3.6],
  wall: 'stock:#e6dcb8',
  roof: welsh,
  eaves: eave,
  roofRise: 2.6,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 3, (p) => {
      const { ring: r, base, w } = p,
        end = r[2][1],
        yard = 18.6
      const range = new Roof(
          [
            { a: r[0], b: r[1], h: eave, slope: 0.6, out: 0.3 },
            { a: r[1], b: [w, 9], h: 6.8, slope: 0.72, out: 0.15 },
            { a: [w, 9], b: [0, 9], h: 6.85, slope: 0.58, out: 0, bare: true },
            { a: [0, 9], b: r[0], h: 7.3, slope: 0.68, out: 0.05 },
          ],
          welsh
        ),
        south = new Roof(
          [
            { a: [12.9, 4.6], b: [w, 4.6], out: 0, bare: true },
            { a: [w, 4.6], b: [w, yard], h: 6.8, slope: 0.72, out: 0.15 },
            { a: [w, yard], b: [12.9, yard], h: 6.8, slope: 0.7, out: 0.15 },
            { a: [12.9, yard], b: [12.9, 4.6], h: 7.35, slope: 0.6, out: 0 , bare: true },
          ],
          welsh
        ),
        north = wing([0, 9.2], [8.5, yard], 9.05, 11.95),
        shed = main({ s: [0, w], d: [yard - 0.4, end], e: 4.75, ridge: 4.76, at: yard - 0.39, rear: 2.95, out: 0.1, tint: 'metal:#8d9290' }),
        roofs = [range, south, north, shed],
        top = cover(roofs, [{ ring: [[9.1, 7], [13, 7], [13, yard], [9.1, yard]], h: 7.4 }])
      street(k, p, (q) => range.height(q) ?? eave)
      for (const q of [range, south, north]) q.paint(k, black, 'matte:#c7bda6', 0.14)
      shed.paint(k, 'metal:#5e6362', 'matte:#777977', 0.1)
      facing(k, ([[9.1, 6.5], [13.1, 6.5], [13.1, yard], [9.1, yard]] as Vec2[]).map(([s, d]): Point => [s, 7.4, -d]), 'metal:#80868a', 1)
      // Gable of the rear block over the front range, its sides, and the wall above the sheds.
      wall(k, [0, 8.52], [9.2, 8.52], 6.6, (q) => north.height([q[0], 8.6]) ?? 9, brick)
      wall(k, [9.18, 8.5], [9.18, yard], 7, 9.03, brick, [at(3, 7.9, 1.3, 0.9, sash({ cols: 3, rows: 1, paint: frame, jamb: brick, sill: stone, glass })), at(7, 7.9, 1.3, 0.9, sash({ cols: 3, rows: 1, paint: frame, jamb: brick, sill: stone, glass }))])
      const pane = sash({ cols: 3, rows: 2, meet: [], paint: frame, jamb: brick, sill: stone, glass, deep: 0.12, bar: 0.05 })
      wall(k, [w, yard], [0, yard], 2.8, (q) => Math.max(top([q[0], yard - 0.1]), 6.8), brick, [
        at(3.4, 5.3, 1.5, 1.2, pane), at(8, 5.3, 1.5, 1.2, pane), at(12.4, 5.3, 1.5, 1.2, pane), at(16.4, 5.3, 1.5, 1.2, pane), at(w - 4.6, 8.3, 1.2, 1.4, pane),
      ])
      otherWalls(k, p, [0], top, brick, undefined, {
        1: [...[2.6, 5.6, 8.6, 11.6, 14.6].map((x) => at(x, 4.6, 1.5, 1.35, pane)), ...[5.6, 11.6, 14.6].map((x) => at(x, 1.3, 1.5, 1.6, pane))],
      })
      side(k, r[1], r[2], () => {
        for (const x of [4.1, 10.1]) {
          k.cyl(x, 5.6, 0.16, 0.13, 0.13, 6.4, 'metal:#9aa09f', 10)
          k.cyl(x, 8.9, 0.16, 0.2, 0.2, 0.16, 'metal:#7c8281', 10)
        }
        k.box(12.6, 1.05, 0.03, 1.1, 2.15, 0.06, frame)
      })
      // Cowls behind the ridge.
      for (const x of [10.6, 13.4]) {
        k.cyl(x, 9.4, -5.2, 0.09, 0.09, 1.1, black, 8)
        k.cyl(x, 10, -5.2, 0.14, 0.14, 0.2, black, 8)
      }
      k.box(17.6, 9.3, -11, 0.7, 1.4, 0.7, small(brick))
    })
    return true
  },
}
export default model
