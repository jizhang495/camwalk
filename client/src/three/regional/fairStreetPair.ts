import type { Feature } from '../../geo'
import { opening, panel, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { back } from './dollsVillas'
import { dark, eavesLine, sash } from './dollsCloseParts'
import { chimney, ridgeTiles, roof, type Section } from './earlStreetParts'
import { glazedLeaf, kiteGlass } from './kiteJoinery'
import { match, harmony } from './kiteSalons'
import { flatArch, roundHead } from './jesusLaneHouses'
import { red, white } from './maidsRowParts'
import { brick, downpipe, onFront, reveal } from './parkerParts'

// 13 and 14 Fair Street, two small early 19th century houses with shops, of local interest.
// https://capturingcambridge.org/the-kite/fair-street/fair-street/ has an old photograph from
// the north: pale brick, one sash to each house upstairs, round-headed doors, a timber shop
// window in No 13 and a big stack on the north gable. The council's appraisal of the Kite
// (draft of 2013) gives both ground floors a modest timber shopfront, and doors with four
// panels, the upper two glazed. So No 14 has a shop window here too, of the same shape. That
// window, the colours, the backs and the tint of the brick are estimates. The fascias stay
// blank, because no dated photograph shows their lettering.
const brickwork = 'stock:#efe8d0',
  rubbed = 'stock:#f6f0dc'
const both = [-1, 1]

/** Timber shop window on a low brick wall: three tall lights under a plain fascia on small brackets. */
function shop(k: Kit, x: number, g: number, tint: string) {
  const w = 1.46,
    low = g + 0.72,
    head = g + 2.42
  panel(k, x, (low + head) / 2, 0.02, w, head - low, kiteGlass, 0.95, 0.65)
  for (let i = 0; i <= 3; i++) k.box(x + (i / 3 - 0.5) * w, (low + head) / 2, 0.05, i % 3 ? 0.045 : 0.1, head - low, 0.09, tint)
  k.box(x, head - 0.42, 0.045, w, 0.035, 0.07, tint)
  k.box(x, low - 0.03, 0.09, w + 0.2, 0.09, 0.22, tint)
  k.box(x, low - 0.24, 0.041, w + 0.1, 0.34, 0.07, tint)
  k.box(x, head + 0.17, 0.066, w + 0.24, 0.34, 0.12, tint)
  k.box(x, head + 0.38, 0.13, w + 0.36, 0.08, 0.28, tint)
  for (const s of both) k.box(x + s * (w / 2 + 0.1), head + 0.13, 0.12, 0.09, 0.38, 0.16, tint)
}
/** Round-headed door whose upper panels are glass. */
function entrance(k: Kit, o: Opening, tint: string) {
  const { x, sill: foot, head, w, depth } = o,
    a = w / 2,
    spring = head - a
  roundHead(k, x, spring, a, a, depth, brickwork, brickwork)
  reveal(k, o, brickwork)
  for (let i = 0; i < 12; i++) {
    const [t, u] = [(i * Math.PI) / 12, ((i + 1) * Math.PI) / 12]
    k.tri([x, spring, 0.03 - depth], [x + a * Math.cos(t), spring + a * Math.sin(t), 0.03 - depth], [x + a * Math.cos(u), spring + a * Math.sin(u), 0.03 - depth], kiteGlass)
  }
  k.box(x, spring - 0.03, 0.05 - depth, w, 0.08, 0.1, white)
  for (const s of both) k.box(x + s * (a - 0.035), (foot + spring) / 2, 0.04 - depth, 0.07, spring - foot, 0.09, white)
  glazedLeaf(k, x, foot + 0.02, -depth, w - 0.14, spring - foot - 0.09, 'enamel:' + tint, 0.58, 1.02, 0.72, true)
  k.box(x, foot - 0.04, 0.05, w + 0.14, 0.12, 0.34, 'stone:#b9b1a0')
}

function half(k: Kit, site: Feature, n: 13 | 14) {
  onFront(k, site, 3, (w, base, grade) => {
    const deep = 7.25,
      g = grade(w / 2, 0.3),
      top = g + 5.3,
      ridge = g + 6.45,
      [window, door, light] = n === 14 ? [1.35, 3.0, 1.95] : [1.35, 3.18, 1.75],
      tint = n === 14 ? 'enamel:#3f5a52' : 'enamel:#e6e4da',
      paintwork = n === 14 ? '#3f5a52' : '#5c2a2c',
      foot = grade(door, 0.25) + 0.1
    brick(k, [0, 0], [w, 0], base, top, brickwork, [
      opening(window, 1.46, g + 0.72, g + 2.42, 0.12),
      opening(light, 0.98, g + 3.42, g + 4.92, 0.12),
      { ...opening(door, 0.9, foot, foot + 2.42, 0.2) },
    ], (o) => {
      if (o.sill === g + 0.72) return shop(k, o.x, g, tint)
      if (o.sill < g + 1) return entrance(k, o, paintwork)
      sash(k, o, n)
      flatArch(k, o, 0.24, 0.1, rubbed, 0.007)
    })
    k.at(0, foot, 0, 0, () => n === 13 ? match(k) : harmony(k))
    const section: Section = [
      [0, top],
      [deep / 2, ridge],
      [deep, top],
    ]
    const north = n === 14
    roof(k, { l: 0, r: w, L: 0, R: w, dl: deep, dr: deep }, section, brickwork, { ends: north ? [base, g + 5] : [g + 5, base] })
    ridgeTiles(k, 0, w, deep / 2, ridge)
    eavesLine(k, 0, w, top)
    const y = grade(w / 2, -deep - 0.5)
    back(k, [0, w], -deep, base, top, brickwork, [
      opening(1.2, 0.95, g + 3.4, g + 4.8, 0.1),
      opening(1.1, 1, y + 0.95, y + 2.3, 0.1),
      { ...opening(2.9, 0.92, y + 0.12, y + 2.3, 0.1), door: '#5a675e' },
    ])
    k.box(w / 2, top - 0.05, -deep - 0.2, w, 0.1, 0.1, dark)
    if (north) {
      chimney(k, 0.36, deep / 2, [0.7, 1.5], g + 5.2, g + 7.75, ['#4a423c', red, red], brickwork, 0.75)
      downpipe(k, 0.12, 0, grade(0.1, 0.2), top - 0.1, dark)
    } else chimney(k, w - 0.36, deep / 2, [0.66, 1.2], g + 5.4, g + 7.5, [red, red], brickwork, 0.6)
  })
  return true
}
export const thirteen = (k: Kit, site: Feature) => half(k, site, 13)
export const fourteenFair = (k: Kit, site: Feature) => half(k, site, 14)
