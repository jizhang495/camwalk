import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  ballPoint,
  band,
  buttress,
  courseAround,
  lettering,
  offset,
  openOgee,
  pinnacle,
  scrolls,
  shield,
  traceried,
} from '../regional/johnsLibraryWork'
import { courtGround } from '../regional/johnsThirdGround'
import {
  cornerButtress,
  libraryButtress,
  libraryFront,
  libraryGarden,
  libraryWest,
  lineOf,
  on,
} from '../regional/johnsThirdPlan'
import {
  boarded,
  cornerStones,
  crest,
  face,
  finial,
  honey,
  ketton,
  leadPipe,
  mellow,
  mould,
  ogeeMerlons,
  onCourt,
  opening,
  parapet,
  pierced,
  rosy,
  slope,
  spandrels,
  stained,
  strings,
} from '../regional/johnsThirdWork'
import {
  hole as holeOf,
  lead,
  sheet,
  stoneLight,
  up,
  wall,
  weathered,
  type Hole,
  type Light,
} from '../regional/magdaleneCourt'
import type { BuildingDetail } from './types'

// The Old Library of St John's College, the north range of Third Court, built
// for John Williams, Bishop of Lincoln, in 1623–8. Ten bays of traceried
// windows light the upper library. The bay window of 1624 stands in the river.
// Spacing comes from the map, heights from the 2022 survey and photographs. No
// photograph of the garden side was found: the Royal Commission describes its
// ten windows on each floor, its four buttresses and its plain parapet.
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
// https://historicengland.org.uk/listing/the-list/list-entry/1332216
// Court front, 16 February 2011:
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_third_court_03.JPG
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_third_court_04.JPG
// River end, 16 February 2011:
// https://commons.wikimedia.org/wiki/File:Bridge_of_Sighs_(Cambridge),_view_from_04.JPG
const both = [-1, 1]
const river = 'stock:#c39a92',
  patched = 'stock:#e6b498',
  // Blinds are down behind the leaded lights of the court front.
  blind = 'plaster:#d9d6c8',
  veiled = 'glass:#c2c1b2',
  ashlar = 'portland:#dccfb4'
// Heights above the court.
const lower = 4.0,
  ledge = 4.65,
  upper = 10.35,
  gutter = 11.45,
  string = 10.98,
  embrasure = 12.08,
  ridge = 13.5
const bays = 10,
  pitch = libraryFront.w / bays
const centre = (i: number) => pitch * (i + 0.5)
const garden = libraryGarden,
  party = lineOf([-72.2, -491.2], [-67.8, -500.3]),
  west = libraryWest

/** The entablature over each storey, from its architrave to the leaded top. */
const entablature = (y: number, h: number): [number, number, number, string][] => [
  [y, 0.07, 0.05, ketton],
  [y + 0.07, 0.05, 0.03, ketton],
  [y + 0.12, h - 0.36, 0.015, honey],
  [y + h - 0.24, 0.06, 0.06, ketton],
  [y + h - 0.18, 0.09, 0.13, ketton],
  [y + h - 0.09, 0.07, 0.18, stained],
  [y + h - 0.02, 0.03, 0.17, lead],
]

function doorway(k: Kit, x: number, step: number) {
  const w = 1.24,
    top = 2.72
  const head = { rise: 0.62, crown: 0.24 }
  const line = (grow: number) => opening(w, step - 0.12, top, grow, head)
  mould(k, x, [line(0.36), line(0.3), line(0.16), line(0.12), line(0)], [0.02, 0.02, -0.1, -0.1, -0.26], ketton)
  spandrels(k, x, line(0.36), top + 0.36, 0, mellow)
  const label = (grow: number) => opening(w, top - 0.86, top, grow, head)
  mould(k, x, [label(0.52), label(0.52), label(0.43), label(0.35)], [0, 0.1, 0.12, 0.02], ketton)
  for (const s of both) k.box(x + s * 1.09, top - 0.92, 0.06, 0.2, 0.17, 0.16, ketton)
  // Long and short stones run into the brick beside the jambs.
  for (const s of both)
    for (let i = 0; i < 6; i++)
      k.box(
        x + s * (i % 2 ? 1.02 : 1.08),
        step + 0.17 + i * 0.34,
        -0.04,
        i % 2 ? 0.1 : 0.22,
        0.3,
        0.12,
        i % 3 ? ketton : honey
      )
  boarded(k, x, step, line(0), -0.27, 'enamel:#26272a')
  k.box(x, step - 0.06, 0.02, 2.0, 0.16, 0.5, ashlar)
}
export const doors = [2, 6]

/** The court front: a base storey, then ten tall windows set in shallow panels. */
function courtFront(k: Kit, w: number, base: number, step: (x: number) => number) {
  const set = Array.from({ length: bays }, (_, i) => i).filter((i) => i > 1 && !doors.includes(i))
  const lights = set.map(
    (i): Light => ({
      x: centre(i),
      sill: 1.74,
      w: 1.44,
      h: 1.96,
      lights: 2,
      jamb: 0.3,
      splay: 0.22,
      bare: true,
      tone: ketton,
      ground: veiled,
    })
  )
  const holes: Hole[] = [
    ...lights.map(holeOf),
    ...doors.map((i) => ({ x: centre(i), w: 1.96, low: base, high: 3.08 })),
    ...Array.from({ length: bays }, (_, i) => ({ x: centre(i), w: 2.12, low: ledge, high: upper })),
  ]
  wall(k, w, base, [[0, upper], [w, upper]], mellow, holes) // prettier-ignore
  for (const o of lights) stoneLight(k, o, mellow)
  for (const i of doors) doorway(k, centre(i), step(centre(i)))

  // Refaced brick plinth with a weathered stone cap, broken by the doors.
  const stops = [0, ...doors.flatMap((i) => [centre(i) - 1.0, centre(i) + 1.0]), w]
  for (let i = 1; i < stops.length; i += 2) {
    const [a, b] = [stops[i - 1], stops[i]],
      x = (a + b) / 2
    k.box(x, (base + 0.84) / 2, 0, b - a, 0.84 - base, 0.2, patched)
    k.box(x, 0.88, 0.0, b - a, 0.09, 0.27, ketton)
    k.box(x, 0.955, -0.02, b - a, 0.07, 0.2, honey)
  }
  for (const i of [3, 4, 5, 7, 8, 9])
    k.box(centre(i) + (i % 2 ? 0.5 : -0.4), 0.3, 0.1, 0.24, 0.22, 0.02, '#2a2826')

  const breaks = Array.from({ length: bays }, (_, i): Vec2 => [centre(i), 2.1])
  strings(k, 0, w, entablature(lower, ledge - lower), breaks)
  for (let i = 0; i < bays; i++) {
    const x = centre(i)
    // Brick apron and the slim stone frame around the head.
    k.box(x, (ledge + 5.88) / 2, -0.02, 2.12, 5.88 - ledge, 0.17, mellow)
    traceried(k, {
      x,
      sill: 5.98,
      w: 1.4,
      h: 4.06,
      rise: 1.2,
      lights: 2,
      jamb: 0.31,
      top: upper,
      brick: mellow,
      z: 0.05,
      tone: ketton,
      blind: i < 2 ? undefined : blind,
    })
    for (const s of both) k.box(x + s * 1.03, (5.86 + upper) / 2, -0.02, 0.09, upper - 5.86, 0.21, ketton)
    k.box(x, upper - 0.03, -0.02, 2.12, 0.07, 0.21, ketton)
  }
  strings(k, 0, w, entablature(upper, string - upper), breaks)
  parapet(
    k,
    ogeeMerlons(
      0.3,
      w,
      embrasure,
      Array.from({ length: bays }, (_, i) => centre(i))
    ),
    string,
    rosy
  )
}

/** The garden side, in five double bays between buttresses. */
function gardenFront(k: Kit, w: number, base: number) {
  const at = (i: number) => (w * (i + 0.5)) / bays
  const lights = Array.from(
    { length: bays },
    (_, i): Light => ({
      x: at(i),
      sill: 1.74,
      w: 1.4,
      h: 1.9,
      lights: 2,
      jamb: 0.24,
      splay: 0.2,
      tone: 'portland:#d5cab2',
    })
  )
  const holes = [
    ...lights.map(holeOf),
    ...Array.from({ length: bays }, (_, i): Hole => ({ x: at(i), w: 1.96, low: 5.86, high: 10.36 })),
  ]
  wall(k, w, base, [[0, string], [w, string]], mellow, holes) // prettier-ignore
  for (const o of lights) stoneLight(k, o, mellow)
  for (let i = 0; i < bays; i++)
    traceried(k, {
      x: at(i),
      sill: 5.98,
      w: 1.4,
      h: 4.06,
      rise: 1.2,
      lights: 2,
      jamb: 0.28,
      top: 10.36,
      brick: mellow,
      hood: true,
      tone: 'portland:#d5cab2',
    })
  k.box(w / 2, (base + 0.8) / 2, 0, w, 0.8 - base, 0.22, mellow)
  k.box(w / 2, 0.85, 0, w, 0.1, 0.28, stained)
  strings(k, 0, w, [
    [4.35, 0.12, 0.08, stained],
    [10.72, 0.12, 0.07, ketton],
    [10.84, 0.1, 0.15, stained],
  ])
  parapet(k, [[0, 12.0], [w, 12.0]], string, mellow, { cap: 0.12 }) // prettier-ignore
  const { half, out } = libraryButtress
  for (const x of libraryButtress.at)
    k.at(x, 0, 0, 0, () =>
      buttress(
        k,
        half,
        [
          [out, base],
          [out, 1.0],
          [1.02, 1.12],
          [1.02, 3.9],
          [0.72, 4.5],
          [0.72, 8.1],
          [0.4, 8.75],
          [0.4, 9.6],
          [0, 10.35],
        ],
        mellow,
        { stone: 'portland:#d5cab2' }
      )
    )
  for (const x of [at(1) + pitch / 2 - 0.55, at(5) + pitch / 2 - 0.55, at(7) + pitch / 2 - 0.55])
    leadPipe(k, x, base + 0.2, 10.7)
}

// The bay is drawn as five faces across the river end. Its map outline is
// made symmetrical about the middle of the wall.
const middle = west.w / 2 - 0.03,
  foot = 2.5,
  front = 1.54,
  deep = 1.85
const outline: Vec2[] = [
  [0, 0],
  [middle - foot, 0],
  [middle - front, deep],
  [middle + front, deep],
  [middle + foot, 0],
  [west.w, 0],
]
function riverEnd(k: Kit, base: number) {
  const w = west.w
  const stone = 'portland:#c9bb9f',
    wet = 'portland:#9b8f79'
  // Three stepped courses of ashlar rise from the water.
  const out = (o: number) => offset(outline, o)
  band(k, out(0.4), base, out(0.4), -0.72, wet)
  band(k, out(0.4), -0.72, out(0.26), -0.58, 'portland:#7f7a5f')
  band(k, out(0.26), -0.58, out(0.26), 1.1, stone)
  band(k, out(0.26), 1.1, out(0.12), 1.24, stained)
  band(k, out(0.12), 1.24, out(0.12), 1.58, stone)
  band(k, out(0.17), 1.54, out(0.17), 1.6, stained)
  band(k, out(0.17), 1.6, out(-0.02), 1.7, stained)
  const storeys: [Vec2, Vec2][] = outline.slice(1).map((b, i) => [outline[i], b])
  const orders = (y: number, h: number) => {
    for (const [v, d, o, tint] of entablature(y, h)) courseAround(k, outline, v, d, o, tint)
  }
  storeys.forEach(([a, b], i) => {
    const l = lineOf(a, b)
    k.at(a[0], 0, a[1], Math.atan2(l.n[0], l.n[1]), () => {
      const plain = i === 0 || i === 4
      if (plain) {
        pierced(k, 0, l.w, 1.5, string, 0, river, [])
        return
      }
      const x = l.w / 2,
        n = i === 2 ? 3 : 2,
        wide = i === 2 ? 2.2 : 1.32
      const light: Light = {
        x,
        sill: 1.76,
        w: wide,
        h: 1.98,
        lights: n,
        jamb: 0.24,
        splay: 0.24,
        bare: true,
        tone: ketton,
      }
      pierced(k, 0, l.w, 1.5, ledge, 0, ashlar, [holeOf(light)])
      stoneLight(k, light, ashlar)
      pierced(k, 0, l.w, ledge, 5.24, 0, river, [])
      const h = 4.92,
        sill = 5.34,
        high = upper - 0.02,
        half = wide / 2 + 0.27
      pierced(k, 0, l.w, 5.2, string, 0, ashlar, [{ x, w: 2 * half, low: 5.2, high }])
      traceried(k, {
        x,
        sill,
        w: wide,
        h: h - 0.27,
        rise: i === 2 ? 1.3 : 1.1,
        lights: n as 2 | 3,
        jamb: 0.27,
        transom: 2.16,
        top: high,
        brick: patched,
        glass: 'glass:#2c3742',
      })
      // Armorial glass in the lower lights.
      for (let j = 0; j < n; j++) {
        const u = x + (j - (n - 1) / 2) * ((wide + 0.1) / n)
        k.cyl(
          u,
          sill + 1.42,
          -0.336,
          0.17,
          0.17,
          0.012,
          ['glass:#8c8f7c', 'glass:#7c4a44', 'glass:#6f7a86'][(i + j) % 3],
          14,
          Math.PI / 2
        )
        k.box(
          u,
          sill + 1.42,
          -0.329,
          0.15,
          0.19,
          0.012,
          ['glass:#6c3a38', 'glass:#a59c74', 'glass:#a9a48a'][(i + j) % 3]
        )
      }
      cornerStones(k, 0, 1, ledge, 5.2, ashlar)
      cornerStones(k, l.w, -1, ledge, 5.2, ashlar)
    })
  })
  courseAround(k, outline.slice(1, 5), 5.2, 0.08, 0.1, stained)
  orders(lower, ledge - lower)
  orders(upper, string - upper)

  // The tall parapet of the bay carries the date and the Bishop's initials.
  const shoulder = 12.72,
    raised = 12.94
  storeys.slice(1, 4).forEach(([a, b], i) => {
    const l = lineOf(a, b)
    k.at(a[0], 0, a[1], Math.atan2(l.n[0], l.n[1]), () => {
      const x = l.w / 2
      const step = i === 1 ? 0.92 : 0.6
      const line: Vec2[] = [[0, shoulder], [x - step, shoulder], [x - step, raised]] // prettier-ignore
      if (i === 1)
        for (let j = 0; j <= 10; j++) {
          const t = (Math.PI * j) / 10
          line.push([x - 0.5 * Math.cos(t), raised + 0.06 + 0.52 * Math.sin(t)])
        }
      line.push([x + step, raised], [x + step, shoulder], [l.w, shoulder])
      parapet(k, line, string, patched, { thick: 0.3 })
      cornerStones(k, 0, 1, string, shoulder - 0.05, ashlar)
      cornerStones(k, l.w, -1, string, shoulder - 0.05, ashlar)
      for (const s of both) ballPoint(k, x + s * (step - 0.12), raised + 0.03, -0.15, 0.5)
      if (i === 1) {
        finial(k, x, raised + 0.6, -0.15, 1.12)
        shield(k, x, 12.86, 0.02, 0.8, true)
        shield(k, x, 11.78, 0.02, 0.66, false)
        for (const [
          c,
          u,
          y,
        ] of [['I', -0.86, 12.0], ['L', 0.86, 12.0], ['C', -0.84, 11.16], ['S', 0.86, 11.16]] as const) // prettier-ignore
          lettering(k, c, x + u, y, 0.62, 0.02, ketton)
      } else {
        openOgee(k, x, raised + 0.02, -0.15)
        // The date faces the bridge. The other return is plain.
        if (i === 2) lettering(k, '1624', x - 0.05, 11.77, 0.36, 0.02, ketton)
      }
    })
  })
  // Lead over the bay.
  sheet(
    k,
    [middle - front, 12.2, deep - 0.2],
    [middle + front, 12.2, deep - 0.2],
    [middle + foot - 0.1, 12.2, -0.6],
    [middle - foot + 0.1, 12.2, -0.6],
    lead
  )

  // Ramps sweep up to the bay from the pinnacles and carry rolled scrolls.
  for (const s of both) {
    const sweep = Array.from({ length: 9 }, (_, i): Vec2 => {
      const t = i / 8
      return [
        s < 0 ? t * (middle - foot + 0.06) : w - t * (w - middle - foot + 0.06),
        11.2 + 1.5 * Math.sin((t * Math.PI) / 2),
      ]
    })
    const line = s < 0 ? sweep : sweep.slice().reverse()
    parapet(k, line, string, river, { thick: 0.34 })
    const climb = Array.from({ length: 6 }, (_, i): Vec2 => {
      const t = 0.2 + 0.15 * i
      return [
        s < 0 ? t * (middle - foot) : w - t * (w - middle - foot),
        11.24 + 1.5 * Math.sin((t * Math.PI) / 2),
      ]
    })
    scrolls(k, climb, -0.17)
  }
  leadPipe(k, 1.25, 1.7, 10.7)

  // Diagonal buttresses at both corners, each with a tall pinnacle.
  for (const s of both)
    k.at(s < 0 ? 0 : w, 0, 0, (s * Math.PI) / 4, () => {
      buttress(
        k,
        cornerButtress.half,
        [
          [1.85, base],
          [1.85, -0.7],
          [cornerButtress.out, -0.56],
          [cornerButtress.out, 1.12],
          [1.6, 1.26],
          [1.6, 1.75],
          [1.5, 1.9],
          [1.5, 4.1],
          [1.18, 4.75],
          [1.18, 8.1],
          [0.88, 8.85],
          [0.88, 10.75],
          [0.52, 11.45],
        ],
        river,
        { stone: ashlar, foot: 1.75 }
      )
      k.box(0, 11.7, 0.02, 0.96, 1.0, 1.0, ashlar)
      k.at(0, 0, 0.04, 0, () => pinnacle(k, 12.2, 0.66, 4.05))
    })
}

function roofs(k: Kit) {
  // A low lead roof between the parapets.
  const deepAt = (x: number) => {
    // Both long walls meet the ends at a slight angle.
    const t = x / libraryFront.w
    return west.w * (1 - t) + party.w * t
  }
  const at = (x: number, d: number, y: number) => up(on(libraryFront, x, -d), y)
  const [l, r] = [0.3, libraryFront.w]
  const mid = (x: number) => deepAt(x) / 2
  slope(k, at(l, 0.5, gutter), at(r, 0.5, gutter), at(r, mid(r), ridge), at(l, mid(l), ridge), lead)
  slope(k, at(r, deepAt(r) - 0.5, gutter), at(l, deepAt(l) - 0.5, gutter), at(l, mid(l), ridge), at(r, mid(r), ridge), lead) // prettier-ignore
  for (const [a, b] of [
    [0.2, 0.55],
    [-0.55, -0.2],
  ]) {
    const v = (x: number, d: number) => (d > 0 ? d : deepAt(x) + d)
    sheet(
      k,
      at(l, v(l, a), gutter),
      at(r, v(r, a), gutter),
      at(r, v(r, b), gutter),
      at(l, v(l, b), gutter),
      lead
    )
  }
  crest(k, at(l, mid(l), ridge), at(r, mid(r), ridge))
  // Rolls over the joints of the lead.
  const n = 44
  for (let i = 1; i < n; i++) {
    const x = l + ((r - l) * i) / n
    for (const d of [0.5, deepAt(x) - 0.5])
      k.rod(...at(x, d, gutter + 0.02), ...at(x, mid(x), ridge + 0.02), 0.035, 'metal:#a2a8ab', 5)
  }
  // Close both ends under the ridge.
  k.tri(at(l, deepAt(l) - 0.5, gutter), at(l, 0.5, gutter), at(l, mid(l), ridge), weathered)
  k.tri(at(r - 0.02, 0.5, gutter), at(r - 0.02, deepAt(r) - 0.5, gutter), at(r - 0.02, mid(r), ridge), mellow)
}

const model: BuildingDetail = {
  id: 'w158913891',
  name: 'Old Library, St John’s College',
  aliases: ['Third Court, St John’s College'],
  view: [-93.6, -479.6, -85.2, -497.6, 6.4],
  wall: mellow,
  roof: lead,
  eaves: string,
  mass(k, site) {
    onCourt(k, site, () => {
      face(k, site, libraryFront, (w, base, step) => courtFront(k, w, Math.min(base, -1.1), step))
      face(k, site, garden, (w, base) => gardenFront(k, w, Math.min(base, -0.8)))
      face(k, site, party, (w, base) => {
        wall(k, w, base, [[0, string], [w, string]], mellow) // prettier-ignore
        parapet(k, [[0, 12.0], [w / 2, 13.55], [w, 12.0]], string, mellow, { cap: 0.12 }) // prettier-ignore
      })
      face(k, site, west, () => riverEnd(k, -2.4))
      roofs(k)
    })
    courtGround(k)
    return true
  },
}
export default model
