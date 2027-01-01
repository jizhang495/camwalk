import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Three tiny tables and two pressed metal stools in the July 2023 photograph.
// The small bench runs against the wall, leaving the carriage arch, both
// bakery doors and the narrow archway to the west clear.
// https://www.geograph.org.uk/photo/7807461
const front = ruler([
  [-40.6, -612.6],
  [-58.4, -630.2],
])
export const tables = [
  { s: 9.292, w: 1.292, stool: 1 },
  { s: 11.872, w: 1.296, stool: -1 },
  { s: 13.272, w: 1.048, stool: 0 },
].map(({ s, w, stool }) => ({ at: front.at(s, 0.752), yaw: front.yaw(s), w, stool }))
// Two small sets of chairs flank No. 33's entrance in the restaurant gallery.
// https://galleriacambridge.co.uk/gallery/
const street = ruler([
  [-62.1, -631],
  [-68, -636.3],
])
export const bistros = [1.392, 5.889].map((s) => ({ at: street.at(s, 0.692), yaw: street.yaw(s) }))

// From the restaurant corner towards No. 33A, inside the surveyed
// bank of w148187173. Leave the bridge footway w1447831382 clear.
export const deck = { start: 0.155, end: 11.368, near: 2.165, far: 2.594 }
const gallery = ruler([
  [-68, -636.3],
  [-76.1, -627.3],
])
const terrace: ReturnType<typeof boxAt> = [
  gallery.at(deck.start, 0),
  gallery.at(deck.end, 0),
  gallery.at(deck.end, deck.far),
  gallery.at(deck.start, deck.near),
]

type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [-68, -637, -45, -618],
  solids: [
    ['gallery', terrace, 1.294],
    ...bistros.map(({ at, yaw }, i): Solid => ['bistro-' + i, boxAt(at, yaw, 1.678, 0.75), 0.844]),
    ...tables.map(({ at, yaw, w }, i): Solid => ['bakery-' + i, boxAt(at, yaw, w, 1.082), 0.793]),
  ],
} satisfies PlacePlan
