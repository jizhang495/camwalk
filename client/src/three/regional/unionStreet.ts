import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { orator } from './oratorRooms'
import { cutCorner, dormer, squinch, squinchLevels, type Foot } from './unionGarden'
import { end, endLength, loggia, place, street, streetLength, wing } from './unionPlan'
import {
  apron,
  archLine,
  bands,
  belt,
  black,
  both,
  canted,
  cantedLine,
  coping,
  cornice,
  downpipe,
  face,
  finial,
  flat,
  hole,
  iron,
  lid,
  lift,
  lightHole,
  lights,
  lined,
  moulding,
  on,
  quad,
  rect,
  red,
  reveal,
  shaft,
  skirt,
  sooty,
  soot,
  stage,
  stone,
  stoneTile,
  voussoirs,
  white,
  worn,
  type Arch,
  type Lights,
  type Point,
} from './unionWork'

// Round Church Street and the end towards the church. The street front of 1885
// was built anew in 2019–21 with one more bay beside the new entrance.
// https://www.geograph.org.uk/photo/6864783 and 6864775 (11 June 2021)
// https://constructionmanagement.co.uk/morgan-sindall-takes-stage-cambridge/ (corner bay, during the works)
const bays = [0, 1, 2, 3, 4, 5].map((i) => 2.5 + 3.84 * i),
  fresh = 'portland:#e2d7bf'

export function streetFront(k: Kit, foot: Foot) {
  const a = place(street, 0, 0),
    b = place(street, streetLength, 0),
    w = streetLength,
    base = foot(a, b)
  on(k, a, b, () => {
    orator(k, bays)
    const tall = bays.map(
        (x): Lights => ({
          x,
          low: 0.85,
          high: 4.1,
          w: 0.72,
          n: 3,
          gap: 0.15,
          jamb: 0.14,
          head: 0.16,
          tint: fresh,
          rail: 0.68,
          clear: true,
        })
      ),
      cellar = bays.flatMap((x) =>
        both.map(
          (s): Lights => ({
            x: x + s * 0.6,
            low: -0.86,
            high: -0.12,
            w: 0.62,
            n: 1,
            jamb: 0.05,
            head: 0.05,
            tint: fresh,
          })
        )
      ),
      upper = bays.flatMap((x) =>
        both.map(
          (s): Lights => ({
            x: x + s * 0.66,
            low: 6.14,
            high: 8.12,
            w: 0.66,
            n: 1,
            jamb: 0.08,
            head: 0.14,
            tint: sooty,
          })
        )
      ),
      ring = rect(0, w, base, 9.2),
      all = [...tall, ...cellar, ...upper],
      holes = all.map(lightHole)
    face(k, ring, holes, red)
    bands(k, ring, holes, [
      [-0.06, 0.28, fresh],
      [0.28, 0.34, black],
      [0.72, 0.86, fresh],
      [0.86, 0.94, black],
      ...lined(2.95, 3.14, fresh),
      [4.0, 4.075, black],
      [4.26, 4.52, fresh],
      [4.52, 4.6, black],
      [5.66, 5.74, black],
      [5.74, 5.98, stone],
      [8.05, 8.13, black],
      [8.26, 8.62, sooty],
    ])
    for (const o of all) lights(k, o)
    // Splayed stone sills run down to the band over the basement.
    for (const x of bays) k.box(x, 0.55, 0.05, 2.7, 0.3, 0.12, fresh, -0.3)
    k.box(w / 2, 5.98, 0.05, w, 0.09, 0.14, worn)
    k.box(w / 2, 0.29, 0.04, w, 0.06, 0.1, fresh)
    cornice(k, 0, w, 9.15)
    downpipe(k, w - 0.3, base, 9.1, 0.12)
    downpipe(k, 0.2, base, 9.1, 0.12)
    for (const x of [bays[1], bays[4]])
      dormer(k, { x, w: 2.5, foot: 8.75, eave: 10.25, apex: 12.6, back: 3.2 }, (z) => ({
        arch: { x: 0, half: 0.78, foot: 9.5, spring: 10.0, rise: 1.25 },
        lights: 3,
        z,
      }))
    k.box(w - 0.22, 9.45, 0.02, 0.5, 0.7, 0.4, stone)
  })
}

/** Two gables towards the church, with the canted bay and its open loggia at the street corner. */
export function churchEnd(k: Kit, foot: Foot) {
  const a = place(end, 0, 0),
    b = place(end, endLength, 0),
    w = endLength,
    base = foot(a, b),
    bay = loggia,
    m = (bay.l + bay.r) / 2
  on(k, a, b, () => {
    const ring = cutCorner(true, w, base, [
        [w, 9.2],
        [9.9, 14.7],
        [8.5, 12.1],
        [5.6, 15],
        [0, 9.3],
      ]),
      round: Arch = { x: 9.6, half: 0.85, foot: 6.0, spring: 8.1, rise: 0.85 },
      slit = rect(9.76, 10.04, 11.5, 12.6),
      low: Lights = { x: 8.6, low: 1.0, high: 4.0, w: 0.78, gap: 0.24, tint: sooty, rail: 0.64, column: true },
      holes = [
        hole(archLine(round, 0.05)),
        slit,
        lightHole(low),
        rect(bay.l + 0.04, bay.r - 0.04, 0.942, 4.132),
      ]
    face(k, ring, holes, red)
    bands(
      k,
      ring,
      [hole(archLine(round, 0.4)), slit, lightHole(low), rect(bay.l, bay.r, base, 9.3)],
      [
        [-0.06, 0.28, stone],
        ...lined(0.72, 0.94),
        ...lined(4.12, 4.42),
        ...lined(5.72, 5.98),
        ...lined(8.45, 8.75),
        ...lined(10.4, 10.7),
        ...lined(12.75, 13.02),
      ]
    )
    lights(k, low)
    k.box(w / 2, (base - 0.06) / 2 - 0.03, 0.05, w - 2.5, -base - 0.06, 0.12, soot)
    // The big round-headed window is closed with a white panel.
    moulding(
      k,
      [0.3, 0.08].map((g) => archLine({ ...round, foot: round.spring }, g)),
      [0.05, 0.05],
      stone
    )
    reveal(k, hole(archLine(round, 0.05)), 0, -0.12, worn)
    face(k, hole(archLine(round, 0.05)), [], '#d9d8d2', -0.12)
    for (let i = 1; i < 6; i++) {
      const t = (i * Math.PI) / 6
      k.box(
        round.x + 0.45 * Math.cos(t),
        round.spring + 0.45 * Math.sin(t),
        -0.11,
        0.7,
        0.03,
        0.02,
        white,
        0,
        0,
        t
      )
    }
    for (const x of [-0.42, 0, 0.42]) k.box(round.x + x, 7.05, -0.11, 0.03, 2.1, 0.02, white)
    for (const y of [6.7, 7.4, 8.1]) k.box(round.x, y, -0.11, 1.7, 0.03, 0.02, white)
    voussoirs(k, { ...round, foot: round.spring }, 0.32, 0.6, [red, stone, red, red, stone, red])
    reveal(k, slit, 0, -0.2, stone)
    flat(k, slit[0][0], slit[1][0], 11.5, 12.6, -0.2, '#2c2b29')
    for (let y = 11.6; y < 12.6; y += 0.16) k.box(9.9, y, -0.12, 0.28, 0.025, 0.16, worn, 0.6)
    k.box(9.9, 12.68, 0.03, 0.5, 0.14, 0.1, stone)

    for (const [l, r, y, top, h] of [
      [0, 5.6, 9.3, 15, 1.2],
      [9.9, w, 9.2, 14.7, 1.3],
    ]) {
      const first = !l
      const [p, q]: [Point, Point] = first
        ? [
            [-0.1, y, 0],
            [r, top + 0.05, 0],
          ]
        : [
            [l, top + 0.05, 0],
            [w + 0.1, y, 0],
          ]
      beamStone(k, p, q)
      const v: [Point, Point] = first
        ? [
            [r, top + 0.05, 0],
            [8.5, 12.15, 0],
          ]
        : [
            [8.5, 12.15, 0],
            [l, top + 0.05, 0],
          ]
      beamStone(k, ...v)
      finial(k, first ? r : l, top + 0.05, 0, h, true)
    }
    // Tall stone block on the shoulder over the street, a slim one over the garden.
    k.box(0.16, 9.75, 0.02, 0.62, 1.1, 0.5, stone)
    k.box(0.16, 10.38, 0.02, 0.76, 0.18, 0.62, worn, 0, 0, 0.1)
    k.box(w - 0.12, 9.7, 0, 0.42, 1.1, 0.5, stone)
    k.cyl(w - 0.12, 10.9, 0, 0.05, 0.24, 1.4, worn, 6)

    // Corner bay: basement, a storey of stone windows, an apron and the loggia.
    canted(k, bay, (v) => {
      const foot = rect(0, v, base, 0.72)
      face(k, foot, [], red)
      bands(
        k,
        foot,
        [],
        [
          [-0.06, 0.28, stone],
          [0.28, 0.35, black],
          [-0.5, -0.43, black],
        ]
      )
    })
    belt(k, bay, 0.62, 0.16, 0.1, stone)
    stage(k, bay, [0.72, 4.5], [1.0, 4.05], [0.86, 0.78], sooty, { n: 2, rail: 0.64, clear: true })
    lid(k, cantedLine(bay), 0.996, white)
    lid(k, cantedLine(bay), 4.054, white, true)
    belt(k, bay, 4.42, 0.13, 0.13, worn)
    apron(k, bay, 4.55, 5.5)
    belt(k, bay, 5.44, 0.14, 0.12, stone)
    openLoggia(k)
    canted(k, bay, (v) => cornice(k, 0, v, 9.05))
    const eaves = cantedLine(bay, 0.36)
    lid(k, eaves, 9.12, '#5d4a3f', true)
    skirt(
      k,
      eaves,
      9.13,
      [
        [m, 0],
        [m, 0.12],
        [m, 0.12],
        [m, 0],
      ].map(([x, z]): Vec2 => [x, z]),
      13.4,
      stoneTile
    )
    k.cyl(m, 13.35, 0.1, 0.06, 0.24, 0.36, '#8d9298', 8)
    k.cyl(m, 13.9, 0.1, 0.018, 0.03, 1.0, iron, 6)
    k.ball(m, 13.75, 0.1, 0.08, 0.08, 0.08, iron)
    for (const s of both) k.box(m + s * 0.08, 14.2, 0.1, 0.16, 0.03, 0.03, iron, 0, 0, s * 0.6)
  })
  cornerDoor(k, base)
}
const beamStone = (k: Kit, a: Point, b: Point) => {
  const run = b[0] - a[0]
  k.box(
    (a[0] + b[0]) / 2,
    (a[1] + b[1]) / 2,
    0,
    Math.hypot(run, b[1] - a[1]) + 0.1,
    0.15,
    0.44,
    worn,
    0,
    0,
    Math.atan2(b[1] - a[1], run)
  )
}

/** Open gallery on paired columns under the pyramid roof. */
function openLoggia(k: Kit) {
  const bay = loggia,
    line = cantedLine(bay)
  lid(k, cantedLine(bay), 5.58, worn)
  lid(k, cantedLine(bay), 8.72, '#8f8473', true)
  // Deep shade against the wall behind.
  flat(k, bay.l + 0.1, bay.r - 0.1, 5.6, 8.7, 0.02, '#4b382f')
  flat(k, 2.7, 4.9, 5.6, 7.9, 0.03, '#28292a')
  canted(k, bay, (v, at) => {
    k.box(v / 2, 5.72, -0.06, v, 0.3, 0.26, stone)
    // Straight lintels on small brackets.
    k.box(v / 2, 8.58, -0.06, v, 0.32, 0.28, stone)
    flat(k, 0, v, 8.36, 8.42, 0.08, worn)
    const posts = at === 'front' ? [0.14, 0.44, v - 0.44, v - 0.14] : [0.16, v - 0.16]
    for (const x of posts) shaft(k, x, -0.06, 5.86, 8.42, 0.075, 'portland:#d3c6aa', false)
    for (const s of both)
      k.box(
        v / 2 + s * (v / 2 - (at === 'front' ? 0.66 : 0.36)),
        8.33,
        -0.06,
        0.16,
        0.18,
        0.2,
        stone,
        0,
        0,
        s * 0.7
      )
    for (const y of [5.98, 6.3]) k.box(v / 2, y, -0.08, v - 0.5, 0.025, 0.025, iron)
    const n = Math.round(v / 0.24)
    for (let i = 1; i < n; i++) k.box((v * i) / n, 6.14, -0.08, 0.018, 0.32, 0.018, iron)
  })
  for (const [x, z] of line.slice(1, 3)) k.box(x, 5.75, z - 0.08, 0.34, 0.4, 0.34, stone)
}

/** The small door across the corner, below steps of stone that carry the room above. */
function cornerDoor(k: Kit, base: number) {
  const cut = (d: number): [Vec2, Vec2] => [place(end, endLength - d, 0), place(wing, d, 0)],
    corner: Vec2 = wing.at,
    sill = -0.02
  on(k, ...cut(squinch[0]), (w) => {
    const m = w / 2,
      arch: Arch = { x: m, half: 0.5, foot: sill, spring: 2.45, rise: 0.62 },
      way = hole(archLine(arch, 0.02))
    face(k, rect(0, w, base, squinchLevels[4]), [way], stone)
    bands(
      k,
      rect(0, w, base, 1.4),
      [way],
      [
        [base, 1.0, red],
        [1.0, 1.075, black],
      ]
    )
    reveal(k, way, 0, -0.3, worn)
    face(k, hole(archLine({ ...arch, foot: 2.32 }, 0.02)), [], 'glass:#354153', -0.24)
    k.box(m, 2.3, -0.22, 1, 0.09, 0.08, white)
    for (const s of both) k.box(m + s * 0.46, 1.15, -0.22, 0.08, 2.3, 0.08, white)
    k.box(m, 1.13, -0.25, 0.86, 2.26, 0.05, '#22292b')
    for (const y of [0.62, 1.62]) k.box(m, y, -0.22, 0.6, 0.72, 0.02, '#2d3638')
    k.box(m + 0.32, 1.1, -0.19, 0.05, 0.14, 0.05, '#b79b5c')
    // Steep gabled hood.
    for (const s of both) k.box(m + s * 0.36, 3.12, 0.05, 0.92, 0.13, 0.16, stone, 0, 0, -s * 0.75)
    moulding(
      k,
      [0.2, 0.06].map((g) => archLine({ ...arch, foot: arch.spring }, g)),
      [0.05, 0.02],
      worn
    )
    for (let i = 0; i < 3; i++)
      k.box(m, sill - 0.09 - i * 0.17, 0.14 + i * 0.13, 1.25 + i * 0.1, 0.17, 0.3 + i * 0.27, worn)
  })
  squinch.slice(1).forEach((d, i) => {
    const y = squinchLevels[i],
      top = squinchLevels[i + 1],
      [p, q] = cut(d),
      [r, s] = cut(squinch[i])
    if (d)
      on(k, p, q, (w) => {
        flat(k, 0, w, y, top, 0, i % 2 ? worn : stone)
        k.box(w / 2, y + 0.05, 0.03, w, 0.1, 0.08, worn)
      })
    const under = [r, p, d ? q : q, s].map((v) => lift(v, y))
    quad(k, under[0], under[3], under[2], under[1], 'portland:#7a6f5e')
  })
  const [p, q] = cut(squinch[3]).map((v) => lift(v, squinchLevels[3]))
  const c = lift(corner, squinchLevels[3])
  k.tri(p, q, c, 'portland:#7a6f5e')
}
