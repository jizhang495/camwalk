import type { Feature, Vec2 } from '../../geo'
import { at, mix, panel, sheet } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { paintWall, type Hole } from './homeFronts'
import { clear, passages, soffit } from './places/plans/railwayGreen'
import { lobby, loggia, metal, store, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const red = coat('brick:#ae5d44:#c48c76:0.429')
const roof = 9.306
const top = 12.248
const rise = 2.979

function slot(x: number, w: number, f: number, grade = 0.12) {
  const y = f * rise + (f ? 0.303 : grade)
  return opening(x, w, y, y + 2.212)
}

function balcony(x: number, w: number, f: number) {
  const y = 0.206 + f * rise
  return { ...opening(x, w, y, y + 2.518, 'recess'), deep: 1.686 }
}

// Two public footways join the lawn to Kinsman Way. Their separate
// residential doors face into the passage and stay shut.
function way(k: Kit, { corners: [a, b, c, d] }: (typeof passages)[number], grade: number) {
  sheet(k, at(a, soffit), at(d, soffit), at(c, soffit), at(b, soffit), 'render:#dbd4bf')
  for (const [i, [p, q]] of [
    [a, d],
    [c, b],
  ].entries())
    edge(k, p, q, (w) => {
      const doors: Hole[] = []
      if (i === 0) doors.push({ ...opening(w * 0.56, 1.736, grade, grade + 2.26, 'recess'), deep: 1.396 })
      paintWall(k, {
        w,
        base: -0.434,
        tops: [
          [0, soffit],
          [w, soffit],
        ],
        holes: doors,
        paint: () => red,
      })
      doors.forEach((o) => lobby(k, o))
      for (const x of [1.803, w - 1.873]) {
        k.box(x, soffit - 0.447, 0.049, 0.278, 0.159, 0.104, metal)
        panel(k, x, soffit - 0.44, 0.106, 0.205, 0.083, 'light:#fff1cd')
      }
    })
}

function bay(k: Kit, w: number, holes: Hole[], decks: Hole[], index: number) {
  wall(k, w, roof, red, holes.concat(decks), index * 3)
  decks.forEach((o, i) => loggia(k, o, index + i, true))
}

function park(k: Kit, w: number) {
  const cuts = passages.map((o) => opening(o.green, clear, -0.465, soffit, 'passage'))
  const decks: Hole[] = []
  for (const f of [0, 1, 2]) {
    for (const x of [2.296, 10.137, 16.299, 23.835, 29.844, 33.226])
      cuts.push(slot(x, x === 2.296 ? 1.817 : 1.632, f, 0.122 + x * 0.0157))
    if (f) {
      decks.push(
        balcony(5.011, 2.694, f),
        balcony(13.431, 2.526, f),
        balcony(19.109, 2.519, f),
        balcony(26.743, 2.639, f)
      )
      cuts.push(slot(7.231, 0.88, f), slot(21.103, 0.737, f))
    } else {
      for (const x of [4.496, 13.385, 18.465, 26.774])
        cuts.push(slot(x, x === 4.496 ? 1.015 : 1.784, f, 0.151 + x * 0.0157))
    }
  }
  bay(k, w, cuts, decks, 5)
  for (const x of [0.576, 11.563, 17.516, 31.42]) pipe(k, x, roof)
}

function street(k: Kit, w: number) {
  const holes = passages.map((o) => opening(o.street, clear, -0.465, soffit, 'passage'))
  for (const f of [1, 2])
    for (const x of [1.712, 5.233, 8.62, 11.736, 15.014, 18.514, 21.335, 24.615, 27.123])
      holes.push(slot(x, x === 8.62 || x === 21.335 ? 0.84 : 1.78, f))
  for (const x of [1.712, 5.233, 11.736, 15.014, 18.514, 24.615, 27.123])
    holes.push(slot(x, 1.558, 0, 0.376 - x * 0.011))
  wall(k, w, roof, red, holes, 27)
  for (const x of [3.577, 13.542, 23.238]) pipe(k, x, roof)
}

// Kinsman Way No. 41. The taller pair of duplex lights sits to the
// right of the central entrance. The dark storage doors are closed.
function west(k: Kit, w: number) {
  const doors = [5.74, 8.577, 11.477, 16.981, 19.758, 22.455, 25.125].map((x) =>
    opening(x, 2.443, 0.138, 2.473, 'door')
  )
  const entry = { ...opening(14.285, 1.895, 0.155, 2.484, 'recess'), deep: 1.393 }
  const holes = [entry, ...doors]
  const decks: Hole[] = []
  for (const f of [1, 2]) {
    decks.push(balcony(2.03, 2.817, f), balcony(w - 1.66, 2.426, f))
    for (const x of [5.571, 8.987, 12.211, 15.589, 18.916, 22.096])
      holes.push(slot(x, x === 5.571 ? 0.787 : 2.115, f))
  }
  bay(k, w, holes, decks, 16)
  for (const o of doors) {
    panel(k, o.x, (o.low + o.top) / 2, -o.deep, o.w, o.top - o.low, 'matte:#86563a', 0.935, 0.694)
    for (let i = 1; i <= 9; i++) panel(k, o.x, o.low + i * 0.23, -o.deep + 0.013, o.w, 0.018, '#502f25')
    k.box(o.x, 0.078, -0.046, o.w + 0.049, 0.141, 0.312, 'castConcrete:#a09786')
    k.box(o.x, 0.951, -0.058, 0.152, 0.063, 0.086, 'metal:#b6aaa2')
  }
  lobby(k, entry)
}

function corner(k: Kit, w: number, end: boolean) {
  const decks: Hole[] = []
  const doors: Hole[] = []
  const holes: Hole[] = []
  const n = end ? 2 : 1
  for (let i = 0; i < n; i++) {
    const x = end ? w * (i === 0 ? 0.27 : 0.735) : 1.935
    if (end) doors.push(opening(x, 1.809, 0.225, 2.487, 'door'))
    for (const f of [1, 2]) decks.push(balcony(x, end ? 3.601 : 2.826, f))
  }
  if (!end) {
    for (const x of [5.241, 8.854, 12.676]) for (const f of [0, 1, 2]) holes.push(slot(x, 0.89, f, 0.18))
    doors.push(opening(3.271, 1.145, 0.164, 2.428, 'door'))
    pipe(k, 3.702, roof)
  }
  bay(k, w, [...holes, ...doors], decks, end ? 17 : 0)
  doors.forEach((o) => store(k, o))
}

function flank(k: Kit, w: number, i: number) {
  const holes: Hole[] = []
  if (w > 4) {
    const n = Math.floor(w / 2.964)
    for (let j = 0; j < n; j++)
      for (const f of [0, 1, 2])
        holes.push(slot((w * (j + 0.5)) / n, j % 3 ? 0.88 : 1.671, f, i < 11 ? 0.645 : 0.107))
  }
  wall(k, w, roof, red, holes, i)
}

function duplex(k: Kit, ring: Vec2[], first: number) {
  flatRoof(k, ring, top - 0.032, 'metal:#746a61')
  for (const [i, a] of ring.entries())
    edge(k, a, ring[(i + 1) % 4], (w) => {
      const holes: Hole[] = []
      if (i % 2 === 0)
        for (const x of [w * 0.298, w * 0.706]) holes.push(opening(x, 1.382, roof + 0.166, top - 0.492))
      wall(k, w, top, red, holes, first + i, roof - 0.053)
    })
}

export function kinsmanFlats(k: Kit, { points: p }: Feature) {
  flatRoof(k, p, roof - 0.024, 'metal:#786e69')
  for (const [i, a] of p.entries())
    edge(k, a, p[(i + 1) % p.length], (w) => {
      if (i === 5) park(k, w)
      else if (i === 11) street(k, w)
      else if (i === 16) west(k, w)
      else if (i === 0 || i === 17) corner(k, w, i === 17)
      else flank(k, w, i)
    })
  way(k, passages[0], 0.087)
  way(k, passages[1], 0.24)
  // The 2022 EA returns show three separate upper storeys and two
  // low notches along the face towards the green.
  const along = (i: number, t: number) => mix(p[i], p[(i + 1) % p.length], t)
  duplex(k, [along(16, 0.536), along(16, 0.811), along(0, 0.311), along(0, 0.796)], 9)
  duplex(k, [along(5, 0.205), along(5, 0.416), along(11, 0.49), along(11, 0.751)], 11)
  duplex(k, [along(5, 0.51), along(5, 0.725), along(11, 0.14), along(11, 0.399)], 14)
}
